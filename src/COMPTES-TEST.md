# 🔐 Comptes de Test - Anniversaires Église

## Mode Démonstration Actif

L'application fonctionne actuellement en **mode démonstration** avec des données mockées. Vous pouvez tester toutes les fonctionnalités sans configuration Firebase.

## Compte de Test Principal

### Utilisateur Démo
- **Email** : `demo@exemple.com`
- **Mot de passe** : `demo123`

Ce compte vous donne accès à l'application complète avec des données de démonstration pré-remplies :
- 8 anniversaires exemples
- Toutes les fonctionnalités activées
- Aucune configuration requise

## Données de Démonstration Incluses

Le compte de test contient :
- ✨ **Anniversaires aujourd'hui** : Marie Dupont
- 📅 **Cette semaine** : Jean Martin, Pasteur Pierre, Sophie Lefebvre, Thomas Bernard
- 🗓️ **Ce mois-ci** : Madame Claire, Lucas Petit, Emma Moreau

## Fonctionnalités Testables

Avec le compte de test, vous pouvez :
- ✅ Ajouter de nouveaux anniversaires
- ✅ Modifier les anniversaires existants
- ✅ Supprimer des anniversaires
- ✅ Rechercher et filtrer par catégorie
- ✅ Consulter les statistiques
- ✅ Explorer toutes les pages de l'application
- ✅ Tester l'interface responsive (mobile/desktop)

## Autres Comptes de Test (Mode Production Firebase)

Si vous configurez Firebase en mode production, voici des comptes de test recommandés :

### Administrateur Principal
- **Email** : `admin@eglise-demo.com`
- **Mot de passe** : `Admin2024!`
- **Rôle** : Administrateur avec tous les droits

### Responsable Jeunes
- **Email** : `jeunes@eglise-demo.com`
- **Mot de passe** : `Jeunes2024!`
- **Rôle** : Gestion des anniversaires des jeunes

### Membre Standard
- **Email** : `membre@eglise-demo.com`
- **Mot de passe** : `Membre2024!`
- **Rôle** : Accès en lecture seule

## Comment se Connecter ?

1. Ouvrez l'application
2. Sur la page de connexion, utilisez les identifiants ci-dessus
3. En mode démo, n'importe quel email/mot de passe fonctionnera automatiquement
4. Les informations du compte de test sont affichées directement sur la page de connexion

## Passer en Mode Production

Pour désactiver le mode démonstration et utiliser Firebase :

1. Configurez vos clés Firebase dans `/firebase/config.ts`
2. Définissez `DEMO_MODE = false` dans `/firebase/config.ts`
3. Créez vos propres comptes utilisateurs via Firebase Authentication
4. Les données mockées seront automatiquement remplacées par vos données réelles

## Notes de Sécurité

⚠️ **Important** : 
- Les comptes de test sont uniquement pour la démonstration
- Ne les utilisez jamais en production
- Changez tous les mots de passe par défaut avant le déploiement
- En mode démo, aucune donnée n'est persistée (données en mémoire uniquement)

---

**Besoin d'aide ?** Consultez le fichier `GUIDE-COMPLET.md` pour plus d'informations sur la configuration et l'utilisation de l'application.
