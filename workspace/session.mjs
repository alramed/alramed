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
const general = [
  ['motivo.principal', 'motivo', 'Motivo informado', 'entrevista.motivo'],
  ['historia.inicio', 'historia', 'Início da queixa', 'entrevista.cronologia'],
  ['historia.evolucao', 'historia', 'Evolução da queixa', 'entrevista.cronologia'],
  ['medicamentos.uso', 'medicamentos', 'Medicamentos em uso', 'entrevista.medicamentos'],
  ['medicamentos.alergias', 'medicamentos', 'Alergias', 'entrevista.alergias'],
  ['exame.geral', 'exame', 'Observação geral', 'exame.observacao'],
  ['sintese.resumo', 'sintese', 'Resumo do caso', 'sintese.relato']
];
export const template = Object.freeze(general.map(([id,section,label,skill])=>
  Object.freeze({id,section,label,skill,kind:section==='exame'?'exame':'relato'})
));

// Somente roteiro de teste. A lista de objetivos pertence ao caso, não à especialidade.
const cases = new Map([['demo-01', new Set([
  'motivo.principal','historia.inicio','historia.evolucao','medicamentos.alergias'
])]]);
const physical = ['nao-realizado','sem-alteracoes','com-alteracoes','nao-aplicavel'];
const interview = ['registrado','nao-investigado','nao-informado','nao-aplicavel'];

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
      else if(status==='nao-informado')unknown.push(id);
      else if(status==='nao-aplicavel')excluded.push(id);
      else recorded++;
    }
    return {total:targets.size,recorded,pending,omitted,unknown,excluded};
  }
  function suggestedSkills(omitted){
    return new Set(template.filter(f=>omitted.includes(f.id)).map(f=>f.skill));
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
      return {...summary,suggestions:[...unique].map(skill=>({skill,label:skills[skill]}))};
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
