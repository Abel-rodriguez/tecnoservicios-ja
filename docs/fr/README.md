# Guide de l'utilisateur - Tecnoservicios J.A.

Bienvenue dans le guide de l'utilisateur du système de gestion des réparations Tecnoservicios J.A.

## Sommaire

1. Introduction

2. Modules du système

3. Guides par module

4. Fonctionnalités principales

## Introduction

Ce système est conçu pour gérer de manière exhaustive toutes les opérations d'un atelier de réparation d'électroménager, de l'enregistrement du client à la livraison finale de l'équipement réparé.

### Rôles des utilisateurs

Le système comprend trois rôles principaux avec différents niveaux d'accès :

- **Administrateur** : Accès complet à toutes les fonctionnalités, gestion des utilisateurs, configuration du système et rapports avancés.

- **Technicien** : Accès aux réparations, aux mises à jour de statut et aux demandes d'informations.

- **Réceptionniste** : Gestion des clients, création de tickets, enregistrement des livraisons et demandes d'informations de base.

## Modules du système

1. **Tableau de bord** : Panneau principal avec récapitulatif de l'état de l'atelier.

2. **Clients** : Gestion complète des clients.

3. **Équipements** : Enregistrement et suivi des équipements.

4. **Tickets** : Système de gestion des interventions.

5. **Réparations** : Gestion des réparations.

6. **Livraisons** - Gestion des livraisons avec système de paiement et de crédit

7. **Inventaire** - Gestion des pièces détachées et des stocks (en développement)

8. **Statistiques** - Analyses et rapports exportables

9. **Configuration** - Paramètres système et gestion des utilisateurs

## Fonctionnalités principales

### Gestion des clients

- Enregistrement complet avec informations de contact
- Recherche rapide par nom ou numéro de téléphone
- Suppression en cascade
- Validation des champs selon les règles métier

### Gestion des équipements

- Enregistrement des équipements avec informations détaillées
- Liaison automatique avec les clients

- Localisation et suivi des pannes
- Filtrage par client, statut et date

### Système de tickets

- Création d'ordres de service
- Liaison avec le client et l'équipement
- Suivi du statut
- Affichage des détails complets

### Gestion des réparations

- Enregistrement des interventions de réparation
- Liaison Gestion des tickets

- Suivi des coûts

- Mises à jour de statut
- Filtrage avancé

### Gestion des stocks

- Gestion des produits et des catégories

- Gestion de stock de base

- Enregistrement des pièces détachées

### Système de livraison

- Enregistrement des livraisons avec les informations des tickets
- Système de paiement avec paiements partiels
- Calcul automatique du solde

- Historique complet des paiements

### Statistiques et rapports

- Graphiques des réparations mensuels et hebdomadaires

- Filtres par date et utilisateur

- Exportation aux formats PDF, Excel et Word

- Rapports individuels par utilisateur

## Navigation

### Tableau de bord

Utilisez le menu latéral gauche pour accéder aux différents modules. Ce menu peut être réduit pour gagner de l'espace à l'écran.

### Mobile

- Accédez au menu via le bouton hamburger (☰) en haut à gauche.

- Interface adaptative optimisée pour les écrans tactiles.

## Fonctionnalités transversales

### Recherche globale

La plupart des modules incluent :

- Recherche en temps réel

- Filtres multiples combinables

- Tri personnalisable

### Autorisations et sécurité

- Contrôle d'accès basé sur les rôles

- Suppression intelligente avec suppression réversible

- Protection de l'intégrité des données

- Validation des champs dans les formulaires

### Intégration des modules

Les modules sont interconnectés :

- Clients → Appareils → Tickets → Réparations → Livraisons

- Tous → Statistiques et rapports

## Fonctionnalités spéciales

### Suppression logicielle intelligente

Le système protège l'intégrité des données :

- Les tickets d'un client ne sont pas physiquement supprimés.

- Les enregistrements marqués comme « supprimés » n'apparaissent pas dans les recherches classiques, mais les liens sont conservés.

- L'historique des transactions est protégé.

### Système de paiement

Gestion des paiements partiels :

- Enregistrement de plusieurs paiements par livraison.

- Calcul automatique du solde.

- Historique complet des paiements.

- Intégrité financière protégée.

### Validation des formulaires

- Champs obligatoires clairement indiqués.

- Validation en temps réel.

- Messages d'erreur descriptifs.

- Prévention des incohérences de données.

## Conseils généraux

💡 **Filtres** : Combinez plusieurs filtres pour des recherches plus précises.

💡 **Recherche** : La recherche est en temps réel ; il n'est pas nécessaire d'appuyer sur Entrée.

💡 **Mises à jour** : Utilisez le bouton d'actualisation (🔄) pour obtenir les données les plus récentes. Mise à jour

💡 **Exportation** : Dans Statistiques, vous pouvez exporter vos données dans différents formats.

💡 **Validation** : Soyez attentif aux messages de validation lorsque vous remplissez des formulaires.

## Dépannage général

### Le système est lent

- Actualisez la page (F5)

- Videz le cache de votre navigateur

- Vérifiez votre connexion Internet

### Je ne vois pas les données récentes

- Utilisez le bouton d'actualisation (🔄) du module

- Vérifiez qu'aucun filtre actif ne limite les résultats

### Erreur lors de l'enregistrement des modifications

- Vérifiez que tous les champs obligatoires (\*) sont remplis

- Consultez les messages de validation en rouge

- Assurez-vous de disposer des autorisations nécessaires pour cette opération

- Contactez l'administrateur si l'erreur persiste

### Je ne trouve pas un enregistrement

- Vérifiez les filtres appliqués

- L'enregistrement a peut-être été supprimé (suppression logique)

- Utilisez la fonction de recherche avec différents termes

## Assistance

Pour obtenir une assistance technique ou poser des questions sur l'utilisation du système :

- Contactez l'administrateur système

- Consultez ce guide pour les fonctionnalités spécifiques

- Consultez les guides individuels de chaque module

## Mises à jour

Ce guide reflète l'état actuel du système et sera mis à jour au fur et à mesure de l'ajout de nouvelles fonctionnalités.

**Dernière mise à jour** : 28/11/2025

**Version du système** : 1.0.0
