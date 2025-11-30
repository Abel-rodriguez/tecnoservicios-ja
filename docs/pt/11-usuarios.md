# Module de gestion des utilisateurs

## Vue d'ensemble

Le module de gestion des utilisateurs permet aux administrateurs de créer, modifier et gérer les comptes utilisateurs du système, en leur attribuant des rôles et des autorisations spécifiques.

## Rôles système

### Administrateur (Admin)

**Autorisations complètes** :

- Accès complet à tous les modules
- Gestion des utilisateurs
- Configuration du système
- Audit et journaux
- Statistiques avancées
- Exportation des données

### Technicien

**Autorisations opérationnelles** :

- Créer et modifier des tickets
- Enregistrer des réparations
- Mettre à jour l'état des appareils
- Consulter les clients et les équipements
- Enregistrer les livraisons
- **NE PEUT PAS** :

- Supprimer des enregistrements

- Gérer les utilisateurs

- Accéder à l'audit

- Configurer le système

### Réceptionniste

**Autorisations limitées** :

- Créer des tickets
- Enregistrer des clients
- Consulter les informations
- **NE PEUT PAS** :

- Modifier les réparations

- Supprimer des enregistrements

- Enregistrer les livraisons

- Gérer les utilisateurs

- Configurer le système

## Gestion des utilisateurs

### Créer un nouvel utilisateur

1. Cliquez sur le bouton « Nouveau » puis sur « Nom d'utilisateur ».

2. Remplissez le formulaire :

- **Adresse e-mail** : Adresse e-mail unique

- **Code e-mail temporaire** Mot de passe : Minimum 6 caractères

- Prénom : Prénom de l’utilisateur

- Nom : Nom de l’utilisateur

- Identifiant : Identifiant unique

- Rôle : Sélectionnez Administrateur, Technicien ou Réceptionniste

3. Cliquez sur « Créer un utilisateur »

4. L’utilisateur recevra un e-mail de confirmation

> 💡 **Conseil** : L’utilisateur doit modifier son mot de passe temporaire lors de sa première connexion.

#### Afficher les utilisateurs

#### Vue par fiche

Affiche chaque utilisateur sur une fiche individuelle avec :

- Photo de profil (ou initiales)
- Nom complet
- Adresse e-mail
- Rôle avec badge de couleur
- Statut (Actif/Inactif)

- Actions rapides

#### Vue par tableau

Liste compacte avec colonnes :

- Identifiant
- Adresse e-mail
- Nom complet
- Rôle
- Statut
- Actions

> ⚠️ **Remarque** : L’adresse e-mail ne peut pas être modifiée une fois l’utilisateur créé. L'utilisateur doit créer un nouveau compte s'il souhaite modifier son adresse e-mail.

### Afficher les détails de l'utilisateur

En cliquant sur « Afficher les détails », vous verrez :

#### Informations personnelles

- Nom complet
- Nom d'utilisateur
- Adresse e-mail
- Identifiant utilisateur

#### Statut du compte

- Rôle actuel
- Statut (Actif/Inactif)

- Date d'inscription
- Dernière connexion

### Supprimer l'utilisateur

> ⚠️ **ATTENTION** : La suppression est définitive et irréversible.

1. Cliquez sur l'icône de suppression (corbeille).
2. Lisez attentivement l'avertissement.
3. Confirmez en saisissant votre nom d'utilisateur.
4. Cliquez sur « Supprimer définitivement ».

**Conséquences** :

- Le compte de l'utilisateur est supprimé.

- Les enregistrements créés par cet utilisateur sont conservés.

- L'historique des opérations est conservé à des fins de traçabilité.

- L'utilisateur ne pourra plus se connecter.

## Modifier votre mot de passe

### En tant qu'administrateur

1. Accédez aux informations de l'utilisateur.
2. Cliquez sur « Réinitialiser le mot de passe ».
3. L'utilisateur recevra un e-mail contenant un lien.
4. Ce lien expire au bout d'une heure.

### En tant qu'utilisateur

1. Accédez à votre profil.
2. Cliquez sur « Modifier le mot de passe ».
3. Saisissez votre mot de passe actuel.
4. Saisissez votre nouveau mot de passe (deux fois).
5. Enregistrez les modifications.

**Exigences relatives au mot de passe** :

- Minimum 6 caractères.
- Il est recommandé d'inclure des chiffres et des symboles.
- N'utilisez pas de mots de passe courants.

## Bonnes pratiques

### Sécurité des comptes

1. **Mots de passe forts** : Exigez des mots de passe forts pour tous les utilisateurs.
2. **Vérification régulière** : Vérifiez régulièrement les comptes des utilisateurs actifs.
3. **Principe du moindre privilège** : N’attribuez que les autorisations nécessaires.
4. **Désactivation immédiate** : Désactivez les comptes des employés qui quittent l’entreprise.

5. **Audit régulier** : Consultez périodiquement les journaux d’accès.

### Gestion des rôles

1. **Administrateur** : Uniquement pour le personnel de confiance ayant besoin d’un accès complet.
2. **Technicien** : Pour le personnel technique effectuant les réparations.

3. **Réceptionniste** : Pour le personnel assistant les clients et créant des tickets.

4. **Réaffectation** : Ajustez les rôles en fonction de l’évolution des responsabilités.

### Organisation

1. **Noms complets** : Utilisez les vrais noms et prénoms, pas de surnoms.

2. **Adresse e-mail professionnelle** : Privilégiez l’utilisation d’une adresse e-mail professionnelle.

3. **Documentation** : Conservez un registre des autorisations de chacun.

4. **Communication** : Informez les utilisateurs des modifications apportées à leurs comptes.

## Cas d'utilisation courants

### Intégration des nouveaux employés

1. Créer le compte avec le rôle approprié
2. Générer un mot de passe temporaire
3. Envoyer les identifiants via un canal sécurisé
4. Demander un changement de mot de passe lors de la première connexion
5. Dispenser une formation sur l'utilisation du système

### Changement de rôle

1. Identifier l'utilisateur
2. Modifier son profil
3. Modifier son rôle
4. Notifier l'utilisateur
5. Vérifier qu'il dispose des autorisations requises

### Récupération de compte

1. L'utilisateur a oublié son mot de passe
2. Utiliser « Réinitialiser le mot de passe » depuis l'écran de connexion
3. Ou, en tant qu'administrateur, envoyer un lien de récupération
4. L'utilisateur crée un nouveau mot de passe
5. Vérifier qu'il peut accéder au compte

## Dépannage

### L'utilisateur ne peut pas se connecter

1. Vérifier que le compte est actif
2. Confirmer que l'adresse e-mail est valide
3. Vérifier que le mot de passe est correct
4. Consulter les journaux d'audit pour les tentatives de connexion infructueuses
5. Envisager de réinitialiser le mot de passe

### Autorisations incorrectes

1. Vérifier les autorisations attribuées Rôle
2. Confirmez les autorisations du rôle
3. Déconnectez-vous puis reconnectez-vous
4. Si le problème persiste, contactez le support technique

### Utilisateur dupliqué

- Vous ne pouvez pas créer deux utilisateurs avec la même adresse e-mail.

- Si vous tentez de créer un doublon, vous recevrez un message d'erreur.

- Vérifiez si l'utilisateur existe déjà avant d'en créer un nouveau.

## Consignes de sécurité

> 🔒 **Critique** : Seuls les administrateurs peuvent accéder à la gestion des utilisateurs. Ce privilège ne doit pas être partagé.

> ⚠️ **Important** : Les modifications de rôle sont appliquées immédiatement. Vérifiez attentivement avant de modifier les rôles des utilisateurs actifs.

> 🔐 **Conformité** : Conservez un registre des personnes ayant accès au système afin de respecter la réglementation sur la protection des données.
