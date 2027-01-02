// Ensaio da integração real com perguntas sintéticas. Não inicia serviços nem baixa modelos.
import {interpret} from './piloto.mjs';
import {interviewTurn} from '../../workspace/session.mjs';

const sample=[
 [0,null,'Que parte do seu dia foi prejudicada?',0],
 [0,null,'Há quantas semanas notou a diferença?',1],
 [0,null,'Alguma vez um comprimido lhe fez passar mal?',2],
 [1,null,'Isso se repete várias vezes no mês?',3],
 [1,3,'Notou outro sintoma na mesma hora?',4],
 [1,null,'Conhece casos de doença cardíaca entre parentes?',5],
 [1,null,'Fez uso de alguma bebida estimulante?',6],
 [0,null,'Qual o seu endereço?',null],
 [1,5,'Qual o telefone da sua mãe?',null],
 [1,3,'Qual seu prato favorito?',null]
];
const counts={local:0,modelo:0,erros:0,recusas:0};
try{
 const res=await fetch('http://127.0.0.1:11434/api/tags',{redirect:'error',signal:AbortSignal.timeout(2000)});
 if(!res.ok||!(await res.json()).models?.some(m=>m.name==='qwen2.5:1.5b')){
  throw Error('Modelo ausente');
 }
 for(const [area,last,question,expected] of sample){
  const turn=interviewTurn(question,area,last);
  const fallback=turn.kind==='unknown';
  const id=fallback?await interpret({question,area,last}):turn.id??null;
  counts[fallback?'modelo':'local']++;
  if(id===null)counts.recusas++;
  if(id!==expected)counts.erros++;
 }
 console.table(counts);
 if(counts.erros||!counts.modelo)process.exitCode=1;
}catch{
 console.error('Ensaio incompleto. Confira o Ollama local na porta 11434 e o modelo qwen2.5:1.5b.');
 process.exitCode=2;
}
