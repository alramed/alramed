// Drafts stay in memory. Only the authorized theme preference is read.
if(location.hash==='#savedReviews')location.replace('simulador.html#savedReviews');
const $=id=>document.getElementById(id);
const make=(tag,text='')=>{
 const el=document.createElement(tag);
 el.textContent=text;
 return el;
};
// Writing prompts only. Never use these strings as recorded findings or decisions.
const mfc='Medicina de Família e Comunidade';
const visits=[
 {
  name:'Primeira consulta',
  story:'O que motivou a consulta? Descreva a história, as preocupações e as expectativas da pessoa.',
  objective:'Medidas de referência, exame dirigido e achados relevantes.',
  assessment:'Problemas identificados e prioridades da pessoa e da equipe.',
  follow:'Objetivos combinados, pendências para o próximo encontro e retorno.'
 },{
  name:'Consulta de retorno',
  story:'O que mudou desde a consulta anterior? Inclua a resposta ao plano combinado e as dificuldades.',
  objective:'Compare os achados atuais com os anteriores, indicando as datas disponíveis.',
  assessment:'Evolução de cada problema acompanhado e novas questões.',
  follow:'O que será revisto, quando e com qual profissional?'
 },{
  name:'Demanda espontânea',
  story:'O que levou a pessoa a procurar a unidade hoje? Registre início, evolução e sintomas associados.',
  objective:'Estado geral, medidas e achados do exame voltado à queixa.',
  assessment:'Problema atual, gravidade avaliada e incertezas discutidas.',
  follow:'Orientações de segurança, motivos para reavaliação e destino combinado.'
 },{
  name:'Acompanhamento de hipertensão',
  story:'Relate a evolução, as medidas de pressão referidas em casa e a experiência com o tratamento.',
  objective:'Pressão arterial aferida, condições da medida e demais achados.',
  assessment:'Evolução da pressão arterial e dificuldades identificadas no acompanhamento.',
  follow:'Metas discutidas, acompanhamento das medidas e data da reavaliação.'
 },{
  name:'Acompanhamento de diabetes',
  story:'Descreva a rotina de cuidados, as glicemias referidas e episódios de hipoglicemia relatados.',
  objective:'Medidas obtidas, exame dos pés quando realizado e outros achados.',
  assessment:'Evolução do controle glicêmico e questões de autocuidado identificadas.',
  follow:'Metas pactuadas, exames a rever e próximo contato com a equipe.'
 },{
  name:'Pré-natal',
  story:'Registre a história da gestação, a data da última menstruação se conhecida, sintomas e dúvidas.',
  objective:'Idade gestacional e método de datação, medidas maternas e achados obstétricos obtidos.',
  assessment:'Questões da gestação e avaliação de risco discutida com a equipe.',
  follow:'Exames pendentes, orientações registradas e próxima consulta de pré-natal.'
 },{
  name:'Puericultura',
  story:'O que a família percebeu? Inclua alimentação, sono, desenvolvimento e preocupações dos cuidadores.',
  objective:'Peso, comprimento ou altura, perímetro cefálico se aferido e observações do desenvolvimento.',
  assessment:'Crescimento, desenvolvimento e necessidades identificadas com a família.',
  follow:'Orientações aos cuidadores, vacinação a conferir e seguimento do desenvolvimento.'
 },{
  name:'Saúde da mulher',
  story:'Descreva a demanda e, se pertinentes e consentidos, aspectos menstruais, sexuais e reprodutivos.',
  objective:'Registre os achados dos exames consentidos e realizados.',
  assessment:'Problemas e prioridades de cuidado indicados na consulta.',
  follow:'Decisões compartilhadas, resultados a conferir e próximos cuidados.'
 },{
  name:'Saúde do idoso',
  story:'Registre mudanças na autonomia, atividades diárias, quedas, memória e apoio disponível.',
  objective:'Mobilidade, funcionalidade observada e resultados das avaliações realizadas.',
  assessment:'Impacto dos problemas na autonomia e necessidades de apoio.',
  follow:'Acordos com a pessoa e a rede de apoio, revisão das medicações e seguimento.'
 },{
  name:'Visita domiciliar',
  story:'Descreva o motivo da visita, quem presta os cuidados e as dificuldades relatadas no domicílio.',
  objective:'Achados do exame, mobilidade e condições observadas no ambiente, sem endereço.',
  assessment:'Necessidades de cuidado no domicílio e barreiras de acesso identificadas.',
  follow:'Responsáveis pelas ações combinadas, apoio da equipe e próxima visita ou contato.'
 }
];
// Each row defines a summary and optional fields in S, O, A, P order.
// A leading + marks a short free-text input. Units are part of its label.
const visitFields={
 'Primeira consulta':[
  ['Agenda da pessoa','Prioridades para este encontro','Experiências anteriores de cuidado'],
  ['Avaliação inicial','Medidas de referência e datas','Documentos e exames anteriores conferidos'],
  ['Lista inicial de problemas','Problemas ativos identificados','Questões ainda a esclarecer'],
  ['Vínculo e seguimento','Objetivos pactuados com a pessoa','Equipe de referência e próximos contatos']
 ],
 'Consulta de retorno':[
  ['Desde a última consulta','Mudanças percebidas desde o último encontro','Dificuldades para seguir o plano anterior'],
  ['Comparação de resultados','Medidas atuais e anteriores com datas','Resultados recebidos desde o último encontro'],
  ['Evolução por problema','Evolução dos problemas acompanhados','Novas questões identificadas'],
  ['Revisão do plano','Ações mantidas ou revistas','Pendências e prazo de reavaliação']
 ],
 'Demanda espontânea':[
  ['Motivo da procura hoje','Início e evolução da queixa de hoje','Sintomas associados e medidas já tomadas'],
  ['Acolhimento','Condições observadas na chegada','Medidas e achados dirigidos à queixa'],
  ['Risco e vulnerabilidade','Avaliação de risco realizada pela equipe','Vulnerabilidades identificadas'],
  ['Destino e reavaliação','Destino definido no acolhimento','Orientações de segurança e retorno fornecidas']
 ],
 'Acompanhamento de hipertensão':[
  ['Pressão em casa e tratamento','Medidas domiciliares relatadas e horários','Uso de anti-hipertensivos e dificuldades relatadas'],
  ['Pressão aferida','+PA inicial (mmHg)','+PA repetida (mmHg)','Braço, posição e condições da medida','Resultados de MRPA ou MAPA, se disponíveis'],
  ['Controle e risco cardiovascular','Avaliação do controle pressórico','Risco cardiovascular avaliado e método utilizado'],
  ['Metas e monitoramento','Metas de pressão pactuadas','Plano de monitoramento e revisão do tratamento']
 ],
 'Acompanhamento de diabetes':[
  ['Glicemia e autocuidado','Glicemias referidas e horários','Episódios de hipoglicemia relatados','Rotina alimentar e uso da medicação'],
  ['HbA1c, função renal e pés','+Glicemia aferida (mg/dL)','+HbA1c (%) e data','Função renal e albuminúria com datas e unidades','Achados do exame dos pés'],
  ['Controle glicêmico','Avaliação do controle glicêmico','Complicações e barreiras ao autocuidado identificadas'],
  ['Metas e cuidados','Metas glicêmicas individualizadas registradas','Acompanhamento dos pés, olhos e função renal']
 ],
 'Pré-natal':[
  ['DUM e história obstétrica','+Data da última menstruação (DUM)','+Gestações, partos e abortos (G/P/A)','Antecedentes obstétricos e intercorrências','Movimentação fetal percebida','Sintomas e preocupações da gestante','Medicamentos e suplementos em uso','Antecedentes ginecológicos'],
  ['Idade gestacional e exame obstétrico','+Idade gestacional (semanas e dias)','+Método de datação','+Data provável do parto (DPP)','+Peso (kg)','+IMC (kg/m²)','+Pressão arterial (mmHg)','+Altura uterina (cm)','+Batimentos cardíacos fetais (bpm)','+Apresentação fetal','+Edema','Exames laboratoriais e datas','Ultrassonografias e datas'],
  ['Evolução e risco gestacional','Evolução da gestação','Risco gestacional avaliado pela equipe','Intercorrências e problemas identificados'],
  ['Cuidados e próxima consulta','Orientações à gestante','Exames solicitados','Suplementação planejada','Vacinação e pendências','Encaminhamentos e referência para o parto','+Próxima consulta de pré-natal']
 ],
 'Puericultura':[
  ['Alimentação e rotina','Aleitamento e alimentação','Sono e rotina da criança','Desenvolvimento percebido pelos cuidadores','Gestação, parto e período neonatal'],
  ['Crescimento e desenvolvimento','+Idade da criança na avaliação','+Peso da criança (kg)','+Comprimento ou altura (cm)','+Perímetro cefálico (cm)','Marcos do desenvolvimento observados','Vacinas conferidas na caderneta'],
  ['Avaliação do crescimento','Avaliação das curvas de crescimento','Avaliação do desenvolvimento'],
  ['Orientações à família','Cuidados e alimentação discutidos com a família','Pendências vacinais e próxima consulta']
 ],
 'Saúde da mulher':[
  ['Ciclo e saúde reprodutiva','História menstrual e última menstruação','Método contraceptivo e preferências','Saúde sexual e intenção reprodutiva'],
  ['Exames e rastreamentos','Achados de exames consentidos e realizados','Rastreamentos prévios, resultados e datas'],
  ['Necessidades de cuidado','Questões ginecológicas avaliadas','Necessidades de prevenção identificadas'],
  ['Decisões compartilhadas','Planejamento reprodutivo acordado','Seguimento dos rastreamentos e resultados']
 ],
 'Saúde do idoso':[
  ['Autonomia, memória e quedas','Atividades diárias e ajuda necessária','Quedas relatadas e circunstâncias','Mudanças de memória ou humor relatadas'],
  ['Funcionalidade e medicações','Mobilidade e equilíbrio observados','Avaliação cognitiva realizada e instrumento','Medicamentos conferidos na consulta'],
  ['Vulnerabilidade e polifarmácia','Avaliação funcional e risco de quedas','Polifarmácia e problemas identificados com medicamentos'],
  ['Plano de cuidado','Apoio à autonomia e prevenção de quedas discutidos','Revisão de medicamentos e acordos com cuidadores']
 ],
 'Visita domiciliar':[
  ['Motivo e cuidadores','Objetivo da visita e demandas da família','Cuidador e dificuldades referidas, sem nomes'],
  ['Ambiente e cuidados','Ambiente e acessibilidade observados, sem endereço','Mobilidade, dispositivos e cuidados observados'],
  ['Dependência e barreiras','Grau de dependência avaliado','Barreiras de acesso e necessidades do cuidador'],
  ['Responsáveis e próxima visita','Tarefas combinadas com família e equipe','Recursos e serviços articulados','+Próxima visita ou contato']
 ]
};
const visit=$('visit');
for(const {name} of visits)visit.add(new Option(name,name));
const soapTitles=['S — Subjetivo','O — Objetivo','A — Avaliação','P — Plano'];
const apsFields=new Set(['adherence','results','codes','prevention','follow']);
const sections=[
 ['Identificação','Use uma descrição geral. Omita nomes, documentos, endereço e outros detalhes que permitam identificar a pessoa.',[
  ['age','Idade'],['sex','Sexo'],['work','Ocupação'],['birth','Naturalidade'],['origin','Procedência'],['context','Outros dados relevantes']
 ]],
 ['Queixa principal (QP)','O que trouxe a pessoa à consulta? Há quanto tempo? Use as palavras dela.',[
  ['qp','Queixa principal e duração',2]
 ]],
 ['História da doença atual (HDA)','Como começou? O que mudou desde então? Pergunte o que melhora ou piora, o que mais a pessoa sentiu e o que já tentou.',[
  ['hda','História da doença atual',8]
 ],'Descreva a evolução dos sintomas, a duração dos episódios, a relação com esforço ou repouso e os sintomas associados.'],
 ['Interrogatório sintomatológico (IS)','Abra apenas os sistemas que deseja registrar. Use o relato obtido e diferencie o que foi negado do que não foi investigado.',[
  ['general','Sintomas gerais'],['skin','Pele e anexos'],['head','Cabeça e pescoço'],['resp','Respiratório'],['heart','Cardiovascular'],
  ['gi','Digestório'],['gu','Geniturinário'],['ms','Musculoesquelético'],['neuro','Neurológico'],['endo','Endócrino e metabólico'],
  ['blood','Hematológico e linfático'],['mental','Saúde mental']
 ],'Comece pelo sistema cardiovascular, se pertinente. Descreva também os demais sistemas investigados.'],
 ['Antecedentes pessoais','Diferencie doenças anteriores, condições atuais, tratamentos, internações e reações relatadas.',[
  ['illness','Patológicos'],['physio','Fisiológicos e reprodutivos'],['surgery','Cirurgias, internações e traumas'],
  ['meds','Medicamentos em uso'],['adherence','Adesão e acesso ao tratamento'],['allergy','Alergias e reações'],['vaccines','Imunizações']
 ],'Inclua antecedentes cardiovasculares, procedimentos prévios e detalhes dos medicamentos em uso, quando informados.'],
 ['Antecedentes familiares','Quem na família teve problemas de saúde? Quais e com que idade começaram? Registre o parentesco, sem nomes.',[
  ['family','Antecedentes familiares',4]
 ],'Registre a história cardiovascular familiar, o grau de parentesco e a idade em que ocorreram os eventos conhecidos.'],
 ['Hábitos de vida e condições socioeconômicas','Inclua rotina, alimentação, sono, atividade física, uso de substâncias, moradia, trabalho e rede de apoio, conforme o relato.',[
  ['social','Hábitos e condições de vida',5]
 ],'Inclua atividade física, tabagismo, consumo de álcool e estimulantes, rotina e condições de vida.'],
 ['Exame físico','Registre somente as medidas obtidas e os achados observados. Inclua as unidades nas anotações.',[
  ['vitals','Sinais vitais e medidas',3],['exam','Exame geral',3],['regional','Exame segmentar',5],['results','Exames complementares e datas']
 ],'Descreva os sinais vitais e o exame geral. No exame segmentar, registre os achados do precórdio, da ausculta e dos pulsos, quando examinados.'],
 ['Hipóteses diagnósticas e conduta','Registre seu raciocínio para discussão com o preceptor. A ficha não gera diagnósticos, prescrições ou recomendações.',[
  ['hypothesis','Hipóteses diagnósticas',4],['codes','CIAP-2 ou CID-10, se pertinente',2],['plan','Conduta proposta',4],
  ['prevention','Prevenção, orientações e encaminhamentos'],['follow','Seguimento e retorno']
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
  fields.set(id,{field,wrapper,label,displayLabel:label});
 }
 body.append(group);
 sheet.append(card);
 cards.push({card,group,note,hint,heading:heading.querySelector('b')});
}
const isAPS=()=>specialty.value===mfc;
// Only the selected visit participates in review and printing. Keep the other
// drafts in memory until discard, including when only inactive fields are filled.
const drafts=new Map();
let active=null;
// Each subjective field belongs to one numbered card. Objective findings go
// in the exam, while assessment and plan share the final card.
const layouts={
 'Primeira consulta':{
  history:'História do problema atual',symptoms:'Sintomas por sistema',past:'História de saúde e tratamentos',
  social:'Rotina e rede de apoio',exam:'Exame físico inicial',subject:[2,4],
  question:'O que a pessoa gostaria de resolver neste primeiro encontro?'
 },
 'Consulta de retorno':{
  history:'Evolução desde a última consulta',symptoms:'Sintomas novos ou persistentes',past:'Tratamento e dificuldades desde a última consulta',
  social:'Mudanças na rotina e no apoio',exam:'Reavaliação e comparação de exames',subject:[2,4],
  question:'O que mudou desde o último encontro?'
 },
 'Demanda espontânea':{
  history:'História da queixa de hoje',symptoms:'Sintomas associados e medidas tomadas',past:'Antecedentes relevantes para a queixa',
  social:'Apoio e acesso ao cuidado',exam:'Acolhimento e exame dirigido à queixa',subject:[2,3],
  question:'O que levou a pessoa a procurar a unidade hoje?'
 },
 'Acompanhamento de hipertensão':{
  history:'História da hipertensão e pressão em casa',symptoms:'Sintomas no acompanhamento da pressão',past:'Tratamento da hipertensão e adesão',
  social:'Hábitos e rotina de controle da pressão',exam:'Pressão aferida e exame cardiovascular',subject:[2,4],
  question:'Como tem sido o acompanhamento da pressão arterial?'
 },
 'Acompanhamento de diabetes':{
  history:'História do diabetes e glicemias',symptoms:'Hipoglicemia e outros sintomas',past:'Tratamento do diabetes e antecedentes',
  social:'Alimentação e autocuidado',exam:'Glicemia, exame dos pés e resultados',subject:[2,3,6],
  question:'Que dificuldades surgiram no cuidado com o diabetes?'
 },
 'Pré-natal':{
  history:'História da gestação atual',symptoms:'Sintomas na gestação',past:'Antecedentes obstétricos e pessoais',
  social:'Hábitos e apoio à gestante',exam:'Idade gestacional e exame obstétrico',subject:[2,4,4,2,3,4,4],
  question:'Como a gestante tem se sentido? O que gostaria de discutir hoje?'
 },
 'Puericultura':{
  history:'Alimentação e rotina da criança',symptoms:'Desenvolvimento e sintomas da criança',past:'História perinatal e antecedentes da criança',
  social:'Ambiente familiar e cuidadores',exam:'Exame pediátrico, crescimento e vacinação',subject:[2,2,3,4],
  question:'Quais são as dúvidas da família sobre a criança?'
 },
 'Saúde da mulher':{
  history:'História menstrual e reprodutiva',symptoms:'Sintomas ginecológicos e gerais',past:'Antecedentes ginecológicos e pessoais',
  social:'Rotina, apoio e acesso ao cuidado',exam:'Exame físico e rastreamentos',subject:[2,2,2],
  question:'Que questões a pessoa deseja abordar nesta consulta?'
 },
 'Saúde do idoso':{
  history:'Autonomia e atividades diárias',symptoms:'Quedas, memória e humor',past:'Condições crônicas e medicamentos',
  social:'Apoio e segurança na rotina',exam:'Mobilidade, cognição e exame físico',subject:[2,3,3],
  question:'O que mudou na autonomia ou na rotina da pessoa?'
 },
 'Visita domiciliar':{
  history:'História do cuidado no domicílio',symptoms:'Sintomas durante o cuidado em casa',past:'Histórico de saúde e cuidados em curso',
  social:'Cuidadores e condições de moradia',exam:'Exame no domicílio e ambiente observado',subject:[2,6],
  question:'O que motivou a visita e quais são as demandas da família?'
 }
};
function createVisit(name){
 const items=[];
 const grids=new Map();
 visitFields[name].forEach(([topic,...labels],group)=>{
  labels.forEach((raw,index)=>{
   const section=group===0?layouts[name].subject[index]:group===1?7:8;
   const key=section+'-'+group;
   if(!grids.has(key)){
    const grid=make('div');
    grid.className='visitGrid';
    if(group>=2)grid.append(make('h3',topic));
    grids.set(key,{section,group,grid});
   }
   const short=raw.startsWith('+');
   const label=short?raw.slice(1):raw;
   const id='visit-'+group+'-'+index;
   const caption=make('label',label);
   const field=make(short?'input':'textarea');
   field.id=caption.htmlFor=id;
   field.autocomplete='off';
   field.spellcheck=false;
   if(!short){
    field.rows=2;
    caption.className='wide';
   }
   caption.append(field);
   grids.get(key).grid.append(caption);
   items.push({id,label,field,group,section});
  });
 });
 return {grids,items};
}
function selectVisit(){
 if(active)for(const {grid} of active.grids.values())grid.remove();
 active=null;
 if(isAPS()){
  if(!drafts.has(visit.value))drafts.set(visit.value,createVisit(visit.value));
  active=drafts.get(visit.value);
  for(const {section,group,grid} of active.grids.values()){
   if(group===3)fields.get('plan').wrapper.before(grid);
   else cards[section].group.before(grid);
  }
 }
 const others=[...drafts].filter(([,draft])=>draft!==active&&draft.items.some(item=>item.field.value.trim()));
 $('otherDrafts').hidden=!others.length;
 $('otherDrafts').textContent=others.length
  ?'Fora deste documento: '+others.map(([name])=>name).join(', ')+'. Volte ao roteiro para rever suas notas. Limpar ficha apaga todos os roteiros.'
  :'';
 update();
}
// A template describes the layout only. Never serialize form controls or drafts.
const hiddenSections=new Map();
const examReviews=new Map();
const mode=()=>isAPS()?visit.value:specialty.value;
const examList=make('details');
examList.className='options';
cards[7].note.after(examList);
function renderExam(){
 examList.open=false;
 examList.replaceChildren(make('summary','Checklist do exame físico'));
 examList.append(make('p','Marque o que já revisou. As marcas não geram achados nem aparecem no documento.'));
 const group=make('div');
 group.className='optionGrid';
 const topics=(active?.items||[]).filter(item=>item.group===1).map(({label,field})=>[label,field]);
 for(const [id] of sections[7][2]){
  const {wrapper,displayLabel,field}=fields.get(id);
  if(wrapper.hidden)continue;
  if(id==='regional'&&specialty.value==='Cardiologia'){
   for(const label of ['Precórdio','Ausculta cardíaca','Pulsos'])topics.push([label,field]);
  }else topics.push([displayLabel,field]);
 }
 const selected=examReviews.get(mode())||new Set();
 examReviews.set(mode(),selected);
 for(const [label,field] of topics){
  const row=make('div');
  const mark=make('input');
  mark.type='checkbox';
  mark.value='';
  mark.checked=selected.has(label);
  mark.setAttribute('aria-label','Revisado · item '+(group.childElementCount+1));
  mark.onchange=()=>{
   if(mark.checked)selected.add(label);
   else selected.delete(label);
   update();
  };
  const jump=make('button',label);
  jump.type='button';
  jump.id='exam-topic-'+group.childElementCount;
  mark.setAttribute('aria-describedby',jump.id);
  jump.title='Ir ao campo';
  jump.onclick=()=>{
   const container=field.closest("details");
   if(container)container.open=true;
   field.focus({preventScroll:true});
   field.scrollIntoView({block:'center'});
  };
  row.append(mark,jump);
  group.append(row);
 }
 const progress=make('p','');
 progress.className='examProgress';
 progress.setAttribute('role','status');
 const count=()=>{progress.textContent=selected.size+' de '+topics.length+' itens revisados'};
 group.onchange=count;
 count();
 examList.append(progress,group);
}
function hasText(card){
 return [...card.querySelectorAll('textarea,input:not([type=checkbox])')].some(el=>el.value.trim());
}
// The step view only changes presentation. Models and exports use the full layout.
let guided=false,step=0;
function syncSteps(target=step){
 const visible=cards.map((_,i)=>i).filter(i=>!cards[i].card.hidden);
 step=visible.includes(target)?target:visible.find(i=>i>target)??visible.at(-1);
 $('steps').hidden=!guided;
 $('guided').setAttribute('aria-pressed',String(guided));
 $('whole').setAttribute('aria-pressed',String(!guided));
 $('sectionJump').replaceChildren(...visible.map((i,pos)=>new Option((pos+1)+' de '+visible.length+' · '+cards[i].heading.textContent,i)));
 $('sectionJump').value=String(step);
 $('prevStep').disabled=step===visible[0];
 $('nextStep').disabled=step===visible.at(-1);
 for(const [i,{card}] of cards.entries())card.classList.toggle('offStep',guided&&step!==i);
 const activeCard=cards[step].card;
 if(guided&&activeCard.matches('details'))activeCard.open=true;
}
function goToSection(index){
 syncSteps(index);
 const heading=cards[step].heading.parentElement;
 if(heading.matches('h2'))heading.tabIndex=-1;
 heading.focus({preventScroll:true});
 $('steps').scrollIntoView({block:'start'});
}
$('prevStep').onclick=()=>goToSection(Number($('sectionJump').options[$('sectionJump').selectedIndex-1].value));
$('nextStep').onclick=()=>goToSection(Number($('sectionJump').options[$('sectionJump').selectedIndex+1].value));
$('sectionJump').onchange=()=>goToSection(Number($('sectionJump').value));
$('guided').onclick=()=>{guided=true;syncSteps()};
$('whole').onclick=()=>{guided=false;syncSteps()};
function renderLayout(){
 const excluded=hiddenSections.get(mode())||new Set();
 hiddenSections.set(mode(),excluded);
 const panel=$('sectionOptions');
 panel.replaceChildren();
 for(const [index,{card,heading}] of cards.entries()){
  const label=make('label');
  const box=make('input');
  box.type='checkbox';
  box.autocomplete='off';
  box.setAttribute('aria-label','Mostrar seção '+(index+1)+' · '+heading.textContent);
  if(hasText(card))excluded.delete(index);
  box.checked=!excluded.has(index);
  card.hidden=!box.checked;
  label.append(box,heading.textContent);
  panel.append(label);
  box.onchange=()=>{
   if(!box.checked&&(hasText(card)||excluded.size===cards.length-1)){
    box.checked=true;
    $('modelStatus').textContent=hasText(card)?'Esta seção contém anotações e precisa ficar visível.':'Mantenha pelo menos uma seção visível.';
    return;
   }
   if(box.checked)excluded.delete(index);
   else excluded.add(index);
   card.hidden=!box.checked;
   layoutCaption();
   $('modelStatus').textContent='';
  };
 }
 layoutCaption();
}
function layoutCaption(){
 syncSteps();
 const count=cards.filter(({card})=>!card.hidden).length;
 $('modelTitle').textContent=count===cards.length?'Personalizar roteiro':'Personalizar roteiro · '+count+' de '+cards.length+' seções';
}
$('allSections').onclick=()=>{
 hiddenSections.delete(mode());
 renderLayout();
 $('modelStatus').textContent='';
};
$('saveModel').onclick=()=>{
 const model={version:1,specialty:specialty.value,visit:isAPS()?visit.value:null,
  sections:cards.flatMap(({card},i)=>card.hidden?[]:[i+1])};
 downloadFile(new Blob([JSON.stringify(model)],{type:'application/json'}),'ALRAMED-modelo-'+mode().replaceAll(' ','-')+'.json');
 $('modelStatus').textContent='Modelo em branco gerado. Para reutilizar, escolha Abrir modelo em uma ficha vazia.';
};
$('loadModel').onclick=()=>$('modelFile').click();
$('modelFile').onchange=async event=>{
 const file=event.target.files[0];
 event.target.value='';
 if(!file)return;
 try{
  if(file.size>1024)throw Error();
  const model=JSON.parse(await file.text());
  const ids=model.sections;
  if(model.version!==1||Object.keys(model).length!==4||
    ![...specialty.options].some(o=>o.value===model.specialty)||
    (model.specialty===mfc?!visits.some(v=>v.name===model.visit):model.visit!==null)||
    !Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||
    !ids.every(i=>Number.isInteger(i)&&i>=1&&i<=cards.length))throw Error();
  if(dirty){
   $('modelStatus').textContent='A ficha tem anotações ou marcações. Abra o modelo em uma ficha vazia.';
   return;
  }
  specialty.value=model.specialty;
  if(model.visit)visit.value=model.visit;
  hiddenSections.set(mode(),new Set(cards.map((_,i)=>i).filter(i=>!ids.includes(i+1))));
  tailor();
  $('modelStatus').textContent='Modelo aplicado · '+mode();
 }catch{
  $('modelStatus').textContent='Modelo inválido. Escolha um arquivo JSON gerado pela ALRAMED.';
 }
};
function tailor(){
 $('modelStatus').textContent='';
 selectVisit();
 const aps=isAPS();
 const profile=visits[visit.selectedIndex];
 $('visitLabel').hidden=!aps;
 $('editor').querySelector('h1').textContent=aps?'Anamnese · '+visit.value:'Roteiro de anamnese';
 $('organize').textContent=aps?'Organizar em SOAP':'Organizar anamnese';
 $('review').querySelector('p').textContent=aps?'Toque no título de uma anotação para corrigi-la na ficha.':'Confira cada seção. Toque em Editar para ajustar o texto na ficha.';
 $('review').querySelector('h1').textContent=aps?'Evolução em SOAP':'Anamnese organizada';
 // Keep prior notes visible and printable when the specialty changes.
 for(const id of apsFields){
  const {field,wrapper}=fields.get(id);
  wrapper.hidden=!aps&&!field.value.trim();
 }
 const layout=layouts[visit.value];
 const child=visit.value==='Puericultura';
 const prenatal=visit.value==='Pré-natal';
 const titles={1:'Motivo da consulta',2:layout.history,3:layout.symptoms,4:layout.past,
  6:layout.social,7:layout.exam,8:visitFields[visit.value][2][0]+' · Plano'};
 const tips={
  1:layout.question,
  2:profile.story,
  3:layout.symptoms+'. '+sections[3][1],
  4:child?'Como foram a gestação, o nascimento e os primeiros dias de vida?':prenatal?'Como foram as gestações e os partos anteriores?':layout.past+'. '+sections[4][1],
  6:layout.social+'. Quem participa do cuidado? Há dificuldades de acesso?',
  7:profile.objective+' Diferencie dados observados de medidas apenas relatadas.',
  8:profile.assessment+' '+profile.follow+' Insira códigos apenas se já definidos.'
 };
 const labels={qp:'Motivo da consulta',hda:'História e evolução',vitals:'Outros sinais vitais e medidas',
  hypothesis:'Outros problemas e hipóteses',plan:'Outras decisões compartilhadas',regional:'Outros achados do exame segmentar',
  results:'Outros exames e datas'};
 // A shared note keeps its meaning when changing profiles. Only empty,
 // redundant fields are omitted.
 for(const [id,omit] of Object.entries({work:child,meds:prenatal,physio:child||prenatal})){
  const {wrapper,field}=fields.get(id);
  wrapper.hidden=aps&&omit&&!field.value.trim();
 }
 for(const [id,label] of Object.entries(labels)){
  const item=fields.get(id);
  const text=aps?label:item.label;
  item.displayLabel=text;
  item.field.setAttribute('aria-label',text);
  const caption=item.wrapper.querySelector('label');
  if(caption)caption.textContent=text;
 }
 for(const [id,hint] of Object.entries({exam:profile.objective,hypothesis:profile.assessment,follow:profile.follow,plan:'Registre as ações combinadas para cada problema.',social:'Contexto familiar, rede de apoio e condições de vida…'})){
  $(id).placeholder=aps?hint:'';
 }

 const cardio=specialty.value==='Cardiologia';
 sections.forEach(([,tip,,focus],i)=>{
  const title=(aps&&titles[i])||sections[i][0];
  cards[i].heading.textContent=title;
  cards[i].hint.setAttribute('aria-label','Ajuda sobre '+title);
  cards[i].note.textContent=(aps&&tips[i])||(cardio&&focus)||tip;
 });
 const systems=cards[3].group;
 const order=sections[3][2].map(([id])=>id);
 if(cardio)order.unshift(...order.splice(order.indexOf('heart'),1));
 systems.append(...order.map(id=>fields.get(id).wrapper));
 $('hda').placeholder=aps?'Complemento da história · '+layout.history.toLowerCase()+'…':cardio?'Como começou a queixa? O que acontece em esforço ou repouso?':'Como começou e o que mudou até hoje?';
 $('qp').placeholder=aps?layout.question:'O que trouxe você aqui e há quanto tempo?';
 $('hda').rows=aps?3:8;
 $('regional').placeholder=aps?layout.exam+'…':cardio?'Precórdio, ausculta, pulsos e demais achados…':'Descreva os achados por região ou sistema…';
 renderExam();
 renderLayout();
}
function beforeLeave(event){
 event.preventDefault();
 event.returnValue=true;
}
function update(){
 const filled=[...fields.values(),...(active?.items||[])].some(({field})=>field.value.trim());
 const anyNotes=filled||!$('otherDrafts').hidden||[...examReviews.values()].some(items=>items.size);
 if(dirty!==anyNotes){
  dirty=anyNotes;
  if(dirty)window.addEventListener('beforeunload',beforeLeave);
  else window.removeEventListener('beforeunload',beforeLeave);
 }
 $('clear').disabled=!anyNotes;
 document.querySelector('footer').hidden=!filled;
 for(const id of ['organize','view','pdf'])$(id).disabled=!filled;
 $('message').textContent=filled?'':'Preencha qualquer campo para organizar ou exportar.';
}
sheet.onsubmit=event=>event.preventDefault();
sheet.oninput=update;
specialty.onchange=visit.onchange=tailor;

// Preserve the author's wording. Group only completed fields and never infer findings.
function collect(){
 return sections.flatMap(([title,,items],i)=>{
  const entries=items.flatMap(([id])=>{
   const label=fields.get(id).displayLabel;
   const value=$(id).value.trim();
   return value?[{id,label,value}]:[];
  });
  return entries.length?[{title,i,entries,single:items.length===1}]:[];
 });
}
function documentSections(){
 const data=collect();
 if(!isAPS())return data;
 const output=data.filter(row=>row.i===0);
 const groups=soapTitles.map(title=>({title,entries:[]}));
 for(const {i,entries} of data){
  if(i===0)continue;
  for(const entry of entries){
   // Identification stays above SOAP. The last card contains both A and P.
   let group=0;
   if(i===7)group=1;
   if(i===8)group=['hypothesis','codes'].includes(entry.id)?2:3;
   groups[group].entries.push({...entry,i});
  }
 }
 for(const {id,label,field,group,section} of active.items){
  const value=field.value.trim();
  if(value)groups[group].entries.push({id,label,value,i:'specific',section});
 }
 groups[0].entries.sort((a,b)=>(a.section??a.i)-(b.section??b.i));
 return output.concat(groups.filter(group=>group.entries.length));
}
function compose(parent,editable){
 parent.replaceChildren();
 if(!editable){
  parent.append(make('small','ALRAMED  /  Uso acadêmico · Caso fictício'),make('h1',isAPS()?'SOAP · '+visit.value:'Anamnese · '+specialty.value));
 }
 if(!editable&&isAPS())parent.append(make('p',mfc));
 for(const {title,i,entries,single} of documentSections()){
  const section=make('section');
  const header=make('div');
  header.className='sectionHead';
  header.append(make('h2',title));
  if(editable&&i!==undefined){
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
   for(const {id,label,value,i:source} of entries){
    const p=make('p');
    if(editable&&source!==undefined){
     const edit=make('button',label+' ✎');
     edit.className='editNote';
     edit.setAttribute('aria-label','Editar '+label);
     edit.onclick=()=>editField(source,id);
     p.append(edit);
    }else if(!single)p.append(make('strong',label+' — '));
    p.append(value);
    section.append(p);
   }
  }
  parent.append(section);
 }
}
let copyAttempt=0;
function clearCopy(){
 copyAttempt++;
 $('manualCopy').hidden=true;
 $('manualCopy').value='';
 $('copyStatus').textContent='';
}
$('copyNote').onclick=async()=>{
 clearCopy();
 const attempt=copyAttempt;
 const parts=documentSections();
 if(!parts.length)return;
 const title=isAPS()?'SOAP · '+visit.value:'Anamnese · '+specialty.value;
 const body=parts.map(({title,entries,single})=>[title,...entries.map(({label,value})=>single?value:label+' — '+value)].join('\n'));
 const text=['ALRAMED · Uso acadêmico · Caso fictício',title,...body].join('\n\n');
 try{
  await navigator.clipboard.writeText(text);
  if(attempt===copyAttempt)$('copyStatus').textContent='Texto copiado para a área de transferência do aparelho.';
 }catch{
  if(attempt!==copyAttempt)return;
  $('copyStatus').textContent='Use Copiar no texto selecionado abaixo.';
  $('manualCopy').value=text;
  $('manualCopy').hidden=false;
  $('manualCopy').focus();
  $('manualCopy').select();
 }
};
let position=0;
function display(view){
 clearCopy();
 $('copyNote').textContent=isAPS()?'Copiar SOAP':'Copiar anamnese';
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
  $('reviewType').textContent=isAPS()?visit.value:specialty.value;
  compose($('blocks'),true);
 }
 $('pdfStatus').textContent='Confira o documento antes de salvar. A cópia permanece no dispositivo após limpar a ficha.';
 if(view==='preview')compose($('paper'),false);
 $(view).querySelector('h1').focus({preventScroll:true});
 window.scrollTo(0,view==='editor'?position:0);
}
function editField(i,id){
 if(guided)syncSteps(i==='specific'?active.items.find(item=>item.id===id).section:i);
 display('editor');
 if(i==='specific'){
  const {field,section}=active.items.find(item=>item.id===id);
  const {card}=cards[section];
  if(card.matches('details'))card.open=true;
  field.focus({preventScroll:true});
  field.scrollIntoView({block:'center'});
  return;
 }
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
// Self-contained A4 PDF. Strings are hex encoded so notes cannot become PDF
// commands. Render lines outside WinAnsi as local images to preserve symbols.
function makePDF(){
 const canvas=make('canvas');
 const ctx=canvas.getContext('2d');
 const objects=['','','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
 const add=body=>objects.push(body);
 const pages=[];
 const extra=new Map([['–',150],['—',151],['…',133],['‘',145],['’',146],['“',147],['”',148],['•',149],['€',128]]);
 let page,y;
 function line(text,x,size,bold=false,green=false){
  const bytes=Array.from(text,c=>extra.get(c)??c.codePointAt(0));
  if(bytes.every(b=>b>=32&&b<=255&&(b<127||b>=160||[...extra.values()].includes(b)))){
   const hex=bytes.map(b=>b.toString(16).padStart(2,'0')).join('');
   page.ops.push('BT '+(green?'0.03 0.36 0.3':'0.09 0.16 0.19')+' rg /F'+(bold?2:1)+' '+size+' Tf '+x+' '+y+' Td <'+hex+'> Tj ET');
  }else{
   const font=ctx.font;
   const w=3*(595-x-32),h=6*size;
   canvas.width=w;
   canvas.height=h;
   ctx.scale(3,3);
   ctx.fillStyle='white';
   ctx.fillRect(0,0,w,h);
   ctx.font=font;
   ctx.fillStyle='#172931';
   ctx.fillText(text,0,size*1.4,w/3);
   const jpg=atob(canvas.toDataURL('image/jpeg',0.95).split(',')[1]);
   const id=add('<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n'+jpg+'\nendstream');
   page.images.push('/I'+id+' '+id+' 0 R');
   page.ops.push('q '+w/3+' 0 0 '+h/3+' '+x+' '+(y-size*0.6)+' cm /I'+id+' Do Q');
  }
 }
 let continued='';
 function next(){
  page={ops:[],images:[]};
  pages.push(page);
  y=798;
  line('ALRAMED   /   Uso acadêmico',44,10,true,true);
  if(pages.length>1)line(isAPS()?'SOAP · '+visit.value:'Anamnese · '+specialty.value,294,9);
  page.ops.push('0.7 0.82 0.78 RG 44 784 m 551 784 l S');
  y=757;
  if(continued){
   line(continued+' · continuação',44,11,true,true);
   y-=25;
  }
 }
 function paragraph(text,size,bold=false){
  const step=size+6;
  ctx.font=(bold?'bold ':'')+size+'px Arial, sans-serif';
  function write(row){
   if(y<65)next();
   line(row,44,size,bold,bold);
   y-=step;
  }
  for(const part of text.replace(/\t/g,'    ').split(/\r\n?|\n/)){
   let row='',width=0,space=-1;
   for(const c of part){
    const advance=ctx.measureText(c).width;
    if(width+advance>475){
     const cut=space>0?space+1:row.length;
     write(row.slice(0,cut));
     row=row.slice(cut);
     width=ctx.measureText(row).width;
     space=-1;
    }
    if(c===' ')space=row.length;
    row+=c;
    width+=advance;
   }
   write(row);
  }
  y-=5;
 }
 next();
 paragraph($('paper').querySelector('h1').textContent,17,true);
 if(isAPS())paragraph(mfc,11);
 for(const section of $('paper').querySelectorAll('section')){
  y-=8;
  continued='';
  if(y<124)next();
  page.ops.push('0.92 0.97 0.95 rg 38 '+(y-6)+' 519 23 re f 0.03 0.4 0.32 rg 38 '+(y-6)+' 3 23 re f');
  paragraph(section.querySelector('h2').textContent,13,true);
  continued=section.querySelector('h2').textContent;
  for(const p of section.querySelectorAll('p')){
   if(y<86&&p.textContent.length>75)next();
   paragraph(p.textContent,11);
  }
 }
 pages.forEach((item,index)=>{
  page=item;
  y=30;
  page.ops.push('0.7 0.82 0.78 RG 44 45 m 551 45 l S');
  line('ALRAMED   /   Exercício fictício · Sem uso assistencial',44,9);
  line('Página '+(index+1)+' de '+pages.length,464,9);
 });
 const kids=pages.map(({ops,images})=>{
  const stream=ops.join('\n');
  const content=add('<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream');
  return add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << '+images.join(' ')+' >> >> /Contents '+content+' 0 R >>')+' 0 R';
 });
 objects[0]='<< /Type /Catalog /Pages 2 0 R >>';
 objects[1]='<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>';
 let pdf='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';
 let xref='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
 objects.forEach((obj,i)=>{
  xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n';
  pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';
 });
 pdf+=xref+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF\n';
 const bytes=new Uint8Array(pdf.length);
 for(let i=0;i<pdf.length;i++)bytes[i]=pdf.charCodeAt(i);
 return new Blob([bytes],{type:'application/pdf'});
}
function downloadFile(blob,name){
  const link=make('a');
  link.href=URL.createObjectURL(blob);
  link.download=name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),60000);
}
async function exportPDF(share){
 if($('pdf').disabled)return;
 if($('preview').hidden)display('preview');
 const status=$('pdfStatus');
 try{
  const blob=makePDF();
  const name=isAPS()?'ALRAMED-SOAP.pdf':'ALRAMED-Anamnese.pdf';
  if(share){
   const files=[new File([blob],name,{type:blob.type})];
   if(!navigator.canShare?.({files}))throw Error();
   await navigator.share({files});
   status.textContent='Confira o destino escolhido antes de limpar a ficha.';
   return;
  }
  downloadFile(blob,name);
  status.textContent='Confira os downloads. Se o PDF abrir, use Compartilhar e escolha Salvar em Arquivos.';
 }catch(error){
  status.textContent=error.name==='AbortError'?'Compartilhamento cancelado. A ficha continua aberta.':share?'Compartilhamento indisponível. Toque em Baixar PDF.':'Não foi possível gerar o PDF. Use Imprimir para salvar a prévia.';
 }
}
$('pdf').onclick=()=>exportPDF(false);
$('sharePDF').hidden=!(navigator.share&&navigator.canShare);
$('sharePDF').onclick=()=>exportPDF(true);
$('print').onclick=()=>window.print();
window.addEventListener('beforeprint',()=>{
 if(!$('pdf').disabled)compose($('paper'),false);
});
window.addEventListener('afterprint',()=>{
 if($('preview').hidden)$('paper').replaceChildren();
});
let destination=null;
function reset(){
 if($('confirm').open)$('confirm').close();
 sheet.reset();
 for(const {items} of drafts.values())for(const {field} of items)field.value='';
 drafts.clear();
 guided=false;
 step=0;
 hiddenSections.clear();
 examReviews.clear();
 $('model').open=false;
 for(const {field} of fields.values())field.value='';
 for(const el of sheet.querySelectorAll('details'))el.open=false;
 for(const {note,hint} of cards){
  note.hidden=true;
  hint.setAttribute('aria-expanded','false');
 }
 specialty.selectedIndex=visit.selectedIndex=0;
 tailor();
 update();
 position=0;
 display('editor');
 window.scrollTo(0,0);
}
function confirmDiscard(url){
 destination=url;
 $('question').textContent=url?'Sair e apagar a ficha?':'Limpar ficha?';
 $('confirm').querySelector('p').textContent='Esta ação apaga as anotações da ficha e de todos os tipos de consulta. Os PDFs já exportados serão mantidos.';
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
// Only a known, blank consultation type may be selected by a link.
const linkedVisit=visits.find(item=>location.hash==='#mfc-'+item.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll(' ','-'));
if(linkedVisit){
 specialty.value=mfc;
 visit.value=linkedVisit.name;
}
tailor();
update();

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
