# Module d'audit système

## Description générale

Le module d'audit permet aux administrateurs de visualiser et d'analyser toutes les modifications apportées au système, assurant ainsi une traçabilité complète des opérations.

## Fonctionnalités principales

### Affichage du journal

- **Historique complet** : Enregistrement de toutes les opérations (INSERTION, MISE À JOUR, SUPPRESSION)

- **Informations détaillées** : Chaque enregistrement comprend :

- Date et heure exactes

- Utilisateur ayant effectué l’action

- Table concernée

- ID de l’enregistrement modifié

- Adresse IP de l’utilisateur

- Agent utilisateur du navigateur

- Valeurs précédentes et nouvelles (le cas échéant)

### Filtres avancés

#### Filtrer par table

Sélectionnez la table à auditer :

- Clients

- Appareils
- Tickets
- Réparations
- Livraisons
- Stock
- Utilisateurs
- Paramètres

#### Filtrer par action

- **INSERTION** : Nouveaux enregistrements créés
- **MISE À JOUR** : Enregistrements modifiés
- **SUPPRESSION** : Enregistrements supprimés

#### Filtrer par utilisateur

Filtrer les actions effectuées par un utilisateur spécifique pour des audits individuels.

#### Filtrer par date

Définissez une plage de dates pour affiner la recherche :

- Date de début
- Date de fin

### Statistiques d'audit

Le panneau supérieur affiche :

- **Nombre total d'enregistrements** : Nombre total d'événements audités

- **Enregistrements du jour** : Événements survenus aujourd'hui

- **Insertions** : Nombre total d'enregistrements créés

- **Mises à jour** : Nombre total de modifications

- **Suppressions** : Nombre total d'enregistrements supprimés

### Détails de l'enregistrement

Cliquer sur « Afficher les détails » pour un enregistrement permet d'afficher :

#### Informations générales

- Table concernée

- Action effectuée

- ID de l'enregistrement

- Date et heure

- Utilisateur responsable
- Adresse IP

- Agent utilisateur

#### Comparaison des valeurs

- **Valeurs précédentes** : État précédent de l'enregistrement (mises à jour et suppressions)

- **Nouvelles valeurs** : État actuel de l'enregistrement (insertions et mises à jour)

## Exportation des données

### Formats disponibles

- **PDF** : Document portable idéal pour l'impression et l'archivage
- **Excel** : Feuille de calcul pour analyses avancées

### Options d'exportation

#### Périmètre

- **Page actuelle** : Uniquement les enregistrements visibles sur la page actuelle
- **Toutes les données filtrées** : Tous les enregistrements correspondant aux filtres appliqués

#### Plage d'enregistrements

Définissez une plage d'enregistrements à exporter :

- De l'enregistrement N
- À l'enregistrement M
- Laissez vide pour exporter toute la plage sélectionnée

#### Colonnes personnalisables

Sélectionnez les colonnes à inclure dans l'exportation :

- Date/Heure
- Utilisateur
- Table
- Action
- ID d'enregistrement
- IP
- Agent utilisateur
- Valeurs précédentes
- Nouvelles valeurs

### Processus d'exportation

1. Cliquez sur le bouton « Exporter »

2. Sélectionnez le format (PDF ou Excel)

3. Définissez le périmètre (page actuelle ou toutes les données) (filtrées)

4. Configurez la plage d'enregistrements (facultatif)

5. Sélectionnez les colonnes à inclure

6. Cliquez sur « Exporter »

7. Le fichier sera téléchargé automatiquement

## Cas d'utilisation courants

### Audit de sécurité

1. Filtrage par éléments suspects Utilisateur
2. Examiner toutes les suppressions
3. Vérifier les adresses IP d'accès
4. Exporter le rapport au format PDF

### Récupération de données

1. Rechercher les enregistrements supprimés par date
2. Afficher les valeurs précédentes
3. Vérifier qui a effectué la suppression
4. Recréer l'enregistrement si nécessaire

### Analyse d'activité

1. Filtrer par plage de dates
2. Grouper par type d'action
3. Identifier les tendances d'utilisation
4. Exporter vers Excel pour une analyse détaillée

### Conformité réglementaire

1. Configurer les exportations périodiques
2. Archiver les journaux d'audit
3. Conserver la trace de toutes les modifications
4. Se conformer aux réglementations de traçabilité

## Bonnes pratiques

### Examen régulier

- Examiner les journaux chaque semaine
- Identifier les activités inhabituelles
- Vérifier que seuls les utilisateurs autorisés effectuent des modifications critiques

### Conservation des données

- Les journaux sont conservés indéfiniment
- Envisager des exportations périodiques vers une archive externe
- Libérer de l'espace en supprimant les journaux très anciens (si vos politiques le permettent)

### Sécurité

- Seuls les administrateurs ont accès au module d'audit
- Les journaux d'audit ne peuvent être ni modifiés ni supprimés Supprimé

- Tous les accès au module sont également enregistrés.

### Analyse des tendances

- Identifier les périodes de forte activité
- Détecter les utilisateurs les plus actifs
- Analyser les types d'opérations les plus fréquents
- Optimiser les flux de travail en fonction des données

## Limitations

- Les journaux d'audit ne peuvent être ni modifiés ni supprimés par les utilisateurs.

- Le système enregistre automatiquement toutes les opérations dans les tables principales.

- Certaines modifications internes du système peuvent ne pas être enregistrées.

- L'audit n'inclut pas les requêtes SELECT (uniquement les modifications de données).

## Remarques importantes

> ⚠️ **Confidentialité** : Les journaux d’audit contiennent des informations sensibles. Veillez à respecter la législation sur la protection des données lors de l’exportation ou du partage de ces informations.

> 💡 **Conseil** : Utilisez des filtres combinés pour des recherches plus précises. Par exemple : utilisateur + table + plage de dates.

> 🔒 **Sécurité** : L’audit est un outil essentiel pour détecter les accès non autorisés ou les modifications malveillantes du système.
