import {academicProfile} from './firebase.mjs';

import {encode,decode,partitionList} from './catalog.mjs';
const profileKey='alramed-profile-v1';
const el=id=>document.getElementById(id);
function allowed(kind='profile'){
  const c=JSON.parse(localStorage.getItem('alramed-consent-v1'));
  return c?.[kind]===true && typeof c.theme==='boolean' && typeof c.fav==='boolean';
}
const preview=p=>Object.values(p).filter(Boolean).join(' · ');
export function mount(create){
  const embedded=window.parent!==window && location.hash==='#painel';
  document.body.classList.toggle('embedded',embedded);
  if(embedded){
    for(const id of ['continueProfile','permissions']){
      el(id).hidden=false;
      el(id).onclick=()=>window.parent.postMessage({action:id},location.origin);
    }
  }
  const tabKey='alramed-tab-auth';
  let account, email, remember=false;
  function forget(){
    try{sessionStorage.removeItem(tabKey)}catch{}
    el('remember').checked=false;
    remember=false;
  }
  document.body.dataset.accountReady='true';
  function session(value){
    email=value;
    el('identity').textContent=value || '';
    el('sessionChoice').hidden=!!value;
    const info=value && account.identity?.();
    el('displayName').textContent=info?.name || '';
    const photo=el('photo');
    photo.hidden=true;
    photo.removeAttribute('src');
    if(info?.photo?.startsWith('https://lh3.googleusercontent.com/')){
      photo.onload=()=>{photo.hidden=!email};
      photo.onerror=()=>{photo.hidden=true};
      photo.src=info.photo;
    }
    if(!value)forget();
    el('duration').textContent=!value?'':remember?'Conectado nesta aba, inclusive após atualizar. Use “Sair” ao terminar.':'Ao atualizar a página, você precisará entrar novamente.';
    el('connected').hidden=!value;
    el('enter').hidden=!!value;
    el('loginNotice').hidden=!!value;
    if(!value)document.querySelectorAll('details').forEach(item=>item.open=false);
  }
  const messages={
    'auth/popup-blocked':'Permita a janela de login e tente novamente.',
    'auth/popup-closed-by-user':'Login cancelado.',
    'auth/cancelled-popup-request':'Login cancelado.',
    'auth/network-request-failed':'Confira a conexão e tente novamente.'
  };
  function bind(id,run){
    el(id).onclick=async()=>{
      const buttons=document.querySelectorAll('button, #remember');
      buttons.forEach(b=>b.disabled=true);
      el('status').textContent='Aguarde…';
      try {
        el('status').textContent=await run();
      } catch(e) {
        el('status').textContent=e.message==='partial'
          ? 'Os dados online foram apagados. A exclusão da conta não foi confirmada. Entre novamente e repita a exclusão.'
          : messages[e.code] || 'Não foi possível confirmar a operação. Confira sua conexão ou entre novamente.';
      } finally {buttons.forEach(b=>b.disabled=false)}
    };
  }
  bind('enter',async()=>{
    remember=el('remember').checked;
    if(remember){
      try{sessionStorage.setItem(tabKey,'1')}
      catch{forget();return 'O navegador bloqueou o armazenamento. Entre sem manter a sessão.'}
    }
    try{
      account=create(remember);
      session(await account.enter() || 'Conta Google conectada');
    }catch(error){forget();throw error}
    return 'Você entrou com o Google. Nenhum perfil foi transferido automaticamente.';
  });
  const permission='Em Meu perfil, permita lembrar o perfil neste navegador antes de transferir.';
  bind('send',async()=>{
    if(!allowed())return permission;
    const local=JSON.parse(localStorage.getItem(profileKey));
    if(!local?.nickname)return 'Aplique seu perfil em Meu perfil antes de enviar.';
    const data=academicProfile(local);
    if(!confirm('Substituir o perfil online de '+email+' pelos dados abaixo?\n\n'+preview(data)))return 'Envio cancelado.';
    await account.save(data);
    return 'Perfil salvo na conta.';
  });
  bind('restore',async()=>{
    if(!allowed())return permission;
    const remote=await account.read();
    if(!remote)return 'Ainda não há perfil salvo nesta conta.';
    const data=academicProfile(remote);
    if(!confirm('Substituir o perfil deste navegador pelos dados abaixo?\n\n'+preview(data)))return 'Restauração cancelada.';
    if(!allowed())return permission;
    localStorage.setItem(profileKey,JSON.stringify(data));
    return 'Perfil restaurado neste navegador. Ele continuará aqui após sair.';
  });
  for(const [kind,label,key] of [
    ['fav','Favoritos','alramed-favorites-v1'],
    ['study','Meus estudos','alramed-study-v1']
  ]){
    const permission='Permita o armazenamento de “'+label+'” nas preferências de privacidade.';
    const summary=items=>items.length+' itens. '+items.slice(0,4).map(v=>kind==='fav'?v:v.area+' · '+v.title).join(', ')+(items.length>4?'…':'');
    bind('send-'+kind,async()=>{
      if(!allowed(kind))return permission;
      const {online:items}=partitionList(kind,JSON.parse(localStorage.getItem(key)||'[]'));
      const ids=encode(kind,items);
      if(!ids.length)return 'Nenhum item compatível para enviar. A cópia online foi preservada.';
      if(!confirm(label+' · Substituir a lista online de '+email+'?\n'+summary(items)))return 'Envio cancelado.';
      if(!allowed(kind))return permission;
      await account.saveList(kind,ids);
      return label+' · Cópia online atualizada.';
    });
    bind('restore-'+kind,async()=>{
      if(!allowed(kind))return permission;
      const before=localStorage.getItem(key);
      const items=decode(kind,await account.readList(kind));
      if(!items.length)return label+' · Nenhuma cópia online.';
      if(!confirm(label+' · Substituir a lista neste navegador pela de '+email+'?\n'+summary(items)))return 'Restauração cancelada.';
      if(!allowed(kind))return permission;
      if(before!==localStorage.getItem(key))return 'A lista local mudou. Confira antes de restaurar.';
      const {local}=partitionList(kind,JSON.parse(before||'[]'));
      localStorage.setItem(key,JSON.stringify([...items,...local]));
      return label+' · Lista restaurada neste navegador.';
    });
    bind('clear-'+kind,async()=>{
      if(!confirm('Apagar a cópia online de “'+label+'” de '+email+'? A lista local será preservada.'))return 'Exclusão cancelada.';
      await account.saveList(kind,[]);
      return label+' · Cópia online apagada.';
    });
  }
  bind('exit',async()=>{
    await account.exit();
    session(null);
    return 'Você saiu. O perfil local foi preservado.';
  });
  bind('remove',async()=>{
    if(!confirm('Excluir definitivamente a conta ALRAMED de '+email+' e todas as cópias online? O perfil local e a conta Google serão preservados.'))return 'Exclusão cancelada.';
    await account.remove();
    session(null);
    return 'Conta ALRAMED e perfil online excluídos.';
  });
  window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()});
  try{remember=sessionStorage.getItem(tabKey)==='1'}catch{}
  if(!remember){
    el('status').textContent='';
    el('enter').disabled=false;
    return;
  }
  el('status').textContent='Verificando sessão…';
  el('remember').disabled=true;
  (async()=>{
    try{
      account=create(true);
      const restored=await account.resume();
      session(restored);
      el('status').textContent=restored?'Sessão retomada. Nenhum dado foi transferido.':'Sessão encerrada. Entre novamente.';
    }catch{
      el('status').textContent='Não foi possível verificar a sessão. Recarregue para tentar novamente.';
      return;
    }
    el('enter').disabled=false;
    el('remember').disabled=false;
  })();
}
