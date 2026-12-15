const limits = {nickname:48, course:60, semester:32, institution:90};
export function academicProfile(input) {
  const output = {};
  for (const [field, limit] of Object.entries(limits)) {
    const value = input?.[field] ?? '';
    if (typeof value !== 'string' || value.length > limit) throw new TypeError(field);
    output[field] = value.trim();
  }
  if (!output.nickname) throw new TypeError('nickname');
  return output;
}

// Call once, with the modular Firebase SDK, only after the user opts in.
export function googleAccount(config, sdk, remember=false) {
  const {apiKey, authDomain, projectId, appId} = config ?? {};
  if (![apiKey, authDomain, projectId, appId].every(v => typeof v === 'string' && v.trim())) {
    throw new Error('Configuração pública incompleta');
  }
  const app = sdk.initializeApp({apiKey, authDomain, projectId, appId}, remember?'alramed-tab':'alramed-memory');
  const auth = sdk.initializeAuth(app, {
    persistence: remember ? sdk.browserSessionPersistence : sdk.inMemoryPersistence,
    popupRedirectResolver: sdk.browserPopupRedirectResolver
  });
  function session() {
    const user = auth.currentUser;
    if (!user) throw new Error('Entre com o Google');
    return {user, ref:sdk.doc(sdk.getFirestore(app), 'profiles', user.uid)};
  }
  return {
    async resume() {
      await auth.authStateReady();
      return auth.currentUser?.email;
    },
    identity:()=>({name:auth.currentUser?.displayName,photo:auth.currentUser?.photoURL}),
    async enter() {
      const result = await sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider());
      return result.user.email;
    },
    async save(input) {
      await sdk.setDoc(session().ref, academicProfile(input),{merge:true});
    },
    async read() {
      const {user, ref} = session();
      const result = await sdk.getDocFromServer(ref);
      if (auth.currentUser !== user) throw new Error('Sessão alterada');
      return result.exists() && result.data().nickname ? academicProfile(result.data()) : null;
    },
    async saveList(kind, ids) {
      if(!['fav','study'].includes(kind))throw new TypeError('kind');
      await sdk.setDoc(session().ref,{[kind]:ids},{merge:true});
    },
    async readList(kind) {
      if(!['fav','study'].includes(kind))throw new TypeError('kind');
      const {user,ref}=session();
      const result=await sdk.getDocFromServer(ref);
      if(auth.currentUser!==user)throw new Error('Sessão alterada');
      return result.exists() ? result.data()[kind] || [] : [];
    },
    exit: () => sdk.signOut(auth),
    async remove() {
      const {user, ref} = session();
      await sdk.deleteDoc(ref);
      try { await sdk.deleteUser(user); } catch { throw new Error('partial'); }
    }
  };
}
