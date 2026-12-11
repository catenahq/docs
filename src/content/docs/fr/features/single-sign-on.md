---
title: "Authentification unique"
description: "Un seul compte pour toutes les applications, des groupes décidant qui peut ouvrir quoi, appliqué en amont des applications."
---

Un seul compte ouvre toutes les applications. Les groupes décident qui peut ouvrir quoi, et la vérification se fait en amont de chaque application par une barrière : les applications sans connexion propre sont donc protégées elles aussi. Le personnel ne voit que les applications qu'il peut ouvrir; les administrateurs voient tout.

## Fonctionnement

- **Keycloak** tient un seul domaine d'authentification et constitue l'unique page de connexion, à `auth.yourdomain.com`. L'inscription est désactivée, l'adresse courriel sert de nom d'utilisateur, les courriels en double et les modifications du nom d'utilisateur sont refusés, et la protection contre la force brute est active.
- **Groupes.** `admin` est ajouté à la liste d'autorisation de chaque application protégée. `staff` contient les départements comme sous-groupes. `client` est le groupe par défaut des nouveaux comptes. `visitor` est une étiquette signifiant public et n'apparaît jamais dans un jeton de connexion. La vérification d'administrateur du panneau est le groupe `admin`.
- **Barrière par application.** Chaque application protégée, et chaque outil d'administration (les graphiques de ressources), a son propre mandataire de connexion avec ses propres groupes autorisés et son propre témoin de session, limité à cette adresse. Un témoin vu par une application ou un outil n'en ouvre aucun autre. Une personne saisit tout de même son mot de passe une seule fois : chaque nouvelle application ou nouvel outil renvoie le navigateur vers Keycloak, qui reconnaît la session ouverte. Une application sans accès déclaré est refusée à tous sauf aux administrateurs.
- **Applications du catalogue.** Outline, Rocket.Chat, EspoCRM, Zammad, Immich, Element et les deux applications ERPNext proposent **Sign in with Keycloak** sans aucune étape : dans les minutes qui suivent le premier déploiement, Catena crée l'entrée de connexion propre à l'application dans Keycloak et l'application redémarre une fois avec elle. Nextcloud reçoit son entrée de la même façon, et Catena enregistre Keycloak dans l'application sans aucune étape à effectuer. ERPNext n'ouvre que les comptes que vous y avez ajoutés ou à qui vous avez donné l'accès client. ERPNext avec Helpdesk fait de chaque compte Catena connecté un client du centre d'assistance, et garde fermés ses formulaires publics d'incident et de tâche, sauf si le réglage `ERPNEXT_WEB_FORMS` de l'application est activé. Nextcloud admet un client à qui vous avez donné l'accès Nextcloud. Le webmail de l'application de serveur de courriel est configuré avec l'application. Windshift reçoit son entrée de connexion de la même façon, et son administrateur ajoute le fournisseur une fois dans l'écran d'administration de Windshift. Une application restaurée depuis une sauvegarde retrouve son entrée de connexion avec le secret qu'elle avait, de sorte qu'un fournisseur qu'un administrateur a ajouté dans l'application continue de fonctionner. DocuSeal, Plane, Twenty, Portainer et Arcane n'ont pas d'authentification unique dans leurs éditions gratuites et gardent leur propre connexion; seuls les administrateurs atteignent les adresses de Portainer et d'Arcane. La page de modèle de chaque application liste ses étapes. Qui peut se connecter par le bouton propre à l'application suit les groupes de l'application : les administrateurs seulement, le personnel et les administrateurs, ou tous les comptes quand le groupe `client` est autorisé.
- **Applications hors catalogue.** Pour une application qui veut une connexion OIDC native, vous posez les étiquettes `vps.auth.oidc` dans son fichier compose : Catena crée alors l'entrée de connexion propre à l'application dans Keycloak et place son identifiant, son secret et son émetteur dans l'environnement de l'application (voir [Connexion avec les comptes Catena](/fr/configure-apps/#connexion-avec-les-comptes-catena-facultatif)). Sur la tuile de l'application, vous voyez si cette connexion est prête, en attente ou en échec; le personnel voit un badge OIDC.
- **Deuxième facteur.** Dans **Sécurité** > **Réglages**, vous cochez **Exiger une application d'authentification à la connexion, en plus du mot de passe**. Le défaut est décoché, et le changement s'applique aux comptes existants à leur prochaine connexion, ainsi qu'aux autres administrateurs de la console propre à Keycloak. La cloche de la barre du haut de chaque page d'administration en liste la recommandation jusqu'à ce que vous l'activiez ou la fermiez.
- **Console propre à Keycloak.** L'administrateur de `auth.yourdomain.com/admin` configure un code à usage unique à sa première connexion et le saisit ensuite à chaque fois; des mots de passe erronés répétés verrouillent le compte jusqu'à 15 minutes. Un domaine de sécurité `vps` que vous désactivez reste désactivé après les mises à jour. Voir [Connexion et personnes](/fr/configuration/sign-in-and-people/).
- **Page de connexion.** Un seul écran demande une adresse ou un nom d'utilisateur et un mot de passe. Un client qui préfère un code choisit **Essayer une autre méthode**, puis le code envoyé par courriel (voir [Connexion et personnes](/fr/configuration/sign-in-and-people/#se-connecter-avec-un-code-envoyé-par-courriel)).
- **Courriel.** La réinitialisation de mot de passe et les invitations exigent **Paramètres du serveur** > **Courriel** (Resend, Brevo ou un serveur SMTP personnalisé). Sans courriel sortant, le courriel de réinitialisation est désactivé.
- **Connexion au panneau.** Vous vous connectez au panneau avec le courriel administrateur local et le mot de passe affiché une seule fois à l'installation, en plus de la barrière.

## Personnes et piste d'audit

**Personnes** liste les comptes et les groupes dans toutes les éditions, et avec Catena Pro vous les gérez depuis le panneau d'administration : inviter des personnes par courriel et leur donner accès à une application, créer, renommer et supprimer des groupes, y ajouter des personnes, désactiver des comptes. Avant qu'un groupe soit renommé ou supprimé, le panneau liste chaque application qui cesserait d'admettre des gens, et qui détient ce groupe; la confirmation correspond à l'impact affiché. Chaque action administrative est écrite dans un journal signé à chaîne de hachage sur le serveur; **Rapports et journaux** > **Journal d'audit** l'affiche, l'exporte et le vérifie.

## Ce qu'ajoute chaque édition

L'authentification unique, les groupes et l'écriture de la piste d'audit sont dans Communauté. Catena Pro ajoute la gestion des comptes et des groupes dans **Personnes** et plusieurs domaines, chacun avec sa propre connexion. Catena Business ajoute **Rapports et journaux** > **Journal d'audit**. Voir la [comparaison des éditions](https://catena.run/fr/#pricing).

## Limites

- Les utilisateurs et les groupes sont vos données : une mise à jour de la configuration du serveur ne les réimporte jamais.
- Renommer un groupe dans Keycloak sans **Personnes** ne donne aucun aperçu de l'impact.
- La connexion au panneau est le compte administrateur local, pas un utilisateur Keycloak.

## Configuration

- [Connexion et personnes](/fr/configuration/sign-in-and-people/)
- [Courriel sortant](/fr/configuration/email/)
- [Abonnement](/fr/configuration/subscription/)
