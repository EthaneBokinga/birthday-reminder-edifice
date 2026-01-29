# ⚡ Guide de Démarrage Rapide

Ce guide vous aide à démarrer rapidement avec l'application.

---

## 🚀 Démarrage en 5 Minutes

### 1️⃣ Créer un Projet Firebase (2 min)

1. Allez sur https://console.firebase.google.com/
2. Cliquez sur **"Ajouter un projet"**
3. Nommez-le (ex: "anniversaires-eglise")
4. Créez le projet

### 2️⃣ Obtenir les Clés de Configuration (1 min)

1. Dans votre projet, cliquez sur l'icône **Web** `</>`
2. Donnez un nom à votre app
3. **Copiez** le bloc `firebaseConfig` qui apparaît

Exemple de ce que vous devez copier :
```javascript
{
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "mon-projet.firebaseapp.com",
  projectId: "mon-projet",
  storageBucket: "mon-projet.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
}
```

### 3️⃣ Configurer l'Application (1 min)

**Fichier `/firebase/config.ts` :**

Remplacez les valeurs de `firebaseConfig` avec les vôtres (lignes 7-14).

**Fichier `/public/firebase-messaging-sw.js` :**

Copiez **exactement les mêmes valeurs** (lignes 6-12).

### 4️⃣ Activer les Services Firebase (1 min)

Dans Firebase Console :

1. **Authentication** → Commencer → Activer **Email/Password**
2. **Firestore Database** → Créer une base de données → Mode **Production**
3. **Storage** → Commencer

---

## 🔥 Configuration des Règles de Sécurité

### Firestore Rules

Allez dans **Firestore Database** → **Règles** et collez :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /birthdays/{birthdayId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
    }
    match /fcmTokens/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Storage Rules

Allez dans **Storage** → **Règles** et collez :

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    match /birthdays/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## 🔔 Activer les Notifications (Optionnel)

1. **Paramètres du projet** → **Cloud Messaging**
2. **Certificats de clés Web Push** → **Générer une paire de clés**
3. Copiez la clé VAPID
4. Collez-la dans `/firebase/notifications.ts` ligne 8 :
   ```typescript
   const VAPID_KEY = "VOTRE_CLE_VAPID_ICI";
   ```

---

## 🎯 C'est Prêt !

Lancez l'application :

```bash
npm install
npm run dev
```

Ouvrez http://localhost:5173 (ou le port indiqué)

---

## 📱 Première Utilisation

1. **Créer un compte** sur la page d'inscription
2. **Se connecter**
3. **Ajouter un anniversaire** via le bouton "+"
4. **Activer les notifications** dans Réglages

---

## ⚠️ Problèmes Courants

### ❌ Erreur "Firebase configuration not found"
➡️ Vérifiez que vous avez bien modifié `/firebase/config.ts`

### ❌ Erreur "Permission denied"
➡️ Vérifiez que vous avez collé les règles de sécurité dans Firebase Console

### ❌ "Authentication not enabled"
➡️ Activez Email/Password dans Firebase Console → Authentication

---

## 📚 Besoin de Plus d'Aide ?

- **Guide complet** : [SETUP-FIREBASE.md](./SETUP-FIREBASE.md)
- **Documentation** : [README.md](./README.md)
- **Firebase Docs** : https://firebase.google.com/docs

---

**Bon courage ! 🎂**
