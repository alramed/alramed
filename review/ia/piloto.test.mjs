import test from 'node:test';
import assert from 'node:assert/strict';
import {interpret,pilot} from './piloto.mjs';
const input={question:'Foi na segunda vez?',area:1,last:3};
test('só aceita códigos da área, mesmo com texto arbitrário do modelo',async()=>{
 const mock=id=>async(url,options)=>{
  assert.equal(url,'http://127.0.0.1:11434/api/chat');
  assert.equal(JSON.parse(options.body).stream,false);
  return Response.json({message:{content:JSON.stringify({id,text:'ignorado'})}});
 };
 assert.equal(await interpret(input,mock(3)),3);
 for(const id of [0,7,8,'3',-1])assert.equal(await interpret(input,mock(id)),null);
 await assert.rejects(interpret({...input,area:0},mock(1)));
 await assert.rejects(interpret(input,async()=>new Response('',{status:503})));
});
test('servidor local isolado e saída sem histórico',async t=>{
 const server=pilot(async()=>4);
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 t.after(()=>server.close());
 const origin='http://127.0.0.1:'+server.address().port;
 assert.match(await (await fetch(origin)).text(),/id="localPilot"/);
 assert.equal((await fetch(origin+'/CONTINUIDADE.md')).status,404);
 const post=value=>fetch(origin+'/interpretar',{method:'POST',headers:{origin:value,'content-type':'application/json'},body:JSON.stringify(input)});
 assert.equal((await post('https://example.org')).status,403);
 const res=await post(origin);
 assert.equal(res.headers.get('cache-control'),'no-store');
 assert.deepEqual(await res.json(),{id:4});
});
