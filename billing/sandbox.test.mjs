import test from 'node:test';
import assert from 'node:assert/strict';
import {sandbox} from './sandbox.mjs';
const env={STRIPE_TEST_KEY:'sk_test_fake',STRIPE_TEST_PRICE:'price_teste'};
test('recusa produção antes de enviar',()=>{
 assert.throws(()=>sandbox({...env,STRIPE_TEST_KEY:'sk_live_fake'}));
});
test('cria e verifica assinatura simulada sem tráfego externo',async()=>{
 const s={id:'cs_test_123',url:'https://checkout.stripe.com/test',mode:'subscription',livemode:false};
 const api=sandbox(env,async(url,options)=>{
  if(options.method==='POST'){
   assert.equal(options.body.get('line_items[0][price]'),env.STRIPE_TEST_PRICE);
   assert.equal(options.body.get('client_reference_id'),options.headers['Idempotency-Key']);
   s.client_reference_id=options.headers['Idempotency-Key'];
  }else assert.ok(url.endsWith('/cs_test_123?expand[]=subscription'));
  return Response.json(s);
 });
 const {id,attempt}=await api.create();
 assert.equal(await api.check(id,attempt),false);
 Object.assign(s,{status:'complete',payment_status:'paid',subscription:{status:'active',livemode:false,items:{data:[{quantity:1,price:{id:env.STRIPE_TEST_PRICE}}]}}});
 assert.equal(await api.check(id,attempt),true);
 for(const change of [{payment_status:'unpaid'},{client_reference_id:'other'},{subscription:{...s.subscription,status:'canceled'}},{subscription:{...s.subscription,items:{data:[]}}}]){
  const previous={...s};
  Object.assign(s,change);
  assert.equal(await api.check(id,attempt),false);
  Object.assign(s,previous);
 }
 s.livemode=true;
 await assert.rejects(api.check(id,attempt));
});
