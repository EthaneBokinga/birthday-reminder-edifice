# 📘 Guide Complet - Application PWA Anniversaires Église

Bienvenue ! Ce document vous guide à travers toute l'application.

---

## 📑 Table des Matières

1. [Vue d'ensemble](#vue-densemble)
2. [Démarrage Rapide](#démarrage-rapide)
3. [Architecture Technique](#architecture-technique)
4. [Fonctionnalités Détaillées](#fonctionnalités-détaillées)
5. [Configuration Firebase](#configuration-firebase)
6. [Sécurité](#sécurité)
7. [PWA et Offline](#pwa-et-offline)
8. [Notifications](#notifications)
9. [Déploiement](#déploiement)
10. [Maintenance](#maintenance)

---

## 🎯 Vue d'ensemble

### Qu'est-ce que c'est ?

Une application web progressive (PWA) complète pour gérer les anniversaires de votre communauté religieuse. Elle permet de :

- 📝 Gérer une base de données d'anniversaires
- 🔔 Recevoir des notifications automatiques
- 📊 Visualiser des statistiques
- 💾 Exporter/Importer les données
- 📱 Installer l'app sur mobile comme une app native

### Pour qui ?

- Églises et communautés religieuses
- Associations
- Groupes communautaires
- Toute organisation voulant gérer des anniversaires

### Technologies utilisées

**Frontend :** React, TypeScript, Tailwind CSS  
**Backend :** Firebase (Authentication, Firestore, Storage, Cloud Messaging)  
**PWA :** Service Workers, Web App Manifest, Web Push API

---

## ⚡ Démarrage Rapide

### En 3 étapes

1. **Configuration Firebase (5 min)**
   - Créer un projet Firebase
   - Copier les clés dans `/firebase/config.ts`
   - Activer Authentication, Firestore, Storage

2. **Installation (1 min)**
   ```bash
   npm install
   npm run dev
   ```

3. **Premier utilisateur**
   - Créer un compte
   - Ajouter un anniversaire
   - Activer les notifications

📖 **Guide détaillé :** [QUICKSTART.md](./QUICKSTART.md)

---

## 🏗️ Architecture Technique

### Structure des Dossiers

```
/
├── components/        # Composants réutilisables
├── contexts/          # React Contexts (Auth)
├── firebase/          # Services Firebase
├── hooks/             # Custom React Hooks
├── pages/             # Pages de l'application
├── public/            # Fichiers statiques + PWA
├── types/             # Types TypeScript
├── utils/             # Fonctions utilitaires
├── App.tsx            # Point d'entrée
└── routes.ts          # Configuration routes
```

### Flux de Données

```
User Action → Component → Hook → Firebase Service → Firestore/Storage
                ↓                         ↓
           Local State ← Response ← Firebase
```

### Patterns Utilisés

- **Context API** pour l'authentification globale
- **Custom Hooks** pour la logique métier réutilisable
- **Protected Routes** pour la sécurité
- **Service Layer** pour Firebase (séparation des préoccupations)

---

## ✨ Fonctionnalités Détaillées

### 1. Authentification

**Pages :** `/pages/Login.tsx`, `/pages/Register.tsx`

- Inscription avec email/mot de passe
- Connexion sécurisée
- Déconnexion
- Réinitialisation de mot de passe (à implémenter)

**Sécurité :**
- Mots de passe minimum 6 caractères
- Validation email côté Firebase
- Protection des routes

### 2. Gestion des Anniversaires

**Pages :** `/pages/AddEditBirthday.tsx`, `/pages/BirthdayList.tsx`

**Champs disponibles :**
- Prénom / Nom (obligatoire)
- Date de naissance (obligatoire)
- Catégorie (obligatoire) : Jeunes, Pasteurs, Membres, Enfants, Autres
- Photo (optionnel)
- Téléphone (optionnel)
- Email (optionnel)
- Notes (optionnel)

**Actions :**
- Créer
- Modifier
- Supprimer
- Rechercher
- Filtrer par catégorie

### 3. Dashboard

**Page :** `/pages/Home.tsx`

**Sections :**
- Statistiques rapides (Total, Aujourd'hui, Cette semaine)
- Anniversaires du jour 🎉
- Anniversaires de la semaine
- Anniversaires du mois

**Calculs automatiques :**
- Jours restants jusqu'au prochain anniversaire
- Âge actuel
- Prochain anniversaire (année suivante si déjà passé)

### 4. Statistiques

**Page :** `/pages/Statistics.tsx`

**Graphiques :**
- 📊 Anniversaires par mois (Bar Chart)
- 🥧 Répartition par catégorie (Pie Chart)
- 📈 Distribution par âge (Bar Chart)

**Cartes de stats :**
- Total d'anniversaires
- Mois le plus populaire
- Âge moyen

### 5. Recherche et Filtres

**Recherche par :**
- Nom (prénom ou nom)
- Email
- Téléphone

**Filtres :**
- Par catégorie
- Tous

**Résultats :** Instantanés, côté client

### 6. Import/Export

**Formats supportés :**
- **Export JSON** : Complet avec toutes les données
- **Export CSV** : Pour Excel/Google Sheets
- **Import JSON** : Restauration de sauvegarde

**Utilisation :**
- Sauvegarde régulière
- Migration de données
- Analyse externe (CSV)

### 7. Paramètres

**Page :** `/pages/Settings.tsx`

**Options :**
- Activer/Désactiver notifications
- Configurer les rappels (jour J, 1 jour avant, 1 semaine avant)
- Définir l'heure des notifications
- Importer des données

---

## 🔧 Configuration Firebase

### Étape par Étape

#### 1. Créer le Projet

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. "Ajouter un projet"
3. Nommez-le (ex: "anniversaires-eglise")
4. Désactivez Google Analytics (optionnel)
5. Créez le projet

#### 2. Ajouter une Web App

1. Cliquez sur l'icône Web `</>`
2. Donnez un nom (ex: "Birthday PWA")
3. Cochez "Firebase Hosting" (optionnel)
4. Enregistrez l'app

#### 3. Copier la Configuration

Vous verrez un objet comme celui-ci :

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "mon-projet.firebaseapp.com",
  projectId: "mon-projet",
  storageBucket: "mon-projet.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

**Copiez ces valeurs dans :**
1. `/firebase/config.ts` (lignes 7-14)
2. `/public/firebase-messaging-sw.js` (lignes 6-12)

#### 4. Activer les Services

**Authentication :**
1. Menu → Authentication → Commencer
2. Méthode de connexion → Email/Password → Activer

**Firestore :**
1. Menu → Firestore Database → Créer une base de données
2. Mode "Production"
3. Région : europe-west1 (ou votre région)

**Storage :**
1. Menu → Storage → Commencer
2. Mode "Production"
3. Même région que Firestore

#### 5. Configurer les Règles de Sécurité

**Firestore Rules :**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Birthdays
    match /birthdays/{birthdayId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
    }
    
    // FCM Tokens
    match /fcmTokens/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**Storage Rules :**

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

#### 6. Clé VAPID pour Notifications

1. Paramètres du projet → Cloud Messaging
2. Certificats de clés Web Push → Générer une paire de clés
3. Copiez la clé
4. Collez dans `/firebase/notifications.ts` ligne 8

📖 **Guide complet :** [SETUP-FIREBASE.md](./SETUP-FIREBASE.md)

---

## 🔐 Sécurité

### Principes Appliqués

1. **Authentification requise** pour toutes les actions
2. **Isolation des données** : chaque utilisateur voit uniquement ses données
3. **Règles Firestore** strictes
4. **HTTPS obligatoire** en production
5. **Validation côté serveur** via Firebase Rules

### Ce qui est Sécurisé

✅ Données utilisateur privées  
✅ Photos uploadées  
✅ Tokens de notification  
✅ Pas d'accès cross-user  

### Bonnes Pratiques

- 🔒 Ne jamais partager vos clés Firebase publiquement
- 🔒 Utiliser des mots de passe forts
- 🔒 Tester les règles avec l'émulateur Firebase
- 🔒 Surveiller les logs Firebase Console

---

## 📱 PWA et Offline

### Qu'est-ce qu'une PWA ?

Une Progressive Web App est une application web qui :
- S'installe comme une app native
- Fonctionne offline
- Envoie des notifications push
- Est rapide et responsive

### Fichiers PWA

**`/public/manifest.json`**
- Nom de l'app
- Icônes
- Couleurs de thème
- Mode d'affichage

**`/public/service-worker.js`**
- Cache des assets
- Mode offline
- Background sync

**`/public/firebase-messaging-sw.js`**
- Gestion des notifications push
- Affichage des notifications en arrière-plan

### Installation

**Desktop (Chrome) :**
1. Ouvrez l'app
2. Icône "+" dans la barre d'adresse
3. "Installer"

**Android (Chrome) :**
1. Menu (⋮)
2. "Ajouter à l'écran d'accueil"

**iOS (Safari) :**
1. Bouton Partager
2. "Sur l'écran d'accueil"

### Mode Offline

**Ce qui fonctionne offline :**
- Affichage des données en cache
- Navigation dans l'app
- Interface utilisateur

**Ce qui nécessite internet :**
- Synchronisation avec Firebase
- Upload de photos
- Notifications push
- Nouvelles données

---

## 🔔 Notifications

### Types de Notifications

1. **Le jour J** - À l'heure configurée le jour de l'anniversaire
2. **1 jour avant** - Rappel 24h avant
3. **1 semaine avant** - Rappel optionnel 7 jours avant

### Configuration

**Côté utilisateur :**
1. Réglages → Activer les notifications
2. Autoriser dans le navigateur
3. Configurer les préférences
4. Définir l'heure (défaut : 9h00)

**Côté serveur (Cloud Functions - Optionnel) :**

Créez une Cloud Function pour envoyer automatiquement les notifications :

```javascript
// functions/index.js
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.sendBirthdayNotifications = functions.pubsub
  .schedule('0 9 * * *') // Tous les jours à 9h
  .timeZone('Europe/Paris')
  .onRun(async (context) => {
    // Logique d'envoi de notifications
    // Voir SETUP-FIREBASE.md pour le code complet
  });
```

### Déployer les Cloud Functions

```bash
firebase init functions
# Modifier functions/index.js
firebase deploy --only functions
```

### Test des Notifications

**Test local :**
1. Activez les notifications dans Réglages
2. Ouvrez la console développeur
3. Vérifiez que le token FCM est enregistré

**Test en production :**
1. Depuis Firebase Console → Cloud Messaging
2. Envoyez un message de test
3. Utilisez le token FCM de votre utilisateur

---

## 🚀 Déploiement

### Option 1 : Firebase Hosting (Recommandé)

```bash
# Installer Firebase CLI
npm install -g firebase-tools

# Se connecter
firebase login

# Initialiser
firebase init

# Sélectionner :
# - Hosting
# - Utiliser un projet existant
# - Build directory: dist
# - Single-page app: Yes
# - GitHub actions: No

# Build
npm run build

# Déployer
firebase deploy
```

**URL :** `https://votre-projet.web.app`

### Option 2 : Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel --prod
```

### Option 3 : Netlify

1. Connectez votre repo GitHub
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy

### Configuration Post-Déploiement

1. ✅ Vérifier que HTTPS est actif
2. ✅ Tester toutes les fonctionnalités
3. ✅ Vérifier que la PWA s'installe
4. ✅ Tester les notifications
5. ✅ Configurer un domaine personnalisé (optionnel)

📋 **Checklist complète :** [DEPLOYMENT-CHECKLIST.md](./DEPLOYMENT-CHECKLIST.md)

---

## 🔧 Maintenance

### Sauvegardes Régulières

**Données Firestore :**
```bash
# Exporter depuis Firebase Console
# ou utiliser la fonction Export dans l'app
```

**Code :**
```bash
git add .
git commit -m "Backup $(date)"
git push
```

### Mises à Jour

**Dépendances npm :**
```bash
npm outdated
npm update
```

**Firebase SDK :**
```bash
npm install firebase@latest
```

**React :**
```bash
npm install react@latest react-dom@latest
```

### Monitoring

**Firebase Console :**
- Authentication : surveiller les nouveaux users
- Firestore : surveiller l'utilisation
- Storage : surveiller le quota
- Functions : surveiller les exécutions (si utilisées)

**Quotas Gratuits Firebase :**
- Authentication : illimité
- Firestore : 50K lectures/jour, 20K écritures/jour
- Storage : 5GB stockage, 1GB/jour téléchargement
- Functions : 125K invocations/mois

---

## 🆘 Dépannage

### Problèmes Courants

**"Firebase configuration not found"**
➡️ Vérifiez `/firebase/config.ts`

**"Permission denied" sur Firestore**
➡️ Vérifiez les règles de sécurité

**Les notifications ne fonctionnent pas**
➡️ Vérifiez la clé VAPID et les permissions du navigateur

**L'app ne s'installe pas (PWA)**
➡️ Vérifiez HTTPS, manifest.json, et les icônes

**Upload de photos échoue**
➡️ Vérifiez les règles Storage

### Logs et Debug

**Console développeur (F12) :**
- Onglet Console : erreurs JavaScript
- Onglet Network : requêtes Firebase
- Onglet Application : Service Workers, Cache

**Firebase Console :**
- Firestore : voir les données
- Authentication : voir les utilisateurs
- Storage : voir les fichiers

---

## 📚 Ressources

### Documentation Officielle

- [React](https://react.dev/)
- [Firebase](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [PWA](https://web.dev/progressive-web-apps/)

### Fichiers du Projet

- [README.md](./README.md) - Vue d'ensemble
- [QUICKSTART.md](./QUICKSTART.md) - Démarrage rapide
- [SETUP-FIREBASE.md](./SETUP-FIREBASE.md) - Configuration Firebase
- [DEPLOYMENT-CHECKLIST.md](./DEPLOYMENT-CHECKLIST.md) - Checklist déploiement

---

## 🎉 Conclusion

Vous avez maintenant toutes les informations pour :
- ✅ Configurer l'application
- ✅ L'utiliser au quotidien
- ✅ La déployer en production
- ✅ La maintenir et l'améliorer

**Bon anniversaire à tous ! 🎂**

---

**Questions ? Problèmes ?**

1. Consultez la documentation
2. Vérifiez les issues GitHub
3. Créez une nouvelle issue

**Bonne gestion d'anniversaires ! 🎉**
