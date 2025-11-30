# Module Tickets (Ordres de Service)

## Description générale

Le module Tickets est au cœur du système de gestion. Un ticket représente un ordre de service complet, depuis le dépôt du matériel par le client jusqu'à sa restitution après réparation.

## Vue principale

### Barre d'outils

#### Bouton « Nouveau ticket »

- **Emplacement** : Coin supérieur droit

- **Fonction** : Ouvre le formulaire de création d'une nouvelle demande d'intervention

- **Autorisations** : Administrateurs et Réception

#### Recherche rapide

- **Par numéro de ticket** : Recherche exacte

- **Par client** : Nom ou numéro de téléphone

- **Par équipement** : Type, marque ou modèle

- **Par statut** : Filtrer par statut actuel

### Liste des tickets

#### Fiche ticket (Vue améliorée)

Chaque fiche affiche :

**En-tête** :

- **Numéro de ticket** : Identifiant unique au format #XXXX
- **Statut** : Badge de couleur selon le statut
- **Date de création** : JJ/MM/AAAA

**Informations client** :

- Nom complet
- Numéro de téléphone

**Informations équipement** :

- Type d'appareil avec icône

- Marque et modèle
- Emplacement

**Détails de l'intervention** :

- Signalé Problème

**Statut du paiement** :

- Montant total
- Paiements effectués
- Solde restant dû
- Indicateur de statut du paiement

**Actions rapides** :

- Afficher les détails complets
- Supprimer (Administrateur uniquement)

## Créer un nouveau ticket

### Assistant de création (Étape par étape)

#### Étape 1 : Sélectionner le client

**Option A : Client existant**

1. Champ de recherche avec saisie semi-automatique
2. Saisissez le nom ou le numéro de téléphone
3. Sélectionnez une option dans la liste des suggestions
4. Les informations du client sont automatiquement chargées

**Option B : Nouveau client**

1. Cliquez sur « Créer un nouveau client »
2. Mini-formulaire intégré :

- Prénom (\*)
- Nom (\*)
- Numéro de téléphone (\*)

3. Enregistrez et continuez

#### Étape 2 : Appareils

**Option A : Équipement du client existant**

1. Liste des équipements sélectionnés
2. Sélectionnez un ou plusieurs équipements
3. Cliquez sur « Ajouter au ticket »

**Option B : Nouvel équipement**

1. Cliquez sur « Enregistrer un nouvel équipement » Équipement

2. Formulaire rapide :

- Type d'appareil (\*)

- Modèle (\*)

3. Ajouter au ticket

**Gestion de plusieurs appareils** :

- Ajouter plusieurs appareils au même ticket
- ​​Indiquer un problème spécifique pour chaque appareil
- Attribuer un emplacement dans un atelier différent

#### Étape 3 : Détails de l'intervention

1. **Problème signalé** (\*)

- Champ de texte large
- Décrire le problème en détail
- Description du problème signalé par le client
- Maximum 500 caractères

2. **Emplacement**

- Permet de localiser l'équipement

Boutons :

- **Retour** : Modifier les informations
- **Enregistrer** : Créer le ticket

- **Enregistrer et créer une réparation** : Accéder au module des réparations

### Après la création du ticket

Options disponibles :

1. **Voir le ticket créé** : Accéder aux détails

2. **Créer un autre ticket** : Continuer l'enregistrement

## Afficher les détails du ticket

### Mode Détails complets

#### Onglet : Informations générales

**Section Client** :

- Nom complet
- Numéros de téléphone

**Section Équipement** :

Pour chaque appareil :

- Type, marque et modèle
- Problème spécifique signalé
- Emplacement

**Section Statut du ticket** :

- Statut actuel (couleur)
- Date de création

#### Onglet : Réparations

Liste de toutes les réparations associées :

- Statut de chaque réparation
- Technicien responsable
- Diagnostic
- Travaux effectués
- Pièces utilisées
- Coûts individuels
- Dates de début et de fin

#### Onglet : Paiements et avoirs

**Récapitulatif financier** :

- Coût total des réparations
- Avoirs accordés
- Solde restant dû
- Date d'échéance du paiement

## Recherche avancée et filtres

### Filtres combinés

Combiner plusieurs filtres :

- Statut + Date
- Technicien + Priorité

- Client + Statut du paiement
- Date + Statut + Technicien

### Tri

- Du plus récent au plus ancien
- Par priorité
- Par date de livraison (la plus récente au plus ancienne)
- Par montant (du plus élevé au plus bas)
- Par durée d'intervention (en jours)

## Bonnes pratiques

### Pour les réceptionnistes

- ✅ Décrire le problème signalé en détail
- ✅ Expliquer la procédure et les délais estimés
- ✅ Informer le client de tout changement important

### Pour les techniciens

- ✅ Mettre à jour régulièrement le statut des tickets
- ✅ Signaler immédiatement tout besoin de pièces détachées
- ✅ Tester l'équipement avant de le marquer comme « Réparé »

### Pour les administrateurs

- ✅ Suivre les tickets avec des paiements en attente
- ✅ Analyser les temps d'intervention par type d'équipement
- ✅ Répartir la charge de travail du support technique
- ✅ Maintenir le contact avec les clients concernant les tickets en retard

## Conseils

💡 **Communication** : Tenir le client informé de l'avancement de son dossier

💡 **Suivi** : Examiner les tickets en cours de résolution Date de livraison quotidienne

## Dépannage

### Impossible de créer un ticket

- Vérifiez que vous avez sélectionné un client.

- Assurez-vous d'avoir au moins un appareil.

- Remplissez tous les champs obligatoires (\*).

### Le statut du ticket ne change pas.

- Vérifiez les autorisations de l'utilisateur.

- Certains statuts nécessitent des actions préalables.

- Contactez l'administrateur.

### Je ne trouve pas le ticket.

- Effectuez une recherche par numéro exact.

- Vérifiez les filtres appliqués.

- Le ticket est peut-être au statut « Livré ».

- Consultez la section « Tous » sans filtre.
