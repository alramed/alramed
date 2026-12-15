import {readFileSync} from 'node:fs';
import {initializeTestEnvironment,assertFails,assertSucceeds} from '@firebase/rules-unit-testing';
import {doc,collection,getDoc,setDoc,deleteDoc,getDocs,updateDoc,setLogLevel} from 'firebase/firestore';
setLogLevel('silent');
const env=await initializeTestEnvironment({projectId:'demo-alramed',firestore:{
  host:'127.0.0.1',port:8091,rules:readFileSync(new URL('./firestore.rules',import.meta.url),'utf8')
}});
const a=env.authenticatedContext('alice').firestore();
const b=env.authenticatedContext('bob').firestore();
const guest=env.unauthenticatedContext().firestore();
const profile={nickname:'Lia',course:'Medicina',semester:'',institution:''};
const ref=db=>doc(db,'profiles','alice');
let count=0;
async function deny(p){await assertFails(p);count++}
async function allow(p){await assertSucceeds(p);count++}
try {
  await env.clearFirestore();
  await allow(setDoc(ref(a),profile));
  await allow(getDoc(ref(a)));
  await allow(updateDoc(ref(a),{nickname:'Lu'}));
  for(const db of [b,guest]){
    await deny(getDoc(ref(db)));
    await deny(setDoc(ref(db),profile));
    await deny(deleteDoc(ref(db)));
    await deny(getDocs(collection(db,'profiles')));
  }
  await deny(getDocs(collection(a,'profiles')));
  for(const bad of [{patient:'fake'},{score:0},{nickname:''},{course:1},{nickname:'x'.repeat(49)},{semester:'x'.repeat(33)},{institution:'x'.repeat(91)},{course:'x'.repeat(61)}])
    await deny(updateDoc(ref(a),bad));
  await deny(setDoc(ref(a),{nickname:'Lia'}));
  await deny(setDoc(doc(a,'patients','alice'),profile));
  await deny(setDoc(doc(a,'profiles/alice/results/1'),profile));
  await allow(updateDoc(ref(a),{fav:[1,52],study:[-119,2]}));
  await allow(updateDoc(ref(a),{fav:Array.from({length:52},(_,i)=>i+1),study:Array.from({length:119},(_,i)=>-i-1)}));
  await deny(updateDoc(ref(b),{fav:[1]}));
  await deny(updateDoc(ref(guest),{study:[2]}));
  for(const bad of [{fav:[0]},{fav:[53]},{fav:['texto']},{fav:[1,1]},{study:[-120]},{study:[0]},{study:[{}]},{study:'texto'},{study:[1],result:1}])
    await deny(updateDoc(ref(a),bad));
  await allow(deleteDoc(ref(a)));
  await allow(setDoc(ref(a),{fav:[1]}));
  await allow(deleteDoc(ref(a)));
  await deny(setDoc(ref(b),profile));
  console.log(count,'checks passed');
} finally {await env.cleanup()}
