---
title: "Sauvegarde, restauration et migration"
description: "Sauvegardes chiffrées vers un stockage qui vous appartient, restauration depuis le panneau, migration vers un autre serveur et départ de Catena avec des outils standards."
---

Des copies chiffrées de toutes les données des applications et de la configuration du serveur vont vers un stockage S3 qui vous appartient. Vous pouvez reconstruire un serveur perdu sur une nouvelle machine à partir de la seule adresse de sauvegarde, des clés de stockage et du mot de passe de sauvegarde. Vous pouvez ramener en arrière un serveur en marche depuis le panneau, et migrer un serveur entier vers un autre avec quelques minutes d'indisponibilité.

## Fonctionnement des sauvegardes

- **Stockage et chiffrement.** restic chiffre sur le serveur avant tout envoi. Le dépôt est une seule adresse, de la forme `s3:https://<point-d-acces>/<seau>`, que vous saisissez dans **Sauvegardes** > **Destination** avec ses deux clés S3. Le serveur y génère le mot de passe de sauvegarde, sous **Mot de passe de sauvegarde**, l'affiche une seule fois et ne le conserve nulle part ailleurs : enregistrez-le dans un gestionnaire de mots de passe. Vous pouvez le vérifier contre le dépôt ou le changer, ce qui ré-encode le dépôt.
- **Contenu.** Les données et volumes des applications, la configuration du serveur (dont `/etc/catena/config.json`) et la piste d'audit. Vous déclarez les dossiers supplémentaires dans **Autres dossiers à sauvegarder**, comme un disque que vous attachez pour les fichiers d'une application (voir [Garder les fichiers d'une application sur un disque que vous attachez](/fr/configuration/backups/#garder-les-fichiers-dune-application-sur-un-disque-que-vous-attachez)); un conteneur qui monte un chemin hors de l'ensemble sauvegardé fait échouer l'exécution plutôt que d'être ignoré en silence.
- **Bases de données.** Avant chaque instantané, chaque serveur de bases de données PostgreSQL, MariaDB, MySQL et MongoDB en marche est exporté, et chaque fichier de base de données qu'une application déclare est copié en entier. Chaque export et chaque copie sont vérifiés complets avant que la sauvegarde compte : un export ou une vérification qui échoue fait échouer la sauvegarde et nomme l'application dans l'alerte (voir [Ce que contient une sauvegarde](/fr/configuration/backups/#ce-que-contient-une-sauvegarde)).
- **Applications en marche.** Chaque application en marche qui a des fichiers est retenue pendant toute la sauvegarde : tous ses services, sauf ses serveurs de bases de données, sont arrêtés et son adresse affiche une page de maintenance, ou elle est placée dans le mode de sauvegarde que son entrée déclare. Les applications qui n'ont qu'une base de données restent en marche. La sauvegarde prend un seul instantané et échoue, sans garder de copie, quand quelque chose hors d'une application retenue écrit ses fichiers ou quand une application démarre pendant celle-ci. Les événements de maintenance de la sauvegarde nomment chaque application retenue et le temps qu'elle est restée retenue.
- **Rétention.** Par défaut : 24 horaires, 7 quotidiens, 4 hebdomadaires et 6 mensuels, que vous pouvez modifier dans **Sauvegardes** > **Horaire et conservation**. Les sauvegardes au-delà de ces nombres sont supprimées une fois par jour, et avant chaque copie hors site. D'ici là, chaque sauvegarde reste affichée et restaurable.
- **Cadence.** **Sauvegarder maintenant** est toujours offert dans l'en-tête des onglets de **Sauvegardes**. Un horaire de sauvegarde (le dimanche à 3 h par défaut) reste désactivé jusqu'à ce que vous l'activiez. Sans abonnement payant, il s'exécute au plus une fois par semaine, le jour et à l'heure de votre choix; Catena Pro et Catena Business ajoutent les cadences quotidiennes et personnalisées. Chaque exécution est signalée aux alertes du tableau de bord : quand une sauvegarde échoue, vous êtes averti dans la ligne **Une sauvegarde échoue**, et quand une sauvegarde ne s'exécute pas, dans la ligne **Une tâche planifiée est en retard**, une fois ces lignes cochées (voir [Alertes](/fr/configuration/alerts/)).
- **Consultation.** Vous pouvez parcourir les sauvegardes en lecture seule et créer un fichier de la dernière depuis **Restauration** > **Sauvegardes de ce serveur**, sans restauration.

## Restauration

La zone **Restauration** a un onglet pour chaque source. **Sauvegardes de ce serveur** restaure tout à partir des sauvegardes de ce serveur. **Sauvegardes d'un autre serveur** restaure à partir des sauvegardes d'un autre serveur, ou d'une copie comme la copie hors site, à partir de son adresse, du mot de passe de sauvegarde et des clés de stockage, conservés en mémoire seulement. Le panneau, la connexion et l'authentification restent accessibles pendant le remplacement des applications. Vous pouvez reprendre une restauration interrompue avec la même sauvegarde. Une sauvegarde plus récente que la version en marche est refusée. Une restauration recharge chaque export de base de données. Une base qui ne démarre pas sur ses fichiers restaurés est démarrée vide et chargée depuis son export, et ses fichiers restaurés restent sur le serveur, nommés dans le rapport de la restauration. Les applications qu'une restauration ramène restent à l'arrêt jusqu'à ce que vous les démarriez depuis **Restauration** > **Après une restauration**, et une migration les démarre avec le serveur. Après une reconstruction ou une migration, la piste d'audit du serveur précédent est conservée à côté de celle du nouveau, et chaque exportation la contient. Voir [Restauration et migration](/fr/configuration/restore-and-migrate/).

## Migration

Un nouveau serveur tire depuis l'ancien avec **Migrer ici un serveur en service**, dans **Restauration** > **Déplacer un serveur**. Sur l'ancien serveur, le même onglet ouvre une fenêtre de 4 heures, sous **Permettre le déplacement de ce serveur**, et affiche un billet de migration et un code d'appairage à usage unique, avec lesquels le nouveau serveur joint l'ancien par SSH. L'essentiel des données est copié pendant que l'ancien serveur continue de servir. Jusqu'à la vérification de la sauvegarde finale, vous pouvez annuler la migration et l'ancien serveur se remet en service de lui-même. Les deux serveurs doivent exécuter la même version. La clé d'abonnement suit les données.

## Copies hors site

**Copies hors site** garde une copie non réinscriptible du dépôt de sauvegarde dans un seau verrouillé (Object Lock) chez un autre fournisseur, en ajout seulement : rien n'est jamais supprimé. Vous pouvez restaurer depuis une copie sur place, ou remettre un seau en place depuis elle. La copie de tout autre seau est une copie planifiée ordinaire qu'aucune restauration ne rattache à une application.

## Ce qu'ajoute chaque édition

Communauté offre les sauvegardes manuelles, une sauvegarde planifiée au plus une fois par semaine, la consultation des instantanés, la restauration et la reconstruction du serveur entier, et le côté récepteur d'une migration. Catena Pro ajoute les horaires de sauvegarde quotidiens et personnalisés, les autres horaires, la restauration d'une seule application, le rapport de restauration et le côté source d'une migration, et Catena Business ajoute les copies hors site et le détail, élément par élément, du [rapport de restauration](/fr/configuration/restore-and-migrate/#rapport-de-restauration). Voir la [comparaison des éditions](https://catena.run/fr/#pricing).

## Limites

- Il vous faut un dépôt compatible S3, et si vous perdez le mot de passe de sauvegarde, les sauvegardes deviennent illisibles.
- Restaurer une application ne ramène pas en arrière les réglages du serveur.
- Une sauvegarde ramène la base de données d'une application et ses fichiers au moment de cette sauvegarde, parce qu'une application qui a des fichiers est retenue pendant la sauvegarde.

## Configuration

- [Sauvegardes et stockage S3](/fr/configuration/backups/)
- [Horaires](/fr/configuration/schedules/)
- [Restauration et migration](/fr/configuration/restore-and-migrate/)

## Quitter Catena

Catena est une couche de commodité par-dessus des outils standards et ouverts. Tout ce qui se trouve sur le serveur vit dans des formats que ces outils savent lire et restaurer : partir coûte du confort, jamais des données. Les commandes ci-dessous sont celles que Catena exécute derrière ses boutons.

Ce qui vous appartient, et où cela vit :

- **Données des applications** : chaque application conserve sa base de données et ses fichiers sur le serveur, dans son propre format standard.
- **Sauvegardes** : un dépôt [restic](https://restic.net/) standard dans un seau qui vous appartient, lisible par tout ordinateur muni de restic.
- **Réglages et identifiants internes** : un fichier lisible à `/etc/catena/config.json`, inclus dans chaque sauvegarde.
- **Comptes de connexion** : conservés par Keycloak dans sa propre base de données sur le serveur, exportables avec les outils de Keycloak.

Trois éléments doivent vivre hors du serveur : l'adresse du dépôt de sauvegarde, les clés d'accès au stockage et le mot de passe de sauvegarde (visibles dans **Sauvegardes** > **Trousse de reprise**). Avec ces éléments et n'importe quel ordinateur, vous pouvez récupérer les données, avec ou sans Catena.

Sauvegarder sans le panneau. Le bouton du panneau démarre un service système, que vous pouvez aussi démarrer à la main :

```sh
sudo systemctl start catena-backup.service
```

Pour travailler directement avec le dépôt, chargez les paramètres de connexion déjà conservés sur le serveur, puis utilisez restic directement :

```sh
sudo bash -c 'set -a; . /etc/catena/backup.env; set +a; restic snapshots'
```

Restaurer sans le panneau. Vous pouvez restaurer n'importe quel fichier ou dossier depuis le dernier instantané :

```sh
sudo bash -c 'set -a; . /etc/catena/backup.env; set +a; \
  restic restore latest --target / --include /chemin/a/restaurer'
```

Après une restauration, les applications qu'elle a ramenées restent à l'arrêt. Démarrez-les sans le panneau avec la commande ci-dessous, en répétant `-app` pour chaque application. Le nom est celui que Docker donne à l'application, comme `catena-nextcloud`. Un nom que la restauration n'a pas laissé à l'arrêt est refusé, et le refus liste ceux qu'elle a laissés. La commande exécute le même démarrage que **Restauration** > **Après une restauration** : la vérification des bases de données et la sortie du mode sauvegarde. Le démarrage s'arrête là, sans mise à jour de la configuration.

```sh
sudo catena-recovery start-apps -app <nom>
```

Les applications tournent sous l'orchestrateur de Docker : les commandes Docker standards vous permettent de les lister et d'arrêter ou de démarrer n'importe laquelle :

```sh
docker service ls
docker service scale <nom>=0
docker service scale <nom>=1
```

Passer à zéro, c'est l'arrêt; revenir à un, c'est le démarrage. Une application qu'une restauration a laissée à l'arrêt n'a aucun service tant qu'elle n'est pas démarrée : `docker service scale` ne la démarre donc pas. Vous reconstruisez un serveur entier à partir de la trousse en suivant [Restauration et migration](/fr/configuration/restore-and-migrate/), ce qui fonctionne sans le panneau d'administration.

### Retirer le panneau d'administration et garder les applications

Le panneau est un service Docker nommé `catena-admin`. Vos applications, leurs données, les outils de sauvegarde et l'authentification unique tournent comme des services et des fichiers distincts sur le serveur : retirer le panneau les laisse tels quels.

1. Gardez la trousse de reprise hors du serveur (**Sauvegardes** > **Trousse de reprise**) et faites une dernière sauvegarde :

   ```sh
   sudo systemctl start catena-backup.service
   ```

2. Retirez le panneau :

   ```sh
   sudo docker service rm catena-admin
   ```

3. Vérifiez que le panneau a disparu et que les applications tournent toujours. `catena-admin` n'est plus listé, et chaque application affiche tous ses réplicas (par exemple `1/1`) :

   ```sh
   docker service ls
   ```

4. Si une restauration a laissé des applications à l'arrêt, démarrez-les comme montré plus haut avec `sudo catena-recovery start-apps`.

5. Facultatif : rendez les mises à jour du système d'exploitation du serveur à Debian en lançant la désinstallation depuis votre ordinateur, comme décrit dans [Relancer, mettre à niveau et désinstaller](/fr/installation/#relancer-mettre-à-niveau-et-désinstaller). Elle ne retire ni les applications ni le panneau.

Ne relancez pas l'installation ensuite : elle recrée le service du panneau.

Ce qui continue de tourner : chaque application et ses données, et les adresses publiques de vos applications. Ce qui s'arrête : l'adresse et la connexion du panneau, et tout ce que vous faisiez depuis lui, comme la Vue d'ensemble, les réglages, les horaires, les boutons de mise à jour, les alertes de surveillance et les restaurations de la page Restauration. À partir de là, sauvegardez avec les commandes ci-dessus, restaurez avec restic ou avec [Restauration et migration](/fr/configuration/restore-and-migrate/), et mettez une application à jour en modifiant son fichier compose dans son dossier puis en la redéployant avec Docker.

### Restaurer une application sur n'importe quelle machine

Vous pouvez ramener une application sur toute machine munie de Docker et de restic, sans Catena. La sauvegarde garde chaque application dans un dossier qui porte son nom et contient son fichier compose (`docker-compose.yml`), ses réglages dans `.env` et une note sur l'origine du fichier. Ses données vivent dans des volumes Docker qui portent son nom. Avant de commencer, définissez `RESTIC_REPOSITORY`, `RESTIC_PASSWORD`, `AWS_ACCESS_KEY_ID` et `AWS_SECRET_ACCESS_KEY` dans votre terminal à partir de la trousse. Sur le serveur lui-même, chargez-les comme montré plus haut.

1. Restaurez le dossier de l'application et ses volumes dans un répertoire vide. Remplacez `<app>` par le nom de l'application et `<volume>` par chacun de ses volumes (`docker volume ls` sur le serveur les liste) :

   ```sh
   restic restore latest --target /recovered \
     --include /srv/catena/compose/<app> \
     --include /srv/catena/docker/volumes/<volume>
   ```

2. Créez chaque volume et copiez-y ses données :

   ```sh
   docker volume create <volume>
   sudo cp -a /recovered/srv/catena/docker/volumes/<volume>/_data/. \
     /var/lib/docker/volumes/<volume>/_data/
   ```

3. Sur une machine qui n'exécute pas encore Docker swarm, préparez-la une fois. Les applications de Catena s'exécutent comme services swarm sur un réseau nommé `catena-network`, sur un nœud portant l'étiquette `catena.role=data` :

   ```sh
   docker swarm init
   docker network create --driver overlay catena-network
   docker node update --label-add catena.role=data self
   ```

4. Démarrez l'application depuis son dossier, avec les réglages de `.env` chargés :

   ```sh
   cd /recovered/srv/catena/compose/<app>
   set -a; . ./.env; set +a
   docker stack deploy -c docker-compose.yml <app>
   ```

Le fichier compose nomme les versions exactes des images qui étaient en service : l'application redémarre donc dans la version que ses données attendent.

Pour partir complètement :

1. Exportez ce dont vous avez besoin avec les outils propres à chaque application.
2. Pointez votre domaine ailleurs chez votre fournisseur DNS le moment venu; rien sur le serveur ne dépend de Catena pour continuer à servir d'ici là.
3. Conservez les sauvegardes : le dépôt restic reste lisible avec restic seul, tant que vous gardez la trousse.

Supprimer le panneau d'administration ne change rien aux données ni aux applications en marche. Ce que vous perdez, c'est l'automatisation et le confort : la récupération en une commande, le câblage de la surveillance, les mises à jour gérées et le panneau lui-même. Jamais les données.
