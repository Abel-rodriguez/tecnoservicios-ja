# Guide d'Installation - Tecnoservicios J.A.

Ce guide vous aidera à installer et configurer le système de gestion de réparations Tecnoservicios J.A. à partir de zéro.

## Table des Matières
- [Prérequis](#prérequis)
- [1. Configuration de Supabase](#1-configuration-de-supabase)
- [2. Installation de la Base de Données](#2-installation-de-la-base-de-données)
- [3. Déploiement sur Netlify](#3-déploiement-sur-netlify)
- [4. Configuration du Domaine Personnalisé](#4-configuration-du-domaine-personnalisé)
- [5. Premiers Pas](#5-premiers-pas)

---

## Prérequis

Avant de commencer, assurez-vous d'avoir :

- Un compte GitHub (gratuit)
- Un compte Supabase (gratuit)
- Un compte Netlify (gratuit)
- (Optionnel) Un domaine personnalisé si vous souhaitez utiliser votre propre URL

---

## 1. Configuration de Supabase

### 1.1 Créer un Projet Supabase

1. Allez sur [supabase.com](https://supabase.com) et connectez-vous
2. Cliquez sur **"New Project"**
3. Remplissez les détails :
   - **Name** : `tecnoservicios-ja` (ou le nom que vous préférez)
   - **Database Password** : Sauvegardez ce mot de passe en lieu sûr
   - **Region** : Sélectionnez la région la plus proche de vos utilisateurs
   - **Pricing Plan** : Le plan gratuit suffit pour commencer
4. Cliquez sur **"Create new project"** et attendez 2-3 minutes

### 1.2 Obtenir les Identifiants

Une fois le projet créé :

1. Allez dans **Settings** → **API** dans le menu latéral
2. Copiez et sauvegardez ces valeurs :
   - **Project URL** : `https://votreprojet.supabase.co`
   - **anon public key** : Une longue clé commençant par `eyJ...`
   - **service_role key** : Une autre longue clé (gardez-la secrète !)

---

## 2. Installation de la Base de Données

### 2.1 Exécuter le Script d'Exportation

Le projet inclut un script SQL complet dans `supabase/export/database_export.sql` qui crée toute la structure nécessaire.

1. Dans votre projet Supabase, allez dans **SQL Editor**
2. Cliquez sur **"New Query"**
3. Copiez le contenu complet du fichier `database_export.sql` du projet
4. Collez-le dans l'éditeur SQL de Supabase
5. Cliquez sur **"Run"** (peut prendre 1-2 minutes)
6. Vérifiez qu'il n'y a pas d'erreurs dans la console

### 2.2 Vérifier l'Installation

1. Allez dans **Table Editor** dans Supabase
2. Vous devriez voir toutes ces tables :
   - `profiles` - Profils utilisateurs
   - `cliente` - Clients
   - `electrodomesticos` - Équipements
   - `ticket` - Tickets de service
   - `reparacion` - Réparations
   - `reparacion_detalle` - Détails des réparations
   - `entregas` - Livraisons complétées
   - `productos_inventario` - Inventaire
   - Et plus...

### 2.3 Créer l'Utilisateur Administrateur Initial

Le script inclut déjà un utilisateur admin par défaut :
- **Email** : `admin@tecnoservicios.com`
- **Utilisateur** : `admin_ja`

Pour accéder, vous devez configurer l'authentification :

1. Allez dans **Authentication** → **Email Templates** dans Supabase
2. Personnalisez les modèles d'email (optionnel)
3. Allez dans **Authentication** → **Users**
4. Cliquez sur **"Invite User"**
5. Entrez l'email de l'administrateur
6. L'utilisateur recevra un email pour définir son mot de passe

### 2.4 Configurer Row Level Security (RLS)

Le script configure automatiquement les politiques RLS. Pour vérifier :

1. Allez dans **Authentication** → **Policies**
2. Vérifiez que chaque table a des politiques actives
3. Les politiques sont conçues pour trois rôles :
   - **admin** : Accès complet
   - **tecnico** : Accès aux fonctions techniques
   - **recepcion** : Accès à la gestion basique

---

## 3. Déploiement sur Netlify

### 3.1 Connecter le Dépôt

1. Allez sur [netlify.com](https://netlify.com) et connectez-vous
2. Cliquez sur **"Add new site"** → **"Import an existing project"**
3. Sélectionnez **GitHub** et autorisez Netlify
4. Recherchez votre dépôt `tecnoservicios-ja`
5. Cliquez sur le dépôt pour le sélectionner

### 3.2 Configurer les Variables d'Environnement

Dans la configuration du site :

1. Allez dans **Site settings** → **Environment variables**
2. Cliquez sur **"Add a variable"** et ajoutez :

```
VITE_SUPABASE_URL=https://votreprojet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_anon_key_ici
```

⚠️ **Important** : Remplacez les valeurs par celles que vous avez copiées de Supabase à l'étape 1.2

### 3.3 Configurer le Build

Dans la configuration de build :

- **Base directory** : (laisser vide)
- **Build command** : `npm run build`
- **Publish directory** : `dist`
- **Functions directory** : (laisser vide)

### 3.4 Déployer

1. Cliquez sur **"Deploy site"**
2. Netlify commencera à construire votre site (prend 2-5 minutes)
3. Une fois terminé, vous verrez un lien comme : `https://random-name-123456.netlify.app`

### 3.5 Vérifier le Déploiement

1. Cliquez sur le lien de votre site
2. Vous devriez voir la page de connexion
3. Essayez de vous connecter avec l'utilisateur admin que vous avez créé
4. En cas de problèmes, vérifiez les logs dans **Deploys** → **Deploy log**

---

## 4. Configuration du Domaine Personnalisé

### 4.1 Configurer le Domaine dans Netlify

Si vous avez votre propre domaine (exemple : `monentreprise.com`) :

1. Dans votre site Netlify, allez dans **Domain settings**
2. Cliquez sur **"Add custom domain"**
3. Entrez votre domaine : `monentreprise.com`
4. Netlify vous montrera les enregistrements DNS nécessaires

### 4.2 Configurer les Enregistrements DNS

Dans le panneau de votre fournisseur de domaines (GoDaddy, Namecheap, etc.) :

1. Trouvez la section **DNS** ou **DNS Management**
2. Ajoutez un enregistrement **A** avec ces valeurs :
   - **Type** : A
   - **Name** : @ (ou laisser vide)
   - **Value** : L'IP que Netlify vous a donnée
   - **TTL** : 3600 (ou automatique)

3. Pour le sous-domaine www, ajoutez un enregistrement **CNAME** :
   - **Type** : CNAME
   - **Name** : www
   - **Value** : `votre-site.netlify.app`
   - **TTL** : 3600

### 4.3 Attendre la Propagation

1. Les changements DNS peuvent prendre de 24 à 48 heures
2. Vous pouvez vérifier sur [whatsmydns.net](https://www.whatsmydns.net/)
3. Netlify configurera automatiquement le certificat SSL (HTTPS)

### 4.4 Configurer HTTPS

1. Allez dans **Domain settings** → **HTTPS**
2. Netlify activera automatiquement **Let's Encrypt certificate**
3. Attendez quelques minutes et votre site aura HTTPS

---

## 5. Premiers Pas

### 5.1 Première Connexion

1. Allez sur votre domaine (exemple : `https://monentreprise.com`)
2. Entrez les identifiants admin :
   - **Utilisateur** : `admin_ja`
   - **Mot de passe** : Celui que vous avez configuré lors de la création de l'utilisateur
3. Vous devriez voir le Dashboard principal

### 5.2 Configurer l'Entreprise

1. Allez dans **Configuration** → **Entreprise**
2. Remplissez les données :
   - Nom de l'entreprise
   - Numéro fiscal
   - Adresse
   - Téléphone
   - Email de contact
3. Sauvegardez les modifications

### 5.3 Créer des Utilisateurs Supplémentaires

1. Allez dans **Configuration** → **Utilisateurs**
2. Cliquez sur **"Nouvel Utilisateur"**
3. Remplissez les données :
   - Prénom et Nom
   - Email
   - Utilisateur
   - Rôle (admin/tecnico/recepcion)
4. L'utilisateur recevra un email pour définir son mot de passe

### 5.4 Configurer l'Inventaire (Optionnel)

Si vous utiliserez le module d'inventaire :

1. Allez dans **Inventaire** → **Catégories**
2. Créez des catégories pour vos produits (ex : "Pièces", "Outils")
3. Allez dans **Inventaire** → **Nouveau Produit**
4. Ajoutez vos produits initiaux

### 5.5 Configurer les États de Réparation

Le système inclut déjà des états prédéfinis :
- En attente
- En diagnostic
- En attente de pièce
- En cours
- Réparé
- Prêt pour livraison
- Irréparable

Vous pouvez les personnaliser dans la base de données si nécessaire.

---

## Dépannage Commun

### Erreur de connexion à Supabase

**Symptôme** : "Failed to fetch" ou erreurs réseau

**Solution** :
1. Vérifiez que les variables d'environnement sont correctes
2. Assurez-vous que le projet Supabase est actif
3. Vérifiez que l'URL inclut `https://` au début

### Erreur d'authentification

**Symptôme** : Impossible de se connecter

**Solution** :
1. Vérifiez que l'utilisateur existe dans Supabase → Authentication → Users
2. Assurez-vous que l'email est vérifié
3. Vérifiez les politiques RLS dans les tables `profiles` et `usuarios`

### Erreurs de permissions

**Symptôme** : "Permission denied" ou "RLS policy violation"

**Solution** :
1. Vérifiez que l'utilisateur a le bon rôle dans la table `profiles`
2. Vérifiez les politiques RLS dans la table spécifique
3. Assurez-vous que `auth.uid()` correspond à l'utilisateur connecté

### Le site ne charge pas après le déploiement

**Symptôme** : Page blanche ou erreur 404

**Solution** :
1. Vérifiez les logs de build dans Netlify
2. Vérifiez que la commande de build est correcte (`npm run build`)
3. Assurez-vous que le répertoire de publication est `dist`
4. Vérifiez que toutes les dépendances sont installées

---

## Mises à Jour Futures

Pour mettre à jour le système quand de nouvelles versions sont disponibles :

1. **Pull du dépôt** : Obtenez les derniers changements du code
2. **Push vers GitHub** : Téléchargez les changements vers votre dépôt
3. **Netlify Auto-Deploy** : Netlify détectera et déploiera automatiquement
4. **Migrations BD** : S'il y a des changements dans la base de données, exécutez les scripts SQL dans Supabase

---

## Ressources Supplémentaires

- [Documentation Supabase](https://supabase.com/docs)
- [Documentation Netlify](https://docs.netlify.com)
- [Guide PostgreSQL](https://www.postgresql.org/docs/)
- [Communauté Supabase sur Discord](https://discord.supabase.com)

---

## Support

Si vous avez des problèmes lors de l'installation :

1. Consultez ce guide attentivement
2. Consultez la documentation des autres sections
3. Contactez l'équipe de développement

Bienvenue sur Tecnoservicios J.A. ! 🎉
