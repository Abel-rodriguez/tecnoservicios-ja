# Module de configuration

## Description générale

Permet de personnaliser le système en fonction des besoins de l'atelier et de gérer les utilisateurs et leurs autorisations.

## Sections des paramètres

### Mon profil

Informations personnelles de l'utilisateur actuel :

- **Données personnelles** :

- Prénom
- Nom
- Nom d'utilisateur

- Adresse e-mail
- Rôle attribué

- **Modifier le mot de passe** :

- Mot de passe actuel (obligatoire)

- Nouveau mot de passe

- Confirmer le nouveau mot de passe

- Validation de sécurité

### Préférences utilisateur

Personnalisation de l'expérience :

#### Thème

- **Thème système** :

- Clair
- Sombre

- Par défaut

#### Langue

- **Langue de l'interface** :

- Espagnol (par défaut)

- Anglais
- Portugais

- Français

#### Paramètres visuels

- Enregistrement automatique des préférences
- Application immédiate des modifications
- Synchronisation entre les appareils

### Informations sur l'entreprise (Administrateurs uniquement)

Détails de l'atelier :

- **Nom de l'entreprise**

- **Adresse**

- **Numéro de téléphone**
- **Adresse e-mail professionnelle**

### Paramètres WhatsApp (Administrateurs) Uniquement)

Intégration de la messagerie :

- **API WhatsApp** :

- Jeton d'accès
- Numéro de téléphone professionnel
- ID de l'application

- **Modèles de messages** :

- Message de connexion à l'équipement
- Notification de réparation terminée
- Rappel de livraison
- Demande de paiement

- **Paramètres d'envoi** :

- Activer/Désactiver les notifications automatiques

- Heures d'envoi autorisées

- Types de notifications activés

### Gestion des utilisateurs (Administrateurs uniquement)

Gestion complète des utilisateurs du système :

#### Créer un nouvel utilisateur

1. Cliquez sur « Nouvel utilisateur »

2. Formulaire de création :

- **Prénom** (\*) : Prénom de l'utilisateur

- **Nom** (\*) : Nom de l'utilisateur

- **Nom d'utilisateur** (\*) : Identifiant de connexion

- **Adresse e-mail** (\*) : Adresse e-mail

- **Mot de passe** (\*) : Mot de passe initial

- **Rôle** (\*) : Sélectionner le rôle

- Administrateur

- Technicien

- Réceptionniste

3. Enregistrer l'utilisateur

#### Liste des utilisateurs

Tableau affichant tous les utilisateurs enregistrés :

- Nom complet
- Nom d'utilisateur
- Adresse e-mail
- Rôle attribué
- Statut (Actif/Inactif)
- Date de création
- Actions disponibles

#### Modifier un utilisateur

- Modifier les informations personnelles
- Changer le rôle attribué
- Mettre à jour l'adresse e-mail
- Réinitialiser le mot de passe

#### Supprimer un utilisateur

- Confirmation requise

## Gestion des rôles

### Administrateur

Accès complet :

- Gestion des utilisateurs
- Configuration système globale
- Accès à tous les modules
- Rapports avancés
- Exportation des données
- Modification de la configuration
- Suppression d'enregistrements

### Technicien

Accès technique :

- Gestion des réparations
- Mise à jour du statut
- Historique des interventions
- Consultation des stocks
- Utilisation des pièces détachées
- Consultation des tickets attribués
- Accès limité aux paramètres

### Réception

Accès opérationnel :

- Gestion des clients
- Création de tickets
- Journal des livraisons
- Demande de réparation
- Journal des paiements (base)
- Consultation des informations

## Bonnes pratiques

### Pour les administrateurs

- ✅ Vérifier Utilisateurs réguliers
- ✅ Attribuer des rôles en fonction des fonctions réelles
- ✅ Changer régulièrement les mots de passe
- ✅ Maintenir les informations de l'entreprise à jour
- ✅ Configurer les notifications WhatsApp appropriées
- ✅ Vérifier fréquemment les autorisations des utilisateurs

### Pour tous les utilisateurs

- ✅ Utiliser des mots de passe forts
- ✅ Ne pas partager ses identifiants
- ✅ Se déconnecter une fois terminé
- ✅ Maintenir ses informations personnelles à jour
- ✅ Signaler les problèmes de sécurité

## Conseils

💡 **Rôles** : Attribuer le rôle minimum nécessaire pour chaque fonction

💡 **Autorisations** : Vérifier et mettre à jour les autorisations lors de tout changement de rôle

💡 **Configuration** : Documenter les modifications de configuration importantes

## Dépannage

### Je n'arrive pas à accéder aux paramètres

- **Cause** : Autorisations insuffisantes

- **Solution** : Seul l'administrateur dispose d'un accès complet aux paramètres

### Erreur lors du changement de mot de passe

- **Cause** : Le mot de passe actuel est incorrect ou le nouveau mot de passe ne fonctionne pas Respect des exigences

- **Solution** : Vérifiez votre mot de passe actuel et les exigences de sécurité

### Paramètres WhatsApp non fonctionnels

- **Cause** : Jeton invalide ou configuration incorrecte

- **Solution** : Vérifiez vos identifiants API et vos paramètres
