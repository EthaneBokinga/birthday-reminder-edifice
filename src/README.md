# 🎂 Application PWA - Gestion des Anniversaires d'Église

Une application web progressive (PWA) complète pour gérer les anniversaires de votre communauté religieuse avec notifications push automatiques.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18+-61dafb)
![Firebase](https://img.shields.io/badge/Firebase-10+-orange)
![PWA](https://img.shields.io/badge/PWA-Ready-success)

---

## 🎯 MODE DÉMONSTRATION

**✨ Testez l'application immédiatement sans configuration !**

L'application est configurée en **mode démo** par défaut. Vous pouvez :
- ✅ Naviguer dans toutes les pages
- ✅ Voir des données d'exemple (8 anniversaires)
- ✅ Ajouter, modifier et supprimer des anniversaires
- ✅ Tester toutes les fonctionnalités (recherche, filtres, statistiques, export)
- ✅ Comprendre le fonctionnement avant de configurer Firebase

### Passer du mode démo à la production

Pour utiliser l'application avec vos propres données et Firebase :
1. Ouvrez `/firebase/config.ts`
2. Changez `export const DEMO_MODE = true;` en `export const DEMO_MODE = false;`
3. Configurez vos identifiants Firebase (voir section Configuration Firebase)

---

## ✨ Fonctionnalités Principales

### 📱 Gestion des Anniversaires
- ✅ Ajouter, modifier et supprimer des anniversaires
- ✅ Catégorisation (Jeunes, Pasteurs, Membres, Enfants, Autres)
- ✅ Photos des personnes
- ✅ Informations de contact (téléphone, email)
- ✅ Notes personnalisées

### 🔔 Système de Notifications
- ✅ Notifications push le jour J
- ✅ Rappel 1 jour avant
- ✅ Rappel 1 semaine avant (optionnel)
- ✅ Notifications personnalisées avec photo
- ✅ Configuration de l'heure des notifications

### 📊 Statistiques et Visualisation
- ✅ Vue d'ensemble des prochains anniversaires
- ✅ Graphiques par mois
- ✅ Répartition par catégorie
- ✅ Distribution par âge
- ✅ Statistiques détaillées

### 🔍 Recherche et Filtres
- ✅ Recherche par nom, email ou téléphone
- ✅ Filtres par catégorie
- ✅ Tri intelligent

### 💾 Import/Export
- ✅ Export JSON
- ✅ Export CSV
- ✅ Import de données

### 📱 PWA (Progressive Web App)
- ✅ Installation sur écran d'accueil
- ✅ Fonctionnement offline
- ✅ Synchronisation automatique
- ✅ Design responsive mobile-first
- ✅ Icônes et splash screen personnalisés

---

## 🛠️ Stack Technique

### Frontend
- **React 18+** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Tailwind CSS v4** - Framework CSS
- **React Router** - Navigation
- **Recharts** - Graphiques et statistiques
- **Motion (Framer Motion)** - Animations
- **Lucide React** - Icônes
- **date-fns** - Manipulation de dates

### Backend & Services
- **Firebase Authentication** - Gestion des utilisateurs
- **Cloud Firestore** - Base de données NoSQL temps réel
- **Firebase Storage** - Stockage des photos
- **Firebase Cloud Messaging (FCM)** - Notifications push
- **Firebase Hosting** - Hébergement (optionnel)

### PWA
- **Service Worker** - Cache offline et background sync
- **Web App Manifest** - Métadonnées d'installation
- **Web Push API** - Notifications navigateur

---

## 🚀 Installation et Configuration

### Prérequis
```bash
- Node.js 18+ et npm
- Un compte Firebase (gratuit)
- Un navigateur moderne (Chrome, Firefox, Safari, Edge)
```

### 1. Installation des dépendances
```bash
npm install
```

### 2. Configuration Firebase

**📖 IMPORTANT :** Suivez le guide complet dans [SETUP-FIREBASE.md](./SETUP-FIREBASE.md)

Résumé rapide :
1. Créez un projet Firebase
2. Activez Authentication (Email/Password)
3. Créez une base Firestore
4. Configurez Storage
5. Générez une clé VAPID pour les notifications
6. Copiez vos clés dans `/firebase/config.ts`

### 3. Lancer l'application en développement
```bash
npm run dev
```

### 4. Builder pour la production
```bash
npm run build
```

### 5. Déployer sur Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy
```

---

## 📁 Structure du Projet

```
/
├── components/          # Composants React réutilisables
│   ├── BirthdayCard.tsx    # Carte d'affichage d'anniversaire
│   └── Layout.tsx          # Layout principal avec navigation
│
├── contexts/           # Contextes React
│   └── AuthContext.tsx     # Gestion de l'authentification
│
├── firebase/           # Configuration et services Firebase
│   ├── config.ts           # Configuration Firebase (À CONFIGURER)
│   ├── auth.ts             # Services d'authentification
│   ├── birthdays.ts        # CRUD anniversaires
│   ├── notifications.ts    # Gestion des notifications
│   └── storage.ts          # Upload/téléchargement fichiers
│
├── hooks/              # Custom React hooks
│   └── useBirthdays.ts     # Hook pour charger les anniversaires
│
├── pages/              # Pages de l'application
│   ├── Home.tsx            # Dashboard principal
│   ├── Login.tsx           # Page de connexion
│   ├── Register.tsx        # Page d'inscription
│   ├── BirthdayList.tsx    # Liste complète des anniversaires
│   ├── AddEditBirthday.tsx # Formulaire ajout/modification
│   ├── Statistics.tsx      # Page de statistiques
│   └── Settings.tsx        # Paramètres et notifications
│
├── public/             # Fichiers statiques
│   ├── manifest.json       # Manifest PWA
│   ├── service-worker.js   # Service Worker pour offline
│   └── firebase-messaging-sw.js  # SW pour notifications Firebase
│
├── types/              # Définitions TypeScript
│   └── index.ts            # Types de l'application
│
├── utils/              # Fonctions utilitaires
│   ├── dateUtils.ts        # Utilitaires de dates
│   └── exportImport.ts     # Import/Export de données
│
├── App.tsx             # Point d'entrée principal
├── routes.ts           # Configuration React Router
└── SETUP-FIREBASE.md   # Guide de configuration Firebase
```

---

## 👥 Utilisation

### Premier lancement
1. **Créer un compte** via la page d'inscription
2. **Se connecter** avec vos identifiants
3. **Autoriser les notifications** dans les paramètres

### Ajouter un anniversaire
1. Cliquez sur le bouton **"Ajouter"** (+ dans le menu)
2. Remplissez les informations :
   - Prénom et nom (obligatoire)
   - Date de naissance (obligatoire)
   - Catégorie (obligatoire)
   - Photo (optionnel)
   - Téléphone et email (optionnel)
   - Notes (optionnel)
3. Cliquez sur **"Ajouter"**

### Configurer les notifications
1. Allez dans **"Réglages"**
2. Cliquez sur **"Activer les notifications"**
3. Autorisez les notifications dans votre navigateur
4. Configurez vos préférences :
   - Le jour J
   - 1 jour avant
   - 1 semaine avant
   - Heure de notification (par défaut 9h00)
5. Cliquez sur **"Enregistrer"**

### Installer la PWA sur mobile
**Android (Chrome) :**
1. Ouvrez l'application
2. Menu (⋮) → "Ajouter à l'écran d'accueil"

**iOS (Safari) :**
1. Ouvrez l'application
2. Bouton Partager → "Sur l'écran d'accueil"

### Exporter vos données
1. Allez dans **"Liste"**
2. Cliquez sur **"Exporter"**
3. Choisissez le format (JSON ou CSV)

---

## 🔒 Sécurité et Confidentialité

- ✅ **Authentification sécurisée** avec Firebase Auth
- ✅ **Données privées** : chaque utilisateur ne voit que ses propres anniversaires
- ✅ **Règles de sécurité Firestore** : accès restreint par utilisateur
- ✅ **HTTPS obligatoire** en production
- ✅ **Pas de tracking** ou analytics tiers

⚠️ **Note importante :** Cette application n'est pas conçue pour collecter des données personnelles sensibles (PII) ou des informations confidentielles. Utilisez-la uniquement pour des données non sensibles de votre communauté.

---

## 🐛 Résolution de Problèmes

### L'application ne se charge pas
- Vérifiez que vous avez bien configuré Firebase (`/firebase/config.ts`)
- Ouvrez la console développeur (F12) pour voir les erreurs

### Les notifications ne fonctionnent pas
- Vérifiez que vous avez autorisé les notifications dans votre navigateur
- Vérifiez que la clé VAPID est bien configurée
- Les notifications nécessitent HTTPS (ou localhost)

### Erreur "Permission denied" sur Firestore
- Vérifiez les règles de sécurité dans Firebase Console
- Assurez-vous d'être bien connecté

### La PWA ne s'installe pas
- Vérifiez que vous êtes en HTTPS (ou localhost)
- Vérifiez que les icônes existent dans `/public/`
- Videz le cache du navigateur et rechargez

---

## 🎯 Fonctionnalités Futures (Roadmap)

- [ ] Mode sombre
- [ ] Partage d'anniversaires entre utilisateurs
- [ ] Rappels par SMS
- [ ] Intégration calendrier (Google Calendar, iCal)
- [ ] Modèles de messages personnalisés
- [ ] Historique des souhaits envoyés
- [ ] Groupes et équipes
- [ ] Multilangue (FR, EN, ES)

---

## 📄 Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer.

---

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Soumettre des pull requests

---

## 📞 Support

Pour toute question ou problème :
1. Consultez le [guide de configuration Firebase](./SETUP-FIREBASE.md)
2. Vérifiez les issues existantes
3. Créez une nouvelle issue si nécessaire

---

## 🙏 Remerciements

Développé avec ❤️ pour les communautés religieuses.

Technologies utilisées :
- React & TypeScript
- Firebase
- Tailwind CSS
- Recharts
- Lucide Icons

---

**Bonne gestion d'anniversaires ! 🎂🎉**