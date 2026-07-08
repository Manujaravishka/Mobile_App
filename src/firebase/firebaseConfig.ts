import { FirebaseApp, initializeApp, getApp, getApps } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { FirebaseStorage, getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyDj4UhkmP9-jHAyZgGLLnMcu0DpgHzHwAw',
  authDomain: 'booknest-91adc.firebaseapp.com',
  projectId: 'booknest-91adc',
  storageBucket: 'booknest-91adc.firebasestorage.app',
  messagingSenderId: '469312279986',
  appId: '1:469312279986:web:9d6467306689808befc0ab',
};

const app: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);
const storage: FirebaseStorage = getStorage(app);

export { app, auth, db, storage };
export default app;
