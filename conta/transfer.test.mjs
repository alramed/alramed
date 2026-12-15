// Uses two independent emulator clients authenticated as the same synthetic user.
// Never connects to production or invokes Google OAuth.
import assert from 'node:assert/strict';
import {initializeTestEnvironment} from '@firebase/rules-unit-testing';
import {doc,setDoc,getDocFromServer,deleteDoc,setLogLevel} from 'firebase/firestore';
import {googleAccount} from './firebase.mjs';
import {readFileSync} from 'node:fs';
setLogLevel('silent');
const env=await initializeTestEnvironment({projectId:'demo-alramed',firestore:{
  host:'127.0.0.1',port:8091,rules:readFileSync(new URL('./firestore.rules',import.meta.url),'utf8')
}});
function device(uid){
  const db=env.authenticatedContext(uid).firestore();
  const auth={};
  return googleAccount({apiKey:'demo',authDomain:'demo',projectId:'demo-alramed',appId:'demo'},{
    initializeApp(){},initializeAuth:()=>auth,GoogleAuthProvider:class {},
    signInWithPopup(){auth.currentUser={uid,email:uid+'@example.org'};return {user:auth.currentUser}},
    signOut(){auth.currentUser=null},deleteUser(){auth.currentUser=null},
    getFirestore:()=>db,doc,setDoc,getDocFromServer,deleteDoc
  });
}
try {
  const one=device('test-account'),two=device('test-account'),other=device('another-user');
  await one.enter();
  await two.enter();
  await other.enter();
  const profile={nickname:'Teste',institution:'',course:'Medicina',semester:'4º semestre'};
  await one.save({...profile,result:42});
  await one.exit();
  await assert.rejects(one.read());
  assert.deepEqual(await two.read(),profile);
  assert.equal(await other.read(),null);
  await one.enter();
  await one.saveList('fav',[3,1]);
  await two.saveList('study',[-119,1]);
  assert.deepEqual(await other.readList('study'),[]);
  await two.save({...profile,nickname:'Teste B'});
  await one.enter();
  assert.equal((await one.read()).nickname,'Teste B');
  assert.deepEqual(await two.readList('fav'),[3,1]);
  assert.deepEqual(await one.readList('study'),[-119,1]);
  await one.saveList('fav',[]);
  assert.deepEqual(await two.readList('fav'),[]);
  await two.remove();
  assert.deepEqual(await one.readList('study'),[]);
  assert.equal(await one.read(),null);
  console.log('Profile round trip and isolation passed');
} finally {await env.cleanup()}
