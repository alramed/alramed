'use strict';
const form=document.querySelector('form');
const tasks=['Busca e referência','Favoritos','Lista de estudos'];
const options=['Fácil','Com dificuldade','Não consegui','Não tentei'];
const el=id=>document.getElementById(id);
const recipient=el('recipient').querySelector('strong').textContent;
const subject='ALRAMED | Piloto educacional 01';
const groups=[...form.querySelectorAll('fieldset')];
groups.forEach((group,i)=>{
 const choices=document.createElement('div');
 choices.className='choices';
 for(const option of options){
  const label=document.createElement('label');
  const input=document.createElement('input');
  input.type='radio';
  input.name='task'+i;
  input.value=option;
  label.append(input,option);
  choices.append(label);
 }
 group.append(choices);
});
function render(){
 const values=groups.map(group=>group.querySelector('input:checked')?.value);
 const count=values.filter(Boolean).length;
 const complete=count===tasks.length;
 const summary=tasks.map((task,i)=>task+' — '+(values[i]||'Sem resposta')).join('\n');
 el('summary').textContent=summary;
 el('count').textContent=count+' de '+tasks.length;
 el('progress').value=count;
 el('copy').hidden=el('mail').hidden=!complete;
 if(complete){
  el('mail').href='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(summary.replaceAll('\n','\r\n'));
 }else el('mail').removeAttribute('href');
 el('notice').textContent=complete?'O envio é opcional. Confira o rascunho no seu aplicativo de e-mail antes de enviar. Se ele não abrir, copie o resumo.':'Marque uma opção por tarefa para preparar o e-mail. Você pode escolher “Não tentei”.';
}
form.addEventListener('change',render);
form.addEventListener('reset',()=>setTimeout(render,0));
form.addEventListener('submit',event=>event.preventDefault());
el('copy').onclick=async()=>{
 const summary=el('summary').textContent;
 try{
  await navigator.clipboard.writeText(summary);
  if(el('summary').textContent===summary)el('notice').textContent='Resumo copiado. Cole no e-mail se quiser enviá-lo.';
 }catch{
  el('summary').focus();
  el('notice').textContent='Selecione o texto do resumo e use a opção de copiar do navegador.';
 }
};
form.hidden=false;
render();
