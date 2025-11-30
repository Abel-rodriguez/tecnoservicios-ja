# Module Statistiques et Rapports

## Description générale

Le module Statistiques offre une analyse visuelle complète des performances des ateliers grâce à des graphiques interactifs, des indicateurs et l'exportation de rapports dans de multiples formats.

## Vue principale

### Filtres avancés

#### Section Filtres

Panneau extensible avec options de filtrage :

**Sélection de la période** :

- Mois en cours (par défaut)

- 12 derniers mois (sélection individuelle)

- Période personnalisée (plage de dates)

**Filtrer par utilisateur** :

- Afficher tous les utilisateurs
- Filtrer par utilisateur spécifique
- Affiche le nom complet de l'utilisateur

**Bouton Appliquer les filtres** :

- Met à jour tous les graphiques et indicateurs
- Affiche la période active et les filtres

### Panneaux de statistiques

#### Cartes récapitulatives (4 principales)

1. **Nombre total de réparations**

- Nombre total sur la période

- Croissance mensuelle en pourcentage

2. **Chiffre d'affaires total**

- Somme des réparations effectuées

- Estimation basée sur les coûts

3. **Nombre total de clients**

- Clients enregistrés sur la période

- Nouveaux clients vs. Clients récurrents

4. **Taux de réalisation**

- Pourcentage de réparations effectuées

- Indicateur d'efficacité

## Onglets d'analyse

### Onglet : Général

#### Graphique mensuel des réparations (graphique à barres)

- Affichage des 7 derniers mois
- Trois séries de données :

- Nombre total de réparations

- Réparations terminées

- Annulées
- Infobulles interactives

#### Graphique d'activité hebdomadaire (graphique linéaire)

- Affichage des 7 derniers jours
- Affichage :

- Réparations commencées

- Réparations terminées
- Comparaison quotidienne

#### Répartition par type d'équipement (graphique circulaire)

- Les 5 principaux types d'appareils
- Pourcentages du total
- Couleurs différenciées
- Cliquer pour plus de détails

### Onglet : Par client

Analyse spécifique par client :

- Clients ayant bénéficié du plus grand nombre de services
- Ticket moyen par client

- Clients réguliers vs. occasionnels
- Répartition géographique (le cas échéant)

### Onglet : Par technicien

Performance individuelle :

- Réparations par technicien

- Temps de service moyen

- Taux de réalisation individuel

- Efficacité comparative

### Onglet : Finances

Revenus Analyse :

- Chiffre d'affaires par période
- Coût moyen des réparations
- Répartition du chiffre d'affaires par type de service
- Prévisions de chiffre d'affaires

## Système d'exportation

### Section Exportation générale

#### Types de données exportables

1. **Tickets**

- ID, client, numéro d'ID, date

- Utilisateur ayant créé le ticket

- Notes du ticket

2. **Réparations**

- ID, client, appareil

- Modèle, problème réparé

- Dates de début et de fin

- Statut actuel

3. **Livraisons**

- ID, client, date de livraison

- Utilisateur ayant effectué la livraison

- Montant payé
- Notes de livraison

4. **Clients**

- ID, nom, numéro d'enregistrement

- Numéros de téléphone

- Utilisateur enregistré

- Date d'enregistrement

#### Formats d'exportation

- **PDF** : Document imprimable avec tableaux mis en forme

- **Excel** : Fichier .xlsx contenant des données tabulaires

- **Word** : Document .docx modifiable

#### Exportation Processus

1. Sélectionnez le type de données

2. Choisissez le format d'exportation

3. Les données exportées respectent les filtres appliqués (période, utilisateur)

4. Cliquez sur « Exporter »

5. Téléchargement automatique du fichier

6. Le nom du fichier inclut la date et le type

### Section Rapports par utilisateur

Panneau spécialisé pour l'analyse de l'activité individuelle :

#### Types de rapports

1. **Tickets par utilisateur**

- Tous les tickets créés par un utilisateur spécifique
- Contient les informations client
- Affiche le nom d'utilisateur

2. **Réparations par utilisateur**

- Détails des réparations effectuées

- Client et date d'intervention

- Coûts associés

3. **Livraisons par utilisateur**

- Livraisons effectuées par l'utilisateur

- Montants encaissés

- Dates de livraison

#### Filtres spécifiques pour les rapports utilisateur

- **Sélectionner un utilisateur** : Liste de tous les utilisateurs actifs
- **Période** : Période personnalisée

- Date de début

- Date de fin
- **Type de rapport** : Menu déroulant avec options

- **Format** : PDF, Excel ou Word

#### Utilisation des rapports utilisateur

1. Développez la section « Rapports utilisateur »
2. Sélectionnez un utilisateur
3. Choisissez le type de rapport
4. Définissez la période (facultatif)
5. Sélectionnez le format d’exportation
6. Cliquez sur « Générer le rapport »
7. Le fichier téléchargé contiendra :

- Le nom d’utilisateur

- La période incluse

- Les données filtrées

## Graphiques détaillés

### Fonctionnalités des graphiques

Tous les graphiques sont interactifs et offrent :

- **Infobulles** : Informations affichées au survol de la souris

- **Légendes** : Explication des couleurs et des séries

- **Adaptatif** : S’adapte à la taille de l’écran

- **Animations** : Transitions fluides Chargement

- **Couleurs variées** : Palette professionnelle

### Graphique à barres (Réparations mensuelles)

- Axe des abscisses : Mois
- Axe des ordonnées : Nombre de réparations
- Barres regroupées par catégorie

- Grille pour une lecture facilitée

### Graphique linéaire (Activité hebdomadaire)

- Axe des abscisses : Jours de la semaine
- Axe des ordonnées : Quantité
- Lignes lisses
- Marqueurs pour chaque jour

### Diagramme circulaire (Répartition du matériel)

- Segments proportionnels
- Étiquettes de pourcentage
- Couleurs vives et différenciées
- Légende latérale

### Graphique en aires (Revenus)

- Visualisation des tendances
- Zone ombrée sous la courbe
- Comparaison des périodes

## Filtrage dynamique

### Mises à jour en temps réel

- Les filtres affectent :

- Toutes les fiches récapitulatives
- Tous les graphiques

- Données exportables

### Persistance des filtres

- Les filtres sont conservés lors du changement d'onglet
- Les filtres sont réinitialisés uniquement lorsqu'ils sont effacés explicitement
- Indicateur visuel de filtre actif Filtres

## Vue mobile

### Adaptation responsive

Sur appareils mobiles :

- **Cartes statistiques** : Vue sur une seule colonne

- **Graphiques** : Taille optimisée pour les petits écrans

- **Tableaux** : Défilement horizontal activé

- **Filtres** : Panneau escamotable pour gagner de la place

- **Exporter** : Boutons adaptés à la largeur de l’écran

### Composant MobileStatsView

Vue mobile spécialisée avec :

- Navigation par onglets simplifiée
- Graphiques compacts et lisibles
- Accès rapide aux fonctions principales

## Format de fichier exporté

### PDF

- **Titre** : Type de rapport et période

- **Tableau** : Données formatées avec bordures

- **Pied de page** : Date de génération et page

- **Police** : Arial ou similaire, taille lisible

### Excel

- **Feuille 1** : Données tabulaires

- **En-têtes** : Gras

- **Format** : Dates et nombres correctement saisis
- **Largeurs** : Colonnes à ajustement automatique

- **Filtres** : Activés sur la première ligne

### Word

- **Tableau** : Bordures visibles

- **Format** : Professionnel et épuré

- **Styles** : Uniformes dans tout le document

## Bonnes pratiques

### Pour les administrateurs

- ✅ Consulter les statistiques chaque semaine
- ✅ Comparer les périodes similaires pour analyser les tendances
- ✅ Exporter les rapports mensuels pour archivage
- ✅ Analyser régulièrement les performances par technicien
- ✅ Identifier les types d’équipement les plus courants
- ✅ Utiliser les données pour la prise de décision

### Pour la génération de rapports

- ✅ Définir clairement la période d’analyse
- ✅ Appliquer les filtres avant l’exportation
- ✅ Vérifier l’exactitude des données exportées
- ✅ Nommer les fichiers de manière descriptive
- ✅ Archiver les rapports mensuellement

## Conseils

💡 **Période** : Utiliser « Mois en cours » pour le suivi quotidien et « Personnalisé » pour le suivi quotidien Pour des analyses spécifiques

💡 **Exporter** : Exportez vers Excel pour une analyse plus approfondie dans des feuilles de calcul.

💡 **Filtres** : Combinez les filtres de période et d’utilisateur pour les évaluations de performance.

💡 **Comparaison** : Utilisez les graphiques mensuels pour identifier les tendances saisonnières.

💡 **Rapports par utilisateur** : Utiles pour les évaluations du personnel et le calcul des commissions.

## Dépannage

### Les graphiques n’affichent aucune donnée.

- **Cause** : Aucune donnée n’est disponible pour la période sélectionnée.

- **Solution** : Élargissez la plage de dates ou sélectionnez « Toutes ».

### Erreur d’exportation

- **Cause** : Données manquantes ou filtres trop restrictifs.

- **Solution** : Vérifiez la présence de données avec les filtres actuels.

### Le rapport par utilisateur est vide.

- **Cause** : L’utilisateur n’a enregistré aucune activité pendant la période.

- **Solution** : Vérifiez la plage de dates ou sélectionnez un autre utilisateur.

### Les chiffres ne correspondent pas aux attentes.

- **Cause** : Les filtres actifs limitent l’affichage. données

- **Solution** : Vérifiez les filtres appliqués en haut de la page.
