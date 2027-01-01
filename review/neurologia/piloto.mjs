// Material de revisão interna. Fora do diretório publicado.
export const roteiro={
 area:'Neurologia', caso:'Nina, 30 anos, relata episódios de formigamento.',
 entrevista:[
  ['Como você descreveria a sensação?','Parece que tenho agulhinhas na mão.'],
  ['Onde percebe isso?','Na mão esquerda. Não sei dizer em quais dedos.'],
  ['Quando começou e quanto durou?','Ontem, duas vezes, por cerca de um minuto.'],
  ['O que mais percebeu durante os episódios?','Não lembro de outra mudança.']
 ],
 exame:[
  ['Força','O examinador descreveu força simétrica nas mãos no momento da avaliação.'],
  ['Sensibilidade','Não há descrição do teste no roteiro.'],
  ['Coordenação','Não há registro no caso.']
 ],
 revisao:['Preservou a lateralidade?','Distinguiu a duração da frequência?','Separou relato e exame?','Evitou preencher achados ausentes como normais?']
};
if(process.argv[1]===new URL(import.meta.url).pathname){
 const {createInterface}=await import('node:readline/promises');
 const io=createInterface({input:process.stdin,output:process.stdout});
 console.log('REVISÃO INTERNA · Caso fictício',roteiro.caso);
 try{
  for(const [item,response] of [...roteiro.entrevista,...roteiro.exame]){
   await io.question(item+' [Enter para revelar] ');
   console.log(response);
  }
  console.log(roteiro.revisao.join('\n'));
 }finally{io.close()}
}
