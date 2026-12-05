
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBcVLwuwcDysBz-8jvuDqzLv1OCu0ERQ20",
  authDomain: 'rupeeflow-f3e66.firebaseapp.com',
  projectId: 'rupeeflow-f3e66',
  storageBucket: 'rupeeflow-f3e66.firebasestorage.app',
  messagingSenderId: '419771080590',
  appId: '1:419771080590:web:3abea46832396e03450edf',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});
