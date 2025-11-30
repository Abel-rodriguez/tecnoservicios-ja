# Module Appareils électroménagers

## Description générale

Gère l'enregistrement et le suivi de tous les appareils électroménagers appartenant aux clients de l'atelier.

## Vue principale

### Barre d'outils

#### Recherche

- Recherche en temps réel par :

- Nom de l'appareil

- Emplacement

- Nom du client

- Modèle

#### Filtres disponibles

- **Par statut** : En panne / Aucun défaut / Tous
- **Par date** : Aujourd'hui / Cette semaine / Ce mois-ci / Tous
- **Trier par** :

- Nom (A-Z) / (Z-A)

- Date (du plus récent au plus ancien)

- Client

Pannes en premier

#### Bouton Actualiser

- Met à jour la liste des appareils

- Affiche un message de confirmation

### Statistiques

Panneau avec les indicateurs clés :

- **Nombre total d'appareils** : Appareils enregistrés

- **En panne** : Appareils signalant des problèmes

- **Fonctionnel** : Appareils sans défaut signalé

- **Nouveaux ce mois-ci** : Appareils enregistrés ce mois-ci

### Liste des équipements

#### Fiche appareil

Chaque fiche affiche :

- **Type d'appareil**

- **Marque et Modèle**

- **Informations sur le propriétaire** :

- Nom du client

- Numéro de téléphone
- **Statut actuel** :

- Badge de statut

- Emplacement
- **Boutons d'action** :

- Afficher les détails

- Modifier les informations

- Supprimer (Administrateurs uniquement)

## Afficher les détails de l'appareil

### Fenêtre modale Détails

Affiche :

- Toutes les informations techniques de l'appareil
- Informations sur le propriétaire
- Statut et emplacement actuels
- Date d'enregistrement

## Modifier l'appareil

### Formulaire de modification

1. Cliquez sur « Modifier » sur la fiche ou la page de détails.

2. Modifiez les champs nécessaires.

3. Mettez à jour l'emplacement si nécessaire.

4. Enregistrez les modifications.

### Champs modifiables

- Toutes les informations techniques
- Statut et emplacement
- **Non modifiable** : Propriétaire (client)

## Supprimer l'appareil

### Procédure de suppression

#### Vérification automatique

Le système vérifie :

- Existe-t-il des tickets associés ?

- Existe-t-il des réparations en cours ?

#### Cas 1 : Aucune dépendance

- Suppression complète de l’enregistrement

- Confirmation requise

#### Cas 2 : Avec tickets/réparations

- Suppression des informations enregistrées pour cet appareil uniquement

### Boîte de dialogue de confirmation

Affichage :

- Type et modèle de l’équipement

- Propriétaire

- Avertissement concernant l’historique associé
- Boutons : Annuler / Confirmer

## Gestion des emplacements

## Recherche avancée

### Par type d’équipement

Filtrer par catégories spécifiques

### Par client

- Afficher tous les équipements d’un client spécifique

### Par statut

- **En atelier** : Équipement actuellement en service

- **Livré** : Équipement sorti de l’atelier

## Bonnes pratiques

### À la réception

- ✅ Enregistrer tous les détails de l’équipement à la réception
- ✅ Noter tous les accessoires fournis avec l’équipement
- ✅ Attribuer un emplacement clair dans l’atelier

### Pour les techniciens

- ✅ Documenter les problèmes rencontrés
- ✅ Mettre à jour le statut de l’équipement pendant les interventions Réparation

### Pour les administrateurs

- ✅ Mettre à jour le catalogue des types d'équipement

- ✅ Supprimer les enregistrements obsolètes

## Conseils

💡 **Emplacement** : Utiliser un système d'emplacement cohérent dans l'atelier

💡 **Accessoires** : Lister tous les accessoires fournis avec l'équipement

## Dépannage

### Je ne trouve pas un appareil

- Vérifier les filtres appliqués

- Rechercher par client/propriétaire

- Cocher « Tous », y compris les articles livrés
