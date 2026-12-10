---
title: "Mises à jour"
description: "Ce qu'un serveur Catena met à jour seul, ce qui demande une décision, et comment une mise à jour est encadrée, annulée au besoin et consignée."
---

Un serveur Catena compte cinq couches qui se mettent à jour chacune à sa façon : le système d'exploitation, le panneau de contrôle, le moteur Docker, les services propres à Catena et les applications. Cette page indique ce qui avance seul, ce qui demande un clic et ce qu'ajoute Catena Pro.

| Couche | Mode de mise à jour | Édition |
|---|---|---|
| Système d'exploitation | Les mises à jour de sécurité s'appliquent automatiquement; le redémarrage est une décision. | Toutes |
| Panneau de contrôle | **Mettre à jour ce panneau**, ou la tâche **Mises à jour du panneau de contrôle**. | Bouton : toutes. Tâche : Catena Pro ou Catena Business |
| Moteur Docker | La mise à jour du panneau de contrôle le fait passer à la version qu'apporte la version de Catena; la maintenance le fait aussi passer au sein de la version majeure en cours (voir [Moteur Docker](#moteur-docker)). | Mise à jour du panneau de contrôle : toutes. Étape de la maintenance : Catena Pro ou Catena Business |
| Services propres à Catena | Les versions correctives par la maintenance; les versions plus récentes arrivent avec une mise à jour du panneau de contrôle (voir [Services propres à Catena](#services-propres-à-catena)). | Catena Pro ou Catena Business |
| Applications | La maintenance, derrière un délai d'attente, une vérification des vulnérabilités et un retour arrière; une application ajoutée depuis un dépôt se met aussi à jour à la main depuis sa page (voir [Mettre une application à jour à la main](#mettre-une-application-à-jour-à-la-main)). | Maintenance : Catena Pro ou Catena Business. À la main : toutes |

Avec Communauté, la maintenance ne met aucune application à jour; vous mettez à jour à la main une application ajoutée depuis un dépôt (voir [Applications avec Communauté](#applications-avec-communauté)). La [comparaison des éditions](https://catena.run/fr/#pricing) présente les éditions.

## Système d'exploitation

Les mises à jour de sécurité automatiques de Debian s'exécutent sur tous les serveurs, dans toutes les éditions. Elles couvrent la suite de sécurité, les mises à jour stables, les versions intermédiaires et le dépôt propre au client du réseau privé. Elles ne redémarrent jamais le serveur d'elles-mêmes.

Un redémarrage est nécessaire lorsqu'une mise à jour remplace quelque chose qui est déjà en cours d'exécution. Le serveur est interrogé pour savoir si un redémarrage est dû à chaque chargement d'une page, et la réponse est gardée 30 secondes : l'alerte et la carte disparaissent donc peu après un redémarrage. Tant qu'il est dû, la cloche de la barre du haut de chaque page d'administration liste l'avertissement "Des mises à jour du serveur demandent un redémarrage.", qui renvoie à la carte **Redémarrage** de **Maintenance** > **Paquets du système**. Cette carte offre **Redémarrer maintenant** et liste ce qui l'a demandé et les services qui fonctionnent encore sur des bibliothèques remplacées. Quand le serveur ne répond pas, cette carte indique "Inconnu : ce serveur n'a pas répondu à la vérification du redémarrage. Rechargez la page dans une minute pour lui redemander."

Pour redémarrer :

1. Ouvrez **Maintenance** > **Paquets du système**, à la carte **Redémarrage**.
2. Cochez "Je comprends que cela arrête toutes les applications de ce serveur pendant environ une minute."
3. Appuyez sur **Redémarrer ce serveur**.

Lorsque la maintenance et son étape **Redémarrage** sont actifs, sa dernière étape redémarre le serveur si un redémarrage est dû, puis vérifie que chaque service est revenu. La carte **Redémarrage** indique "Dernier redémarrage par la maintenance" et son issue, et le Journal le consigne. Le redémarrage vous est sinon laissé, parce que l'interruption est une décision.

Dans **Maintenance** > **Paquets du système**, **Mises à jour en attente** liste ce qui attend et **Journal des mises à jour automatiques** montre ce que les mises à jour automatiques ont fait.

## Version du panneau de contrôle

Ouvrez **Paramètres du serveur** > **Mises à jour et configuration**, à la section **Version du panneau de contrôle**.

1. **En cours d'exécution** indique la version que fait tourner le serveur.
2. Choisissez la cible sous **Version à installer**. La liste contient les versions publiées de ce même panneau. Lorsque la liste ne peut pas être obtenue, le champ devient une zone de texte et vous saisissez la version (par exemple `v1.2.3`); seule une version de ce même panneau est acceptée.
3. Cochez "Je comprends que le panneau redémarre, et que toutes les applications redémarrent pendant environ une minute si Docker change de version."
4. Appuyez sur **Mettre à jour ce panneau**.

La section suit la mise à jour à travers Téléchargement, Installation, Redémarrage, Vérification de l'état, Application de sa configuration, Vérification des services et Changement du moteur de conteneurs; les applications redémarrent pendant environ une minute. Pendant le téléchargement, la section montre les couches terminées et les Mio téléchargés, rafraîchis toutes les 5 secondes. Le panneau est inaccessible environ une minute pendant son redémarrage et revient de lui-même; la mise à jour se poursuit sur le serveur même si vous fermez la page. Tout le reste continue de fonctionner, jusqu'à ce que la mise à jour fasse passer Docker à la version qu'apporte la version de Catena : toutes les applications redémarrent alors pendant environ une minute (voir [Moteur Docker](#moteur-docker)).

Une mise à jour apporte les versions plus récentes des services propres à Catena qui ont été testées avec elle (voir [Services propres à Catena](#services-propres-à-catena)). Elle vérifie de nouveau la santé du serveur après avoir appliqué sa configuration, et une mise à jour qui rend le serveur moins sain qu'avant est remise en arrière automatiquement, avec les données copiées pour elle (voir [Retour arrière et quarantaine](#retour-arrière-et-quarantaine)). La section indique alors "La dernière tentative n'a pas abouti. Ce serveur a remis la version précédente et fonctionne normalement avec celle-ci, avec une version de retard.", avec le journal de la tentative replié en dessous.

Le bouton fonctionne dans toutes les éditions. La tâche **Mises à jour du panneau de contrôle**, réglée dans le même onglet (voir [Horaires](/fr/configuration/schedules/); Catena Pro ou Catena Business), fait la même chose selon un horaire, avec les mêmes vérifications.

### Lorsque le panneau ne peut pas se mettre à jour

Si le panneau est indisponible ou si sa mise à jour ne peut pas s'exécuter, relancez la commande d'installation depuis votre ordinateur d'administration avec la version cible (voir [Installation](/fr/installation/)) :

```sh
uvx catena-installer install --inventory <nom> --release v1.2.3
```

Le serveur passe à cette version avec le code de cette version, pour le même état final que la mise à jour du panneau. Une fois le SSH public fermé, ajoutez `--address <ip-tailnet>` pour cette exécution. Sans `--release`, la commande réapplique la version que le serveur a déjà enregistrée.

## Moteur Docker

Docker suit la version de Catena. Dans toutes les éditions, la [mise à jour du panneau de contrôle](#version-du-panneau-de-contrôle) fait passer Docker à la version qu'apporte la version de Catena, une fois que la mise à jour a appliqué la configuration du serveur et franchi ses vérifications. Toutes les applications redémarrent pendant environ une minute durant le changement. Le serveur vérifie ensuite que chaque service est revenu, et remet la version précédente de Docker si l'un d'eux ne l'est pas. Un changement qui ne tient pas n'annule jamais la mise à jour du panneau de contrôle : le panneau reste sur sa nouvelle version et le serveur fonctionne normalement.

Une version de Catena qui apporte une nouvelle version majeure de Docker fait aussi passer Docker à celle-ci.

Avec Catena Pro et Catena Business, l'étape **Mise à niveau du moteur Docker** de la maintenance (voir [Choisir les étapes](/fr/configuration/schedules/#choisir-les-étapes)) fait passer Docker de la même façon au sein de la version majeure en cours.

## Services propres à Catena

Les services propres à Catena sont le service de connexion, le mandataire inverse, les services de surveillance, la base de données partagée et les auxiliaires du tableau de bord du serveur.

- **Versions correctives, d'elles-mêmes.** Avec Catena Pro et Catena Business, la maintenance fait passer chacun d'eux à sa version corrective la plus récente. Pour la base de données partagée, une version mineure compte comme corrective.
- **Versions mineures et majeures plus récentes, avec une mise à jour du panneau de contrôle.** Elles n'arrivent qu'avec une mise à jour du panneau de contrôle (voir [Version du panneau de contrôle](#version-du-panneau-de-contrôle)), après avoir été testées ensemble avant la publication. La mise à jour du panneau de contrôle lui-même prend toute version plus récente.
- **Le connecteur du tunnel.** C'est la seule exception : après le délai d'attente et la vérification des vulnérabilités, il prend de lui-même toute version plus récente. Le changement ne tient que lorsque le nouveau connecteur se reconnecte à Cloudflare; sinon, le serveur remet de lui-même le précédent.

La carte **Surveillance** de la **Vue d'ensemble** nomme chacun d'eux qui cesse de répondre (voir [Surveillance et alertes](/fr/features/monitoring-alerts/)).

Un service qui conserve des données les voit copiées avant son changement de version, puis remises en place si le changement est annulé (voir [Retour arrière et quarantaine](#retour-arrière-et-quarantaine)).

## Applications (Catena Pro)

La maintenance met à jour chaque application listée dans **Applications** > **Applications**, et les services propres à Catena comme décrit dans [Services propres à Catena](#services-propres-à-catena). Elle prend d'abord une sauvegarde et la vérifie, et s'arrête avant toute mise à jour si cela échoue, sauf si vous avez retiré l'étape de sauvegarde (voir [Horaires](/fr/configuration/schedules/#maintenance)). Vous pouvez retirer n'importe quelle étape, et Catena avertit lorsque la combinaison est risquée (voir [Choisir les étapes](/fr/configuration/schedules/#choisir-les-étapes)).

Une application se met à jour de deux façons, et la maintenance fait les deux : elle fait passer une application ajoutée depuis un dépôt à une version plus récente d'elle-même, depuis son dépôt, et elle fait passer les images d'une application qui n'a pas été ajoutée depuis un dépôt à des étiquettes plus récentes.

### Applications ajoutées depuis un dépôt

Vous ajoutez une application depuis un dépôt de la liste du serveur (voir [Ajouter une application depuis un dépôt](/fr/configure-apps/#ajouter-une-application-depuis-un-dépôt)). Le dépôt publie chaque version d'une application sous forme d'étiquette, écrite `<application>/<version>-<révision>`, et **Applications** > **Applications** affiche celle qu'une application exécute sous la forme "Version `<étiquette>` du dépôt `<dépôt>`". Une version plus récente est une étiquette plus récente de la même application.

Toutes les heures, dans toutes les éditions, le serveur lit le dépôt de chaque application ajoutée depuis un dépôt. Il n'applique une nouvelle version que pendant la maintenance, et il ne fait jamais avancer de lui-même les images d'une telle application : elle ne passe qu'à une version plus récente de son dépôt.

1. **Délai d'attente.** Une étiquette n'est prise qu'après avoir attendu le délai d'attente (3 jours par défaut, le même réglage que pour les images : voir [Délai d'attente et barrière de vulnérabilités](#délai-dattente-et-barrière-de-vulnérabilités)). Le compte commence à la date de publication de l'image la plus récente que la version change. Une version qui ne change aucune image attend à partir du moment où Catena l'a vue pour la première fois, et une version publiée de nouveau ne relance pas l'attente. Si l'étiquette la plus récente n'a pas attendu assez longtemps, la plus récente qui a attendu est prise.
2. **Dépôt de confiance.** La mise à jour s'applique d'elle-même. Le catalogue de Catena est de confiance. Un dépôt que vous ajoutez ne l'est que si vous cochez **De confiance : appliquer ses mises à jour d'elles-mêmes**.
3. **Dépôt qui n'est pas de confiance.** La mise à jour est proposée et attend votre décision. La tuile affiche "Mise à jour `<étiquette>` proposée", et l'onglet **Mise à jour** de la page de l'application, qu'ouvre l'engrenage de sa carte, indique "Mise à jour vers : `<version>`". Cochez "Passer à la version `<version>` maintenant" et appuyez sur **Mettre à jour vers `<version>`**. La mise à jour se déroule alors comme une mise à jour de la maintenance, sans le délai d'attente (voir [Mettre une application à jour à la main](#mettre-une-application-à-jour-à-la-main)).
4. **Version de plus de 12 mois.** Lorsque la version qu'exécute une application date de plus de 12 mois, la mise à jour vers une version plus récente est seulement proposée, même depuis un dépôt de confiance.
5. **Au-delà du niveau de mise à jour.** Une application du catalogue a le réglage **Mises à jour automatiques : major, minor, patch ou off** dans son fichier de réglages, `major` par défaut (voir [L'étiquette vps.auto-update](#létiquette-vpsauto-update)). La maintenance n'applique une étiquette plus récente que dans ce niveau : `minor` reste dans la version majeure en service, `patch` dans la version mineure en service, et `off` ne fait rien avancer. Une étiquette plus récente au-delà du niveau est proposée comme à l'étape 3, et le Journal en donne la raison. Vous la confirmez comme à l'étape 3, quel que soit le niveau.

Une version dont le contenu change après que Catena l'a vue pour la première fois est refusée et mise de côté. Lorsque l'application déclare des versions par lesquelles elle doit passer, la mise à jour les traverse l'une après l'autre. Lorsqu'une version majeure plus récente de l'application est publiée en amont et que son dépôt ne l'a pas encore livrée, le Journal le dit une fois pour chacune de ces versions majeures, et la mise à jour attend que le dépôt la livre.

Chaque mise à jour commence par retenir l'application : son adresse répond un simple 503 (service indisponible) jusqu'à ce que la mise à jour tienne ou que son retour arrière soit terminé, sans page qui en explique la raison, et les écritures de l'application sont immobilisées par son propre mode de sauvegarde ou ses propres étapes de mise à jour lorsqu'elle en déclare (voir [Déclarer le mode de sauvegarde et les étapes de mise à jour](/fr/configure-apps/#déclarer-le-mode-de-sauvegarde-et-les-étapes-de-mise-à-jour-facultatif)). La mise à jour fait d'abord une copie des bases de données et des données de l'application, vérifie ensuite sa santé, et revient en arrière d'elle-même lorsque l'application est en moins bon état qu'avant (voir [Retour arrière et quarantaine](#retour-arrière-et-quarantaine)).

### Annuler une mise à jour

Une fois qu'une mise à jour tient, Catena garde les fichiers précédents de l'application et les copies de ses données pendant 14 jours et jusqu'à ce qu'une sauvegarde faite après la mise à jour ait réussi, selon la dernière échéance. Tant qu'ils existent, un administrateur peut remettre l'application comme elle était avant la mise à jour, dans toutes les éditions :

1. Dans **Applications** > **Applications**, ouvrez la page de l'application avec l'engrenage de sa carte. Tant que les copies existent, son onglet **Mise à jour** propose "Remettre la version précédente", avec une note disant que les fichiers et les données reviennent à leur état d'avant la mise à jour.
2. Cochez "Remettre `<application>` comme elle tournait avant sa dernière mise à jour".
3. Appuyez sur **Remettre la version précédente**.

L'annulation arrête l'application, remet ses fichiers et ses données précédents, puis la démarre. La page indique alors "`<application>` a été remise comme elle tournait avant sa dernière mise à jour." et dit ce que l'annulation a abandonné. Les données écrites depuis la mise à jour sont abandonnées, et les bases de données sont copiées dans leur état actuel et conservées comme les autres copies. La version qu'exécutait l'application est mise de côté : la maintenance ne l'applique donc pas de nouveau. Lorsque le serveur refuse, la page indique "Le serveur a refusé le retour en arrière : l'application n'a pas été mise à jour par Catena, ou les copies gardées pour elle n'existent plus."; une application modifiée hors de Catena est refusée aussi.

### Applications modifiées hors de Catena

Catena ne met une application à jour que tant que ses fichiers et ses services sont ce que Catena a déployé en dernier. **Applications** > **Applications** le dit par un badge sur la carte de l'application et sur l'onglet **Aperçu** de sa page :

| Badge | Signification |
|---|---|
| **Fichiers modifiés à la main** | Le fichier compose ou le fichier de réglages du dossier de l'application diffère de ce que Catena a déployé en dernier. |
| **Modifiée hors de Catena** | Un service de l'application diffère du déploiement, manque, ou un nouveau service est apparu, par exemple après un changement dans Docker ou dans un autre gestionnaire de conteneurs. |
| **Version propre du fichier** | Les fichiers et les services sont ceux du déploiement, mais le fichier compose n'est celui d'aucune version d'un dépôt. |
| **Arrêtée** | L'application est arrêtée. |

La maintenance laisse une telle application de côté, et l'annulation la refuse. Un service qui tourne sur le serveur sans avoir été ajouté par Catena est listé sous **Hors de Catena** dans **Applications** > **Applications** et n'est jamais mis à jour. Portainer et Arcane sont des applications facultatives du catalogue. Les applications que vous déployez avec elles font partie de ce groupe : Catena leur donne des routes, la connexion, la surveillance et la sauvegarde de leurs données par leurs étiquettes, et leurs mises à jour relèvent de ce gestionnaire. Portainer et Arcane eux-mêmes sont mis à jour par Catena.

### Images admissibles

Seules les images épinglées à une étiquette de version complète sont mises à jour automatiquement : `1.2.3`, `v1.2.3`, ou ces formes avec un suffixe comme `1.2.3-alpine`. Les étiquettes partielles (`18`, `1.2`) et flottantes (`latest`, `stable`, `main`) ne sont jamais touchées, quelle que soit l'étiquette d'application. Les images d'autres registres que Docker Hub et le registre de conteneurs de GitHub ne sont pas listées pour les mises à jour.

### L'étiquette vps.auto-update

L'étiquette `vps.auto-update` d'une application détermine jusqu'où son numéro de version peut avancer, de `off` à `major`; ses valeurs figurent dans la [référence des étiquettes](/fr/configure-apps/#mises-à-jour). Les services d'une application du catalogue portent `vps.auto-update=${UPDATE_LEVEL:-major}` : l'étiquette lit donc le réglage **Mises à jour automatiques : major, minor, patch ou off** (`UPDATE_LEVEL`) du fichier de réglages de l'application, `major` tant que vous ne choisissez pas `minor`, `patch` ou `off`. Les bases de données et les caches d'une application du catalogue gardent une étiquette qui leur est propre.

Les images d'une application ajoutée depuis un dépôt n'avancent jamais d'elles-mêmes, quelle que soit l'étiquette : l'application ne passe qu'à une étiquette plus récente de son dépôt (voir [Applications ajoutées depuis un dépôt](#applications-ajoutées-depuis-un-dépôt)). Une application que vous avez écrite vous-même avance selon son étiquette et a `patch` par défaut, qui garde les numéros majeur et mineur. Les services propres à Catena suivent la règle de [Services propres à Catena](#services-propres-à-catena). Des services qui partagent une même image prennent l'étiquette la plus restrictive.

### Délai d'attente et barrière de vulnérabilités

Une nouvelle version n'est adoptée qu'après avoir attendu un certain nombre de jours, 3 par défaut. Pour une image, l'attente se compte à partir de la date où la version a été publiée pour la première fois, telle que le serveur l'a vue : quand un registre publie de nouveau la même version, par exemple reconstruite sur une image de base plus récente, l'attente ne recommence pas. Pour une application ajoutée depuis un dépôt, elle se compte à partir de la date de publication de l'image la plus récente que la nouvelle version change (voir [Applications ajoutées depuis un dépôt](#applications-ajoutées-depuis-un-dépôt)). Pour le changer, réglez **Jours d'attente d'une nouvelle version avant qu'une mise à jour la prenne** (de 0 à 90, où 0 signifie aucune attente) à côté de **Mises à jour** dans **Maintenance** > **Horaire et étapes** (voir [Choisir les étapes](/fr/configuration/schedules/#choisir-les-étapes)). Une version qu'aucune source ne sait dater n'est adoptée que si son analyse est propre.

Avant une mise à jour, les versions candidates sont analysées pour les vulnérabilités connues (Trivy, gravités élevée et critique, jusqu'à quatre candidates) :

- Une version qui ajoute une nouvelle vulnérabilité élevée ou critique est écartée au profit d'une version inférieure propre, ou la mise à jour attend.
- Une version plus récente qui supprime une vulnérabilité élevée ou critique présente dans la version en cours est appliquée sans le délai d'attente.

Sans analyseur, la vérification des vulnérabilités est désactivée et le délai d'attente s'applique toujours. Voir [Vulnérabilités](/fr/configuration/vulnerabilities/). Une vulnérabilité que trouve la veille des vulnérabilités peut aussi être corrigée sans le délai d'attente : une personne confirme le correctif depuis la page Vulnérabilités dans toutes les éditions, et Catena Pro ou Catena Business corrige automatiquement les vulnérabilités que la CISA signale comme exploitées, services propres à Catena compris (voir [Corriger une vulnérabilité](/fr/configuration/vulnerabilities/#corriger-une-vulnérabilité)).

### Retour arrière et quarantaine

Après chaque mise à jour, le serveur compare son état de santé à celui d'avant. Il examine l'application toutes les 15 secondes pendant au plus deux minutes. La mise à jour est gardée dès que deux examens de suite trouvent ses conteneurs démarrés, chacun de ses services en marche et, quand l'application en déclare une, sa question de disponibilité répondue, sans aucun conteneur du serveur en moins bonne santé qu'avant. Elle est annulée dès que deux examens de suite trouvent le même conteneur en moins bonne santé qu'avant. Sinon, l'examen à la fin des deux minutes décide. Les services propres à Catena attendent les deux minutes entières. Lors d'un retour arrière, la version précédente est remise en place et l'étiquette fautive est mise en quarantaine : la prochaine exécution essaie la version suivante plutôt que la même. Une application dotée d'une base de données reçoit un export fait avant la mise à jour, remis en place lors du retour arrière. Lorsque la nouvelle version d'une application met aussi à niveau sur place son code, sa configuration et ses modules complémentaires, comme Nextcloud, une copie de ceux-ci est faite avant la mise à jour et remise en place lors du retour arrière, l'application étant arrêtée; les fichiers de ses utilisateurs ne sont jamais remis en place. Les copies sont supprimées dès que la mise à jour est conservée ou que le retour arrière se termine. Un retour arrière qui ne peut aboutir les conserve sur le serveur.

Avant qu'un service propre à Catena qui conserve des données passe à une nouvelle version, ses données sont copiées, et le service est retenu le temps de la copie. Cela couvre le service de connexion et les magasins de données des services de surveillance. Si le changement est annulé, ou si une mise à jour du panneau de contrôle l'est, les données copiées et les versions précédentes sont remises en place. Tout ce qui a été écrit entre la copie et l'annulation est perdu, quelques minutes au plus.

### Services exclus des mises à jour automatiques

Le modèle d'une application du catalogue peut poser `vps.auto-update=off` sur un service dont une nouvelle version risque de réécrire ses fichiers au-delà de ce que la version précédente sait lire. La maintenance ne fait jamais avancer un tel service. Un service du catalogue est ainsi exclu : le stockage d'objets de Plane.

Dans toutes les éditions, une vérification quotidienne cherche une version plus récente pour chacun de ces services, et avec Catena Pro la maintenance la cherche aussi. La vérification ne fait que signaler : elle ne fait rien avancer. Quand elle en trouve une, la tuile de l'application, dans **Applications** > **Applications**, affiche un avis que seuls les administrateurs voient :

- "`<service>` est exclu des mises à jour automatiques. La version `<nouvelle>` est disponible ; la version en service est `<actuelle>`." nomme le service, la version qu'il exécute et la version trouvée.
- Une seconde ligne indique ce qu'on sait des vulnérabilités. Elle affiche "Pas vérifié pour les vulnérabilités connues." quand l'analyseur est désactivé ou n'a pas pu lire la version en service, et "La version en service n'a aucune vulnérabilité élevée ou critique connue qui ait un correctif." quand elle est propre. Sinon, elle compte les vulnérabilités élevées ou critiques de la version en service qui ont un correctif. Une version plus récente n'est vérifiée qu'une fois sur le serveur ; d'ici là, la ligne ajoute "On ne sait pas si `<nouvelle>` les corrige". Une fois sur le serveur, la ligne indique "`<nouvelle>` corrige `<n>` des `<m>` vulnérabilités élevées ou critiques connues de la version en service et en apporte `<k>` nouvelles.", et la page de confirmation les liste sous **Corrigées :** et **Nouvelles :**.

L'avis disparaît quand aucune vérification n'a fait de rapport depuis deux jours, pour ne jamais nommer une version que rien n'a vérifiée depuis. Vous confirmez vous-même le passage dans toutes les éditions, et rien ne fait évoluer un tel service de lui-même.

Pour appliquer la mise à jour :

1. Dans **Applications** > **Applications**, appuyez sur **Mettre à jour `<service>`** dans l'avis.
2. Lisez la page **Mettre à jour un service exclu des mises à jour automatiques**. Elle nomme le service, la version qu'il exécute et la version proposée.
3. Cochez "Je comprends que `<service>` est suspendu pendant la copie de ses données puis redémarre sur la nouvelle version, et que l'application s'arrête quelques minutes si la mise à jour doit être annulée."
4. Appuyez sur **Mettre à jour `<service>` vers `<nouvelle>`**.

La page indique alors "Mise à jour lancée. Elle se poursuit sur le serveur même si cette page se ferme ; cette page et l'onglet Applications indiquent où elle en est." La mise à jour :

1. Copie les données du service, en le suspendant pendant la copie.
2. Fait passer le service à la nouvelle version.
3. Vérifie que le serveur est en aussi bonne santé qu'avant.
4. Sinon, remet le service sur sa version précédente avec ses données d'origine, et ne propose plus la version fautive.

Le service reste ensuite exclu des mises à jour automatiques, et sa version suivante est proposée de la même façon. Une seule de ces mises à jour s'exécute à la fois ("Une mise à jour d'un service exclu des mises à jour automatiques est déjà en cours."). Si une autre vérification a remplacé la version proposée pendant que la page était ouverte, rien ne démarre et la page affiche la version actuelle.

La tuile et la page indiquent où en est la mise à jour : "Mise à jour de `<service>` vers `<nouvelle>` en cours.", "`<service>` a été mis à jour vers `<nouvelle>`.", ou, si elle n'a pas tenu, "La mise à jour de `<service>` vers `<nouvelle>` n'a pas tenu et a été annulée" avec la raison. Un retour arrière qui n'a pas pu se terminer proprement demande votre intervention ; l'onglet **Journal** et le journal de mise à jour du serveur indiquent jusqu'où il est allé.

### Onglet Mises à jour gérées

**Maintenance** > **Mises à jour gérées** (Catena Pro) affiche "État actuel" (IDLE lorsque rien ne s'exécute) et un tableau des 14 dernières exécutions avec **Heure**, **État terminal** et **Résultat**. Il indique "Aucune exécution de mise à jour gérée enregistrée pour l'instant." tant qu'aucune n'a eu lieu. **Lancer la maintenance maintenant**, dans l'en-tête de chaque onglet de **Maintenance**, exécute immédiatement toute la maintenance, sauvegarde d'abord.

## Événements du Journal

Le **Journal** (**Rapports et journaux** > **Journal**) consigne chaque décision de mise à jour, notamment :

| Événement |
|---|
| Mises à jour de sécurité installées. |
| `<nombre>` mise(s) à jour non liée(s) à la sécurité disponible(s); prévue(s) pour la prochaine fenêtre de maintenance. |
| `<application>` mis à jour de `<version>` à `<version>`. |
| La mise à jour de `<application>` vers `<version>` n'a pas abouti et a été annulée. |
| Redémarrage du serveur pendant la maintenance, ou redémarrage qui ne s'est pas déroulé comme prévu. |
| Avis de sécurité signalés dans les paquets de l'hôte ou les images d'application, puis corrigés. |
| Aucune sauvegarde n'est configurée; les mises à jour s'appliquent sans sauvegarde. |
| La maintenance s'est terminée, ou ne s'est pas terminée correctement, avec l'étape en échec. |
| Une combinaison d'étapes choisie dans l'onglet Horaire et étapes est risquée (voir [Choisir les étapes](/fr/configuration/schedules/#choisir-les-étapes)). |
| `<application>` a été mis à jour vers `<version>`, mais la mise à jour n'a pas pu être enregistrée; l'application des paramètres enregistrés remet donc la version précédente. |
| La mise à jour de `<application>` vers `<version>` a été annulée, mais son enregistrement n'a pas pu être effacé; l'application des paramètres enregistrés pourrait donc réinstaller `<version>`. |
| La mise à jour laisse `<application>` de côté : un de ses services ne fonctionne pas. Ses mises à jour reprennent dès que le service fonctionne. |
| Une mise à jour de `<application>` vers `<version>` attend la confirmation d'un administrateur : `<raison>`. |
| `<application>` : la version `<version>` est publiée, et son dépôt ne l'a pas encore livrée. La mise à jour attend qu'il le fasse. |

## Mettre une application à jour à la main

Dans toutes les éditions, Communauté comprise, vous mettez à jour une application ajoutée depuis un dépôt depuis sa propre page, à tout moment après son premier démarrage. L'onglet **Mise à jour** se trouve sur la page de toute application qui a un dossier sur ce serveur. Avant le premier démarrage, elle contient **Version**, pour choisir la version avec laquelle l'application démarre (voir [Réglages, déploiement, arrêt et suppression](/fr/configure-apps/#réglages-déploiement-arrêt-et-suppression)). Une application non ajoutée depuis un dépôt indique "Elle n'a pas été ajoutée depuis un dépôt : Catena n'a donc aucune version plus récente vers laquelle la mettre à jour." Une application dont le dossier ou les réglages sont illisibles nomme le problème et indique "Catena ne peut pas chercher de mise à jour tant que ce problème n'est pas réglé."

1. Ouvrez **Applications** > **Applications**, la page de l'application avec l'engrenage de sa carte, puis **Mise à jour**.
2. Lisez "Version en service : `<version>`" et "Mise à jour vers : `<version>`". Quand l'application doit passer par d'autres versions en chemin, l'onglet indique combien.
3. Cochez la confirmation et appuyez sur **Mettre à jour vers `<version>`**.

Dès que vous appuyez, le bouton indique **Mise à jour en cours** et reste grisé jusqu'à la fin de la mise à jour. À côté, l'onglet **Mise à jour** indique ce que la mise à jour attend, par exemple [une autre tâche qui touche tout le serveur](/fr/configure-apps/#changements-qui-sexécutent-ensemble), puis chaque étape à mesure : la vérification de l'application et de la nouvelle version, la copie de ses données et de ses bases de données, le déploiement et le téléchargement de la nouvelle version avec la quantité reçue, l'attente du démarrage de ses services, la vérification qu'elle répond et reste en bonne santé et, sinon, la remise en place de la version précédente. Pendant ce temps, les autres boutons de la page de l'application qui la modifient (déployer, arrêter, supprimer, nom, réglages, sauvegarder, [remettre la version précédente](#annuler-une-mise-à-jour)) sont indisponibles. La page suit la mise à jour d'elle-même : à la fin, l'onglet indique "Mise à jour vers `<version>` terminée.", ou "La dernière mise à jour a échoué le `<date>` :" avec la raison du serveur, qui reste affichée jusqu'au prochain changement de l'application. Une page que vous ouvrez pendant la mise à jour affiche la même chose. Un deuxième appui pendant une mise à jour est refusé avec "`<app>` est déjà en cours de mise à jour. Rien de nouveau n'a été lancé."

La mise à jour fait d'abord une copie des bases de données et des données de l'application, vérifie ensuite sa santé et remet la version précédente d'elle-même si l'application est en moins bon état qu'avant (voir [Retour arrière et quarantaine](#retour-arrière-et-quarantaine)). Elle saute le délai d'attente, comme toute mise à jour que vous lancez.

Une mise à jour fait avancer une application d'une version majeure à la fois au plus, qu'elle soit lancée par la maintenance ou par vous. Quand le dépôt publie une version majeure plus tardive, l'onglet **Mise à jour** dit qu'elle viendra après celle-ci : une fois cette mise à jour en place, l'onglet propose la suivante. Le serveur refuse une version qui n'est pas plus récente que celle en service, qui a été mise de côté après un retour arrière ou qui dépasse d'une version majeure, et en donne la raison dans l'onglet. L'onglet indique "C'est la version la plus récente que publie son dépôt." quand il n'y a rien vers quoi passer, et une mise à jour retenue montre pourquoi, par exemple des fichiers modifiés à la main (voir [Applications modifiées hors de Catena](#applications-modifiées-hors-de-catena)).

## Applications avec Communauté

Sans la maintenance, Catena n'applique d'elle-même aucune version plus récente de vos applications, bien qu'elle lise toutes les heures le dépôt de chaque application ajoutée depuis un dépôt : une application reste à la version que vous avez ajoutée jusqu'à ce que vous la mettiez à jour à la main (voir [Mettre une application à jour à la main](#mettre-une-application-à-jour-à-la-main)). Les alertes de sécurité vous préviennent quand une application est atteinte par une vulnérabilité exploitée, ou critique ou élevée et corrigée par une mise à jour proposée (voir [Alertes de sécurité](/fr/configuration/vulnerabilities/#alertes-de-sécurité-toutes-les-éditions)). **Lancer la maintenance maintenant** demande un abonnement.

## Dépannage

| Symptôme | Cause et correctif |
|---|---|
| Une application ne se met jamais à jour | Son étiquette est partielle ou flottante, son étiquette d'application est `off` (voir [Services exclus des mises à jour automatiques](#services-exclus-des-mises-à-jour-automatiques)), ou sa version la plus récente n'a pas attendu assez longtemps (voir [Délai d'attente et barrière de vulnérabilités](#délai-dattente-et-barrière-de-vulnérabilités)) ou ajoute une vulnérabilité. |
| "La dernière tentative n'a pas abouti." sous **Version du panneau de contrôle** | La mise à jour a été remise en arrière. Lisez le journal de la section, puis réessayez. |
| L'alerte de redémarrage reste dans la cloche | Redémarrez depuis **Maintenance** > **Paquets du système** > **Redémarrer ce serveur**, ou laissez la maintenance s'en charger. |
| La liste de versions est remplacée par une zone de texte | Le registre n'a pas pu être joint; saisissez la version. |
| Une application ne se met jamais à jour, bien que son dépôt ait des versions plus récentes | La page de l'application en donne la raison : un badge comme **Fichiers modifiés à la main** (voir [Applications modifiées hors de Catena](#applications-modifiées-hors-de-catena)), ou une mise à jour proposée qui attend votre décision parce que le dépôt n'est pas de confiance. L'onglet **Mise à jour** dit pourquoi une mise à jour est retenue. |
| La mise à jour laisse une application de côté | Corrigez le service arrêté. La prochaine exécution de la maintenance reprend l'application dès que tous ses services fonctionnent. |
| Le Journal dit qu'une mise à jour "attend la confirmation d'un administrateur" | La raison en nomme la cause. Quand c'est le niveau de mise à jour, confirmez la mise à jour depuis la page de l'application (voir [Mettre une application à jour à la main](#mettre-une-application-à-jour-à-la-main)), ou changez **Mises à jour automatiques** dans les réglages de l'application. |
| Le Journal dit qu'une version "est publiée, et son dépôt ne l'a pas encore livrée" | Rien n'est anormal sur votre serveur. L'application reste à sa version jusqu'à ce que son dépôt livre celle-là. |
