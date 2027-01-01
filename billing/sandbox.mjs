// Ferramenta local do piloto comercial. Nunca incluída no site estático.
import {randomUUID} from 'node:crypto';
import {pathToFileURL} from 'node:url';
export const plans={
 free:['Calculadoras','Anamnese fictícia','Estações iniciais','Revisão de erros'],
 premium:['Novas trilhas revisadas','Simulados temáticos','Relatórios de evolução por período']
};
export function sandbox({STRIPE_TEST_KEY:secret,STRIPE_TEST_PRICE:price},request=fetch){
 if(!/^sk_test_[a-zA-Z0-9]+$/.test(secret)||!/^price_[a-zA-Z0-9]+$/.test(price))throw Error('Configure somente chave e preço de teste.');
 const endpoint='https://api.stripe.com/v1/checkout/sessions';
 async function call(path,body,attempt){
  const headers={Authorization:'Bearer '+secret};
  if(body)headers['Idempotency-Key']=attempt;
  const response=await request(endpoint+path,{method:body?'POST':'GET',headers,body,redirect:'error',signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw Error('Falha no ambiente de teste.');
  const session=await response.json();
  if(session.livemode!==false||session.mode!=='subscription'||!/^cs_test_[a-zA-Z0-9]+$/.test(session.id))throw Error('Sessão inválida.');
  return session;
 }
 const base='https://alramed.github.io/alramed/#estudos';
 const valid=id=>/^[a-f0-9-]{36}$/.test(id);
 return {
  async create(attempt=randomUUID()){
   if(!valid(attempt))throw Error('Identificador inválido.');
   const body=new URLSearchParams({mode:'subscription',client_reference_id:attempt,
    'line_items[0][price]':price,'line_items[0][quantity]':'1',success_url:base,cancel_url:base});
   const {id,url}=await call('',body,attempt);
   if(new URL(url).origin!=='https://checkout.stripe.com')throw Error('Endereço inválido.');
   return {id,url,attempt};
  },
  async check(id,attempt){
   if(!/^cs_test_[a-zA-Z0-9]+$/.test(id)||!valid(attempt))throw Error('Identificador inválido.');
   const s=await call('/'+id+'?expand[]=subscription');
   const items=s.subscription?.items?.data;
   return s.id===id&&s.client_reference_id===attempt&&s.status==='complete'&&s.payment_status==='paid'&&
    s.subscription?.livemode===false&&s.subscription.status==='active'&&items?.length===1&&
    items[0].quantity===1&&items[0].price?.id===price;
  }
 };
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [mode,id,attempt]=process.argv.slice(2);
 if(mode==='planos')console.table(plans);
 else if(mode==='criar')console.log(await sandbox(process.env).create(id));
 else if(mode==='consultar')console.log(await sandbox(process.env).check(id,attempt)?'Teste confirmado':'Teste não confirmado');
 else console.log('Use planos, criar ou consultar <sessão> <tentativa>.');
}
