// Receives Dawai Pharmacy notifications while the app is closed or minimised.
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
    apiKey: 'AIzaSyCQETxLz76fKGMWPc8Do_-vJFuRGn4FzNQ',
    authDomain: 'dawai-ec49e.firebaseapp.com',
    projectId: 'dawai-ec49e',
    storageBucket: 'dawai-ec49e.firebasestorage.app',
    messagingSenderId: '339040099412',
    appId: '1:339040099412:web:afe66e486def74cde6e1c1'
  });
// Messages with a "notification" part are shown by Firebase; clicking one opens the app.
firebase.messaging();
