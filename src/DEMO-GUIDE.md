# 🚀 Guide de Démarrage Rapide - Mode Démo

## Bienvenue dans votre application de gestion d'anniversaires !

L'application est actuellement en **MODE DÉMO** - vous pouvez tout tester sans configuration !

---

## 🎯 Ce que vous pouvez faire maintenant

### 1. Explorer l'interface 👀

L'application contient **5 pages principales** accessibles via le menu :

#### 🏠 **Accueil**
- Vue d'ensemble des anniversaires à venir
- Statistiques rapides (aujourd'hui, cette semaine, ce mois)
- Anniversaires organisés par proximité temporelle

#### 📋 **Liste**
- Tous vos anniversaires en un coup d'œil
- Barre de recherche pour trouver rapidement
- Filtres par catégorie (Jeunes, Pasteurs, Membres...)
- Bouton d'export (JSON ou CSV)

#### ➕ **Ajouter**
- Formulaire pour créer un nouvel anniversaire
- Upload de photo (optionnel)
- Configuration des rappels (1 jour / 1 semaine avant)

#### 📊 **Stats**
- Graphiques de répartition par mois
- Distribution par catégorie (camembert)
- Statistiques d'âge
- Vue d'ensemble complète

#### ⚙️ **Réglages**
- Configuration des notifications (en mode production)
- Gestion du compte
- Paramètres de l'application

---

## 📱 Navigation

### Sur Mobile
- Menu de navigation en bas de l'écran
- Icônes claires pour chaque section
- Interface tactile optimisée

### Sur Desktop
- Menu latéral à gauche
- Plus d'espace pour afficher les informations
- Affichage en grille (2 colonnes)

---

## ✨ Données de Démonstration

L'application contient **8 anniversaires d'exemple** :

1. **Marie Dupont** - Aujourd'hui 🎉
2. **Jean Martin** - Demain
3. **Pasteur Pierre** - Dans 3 jours
4. **Sophie Lefebvre** - Dans 5 jours
5. **Thomas Bernard** - Dans 7 jours
6. **Madame Claire** - Dans 10 jours
7. **Lucas Petit** - Dans 15 jours
8. **Emma Moreau** - Dans 20 jours

Toutes les catégories sont représentées : Jeunes, Pasteurs, Membres

---

## 🎨 Fonctionnalités à tester

### ✅ Ajouter un anniversaire
1. Cliquez sur "Ajouter" dans le menu
2. Remplissez le nom et la date de naissance
3. Choisissez une catégorie
4. Ajoutez des notes si vous voulez
5. Cliquez sur "Ajouter"
6. **Résultat** : Votre anniversaire apparaît dans la liste !

### ✅ Modifier un anniversaire
1. Trouvez un anniversaire dans la liste
2. Cliquez sur l'icône crayon (✏️)
3. Modifiez les informations
4. Cliquez sur "Enregistrer"

### ✅ Supprimer un anniversaire
1. Trouvez un anniversaire
2. Cliquez sur l'icône corbeille (🗑️)
3. Confirmez la suppression

### ✅ Rechercher
1. Allez dans "Liste"
2. Utilisez la barre de recherche en haut
3. Tapez un nom ou des notes
4. Les résultats se filtrent automatiquement

### ✅ Filtrer par catégorie
1. Dans "Liste"
2. Cliquez sur un des boutons de catégorie
3. Seuls les anniversaires de cette catégorie s'affichent

### ✅ Exporter les données
1. Allez dans "Liste"
2. Cliquez sur "Exporter"
3. Choisissez JSON ou CSV
4. Le fichier se télécharge automatiquement

### ✅ Voir les statistiques
1. Cliquez sur "Stats"
2. Explorez les graphiques :
   - Répartition par mois (histogramme)
   - Distribution par catégorie (camembert)
   - Statistiques générales

---

## 🔄 Passer en Mode Production

Quand vous êtes prêt à utiliser l'application avec vos propres données :

### Étape 1 : Configurer Firebase
1. Créez un compte Firebase (gratuit)
2. Créez un nouveau projet
3. Activez Authentication, Firestore et Storage
4. Suivez le guide complet : [SETUP-FIREBASE.md](./SETUP-FIREBASE.md)

### Étape 2 : Désactiver le mode démo
1. Ouvrez le fichier `/firebase/config.ts`
2. Trouvez la ligne : `export const DEMO_MODE = true;`
3. Changez-la en : `export const DEMO_MODE = false;`
4. Ajoutez vos identifiants Firebase

### Étape 3 : Relancer l'application
```bash
npm run dev
```

L'application utilisera maintenant Firebase pour :
- ✅ Authentification des utilisateurs
- ✅ Stockage des anniversaires dans Firestore
- ✅ Upload de photos dans Storage
- ✅ Notifications push (optionnel)

---

## 💡 Astuces

### Cartes colorées
Chaque catégorie a sa couleur :
- 🔵 **Jeunes** = Bleu
- 🟣 **Pasteurs** = Violet
- 🟢 **Membres** = Vert
- 🟡 **Enfants** = Jaune
- ⚫ **Autres** = Gris

### Anniversaires d'aujourd'hui
Les anniversaires du jour ont un **anneau doré** autour de la carte 🎉

### Avatars automatiques
Si vous n'ajoutez pas de photo, l'application génère automatiquement un avatar avec les initiales

### Calcul de l'âge
L'âge est calculé automatiquement à partir de la date de naissance

---

## ❓ Questions Fréquentes

### Puis-je utiliser cette application pour de vrai ?
**Oui !** Configurez Firebase et désactivez le mode démo.

### Mes données de démo sont-elles sauvegardées ?
**En partie.** Les modifications sont conservées en mémoire pendant votre session. Si vous rechargez la page, les données d'origine reviennent.

### L'application fonctionne-t-elle hors ligne ?
**En mode production avec PWA configurée, oui !** En mode démo, une connexion internet est nécessaire.

### Puis-je installer l'application sur mon téléphone ?
**Oui !** Une fois déployée en production avec HTTPS, l'application peut être installée comme une app native.

---

## 📞 Besoin d'aide ?

- 📖 Lisez le [README.md](./README.md) complet
- 🔧 Consultez [SETUP-FIREBASE.md](./SETUP-FIREBASE.md) pour la configuration
- 📝 Vérifiez la [documentation complète](./GUIDE-COMPLET.md)

---

**Amusez-vous bien ! 🎂🎉**
