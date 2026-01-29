# 🔧 Guide de Configuration Firebase

Ce guide vous explique comment configurer Firebase pour votre application PWA de gestion d'anniversaires.

---

## 📋 Prérequis

- Un compte Google
- Node.js installé sur votre machine

---

## 🚀 Étape 1 : Créer un Projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Cliquez sur **"Ajouter un projet"**
3. Donnez un nom à votre projet (ex: "anniversaires-eglise")
4. Suivez les étapes et créez le projet

---

## 🌐 Étape 2 : Ajouter une Application Web

1. Dans votre projet Firebase, cliquez sur l'icône **Web** (`</>`)
2. Donnez un nom à votre app (ex: "Birthday PWA")
3. ✅ **Cochez "Configurer Firebase Hosting"**
4. Cliquez sur **"Enregistrer l'application"**
5. **Copiez les informations de configuration** qui apparaissent

---

## 📝 Étape 3 : Configurer les Fichiers

### 1. Fichier `/firebase/config.ts`

Remplacez les valeurs dans ce fichier avec vos propres clés Firebase :

```typescript
const firebaseConfig = {
  apiKey: "VOTRE_API_KEY",
  authDomain: "votre-project-id.firebaseapp.com",
  projectId: "votre-project-id",
  storageBucket: "votre-project-id.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
  measurementId: "G-XXXXXXXXXX" // Optionnel
};
```

### 2. Fichier `/public/firebase-messaging-sw.js`

Copiez **exactement les mêmes valeurs** dans le service worker :

```javascript
firebase.initializeApp({
  apiKey: "VOTRE_API_KEY",
  authDomain: "votre-project-id.firebaseapp.com",
  projectId: "votre-project-id",
  storageBucket: "votre-project-id.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
});
```

---

## 🔐 Étape 4 : Activer l'Authentication

1. Dans Firebase Console, allez dans **"Authentication"**
2. Cliquez sur **"Commencer"**
3. Activez **"Email/Password"** comme méthode de connexion
4. Cliquez sur **"Enregistrer"**

---

## 📦 Étape 5 : Créer Firestore Database

1. Allez dans **"Firestore Database"**
2. Cliquez sur **"Créer une base de données"**
3. Choisissez le mode **"Production"**
4. Sélectionnez votre région (ex: `europe-west1`)
5. Cliquez sur **"Activer"**

### Règles de sécurité Firestore

Allez dans **"Règles"** et collez ceci :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Birthdays collection
    match /birthdays/{birthdayId} {
      allow read, write: if request.auth != null && 
                          resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
    }
    
    // FCM Tokens
    match /fcmTokens/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Cliquez sur **"Publier"**

---

## 📁 Étape 6 : Configurer Storage

1. Allez dans **"Storage"**
2. Cliquez sur **"Commencer"**
3. Acceptez les règles par défaut et continuez
4. Sélectionnez votre région
5. Cliquez sur **"OK"**

### Règles de sécurité Storage

Allez dans **"Règles"** et collez ceci :

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // User profile photos
    match /users/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Birthday photos
    match /birthdays/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Cliquez sur **"Publier"**

---

## 🔔 Étape 7 : Configurer Cloud Messaging (Notifications Push)

1. Allez dans **"Paramètres du projet"** (icône engrenage)
2. Cliquez sur l'onglet **"Cloud Messaging"**
3. Faites défiler jusqu'à **"Certificats de clés Web Push"**
4. Cliquez sur **"Générer une paire de clés"**
5. **Copiez la clé VAPID** générée

### Ajouter la clé VAPID

Dans `/firebase/notifications.ts`, remplacez :

```typescript
const VAPID_KEY = "VOTRE_CLE_VAPID_ICI";
```

---

## 🚀 Étape 8 : Déployer (Optionnel)

### Option 1 : Firebase Hosting

```bash
# Installer Firebase CLI
npm install -g firebase-tools

# Se connecter
firebase login

# Initialiser Firebase dans votre projet
firebase init

# Sélectionner :
# - Hosting
# - Utiliser un projet existant
# - Build directory: dist (ou build selon votre config)
# - Single-page app: Yes
# - GitHub actions: No (ou Yes si vous voulez)

# Construire l'application
npm run build

# Déployer
firebase deploy
```

### Option 2 : Autres hébergeurs

Vous pouvez également déployer sur :
- **Vercel** : `vercel --prod`
- **Netlify** : Via leur interface ou CLI
- **GitHub Pages**

---

## 🔧 Étape 9 : Créer des Icônes PWA

Pour que la PWA fonctionne correctement, créez deux icônes :

1. **icon-192.png** : 192x192 pixels
2. **icon-512.png** : 512x512 pixels

Placez-les dans le dossier `/public/`

💡 **Astuce** : Utilisez [PWA Asset Generator](https://www.pwabuilder.com/imageGenerator) pour générer toutes les tailles d'icônes automatiquement.

---

## 📱 Étape 10 : Tester la PWA

### Sur Desktop (Chrome)

1. Ouvrez votre application
2. Cliquez sur l'icône **"+"** dans la barre d'adresse
3. Cliquez sur **"Installer"**

### Sur Mobile (Android/iOS)

1. Ouvrez l'application dans Chrome/Safari
2. Appuyez sur le menu (3 points)
3. Sélectionnez **"Ajouter à l'écran d'accueil"**

---

## 🔔 Étape 11 : Configurer les Notifications Cloud Functions (Optionnel)

Pour envoyer des notifications automatiques chaque jour, créez une Cloud Function :

### 1. Installer Firebase Functions

```bash
firebase init functions
```

### 2. Créer la fonction (`functions/index.js`)

```javascript
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

// Fonction qui s'exécute tous les jours à 9h
exports.sendBirthdayNotifications = functions.pubsub
  .schedule('0 9 * * *')
  .timeZone('Europe/Paris')
  .onRun(async (context) => {
    const today = new Date();
    const db = admin.firestore();
    
    // Récupérer tous les anniversaires
    const birthdaysSnapshot = await db.collection('birthdays').get();
    
    for (const doc of birthdaysSnapshot.docs) {
      const birthday = doc.data();
      const birthDate = birthday.birthDate.toDate();
      
      // Vérifier si c'est aujourd'hui
      if (birthDate.getDate() === today.getDate() && 
          birthDate.getMonth() === today.getMonth()) {
        
        // Récupérer le token FCM de l'utilisateur
        const tokenDoc = await db.collection('fcmTokens')
          .doc(birthday.userId)
          .get();
        
        if (tokenDoc.exists) {
          const token = tokenDoc.data().token;
          
          // Envoyer la notification
          await admin.messaging().send({
            token: token,
            notification: {
              title: '🎂 Anniversaire aujourd\'hui !',
              body: `C'est l'anniversaire de ${birthday.firstName} ${birthday.lastName} !`
            },
            data: {
              birthdayId: doc.id
            }
          });
        }
      }
    }
    
    return null;
  });
```

### 3. Déployer les fonctions

```bash
firebase deploy --only functions
```

---

## ✅ Checklist Finale

- [ ] Configuration Firebase (`/firebase/config.ts`)
- [ ] Service Worker Firebase (`/public/firebase-messaging-sw.js`)
- [ ] Authentication activée
- [ ] Firestore Database créée avec règles de sécurité
- [ ] Storage configuré avec règles de sécurité
- [ ] Clé VAPID ajoutée pour les notifications
- [ ] Icônes PWA créées (192x192 et 512x512)
- [ ] Application testée en local
- [ ] PWA installée et testée sur mobile
- [ ] (Optionnel) Cloud Functions déployées pour notifications automatiques

---

## 🆘 Résolution de Problèmes

### Erreur "Firebase: Error (auth/configuration-not-found)"
➡️ Vérifiez que vous avez bien copié toutes les clés de configuration

### Les notifications ne fonctionnent pas
➡️ Vérifiez que vous avez :
- Généré une clé VAPID
- Ajouté la clé dans `/firebase/notifications.ts`
- Autorisé les notifications dans votre navigateur

### Erreur de permission Firestore
➡️ Vérifiez vos règles de sécurité Firestore

### La PWA ne s'installe pas
➡️ Vérifiez que :
- Le fichier `manifest.json` est bien présent
- Les icônes existent dans `/public/`
- Vous utilisez HTTPS (ou localhost)

---

## 📚 Ressources Utiles

- [Documentation Firebase](https://firebase.google.com/docs)
- [Guide PWA](https://web.dev/progressive-web-apps/)
- [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)
- [Firestore Règles de Sécurité](https://firebase.google.com/docs/firestore/security/get-started)

---

## 🎉 Félicitations !

Votre application de gestion d'anniversaires est maintenant prête à être utilisée !

Pour toute question, consultez la documentation Firebase ou créez une issue sur GitHub.
