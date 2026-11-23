import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyAI_pvlUfgXJ9I99kPIruQ7i-giTCZ8ZYE',
        authDomain: 'lol-tracker-53518.firebaseapp.com',
        projectId: 'lol-tracker-53518',
        storageBucket: 'lol-tracker-53518.firebasestorage.app',
        messagingSenderId: '915861059132',
        appId: '1:915861059132:web:cce7f63e962fd6750db539',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyAI_pvlUfgXJ9I99kPIruQ7i-giTCZ8ZYE',
        authDomain: 'lol-tracker-53518.firebaseapp.com',
        projectId: 'lol-tracker-53518',
        storageBucket: 'lol-tracker-53518.firebasestorage.app',
        messagingSenderId: '915861059132',
        appId: '1:915861059132:web:cce7f63e962fd6750db539',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyAI_pvlUfgXJ9I99kPIruQ7i-giTCZ8ZYE',
        authDomain: 'lol-tracker-53518.firebaseapp.com',
        projectId: 'lol-tracker-53518',
        storageBucket: 'lol-tracker-53518.firebasestorage.app',
        messagingSenderId: '915861059132',
        appId: '1:915861059132:web:cce7f63e962fd6750db539',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyAI_pvlUfgXJ9I99kPIruQ7i-giTCZ8ZYE',
        authDomain: 'lol-tracker-53518.firebaseapp.com',
        projectId: 'lol-tracker-53518',
        storageBucket: 'lol-tracker-53518.firebasestorage.app',
        messagingSenderId: '915861059132',
        appId: '1:915861059132:web:cce7f63e962fd6750db539',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyAI_pvlUfgXJ9I99kPIruQ7i-giTCZ8ZYE',
        authDomain: 'lol-tracker-53518.firebaseapp.com',
        projectId: 'lol-tracker-53518',
        storageBucket: 'lol-tracker-53518.firebasestorage.app',
        messagingSenderId: '915861059132',
        appId: '1:915861059132:web:cce7f63e962fd6750db539',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyAI_pvlUfgXJ9I99kPIruQ7i-giTCZ8ZYE',
        authDomain: 'lol-tracker-53518.firebaseapp.com',
        projectId: 'lol-tracker-53518',
        storageBucket: 'lol-tracker-53518.firebasestorage.app',
        messagingSenderId: '915861059132',
        appId: '1:915861059132:web:cce7f63e962fd6750db539',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
  ],
};
