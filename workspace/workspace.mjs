import {labels,narrativeSections,splitNote,checkRecord,canUndoNote,transcriptionMismatch,organizeNotes,noteConflict,incomplete,guidance,reviewTopics,validReviews,practice,startSession,sections,statesFor,measurementError} from './session.mjs';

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
 if(!session&&location.hash)history.replaceState(null,'',location.pathname);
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
