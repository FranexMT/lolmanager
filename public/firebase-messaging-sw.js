// Firebase Cloud Messaging Service Worker
// This file handles push notifications in the background

importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

// TODO: Replace with your Firebase config
firebase.initializeApp({
    apiKey: "AIzaSyAxY0ynxec1tStM1lUhBYIJLaB5G6kKQwA",
    authDomain: "lol-manager-719c7.firebaseapp.com",
    projectId: "lol-manager-719c7",
    storageBucket: "lol-manager-719c7.firebasestorage.app",
    messagingSenderId: "403479562386",
    appId: "1:403479562386:web:40b92e2929231ad11bfe4b"
});

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);

    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        vibrate: [200, 100, 200],
        data: payload.data,
        actions: [
            {
                action: 'open',
                title: 'Ver Cuenta'
            },
            {
                action: 'dismiss',
                title: 'Cerrar'
            }
        ]
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
    console.log('[firebase-messaging-sw.js] Notification click received.');

    event.notification.close();

    if (event.action === 'open') {
        // Open the app or focus the window
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});
