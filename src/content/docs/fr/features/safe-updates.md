---
title: "Mises à jour sûres"
description: "Comment le système d'exploitation, les applications, le panneau et le moteur Docker restent à jour, avec des vérifications avant chaque changement et un retour en arrière après."
---

Le système d'exploitation se corrige de lui-même, quelle que soit l'édition. Les applications et les services propres à Catena se mettent à jour selon un horaire, derrière une sauvegarde et des contrôles de santé, et reviennent en arrière d'eux-mêmes quand le serveur devient moins sain.

## Système d'exploitation

Les mises à niveau automatiques de Debian sont seules à appliquer les paquets du système : mises à jour de sécurité, mises à jour stables et versions intermédiaires. Le serveur ne redémarre jamais de sa propre initiative. Une vérification horaire lit si un redémarrage est nécessaire, et la cloche de la barre du haut de chaque page d'administration le liste. Le redémarrage est votre décision, prise depuis **Maintenance** > **Paquets du système** (**Redémarrer ce serveur**), ou par la maintenance, qui ne redémarre qu'à sa dernière étape, seulement si c'est dû et seulement si cet horaire est activé.

## Maintenance

Sur Catena Pro et Catena Business, **Maintenance** > **Horaire et étapes** (désactivée par défaut, 3 h une fois activée) exécute ses étapes dans l'ordre : vérification de l'espace disque libre, sauvegarde, test de restauration, contrôle du dépôt de sauvegarde, copie hors site, barrière de santé de la disponibilité, mises à jour des conteneurs, analyse des vulnérabilités, mise à niveau du moteur Docker et redémarrage si dû. La maintenance s'arrête avant toute mise à jour si le plancher d'espace disque, la sauvegarde, sa vérification ou la barrière de santé échoue, et elle reprend après un redémarrage. Sans sauvegarde configurée, les mises à jour s'exécutent quand même et la cloche liste un avertissement : il n'y a rien vers quoi revenir. Vous choisissez les étapes qui s'exécutent, et un avertissement s'affiche lorsqu'une combinaison est risquée (voir [Choisir les étapes](/fr/configuration/schedules/#choisir-les-étapes)).

## Mises à jour des applications

- **Nouvelles versions d'une application.** Une application vient d'un dépôt, qui publie ses versions sous forme d'étiquettes. Une nouvelle version attend le délai d'attente, puis s'applique d'elle-même lorsque le dépôt est de confiance (le catalogue de Catena l'est), ou vous est proposée dans **Applications** > **Applications** lorsqu'il ne l'est pas. Lorsque la version en cours a plus de 12 mois, les mises à jour sont seulement proposées, même depuis un dépôt de confiance. Voir [Applications ajoutées depuis un dépôt](/fr/configuration/updates/#applications-ajoutées-depuis-un-dépôt).
- **Retenue, copies et annulation.** Une mise à jour retient les écritures de l'application et garde des copies de ses bases de données et de ses données. Elles sont gardées 14 jours et jusqu'à ce qu'une sauvegarde ultérieure réussisse, et tant qu'elles existent vous pouvez [annuler la mise à jour](/fr/configuration/updates/#annuler-une-mise-à-jour).
- **Applications modifiées à la main.** Une application modifiée à la main, ou par un autre gestionnaire de conteneurs, n'est pas mise à jour, et **Applications** > **Applications** le dit (voir [Applications modifiées hors de Catena](/fr/configuration/updates/#applications-modifiées-hors-de-catena)).
- **Seules les étiquettes complètes x.y.z sont mises à jour automatiquement.** Une étiquette comme `1.2.3` est admissible; `1.2`, `latest` ou `stable` ne sont jamais touchées.
- **Politique.** Une application du catalogue suit chaque version que publie son dépôt, versions majeures comprises, une version majeure à la fois, jusqu'à son réglage **Mises à jour automatiques** (`major` par défaut; `minor`, `patch` ou `off`); une version plus récente au-delà vous est proposée. Une application que vous avez écrite vous-même reçoit par défaut les mises à jour correctives (`1.2.3` vers `1.2.9`); les services propres à Catena prennent d'eux-mêmes leurs versions correctives, et les versions mineures et majeures plus récentes arrivent avec une mise à jour du panneau de contrôle (voir [Services propres à Catena](/fr/configuration/updates/#services-propres-à-catena)). L'étiquette `vps.auto-update=off|patch|minor|major`, propre à chaque application, remplace le défaut pour vos applications (voir [Configurer une application pour Catena](/fr/configure-apps/)). `off` laisse l'application telle quelle.
- **Délai d'attente.** Par défaut, une nouvelle version attend 3 jours avant d'être adoptée. Pour une application ajoutée depuis un dépôt, l'attente se compte à partir de la date de publication de l'image la plus récente que la version change, ou du moment où le serveur a vu la version pour la première fois quand elle ne change aucune image; pour une image, à partir de sa première publication. La même version publiée de nouveau ne relance pas l'attente. Le serveur lit le dépôt d'une telle application toutes les heures, dans toutes les éditions, et n'applique une nouvelle version que pendant la maintenance.
- **Correction des CVE (Catena Pro).** Avant une mise à jour, les versions candidates sont analysées. Une version qui ajoute une nouvelle CVE élevée ou critique est écartée au profit d'une version inférieure saine, ou la mise à jour attend. Une version plus récente qui retire une CVE de la version en marche s'applique sans le délai d'attente.
- **Correctif d'urgence.** Une personne confirme un correctif depuis la page Vulnérabilités dans toutes les éditions, et Catena Pro ou Catena Business corrige de lui-même les vulnérabilités exploitées, services propres à Catena compris (voir [Corriger une vulnérabilité](/fr/configuration/vulnerabilities/#corriger-une-vulnérabilité)).
- **Retour en arrière.** Après chaque changement, la santé du serveur est comparée à son état d'avant. En cas de régression, la version précédente est remise en place et la version fautive est mise de côté : la prochaine exécution essaie la version suivante. Une application avec base de données reçoit avant la mise à jour un vidage rejoué lors du retour en arrière. Une application dont la nouvelle version met à niveau sur place son code, sa configuration et ses modules complémentaires (Nextcloud) en reçoit aussi une copie, remise en place lors du retour en arrière; les fichiers de ses utilisateurs restent tels quels.
- **Journal.** Le **Journal** (**Rapports et journaux** > **Journal**) consigne les sauvegardes, mises à jour, retours en arrière, changements de vulnérabilités et redémarrages.

## Panneau et moteur Docker

Le panneau a son propre horaire **Mises à jour du panneau de contrôle** et un bouton manuel **Mettre à jour ce panneau** dans **Paramètres du serveur** > **Mises à jour et configuration**, qui fonctionne dans toutes les éditions. Le panneau est indisponible environ une minute, et une mise à jour qui échoue est annulée. Le moteur Docker est maintenu à sa version. Une mise à jour du panneau de contrôle le fait passer à la version qu'apporte sa version de Catena, dans toutes les éditions, et la maintenance le fait avancer au sein de sa version majeure; l'un et l'autre remettent la précédente si les services ne reviennent pas (voir [Moteur Docker](/fr/configuration/updates/#moteur-docker)).

## Ce qu'ajoute chaque édition

Communauté offre les correctifs du système, le signalement des redémarrages, la visibilité des versions, les alertes que vous activez par courriel et par webhook, pour les mises à jour, les redémarrages, les certificats et plus (voir [Alertes](/fr/configuration/alerts/)), les alertes de sécurité pour les vulnérabilités exploitées et pour les vulnérabilités critiques ou élevées qu'une mise à jour proposée corrige (voir [Alertes de sécurité](/fr/configuration/vulnerabilities/#alertes-de-sécurité-toutes-les-éditions)), une vérification sur demande et le correctif d'urgence que vous lancez vous-même, et les mises à jour manuelles du panneau et du moteur; pour les applications, aucune mise à jour n'est proposée ni appliquée. Catena Pro et Catena Business ajoutent la maintenance et les autres horaires, les mises à jour gérées des applications, le correctif automatique des vulnérabilités exploitées et le retour en arrière automatique. Catena Business ajoute la liste complète des vulnérabilités et l'inventaire logiciel. Voir la [comparaison des éditions](https://catena.run/fr/#pricing).

## Limites

- Seuls les conteneurs sont gérés; le système appartient à Debian.
- Aucune mise à jour n'est offerte pour une application dont l'étiquette n'est pas une version complète x.y.z.
- Le redémarrage en fin de maintenance est le seul redémarrage automatique.

## Configuration

- [Mises à jour](/fr/configuration/updates/)
- [Vulnérabilités](/fr/configuration/vulnerabilities/)
- [Horaires](/fr/configuration/schedules/)
