# Module de réparation

## Description générale

Le module de réparation gère les interventions techniques effectuées sur chaque appareil. Chaque réparation est associée à un ticket et comprend le diagnostic, les interventions réalisées, les pièces utilisées et les coûts.

## Vue principale

### Barre d'outils

#### Bouton Nouvelle réparation

- **Emplacement** : Coin supérieur droit
- **Fonction** : Lance la création d'une nouvelle réparation
- **Autorisations** : Administrateurs et techniciens

#### Recherche

- Par numéro de ticket associé
- Par client
- Par type d'appareil
- Par statut de la réparation

### Liste des réparations

#### Fiche de réparation

Chaque fiche affiche :

**En-tête** :

- **Statut de la réparation** avec badge de couleur
- **Date de début**

**Informations sur l'équipement** :

- Type d'appareil avec icône
- Marque et modèle
- Emplacement dans l'atelier

**Informations client** :

- Nom du propriétaire
- Numéro de téléphone

**Détails techniques** :

- Diagnostic (résumé)
- Technicien affecté avec avatar
- Progression visuelle (barre de progression)

**Coûts** :

- Main-d'œuvre
- Pièces
- Total

**Actions** :

- Afficher la liste complète Détails
- Modifier la réparation
- Ajouter des pièces
- Marquer comme terminé
- Supprimer

## Créer une nouvelle réparation

### Étape 1 : Sélectionner le ticket

**À partir d’un ticket existant**

1. Cliquez sur « Nouvelle réparation »
2. Recherchez et sélectionnez le ticket
3. Consultez les informations sur l’équipement
4. Accédez au formulaire

### Étape 2 : Diagnostic

1. **Diagnostic technique** (\*)

- Champ de texte

- Décrire le problème identifié

- Cause première de la panne

- État des principaux composants

- Maximum 1 000 caractères

2. **Pièces nécessaires**

- Recherche dans l’inventaire

- Liste des pièces requises

- Vérifier la disponibilité

- Coût estimé

### Étape 3 : Devis

1. **Coût de la main-d’œuvre** (\*)

- Champ numérique

- Basé sur des tarifs standard ou personnalisés

- Possibilité d’inclure une estimation du nombre d’heures

2. **Coût des pièces détachées**

- Calculé automatiquement à partir de l’inventaire

- Modifiable en cas de prix spéciaux

- Coût total Pièces

### Étape 4 : Confirmation

- Récapitulatif de la réparation
- Vérification des coûts
- Lancement de la réparation

## Afficher les détails de la réparation

### Mode Détails complets

#### Onglet : Informations générales

**Section du ticket associé** :

- Numéro de ticket
- ​​Client
- Date d’entrée de l’équipement

**Section Équipement** :

- Type, marque et modèle
- Emplacement

### Mises à jour automatiques du statut

Le système modifie automatiquement le statut lors de certains événements :

- À l’entrée dans le module : → « En cours de diagnostic »

- À l’ajout du diagnostic et des coûts : → « Devis »

- Une fois toutes les interventions marquées comme terminées : → « Réparé »

## Modifier la réparation

## Supprimer la réparation

1. Confirmation requise
2. Suppression définitive L'appareil retrouve son état initial.
3. Saisie d'audit

## Gestion des pièces détachées

### Ajouter une pièce détachée depuis l'inventaire

1. Dans les détails de la réparation : « Ajouter une pièce détachée »
2. Champ de recherche :

- Par code
- Par nom
- Par catégorie

3. Sélectionner la pièce détachée
4. Indiquer la quantité
5. Vérifier la disponibilité en stock
6. Confirmer l'ajout

### Pièce détachée indisponible

Si la pièce détachée n'est pas en stock :

1. Option « Ajouter une pièce détachée externe »
2. Formulaire rapide :

- Nom de la pièce détachée
- Fournisseur
- Coût
- Quantité

3. N'affecte pas l'inventaire interne
4. Enregistré comme « Externe »

## Tests et vérifications

### Avant de marquer comme terminé

Liste de contrôle :

- ☑️ Toutes les interventions enregistrées
- ☑️ Pièces détachées documentées
- ☑️ Équipement testé et fonctionnel
- ☑️ Nettoyage effectué

### Processus de test

1. Effectuer un test fonctionnel Tests
2. Vérifier que le problème initial est résolu
3. Tester toutes les fonctions de l'équipement
4. Documenter les résultats
5. Ajouter des photos des tests
6. Marquer comme « Réparé »

## Bonnes pratiques

### Pour les techniciens

- ✅ Documenter le diagnostic en détail
- ✅ Consigner les activités en temps réel
- ✅ Contrôler la qualité avant la finalisation
- ✅ Tester toutes les fonctions de l'équipement
- ✅ Nettoyer l'équipement avant la livraison

### Pour les administrateurs

- ✅ Équilibrer la charge de travail
- ✅ Vérifier les coûts par rapport au budget
- ✅ Analyser les pièces détachées les plus fréquemment utilisées
- ✅ Suivre les demandes de garantie
- ✅ Évaluer la satisfaction client

### Pour la réception

- ✅ Communiquer régulièrement l'état d'avancement au client
- ✅ Prévenir lorsqu'une approbation de coût est nécessaire
- ✅ Prévenir lorsque l'équipement est prêt à être livré
- ✅ Expliquer la garantie lors de la livraison

## Conseils

💡 **Diagnostic** : Consacrez du temps à un diagnostic approfondi pour éviter les mauvaises surprises.

💡 **Communication** : Tenez le client informé de l’avancement des travaux.

💡 **Pièces détachées** : Vérifiez la disponibilité des pièces avant de vous engager sur une date.

💡 **Tests** : Effectuez des tests complets avant de déclarer le produit comme terminé.

💡 **Garantie** : Expliquez clairement ce que couvre la garantie.

## Dépannage

### Impossible d'ajouter une pièce

- Vérifiez la disponibilité de la pièce en stock.

- Confirmez la disponibilité du stock.
- S'il s'agit d'une pièce externe, utilisez l'option correspondante.

### Erreur : marquage comme terminé

- Consultez la liste de contrôle.

- Assurez-vous d'avoir enregistré les diagnostics et les tâches.

- Vérifiez qu'il y a au moins une pièce ou une activité.
