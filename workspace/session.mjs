// Protótipo educacional. Não acessa DOM, rede, conta ou armazenamento.
export const sections = Object.freeze({
  contexto: 'Identificação fictícia e contexto',
  motivo: 'Queixa principal',
  historia: 'História da doença atual',
  sistemas: 'Revisão de sistemas',
  antecedentes: 'Antecedentes pessoais e familiares',
  medicamentos: 'Medicamentos e alergias',
  habitos: 'Hábitos e contexto social',
  exame: 'Exame físico',
  sintese: 'Síntese do caso'
});

// Os identificadores independem dos rótulos e da ordem na tela.
const skills = {
  'entrevista.motivo': 'Identificar o motivo da consulta',
  'entrevista.cronologia': 'Organizar a evolução temporal',
  'entrevista.medicamentos': 'Registrar o uso de medicamentos',
  'entrevista.alergias': 'Investigar alergias',
  'exame.observacao': 'Documentar o exame realizado',
  'sintese.relato': 'Resumir as informações obtidas'
};
// Estrutura própria. Referências educacionais e limites em README.md.
const general = [
 ['contexto.perfil','Perfil fictício','Qual a idade e a ocupação da personagem? Não inclua nome, documento ou endereço.'],
 ['contexto.fonte','Fonte da história','Quem forneceu o relato? Há alguma limitação para obter a história?'],
 ['contexto.atendimento','Contexto do atendimento','Descreva o cenário e o motivo da procura neste momento.'],
 ['motivo.principal','Queixa principal e duração','Como a pessoa descreve a queixa e há quanto tempo ela existe?','entrevista.motivo'],
 ['motivo.expectativas','Preocupações e expectativas','O que mais preocupa a pessoa? O que ela espera da consulta?'],
 ['historia.inicio','Início da queixa','Quando e em que circunstâncias começou?','entrevista.cronologia'],
 ['historia.evolucao','Evolução da queixa','Organize os acontecimentos em ordem temporal.','entrevista.cronologia'],
 ['historia.caracteristicas','Características e intensidade','Descreva qualidade, intensidade, localização e irradiação quando pertinentes.'],
 ['historia.padrao','Frequência e duração','Qual é o padrão dos episódios? Há intervalos sem sintomas?'],
 ['historia.fatores','Fatores de melhora e piora','Em quais situações a queixa se modifica?'],
 ['historia.associados','Manifestações associadas','Quais sintomas acompanharam a queixa? Distinga o que foi negado do que não foi perguntado.'],
 ['historia.impacto','Impacto funcional','O que mudou no trabalho, estudo ou nas tarefas diárias?'],
 ['historia.tentativas','Episódios anteriores e medidas adotadas','Já aconteceu antes? Houve procura de atendimento, exames ou alguma tentativa de alívio?'],
 ['sistemas.geral','Sintomas gerais','Houve mudanças de peso, apetite, temperatura ou disposição?'],
 ['sistemas.pele','Pele e anexos','Há queixas envolvendo pele, cabelos ou unhas?'],
 ['sistemas.cabeca','Cabeça, pescoço e sentidos','Explore visão, audição, nariz, boca, garganta e pescoço.'],
 ['sistemas.respiratorio','Respiratório','Pergunte sobre tosse, falta de ar e chiado.'],
 ['sistemas.cardio','Cardiovascular','Explore desconforto no peito, palpitações, desmaios ou inchaço.'],
 ['sistemas.digestivo','Digestivo','Investigue deglutição, náusea, dor abdominal e hábito intestinal.'],
 ['sistemas.urinario','Urinário e genital','Explore mudanças urinárias e sintomas genitais com respeito à privacidade.'],
 ['sistemas.muscular','Musculoesquelético','Há dores musculares, rigidez, limitação de movimento ou queixas articulares?'],
 ['sistemas.neuro','Neurológico','Explore cefaleia, equilíbrio, força e sensibilidade.'],
 ['sistemas.endocrino','Endócrino e metabólico','Houve mudanças de sede, tolerância à temperatura ou volume urinário?'],
 ['sistemas.hemato','Hematológico e linfático','Pergunte sobre sangramentos, manchas roxas ou gânglios percebidos.'],
 ['sistemas.mental','Saúde mental','Como estão o humor, a concentração e o bem-estar emocional?'],
 ['antecedentes.pessoais','Condições anteriores e atuais','Quais problemas de saúde e acompanhamentos foram relatados?'],
 ['antecedentes.procedimentos','Internações, cirurgias e traumas','Registre os eventos, as épocas e as repercussões mencionadas.'],
 ['antecedentes.prevencao','Vacinação e prevenção','Que informações existem sobre imunizações e cuidados preventivos?'],
 ['antecedentes.reprodutiva','História sexual e reprodutiva','Com permissão, explore os aspectos relevantes para o caso. Evite pressupostos.'],
 ['antecedentes.familia','História familiar','Registre parentesco e condições relatadas sem identificar familiares.'],
 ['medicamentos.uso','Medicamentos em uso','Registre apenas o que foi relatado sobre nome, dose, via, frequência e uso efetivo.','entrevista.medicamentos'],
 ['medicamentos.outros','Automedicação e suplementos','Há uso eventual de produtos sem receita, fitoterápicos ou suplementos?'],
 ['medicamentos.alergias','Alergias e reações','O agente e a reação são conhecidos? Não confunda desconhecimento com ausência de alergias.','entrevista.alergias'],
 ['habitos.rotina','Alimentação e atividade física','Como a personagem descreve a rotina de refeições e movimento?'],
 ['habitos.sono','Sono e repouso','Quantas horas costuma dormir? Como percebe a qualidade do descanso?'],
 ['habitos.substancias','Tabaco, álcool e outras substâncias','Explore uso atual e anterior, frequência e quantidade sem julgamento.'],
 ['habitos.trabalho','Trabalho e exposições','Há turnos, viagens ou exposições ambientais relevantes?'],
 ['habitos.social','Moradia, apoio e acesso a cuidados','Como é a rede de apoio? Existem barreiras para receber cuidados?'],
 ['exame.geral','Observação geral','O roteiro não inclui exame físico. Não presuma achados normais.','exame.observacao'],
 ['sintese.resumo','Síntese clínica','Integre contexto, queixa, evolução e antecedentes relevantes, sem inventar achados.','sintese.relato'],
 ['sintese.lacunas','Pontos a esclarecer','Quais perguntas ficaram em aberto? Separe dúvidas de fatos documentados.']
];
export const template = Object.freeze(general.map(([id,label,hint,skill])=>{
 const section=id.split('.')[0];
 return Object.freeze({id,section,label,hint,skill,kind:section==='exame'?'exame':'relato'});
}));
// Somente roteiro de teste. A lista de objetivos pertence ao caso, não à especialidade.
const cases = new Map([['demo-01', new Set([
  'motivo.principal','historia.inicio','historia.evolucao','medicamentos.alergias'
])]]);
const physical = ['nao-realizado','sem-alteracoes','com-alteracoes','nao-aplicavel'];
const interview = ['registrado','nao-investigado','nao-informado','nao-descrito','nao-aplicavel'];

export function startSession({caseId='demo-01',mode='guiado'}={}){
  if(!cases.has(caseId)||!['guiado','livre'].includes(mode))throw new RangeError('Caso ou modo indisponível');
  const targets=cases.get(caseId);
  const entries=new Map();
  let phase='rascunho';
  function requirePhase(...allowed){
    if(!allowed.includes(phase))throw new Error('Ação indisponível nesta fase');
  }
  function report(){
    const pending=[], omitted=[], unknown=[], excluded=[];
    let recorded=0;
    for(const id of targets){
      const status=entries.get(id)?.status;
      if(!status)pending.push(id);
      else if(status==='nao-investigado'||status==='nao-realizado')omitted.push(id);
      else if(status==='nao-informado'||status==='nao-descrito')unknown.push(id);
      else if(status==='nao-aplicavel')excluded.push(id);
      else recorded++;
    }
    return {total:targets.size,recorded,pending,omitted,unknown,excluded};
  }
  function suggestedSkills(omitted){
    return new Set(template.filter(f=>f.skill&&omitted.includes(f.id)).map(f=>f.skill));
  }
  return Object.freeze({
    get phase(){return phase},
    get mode(){return mode},
    changeMode(next){
      requirePhase('rascunho');
      if(!['guiado','livre'].includes(next))throw new RangeError('Modo inválido');
      mode=next;
    },
    record(id,status,text=''){
      requirePhase('rascunho');
      const field=template.find(item=>item.id===id);
      if(!field||typeof text!=='string')throw new TypeError('Campo ou texto inválido');
      const allowed=field.kind==='exame'?physical:interview;
      if(!allowed.includes(status))throw new RangeError('Estado incompatível com o campo');
      if(['registrado','com-alteracoes'].includes(status)&&!text.trim())throw new Error('Descreva o registro');
      entries.set(id,{status,text:text.trim()});
    },
    remove(id){
      requirePhase('rascunho');
      entries.delete(id);
    },
    preview(){
      requirePhase('rascunho','revisao','concluida');
      return template.map(({id})=>({id,...(entries.get(id)??{status:'pendente',text:''})}));
    },
    review(){
      requirePhase('rascunho');
      phase='revisao';
      return report();
    },
    edit(){
      requirePhase('revisao');
      phase='rascunho';
    },
    finish(){
      requirePhase('revisao');
      phase='concluida';
      const summary=report();
      // Ausência de informação não prova erro. Só omissões declaradas geram sugestões.
      const unique=suggestedSkills(summary.omitted);
      return {...summary,objectives:[...targets],suggestions:[...unique].map(skill=>({skill,label:skills[skill]}))};
    },
    studyItems(selected){
      requirePhase('concluida');
      if(!Array.isArray(selected))throw new TypeError('Seleção inválida');
      const {omitted}=report();
      const allowed=suggestedSkills(omitted);
      if(selected.some(id=>!allowed.has(id)))throw new RangeError('Competência fora da revisão');
      return [...new Set(selected)].map(id=>({version:1,id:'workspace/'+id,reviewed:false}));
    },
    discard(){
      entries.clear();
      phase='descartada';
    }
  });
}
