import test from 'node:test';
import assert from 'node:assert/strict';
import {browserDialogue,dialogueRequest,patientSpeech,interviewTurn,narrativeSections,splitNote,checkRecord,canUndoNote,organizeNotes,noteConflict,startSession,template,sections,practice,reviewTopics,validReviews,incomplete,guidance} from './session.mjs';

test('campos únicos, seções conhecidas e caso fictício controlado',()=>{
 assert.equal(new Set(template.map(f=>f.id)).size,template.length);
 assert.ok(template.every(f=>Object.hasOwn(sections,f.section)));
 assert.throws(()=>startSession({caseId:'outro'}));
 assert.throws(()=>startSession({mode:'desconhecido'}));
});
test('trocar o modo mantém registros e a prévia não altera a sessão',()=>{
 const s=startSession();
 s.record('historia.inicio','registrado','Ontem');
 s.changeMode('livre');
 assert.equal(s.mode,'livre');
 const row=()=>s.preview().find(f=>f.id==='historia.inicio');
 row().text='Alterado';
 assert.equal(row().text,'Ontem');
 s.remove('historia.inicio');
 assert.equal(row().status,'pendente');
});
test('exame pendente nunca vira normal e não realizado é preservado',()=>{
 const s=startSession();
 const exam=()=>s.preview().find(f=>f.id==='exame.geral');
 assert.equal(exam().status,'pendente');
 assert.throws(()=>s.record('exame.geral','registrado','x'));
 assert.throws(()=>s.record('exame.geral','com-alteracoes',' '));
 assert.throws(()=>s.record('motivo.principal','sem-alteracoes'));
 assert.throws(()=>s.record('outro','registrado','x'));
 s.record('exame.geral','nao-realizado');
 assert.equal(exam().status,'nao-realizado');
 s.review();
 assert.deepEqual(s.finish().suggestions,[]);
});
test('pendência, desconhecimento e inaplicabilidade não viram erros',()=>{
 const s=startSession();
 s.record('motivo.principal','registrado','Exemplo');
 s.record('historia.inicio','nao-informado');
 s.record('historia.evolucao','nao-aplicavel');
 assert.deepEqual(s.review(),{total:4,recorded:1,pending:['medicamentos.alergias'],
  omitted:[],unknown:['historia.inicio'],excluded:['historia.evolucao']});
 assert.deepEqual(s.finish().suggestions,[]);
});
test('revisão obrigatória e correção antes de concluir',()=>{
 const s=startSession();
 assert.throws(()=>s.finish());
 assert.throws(()=>s.studyItems([]));
 s.record('medicamentos.alergias','nao-investigado');
 assert.equal(s.review().omitted.length,1);
 assert.throws(()=>s.remove('medicamentos.alergias'));
 s.edit();
 s.record('medicamentos.alergias','registrado','Relato fictício');
 s.review();
 assert.deepEqual(s.finish().suggestions,[]);
 assert.throws(()=>s.edit());
 assert.throws(()=>s.finish());
});
test('duas omissões geram uma competência e só a seleção explícita sai para estudo',()=>{
 const s=startSession();
 s.record('motivo.principal','registrado','TEXTO PRIVADO FICTÍCIO');
 for(const id of ['historia.inicio','historia.evolucao'])s.record(id,'nao-investigado');
 s.record('medicamentos.uso','nao-investigado');
 s.review();
 const result=s.finish();
 assert.equal(result.suggestions.length,1);
 assert.ok(!JSON.stringify(result).includes('TEXTO PRIVADO'));
 assert.deepEqual(s.studyItems([]),[]);
 const id='entrevista.cronologia';
 assert.deepEqual(s.studyItems([id,id]),[{version:1,id:'workspace/'+id,reviewed:false}]);
 assert.throws(()=>s.studyItems(['entrevista.medicamentos']));
});
test('descartar encerra o acesso sem afetar outra sessão',()=>{
 const a=startSession(),b=startSession();
 a.record('motivo.principal','registrado','A');
 assert.equal(b.preview()[0].status,'pendente');
 a.discard();
 assert.throws(()=>a.preview());
 assert.throws(()=>a.record('motivo.principal','registrado','B'));
 assert.throws(()=>a.review());
 assert.throws(()=>a.studyItems([]));
});
test('o modelo completo cobre as nove seções e preserva cada estado',()=>{
 assert.deepEqual([...new Set(template.map(f=>f.section))],Object.keys(sections));
 assert.equal(template.length,58);
 const s=startSession();
 for(const f of template){
  assert.ok(f.label&&f.hint);
  s.record(f.id,f.section==='exame'?'nao-realizado':'nao-descrito');
 }
 assert.equal(s.review().unknown.length,4);
 assert.equal(s.finish().suggestions.length,0);
 assert.equal(s.preview().filter(r=>r.status==='nao-descrito').length,40);
});
test('medidas aceitam unidades próprias, preservam vírgula e rejeitam valores malformados',()=>{
 const s=startSession();
 for(const v of ['','-4','120/80','x','1e2','36.6'])assert.throws(()=>s.record('exame.pas','medido',v));
 assert.throws(()=>s.record('exame.spo2','medido','101'));
 assert.throws(()=>s.record('exame.pulso','nao-realizado','72'));
 assert.throws(()=>s.record('exame.temperatura','sem-alteracoes'));
 s.record('exame.temperatura','medido','36.6');
 assert.equal(s.preview().find(f=>f.id==='exame.temperatura').text,'36,6');
});
test('o cenário não preenche o exame nem permite declarar achados em sistemas não examinados',()=>{
 const s=startSession();
 const exam=template.filter(f=>f.section==='exame');
 assert.equal(exam.filter(f=>f.kind==='medida').length,6);
 assert.equal(exam.filter(f=>f.kind==='exame').length,12);
 assert.ok(s.preview().every(row=>row.status==='pendente'&&!row.text));
 for(const f of exam.filter(f=>f.finding===null)){
  assert.throws(()=>s.record(f.id,'sem-alteracoes'));
  assert.throws(()=>s.record(f.id,'com-alteracoes','Teste'));
  s.record(f.id,'nao-realizado');
 }
 s.record('exame.pele','com-alteracoes','Escoriação');
 assert.equal(s.preview().find(row=>row.id==='exame.pele').text,'Escoriação');
});

test('Cardiologia isola campos e agrupa omissões sem pontuar pendências',()=>{
 const cardio=startSession({caseId:'cardio-01'});
 const clinic=startSession();
 assert.equal(cardio.fields.length,61);
 assert.equal(new Set(cardio.fields.map(f=>f.id)).size,61);
 assert.equal(clinic.fields.length,58);
 assert.throws(()=>clinic.record('habitos.estimulantes','registrado','Café'));
 assert.throws(()=>cardio.record('exame.cabeca','sem-alteracoes',''));
 for(const id of ['historia.caracteristicas','historia.padrao'])cardio.record(id,'nao-investigado','');
 cardio.record('exame.cardio','nao-realizado','');
 cardio.record('antecedentes.familia','nao-informado','');
 cardio.review();
 const result=cardio.finish();
 assert.equal(result.total,6);
 assert.equal(result.pending.length,2);
 assert.equal(result.unknown.length,1);
 assert.equal(result.omitted.length,3);
 assert.deepEqual(result.suggestions.map(s=>s.skill),['cardio.episodios','cardio.ausculta']);
 assert.ok(clinic.preview().every(row=>row.status==='pendente'));
});

test('cada competência sugerida tem exercício próprio sem copiar registros',()=>{
 const ids=[];
 for(const caseId of ['demo-01','cardio-01']){
  const session=startSession({caseId});
  session.record('contexto.perfil','registrado','Texto exclusivo 3486');
  for(const field of session.fields.filter(f=>f.skill)){
   session.record(field.id,field.kind==='exame'?'nao-realizado':'nao-investigado','');
  }
  session.review();
  const {suggestions}=session.finish();
  const selected=suggestions.map(s=>s.skill);
  const items=session.studyItems([...selected,...selected]);
  assert.equal(items.length,caseId==='demo-01'?3:5);
  for(const item of items){
   ids.push(item.id);
   assert.ok(practice[item.id].question && practice[item.id].answer);
   assert.ok(!JSON.stringify([item,practice[item.id]]).includes('3486'));
  }
  session.discard();
  assert.throws(()=>session.studyItems(selected));
 }
 assert.deepEqual(ids.sort(),Object.keys(practice).sort());
});

test('retomada aceita só temas conhecidos e remove conteúdo alheio ao progresso',()=>{
 assert.deepEqual([...reviewTopics.keys()].sort(),Object.keys(practice).sort());
 for(const [id,topic] of reviewTopics){
  assert.ok(topic.label&&topic.answer&&topic.question!==practice[id].question);
  const row={version:1,id,reviewed:true};
  const rows=validReviews([null,{...row,id:'outro'},{...row,version:2},{...row,reviewed:'true'},row,{...row,text:'privado'}]);
  assert.deepEqual([...rows.values()],[row]);
 }
 assert.equal(validReviews({}).size,0);
});

test('orientações respeitam o roteiro e ignoram destinos definidos',()=>{
 for(const caseId of ['demo-01','cardio-01']){
  const {fields}=startSession({caseId});
  const drafts=new Map(fields.map(f=>[f.id,{status:'pendente',text:''}]));
  const field=fields.find(f=>f.id==='historia.inicio');
  const row=drafts.get(field.id);
  assert.equal(guidance(field,drafts),null);
  row.status='registrado';
  assert.equal(incomplete(field,row),true);
  assert.equal(guidance(field,drafts),null);
  row.text='Exemplo';
  assert.equal(guidance(field,drafts).target,caseId==='demo-01'?'historia.evolucao':'historia.limites');
  for(const id of ['historia.limites','historia.evolucao','historia.padrao']){
   if(drafts.has(id))drafts.get(id).status='nao-investigado';
  }
  assert.equal(guidance(field,drafts),null);
  row.status='nao-informado';
  assert.equal(guidance(field,drafts).target,'sintese.lacunas');
  drafts.get('sintese.lacunas').status='registrado';
  assert.equal(guidance(field,drafts).target,null);
 }
});

test('organizador mantém negativas, horários, rótulos desconhecidos e limites do roteiro',()=>{
 const input='  QP: Não sinto dor\r\nINÍCIO: às 12:30\n\nCafeína: duas xícaras\nSem rótulo\nPulso radial: 88\nconstructor: texto';
 const lines=organizeNotes(input,template);
 assert.deepEqual(lines.map(x=>x.target),['motivo.principal','historia.inicio','','','','']);
 assert.equal(lines[0].text,'Não sinto dor');
 assert.equal(lines[1].text,'às 12:30');
 for(const row of lines.slice(2))assert.equal(row.text,row.original);
 assert.equal(organizeNotes(input,startSession({caseId:'cardio-01'}).fields)[2].target,'habitos.estimulantes');
 assert.throws(()=>organizeNotes(' \n ',template));
 assert.throws(()=>organizeNotes('x\n'.repeat(21),template));
 assert.throws(()=>organizeNotes('x'.repeat(12001),template));
});
test('o organizador preserva campos definidos, rascunhos e exame físico',()=>{
 const field=template[0],empty={status:'pendente',text:''};
 assert.equal(noteConflict(field,empty,'abc'),'');
 assert.ok(noteConflict(field,empty,'   '));
 assert.ok(noteConflict(field,empty,'x'.repeat(3001)));
 assert.ok(noteConflict(field,{...empty,text:'preservar'},'abc'));
 assert.ok(noteConflict(field,{...empty,status:'nao-descrito'},'abc'));
 assert.ok(noteConflict(template.find(f=>f.kind==='exame'),empty,'abc'));
});

test('conferência limitada a situações explícitas e medidas transcritas',()=>{
 const field=template[0];
 for(const status of ['nao-investigado','nao-aplicavel','nao-descrito','nao-realizado']){
  assert.ok(checkRecord(field,{status,text:'Anotação'}));
  assert.equal(checkRecord(field,{status,text:''}),'');
 }
 assert.ok(checkRecord(field,{status:'registrado',text:'  NÃO  sabe informar. '}));
 assert.equal(checkRecord(field,{status:'registrado',text:'Não sabe informar o horário, mas lembra o dia.'}),'');
 assert.ok(checkRecord(field,{status:'com-alteracoes',text:'Sem alterações'}));
 const temp=template.find(f=>f.id==='exame.temperatura');
 assert.equal(checkRecord(temp,{status:'medido',text:'36.60'}),'');
 assert.ok(checkRecord(temp,{status:'medido',text:'36,7'}));
});
test('desfazer fica restrito ao registro original sem edição posterior',()=>{
 const applied={status:'registrado',text:'Teste'};
 assert.ok(canUndoNote({applied},applied));
 assert.ok(!canUndoNote({applied,edited:true},applied));
 assert.ok(!canUndoNote({applied},{...applied,text:'Outro'}));
 assert.ok(!canUndoNote({applied},{...applied,status:'nao-descrito'}));
});

test('texto livre · amostra autoral para os dois roteiros',()=>{
 const examples=[
  ['motivo.principal','Vim por cansaço há três dias.','Minha queixa principal é fadiga.'],
  ['historia.inicio','Começou aos poucos.','As palpitações começaram ontem.'],
  ['historia.evolucao','O cansaço piorou nos últimos dias.','Melhorou hoje.'],
  ['historia.padrao','Tive três episódios em duas semanas.','Foram 2 episódios na semana.'],
  ['medicamentos.uso','Não uso medicamentos.','Nega uso de remédios.'],
  ['medicamentos.alergias','NÃO TENHO ALERGIAS.','É alérgico a poeira.'],
  ['habitos.sono','Durmo seis horas por noite.','Dorme cerca de 7h.'],
  ['habitos.substancias','Nunca fumei.','Nega tabagismo.'],
  ['antecedentes.procedimentos','Nunca fui internada.','Nega cirurgias prévias.'],
  ['antecedentes.familia','Meu pai trata uma arritmia.','Minha mãe tem hipertensão.'],
  ['habitos.estimulantes','Tomo quatro xícaras de café por dia.','Não consumo energéticos.'],
  ['','Não sei se tenho alergias.','Nega alergias e usa medicamentos.','Começou ontem, mas não sei quando.','Meu pai tem arritmia e eu tenho tontura.','Cansaço.','Não uso medicamentos para minha mãe.','Pulso de 80 bpm.','Durmo 6h; não fumo.','Alergias?','Só quando trabalho.','Sem informações','Vim por falta de ar. Não fumo.','Exame: sem alterações','Não uso medicamentos?','Em uso de suplementos.','Ele disse que a mãe não fuma.','Faço uso de óculos.','Alergia ou irritação?']
 ];
 for(const caseId of ['demo-01','cardio-01']){
  const {fields}=startSession({caseId});
  for(const [id,...phrases] of examples)for(const phrase of phrases){
   const [suggestion]=organizeNotes(phrase,fields);
   const expected=id==='habitos.estimulantes'&&caseId==='demo-01'?'':id;
   assert.equal(suggestion.target,expected,phrase);
   assert.equal(suggestion.method,expected?'frase':'manual');
   assert.equal(suggestion.text,phrase);
   assert.equal(organizeNotes(phrase,fields,false)[0].target,'');
  }
  assert.equal(organizeNotes('Queixa: Vim por cansaço.',fields,false)[0].target,'motivo.principal');
 }
});

test('segunda amostra de texto livre evita encaminhamentos incorretos',()=>{
 const examples=[
["historia.inicio","Os sintomas surgiram na terça-feira."],
["historia.inicio","A fadiga começou depois do plantão."],
["historia.evolucao","A dor piorou ontem à noite."],
["medicamentos.uso","Não tomo nenhuma medicação."],
["medicamentos.alergias","Nega alergias conhecidas."],
["antecedentes.familia","Meu irmão faz tratamento para hipertensão."],
["habitos.sono","Tenho dormido pouco ultimamente."],
["habitos.sono","Costumo dormir sete horas."],
["habitos.substancias","Nunca fumou."],
["motivo.principal","Procurei atendimento por tontura."],
["","Minha irmã refere alergia a um medicamento."],
["","Uso de rotina não esclarecido."],
["","Acordei cansado e senti palpitações."],
["","Minha mãe me trouxe ao atendimento."],
["","A pressão deu 122 por 74."],
["","Uso óculos há dois anos."]
];
 for(const caseId of ['demo-01','cardio-01']){
  const {fields}=startSession({caseId});
  let correct=0;
  for(const [expected,line] of examples){
   const [result]=organizeNotes(line,fields);
   if(result.target){
    assert.equal(result.target,expected,line);
    correct++;
   }
  }
  assert.ok(correct>=8);
 }
});

test('divisão manual só muda espaços e respeita o limite do bloco',()=>{
 const source='Não uso medicamentos. Durmo seis horas. Início: às 12:30';
 const divided='Não uso medicamentos.\r\nDurmo seis horas.\n\nInício: às 12:30';
 const parts=splitNote(source,divided,template,true,18);
 assert.deepEqual(parts.map(p=>p.target),['medicamentos.uso','habitos.sono','historia.inicio']);
 assert.equal(parts[0].text,'Não uso medicamentos.');
 assert.equal(parts[2].text,'às 12:30');
 assert.deepEqual(splitNote(source,divided,template,false,1).map(p=>p.target),['','','historia.inicio']);
 assert.throws(()=>splitNote(source,divided,template,true,19),/20 trechos/);
 assert.throws(()=>splitNote(source,source,template,true,1),/Enter/);
 for(const bad of [divided.slice(4),divided.replace('Não','Sim'),divided.replace('12:30','12:31'),divided.replace('uso','u\nso')]){
  assert.throws(()=>splitNote(source,bad,template,true,1),/palavras/);
 }
});

test('parágrafos seguem a ficha, conservam negativas e deixam pendências de fora',()=>{
 for(const caseId of ['demo-01','cardio-01']){
  const session=startSession({caseId});
  const compose=()=>narrativeSections(session.fields,new Map(session.preview().map(row=>[row.id,row])));
  assert.equal(compose().size,0);
  session.record('exame.spo2','medido','95');
  session.record('exame.temperatura','nao-realizado','');
  session.record('medicamentos.alergias','nao-informado','');
  session.record('medicamentos.uso','registrado','Não uso medicamentos.');
  session.record('motivo.principal','registrado','Por que estou cansado?');
  session.review();
  const groups=compose();
  assert.deepEqual([...groups.keys()],['motivo','medicamentos','exame']);
  assert.equal(groups.get('motivo')[0].sentence,'Por que estou cansado?');
  assert.deepEqual(groups.get('medicamentos').map(r=>r.sentence),['Não uso medicamentos.','Paciente não soube informar.']);
  assert.deepEqual(groups.get('exame').map(r=>r.sentence),['Não aferido.','95 % — Conferir transcrição.']);
  session.edit();
  session.remove('exame.spo2');
  assert.equal(compose().get('exame').length,1);
 }
});

test('perguntas em português, contexto e rejeição de temas ausentes',()=>{
 const examples=[
  [0,'O que te incomoda mais?'],[0,'O que a senhora está sentindo?'],
  [1,'Desde quando vc sente isso?'],[1,'O problema foi piorando?'],
  [2,'Algum remédio te fez mal antes?'],[2,'Já teve alergia a remédios?'],
  [3,'Teve quantas crises ao todo?'],[3,'Quanto duraram as palpitações?'],
  [4,'Me diga se sentiu algo junto'],[4,'Teve algum outro sintoma?'],
  [5,'Há cardiopatia na sua família?'],[5,'E quanto aos seus familiares?'],
  [6,'Você costuma tomar café?'],[6,'Tinha usado algum estimulante?']
 ];
 for(const [id,q] of examples)assert.equal(interviewTurn(q,Number(id>=3)).id,id,q);
 assert.equal(interviewTurn('Quanto tempo durou e tomou café?',1).kind,'multiple');
 assert.equal(interviewTurn('Pode explicar melhor?',0).kind,'unknown');
 assert.equal(interviewTurn('Pode explicar melhor?',0,1).id,1);
 assert.equal(interviewTurn('O que devo prescrever? Qual o diagnóstico?',0).kind,'boundary');
 for(const q of ['Qual a cor do céu?','Você tem febre?','Tem alergia a medicamentos?','Qual a sua pressão?'])assert.equal(interviewTurn(q,1).kind,'unknown',q);
});

test('referências após mudança de assunto e perguntas sem resposta no roteiro',()=>{
 const cases=[
  [0,null,"Bom dia! O que está acontecendo com você?",0],
  [0,null,"Oi, desde quando você se sente assim?",1],
  [0,null,"Isso atrapalha nas suas atividades?",0],
  [0,null,"Já teve algum tipo de reação a remédio?",2],
  [0,1,"E depois, mudou alguma coisa?",1],
  [0,2,"Você se recorda de qual era o remédio?",2],
  [0,1,"Voltando às manchas, quando foi isso?",2],
  [0,2,"Como ficou sua rotina com o cansaço?",0],
  [0,2,"Você lembra como foi essa reação?",2],
  [1,null,"Com que frequência você sente essas batidas?",3],
  [1,3,"E cada vez durou quanto?",3],
  [1,3,"Além disso, você percebeu outra coisa?",4],
  [1,4,"Isso foi em qual das vezes?",4],
  [1,5,"Sabe o motivo de ele usar esse aparelho?",5],
  [1,6,"Quantas xícaras foram?",6],
  [1,6,"Voltando ao seu pai, o que ele usa?",5],
  [1,5,"Sobre o café, foi antes ou depois?",6],
  [1,null,"Alguém da sua família passou por algo assim?",5],
  [1,null,"Tomou algo para ficar acordada?",6],
  [1,3,"E foram quantas ao todo?",3],
  [0,null,"Quantos irmãos você tem?",null],
  [1,5,"Qual é a idade do seu pai?",null],
  [1,3,"Quanto tempo você dorme por noite?",null],
  [0,1,"Quando foi sua última cirurgia?",null],
  [0,2,"Que dose você tomou?",null],
  [1,6,"Quantas vezes você vai ao banheiro?",null],
  [0,null,"Qual a sua pressão?",null],
  [1,4,"Qual o nome da sua mãe?",null],
  [0,null,"Como está sua glicemia?",null],
  [1,null,"Você bebe álcool?",null]
  ];
 for(const [area,last,q,target] of cases){
  const turn=interviewTurn(q,area,last,new Set(area?[3,4,5,6]:[0,1,2]));
  if(target===null)assert.equal(turn.kind,'unknown',q);
  else assert.equal(turn.id,target,q);
 }
 for(const q of ['Sua mãe toma remédios?','Seu pai teve tontura?','Por quanto tempo você trabalha?','Quando foi a última consulta?']){
  assert.equal(interviewTurn(q,1,3,new Set([3,5,6])).kind,'unknown',q);
 }
 assert.equal(interviewTurn('E quanto durou cada vez?',1,3).part,'duration');
 assert.equal(interviewTurn('E foram quantas ao todo?',1,3).part,'count');
 assert.equal(interviewTurn('Quantas xícaras foram?',1,3).part,undefined);
});

test('geração local preserva cada fato e não mistura áreas, pessoas ou achados de exame',()=>{
 const checks=[
  [[/aulas/,/cansaço|cansada/],[/dez dias/,/semana/i,/frequente|mais vezes/],[/infância|criança/,/manchas/,/Não (lembro|sei)/,/remédio/]],
  [[/professor/,/rouquidão|voz/],[/seis dias/,/fim do dia|final do dia/,/Hoje/],[/Não (me lembro|consigo lembrar)/,/reação/]],
  [[],[],[],[/ontem/i,/duas vezes|dois momentos/,/um minuto/],[/mãos/,/trem/],[/pai/,/marca-passo/,/Não sei/],[/dois cafés/,/antes de sair/i]],
  [[],[],[],[/mês/,/três vezes/,/segundos/],[/segunda vez/,/tonto|tontura/],[/não conheço/i,/biológic/],[/descongestionante/,/Não (lembro|sei)/]]
 ];
 for(const [patient,rows] of checks.entries()){
  assert.equal(patientSpeech(patient,[]),'');
  assert.equal(patientSpeech(patient,[7,8,99]),'');
  for(const [id,patterns] of rows.entries()){
   if(!patterns.length){assert.equal(patientSpeech(patient,[id]),'');continue}
   const variants=new Set();
   for(let seed=1;seed<=128;seed++){
    let state=seed*19771;
    const rng=()=>((state=state*16807%2147483647)/2147483647);
    const text=patientSpeech(patient,[id,id],'',rng);
    for(const pattern of patterns)assert.match(text,pattern);
    assert.doesNotMatch(text,/undefined|\d|diagnóstico|tratamento|normal/i);
    assert.notEqual(patientSpeech(patient,[id],text,rng),text);
    variants.add(text);
   }
   assert.ok(variants.size>=2);
  }
 }
 assert.equal(interviewTurn('Pode resumir até aqui?',0).kind,'recap');
 assert.equal(interviewTurn('Pode dizer de outro jeito?',1).kind,'rephrase');
 assert.equal(interviewTurn('Resuma o diagnóstico',1).kind,'boundary');
});

test('códigos compactos do WebGPU preservam todas as opções e recusam dados extras',()=>{
 for(const patient of [0,1,2,3]){
  for(const id of patient<2?[0,1,2]:[3,4,5,6]){
   const job=browserDialogue(patient,'Pergunta fictícia','',id);
   const original=dialogueRequest(patient,'Pergunta fictícia','',id);
   const codes=job.schema.properties.v.enum;
   assert.equal(codes.length,Object.values(original.schema.properties).reduce((n,f)=>n*f.enum.length,1));
   for(const v of codes)assert.equal(job.verify(JSON.stringify({v})).id,id);
   for(const v of [null,[],999,'999999',codes[0]+'0'])assert.equal(job.verify(JSON.stringify({v})),null);
   assert.equal(job.verify(JSON.stringify({v:codes[0],fake:true})),null);
  }
 }
});
