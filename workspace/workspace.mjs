import {startSession,sections,template} from './session.mjs';

const $=id=>document.getElementById(id);
const groups=[...new Set(template.map(field=>field.section))];
const labels={
 pendente:'Pendente',registrado:'Informação registrada','nao-investigado':'Não investigado',
 'nao-informado':'Paciente não soube informar','nao-aplicavel':'Não se aplica',
 'nao-realizado':'Não realizado','sem-alteracoes':'Realizado sem alterações',
 'com-alteracoes':'Realizado com alterações'
};
const hints={
 'motivo.principal':'O que motivou a procura por atendimento?',
 'historia.inicio':'Quando a queixa começou?',
 'historia.evolucao':'O que mudou desde o início?',
 'medicamentos.uso':'O que a pessoa relatou sobre medicamentos em uso?',
 'medicamentos.alergias':'Diferencie uma alergia negada de uma informação desconhecida.',
 'exame.geral':'O caso não descreve um exame. Evite presumir achados normais.',
 'sintese.resumo':'Resuma o relato em uma frase, preservando as incertezas.'
};
const drafts=new Map();
let session,step=0,leaveHome=false;
const element=(tag,text)=>{
 const node=document.createElement(tag);
 node.textContent=text;
 return node;
};
function focusTitle(){
 $('title').focus({preventScroll:true});
 window.scrollTo(0,0);
}
function progress(){
 let count=0;
 for(const row of drafts.values())if(row.status!=='pendente'&&(!needsText(row.status)||row.text.trim()))count++;
 $('count').textContent=count+' de '+template.length+' campos definidos';
 $('progress').max=template.length;
 $('progress').value=count;
}
function needsText(status){return status==='registrado'||status==='com-alteracoes'}
function fieldControl(field){
 const draft=drafts.get(field.id);
 const box=document.createElement('div');
 box.className='entry';
 const heading=element('h3',field.label);
 const tip=element('p',hints[field.id]);
 tip.hidden=session.mode==='livre';
 const select=document.createElement('select'),area=document.createElement('textarea');
 const statusLabel=element('label','Situação'),textLabel=element('label','Anotações');
 select.id='state-'+field.id;
 area.id='note-'+field.id;
 statusLabel.htmlFor=select.id;
 textLabel.htmlFor=area.id;
 select.setAttribute('aria-label',field.label+' • Situação');
 area.setAttribute('aria-label',field.label+' • Anotações');
 area.autocomplete=select.autocomplete='off';
 area.rows=3;
 area.maxLength=3000;
 area.spellcheck=false;
 const states=field.kind==='exame'?['nao-realizado','sem-alteracoes','com-alteracoes']:['registrado','nao-investigado','nao-informado'];
 for(const state of ['pendente',...states,'nao-aplicavel'])select.add(new Option(labels[state],state));
 select.value=draft.status;
 area.value=draft.text;
 function update(){
  draft.status=select.value;
  draft.text=area.value;
  textLabel.textContent=needsText(draft.status)?'Anotações obrigatórias':'Anotações opcionais';
  $('error').textContent='';
  area.removeAttribute('aria-invalid');
  progress();
 }
 select.onchange=update;
 area.oninput=()=>{
  if(field.kind==='relato'&&area.value.trim()&&select.value==='pendente')select.value='registrado';
  update();
 };
 update();
 box.append(heading,tip,statusLabel,select,textLabel,area);
 return box;
}
function showStep(index){
 step=index;
 const group=groups[step];
 $('title').textContent=sections[group];
 $('stage').textContent='Etapa '+(step+1)+' de '+groups.length;
 $('editor').hidden=false;
 $('review').hidden=true;
 $('steps').hidden=false;
 $('steps').replaceChildren(...groups.map((name,i)=>{
  const button=element('button',String(i+1));
  button.append(element('span',' · '+sections[name]));
  button.setAttribute('aria-label',(i+1)+' · '+sections[name]);
  if(i===index)button.setAttribute('aria-current','step');
  button.onclick=()=>showStep(i);
  return button;
 }));
 $('fields').replaceChildren(...template.filter(f=>f.section===group).map(fieldControl));
 $('prev').disabled=step===0;
 $('next').textContent=step===groups.length-1?'Revisar →':'Próxima →';
 focusTitle();
}
function review(){
 for(const field of template){
  const {status,text}=drafts.get(field.id);
  if((needsText(status)&&!text.trim())||(status==='pendente'&&text.trim())){
   showStep(groups.indexOf(field.section));
   $('error').textContent=field.label+' — '+(status==='pendente'?'selecione a situação do registro.':'inclua uma anotação ou mude a situação.');
   const input=$((status==='pendente'?'state-':'note-')+field.id);
   input.setAttribute('aria-invalid','true');
   input.focus();
   return;
  }
  if(status==='pendente')session.remove(field.id);
  else session.record(field.id,status,text);
 }
 session.review();
 $('title').textContent='Revisão do treino';
 $('stage').textContent='Clínica Médica';
 $('editor').hidden=$('steps').hidden=true;
 $('review').hidden=false;
 $('reviewNote').textContent='Confira o que foi registrado. O progresso indica preenchimento, sem avaliar a qualidade clínica.';
 $('summary').replaceChildren(...session.preview().map((row,i)=>{
  const item=document.createElement('div');
  item.className='summaryRow';
  item.append(element('strong',template[i].label),element('p',labels[row.status]));
  if(row.text)item.append(element('p',row.text));
  return item;
 }));
 focusTitle();
}
function finish(){
 const report=session.finish();
 $('title').textContent='Treino concluído';
 $('reviewNote').textContent='Quatro objetivos de entrevista foram considerados neste exercício. A revisão é temporária.';
 $('feedback').replaceChildren(element('h3','Para a próxima entrevista'));
 for(const suggestion of report.suggestions)$('feedback').append(element('p',suggestion.label));
 if(!report.suggestions.length)$('feedback').append(element('p','Nenhuma omissão declarada nos quatro objetivos. Campos pendentes não contam como acertos.'));
 $('edit').hidden=true;
 $('finish').textContent='Encerrar e limpar';
 focusTitle();
}
function reset(){
 session?.discard();
 session=null;
 drafts.clear();
 for(const id of ['fields','steps','summary','feedback'])$(id).replaceChildren();
 $('progress').value=0;
 $('count').textContent=$('stage').textContent=$('error').textContent='';
 $('session').hidden=true;
 $('welcome').hidden=false;
 if($('confirmExit').open)$('confirmExit').close();
}
function leave(){
 reset();
 history.replaceState(null,'',location.pathname);
 if(leaveHome)location.assign('../');
 else{
  window.scrollTo(0,0);
  document.querySelector('h1').focus();
 }
}
function requestExit(home=false){
 leaveHome=home;
 if([...drafts.values()].some(r=>r.status!=='pendente'||r.text))$('confirmExit').showModal();
 else leave();
}
$('start').onclick=()=>{
 session=startSession({mode:document.querySelector('[name=mode]:checked').value});
 for(const f of template)drafts.set(f.id,{status:'pendente',text:''});
 $('mode').value=session.mode;
 $('welcome').hidden=true;
 $('session').hidden=false;
 $('case').open=true;
 $('edit').hidden=false;
 $('finish').textContent='Concluir treino';
 history.pushState(null,'','#treino');
 showStep(0);
};
$('mode').onchange=()=>{
 session.changeMode($('mode').value);
 for(const tip of document.querySelectorAll('.entry p'))tip.hidden=session.mode==='livre';
};
$('prev').onclick=()=>showStep(step-1);
$('next').onclick=()=>step===groups.length-1?review():showStep(step+1);
$('edit').onclick=()=>{session.edit();showStep(0)};
$('finish').onclick=()=>session.phase==='revisao'?finish():leave();
$('exit').onclick=()=>requestExit();
$('cancel').onclick=()=>$('confirmExit').close();
$('discard').onclick=leave;
for(const link of [$('home'),$('brand')])link.onclick=e=>{
 if(!session||e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();
 requestExit(true);
};
window.addEventListener('popstate',()=>{
 if(session){
  history.pushState(null,'','#treino');
  requestExit();
 }else if(location.hash)history.replaceState(null,'',location.pathname);
});
window.addEventListener('pagehide',reset);
window.addEventListener('pageshow',()=>{
 if(!session&&location.hash)history.replaceState(null,'',location.pathname);
});
$('quote').textContent=document.querySelector('blockquote').textContent;
$('start').disabled=false;
