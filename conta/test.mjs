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
