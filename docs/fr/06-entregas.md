# Module de livraison

## Description générale

Le module de livraison gère le retour du matériel réparé aux clients, y compris le suivi des paiements et des avoirs.

## Vue principale

### Barre d'outils

#### Bouton Nouvelle livraison

- **Emplacement** : Coin supérieur droit

- **Fonction** : Ouvre le formulaire d'enregistrement d'une nouvelle livraison

- **Autorisations** : Accessible aux administrateurs et à la réception

#### Recherche

- Recherche en temps réel par :

- Nom du client

- Numéro de ticket

- Appareil

#### Filtres

- **Trier par** :

- Du plus récent au plus ancien (par défaut)

- Du plus ancien au plus récent

- Par client (A-Z)

- Par numéro de ticket
- ​​**Statut de paiement** :

- Toutes les livraisons

- Paiement partiel

- Paiement intégral

### Statistiques du tableau de bord

Trois cartes présentant les indicateurs clés :

- **Nombre total de livraisons** : Nombre total de livraisons enregistrées

- **Total encaissé** : Somme des montants payés

- **Livraisons du jour** : Appareils livrés aujourd'hui

### Liste des livraisons

#### Fiche de livraison

Chaque fiche affiche :

- Le **numéro de ticket** associé à la livraison Livraison

- **Client** : Nom et numéro de téléphone

- **Appareil** : Type livré

- **Date de livraison** : Date de livraison

- **Montant payé** : Paiement total ou partiel

- **Statut du paiement** : Indication du paiement (total ou partiel)

- **Livreur** : Personne ayant effectué la livraison

- **Boutons d’action** :

- Afficher les détails

- Gérer les paiements (en cas de solde impayé)

- Supprimer (Administrateurs uniquement)

## Créer une nouvelle livraison

### Formulaire d’inscription

#### Étape 1 : Sélectionner le ticket

1. Rechercher les tickets actifs

2. Afficher les tickets avec réparations terminées

3. Consulter les informations client

4. Liste des appareils du ticket

#### Étape 2 : Sélectionner l’appareil

1. Liste des appareils associés au ticket

2. Afficher s’ils ont déjà été livrés (enregistrés)

3. Sélectionner l’appareil à livrer

#### Étape 3 : Détails de la livraison

1. **Montant payé** (\*)

- Champ numérique

- Montant Reçu à la livraison

- Paiement total ou partiel

#### Étape 4 : Confirmation

- Bouton « Enregistrer la livraison »

## Afficher les détails de la livraison

### Mode Détails complets

#### Informations générales

- **Ticket associé** : Numéro et date

- **Client** : Nom complet et coordonnées

- **Appareil** : Type, marque, modèle

- **Date de livraison** : Date de livraison

- **Livré par** : Utilisateur ayant effectué la livraison

#### Statut du paiement

- **Coût total** : Somme de toutes les réparations

- **Montant payé** : Total des mensualités + acompte

- **Solde restant dû** : Reste à payer

- **Statut** : Payé intégralement ou avec solde restant dû

#### Historique des paiements

Liste de tous les paiements effectués :

- Date et heure du paiement
- Montant du paiement

- Utilisateur ayant effectué l’enregistrement
- Remarques sur le paiement

#### Actions disponibles

- **Gérer les mensualités** : Ajouter de nouveaux paiements partiels

## Gestion des mensualités

### Options de paiement

S'ouvre depuis les détails de livraison et affiche :

#### Récapitulatif du solde

Trois colonnes :

- **Coût total** : Somme des réparations

- **Montant payé** : Total des mensualités

- **Solde restant dû** : Montant dû

Indicateur :

- ✅ Payé intégralement (vert)

- ⚠️ Paiement en cours (jaune)

### Enregistrer une nouvelle mensualité

Formulaire disponible en cas de solde restant dû :

1. **Montant de la mensualité** (\*)

- Champ numérique

- Minimum : 0,01 €

- Maximum : Solde restant dû

- Affiche le montant maximum autorisé

2. **Notes relatives à la mensualité** (facultatif)

- Observations
- Mode de paiement

- Références

3. **Boutons** :

- Annuler

- Enregistrer le paiement

### Paiement Historique

Liste chronologique affichant :

- Montant de chaque paiement (icône dollar)
- Date et heure exactes d'enregistrement

- Utilisateur ayant enregistré le paiement
- Notes (le cas échéant)

### Comportement automatique

- Lors de l'enregistrement d'un paiement, le solde est mis à jour.

- Une fois le paiement effectué, le badge affiche « Payé intégralement ».

- Le formulaire est masqué une fois le paiement terminé.

- Les paiements ne peuvent être ni supprimés ni modifiés (intégrité financière).

## Recherche et filtres

### Recherche textuelle

Rechercher des livraisons par :

- Nom du client

- Numéro de ticket

- Type d'appareil

### Filtrer par statut de paiement

- **Toutes** : Afficher toutes les livraisons

- **Avec paiements partiels** : Uniquement les livraisons avec solde impayé

- **Entièrement payées** : Uniquement les livraisons entièrement payées

### Tri

- **Du plus récent au plus ancien** (par défaut)

- **Du plus ancien au plus récent**

- **Par client** (ordre alphabétique)

- **Par numéro de ticket** (Décroissant)

## Supprimer une livraison

### Points importants

**Processus de suppression** :

1. Seuls les administrateurs peuvent supprimer une livraison.

2. Confirmation requise via une boîte de dialogue.

3. L’appareil retrouve son état initial.

### Boîte de dialogue de confirmation

- Affiche les informations de livraison.
- Explique les conséquences.
- Options : Annuler / Confirmer.

## Statistiques

### Nombre total de livraisons

- Nombre de livraisons enregistrées, calculé selon les filtres appliqués.

- Mise à jour dynamique en fonction des recherches et des filtres.

### Total encaissé

- Somme de tous les montants payés.

- Inclut les acomptes et les versements.

- Calculé au fil du temps.

### Livraisons du jour

- Nombre de livraisons effectuées aujourd’hui.

- Utile pour le suivi quotidien.

## Bonnes pratiques

### Pour les réceptionnistes

- ✅ Vérifier l’identité du destinataire avant la livraison.
- ✅ Expliquer la garantie de service.
- ✅ Enregistrer l’acompte lors de la création de la livraison.

### Pour les administrateurs

- ✅ Consulter régulièrement les statistiques. Livraisons avec solde impayé
- ✅ Suivre les paiements en retard
- ✅ Vérifier que tous les paiements partiels sont enregistrés
- ✅ Analyser le délai entre la réparation et la livraison

## Conseils

💡 **Paiements** : Toujours enregistrer le paiement initial ou partiel lors de la création de la livraison

💡 **Paiements** : Utiliser un plan de paiement pour les paiements partiels ; C'est plus fiable que l'argent liquide

💡 **Suivi** : Consultez quotidiennement les livraisons avec solde impayé.

💡 **Remarques** : Notez toute observation concernant l'équipement ou la livraison.

## Dépannage

### Impossible de créer une livraison

- **Cause** : Aucune réparation n'est enregistrée pour ce ticket.

- **Solution** : Effectuez d'abord les réparations associées au ticket.

### L'appareil n'apparaît pas

- **Cause** : Une livraison est déjà enregistrée.

- **Solution** : Trouvez la livraison existante dans la liste.

### Erreur lors de l'enregistrement du paiement

- **Cause** : Le montant dépasse le solde impayé.

- **Solution** : Vérifiez le montant maximum autorisé indiqué sur le formulaire.
