// Exercício de integração com o serviço real, sem relatos ou credenciais.
import assert from 'node:assert/strict';
import {dialogueRequest,ollamaChat} from '../../workspace/session.mjs';
const jobs=[
 [0,'Quando começou o cansaço?',1,/dez dias/],
 [1,'Está atrapalhando seu trabalho?',0,/professor/],
 [2,'Quanto tempo durou?',3,/um minuto/],
 [3,'O que mais você sentiu?',4,/tontura|tonto/]
];
for(const [patient,q,topic,expected] of jobs){
 const job=dialogueRequest(patient,q,'',topic);
 const answer=job.verify(await ollamaChat(job,AbortSignal.timeout(90000)));
 assert.equal(answer?.id,topic);
 assert.match(answer.text,expected);
 console.log('Geração local verificada para o caso '+(patient+1));
}
