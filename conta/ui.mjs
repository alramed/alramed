import {academicProfile} from './firebase.mjs';

const profileKey='alramed-profile-v1';
const el=id=>document.getElementById(id);
function allowed(){
  const c=JSON.parse(localStorage.getItem('alramed-consent-v1'));
  return c?.profile===true && typeof c.theme==='boolean' && typeof c.fav==='boolean';
}
const preview=p=>Object.values(p).filter(Boolean).join(' · ');
export function mount(create){
  let account, email;
  function session(value){
    email=value;
    el('identity').textContent=value || '';
    el('connected').hidden=!value;
    el('enter').hidden=!!value;
  }
  const messages={
    'auth/popup-blocked':'Permita a janela de login e tente novamente.',
    'auth/popup-closed-by-user':'Login cancelado.',
    'auth/cancelled-popup-request':'Login cancelado.',
    'auth/network-request-failed':'Confira a conexão e tente novamente.'
  };
  function bind(id,run){
    el(id).onclick=async()=>{
      const buttons=document.querySelectorAll('button');
      buttons.forEach(b=>b.disabled=true);
      el('status').textContent='Aguarde…';
      try {
        el('status').textContent=await run();
      } catch(e) {
        el('status').textContent=e.message==='partial'
          ? 'O perfil online foi apagado. A exclusão da conta não foi confirmada. Entre novamente e repita a exclusão.'
          : messages[e.code] || 'Não foi possível confirmar a operação. Confira sua conexão ou entre novamente.';
      } finally {buttons.forEach(b=>b.disabled=false)}
    };
  }
  bind('enter',async()=>{
    account??=create();
    session(await account.enter() || 'Conta Google conectada');
    return 'Sessão iniciada. Nenhum perfil foi transferido.';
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
  bind('exit',async()=>{
    await account.exit();
    session(null);
    return 'Você saiu. O perfil local foi preservado.';
  });
  bind('remove',async()=>{
    if(!confirm('Excluir definitivamente a conta ALRAMED de '+email+' e o perfil online? O perfil local e a conta Google serão preservados.'))return 'Exclusão cancelada.';
    await account.remove();
    session(null);
    return 'Conta ALRAMED e perfil online excluídos.';
  });
  window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()});
  el('status').textContent='';
  el('enter').disabled=false;
}
