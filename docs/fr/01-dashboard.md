Hebdomadaire

- Axe Y : Quantité
- Courbes lissées
- Marqueurs pour chaque jour

### Diagramme circulaire (Répartition par équipe)

- Segments proportionnels
- Étiquettes de pourcentage
- Couleurs vives et différenciées
- Légende latérale

### Graphique en aires (Revenu)

- Visualisation des tendances
- Aire ombrée sous la courbe
- Comparaison des périodes

## Filtrage dynamique

### Mise à jour en temps réel

- Les filtres affectent :

- Toutes les fiches récapitulatives

- Tous les graphiques

- Les données exportables

### Persistance des filtres

- Les filtres sont conservés lors du changement d'onglet
- Ils sont réinitialisés uniquement lors d'une suppression explicite
- Indicateur visuel des filtres actifs

## Affichage mobile

### Adaptation responsive

Sur appareils mobiles :

- **Fiches statistiques** : Affichage sur une seule colonne
- **Graphiques** : Taille optimisée pour les petits écrans
- **Tableaux** : Défilement horizontal activé
- **Filtres** : Panneau repliable pour gagner de la place **Exportation** : Boutons adaptés à la largeur de l’écran

### Composant MobileStatsView

Vue mobile optimisée avec :

- Navigation par onglets simplifiée
- Graphiques compacts et lisibles
- Accès rapide aux fonctions principales

## Formats de fichiers exportés

### PDF

- **Titre** : Type de rapport et période
- **Tableau** : Données formatées avec bordures
- **Pied de page** : Date de génération et numéro de page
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

- ✅ Analyser les statistiques chaque semaine
- ✅ Comparer les périodes similaires pour analyser les tendances
- ✅ Exporter les rapports mensuels pour archivage
- ✅ Analyser régulièrement les performances par technicien
- ✅ Identifier les types d'équipements les plus courants
- ✅ Utiliser les données pour la prise de décision

### Génération de rapports

- ✅ Définir clairement la période d'analyse
- ✅ Appliquer des filtres avant l'exportation
- ✅ Vérifier l'exactitude des données exportées
- ✅ Nommer les fichiers de manière descriptive
- ✅ Archiver les rapports mensuellement

## Conseils

💡 **Période** : Utiliser « Mois en cours » pour le suivi quotidien et « Personnalisé » pour des analyses spécifiques

💡 **Exporter** : Exporter au format Excel pour une analyse plus approfondie dans un tableur

💡 **Filtres** : Combiner les filtres de période et d'utilisateur pour les évaluations de performance

💡 **Comparaison** : Utiliser les graphiques mensuels pour identifier les tendances saisonnières

💡 **Rapports par utilisateur** : Utiles pour l'évaluation du personnel et les commissions Calculs

## Dépannage

### Les graphiques n'affichent aucune donnée

- **Cause** : Aucune donnée pour la période sélectionnée
- **Solution** : Élargissez la plage de dates ou sélectionnez « Tout »

### Erreur d'exportation

- **Cause** : Données manquantes ou filtres trop restrictifs
- **Solution** : Vérifiez la présence de données avec les filtres actuels

### Le rapport par utilisateur est vide

- **Cause** : L'utilisateur n'a enregistré aucune activité pour la période
- **Solution** : Vérifiez la plage de dates ou sélectionnez un autre utilisateur

### Les chiffres ne correspondent pas aux attentes

- **Cause** : Les filtres actifs limitent les données
- **Solution** : Vérifiez les filtres appliqués en haut
