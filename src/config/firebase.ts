
import { initializeApp, getApp, getApps } from 'firebase/app';
import { initializeAuth, getAuth } from 'firebase/auth';

// Firebase React Native typings workaround
// @ts-expect-error React Native runtime exports this function
import { getReactNativePersistence } from 'firebase/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC7g0k1r8x3J4Z2n6Q5F9K1L2M3N4O5P6Q",
  authDomain: 'rupeeflow-f3e66.firebaseapp.com',
  projectId: 'rupeeflow-f3e66',
  storageBucket: 'rupeeflow-f3e66.firebasestorage.app',
  messagingSenderId: '419771080590',
  appId: '1:419771080590:web:3abea46832396e03450edf',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = (() => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    return getAuth(app);
  }
})();

export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});
