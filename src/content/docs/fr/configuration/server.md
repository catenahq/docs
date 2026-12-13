---
title: "Paramètres du serveur"
description: "Fuseau horaire et paramètres régionaux, application des paramètres enregistrés au serveur et emplacement de la trousse de reprise après sinistre."
---

## Domaine, réseau et connexion

- Dans **Paramètres du serveur** > **Domaine**, saisissez d'abord le jeton d'API Cloudflare. Le panneau le vérifie auprès de Cloudflare et propose les domaines auxquels il donne accès. Tant que vous n'avez pas appliqué de domaine, accédez au panneau par le transfert SSH. Dans **Sous-domaines des applications d'infrastructure**, saisissez seulement le nom qui précède le domaine, comme `auth`. Voir [Domaine et Cloudflare](/fr/configuration/domain/).
- Dans **Sécurité** > **Réglages**, choisissez le réseau privé que le serveur doit joindre. Le panneau vérifie les réglages auprès du fournisseur avant de les enregistrer. Si vous ne choisissez aucun réseau privé, conservez l'accès SSH par clé sur l'adresse publique. Voir [Accès administrateur et réseau privé](/fr/configuration/admin-access/).
- Dans le même onglet **Réglages**, exigez une application d'authentification à la connexion si vous voulez un deuxième facteur. Cette exigence s'applique aux comptes nouveaux et existants, y compris ceux qui administrent le service de connexion. Chaque personne configure l'application à sa prochaine connexion. Voir [Connexion et personnes](/fr/configuration/sign-in-and-people/).

## Fuseau horaire et paramètres régionaux

**Paramètres du serveur** > **Heure et langue**, dans **Fuseau horaire et paramètres régionaux**, fixe le fuseau horaire du serveur et les paramètres régionaux de ses sessions en ligne de commande. Ils déterminent l'horodatage des journaux et des tâches planifiées. Ils ne changent pas la langue du panneau, que chaque visiteur choisit.

| Champ | Contenu |
|---|---|
| **Fuseau horaire** | Un fuseau de la liste du serveur. Par défaut `America/Toronto`. |
| **Paramètres régionaux** | Par défaut `en_CA.UTF-8`. Options : Anglais (Canada), Français (Canada), Anglais (États-Unis), Anglais (Royaume-Uni), Français (France), Allemand (Allemagne), Espagnol (Espagne), Italien (Italie), Néerlandais (Pays-Bas), Portugais (Brésil), Neutre (C). |

La section se termine par **Enregistrer et appliquer**. Un nom qui n'est pas un fuseau horaire est refusé : "Un nom de fuseau horaire, par exemple America/Toronto." Les horaires suivent le fuseau horaire du serveur : un changement ici décale l'heure à laquelle ils s'exécutent. Voir [Horaires](/fr/configuration/schedules/).

## Configuration du serveur

**Paramètres du serveur** > **Mises à jour et configuration**, dans **Configuration du serveur**, applique au serveur les paramètres enregistrés, et remet en place tout ce qui a changé sur le serveur depuis. Les paramètres déjà en place ne sont pas touchés. Les sections de paramètres qui en ont besoin lancent cette opération d'elles-mêmes à l'enregistrement.

### Ce qui s'affiche

- **Dernière application** : un horodatage, ou "pas encore".
- En cours : "Application des paramètres enregistrés au serveur." Certains services redémarrent pendant l'opération, donc des parties du serveur peuvent être brièvement indisponibles. L'opération se poursuit même si vous fermez la page.
- Pendant que Catena applique les paramètres enregistrés, la cloche de la barre du haut de chaque page d'administration liste la tâche "Application des réglages" sous **Travaux en cours**. Les sections de paramètres dont l'enregistrement attend la fin de l'opération, et les actions qui attendraient derrière elle, comme **Redémarrer ce serveur**, sont grisées et indiquent "Indisponible pendant que Catena applique les paramètres enregistrés". Les autres sections restent modifiables, et leur enregistrement attend la fin de l'opération avant de s'appliquer.
- Pendant que le serveur se vérifie après l'application : "Les paramètres sont appliqués. Le serveur se vérifie lui-même; les autres changements attendent la fin."
- Après l'échec de cette vérification : "Les paramètres ont été appliqués, et la vérification du serveur qui a suivi a échoué à : {étape}. Les sections concernées affichent Échec; le journal est ci-dessous. Appliquer de nouveau relance la vérification."
- Après un échec : "La dernière tentative s'est arrêtée à : {étape}. Ce qu'elle avait appliqué avant cette étape reste appliqué, et le journal est ci-dessous. Appliquer de nouveau ne présente aucun risque." Quand aucune étape n'est connue, le texte indique "La dernière tentative n'a pas abouti. Ce qu'elle avait appliqué avant reste appliqué, et le journal est ci-dessous. Appliquer de nouveau ne présente aucun risque." Un journal de la tentative est replié sous "Ce que le serveur a enregistré pendant cette tentative".
- Pendant qu'une exécution suivante est en cours, l'étape et le journal de la dernière tentative échouée restent affichés sous "La tentative précédente s'est arrêtée à cette étape :" et "Ce que le serveur a enregistré pendant la tentative précédente".

### Lancer l'opération

1. Lisez l'avertissement : "Les services redémarrent au fur et à mesure qu'ils retrouvent leur configuration prévue, donc des parties de ce serveur sont brièvement indisponibles. Les données ne sont pas touchées."
2. Cochez "Je comprends que des services redémarrent et sont brièvement indisponibles."
3. Appuyez sur **Appliquer les paramètres enregistrés**.

Le formulaire est masqué pendant une exécution ou quand le serveur ne peut pas être interrogé.

### Quand l'utiliser

- Après qu'une section a indiqué "Enregistré, mais l'application n'a pas démarré, sans doute parce que le serveur applique déjà ses paramètres."
- Après que vous avez rattaché ou retiré un domaine supplémentaire, ou après le début ou la fin de votre abonnement, pour activer ou désactiver ce qu'il débloque.
- Quand **Personnes** indique qu'il n'a pas encore d'identifiant d'annuaire.
- Pour réparer un service qui a dérivé sans réinstaller.

### Fichiers gérés par Catena

Les fichiers que Catena gère sur le serveur sont remis à leur contenu prévu à chaque exécution : les modifications faites à la main dans ces fichiers ne survivent donc pas. Changez plutôt dans le panneau les réglages destinés à être modifiés, où la valeur est stockée et survit à l'exécution. Les lignes que vous ajoutez à la main aux clés SSH autorisées du compte `ops` font exception : elles restent. Voir [Accès administrateur et réseau privé](/fr/configuration/admin-access/).

Pour appliquer les paramètres enregistrés pendant la maintenance, choisissez **Configuration du serveur** dans [Horaires](/fr/configuration/schedules/#choisir-les-étapes).

## Trousse de reprise après sinistre

La trousse (adresse du dépôt de sauvegarde, clés de stockage et mot de passe de chiffrement des sauvegardes) qui reconstruit le serveur sur une nouvelle machine s'affiche et se gère dans **Sauvegardes** > **Trousse de reprise** : voir [Sauvegardes et stockage S3](/fr/configuration/backups/). Sa consultation est consignée dans le journal administratif du serveur.

## Dépannage

- Une section indique qu'elle appliquera le changement dès que la mise à niveau en cours sera terminée : rien à faire, le serveur l'applique lors d'une exécution de plus, juste après.
- Une section indique que l'application n'a pas démarré : elle n'a pu ni démarrer ni être mise en file derrière l'exécution de configuration en cours. Attendez la fin de cette exécution, puis appuyez sur **Appliquer les paramètres enregistrés**.
- La dernière tentative a échoué : lisez l'étape et le journal sous "Ce que le serveur a enregistré pendant cette tentative". Ce qu'elle avait appliqué avant l'étape reste appliqué, et appliquer de nouveau est sans danger.
- Une section affiche Échec et son indice renvoie ici : la vérification de cette section par le serveur a échoué après la dernière exécution. L'étape et le journal se trouvent dans cette section; appliquer de nouveau relance la vérification.
- Un fuseau horaire est refusé : utilisez le nom exact, par exemple `America/Toronto`.
