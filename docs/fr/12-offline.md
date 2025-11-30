# Mode hors ligne

## Description générale

Le mode hors ligne vous permet de continuer à utiliser le système même en cas de connexion Internet instable ou indisponible. Les données sont stockées localement et synchronisées automatiquement dès que la connexion est rétablie.

## Fonctionnalités principales

### Stockage local

- Les données sont enregistrées dans le navigateur de l'appareil.

- Fonctionnement hors ligne.

- Synchronisation automatique à la reconnexion.

- Cache intelligent des données fréquemment consultées.

### Indicateurs d'état

- **Icône verte** : Connecté - Synchronisation en cours.

- **Icône orange** : Hors ligne - Fonctionnement local.

- **Icône rouge avec chiffre** : Modifications en attente de synchronisation.

### Bannière d'information

En mode hors ligne, une bannière jaune s'affiche en haut de l'écran et indique :

- État de la connexion.

- Nombre de modifications en attente.

- Bouton pour forcer la synchronisation manuelle.

## Fonctionnalités hors ligne disponibles

### Opérations de lecture (toujours disponibles)

- Consulter les clients.

- Consulter les tickets.

- Consulter les réparations.

- Consulter les livraisons.

- Consulter l'inventaire.

- Consulter les appareils.

### Opérations d'écriture (selon la configuration)

#### Mode lecture seule (par défaut)

- Aucune modification autorisée.
- Consultation des informations uniquement.

- Idéal pour une consultation sur site.

- Aucun risque de conflit.

#### Mode lecture/écriture

> ⚠️ **Seuls les administrateurs peuvent activer cette option**

Permet :

- Créer de nouveaux enregistrements
- Modifier des enregistrements existants
- Supprimer des enregistrements
- Toutes les opérations sont enregistrées localement

## Paramètres du mode hors ligne

### Accès aux paramètres

1. Accédez à **Paramètres** (menu latéral)
2. Cliquez sur l’onglet **Hors ligne**
3. Les options de configuration s’affichent

## Synchronisation des données

### Synchronisation automatique

Le système se synchronise automatiquement lorsque :

- Une connexion Internet est détectée

- 5 minutes se sont écoulées depuis la dernière tentative

- L’utilisateur navigue entre les pages

- L’application est ouverte

### Synchronisation manuelle

1. Cliquez sur le bouton de synchronisation (dans la bannière hors ligne)

2. Ou accédez à **Paramètres > Hors ligne**

3. Cliquez sur « Synchroniser maintenant »

4. Attendez la confirmation de la fin de la synchronisation

### Priorité de synchronisation

1. **Créations** : Nouveaux enregistrements en premier
2. **Mises à jour** : Modifications ensuite
3. **Suppressions** : Derniers enregistrements supprimés

## Résolution des conflits

### Qu'est-ce qu'un conflit ?

Cela se produit lorsque :

- Vous modifiez un enregistrement hors ligne

- Un autre utilisateur modifie le même enregistrement en ligne

- Les deux modifications sont synchronisées avec le serveur

### Détection des conflits

Le système vous alerte lorsqu'il détecte :

- Des modifications simultanées du même enregistrement

- La suppression d'enregistrements modifiés

- La modification d'enregistrements supprimés

### Résolution manuelle des conflits

Lorsque la boîte de dialogue de conflit apparaît :

1. **Vérifiez les deux versions** :

- **Version locale** : Vos modifications hors ligne

- **Version serveur** : Les modifications de l'autre utilisateur

2. **Choisissez une option** :

- **Conserver la version locale** : Remplace les modifications du serveur par les vôtres

- **Conserver la version serveur** : Annule vos modifications, mais conserve celles du serveur

- **Vérification manuelle** : Combine les deux modifications (si possible)

3. **Confirmez la résolution**

4. L'enregistrement est synchronisé avec la version choisie

> 💡 **Conseil** : En cas de doute, contactez l'autre personne Utilisateur avant de résoudre le conflit.

## Gestion du cache

### Afficher l'état du cache

Dans **Paramètres > Hors ligne** :

- **Espace utilisé** : Quantité de stockage utilisée
- **Enregistrements stockés** : Quantité de données mises en cache
- **Dernière synchronisation** : Date et heure de la dernière mise à jour

### Vider le cache

#### Vider le cache de manière sélective

1. Accédez à **Paramètres > Hors ligne**
2. Sélectionnez le module à vider
3. Cliquez sur « Vider le cache du module »
4. Confirmez l'action

#### Vider complètement le cache

1. Accédez à **Paramètres > Hors ligne**
2. Cliquez sur « Vider tout le cache »
3. **ATTENTION** : Les modifications non synchronisées seront perdues
4. Confirmez en saisissant « CLEAR »

> ⚠️ **IMPORTANT** : Avant de vider le cache, assurez-vous que toutes les modifications sont synchronisées.

### Mise à jour du cache

Force le téléchargement des données les plus récentes depuis le serveur :

1. Cliquez sur « Mettre à jour le cache »

2. Le système télécharge les dernières données

3. Le cache local est écrasé (sans perte des modifications en attente)

## Cas d'utilisation courants

### Technicien de terrain

**Scénario** : Interventions hors ligne

1. **Avant de partir** :

- Activer le mode hors ligne

- Activer « Autoriser les modifications hors ligne »

- Synchroniser les dernières données

- Vérifier la présence des tickets du jour

2. **Sur le terrain** :

- Consulter les informations client

- Enregistrer les réparations

- Mettre à jour les statuts

- Prendre des notes

3. **À votre retour** :

- Se connecter au Wi-Fi

- Synchroniser automatiquement

- Vérifier que la synchronisation est terminée

- Résoudre les éventuels conflits

### Réceptionniste avec connexion Internet instable

**Scénario** : Service client avec connexion intermittente

1. Activer le mode hors ligne en « Lecture seule »

2. Consulter les informations client et les tickets

3. En cas de création/modification, attendre une connexion

4. Ou activer temporairement les modifications hors ligne

### Zone rurale sans couverture

**Scénario** : Agence située dans une zone sans connexion Internet fiable

1. **Configuration initiale** :

- Activer le mode hors ligne complet
- Activer les modifications hors ligne
- Configurer des limites élevées (300 à 500 enregistrements)
- Activer tous les modules nécessaires

2. **Utilisation quotidienne** :

- Travailler normalement
- Le système enregistre toutes les données localement
- En fin de journée, se connecter à Internet
- Synchroniser toutes les modifications

3. **Maintenance** :

- Synchroniser au moins une fois par jour
- Vider le cache chaque semaine
- Vérifier l’espace de stockage

## Bonnes pratiques

### Préparation

1. **Avant de passer hors ligne** :

- Synchroniser toutes les modifications
- Mettre à jour le cache avec des données récentes

- Vérifier que vous disposez de toutes les données nécessaires

- Tester brièvement l'accès hors ligne

2. **Planification** :

- Identifier les modules nécessaires

- Activer uniquement les modules nécessaires

- Configurer les limites appropriées

- Documenter votre configuration

### Utilisation hors ligne

1. **Créer des journaux complets** :

- Remplir tous les champs possibles

- Éviter toute référence aux données non téléchargées

- Prendre des notes détaillées

2. **Gérer les modifications** :

- Limiter les modifications aux journaux critiques

- Éviter de modifier les mêmes journaux que d'autres utilisateurs

- Documenter les modifications importantes

3. **Surveillance de l'état** :

- Vérifier le nombre de modifications en attente

- Vérifier l'espace disponible

- Tenter de synchroniser dès que possible

### Synchronisation

1. **Préparation** :

- Se connecter à un réseau Wi-Fi stable

- Fermer les autres applications gourmandes en ressources
- Être patient pendant la synchronisation

2. **Vérification** :

- Confirmer que le Le compteur atteint zéro

- Vérifiez que tous les enregistrements ont été synchronisés

- Recherchez les messages d'erreur

3. **Dépannage** :

- En cas de conflits, résolvez-les immédiatement

- Si la synchronisation échoue, réessayez

- Contactez l'assistance si les erreurs persistent

## Limitations connues

### Fonctionnalités non disponibles hors ligne

- Audit système
- Statistiques en temps réel
- Exportation de données
- Gestion des utilisateurs
- Configuration système
- Recherches complexes avec jointures

### Limitations techniques

- **Stockage** : Maximum 500 enregistrements par module

- **Taille** : Dépend du navigateur (généralement 5 à 50 Mo)

### Considérations relatives aux performances

- Plus d'enregistrements = temps de chargement initial plus long
- La synchronisation peut prendre plusieurs minutes

- Le navigateur peut ralentir avec un volume important de données

## Dépannage

### Problème de synchronisation

1. Vérifiez votre connexion Internet
2. Fermez et rouvrez l'application
3. Essayez une synchronisation manuelle
4. Consultez la console du navigateur pour détecter les erreurs
5. Contactez l'assistance si Le problème persiste

### Conflits récurrents

1. Coordonnez les horaires de travail avec votre équipe.
2. Définissez qui modifie quels enregistrements.
3. Synchronisez plus fréquemment.
4. Envisagez de travailler en mode lecture seule.

### Espace insuffisant

1. Videz le cache des modules inutilisés.
2. Réduisez la limite d'enregistrements.
3. Désactivez les modules inutiles.
4. Effacez les données du navigateur (attention aux modifications en attente).

### Perte de données

1. **Avant de vider le cache :** Synchronisez tout.
2. **Ne fermez pas le navigateur** pendant la synchronisation.
3. **Sauvegardez** les données critiques.
4. **Exportez régulièrement les rapports importants**.

## Remarques importantes

> 💡 **Performances :** Le mode hors ligne fonctionne de manière optimale sur les appareils modernes disposant d'une grande capacité de stockage.

⚠️ **Sécurité :** Les données hors ligne sont stockées dans le navigateur. Utilisez le mot de passe de votre appareil et ne partagez pas votre session.

🔒 **Confidentialité** : Les données hors ligne restent sur votre appareil jusqu’à ce que vous les supprimiez ou vidiez le cache.

🚀 **Productivité** : Le mode hors ligne améliore la vitesse de chargement grâce à l’utilisation des données locales, même avec une connexion performante.

📱 **Mobile** : Le mode hors ligne est particulièrement utile sur tablettes et smartphones pour les interventions sur le terrain.
