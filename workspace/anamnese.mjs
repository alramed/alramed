// The form owns the draft. No account, storage, network or simulator state.
if(location.hash==='#savedReviews')location.replace('simulador.html#savedReviews');
const $=id=>document.getElementById(id);
const make=(tag,text='')=>{
 const el=document.createElement(tag);
 el.textContent=text;
 return el;
};
const sections=[
 ['Identificação','Use uma descrição geral. Omita nomes, documentos, endereço e outros detalhes que permitam identificar a pessoa.',[
  ['age','Idade'],['sex','Sexo'],['work','Ocupação'],['birth','Naturalidade'],['origin','Procedência'],['context','Outros dados relevantes']
 ]],
 ['Queixa principal (QP)','Registre o motivo da consulta nas palavras do paciente e a duração da queixa.',[
  ['qp','Queixa principal e duração',2]
 ]],
 ['História da doença atual (HDA)','Organize em ordem cronológica o início, a evolução, os sintomas associados, os fatores de melhora ou piora e as medidas já adotadas.',[
  ['hda','História da doença atual',8]
 ],'Descreva a evolução dos sintomas, a duração dos episódios, a relação com esforço ou repouso e os sintomas associados.'],
 ['Interrogatório sintomatológico (IS)','Abra apenas os sistemas que deseja registrar. Use o relato obtido e diferencie o que foi negado do que não foi investigado.',[
  ['general','Sintomas gerais'],['skin','Pele e anexos'],['head','Cabeça e pescoço'],['resp','Respiratório'],['heart','Cardiovascular'],
  ['gi','Digestório'],['gu','Geniturinário'],['ms','Musculoesquelético'],['neuro','Neurológico'],['endo','Endócrino e metabólico'],
  ['blood','Hematológico e linfático'],['mental','Saúde mental']
 ],'Comece pelo sistema cardiovascular, se pertinente. Descreva também os demais sistemas investigados.'],
 ['Antecedentes pessoais','Diferencie doenças anteriores, condições atuais, tratamentos, internações e reações relatadas.',[
  ['illness','Patológicos'],['physio','Fisiológicos e reprodutivos'],['surgery','Cirurgias, internações e traumas'],
  ['meds','Medicamentos em uso'],['allergy','Alergias e reações'],['vaccines','Imunizações']
 ],'Inclua antecedentes cardiovasculares, procedimentos prévios e detalhes dos medicamentos em uso, quando informados.'],
 ['Antecedentes familiares','Descreva o parentesco, as condições relatadas e a idade de início, se conhecida. Evite nomes.',[
  ['family','Antecedentes familiares',4]
 ],'Registre a história cardiovascular familiar, o grau de parentesco e a idade em que ocorreram os eventos conhecidos.'],
 ['Hábitos de vida e condições socioeconômicas','Inclua rotina, alimentação, sono, atividade física, uso de substâncias, moradia, trabalho e rede de apoio, conforme o relato.',[
  ['social','Hábitos e condições de vida',5]
 ],'Inclua atividade física, tabagismo, consumo de álcool e estimulantes, rotina e condições de vida.'],
 ['Exame físico','Registre somente as medidas obtidas e os achados observados. Inclua as unidades nas anotações.',[
  ['vitals','Sinais vitais e medidas',3],['exam','Exame geral',3],['regional','Exame segmentar',5]
 ],'Descreva os sinais vitais e o exame geral. No exame segmentar, registre os achados do precórdio, da ausculta e dos pulsos, quando examinados.'],
 ['Hipóteses diagnósticas e conduta','Registre seu raciocínio para discussão com o preceptor. A ficha não gera diagnósticos, prescrições ou recomendações.',[
  ['hypothesis','Hipóteses diagnósticas',4],['plan','Conduta proposta',4]
 ]]
];
const fields=new Map();
const cards=[];
const specialty=$('specialty');
const sheet=$('sheet');
let dirty=false;
function help(title){
 const button=make('button','?');
 button.type='button';
 button.className='hint';
 button.setAttribute('aria-label','Ajuda sobre '+title);
 button.setAttribute('aria-expanded','false');
 return button;
}
for(const [index,[title,tip,items]] of sections.entries()){
 const card=make(index<3?'section':'details');
 card.className='card';
 const heading=make(index<3?'h2':'summary');
 heading.append(make('span',String(index+1).padStart(2,'0')),make('b',title));
 const body=make('div');
 body.className='body';
 const hint=help(title);
 const note=make('p',tip);
 note.id='help-'+index;
 note.hidden=true;
 hint.setAttribute('aria-controls',note.id);
 hint.onclick=()=>{
  note.hidden=!note.hidden;
  hint.setAttribute('aria-expanded',String(!note.hidden));
 };
 card.append(heading,hint,body);
 body.append(note);
 const group=make('div');
 group.className=['identity','single','single','systems'][index]||'notes';
 for(const [id,label,rows] of items){
  const field=make(index===0?'input':'textarea');
  field.id=id;
  field.autocomplete='off';
  field.spellcheck=false;
  field.setAttribute('aria-label',label);
  if(index===0)field.maxLength=180;
  else field.rows=rows||3;
  const wrapper=make(index===3?'details':'div');
  if(index===3){
   wrapper.append(make('summary',label));
  }else if(items.length>1){
   const caption=make('label',label);
   caption.htmlFor=id;
   wrapper.append(caption);
  }
  wrapper.append(field);
  group.append(wrapper);
  fields.set(id,{field,wrapper,label});
 }
 body.append(group);
 sheet.append(card);
 cards.push({card,group,note,hint});
}
function tailor(){
 const cardio=specialty.value==='Cardiologia';
 sections.forEach(([,tip,,focus],i)=>{
  cards[i].note.textContent=(cardio&&focus)||tip;
 });
 const systems=cards[3].group;
 const order=sections[3][2].map(([id])=>id);
 if(cardio)order.unshift(...order.splice(order.indexOf('heart'),1));
 systems.append(...order.map(id=>fields.get(id).wrapper));
 $('hda').placeholder=cardio?'Descreva a evolução da queixa cardiovascular…':'Escreva a história em ordem cronológica…';
 $('qp').placeholder='Motivo da consulta e duração…';
 $('regional').placeholder=cardio?'Precórdio, ausculta, pulsos e demais achados…':'Descreva os achados por região ou sistema…';
}
function beforeLeave(event){
 event.preventDefault();
 event.returnValue=true;
}
function update(){
 const filled=[...fields.values()].some(({field})=>field.value.trim());
 if(dirty!==filled){
  dirty=filled;
  if(dirty)window.addEventListener('beforeunload',beforeLeave);
  else window.removeEventListener('beforeunload',beforeLeave);
 }
 for(const id of ['clear','organize','view','pdf'])$(id).disabled=!filled;
 $('message').textContent=filled?'':'Preencha qualquer campo para organizar ou exportar.';
}
sheet.onsubmit=event=>event.preventDefault();
sheet.oninput=update;
specialty.onchange=tailor;

// Preserve the author's wording. Group only completed fields and never infer findings.
function collect(){
 return sections.flatMap(([title,,items],i)=>{
  const entries=items.flatMap(([id,label])=>{
   const value=$(id).value.trim();
   return value?[{id,label,value}]:[];
  });
  return entries.length?[{title,i,entries,single:items.length===1}]:[];
 });
}
function compose(parent,editable){
 parent.replaceChildren();
 if(!editable){
  parent.append(make('small','ALRAMED  /  Uso acadêmico'),make('h1','Anamnese · '+specialty.value));
 }
 for(const {title,i,entries,single} of collect()){
  const section=make('section');
  const header=make('div');
  header.className='sectionHead';
  header.append(make('h2',title));
  if(editable){
   const edit=make('button','Editar');
   edit.setAttribute('aria-label','Editar '+title);
   edit.onclick=()=>editField(i,entries[0].id);
   header.append(edit);
  }
  section.append(header);
  if(i===0){
   const p=make('p');
   entries.forEach(({label,value},j)=>{
    if(j)p.append('  ·  ');
    p.append(make('strong',label+' '),value);
   });
   section.append(p);
  }else{
   for(const {label,value} of entries){
    const p=make('p');
    if(!single)p.append(make('strong',label+' — '));
    p.append(value);
    section.append(p);
   }
  }
  parent.append(section);
 }
}
let position=0;
function display(view){
 if(!$('editor').hidden&&view!=='editor')position=scrollY;
 for(const id of ['editor','review','preview'])$(id).hidden=id!==view;
 $('back').hidden=view==='editor';
 $('organize').hidden=view!=='editor';
 $('view').hidden=view==='preview';
 $('pdf').classList.toggle('primary',view==='preview');
 $('view').classList.toggle('primary',view==='review');
 $('blocks').replaceChildren();
 $('paper').replaceChildren();
 if(view==='review'){
  $('reviewType').textContent=specialty.value;
  compose($('blocks'),true);
 }
 if(view==='preview')compose($('paper'),false);
 $(view).querySelector('h1').focus({preventScroll:true});
 window.scrollTo(0,view==='editor'?position:0);
}
function editField(i,id){
 display('editor');
 const {card}=cards[i];
 if(card.matches('details'))card.open=true;
 const {field,wrapper}=fields.get(id);
 if(wrapper.matches('details'))wrapper.open=true;
 field.focus({preventScroll:true});
 field.scrollIntoView({block:'center'});
}
$('organize').onclick=()=>display('review');
$('view').onclick=()=>display('preview');
$('back').onclick=()=>display('editor');
$('pdf').onclick=()=>{
 if(!dirty)return;
 if($('preview').hidden)display('preview');
 window.print();
};
window.addEventListener('beforeprint',()=>{
 if(dirty)compose($('paper'),false);
});
window.addEventListener('afterprint',()=>{
 if($('preview').hidden)$('paper').replaceChildren();
});
let destination=null;
function reset(){
 if($('confirm').open)$('confirm').close();
 sheet.reset();
 for(const {field} of fields.values())field.value='';
 for(const el of sheet.querySelectorAll('details'))el.open=false;
 for(const {note,hint} of cards){
  note.hidden=true;
  hint.setAttribute('aria-expanded','false');
 }
 specialty.selectedIndex=0;
 tailor();
 update();
 position=0;
 display('editor');
 window.scrollTo(0,0);
}
function confirmDiscard(url){
 destination=url;
 $('question').textContent=url?'Sair e apagar a ficha?':'Limpar ficha?';
 $('discard').textContent=url?'Apagar e sair':'Apagar anotações';
 $('confirm').showModal();
}
for(const link of document.querySelectorAll('header a')){
 link.onclick=event=>{
  if(!dirty||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  confirmDiscard(link.href);
 };
}
$('clear').onclick=()=>confirmDiscard(null);
$('cancel').onclick=()=>$('confirm').close();
$('discard').onclick=()=>{
 reset();
 if(destination)location.assign(destination);
};
window.addEventListener('pagehide',reset);
window.addEventListener('pageshow',event=>{if(event.persisted)reset()});
tailor();
update();
