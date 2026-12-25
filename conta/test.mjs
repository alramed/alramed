import assert from 'node:assert/strict';
import {googleAccount, academicProfile} from './firebase.mjs';
assert.throws(() => googleAccount({}));
assert.throws(() => academicProfile({nickname:' '}));
assert.throws(() => academicProfile({nickname:'N', institution:'x'.repeat(91)}));
const auth = {}, events = [];
const account = googleAccount({apiKey:'test',authDomain:'test',projectId:'test',appId:'test'}, {
  initializeApp(){}, initializeAuth:()=>auth, GoogleAuthProvider:class {},
  signInWithPopup(){auth.currentUser={uid:'A'};return {user:auth.currentUser}}, getFirestore(){},
  doc:(_,collection,id)=>collection+'/'+id,
  setDoc:(ref,data)=>events.push([ref,data]),
  getDocFromServer:()=>({exists:()=>true,data:()=>({nickname:'Ana',extra:'ignore'})}),
  signOut(){auth.currentUser=null},
  deleteDoc:ref=>events.push(ref),deleteUser:user=>events.push(user.uid)
});
await assert.rejects(account.read());
await account.enter();
await account.save({nickname:' Ana ',uid:'B',result:25});
assert.deepEqual(events,[['profiles/A',{nickname:'Ana',course:'',semester:'',institution:''}]]);
assert.deepEqual(await account.read(),events[0][1]);
await account.exit();
await assert.rejects(account.save({nickname:'Ana'}));
await account.enter();
await account.remove();
assert.deepEqual(events.slice(1),['profiles/A','A']);

import {encode,decode,partitionList} from './catalog.mjs';
import {readFileSync} from 'node:fs';
const tools=JSON.parse(readFileSync(new URL('../index.html',import.meta.url),'utf8').split('const data=')[1].split('\n];')[0]+']');
const fav=tools.map(t=>t.title);
const study=tools.flatMap(t=>t.cats.map((area,i)=>({title:t.title,area,reviewed:i%2===0})));
for(const [kind,list] of Object.entries({fav,study})){
  const {local,online}=partitionList(kind,list);
  assert.equal(local.length,1);
  assert.equal(kind==='fav'?local[0]:local[0].title,'IVCF-20 — Vulnerabilidade clínico-funcional');
  assert.throws(()=>encode(kind,local));
  const codes=encode(kind,online);
  assert.deepEqual(decode(kind,codes),online);
  assert.throws(()=>encode(kind,['texto livre']));
  assert.throws(()=>decode(kind,[1,1]));
  assert.throws(()=>decode(kind,[0]));
}
assert.throws(()=>decode('study',[-1,1]));

for(const remember of [false,true]){
  const calls=[];
  const sdk={
    initializeApp:(_,name)=>name,
    browserSessionPersistence:'SESSION',inMemoryPersistence:'NONE',
    initializeAuth:(app,options)=>{
      calls.push([app,options.persistence]);
      return {authStateReady:async()=>calls.push('ready'),currentUser:{email:'teste@example.org'}};
    }
  };
  const instance=googleAccount({apiKey:'test',authDomain:'test',projectId:'test',appId:'test'},sdk,remember);
  assert.equal(await instance.resume(),'teste@example.org');
  assert.deepEqual(calls,[remember?['alramed-tab','SESSION']:['alramed-memory','NONE'],'ready']);
}
