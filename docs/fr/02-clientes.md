# Module Client

## Description générale

Le module client vous permet de gérer toutes les informations client de l'atelier, y compris les coordonnées et l'historique des interventions.

## Vue principale

### Barre d'outils

#### Bouton « Nouveau client »

- **Emplacement** : Coin supérieur droit

- **Fonction** : Ouvre le formulaire d'inscription d'un nouveau client

- **Autorisations** : Accessible aux administrateurs et à la réception

#### Barre de recherche

- **Emplacement** : Haut, centre

- **Fonctionnalités** : Recherche en temps réel par :

- Nom du client

- Téléphone

- E-mail

- Adresse

#### Filtres

- **Statut** : Actif / Inactif / Tous
- **Trier par** :

- Plus récent

- Nom (A-Z)

- Nom (Z-A)

- Nombre de tickets

### Statistiques

Panneau supérieur avec les indicateurs clés :

- **Nombre total de clients** : Nombre total de clients inscrits

- **Clients actifs** : Clients ayant des tickets ou des réparations en cours

- **Nouveaux clients ce mois-ci** : Clients inscrits ce mois-ci

- **Taux de fidélisation** : Pourcentage de clients réguliers

### Liste des clients

#### Client Fiche

Chaque fiche affiche :

- **Nom complet** du client

- **Coordonnées** :

- Numéro de téléphone principal
- **Boutons d’action** :

- Afficher les détails

- Modifier les informations

- Supprimer (Administrateurs uniquement)

#### Bouton Supprimer

- **Emplacement** : Coin supérieur droit de chaque fiche

- **Icône** : Corbeille (Corbeille 2)
- **Comportement** :

- Affiche une boîte de dialogue de confirmation

- Si le client a des tickets associés, recherche ces derniers et suppression en cascade

- S’il n’y a pas de tickets associés, supprime les données du client

## Créer un nouveau client

### Formulaire d’inscription

#### Champs obligatoires

1. **Prénom** (\*)

- Prénom du client

- Minimum 2 caractères

- Aucun chiffre autorisé

- Maximum 100 caractères

2. **Nom** (\*)

- Nom du client

- Minimum 2 caractères

- Aucun chiffre autorisé Autorisé

- Maximum 100 caractères

3. **Numéro de téléphone** (\*)

- Numéro de téléphone principal
- Validation automatique du format

#### Champs facultatifs

1. **Numéro de téléphone secondaire**

- Numéro de contact alternatif

## Afficher les détails du client

### Fenêtre modale Détails

Affiche les informations complètes du client :

- Informations personnelles complètes
- Coordonnées
- Date d'inscription
- Notes enregistrées

## Modifier le client

### Formulaire de modification

1. Cliquez sur le bouton « Modifier » sur la fiche ou dans les détails.

2. Modifiez les champs nécessaires.

3. Enregistrez les modifications.

### Champs modifiables

- Tous les champs du formulaire de création.

- Le numéro de téléphone principal ne peut pas être laissé vide.

## Supprimer le client

### Procédure de suppression

1. Cliquez sur le bouton Supprimer (en haut à droite).

2. Confirmez dans la boîte de dialogue.

3. Client définitivement supprimé.

### Confirmation de suppression

- **Titre** : « Supprimer le client ?»

- **Description** : Explique les conséquences de l’action.

- **Options** :

- Annuler (clic droit)

- Confirmer la suppression (bouton Supprimer)

## Recherche avancée

### Filtres disponibles

### Tri

Options de tri :

- Alphabétique (A-Z / Z-A)

- Du plus récent au plus ancien

- Du plus ancien au plus récent

- Nombre de tickets (croissant)

## Bonnes pratiques

### Pour les réceptionnistes

- ✅ Vérifier si le client existe déjà avant d’en créer un nouveau.

- ✅ Maintenir les informations de contact à jour.

### Pour les administrateurs

- ✅ Vérifier régulièrement l’absence de doublons.

- ✅ Contrôler la qualité des données enregistrées.

## Conseils

💡 **Recherche rapide** : Utiliser la barre de recherche plutôt que de faire défiler la page pour trouver des clients.

💡 **Mise à jour** : Demander aux clients de mettre à jour leurs coordonnées à chaque visite.

## Dépannage

### Je ne trouve pas un client.

- **Cause** : Filtres appliqués ou client inactif

- **Solution** : Vérifiez les filtres et utilisez « Tout afficher ».
