import {initializeApp} from 'firebase/app';
import {initializeAuth,inMemoryPersistence,browserPopupRedirectResolver,signInWithPopup,GoogleAuthProvider,signOut,deleteUser} from 'firebase/auth';
import {getFirestore,doc,getDoc,setDoc,deleteDoc} from 'firebase/firestore/lite';
import {googleAccount} from './firebase.mjs';
import {mount} from './ui.mjs';

// Public web app identifiers. Authorization is enforced by firestore.rules.
mount(()=>googleAccount({
  apiKey:'AIzaSyDlr-pAkpFIg0dqy41M211ZOOLwhxuPUA8',
  projectId:'alramed-beff0',
  authDomain:'alramed-beff0.firebaseapp.com',
  appId:'1:518871102326:web:08aff0817a2bce2e904057'
},{initializeApp,initializeAuth,inMemoryPersistence,browserPopupRedirectResolver,signInWithPopup,
  GoogleAuthProvider,signOut,deleteUser,getFirestore,doc,getDocFromServer:getDoc,setDoc,deleteDoc}));
