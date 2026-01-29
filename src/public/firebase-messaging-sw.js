// Firebase Cloud Messaging Service Worker
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

// 🔧 CONFIGURATION FIREBASE À COMPLÉTER
// Copiez les mêmes valeurs que dans /firebase/config.ts
firebase.initializeApp({
apiKey: "AIzaSyCyP8c_peZI5w5Af7lpJ9tVYpQM0H4Udbs",
  authDomain: "birthday-reminder-edifice.firebaseapp.com",
  projectId: "birthday-reminder-edifice",
  storageBucket: "birthday-reminder-edifice.firebasestorage.app",
  messagingSenderId: "579979830844",
  appId: "1:579979830844:web:a9a051f0fa1f935eabc539"
});

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log('Received background message:', payload);

  const notificationTitle = payload.notification?.title || 'Anniversaire';
  const notificationOptions = {
    body: payload.notification?.body || 'C\'est l\'anniversaire de quelqu\'un !',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    tag: 'birthday-notification',
    requireInteraction: true,
    actions: [
      {
        action: 'view',
        title: 'Voir'
      }
    ]
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'view' || !event.action) {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});
