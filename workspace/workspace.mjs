import {browserDialogue,dialogueRequest,ollamaChat,patientSpeech,interviewTurn,labels,narrativeSections,splitNote,checkRecord,canUndoNote,transcriptionMismatch,organizeNotes,noteConflict,incomplete,guidance,reviewTopics,validReviews,practice,startSession,sections,statesFor,measurementError} from './session.mjs';

const $=id=>document.getElementById(id);
const groups=Object.keys(sections);
const story=turns=>'“'+turns.map(([,answer])=>answer).join(' ')+'”';
const generalInterview={
 contexto:[
  ['Qual é a sua idade e onde você trabalha?','Tenho 34 anos e trabalho em uma padaria. É minha primeira consulta aqui.','contexto.perfil'],
 ],
 motivo:[
  ['O que mais preocupa você?','Estou preocupado com o cansaço no trabalho. Quero entender o que mudou.','motivo.expectativas'],
 ],
 historia:[
  ['Como começou o cansaço?','Começou aos poucos, depois de uma mudança de turno.','historia.inicio'],
  ['Em que momento piora? Como afetou seu trabalho?','Sinto mais no fim do expediente. Ontem precisei fazer duas pausas.','historia.impacto'],
  ['O que ajuda a aliviar?','Descansar ajuda um pouco.','historia.fatores'],
  ['Isso já aconteceu antes? Tentou algum remédio?','Nunca tive isso antes e não tentei nenhum remédio.','historia.tentativas'],
 ],
 sistemas:[
  ['E o apetite? Teve outros sintomas físicos?','Meu apetite segue igual. Não tive febre, tosse, falta de ar nem dor no peito. Não percebi mudança no intestino.','sistemas.geral'],
  ['Como está sua concentração?','Senti dificuldade de concentração ontem.','sistemas.mental'],
 ],
 antecedentes:[
  ['Já precisou de internação ou cirurgia?','Nunca fiquei internado nem fiz cirurgia.','antecedentes.procedimentos'],
  ['Alguém na família tem algum problema de saúde?','Minha mãe tem hipertensão.','antecedentes.familia'],
  ['Trouxe a carteira de vacinação?','Não trouxe a carteira de vacinação.','antecedentes.prevencao'],
 ],
 medicamentos:[
  ['Usa algum medicamento ou suplemento?','Não uso remédios, nem vitaminas ou suplementos.','medicamentos.uso'],
  ['Já teve alguma reação alérgica?','Não sei dizer se já tive alguma reação alérgica.','medicamentos.alergias'],
 ],
 habitos:[
  ['Com quem você mora?','Moro com um amigo.','habitos.social'],
  ['Mudou alguma coisa no seu sono?','Desde que passei para o turno da madrugada, durmo cinco horas em vez de oito.','habitos.sono'],
  ['Como vai ao trabalho? Você fuma?','Vou a pé ao trabalho. Não fumo.','habitos.rotina'],
 ],
};
const cardioInterview={
 contexto:[
  ['Qual é a sua idade e onde você trabalha?','Tenho 42 anos e trabalho em uma biblioteca.','contexto.perfil'],
 ],
 motivo:[
  ['O que mais preocupa você?','Quero entender por que isso acontece. Tenho medo de sentir de novo no trabalho.','motivo.expectativas'],
 ],
 historia:[
  ['Quantas vezes aconteceu? Quando foi a última?','Aconteceu três vezes, a última ontem.','historia.padrao'],
  ['Como começam e terminam os episódios?','Começa e para de repente.','historia.limites'],
  ['Como sente as batidas e quanto tempo duram?','Parece rápido e ritmado, dura uns dois minutos.','historia.caracteristicas'],
  ['O que fazia nas crises? Mediu o pulso?','Eu estava sentada nas três vezes. Não medi o pulso.','historia.fatores'],
  ['Sentiu mais alguma coisa junto?','Ontem fiquei um pouco tonta, sem desmaio, dor no peito ou falta de ar.','historia.associados'],
  ['Como passou? Já havia acontecido antes?','Parei de ler e passou sozinho. Nunca tinha acontecido antes.','historia.tentativas'],
 ],
 sistemas:[
  ['Como fica entre as crises?','Entre as crises subo escadas como antes, deito sem falta de ar e não percebi inchaço nas pernas.','sistemas.cardio'],
  ['Seu peso mudou?','Meu peso não mudou.','sistemas.geral'],
 ],
 antecedentes:[
  ['Já teve algum diagnóstico de doença do coração ou da tireoide?','Nunca recebi diagnóstico de doença do coração ou da tireoide.','antecedentes.pessoais'],
  ['Há casos de arritmia ou morte súbita na família?','Meu pai trata uma arritmia desde os 60 anos, não sei qual. Não conheço casos de morte súbita na família.','antecedentes.familia'],
 ],
 medicamentos:[
  ['Usa remédios ou suplementos?','Não tomo remédio de uso contínuo. Não usei descongestionantes nem suplementos.','medicamentos.uso'],
  ['Tem alergia a medicamentos?','Não sei se tenho alergia a medicamentos.','medicamentos.alergias'],
 ],
 habitos:[
  ['Quanto café costuma tomar? Isso mudou?','Há um mês passei de uma para quatro xícaras de café por dia.','habitos.estimulantes'],
  ['Usa energéticos, cigarro ou álcool?','Não tomo energéticos, não fumo nem bebo álcool.','habitos.substancias'],
  ['Quantas horas dorme por noite?','Durmo umas seis horas por noite.','habitos.sono'],
 ],
};
const generalDetails={
 contexto:'Na primeira consulta ambulatorial, uma pessoa de 34 anos que trabalha em uma padaria conta a própria história.',
 motivo:story(generalInterview.motivo),
 historia:story(generalInterview.historia),
 sistemas:story(generalInterview.sistemas),
 antecedentes:story(generalInterview.antecedentes),
 medicamentos:story(generalInterview.medicamentos),
 habitos:story(generalInterview.habitos),
 exame:'Após a entrevista, foram simuladas medidas em repouso e observações de alguns sistemas. Os dados do caso aparecem em cada item. Não há interpretação automática.',
 sintese:'Recupere a sequência do relato e sinalize as informações que ainda precisam ser esclarecidas.'
};
const drafts=new Map();
const noteTrace=new Map();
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
function jumpTo(id){
 $('route').open=false;
 const field=template.find(f=>f.id===id);
 if(!field)return;
 if(session.phase==='revisao')session.edit();
 const index=groups.indexOf(field.section);
 if(index!==step||$('editor').hidden)showStep(index);
 const input=$((field.kind==='medida'||needsText(drafts.get(id).status)?'note-':'state-')+id);
 const box=input.closest('.entry');
 if(box.matches('details'))box.open=true;
 if(input.closest('.stateRow'))input.closest('.stateRow').open=true;
 const focus=input.disabled?box.querySelector('input[type="checkbox"]'):input;
 focus.focus({preventScroll:true});
 box.scrollIntoView({block:'start'});
}
function updateShortcuts(){
 const picker=$('pendingField');
 const pending=template.filter(field=>incomplete(field,drafts.get(field.id)));
 const key=pending.map(field=>field.id).join('|');
 if(picker.dataset.list!==key){
  picker.dataset.list=key;
  const previous=picker.value;
  picker.replaceChildren();
  for(const group of groups){
   const fields=pending.filter(f=>f.section===group);
   if(!fields.length)continue;
   const options=document.createElement('optgroup');
   options.label=sections[group];
   for(const field of fields)options.append(new Option(field.label,field.id));
   picker.append(options);
  }
  const preferred=pending.find(f=>f.id===previous)||pending.find(f=>f.section===groups[step])||pending[0];
  if(preferred)picker.value=preferred.id;
 }
 updateJumpLabel();
 $('shortcuts').hidden=!pending.length;
 $('pendingLabel').textContent='Campos a completar ('+pending.length+')';
 for(const slot of $('fields').querySelectorAll('.followUp')){
  const field=template.find(f=>f.id===slot.dataset.field);
  const advice=session.mode==='guiado'?guidance(field,drafts):null;
  const signature=JSON.stringify(advice);
  if(slot.dataset.signature===signature)continue;
  slot.dataset.signature=signature;
  slot.hidden=!advice;
  slot.replaceChildren();
  if(!advice)continue;
  const target=template.find(f=>f.id===advice.target);
  slot.append(element('div',advice.prompt||target.hint));
  if(target){
   const button=element('button','Ir para '+target.label);
   button.onclick=()=>jumpTo(target.id);
   slot.append(button);
  }
 }
}
function updateJumpLabel(){
 const selected=$('pendingField').selectedOptions[0];
 const label=selected?'Ir para '+selected.textContent:'Ir ao campo';
 if($('jumpPending').textContent!==label)$('jumpPending').textContent=label;
}
$('pendingField').onchange=updateJumpLabel;
$('jumpPending').onclick=()=>jumpTo($('pendingField').value);
function progress(){
 const counts=new Map(groups.map(group=>[group,0]));
 let count=0;
 for(const field of template){
  const row=drafts.get(field.id);
  if(incomplete(field,row))continue;
  count++;
  counts.set(field.section,counts.get(field.section)+1);
 }
 const group=groups[step];
 $('sectionCount').textContent=counts.get(group)+' de '+template.filter(f=>f.section===group).length+' definidos nesta seção';
 for(const [i,button] of [...$('steps').children].entries()){
  const key=groups[i];
  const total=template.filter(f=>f.section===key).length;
  button.classList.toggle('done',counts.get(key)===total);
  button.setAttribute('aria-label',(i+1)+' · '+sections[key]+' · '+counts.get(key)+' de '+total);
 }
 $('count').textContent=count+' de '+template.length+' campos definidos';
 $('progress').max=template.length;
 $('progress').value=count;
 updateShortcuts();
}
function needsText(status){return status==='registrado'||status==='com-alteracoes'}
function measureControl(field){
 const draft=drafts.get(field.id);
 const box=element('div','');
 box.className='entry measure';
 const label=element('label',field.label+' ('+field.unit+')');
 const input=document.createElement('input');
 input.type='text';
 input.inputMode=field.id==='exame.temperatura'?'decimal':'numeric';
 input.autocomplete='off';
 input.id='note-'+field.id;
 label.htmlFor=input.id;
 const source=element('div','Caso fictício · '+field.example+' '+field.unit);
 source.className='source';
 const tip=element('p',field.hint);
 tip.hidden=session.mode==='livre';
 const status=element('label','');
 const skip=document.createElement('input');
 skip.type='checkbox';
 skip.autocomplete='off';
 skip.checked=draft.status==='nao-realizado';
 status.append(skip,' Não aferido');
 status.className='skip';
 const warning=element('div','');
 warning.className='warning';
 warning.id='warning-'+field.id;
 warning.setAttribute('aria-live','polite');
 input.setAttribute('aria-describedby',warning.id);
 input.value=draft.text;
 function update(){
  input.disabled=skip.checked;
  if(skip.checked)input.value='';
  draft.text=input.value;
  draft.status=skip.checked?'nao-realizado':input.value.trim()?'medido':'pendente';
  const error=draft.status==='medido'?measurementError(field,input.value):'';
  input.setAttribute('aria-invalid',String(!!error));
  warning.textContent=error;
  $('error').textContent='';
  if(box.isConnected)progress();
 }
 input.oninput=update;
 skip.onchange=update;
 update();
 box.append(label,source,tip,input,status,warning);
 return box;
}
function renderExam(fields){
 const grid=element('div','');
 grid.className='measures';
 grid.append(...fields.filter(f=>f.kind==='medida').map(measureControl));
 const list=fields.filter(f=>f.kind==='exame').map(fieldControl);
 $('fields').replaceChildren(element('h3','Sinais vitais e oximetria'),grid,
  element('h3','Exame por sistemas'),element('p','Abra cada item e registre a situação. Um achado descrito vale apenas para a área observada.'),...list);
}
function fieldTitle(field){
 return field.id==='contexto.perfil'?'Idade e ocupação':field.label;
}
function fieldControl(field){
 const draft=drafts.get(field.id);
 const box=document.createElement('details');
 box.className='entry';
 const heading=element('summary',fieldTitle(field));
 const badge=element('em','');
 const reason=element('summary','');
 heading.append(badge);
 const tip=element('p',field.id==='contexto.perfil'?'Use apenas os dados do caso fictício.':field.hint);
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
 for(const state of ['pendente',...statesFor(field)])select.add(new Option(labels[state],state));
 select.value=draft.status;
 area.value=draft.text;
 function update(){
  const trace=noteTrace.get(field.id);
  if(box.isConnected&&trace&&(draft.status!==select.value||draft.text!==area.value))trace.edited=true;
  draft.status=select.value;
  draft.text=area.value;
  reason.textContent=draft.status==='pendente'?'Sem resposta? Indique o motivo':'Alterar situação';
  badge.textContent=draft.status==='pendente'?'':labels[draft.status];
  select.removeAttribute('aria-invalid');
  textLabel.textContent=needsText(draft.status)?'Anotação obrigatória':'Anotação opcional';
  $('error').textContent='';
  area.removeAttribute('aria-invalid');
  if(box.isConnected)progress();
 }
 select.onchange=update;
 area.oninput=()=>{
  if(field.kind==='relato'){
   if(area.value.trim()&&select.value==='pendente')select.value='registrado';
   if(!area.value.trim()&&select.value==='registrado')select.value='pendente';
  }
  update();
 };
 update();
 box.append(heading);
 if(field.kind==='exame'){
  const source=element('div',field.finding??'Não realizado neste caso fictício.');
  source.className='source';
  heading.prepend(element('span',field.finding?'Observado · ':'Não realizado · '));
  box.append(source);
 }
 const slot=element('div','');
 slot.className='followUp';
 slot.dataset.field=field.id;
 slot.hidden=true;
 slot.setAttribute('aria-live','polite');
 if(field.kind==='relato'){
  area.placeholder=field.id==='contexto.perfil'?'Idade e profissão…':'Escreva aqui…';
  select.options[0].textContent='Sem registro';
  const stateRow=element('details','');
  stateRow.className='stateRow';
  stateRow.append(reason,select);
  box.append(tip,area,stateRow,slot);
 }else box.append(tip,statusLabel,select,textLabel,area,slot);
 return box;
}
// Each turn belongs to one scenario and keeps its identity across section changes.
let interview=null;
const asked=new Set();
function refreshConversation(){
 const log=$('transcript');
 const summary=log.querySelector('summary');
 summary.textContent='Consultar conversa ('+asked.size+')';
 log.replaceChildren(summary,element('p',$('quote').textContent));
 for(const [question,answer] of asked){
  log.append(element('strong',question),element('p',answer));
 }
 log.hidden=!asked.size;
}
function showAnswerField(turn,button){
 const area=$('note-'+turn[2]);
 const entry=area.closest('.entry');
 for(const other of $('fields').querySelectorAll('details.entry[open]'))other.open=false;
 entry.open=true;
 const source=element('aside','');
 source.className='answerSource';
 const back=element('button','↑ Voltar às perguntas');
 back.onclick=()=>{
  $('case').open=true;
  button.focus({preventScroll:true});
  button.scrollIntoView({block:'center'});
 };
 source.append(element('span','“'+turn[1]+'”'),back);
 area.before(source);
 area.focus({preventScroll:true});
 entry.scrollIntoView({block:'start'});
}
function renderInterview(group){
 const panel=$('interview');
 const turns=interview?.[group];
 panel.replaceChildren();
 panel.hidden=!turns;
 $('detail').textContent=turns?'':details[group];
 $('detail').hidden=!!turns;
 $('case').querySelector('summary').textContent=turns?'Pergunte ao paciente':group==='exame'?'Exame simulado':group==='sintese'?'Como resumir o caso':'Relato fictício';
 if(!interview)return;
 refreshConversation();
 if(!turns)return;
 const reply=element('p','');
 reply.setAttribute('role','status');
 const link=element('button','');
 link.id='answerLink';
 for(const turn of turns){
  const button=element('button',turn[0]);
  button.dataset.asked=String(asked.has(turn));
  button.onclick=()=>{
   asked.add(turn);
   button.dataset.asked='true';
   $('fields').querySelector('.answerSource')?.remove();
   const field=template.find(f=>f.id===turn[2]);
   link.textContent='Anotar em '+fieldTitle(field)+' ↓';
   link.hidden=session.mode==='livre';
   link.onclick=()=>{
    $('fields').querySelector('.answerSource')?.remove();
    showAnswerField(turn,button);
   };
   button.after(reply,link);
   reply.textContent='“'+turn[1]+'”';
   refreshConversation();
  };
  panel.append(button);
 }
 panel.append(reply);
}
function interviewFeedback(){
 const box=element('details','');
 box.append(element('summary','Rever perguntas da entrevista'),
  element('p','Confira os temas que abordou. Uma pergunta feita não comprova que a resposta foi registrada.'));
 for(const [key,turns] of Object.entries(interview)){
  const topic=element('details','');
  const count=turns.filter(turn=>asked.has(turn)).length;
  topic.append(element('summary',sections[key]+' · '+count+' de '+turns.length+(turns.length===1?' pergunta feita':' perguntas feitas')));
  for(const turn of turns){
   topic.append(element('strong',(asked.has(turn)?'Feita · ':'Para praticar · ')+turn[0]),element('p',turn[1]));
  }
  box.append(topic);
 }
 return box;
}
function showStep(index){
 step=index;
 const group=groups[step];
 $('title').textContent=group==='contexto'?'Quem é o paciente?':sections[group];
 renderInterview(group);
 $('case').open=true;
 if(!interview)$('transcript').hidden=step<2;
 $('transcript').open=false;
 $('stage').textContent='Etapa '+(step+1)+' de '+groups.length;
 $('editor').hidden=false;
 $('review').hidden=true;
 $('steps').hidden=false;
 $('sectionCount').hidden=false;
 $('steps').replaceChildren(...groups.map((name,i)=>{
  const button=element('button',String(i+1));
  button.append(element('span',' · '+sections[name]));
  button.setAttribute('aria-label',(i+1)+' · '+sections[name]);
  if(i===index)button.setAttribute('aria-current','step');
  button.onclick=()=>{if(session.phase==='revisao')session.edit();showStep(i)};
  return button;
 }));
 const fields=template.filter(f=>f.section===group);
 if(group==='exame')renderExam(fields);
 else $('fields').replaceChildren(...fields.map(fieldControl));
 $('route').open=$('tools').open=false;
 $('route').hidden=false;
 $('route').querySelector('summary').textContent='Ver seções';
 $('help').hidden=step!==0;
 $('help').textContent=(interview?'Anote a resposta com suas palavras.':'Resuma o relato com suas palavras.')+' Pode pular campos.';
 $('quote').hidden=interview?step>1:group!=='motivo';
 $('prev').hidden=step===0;
 delete $('pendingField').dataset.list;
 $('pendingField').replaceChildren();
 progress();
 const first=$('fields').querySelector('details.entry');
 if(first)first.open=true;
 $('prev').disabled=step===0;
 $('reviewNow').hidden=step===groups.length-1;
 const destinations=['Queixa principal','História da doença','Sistemas','Antecedentes','Medicamentos','Hábitos','Exame físico','Síntese','Revisão e PDF'];
 $('next').textContent=destinations[step]+' →';
 focusTitle();
}
function clearChecks(){
 $('recordChecks').hidden=true;
 $('recordChecks').replaceChildren();
}
function renderChecks(rows){
 clearChecks();
 const panel=$('recordChecks');
 const list=element('div','');
 let warnings=0;
 for(const field of template){
  const row=rows.get(field.id);
  const trace=noteTrace.get(field.id);
  const warning=checkRecord(field,row);
  if(!trace&&!warning)continue;
  if(warning)warnings++;
  const box=element('details','');
  box.className='comparison';
  const heading=element('summary',field.label);
  heading.append(element('span',warning?'Conferir situação e registro':'Aplicação do organizador'));
  box.append(heading);
  if(warning)box.append(element('p',warning));
  if(trace){
   box.append(element('strong','Linha original'),element('p',trace.original));
   if(trace.fragment!==trace.original)box.append(element('strong','Trecho selecionado'),element('p',trace.fragment));
   box.append(element('strong','Aplicado pelo organizador'),element('p',labels[trace.applied.status]+' · '+trace.applied.text));
  }
  box.append(element('strong','Na ficha agora'),element('p',[labels[row.status],row.text+(field.unit?' '+field.unit:'')].filter(Boolean).join(' · ')));
  const actions=element('div','');
  actions.className='row';
  const edit=element('button','Editar campo');
  edit.onclick=()=>jumpTo(field.id);
  actions.append(edit);
  if(trace&&canUndoNote(trace,drafts.get(field.id))){
   const undo=element('button','Desfazer aplicação');
   undo.onclick=()=>{
    if(session.phase!=='revisao'||noteTrace.get(field.id)!==trace||!canUndoNote(trace,drafts.get(field.id)))return;
    if(!window.confirm('Desfazer a aplicação em “'+field.label+'”? O campo voltará a ficar pendente.'))return;
    session.edit();
    drafts.set(field.id,{...trace.before});
    noteTrace.delete(field.id);
    showStep(step);
    review();
    $('reviewNote').textContent='Aplicação desfeita em “'+field.label+'”. O campo voltou a ficar pendente.';
   };
   actions.append(undo);
  }else if(trace){
   box.append(element('p','Este campo foi editado depois da aplicação. Para preservar a edição, o desfazer automático foi desativado.'));
  }
  box.append(actions);
  list.append(box);
 }
 if(!list.childElementCount)return;
 panel.hidden=false;
 panel.append(element('h3','Conferência do registro'),
  element('p','Avisos · '+warnings+'   /   Aplicações do organizador · '+noteTrace.size),
  element('p','Abra um campo para comparar ou editar. São verificações de preenchimento, sem avaliação clínica. O histórico é apagado ao concluir e fica fora dos documentos.'),list);
}
function review(){
 for(const field of template){
  const {status,text}=drafts.get(field.id);
  if(status==='medido'&&measurementError(field,text)){
   showStep(groups.indexOf('exame'));
   $('note-'+field.id).focus();
   return;
  }
  if((needsText(status)&&!text.trim())||(status==='pendente'&&text.trim())){
   showStep(groups.indexOf(field.section));
   $('error').textContent=field.label+' — '+(status==='pendente'?'selecione a situação do registro.':'inclua uma anotação ou mude a situação.');
   const input=$((status==='pendente'?'state-':'note-')+field.id);
   const entry=input.closest('details.entry');
   if(entry)entry.open=true;
   if(input.closest('.stateRow'))input.closest('.stateRow').open=true;
   input.setAttribute('aria-invalid','true');
   input.setAttribute('aria-describedby','error');
   input.focus();
   return;
  }
  if(status==='pendente')session.remove(field.id);
  else session.record(field.id,status,text);
 }
 session.review();
 $('route').open=false;
 $('steps').querySelector('[aria-current]')?.removeAttribute('aria-current');
 document.querySelector('.documents').open=false;
 $('title').textContent='Revisão do treino';
 $('stage').textContent='Ficha do caso';
 $('editor').hidden=$('sectionCount').hidden=true;
 $('review').hidden=false;
 $('reviewNote').textContent='Confira suas anotações. Para gerar o PDF, abra a prévia antes de sair.';
 const rows=new Map(session.preview().map(row=>[row.id,row]));
 renderChecks(rows);
 $('summary').replaceChildren(...groups.map((group,index)=>{
  const part=document.createElement('section');
  part.className='reviewGroup';
  const header=element('div','');
  header.className='row';
  const edit=element('button','Editar seção');
  edit.setAttribute('aria-label','Editar '+sections[group]);
  edit.onclick=()=>{session.edit();showStep(index)};
  header.append(element('h3',sections[group]),edit);
  part.append(header);
  const pending=[];
  for(const field of template.filter(f=>f.section===group)){
   const row=rows.get(field.id);
   if(row.status==='pendente'){pending.push(field.label);continue}
   const item=element('div','');
   item.className='summaryRow';
   item.append(element('strong',field.label),element('p',labels[row.status]));
   if(row.text)item.append(element('p',row.text+(field.unit?' '+field.unit:'')));
   if(transcriptionMismatch(field,row)){
    item.append(element('strong','Confira a transcrição. O caso informa '+field.example+' '+field.unit+'.'));
   }
   part.append(item);
  }
  if(!part.querySelector('.summaryRow'))return null;
  if(pending.length){
   const left=document.createElement('details');
   left.append(element('summary','Pendentes nesta seção ('+pending.length+')'),element('p',pending.join(' · ')));
   part.append(left);
  }
  return part;
 }).filter(Boolean));
 if(!$('summary').childElementCount)$('reviewNote').textContent='Sua ficha está em branco. Volte para anotar ou conclua para conferir o caso.';
 focusTitle();
}
// Self-review stays separate from the record and from study suggestions.
function compareObjective(field,row){
 const comparison=element('details','');
 comparison.className='comparison';
 const heading=element('summary',field.label);
 heading.append(element('span',labels[row.status]));
 comparison.append(heading,element('strong','Seu registro'),
  element('p',row.text||labels[row.status]));
 const source=element('details','');
 source.append(element('summary','Conferir com o caso'));
 const exam=field.kind==='exame';
 source.append(element('strong',exam?'Exame entre episódios':'Relato da pessoa'),
  element('p',exam?field.finding:[scenarios[specialty].quote,details[field.section]].join(' ')),
  element('strong','Para conferir'),element('p',scenarios[specialty].checks[field.id]));
 comparison.append(element('p',field.hint),source);
 return comparison;
}
const reviewKey='alramed-workspace-study-v1';
const consentKey='alramed-consent-v1';
function studiesAllowed(){
 try{
  const choice=JSON.parse(localStorage.getItem(consentKey));
  return choice?.study===true&&typeof choice.theme==='boolean'&&typeof choice.fav==='boolean';
 }catch{return false}
}
function readReviews(){
 return validReviews(JSON.parse(localStorage.getItem(reviewKey)||'[]'));
}
function updateReviews(change,status){
 if(!studiesAllowed()){
  status.textContent='Ative o salvamento de estudos nas preferências e tente novamente.';
  return false;
 }
 try{
  const rows=readReviews();
  change(rows);
  if(rows.size)localStorage.setItem(reviewKey,JSON.stringify([...rows.values()]));
  else localStorage.removeItem(reviewKey);
 }catch{
  status.textContent='Não foi possível atualizar os temas neste navegador.';
  return false;
 }
 return true;
}
function renderReviews(){
 const panel=$('savedReviews');
 panel.replaceChildren();
 panel.hidden=true;
 if(!studiesAllowed())return;
 let rows;
 try{rows=readReviews()}catch{
  panel.hidden=false;
  panel.append(element('p','Não foi possível ler os temas. Confira as preferências em Meus estudos.'));
  return;
 }
 if(!rows.size)return;
 panel.hidden=false;
 const count=[...rows.values()].filter(r=>r.reviewed).length;
 const status=element('p','');
 status.setAttribute('role','status');
 const heading=element('h2','Temas salvos · '+count+' de '+rows.size+' revisados');
 heading.tabIndex=-1;
 panel.append(heading,element('p','Pratique com outro caso fictício. A marcação é sua e fica só neste navegador.'),status);
 if(count<rows.size){
  const today=element('button','Revisar hoje · '+(rows.size-count));
  today.className='primary';
  today.onclick=()=>{
   const next=panel.querySelector('[data-pending]');
   next.open=true;
   next.querySelector('summary').focus();
   next.scrollIntoView({block:'center'});
  };
  panel.append(today);
 }
 for(const {id,reviewed} of rows.values()){

  const topic=reviewTopics.get(id);
  const box=element('details','');
  box.className='comparison';
  if(!reviewed)box.dataset.pending='';
  const title=element('summary',topic.label);
  title.append(element('span',reviewed?'Revisado':'Pendente'));
  const solution=element('details','');
  const toggle=element('button',reviewed?'Marcar como pendente':'Marcar como revisado');
  solution.append(element('summary','Conferir resposta'),element('p',topic.answer),toggle);
  const remove=element('button','Excluir tema');
  function apply(change){
   if(!updateReviews(change,status))return;
   renderReviews();
   if(panel.hidden)$('specialty').focus();
   else panel.querySelector('h2')?.focus();
  }
  toggle.onclick=()=>apply(list=>{if(list.has(id))list.get(id).reviewed=!reviewed});
  remove.onclick=()=>apply(list=>list.delete(id));
  box.append(title,element('p',topic.question),solution,remove);
  panel.append(box);
 }
}
function saveControl(selected){
 const container=element('div','');
 container.id='saveTopics';
 const save=element('button','Salvar temas selecionados');
 const status=element('p','');
 status.setAttribute('role','status');
 const settings=element('a','Meus estudos · Preferências de privacidade ↗');
 settings.href='../#estudos';
 settings.target='_blank';
 settings.rel='noopener noreferrer';
 const help=element('p','Para retomar depois, habilite “Salvar listas e progresso de estudos” em Meus estudos. A consulta continua nesta aba.');
 function refresh(){
  const allowed=studiesAllowed();
  save.hidden=!allowed;
  save.disabled=!selected().length;
  settings.hidden=help.hidden=allowed;
 }
 save.onclick=()=>{
  const items=session.studyItems(selected());
  if(items.length&&updateReviews(list=>{
   for(const item of items)if(!list.has(item.id))list.set(item.id,item);
  },status))status.textContent='Temas salvos. Acesse pelo Workspace ou por Meus estudos após encerrar o treino.';
 };
 container.append(element('p','Só os temas escolhidos e o estado de revisão podem ficar neste navegador. A ficha não é salva.'),save,help,settings,status);
 refresh();
 return {container,refresh,status};
}
window.addEventListener('storage',event=>{
 if(event.key!==null&&![consentKey,reviewKey].includes(event.key))return;
 if(!session)renderReviews();
 else $('practice')?.dispatchEvent(new Event('refreshStudies'));
});
function practicePanel(suggestions){
 const panel=element('section','');
 panel.id='practice';
 const choices=element('fieldset','');
 choices.append(element('legend','Escolha o que praticar agora'));
 const start=element('button','Iniciar revisão');
 start.className='primary';
 start.disabled=true;
 const card=element('div','');
 card.className='exercise';
 card.hidden=true;
 const selected=()=>Array.from(choices.querySelectorAll('input:checked'),input=>input.value);
 const storage=saveControl(selected);
 panel.addEventListener('refreshStudies',()=>{storage.status.textContent='';storage.refresh()});
 for(const {skill,label} of suggestions){
  const option=element('label','');
  option.className='choice';
  const input=document.createElement('input');
  input.type='checkbox';
  input.value=skill;
  input.autocomplete='off';
  input.onchange=()=>{start.disabled=!selected().length;storage.status.textContent='';storage.refresh()};
  option.append(input,element('span',label));
  choices.append(option);
 }
 const quick=element('div','');
 quick.className='quickPractice';
 const first=suggestions[0];
 const train=action('Treinar este ponto',()=>begin([first.skill]));
 quick.append(element('span','Você marcou como pendente'),element('strong',first.label),train);
 choices.append(start,storage.container);
 panel.append(quick,element('p','Só entram aqui os objetivos marcados como não investigados ou não realizados. A revisão é opcional e termina ao sair.'),choices,card);
 function action(label,handler){
  const button=element('button',label);
  button.onclick=handler;
  return button;
 }
 function choose(){
  card.replaceChildren();
  card.hidden=true;
  quick.hidden=false;
  choices.hidden=false;
  choices.querySelector('input').focus();
 }
 function show(title,...content){
  const heading=element('h4',title);
  heading.tabIndex=-1;
  card.replaceChildren(heading,...content);
  heading.focus();
 }
 function round(items){
  let index=0;
  function next(){
   if(index===items.length){
    const again=items.filter(item=>!item.reviewed);
    const actions=element('div','');
    actions.className='row';
    if(again.length)actions.append(action('Repetir pendentes',()=>round(again)));
    actions.append(action('Escolher temas',choose));
    show('Rodada concluída',element('p','Revisados nesta rodada · '+(items.length-again.length)+' de '+items.length),
     element('p',again.length?'Para repetir · '+again.map(item=>item.label).join(' · '):'Você marcou todos os temas desta rodada como revisados.'),actions);
    return;
   }
   const item=items[index++];
   const {question,answer}=practice[item.id];
   const reveal=action('Conferir resposta',()=>{
    const solution=element('p',answer);
    solution.tabIndex=-1;
    const actions=element('div','');
    actions.className='row';
    actions.append(action('Repetir depois',next),action('Marcar como revisado',()=>{item.reviewed=true;next()}));
    reveal.replaceWith(solution,actions);
    solution.focus();
   });
   show(index+' de '+items.length+' · '+item.label,element('p','Novo caso fictício · Responda mentalmente antes de conferir.'),
    element('p',question),reveal,action('Voltar aos temas',choose));
  }
  next();
 }
 start.onclick=()=>begin(selected());
 function begin(skills){
  const items=session.studyItems(skills);
  if(!items.length)return;
  quick.hidden=true;
  choices.hidden=true;
  card.hidden=false;
  round(items.map(item=>({...item,label:suggestions.find(s=>'workspace/'+s.skill===item.id).label})));
 };
 return panel;
}
function finish(){
 const report=session.finish();
 noteTrace.clear();
 clearChecks();
 $('shortcuts').hidden=$('route').hidden=true;
 for(const button of $('summary').querySelectorAll('button'))button.remove();
 $('title').textContent='Treino concluído';
 $('stage').textContent='Sua revisão';
 $('reviewNote').textContent='Abra um objetivo e compare sua anotação com o caso.';
 const targets=element('ul','');
 targets.className='objectives';
 for(const row of session.preview().filter(row=>report.objectives.includes(row.id))){
  const field=template.find(field=>field.id===row.id);
  const item=element('li','');
  item.append(compareObjective(field,row));
  targets.append(item);
 }
 $('feedback').replaceChildren(element('h3','Objetivos do caso'),
  targets,element('h3','Para o próximo treino'));
 if(interview)$('feedback').prepend(interviewFeedback());
 if(report.suggestions.length)$('feedback').append(practicePanel(report.suggestions));
 if(!report.suggestions.length)$('feedback').append(element('p','Nenhuma omissão declarada nos objetivos. Campos pendentes não contam como acertos.'));
 $('edit').hidden=true;
 $('finish').textContent='Encerrar e limpar';
 focusTitle();
}
function clearNotes(){
 $('rawNotes').value='';
 $('noteCards').replaceChildren();
 $('gapList').replaceChildren();
 $('noteGaps').hidden=true;
 $('noteGaps').open=false;
 $('noteMessage').textContent='';
 $('noteInput').hidden=false;
 $('noteActions').hidden=true;
}
function discardNotes(){
 if(!$('rawNotes').value.trim()||($('noteInput').hidden&&!$('noteCards').childElementCount))return true;
 return window.confirm('Descartar as anotações ainda não aplicadas? Os campos já confirmados serão mantidos.');
}
function closeNotes(){
 if(!discardNotes())return;
 clearNotes();
 $('organizer').close();
 showStep(step);
 $('openNotes').focus();
}
$('openNotes').onclick=()=>{
 $('organizer').showModal();
 $('organizer').scrollTop=0;
 $('rawNotes').focus();
};
$('organizer').oncancel=event=>{event.preventDefault();closeNotes()};
$('closeNotes').onclick=$('doneNotes').onclick=closeNotes;
$('newNotes').onclick=()=>{
 if(!discardNotes())return;
 clearNotes();
 $('rawNotes').focus();
};
function previewNotes(){
 let lines;
 try{lines=organizeNotes($('rawNotes').value,template,$('suggestNotes').checked)}
 catch(error){$('noteMessage').textContent=error.message;return}
 const fields=template.filter(f=>f.kind==='relato');
 const message=$('noteMessage');
 const cards=$('noteCards');
 const proposals=new Set();
 let applied=0,total=lines.length,serial=0;
 function updateGaps(){
  const gaps=fields.filter(field=>incomplete(field,drafts.get(field.id)));
  message.textContent='Aplicadas · '+applied+' de '+total+'   /   Campos de texto a completar · '+gaps.length;
  $('noteGaps').hidden=!gaps.length;
  $('gapList').replaceChildren();
  for(const group of groups){
   const labels=gaps.filter(f=>f.section===group).map(f=>f.label);
   if(labels.length)$('gapList').append(element('strong',sections[group]),element('p',labels.join(' · ')));
  }
 }
 function refresh(){
  for(const item of proposals){
   const {target,area,warning,apply,current}=item;
   const field=fields.find(f=>f.id===target.value);
   const draft=drafts.get(target.value);
   const issue=noteConflict(field,draft,area.value);
   const repeated=field&&[...proposals].some(other=>other!==item&&other.target.value===field.id);
   const reminder=issue?'':checkRecord(field,{status:item.state.value,text:area.value});
   warning.textContent=issue||[repeated?'Mais de uma linha aponta para este campo. Compare antes de aplicar. Só uma poderá ser aceita.':'',reminder].filter(Boolean).join(' ');
   current.textContent=draft&&(draft.status!=='pendente'||draft.text)?'Na ficha · '+labels[draft.status]+' '+draft.text:'';
   apply.disabled=!!issue;
  }
 }
 function remove(item){
  proposals.delete(item);
  item.box.remove();
  refresh();
  if(!proposals.size)$('rawNotes').value='';
  (cards.querySelector('.splitTool textarea, .notePair:not([hidden]) select')||$('doneNotes')).focus();
 }
 function buildCard(line,number,origin){
  const index=serial++;
  const box=element('section','');
  box.className='noteCard';
  const pair=element('div','');
  pair.className='notePair';
  const source=element('div','');
  const editor=element('div','');
  const current=element('p','');
  source.append(element('strong',(origin===line.original?'Original · ':'Trecho · ')+number),element('p',line.original),current);
  if(origin!==line.original){
   const original=element('details','');
   original.append(element('summary','Ver linha original'),element('p',origin));
   source.append(original);
  }
  source.className='noteSource';
  function control(tag,title){
   const input=document.createElement(tag);
   const label=element('label',title);
   input.id='proposal-'+index+'-'+editor.childElementCount;
   input.autocomplete='off';
   label.htmlFor=input.id;
   editor.append(label,input);
   return input;
  }
  const target=control('select','Campo de destino');
  target.add(new Option('Escolha um campo',''));
  for(const group of groups){
   const options=document.createElement('optgroup');
   options.label=sections[group];
   for(const field of fields.filter(f=>f.section===group))options.append(new Option(field.label,field.id));
   if(options.childElementCount)target.append(options);
  }
  target.value=line.target;
  const method=element('div',line.method==='manual'?'Sem sugestão. Se houver mais de um assunto, separe as informações antes de aplicar.':
   (line.method==='frase'?'Sugestão pela frase · ':'Rótulo reconhecido · ')+target.selectedOptions[0].textContent);
  source.append(method);
  const state=control('select','Situação');
  for(const value of statesFor(fields[0]))state.add(new Option(labels[value],value));
  const area=control('textarea','Texto para a ficha');
  area.rows=3;
  area.spellcheck=false;
  area.value=line.text;
  const warning=element('small','');
  warning.setAttribute('role','status');
  const actions=element('div','');
  actions.className='row';
  const apply=element('button','Aplicar à ficha');
  apply.className='primary';
  const skip=element('button','Ignorar linha');
  const item={target,state,area,apply,warning,box,current};
  proposals.add(item);
  target.onchange=state.onchange=area.oninput=refresh;
  apply.onclick=()=>{
   const field=fields.find(f=>f.id===target.value);
   const draft=drafts.get(target.value);
   if(noteConflict(field,draft,area.value)||!statesFor(field).includes(state.value))return refresh();
   const accepted={status:state.value,text:area.value.trim()};
   noteTrace.set(field.id,{original:origin,fragment:line.original,before:{...draft},applied:{...accepted},edited:false});
   drafts.set(field.id,accepted);
   applied++;
   updateGaps();
   remove(item);
  };
  skip.onclick=()=>remove(item);
  actions.append(skip,apply);
  const divide=element('button','Separar trechos');
  divide.className='divideNote';
  divide.onclick=()=>{
   const base=area.value===line.text?line.original:area.value;
   const tool=element('div','');
   tool.className='splitTool';
   const input=document.createElement('textarea');
   input.id='split-'+index;
   input.rows=6;
   input.value=base;
   input.spellcheck=false;
   input.autocomplete='off';
   const label=element('label','Pressione Enter entre as ideias');
   label.htmlFor=input.id;
   const alert=element('p','');
   alert.setAttribute('role','status');
   const cancel=element('button','Cancelar divisão');
   const confirm=element('button','Criar trechos');
   confirm.className='primary';
   const controls=element('div','');
   controls.className='row';
   controls.append(cancel,confirm);
   tool.append(label,element('p','Mantenha as negativas junto do que foi negado. Confira o campo e a situação de cada trecho após a divisão. Nada será aplicado à ficha agora.'),input,alert,controls);
   pair.hidden=true;
   box.append(tool);
   cancel.onclick=()=>{
    tool.remove();
    pair.hidden=false;
    divide.focus();
   };
   let parts;
   function validate(){
    try{
     parts=splitNote(base,input.value,template,$('suggestNotes').checked,total);
     alert.textContent=parts.length+' trechos para conferir. A divisão substitui os destinos e situações desta proposta.';
     confirm.disabled=false;
    }catch(error){
     alert.textContent=error.message;
     confirm.disabled=true;
    }
   }
   confirm.onclick=()=>{
    validate();
    if(confirm.disabled)return;
    total+=parts.length-1;
    proposals.delete(item);
    const children=parts.map((part,i)=>buildCard(part,number+'.'+(i+1),origin));
    box.replaceWith(...children);
    updateGaps();
    refresh();
    children[0].querySelector('select').focus();
   };
   input.oninput=validate;
   validate();
   input.focus();
  };
  editor.append(warning,actions,divide);
  pair.append(source,editor);
  box.append(pair);
  return box;
 }
 lines.forEach((line,i)=>cards.append(buildCard(line,String(i+1),line.original)));
 $('noteInput').hidden=true;
 $('noteActions').hidden=false;
 updateGaps();
 refresh();
 message.focus();
}
$('parseNotes').onclick=previewNotes;
function reset(){
 $('suggestNotes').checked=true;
 clearNotes();
 if($('organizer').open)$('organizer').close();
 closeDocument();
 $('format').selectedIndex=0;
 session?.discard();
 session=null;
 interview=null;
 asked.clear();
 $('interview').replaceChildren();
 $('transcript').replaceChildren($('transcript').querySelector('summary'));
 $('transcript').querySelector('summary').textContent='Consultar o restante do caso';
 drafts.clear();
 noteTrace.clear();
 clearChecks();
 for(const id of ['fields','steps','summary','feedback','pendingField'])$(id).replaceChildren();
 $('progress').value=0;
 $('count').textContent=$('stage').textContent=$('error').textContent='';
 $('session').hidden=true;
 $('welcome').hidden=false;
 renderReviews();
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
 if(asked.size||[...drafts.values()].some(r=>r.status!=='pendente'||r.text))$('confirmExit').showModal();
 else leave();
}
$('start').onclick=()=>{
 prepareCase();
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
 if($('answerLink'))$('answerLink').hidden=session.mode==='livre';
 if(session.mode==='livre')$('fields').querySelector('.answerSource')?.remove();
 updateShortcuts();
 for(const tip of document.querySelectorAll('.entry p'))tip.hidden=session.mode==='livre';
};
$('reviewNow').onclick=review;
$('prev').onclick=()=>showStep(step-1);
$('next').onclick=()=>step===groups.length-1?review():showStep(step+1);
$('edit').onclick=()=>{
 const openFields=new Set([...$('fields').querySelectorAll('details.entry[open] textarea')].map(area=>area.id));
 session.edit();
 showStep(step);
 for(const entry of $('fields').querySelectorAll('details.entry')){
  entry.open=openFields.has(entry.querySelector('textarea').id);
 }
};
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
 if(!session&&location.hash==='#pratica')return;
 if($('organizer').open){history.pushState(null,'','#treino');closeNotes();return}
 if(!$('documents').hidden){history.pushState(null,'','#treino');$('backReview').click();return}
 if(session){
  history.pushState(null,'','#treino');
  requestExit();
 }else if(location.hash)history.replaceState(null,'',location.pathname);
});
window.addEventListener('pagehide',reset);
window.addEventListener('pageshow',()=>{
 if(!session){
  updateBrief();
  renderReviews();
  if(location.hash==='#savedReviews'&&!$('savedReviews').hidden)$('savedReviews').scrollIntoView();
 }
 if(!session&&location.hash&&location.hash!=='#pratica')history.replaceState(null,'',location.pathname);
});
const scenarios={
 'Clínica Médica':{
  id:'demo-01',interview:generalInterview,opening:document.querySelector('blockquote').textContent,number:'01',title:'Anamnese geral',details:generalDetails,
  checks:{
   'motivo.principal':'A queixa foi cansaço há três dias, com piora ontem. A preocupação era o impacto no trabalho.',
   'historia.inicio':'O início foi gradual, após a mudança de turno. O relato indica uma sequência temporal, sem estabelecer a causa.',
   'historia.evolucao':'O cansaço é maior no fim do expediente. Ontem foram necessárias duas pausas. O repouso trouxe alívio parcial.',
   'medicamentos.alergias':'A pessoa não sabe se já teve reação alérgica. Não há confirmação de ausência de alergias.'
  },
  quote:'“Vim porque estou com cansaço há três dias. Piorou ontem. Não uso medicamentos e não sei se tenho alergias.”'
 },
 'Cardiologia':{
  id:'cardio-01',interview:cardioInterview,number:'02',title:'Palpitações intermitentes',
  checks:{
   'historia.caracteristicas':'A pessoa percebeu batimentos rápidos e ritmados. Não mediu o pulso durante as crises. A medida de hoje foi feita em repouso.',
   'historia.padrao':'Foram três episódios em duas semanas, com cerca de dois minutos cada. O último foi ontem.',
   'historia.associados':'Houve tontura no último episódio. A pessoa negou desmaio, dor no peito e falta de ar.',
   'antecedentes.familia':'O pai trata uma arritmia desde os 60 anos. O tipo é desconhecido. A pessoa não conhece casos de morte súbita na família.',
   'habitos.estimulantes':'O consumo passou de uma para quatro xícaras por dia há um mês. A pessoa negou energéticos. A sequência temporal não comprova causalidade.',
   'exame.cardio':'A ausculta descreve o momento da consulta. O ritmo durante as palpitações não foi documentado por esse exame.'
  },
  quote:'“Há duas semanas meu coração dispara de vez em quando. Agora não estou sentindo nada.”',
  details:{
   contexto:'Consulta ambulatorial de uma pessoa de 42 anos que trabalha em uma biblioteca e relata a própria história.',
   motivo:story(cardioInterview.motivo),
   historia:story(cardioInterview.historia),
   sistemas:story(cardioInterview.sistemas),
   antecedentes:story(cardioInterview.antecedentes),
   medicamentos:story(cardioInterview.medicamentos),
   habitos:story(cardioInterview.habitos),
   exame:'Exame simulado em repouso, entre episódios. Distinga o pulso observado hoje dos batimentos descritos durante as crises.',
   sintese:'Resuma os episódios e separe os sintomas relatados dos achados de hoje. Indique o que falta esclarecer.'
  }
 }
};
let specialty,template,details;
$('simulate').onchange=$('readCase').onchange=updateBrief;
function updateBrief(){
 const scenario=scenarios[$('specialty').value];
 document.querySelector('blockquote').textContent=scenario.opening||scenario.quote;
 $('start').textContent=$('simulate').checked?'Começar entrevista →':'Começar estudo →';
}
$('specialty').onchange=updateBrief;
function prepareCase(){
 specialty=$('specialty').value;
 const scenario=scenarios[specialty];
 details=scenario.details;
 session=startSession({caseId:scenario.id,mode:'guiado'});
 template=session.fields;
 interview=$('simulate').checked?scenario.interview:null;
 $('caseLabel').textContent=specialty+' · '+(interview?'Entrevista':'Anamnese');
 $('quote').textContent=interview?scenario.opening||scenario.quote:scenario.quote;
 const transcript=$('transcript');
 transcript.replaceChildren(transcript.querySelector('summary'));
 transcript.querySelector('summary').textContent='Consultar o restante do caso';
 if(interview)return;
 transcript.append(element('p',scenario.quote));
 for(const key of groups.slice(0,-1)){
  transcript.append(element('strong',sections[key]),element('p',details[key]));
 }
}
$('start').disabled=false;

// Build a separate print surface. The blank form reads only the template.
function renderNarrative(paper,rows){
 const paragraphs=narrativeSections(template,rows);
 const pending=template.filter(field=>rows.get(field.id).status==='pendente').length;
 paper.append(element('p','Organização local por regras · '+pending+' de '+template.length+' campos pendentes.'));
 if(!paragraphs.size){
  paper.append(element('p','Nenhum registro confirmado. Volte à revisão para preencher a ficha antes de imprimir.'));
  $('print').disabled=true;
  return;
 }
 const editable=session.phase==='revisao';
 for(const [group,entries] of paragraphs){
  const section=element('section','');
  section.append(element('h2',sections[group]));
  const paragraph=element('p','');
  paragraph.className='narrative';
  const sources=element('details','');
  sources.className='narrativeSources';
  sources.append(element('summary',(editable?'Conferir ou editar campos':'Conferir campos')+' ('+entries.length+')'));
  for(const {id,label,sentence} of entries){
   const row=rows.get(id);
   const fragment=element('span','');
   fragment.append(element('b',label+' — '),sentence);
   paragraph.append(fragment,' ');
   const source=element('div','');
   source.append(element('strong',label),element('p',labels[row.status]));
   if(row.text)source.append(element('p',row.text));
   if(editable){
    const edit=element('button','Editar campo');
    edit.setAttribute('aria-label','Editar '+label);
    edit.onclick=()=>{closeDocument();jumpTo(id)};
    source.append(edit);
   }
   sources.append(source);
  }
  section.append(paragraph,sources);
  paper.append(section);
 }
}
function previewDocument(){
 $('print').disabled=false;
 const format=$('format').value;
 const blank=format==='blank';
 const brief=format==='brief';
 const paper=$('paper');
 paper.dataset.format=format;
 const rows=blank?null:new Map(session.preview().map(row=>[row.id,row]));
 paper.replaceChildren(element('strong','ALRAMED  /  '+specialty+' · Exercício fictício'),
  element('h1',$('format').selectedOptions[0].textContent),
  element('p','Uso educacional · Sem validade assistencial'));
 if(brief){
  const pending=[...rows.values()].filter(row=>row.status==='pendente').length;
  paper.append(element('p','Somente itens preenchidos · '+pending+' de '+template.length+' campos pendentes.'));
 }
 function block(title,fields){
  const part=element('section','');
  part.append(element('h2',title));
  const pending=[];
  for(const field of fields){
   const row=rows?.get(field.id);
   if(row?.status==='pendente'){pending.push(field.label);continue}
   const item=element('div','');
   item.className='paperRow';
   item.append(element('b',field.label+(blank&&field.unit?' ('+field.unit+')':'')));
   if(!blank){
    const value=row.text+(field.unit&&row.text?' '+field.unit:'');
    const state=['registrado','medido'].includes(row.status)?'':labels[row.status];
    const mismatch=transcriptionMismatch(field,row);
    item.append(element('span',[state,value,mismatch?'Conferir transcrição':''].filter(Boolean).join(' · ')));
   }
   part.append(item);
  }
  if(pending.length&&!brief)part.append(element('p','Pendente — '+pending.join(' · ')));
  if(part.children.length>1)paper.append(part);
 }
 if(format==='narrative')renderNarrative(paper,rows);
 else if(format==='soap'){
  block('S · Subjetivo',template.filter(f=>!['exame','sintese'].includes(f.section)));
  block('O · Objetivo',template.filter(f=>f.section==='exame'));
  block('A · Avaliação do estudante',template.filter(f=>f.id==='sintese.resumo'));
  block('P · Plano de estudo',template.filter(f=>f.id==='sintese.lacunas'));
 }else{
  for(const group of groups)block(sections[group],template.filter(f=>f.section===group));
 }
 $('documents').hidden=false;
 document.querySelector('main').hidden=true;
 document.querySelector('header').hidden=true;
 window.scrollTo(0,0);
 paper.focus({preventScroll:true});
}
function closeDocument(){
 $('documents').hidden=true;
 $('paper').replaceChildren();
 document.querySelector('main').hidden=false;
 document.querySelector('header').hidden=false;
}
$('preview').onclick=previewDocument;
$('backReview').onclick=()=>{closeDocument();$('preview').focus()};
$('print').onclick=()=>window.print();

// Apply the saved preference only while theme storage is allowed.
const deviceTheme=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){
 let value;
 try{
  const consent=JSON.parse(localStorage.getItem('alramed-consent-v1'));
  if(consent?.theme===true&&typeof consent.fav==='boolean')value=localStorage.getItem('alramed-theme');
 }catch{}
 document.documentElement.dataset.theme=['light','dark'].includes(value)?value:deviceTheme.matches?'dark':'light';
}
deviceTheme.addEventListener('change',applyTheme);
window.addEventListener('pageshow',applyTheme);
window.addEventListener('storage',applyTheme);
applyTheme();

// Estações autorais. Só os códigos de competências ligam a prática à ficha anterior.
function setupAcademy(){
 const root=$('academy'), key='alramed-academia-v1';
 const areas=['Clínica Médica','Cardiologia'];
 // Índices persistidos na versão 1. Acrescentar temas ao fim, sem reordenar.
 const topics=['entrevista.motivo','entrevista.cronologia','entrevista.alergias',
  'cardio.episodios','cardio.associados','cardio.familia','cardio.exposicoes','cardio.ausculta',
  'treino.medida'].map(skill=>'workspace/'+skill);
 const label=i=>reviewTopics.get(topics[i]).label;
 const stations=[
  [0,'Lia, 28 anos','O sono mudou e estou cansada.',[
   [0,'O que mais a incomoda?','Não consigo acompanhar as aulas por causa do cansaço.'],
   [1,'Quando começou e como evoluiu?','Há dez dias. Ficou mais frequente nesta semana.'],
   [2,'Já teve reação a algum medicamento?','Tive manchas na infância. Não sei o nome do remédio.'],
   [8,'Consultar o exame físico','Temperatura registrada de 36,6 °C. Sem outras medidas no roteiro.']]],
  [0,'Caio, 41 anos','Minha voz está diferente.',[
   [0,'O que o trouxe aqui hoje?','A rouquidão está atrapalhando meu trabalho como professor.'],
   [1,'Como a voz mudou ao longo dos dias?','Há seis dias comecei a ficar rouco no fim do dia. Hoje acordei assim.'],
   [2,'Lembra de alguma reação a medicamentos?','Não me lembro de ter tido reação.'],
   [8,'Consultar o exame físico','Temperatura registrada de 36,8 °C. O exame da garganta não foi descrito.']]],
  [1,'Bia, 32 anos','Às vezes meu coração dispara.',[
   [3,'Quantas vezes aconteceu e quanto durou?','Duas vezes ontem, cerca de um minuto cada.'],
   [4,'O que sentiu junto?','Minhas mãos tremeram.'],
   [5,'Há algum histórico cardíaco na família?','Meu pai usa marca-passo. Não sei por quê.'],
   [6,'O que consumiu naquele dia?','Tomei dois cafés antes de sair.'],
   [7,'Consultar a ausculta','O roteiro não traz descrição da ausculta.']]],
  [1,'Rui, 54 anos','Sinto umas batidas diferentes.',[
   [3,'Com que frequência e por quanto tempo?','Aconteceu três vezes neste mês, por alguns segundos.'],
   [4,'Houve algo mais nesses momentos?','Senti tontura na segunda vez.'],
   [5,'O que sabe sobre o histórico da família?','Não conheço meus parentes biológicos.'],
   [6,'Usou medicamentos ou estimulantes?','Usei um descongestionante naquele dia. Não sei qual.'],
   [7,'Consultar a ausculta','O examinador descreveu ritmo regular no momento do exame. Sem registro durante os episódios.']]]
 ];
 const card=i=>i===8?{question:'A ficha informa apenas 36,6 °C. Como registrar a pressão?',answer:'Pressão não informada. A temperatura não fornece o valor da pressão.'}:practice[topics[i]];
 const title=i=>i===8?'Medidas do exame':label(i);
 const area=i=>i>=3&&i<=7?1:0;
 const add=(tag,value='',parent=root)=>{
  const node=element(tag,value);
  parent.append(node);
  return node;
 };
 function action(text,fn,primary=false,parent=root){
  const button=add('button',text,parent);
  button.type='button';
  button.onclick=fn;
  if(primary)button.className='primary';
  return button;
 }
 // Consultório. Só o resumo de atividades usa o armazenamento opcional do treino.
 const visit=$('visit');
 let selected=0, encounter=null;
 const findings=[
  ['Pressão arterial','112/72 mmHg','124/78 mmHg','116/74 mmHg','128/80 mmHg'],
  ['Frequência cardíaca','76 bpm','80 bpm','82 bpm','78 bpm'],
  ['Ausculta cardíaca','Ritmo regular.','Ritmo regular.',stations[2][3].at(-1)[2],stations[3][3].at(-1)[2]],
  ['Ausculta pulmonar','Sons respiratórios presentes nos dois lados.','Sem ruídos adicionais descritos.','Sons respiratórios presentes nos dois lados.','Sem ruídos adicionais descritos.'],
  ['Perfusão periférica','Enchimento capilar de 2 s.','Enchimento capilar de 2 s.','Enchimento capilar de 1 s.','Enchimento capilar de 2 s.'],
  ['Temperatura','36,6 °C','36,8 °C','36,5 °C','36,4 °C']
 ];
 const fields=['Hipótese diagnóstica','Diagnósticos diferenciais','Exames complementares','Conduta proposta'];
 // Desdobramentos dos fatos já presentes nas quatro estações.
 const followUps=[
  {drug:'Não lembro o nome do remédio. Eu era criança.'},
  {drug:'Não lembro de ter tido uma reação a remédios.'},
  {count:'Foram duas vezes ontem.',duration:'Cerca de um minuto de cada vez.',occasion:'Não sei dizer em qual das vezes. Lembro das mãos tremendo.',drink:'Tomei dois cafés antes de sair.'},
  {count:'Foram três vezes neste mês.',duration:'Só alguns segundos.',occasion:'Na segunda vez. Foi quando senti tontura.',drink:'O que lembro é de ter usado um descongestionante naquele dia.'}
 ];
 const voices=[
  {hello:'Oi, tudo bem?',ack:'Obrigada por ouvir.',
   details:{0:'O que está difícil é acompanhar as aulas.',1:'Faz dez dias que começou. Nesta semana isso ficou mais frequente.',2:'Não lembro o nome. Só lembro das manchas quando eu era criança.'}},
  {hello:'Bom dia!',ack:'Obrigado.',
   details:{0:'Sou professor. A rouquidão atrapalha quando dou aula.',1:'Antes era no fim do dia. Hoje já acordei rouco.',2:'Não me vem à cabeça nenhuma reação.'}},
  {hello:'Oi!',ack:'Obrigada pela atenção.',
   details:{3:'Foi ontem, duas vezes. Acho que durou um minuto de cada vez.',4:'Notei minhas mãos tremendo.',5:'Não sei por que meu pai usa marca-passo.',6:'Foram dois cafés, antes de sair.'}},
  {hello:'Olá.',ack:'Certo, obrigado.',
   details:{3:'Três vezes neste mês. Durou só alguns segundos.',4:'Na segunda vez eu fiquei tonto.',5:'Não conheço meus parentes biológicos.',6:'Era um descongestionante. Não lembro o nome.'}}
 ];
 function preview(){
  const [,name,line]=stations[selected];
  $('initial').textContent=name[0];
  $('patientName').textContent=name;
  $('openingLine').textContent='“'+line+'”';
 }
 $('clinicArea').onchange=()=>{selected=Number($('clinicArea').value)*2;preview()};
 $('switchPatient').onclick=()=>{selected=selected%2?selected-1:selected+1;preview()};
 $('openingLine').setAttribute('aria-live','polite');
 preview();
 // Uma conexão por vez, descartada ao sair ou cancelar. Nenhuma sondagem na abertura.
 let provider=null;
 const engineStatus=$('engineStatus');
 function report(message){
  engineStatus.textContent=message;
  if($('inVisitStatus'))$('inVisitStatus').textContent=message;
 }
 function disconnect(message='Modo padrão ativo.'){
  const old=provider;
  provider=null;
  old?.abort.abort();
  $('connectLight').disabled=$('checkGPU').disabled=$('connectBrowser').disabled=$('connectOllama').disabled=false;
  $('aiDownload').hidden=true;
  $('disconnectAI').hidden=true;
  $('beginVisit').textContent='Iniciar consulta →';
  if($('stopInVisit'))$('stopInVisit').hidden=true;
  report(message);
  if(old?.worker){
   old.worker.onmessage=null;
   old.worker.terminate();
  }
 }
 function workerRequest(engine,data,signal){
  return new Promise((resolve,reject)=>{
   const fail=()=>reject(Error('Modelo indisponível'));
   const worker=engine.worker;
   worker.onerror=fail;
   worker.onmessageerror=fail;
   worker.onmessage=({data:message})=>{
    if(provider!==engine)return;
    if(message.failed){engine.phase=message.phase;return fail()}
    if(Number.isFinite(message.progress)){
     const percent=Math.max(0,Math.min(100,Math.floor(message.progress*100)));
     if(percent===100){
      $('aiDownload').hidden=true;
      report('Download concluído. Preparando a IA no aparelho…');
      return;
     }
     $('aiDownload').hidden=false;
     $('aiDownload').value=percent;
     report('Carregando Qwen no navegador · '+percent+'%');
    }else if(message.ready||typeof message.content==='string')resolve(message.content);
   };
   signal.addEventListener('abort',fail,{once:true});
   worker.postMessage(data);
  });
 }
 async function runEngine(engine,job,ms){
  const request=new AbortController();
  const stop=()=>request.abort();
  engine.abort.signal.addEventListener('abort',stop,{once:true});
  let timer;
  const deadline=new Promise((_,reject)=>{
   timer=setTimeout(()=>{
    engine.phase='timeout';
    reject(Error('Tempo de resposta esgotado'));
    stop();
   },ms);
  });
  const hint=job.type==='generate'?setTimeout(()=>{
   if(provider===engine)report(engine.ready?'Aguardando resposta. Desative a IA para usar o roteiro agora.':'Aguardando o teste. Você pode iniciar a consulta no modo padrão agora.');
  },12000):null;
  try{
   const operation=engine.worker?workerRequest(engine,job,request.signal):ollamaChat(job,request.signal);
   return await Promise.race([operation,deadline]);
  }finally{
   clearTimeout(timer);
   clearTimeout(hint);
   engine.abort.signal.removeEventListener('abort',stop);
  }
 }
 async function gpuAvailable(){
  if(!navigator.gpu?.requestAdapter||typeof Worker==='undefined')return false;
  let timer;
  try{
   return !!await Promise.race([
    navigator.gpu.requestAdapter(),
    new Promise(resolve=>{timer=setTimeout(()=>resolve(null),10000)})
   ]);
  }catch{return false}
  finally{clearTimeout(timer)}
 }
 const noGpu='WebGPU indisponível neste navegador. Nenhum modelo foi baixado. Escolha o modelo leve, que usa o processador.';
 $('checkGPU').onclick=async()=>{
  const button=$('checkGPU');
  button.disabled=true;
  $('gpuResult').textContent='Verificando WebGPU…';
  const available=await gpuAvailable();
  $('gpuResult').textContent=available?'WebGPU disponível. O teste não baixou arquivos. A execução ainda depende de memória e conexão.':noGpu;
  button.disabled=!!provider;
 };
 async function connect(browser,light=false){
  if(provider)return;
  const e={abort:new AbortController(),light,name:browser?(light?'Qwen leve no navegador':'Qwen no navegador'):'Ollama · Qwen',ready:false};
  provider=e;
  $('connectLight').disabled=$('checkGPU').disabled=$('connectBrowser').disabled=$('connectOllama').disabled=true;
  $('beginVisit').textContent='Iniciar sem esperar pela IA →';
  $('engineSettings').open=false;
  $('disconnectAI').textContent='Cancelar e usar o modo padrão';
  $('disconnectAI').hidden=false;
  $('beginVisit').scrollIntoView({block:'nearest'});
  report(browser?'Conferindo compatibilidade…':'Testando o Ollama neste computador…');
  try{
   if(browser){
    const compatible=light?typeof WebAssembly==='object'&&typeof Worker==='function':await gpuAvailable();
    if(provider!==e)return;
    if(!compatible)return disconnect(light?'WebAssembly indisponível. Use o modo padrão.':noGpu);
    report('Carregando o módulo de IA…');
    e.phase='module';
    e.worker=new Worker(new URL('./session.mjs',import.meta.url),{type:'module'});
    await runEngine(e,{type:'load',light},900000);
    if(provider!==e)return;
   }
   $('aiDownload').hidden=true;
   e.phase='generation';
   report('Conferindo uma resposta fictícia…');
   const probe=browser?browserDialogue(3,'Sentiu algo junto?','',4):dialogueRequest(0,'Quando começou o cansaço?','Estou cansada.',1);
   const content=await runEngine(e,{type:'generate',messages:probe.messages,schema:probe.schema},light?60000:browser?300000:90000);
   if(provider!==e)return;
   if(!probe.verify(content)){e.phase='format';throw Error('Resposta incompatível')}
   e.ready=true;
   $('disconnectAI').textContent='Desativar IA';
   $('beginVisit').textContent='Iniciar consulta com IA →';
   report(e.name+' ativo. Inicie a consulta e digite sua pergunta.');
  }catch{
   if(provider!==e)return;
   const errors={
    module:'Não foi possível carregar o módulo de IA. Confira o acesso à internet.',
    weights:'Falha ao carregar o modelo. Confira a conexão e o espaço disponível.',
    generation:'O navegador interrompeu a geração da resposta.',
    format:'O modelo respondeu fora do formato esperado.',
    timeout:'O aparelho demorou demais para concluir o teste.'
   };
   const hint=!light&&e.phase!=='module'?' Experimente a versão leve.':'';
   disconnect(browser?(errors[e.phase]||'Falha ao iniciar a IA.')+hint+' Modo padrão ativo.':'Falha no teste do Ollama. Confira o modelo, a origem permitida e a permissão de rede local. Modo padrão ativo.');
  }
 }
 $('connectLight').onclick=()=>connect(true,true);
 $('connectBrowser').onclick=()=>connect(true);
 $('connectOllama').onclick=()=>connect(false);
 $('disconnectAI').onclick=()=>disconnect();
 window.addEventListener('pagehide',()=>disconnect());
 $('allowedOrigin').textContent=location.origin;
 function quitVisit(){
  if(provider)disconnect();
  encounter=null;
  visit.replaceChildren();
  visit.hidden=true;
  $('welcome').hidden=false;
  $('beginVisit').focus();
 }
 function backVisit(){
  if(encounter.step===0||encounter.step===3){
   if(!encounter.step&&(encounter.chat.length||encounter.draft||encounter.exam.size||encounter.notes.some(Boolean))&&!confirm('Sair e descartar a conversa?'))return;
   quitVisit();
   history.replaceState(null,'',location.pathname);
  }else drawVisit(encounter.step-1);
 }
 // Suporta Voltar do navegador sem misturar o histórico da ficha guiada.
 window.addEventListener('popstate',event=>{
  if(!encounter)return;
  event.stopImmediatePropagation();
  backVisit();
  if(encounter)history.pushState(null,'','#consulta');
 },true);
 window.addEventListener('pagehide',()=>{if(encounter)quitVisit()});
 $('beginVisit').disabled=false;
 $('beginVisit').onclick=()=>{
  if(provider&&!provider.ready)disconnect();
  encounter={step:0,last:null,repeats:0,multi:0,chat:[],seen:new Set(),exam:new Set(),notes:fields.map(()=>''),draft:''};
  history.pushState(null,'','#consulta');
  $('welcome').hidden=true;
  visit.hidden=false;
  drawVisit(0);
 };
 function drawVisit(step){
  if(step!==0&&$('askPatient')?.disabled&&provider)disconnect();
  if(step===3&&provider)disconnect();
  const v=encounter;
  v.step=step;
  const [a,name,line,items]=stations[selected],first=name.split(',')[0];
  visit.replaceChildren();
  const top=add('div','',visit);
  top.className='row';
  action(step===0?'← Sair':step===3?'← Encerrar':'← Voltar',backVisit,false,top);
  add('small',step===3?'Consulta concluída':'Etapa '+(step+1)+' de 3',top);
  const h=add('h1',[name,'Exame físico','Seu raciocínio','Resumo da consulta'][step],visit);
  h.tabIndex=-1;
  h.focus({preventScroll:true});
  window.scrollTo(0,0);
  const panel=add('div','',visit);
  panel.className='panel';
  function logMessages(container){
   container.replaceChildren();
   const bubble=(speaker,text,mine)=>{
    const row=add('div','',container);
    row.className=mine?'bubble mine':'bubble';
    add('strong',speaker,row);
    add('div',text,row);
   };
   bubble(first,line,false);
   for(const [q,r] of v.chat){bubble('Você',q,true);bubble(first,r,false)}
   container.scrollTop=container.scrollHeight;
  }
  function historyPanel(){
   const details=add('details','',panel);
   add('summary','Consultar entrevista e achados · '+first,details);
   const list=add('div','',details);
   logMessages(list);
   for(const i of v.exam)add('p',findings[i][0]+' · '+findings[i][selected+1],details);
  }
  function next(text,n){action(text,()=>drawVisit(n),true,visit)}
  if(step===0){
   if(provider?.ready){
    const badge=add('div','',panel);
    badge.className='row';
    add('small',provider.name+' ativo',badge).id='inVisitStatus';
    action('Desativar IA',()=>disconnect(),false,badge).id='stopInVisit';
   }
   const list=add('div','',panel);
   list.className='conversation';
   list.setAttribute('role','log');
   list.setAttribute('aria-label','Entrevista');
   const form=add('form','',panel);
   add('label','O que você quer perguntar?',form).htmlFor='askPatient';
   const compose=add('div','',form);
   compose.className='compose';
   const input=add('input','',compose);
   input.id='askPatient';
   input.maxLength=240;
   input.autocomplete='off';
   input.value=v.draft;
   input.oninput=()=>{v.draft=input.value};
   input.placeholder=a?'Quanto tempo durou?':'Quando começou?';
   add('button','Enviar',compose).type='submit';
   const status=add('div','',form);
   status.setAttribute('role','status');
   const suggest=add('div','',panel);
   suggest.className='suggest';
   const interviewItems=items.slice(0,-1);
   function refresh(){
    logMessages(list);
    suggest.replaceChildren();
    const left=interviewItems.filter(([i])=>!v.seen.has(i));
    if(v.last!==null)action('Pode explicar melhor?',()=>reply('Pode explicar melhor?',interviewItems.find(([i])=>i===v.last),true),false,suggest);
    add('small',left.length?'Ou escolha uma pergunta':'Entrevista completa. Siga para o exame.',suggest);
    for(const item of left)action(item[1],()=>reply(item[1],item),false,suggest);
    if(v.seen.size)action(v.seen.size===1?'Pode dizer de outro jeito?':'Pode resumir até aqui?',()=>narrate(v.seen.size===1),false,suggest);
    const earlier=interviewItems.filter(([i])=>v.seen.has(i)&&i!==v.last);
    if(earlier.length){
     const recall=add('details','',suggest);
     add('summary','Retomar um assunto',recall);
     for(const item of earlier)action(item[1],()=>reply(item[1],item,true),false,recall);
    }
   }
   const voice=voices[selected];
   let pending=false;
   function showTurn(q,r){
    v.chat.push([q,r]);
    input.value=v.draft='';
    status.textContent='';
    refresh();
    list.scrollIntoView({block:'nearest'});
   }
   function narrate(one,q=one?'Pode dizer de outro jeito?':'Pode resumir até aqui?'){
    if(pending)return;
    const ids=interviewItems.map(([id])=>id).filter(id=>v.seen.has(id)&&(!one||id===v.last));
    const response=patientSpeech(selected,ids,v.chat.at(-1)?.[1]);
    showTurn(q,response||line);
   }
   function reply(q,item,follow=false,part,generated){
    if(pending)return;
    const [id,,answer]=item;
    const repeat=v.seen.has(id);
    v.seen.add(id);
    v.last=id;
    if(!v.firstAsked)v.firstAsked=q;
    if(generated){
     if(repeat&&!follow)v.repeats++;
     return showTurn(q,generated);
    }
    if(repeat&&!follow){
     v.repeats++;
     return narrate(true,q);
    }
    const detail=followUps[selected][part]??voice.details[id];
    const response=follow&&detail?detail:answer;
    showTurn(q,response);
   }
   form.onsubmit=async e=>{
    e.preventDefault();
    if(pending)return;
    const q=input.value.trim();
    if(!q)return;
    if(status.textContent)refresh();
    let turn=interviewTurn(q,a,v.last,v.seen);
    if(turn.kind==='recap'||turn.kind==='rephrase')return narrate(turn.kind==='rephrase',q);
    if(turn.kind==='identity')return showTurn(q,'Sou '+first+', tenho '+name.split(', ')[1]+'.');
    if(turn.kind==='hello')return showTurn(q,voice.hello+' '+line);
    if(turn.kind==='ack')return showTurn(q,voice.ack);
    if(turn.kind==='boundary'){
     status.textContent='Este paciente só responde sobre a própria história. Pergunte sobre a queixa.';
     return;
    }
    if(turn.kind==='multiple'){
     v.multi++;
     status.textContent='Encontrei mais de um assunto. Qual você quer perguntar primeiro?';
     suggest.replaceChildren();
     for(const id of turn.ids){
      const item=interviewItems.find(([i])=>i===id);
      if(item)action(item[1],()=>reply(item[1],item),false,suggest);
     }
     action('Ver todas as sugestões',()=>{status.textContent='';refresh()},false,suggest);
     return;
    }
    if(provider?.ready&&!turn.part&&!turn.follow){
     const e=provider;
     const generate=async id=>{
      const job=(e.worker?browserDialogue:dialogueRequest)(selected,q,v.chat.at(-1)?.[1]||line,id);
      const content=await runEngine(e,{type:'generate',messages:job.messages,schema:job.schema},e.light?30000:e.worker?180000:45000);
      return job.verify(content);
     };
     pending=input.disabled=true;
     status.textContent='O paciente está respondendo…';
     let result;
     try{
      const id=turn.id??(await generate(null))?.id;
      if(id!=null&&provider===e&&form.isConnected)result=await generate(id);
     }catch{
      if(provider===e)disconnect(e.phase==='timeout'?'A IA demorou. A consulta continua no modo padrão.':'Modelo interrompido. Modo padrão ativo.');
     }finally{pending=input.disabled=false}
     if(encounter!==v||!form.isConnected)return;
     if(provider===e&&result){
      report(e.name+' · Resposta gerada');
      return reply(q,interviewItems.find(([i])=>i===result.id),false,null,result.text);
     }
     if(provider===e)report(e.name+' · Usando o roteiro nesta pergunta');
    }
    // Apenas o servidor local do piloto inclui essa opção. Nunca faz chamadas no site público.
    if(turn.kind==='unknown'&&$('localPilot')?.checked&&location.hostname==='127.0.0.1'){
     pending=input.disabled=true;
     status.textContent='Interpretando a pergunta no computador…';
     try{
      const response=await fetch('/interpretar',{method:'POST',headers:{'Content-Type':'application/json'},
       body:JSON.stringify({question:q,area:a,last:v.last}),signal:AbortSignal.timeout(12000)});
      if(response.ok){
       const {id}=await response.json();
       if(interviewItems.some(([i])=>i===id))turn={kind:'topic',id};
      }
     }catch{/* Continua com as sugestões locais. */}
     finally{pending=input.disabled=false}
     if(encounter!==v||!form.isConnected)return;
    }
    const item=interviewItems.find(([i])=>i===turn.id);
    if(!item){
     status.textContent='O modelo não reconheceu a pergunta. Reformule ou toque em uma sugestão.';
     return;
    }
    reply(q,item,turn.follow,turn.part);
   };
   refresh();
   next('Ir para o exame físico →',1);
   add('p','IA local · Caso fictício. As reformulações usam os fatos do roteiro. O modelo pode confundir perguntas. A conversa é descartada ao sair.',visit);
  }else if(step===1){
   historyPanel();
   add('p','Toque em cada exame que quiser realizar em '+first+'.',panel);
   const grid=add('div','',panel);
   grid.className='examGrid';
   findings.forEach((row,i)=>{
    const btn=action(row[0],()=>{v.exam.add(i);show()},false,grid);
    function show(){
     btn.disabled=true;
     add('strong',row[selected+1],btn);
    }
    if(v.exam.has(i))show();
   });
   next('Registrar meu raciocínio →',2);
  }else if(step===2){
   historyPanel();
   add('p','Anotações opcionais para discutir com seu professor. O sistema não corrige decisões clínicas.',panel);
   fields.forEach((caption,i)=>{
    const label=add('label',caption,panel);
    const input=add('textarea','',label);
    input.rows=2;
    input.autocomplete='off';
    input.value=v.notes[i];
    input.oninput=()=>{v.notes[i]=input.value};
   });
   next('Finalizar consulta',3);
  }else{
   // Uma competência de exame por estação, mesmo quando o aluno investiga outros achados.
   if(v.exam.has(a?2:5))v.seen.add(a?7:8);
   const missing=items.filter(([i])=>!v.seen.has(i));
   for(const [i] of missing)mark(i,'gap');
   record(a,'station',v.seen.size,items.length);
   add('h2',v.seen.size+' de '+items.length+' objetivos explorados',panel);
   add('p','Entrevista · '+[...v.seen].filter(i=>i<7).length+' de '+(items.length-1)+' temas. Exame físico · '+v.exam.size+' de 6 itens consultados.',panel);
   add('p','O objetivo do exame neste caso era '+(a?'consultar a ausculta cardíaca.':'conferir a temperatura.')+' A contagem indica cobertura do roteiro, sem nota clínica.',panel);
   const coach=add('section','',panel);
   coach.className='coach';
   add('small','Preceptor virtual · entrevista',coach);
   if(v.firstAsked){
    add('p','Você começou com “'+v.firstAsked+'”',coach);
    const open=/^(me |pode |voce pode |por favor )?(conte|conta|fale|descreva|como|o que|qual)/i.test(v.firstAsked);
    add('p',open?'Na próxima rodada, use um detalhe da resposta para aprofundar a história.':'Experimente começar com uma pergunta aberta, como “O que trouxe você aqui hoje?”.',coach);
   }else add('p','Comece deixando o paciente descrever o motivo da consulta com as próprias palavras.',coach);
   if(v.multi)add('p','Você reuniu assuntos diferentes na mesma pergunta. Separe os temas para ouvir uma resposta de cada vez.',coach);
   if(v.repeats)add('p','Alguns temas foram retomados. Para esclarecer a última resposta, tente “Pode explicar melhor?”.',coach);
   const focus=missing[0]?.[0];
   const guidance=[
    'Investigue o impacto da queixa na rotina da pessoa.',
    'Organize o início e a evolução do sintoma em ordem temporal.',
    'Ao perguntar sobre reações, separe o que a pessoa lembra do que desconhece.',
    'Diferencie número de episódios e duração de cada um.',
    'Pergunte o que a pessoa sentiu junto com as palpitações.',
    'Explore o que a pessoa sabe da saúde de seus familiares.',
    'Pergunte sobre consumo de substâncias sem pressupor uma causa.',
    'Compare o relato dos episódios com o que foi registrado no exame.',
    'Consulte a temperatura e observe a unidade da medida.'
   ];
   add('strong',focus===undefined?'Próximo desafio':title(focus),coach);
   add('p',guidance[focus]||'Reconstrua a história sem olhar o diálogo. Depois compare sua versão com a entrevista.',coach);
   if(missing.length){
    add('h3','Para a próxima consulta',panel);
    for(const [i,q,r] of missing){
     add('strong',i===8?'Conferir a temperatura':i===7?'Consultar a ausculta cardíaca':q,panel);
     add('p',i===8?findings[5][selected+1]:r,panel);
    }
   }else add('p','Você explorou todos os objetivos deste caso.',panel);
   historyPanel();
   if(v.notes.some(t=>t.trim())){
    const notes=add('details','',panel);
    add('summary','Meu raciocínio',notes);
    v.notes.forEach((t,i)=>{if(t.trim()){add('strong',fields[i],notes);add('p',t,notes)}});
   }
   const ids=(missing.length?missing:items).map(([i])=>i);
   function study(fn){
    quitVisit();
    history.replaceState(null,'','#pratica');
    route();
    fn(ids);
   }
   action(missing.length?'Revisar o que faltou':'Revisar cartões do caso',()=>study(deck),true,visit);
   action('Responder questões do caso',()=>study(quiz),false,visit);
   action('Escolher outro paciente',backVisit,false,visit);
   add('p','Ao sair do resumo, a entrevista e as anotações serão apagadas.',visit);
  }
 }
 let timer,active=false;
 function screen(name,back=home){
  clearInterval(timer);
  active=false;
  root.replaceChildren();
  action(back?'← Voltar':'← Consultório Virtual',back||exit);
  const heading=add('h1',name);
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
  window.scrollTo(0,0);
 }
 function choose(){
  screen('Escolha uma estação');
  add('p','Caso fictício. Explore o relato e consulte o exame. Ao terminar, confira quais itens você abordou.');
  select('Tempo por estação',[['0','Sem limite'],['3','3 minutos'],['5','5 minutos'],['8','8 minutos']],'minutes');
  stations.forEach(([a,name,line],id)=>{
   if(matches(a))action(name+' · '+areas[a]+' — “'+line+'”',()=>station(id));
  });
 }
 function station(id){
  const [a,name,line,items]=stations[id];
  const seen=new Set();
  function abandon(){
   if(!seen.size||confirm('Sair sem concluir a estação? As respostas serão descartadas.'))choose();
  }
  screen(name,abandon);
  active=true;
  const clock=add('strong');
  clock.setAttribute('role','timer');
  add('blockquote','“'+line+'”');
  const log=add('div');
  log.setAttribute('aria-live','polite');
  const end=Date.now()+Number(data.minutes)*60000;
  function expired(){return data.minutes!=='0'&&Date.now()>=end}
  function finish(timeout){
   if(!active)return;
   screen(timeout?'Tempo encerrado':'Resumo da estação',choose);
   const missed=items.filter(([i])=>!seen.has(i));
   for(const [i] of missed)mark(i,'gap');
   record(a,'station',seen.size,items.length);
   add('h2',seen.size+' de '+items.length+' itens explorados');
   add('p','A lista registra suas escolhas. Ela não avalia a qualidade da consulta.');
   for(const [i,q,answer] of items){
    const row=add('article');
    add('strong',(seen.has(i)?'Explorado · ':'Faltou · ')+title(i),row);
    add('p',q+' — '+answer,row);
   }
   if(missed.length)action('Revisar o que faltou',()=>deck(missed.map(([i])=>i)),true);
   action('Repetir estação',()=>station(id));
   action('Voltar ao treino',home);
  }
  for(const [i,q,reply] of items){
   const button=action(q,()=>{
    if(expired())return finish(true);
    seen.add(i);
    button.disabled=true;
    add('strong',q,log);
    add('p',reply,log).scrollIntoView({block:'nearest'});
   });
  }
  action('Concluir estação',()=>finish(expired()),true);
  function tick(){
   if(expired())return finish(true);
   const s=Math.ceil((end-Date.now())/1000);
   clock.textContent='Tempo restante · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  }
  if(data.minutes!=='0'){timer=setInterval(tick,500);tick()}
 }
 // Calendário local, sem depender da duração de um dia com horário de verão.
 function today(){
  const now=new Date();
  return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000;
 }
 const valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
 const settings={minutes:['0','3','5','8'],filter:['all','0','1'],goal:['3','5','10','20']};
 function read(){
  const result={minutes:'5',filter:'all',goal:'5',cards:{},history:[]};
  if(!studiesAllowed())return result;
  try{
   const raw=JSON.parse(localStorage.getItem(key));
   if(!raw)return result;
   for(const [k,allowed] of Object.entries(settings))if(allowed.includes(raw[k]))result[k]=raw[k];
   topics.forEach((_,i)=>{
    const item=raw.cards?.[i];
    if(item&&valid(item.level,4)&&valid(item.due,today()+14)&&['gap','error','again','done'].includes(item.reason)){
     result.cards[i]={level:item.level,due:item.due,reason:item.reason};
    }
   });
   if(Array.isArray(raw.history))for(const event of raw.history.slice(-500)){
    if(!Array.isArray(event)||event.length!==5)continue;
    const [day,a,type,score,total]=event;
    if(valid(day,today())&&valid(a,1)&&['station','quiz','card'].includes(type)&&valid(total,5)&&total&&valid(score,total))result.history.push(event);
   }
  }catch{}
  return result;
 }
 let data=read(),failed=false;
 function save(){
  if(!studiesAllowed())return;
  try{localStorage.setItem(key,JSON.stringify(data));failed=false}
  catch{failed=true;add('p','Não foi possível guardar o progresso neste navegador.').role='alert'}
 }
 function record(a,type,score,total=1){
  data.history.push([today(),a,type,score,total]);
  data.history=data.history.slice(-500);
  save();
 }
 function mark(i,reason){
  const level=reason==='done'?Math.min(4,(data.cards[i]?.level||0)+1):0;
  data.cards[i]={reason,level,due:today()+[0,1,3,7,14][level]};
 }
 function matches(a){return data.filter==='all'||Number(data.filter)===a}
 function available(){return topics.map((_,i)=>i).filter(i=>matches(area(i)))}
 const reasons={error:'Questão incorreta',gap:'Item omitido na estação',again:'Você pediu outra tentativa',saved:'Tema salvo no simulador',done:'Revisão agendada'};
 function pending(){
  let saved=new Map();
  if(studiesAllowed())try{saved=readReviews()}catch{}
  return available().map(i=>{
   const item=data.cards[i];
   const reason=item?item.reason:saved.get(topics[i])?.reviewed===false?'saved':null;
   return {i,reason,due:item?.due??today()};
  }).filter(x=>x.reason&&x.due<=today()).sort((a,b)=>Object.keys(reasons).indexOf(a.reason)-Object.keys(reasons).indexOf(b.reason)||a.due-b.due);
 }
 function deck(ids,pos=0){
  if(pos===ids.length){
   screen('Rodada concluída');
   add('p',studiesAllowed()&&!failed?'Cartões lembrados voltam em 1, 3, 7 e depois 14 dias. Os demais ficam disponíveis hoje.':'O progresso é temporário e será descartado ao sair desta página.');
   return action('Ver meu progresso',dashboard,true);
  }
  const i=ids[pos],item=card(i);
  screen(title(i));
  add('small','Cartão '+(pos+1)+' de '+ids.length);
  add('blockquote',item.question);
  const reveal=action('Mostrar resposta',()=>{
   reveal.remove();
   const answer=add('p',item.answer);
   answer.tabIndex=-1;
   answer.focus();
   function grade(ok){
    mark(i,ok?'done':'again');
    record(area(i),'card',Number(ok));
    deck(ids,pos+1);
   }
   const days=[1,3,7,14,14][data.cards[i]?.level||0];
   action('Repetir hoje',()=>grade(false));
   action(studiesAllowed()?'Lembrei · revisar em '+days+(days===1?' dia':' dias'):'Lembrei',()=>grade(true),true);
  },true);
 }
 // Cada opção traz uma devolutiva específica. Não são questões de provas anteriores.
 const bank=[
  ['“Minha irmã acha que é gripe. Vim porque estou rouca desde ontem.” Qual é a queixa relatada?',1,
   'Gripe confirmada','A irmã levanta uma hipótese.','Rouquidão desde ontem','Preserva o sintoma e a duração.','Febre há um dia','Não houve menção a febre.','Rouquidão crônica','O início relatado foi ontem.'],
  ['“Hoje parei três vezes. Ontem, só uma. O cansaço veio no sábado.” Qual sequência respeita o relato?',2,
   'Início ontem e três pausas hoje','O início foi no sábado.','Três pausas ontem e uma hoje','A ordem foi invertida.','Início sábado, uma pausa ontem e três hoje','Mantém os três marcos temporais.','Três pausas desde sábado','As três pausas foram hoje.'],
  ['“Fiquei com manchas depois de um comprimido. Não lembro o nome.” Como documentar?',0,
   'Manchas após medicamento desconhecido','Registra a sequência e a incerteza.','Alergia confirmada a penicilina','O agente não foi identificado.','Nega reações','A pessoa relatou manchas.','Reação grave comprovada','A gravidade não foi descrita.'],
  ['“Foram três crises nesta semana, uns dois minutos cada.” O que se sabe?',3,
   'Uma crise de seis minutos','Somar as durações altera o relato.','Pulso de 120 por minuto','Não foi informado o pulso.','Três crises diárias','O período foi uma semana.','Três episódios de cerca de dois minutos','Preserva frequência e duração aproximada.'],
  ['“Durante as palpitações suei. No dia seguinte senti náusea.” Qual sintoma foi simultâneo?',1,
   'Náusea','Ocorreu no dia seguinte.','Sudorese','O suor coincidiu com as palpitações.','Tontura','Não foi mencionada.','Nenhum','Há um sintoma concomitante.'],
  ['“Meu avô fez cirurgia do coração. Não sei qual.” Qual registro é fiel?',2,
   'Pai operado','O parentesco mudou.','Avô com infarto confirmado','O diagnóstico não foi informado.','Avô com cirurgia cardíaca não especificada','Mantém o parentesco e a incerteza.','História familiar negativa','Há um antecedente relatado.'],
  ['“Tomei café às oito e tive palpitações às dez.” O que o relato permite registrar?',0,
   'Palpitações duas horas após o café','A sequência é conhecida. A causa permanece aberta.','Café causou o episódio','A ordem não prova causalidade.','Sem consumo de café','Contradiz a entrevista.','Palpitações antes do café','A ordem foi invertida.'],
  ['“Ontem senti o pulso irregular.” Hoje o examinador descreve ritmo regular. Qual dado pertence ao exame de hoje?',3,
   'Arritmia confirmada ontem','Ontem houve uma percepção relatada.','Ritmo irregular hoje','O exame descreve o contrário.','Ritmo regular nos dois dias','Não há exame de ontem.','Ritmo regular na avaliação atual','Limita o achado ao momento examinado.'],
  ['Na ficha consta apenas temperatura de 36,7 °C. Qual transcrição é fiel?',1,
   'Todos os sinais vitais normais','Só há uma medida.','Temperatura de 36,7 °C','Preserva valor e unidade.','Pressão de 120/80 mmHg','A pressão não foi fornecida.','Temperatura de 37,6 °C','Os algarismos foram trocados.']
 ];
 function quiz(ids,pos=0,points=0){
  if(pos===ids.length){
   screen('Resultado da rodada');
   add('h2',points+' de '+ids.length+' acertos');
   return action('Ver revisões de hoje',home,true);
  }
  const i=ids[pos],[question,right,...options]=bank[i];
  screen('Questões autorais');
  add('small','Semiologia · '+(pos+1)+' de '+ids.length);
  add('blockquote',question);
  const choices=add('div');
  for(let j=0;j<4;j++)action('ABCD'[j]+') '+options[2*j],()=>{
   const ok=j===right;
   choices.replaceChildren();
   if(!ok)mark(i,'error');
   record(area(i),'quiz',Number(ok));
   const verdict=add('h2',ok?'Você acertou':'Revise este ponto');
   verdict.tabIndex=-1;
   verdict.focus();
   for(let k=0;k<4;k++)add('p',(k===right?'Correta · ':'')+(k===j?'Sua escolha · ':'')+'ABCD'[k]+') '+options[2*k]+' — '+options[2*k+1]);
   action(pos+1===ids.length?'Ver resultado':'Próxima questão',()=>quiz(ids,pos+1,points+Number(ok)),true);
   if(!ok)action('Estudar este cartão',()=>deck([i]));
  },false,choices);
 }
 function weekly(){
  const from=today()-(new Date().getDay()+6)%7;
  const count=data.history.filter(([d])=>d>=from).length;
  add('small','Esta semana · '+count+' de '+data.goal+' atividades');
  const bar=add('progress');
  bar.max=Number(data.goal);
  bar.value=Math.min(count,bar.max);
  bar.setAttribute('aria-label','Meta semanal');
 }
 function dashboard(){
  screen('Meu progresso');
  weekly();
  add('p','De segunda a domingo, cada estação concluída, questão respondida ou cartão avaliado vale uma atividade. Histórico das últimas 500 atividades.');
  areas.forEach((name,a)=>{
   const rows=data.history.filter(r=>r[1]===a);
   const panel=add('article');
   add('h2',name,panel);
   for(const [type,text] of [['station','Itens explorados'],['quiz','Acertos'],['card','Cartões lembrados']]){
    const events=rows.filter(r=>r[2]===type);
    const sum=k=>events.reduce((n,r)=>n+r[k],0);
    add('p',text+' · '+(events.length?sum(3)+' de '+sum(4):'Sem tentativas'),panel);
   }
   topics.forEach((_,i)=>{
    const item=data.cards[i];
    if(area(i)!==a||!item)return;
    const days=item.due-today();
    action(title(i)+' · '+(days>0?'em '+days+' dia(s)':reasons[item.reason]),()=>deck([i]),false,panel);
   });
  });
 }
 function select(text,choices,k){
  const wrap=add('label',text);
  const input=add('select','',wrap);
  for(const [value,caption] of choices)add('option',caption,input).value=value;
  input.value=data[k];
  input.onchange=()=>{data[k]=input.value;save()};
 }
 function preferences(){
  screen('Preferências de estudo');
  select('Área de treino',[['all','Ambas as áreas'],['0',areas[0]],['1',areas[1]]],'filter');
  select('Atividades por semana',settings.goal.map(n=>[n,n]),'goal');
  add('p','A meta inclui todas as áreas. A área escolhida filtra as estações, os cartões e as questões.');
  action('Concluir',home,true);
  action('Apagar progresso do treino',()=>{
   if(!confirm('Apagar o histórico, os agendamentos e as preferências deste treino?'))return;
   try{localStorage.removeItem(key)}catch{return add('p','Não foi possível apagar os dados.')}
   data=read();
   home();
  });
 }
 function home(){
  screen('Treino de semiologia',null);
  weekly();
  const due=pending(),ids=available();
  const panel=add('article');
  add('small','Casos fictícios · '+(data.filter==='all'?'Clínica Médica e Cardiologia':areas[data.filter]),panel);
  if(due.length){
   add('h2','Para hoje · '+due.length+(due.length===1?' cartão':' cartões'),panel);
   add('p',reasons[due[0].reason]+' · '+title(due[0].i),panel);
   action('Revisar agora',()=>deck(due.map(x=>x.i)),true,panel);
  }else{
   add('h2','Pratique uma consulta',panel);
   add('p','Escolha uma estação de exame clínico estruturado (OSCE) e veja o que faltou na entrevista.',panel);
  }
  action('Iniciar estação OSCE',choose,!due.length,panel);
  const priority=due.map(x=>x.i);
  action('Questões autorais · '+ids.length,()=>quiz([...new Set([...priority,...ids])]));
  action('Todos os cartões da área',()=>deck(ids));
  action('Meu progresso',dashboard);
  action('Preferências de estudo',preferences);
  add('p',studiesAllowed()&&!failed?'Progresso guardado só neste navegador.':'Progresso temporário. Para guardar as revisões, permita salvar estudos na página de Privacidade.');
  const plans=add('details');
  add('summary','Acesso ao beta',plans);
  add('p','O beta é gratuito. Os treinos, cartões, questões e relatórios estão incluídos. O plano Premium está em estudo, sem cobrança ou assinatura disponível.',plans);
 }
 function exit(){
  history.replaceState(null,'',location.pathname);
  close();
  $('openAcademy').focus();
 }
 function close(){
  clearInterval(timer);
  active=false;
  root.hidden=true;
  root.replaceChildren();
  if(!session)$('welcome').hidden=false;
 }
 function route(){
  if(session)return;
  if(location.hash!=='#pratica')return close();
  $('welcome').hidden=true;
  root.hidden=false;
  home();
 }
 $('openAcademy').onclick=()=>{history.pushState(null,'','#pratica');route()};
 window.addEventListener('popstate',route);
 window.addEventListener('pagehide',close);
 window.addEventListener('pageshow',event=>{
  if(event.persisted)data=read();
  if(location.hash==='#pratica')route();
 });
 window.addEventListener('storage',event=>{
  if(event.key!==null&&![key,consentKey].includes(event.key))return;
  data=read();
  if(!root.hidden)home();
 });
}
setupAcademy();
