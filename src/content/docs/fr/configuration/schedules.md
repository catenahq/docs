---
title: "Horaires"
description: "Les neuf tâches planifiées d'un serveur Catena, la syntaxe des horaires, la maintenance et ses étapes, et la conservation des sauvegardes."
---

Chaque tâche planifiée se règle dans l'onglet de ce qu'elle fait :

- **Sauvegardes** > **Horaire et conservation** : les tâches **Sauvegarde**, **Contrôle d'intégrité des sauvegardes** et **Test de restauration**, et le nombre de sauvegardes conservées.
- **Sauvegardes** > **Copies hors site** : la tâche **Copie hors site**.
- **Maintenance** > **Horaire et étapes** : la tâche **Maintenance** et ses étapes.
- **Sécurité** > **Vulnérabilités** : la tâche **Veille des vulnérabilités**.
- **Surveillance** > **Réglages des alertes** : la tâche **Signal de vie hors site**.
- **Paramètres du serveur** > **Mises à jour et configuration** : les tâches **Mises à jour du panneau de contrôle** et **Configuration du serveur**.

Sauf la **Veille des vulnérabilités** sur un serveur qui n'a jamais enregistré ses horaires, rien ne s'exécute selon un horaire tant que vous ne l'activez pas dans son onglet. Chaque onglet a son propre bouton **Enregistrer les horaires**, qui n'enregistre que les tâches de cet onglet. Vous pouvez aussi lancer la plupart des travaux à la main depuis ces mêmes onglets, dans toutes les éditions : **Sauvegarder maintenant** sur chaque onglet de **Sauvegardes**, **Vérifier maintenant** sur **Sécurité** > **Vulnérabilités**, et **Mettre à jour ce panneau** et **Appliquer les paramètres enregistrés** sur **Paramètres du serveur** > **Mises à jour et configuration**. **Lancer la maintenance maintenant**, sur chaque onglet de **Maintenance**, demande Catena Pro ou Catena Business.

## Prérequis

- Un serveur sans abonnement payant (Catena Communauté) planifie deux tâches : la tâche **Sauvegarde**, au plus une fois par semaine, et la **Veille des vulnérabilités**, au plus une fois par heure. Toute autre tâche, et une sauvegarde plus fréquente, demande Catena Pro ou Catena Business (voir [Abonnement](/fr/configuration/subscription/) et la [comparaison des éditions](https://catena.run/fr/#pricing)). Sans abonnement payant, la section **Sauvegarde** indique sous son résumé "Sans abonnement payant, cet horaire lance la sauvegarde au plus une fois par semaine, et un horaire plus fréquent est refusé. Une sauvegarde lancée à la main avec Sauvegarder maintenant ne compte pas : un horaire hebdomadaire et des sauvegardes à la main fonctionnent ensemble." Chaque tâche qui exige un abonnement payant indique sous son résumé si elle peut encore se faire à la main.
- Pour la tâche de sauvegarde, un dépôt de sauvegarde configuré (voir [Sauvegardes et stockage S3](/fr/configuration/backups/)).

Enregistrer une tâche que l'abonnement ne couvre pas est refusé avec le message "scheduling this lane needs an active Catena Pro licence", ou "this lane needs an active Catena Business licence" pour la copie hors site, une fois l'horaire lui-même vérifié. Enregistrer un horaire de sauvegarde ou de veille des vulnérabilités plus fréquent que ce que permet un serveur sans abonnement payant est aussi refusé (voir [Syntaxe des horaires](#syntaxe-des-horaires)).

## Les tâches

Chaque tâche est livrée désactivée, sauf la **Veille des vulnérabilités** sur un serveur qui n'a jamais enregistré ses horaires : elle est activée dès le départ.

| Tâche | Rôle |
|---|---|
| **Sauvegarde** | Prend un instantané du serveur et l'envoie vers le stockage de sauvegarde configuré. Offerte dans toutes les éditions : sans abonnement payant, elle s'exécute au plus une fois par semaine, le jour et à l'heure de votre choix, et Catena Pro ajoute les horaires quotidiens et personnalisés. |
| **Maintenance** | Sauvegarde, vérifie la sauvegarde, la copie hors site, puis fait passer les composants du serveur et les applications déployées à des versions plus récentes derrière ces vérifications. Vous choisissez les étapes qu'elle exécute (voir [Choisir les étapes](#choisir-les-étapes)). |
| **Copie hors site** | Copie chaque seau déclaré vers le stockage non réinscriptible du second fournisseur (voir [Copies hors site](/fr/configuration/backups/#copies-hors-site)). Demande Catena Business. |
| **Contrôle d'intégrité des sauvegardes** | Lit un échantillon du dépôt de sauvegarde de bout en bout, ce qui détecte la corruption silencieuse du stockage entre deux instantanés. |
| **Test de restauration** | Restaure la dernière sauvegarde dans une zone temporaire et vérifie ce qui en revient, ce qui prouve qu'une sauvegarde peut être restaurée. Il télécharge autant que la sauvegarde contient et demande autant d'espace disque libre : il est donc livré désactivé. Activez-le lorsque le serveur a la place; il s'exécute alors par défaut le dimanche à 5 h, jusqu'à ce que vous choisissiez une autre heure. Un test qui échoue déclenche **Échec du test de restauration**, et un test qui ne s'exécute pas déclenche **Une tâche planifiée est en retard** (voir [Alertes](/fr/configuration/alerts/)). Demande Catena Pro. Il peut plutôt s'exécuter comme étape de la maintenance (voir [Choisir les étapes](#choisir-les-étapes)). |
| **Mises à jour du panneau de contrôle** | Fait passer le panneau de contrôle à une version plus récente, et remet la précédente si la nouvelle rend le serveur moins sain. Le panneau est indisponible environ une minute. |
| **Configuration du serveur** | Applique au serveur les paramètres enregistrés selon un horaire, et remet en place tout ce qui a changé sur le serveur depuis. |
| **Signal de vie hors site** | Vérifie que la vérification de disponibilité, le moniteur de ressources, la réception d'alertes et l'envoi d'alertes fonctionnent, puis appelle l'adresse du signal de vie hors site enregistrée dans **Surveillance** > **Réglages des alertes** (voir [Alertes](/fr/configuration/alerts/)). Demande cette adresse et Catena Pro. Sa section indique la période et le délai de grâce à régler sur la vérification externe. |
| **Veille des vulnérabilités** | Vérifie les logiciels de chaque application et service à l'aide d'une base de vulnérabilités fraîche et de la liste de la CISA des vulnérabilités exploitées, et alerte pour chacune qui est exploitée, ou critique ou élevée et corrigée par une mise à jour proposée (voir [Alertes de sécurité](/fr/configuration/vulnerabilities/#alertes-de-sécurité-toutes-les-éditions)). Offerte dans toutes les éditions, toutes les heures par défaut : sans abonnement payant, elle s'exécute au plus une fois par heure. Avec Catena Pro ou Catena Business, elle peut plutôt s'exécuter dans la maintenance, après ses mises à jour (voir [Choisir les étapes](#choisir-les-étapes)). |

Une tâche qui demande Catena Pro ou Catena Business porte un badge **Pro** ou **Business** à côté de son nom. Le badge est gris tant que l'abonnement n'inclut pas la tâche et vert dès qu'il l'inclut; sélectionner un badge gris ouvre la page qui explique l'édition. Une tâche grise reste visible, ses commandes grisées.

Chaque tâche démarre à son heure réglée. Une exécution encore en cours à l'heure réglée suivante n'est pas doublée : la tâche redémarre à la première heure réglée après sa fin. Une tâche manquée parce que le serveur était éteint ou en redémarrage s'exécute quand le serveur redémarre.

### Maintenance

La maintenance exécute ses étapes dans un ordre fixe. Elle reprend d'elle-même si un redémarrage l'interrompt.

1. **Vérifications préalables.** Contrôle qu'au moins 5 Gio de disque sont libres.
2. **Mode maintenance et scripts autour de la sauvegarde.** Une application n'est arrêtée pendant la sauvegarde que si elle doit l'être : ses fichiers ont changé pendant la sauvegarde, ils ne peuvent pas être surveillés, ou son entrée le demande (voir [Ce que contient une sauvegarde](/fr/configuration/backups/#ce-que-contient-une-sauvegarde)). Des scripts facultatifs s'exécutent avant et après la sauvegarde lorsqu'il en existe sur le serveur. Rien d'autre n'est mis en pause sauf si un script le fait, et un script en échec ne produit qu'un avertissement.
3. **Sauvegarde.**
4. **Test de restauration.** Restaure le dernier instantané dans une zone temporaire et le contrôle. Désactivée par défaut, parce que le test de restauration a son propre horaire (voir [Les tâches](#les-tâches)).
5. **Vérification du dépôt de sauvegarde.** Vérifie les métadonnées du dépôt.
6. **Copie hors site.**
7. **Vérification de la copie hors site.**
8. **Contrôle de santé avant les mises à jour.** Lit la vérification de disponibilité. Un service de Catena ou une adresse d'application en panne arrête la maintenance; une adresse que vous avez ajoutée sous [Vérification de disponibilité](/fr/configuration/alerts/#vérification-de-disponibilité) ne l'arrête jamais. Quand la vérification de disponibilité ne s'est pas exécutée récemment, l'étape le consigne et la maintenance se poursuit.
9. **Analyse des paquets du serveur.** Liste les avis de sécurité signalés dans les paquets du serveur (à titre informatif).
10. **Mises à jour.** Met à jour les conteneurs du serveur et les applications déployées (voir [Mises à jour](/fr/configuration/updates/)).
11. **Analyse des images.** Analyse les images en cours d'exécution (à titre informatif; voir [Vulnérabilités](/fr/configuration/vulnerabilities/)).
12. **Veille des vulnérabilités.** Exécute la veille après les mises à jour de la maintenance, lorsque vous l'avez choisie comme étape (voir [Choisir les étapes](#choisir-les-étapes)).
13. **Mise à niveau du moteur Docker.** Au sein de la version majeure en cours; la version précédente est remise en place si le serveur ne revient pas en bonne santé.
14. **Nettoyage.** Supprime les couches d'images inutilisées de plus d'une semaine.
15. **Redémarrage.** Ne redémarre le serveur que si une mise à jour de sécurité l'exige, puis vérifie que chaque service est revenu. Le redémarrage attend d'abord que les autres travaux sur le serveur, comme une sauvegarde ou une mise à jour, se terminent; des travaux encore en cours après une heure reportent le redémarrage à la prochaine exécution de la maintenance, et la carte **Tâches planifiées** de la **Vue d'ensemble** indique "redémarrage en attente".

Ces étapes arrêtent la maintenance, afin qu'aucune mise à jour ne s'applique par-dessus une défaillance : les vérifications préalables, la sauvegarde, le test de restauration (lorsque c'est une étape), la vérification du dépôt de sauvegarde, le contrôle de santé avant les mises à jour (tout service de Catena ou toute adresse d'application en panne selon la vérification de disponibilité) et la vérification de la copie hors site (exigée par défaut). Les autres étapes consignent leur résultat et laissent la maintenance se poursuivre. Une étape que vous retirez ne s'exécute pas : elle ne peut donc pas l'arrêter.

Une sauvegarde configurée qui échoue, ou dont la vérification du dépôt (ou le test de restauration, lorsque c'est une étape) échoue, arrête donc la maintenance avant toute mise à jour, sauf si l'étape de sauvegarde est retirée. Une exécution ainsi arrêtée n'a rien changé sur le serveur, et elle redémarre tout de même le serveur si un redémarrage est dû et que l'étape **Redémarrage** est activée. Lorsqu'aucune sauvegarde n'est configurée, la maintenance saute de l'étape de sauvegarde au contrôle de santé avant les mises à jour, consigne un événement au Journal et applique tout de même les mises à jour; la cloche de la barre du haut liste un avertissement sur chaque page tant qu'aucune sauvegarde n'est configurée. Lorsque la maintenance ne change alors rien (elle est désactivée, ou **Mises à jour** et **Mise à niveau du moteur Docker** sont toutes deux retirées), l'alerte est raccourcie : "Aucune sauvegarde n'est configurée. En configurer une dans l'onglet Destination, sous Sauvegardes."

### Choisir les étapes

Ouvrez **Maintenance** > **Horaire et étapes** : la section **Maintenance** vient en premier. Sous **Étapes**, à la fin de cette section, chaque étape est une case accompagnée d'un résumé d'une ligne, dans l'ordre où elle s'exécute :

1. **Sauvegarde**
2. **Test de restauration**
3. **Vérification du dépôt de sauvegarde**
4. **Copie hors site**
5. **Vérification de la copie hors site**
6. **Contrôle de santé avant les mises à jour**
7. **Analyse des paquets du serveur**
8. **Mises à jour**
9. **Analyse des images**
10. **Veille des vulnérabilités**
11. **Mise à niveau du moteur Docker**
12. **Redémarrage**

Toutes les étapes sont activées, sauf **Test de restauration** et **Veille des vulnérabilités**. La vérification de l'espace disque au début et le nettoyage des anciennes couches d'images à la fin s'exécutent toujours et n'ont pas de case. Pour retirer une étape, décochez sa case et appuyez sur **Enregistrer les horaires** : la maintenance la saute à chaque exécution. Pour la remettre, cochez la case et enregistrez de nouveau.

Certains choix sont imposés ou refusés :

- Tant que la copie hors site est activée et qu'une copie hors site est déclarée (voir [Copies hors site](/fr/configuration/backups/#copies-hors-site)), **Vérification du dépôt de sauvegarde** reste cochée et grisée, avec la raison "Cette étape reste active tant que la copie hors site l'est : la copie va vers un stockage dont rien ne peut être supprimé, elle ne s'exécute donc qu'après la réussite de la vérification du dépôt de sauvegarde." Une fois enregistrée, elle reste cochée après la désactivation de la copie hors site, jusqu'à ce que vous la décochiez et enregistriez de nouveau.
- Le test de restauration s'exécute soit comme étape, soit selon son propre horaire, jamais les deux. Cocher **Test de restauration** alors que son propre horaire est activé, ou activer cet horaire alors que l'étape est cochée, est refusé avec "Le test de restauration s'exécute soit dans la maintenance, soit selon son propre horaire, pas les deux. Désactiver l'un des deux." Désactivez l'un des deux et enregistrez de nouveau.
- Avec Catena Pro, **Copie hors site** et **Vérification de la copie hors site** sont grisées, parce que la copie hors site demande Catena Business.
- Sans copie hors site déclarée, **Copie hors site** affiche l'indication "Aucune copie hors site n'est déclarée dans l'onglet Copies hors site : cette étape ne copie donc rien."
- La veille des vulnérabilités s'exécute soit comme étape, soit selon son propre horaire, jamais les deux. Cocher **Veille des vulnérabilités** alors que son propre horaire est activé, ou activer cet horaire alors que l'étape est cochée, est refusé avec "La veille des vulnérabilités s'exécute soit dans la maintenance, soit selon son propre horaire, pas les deux. Désactiver l'un des deux." et la page indique "Rien n'a été enregistré. Les étapes de la maintenance, plus bas, en donnent la raison." Désactivez l'un des deux et enregistrez de nouveau.

Cinq combinaisons s'enregistrent, avec un avertissement sous la liste :

| Combinaison | Avertissement |
|---|---|
| **Mises à jour** ou **Mise à niveau du moteur Docker** activées, **Sauvegarde** désactivée | "Les mises à jour ou la mise à niveau du moteur Docker sont activées, mais pas la sauvegarde. Une mise à jour ou une migration de base de données ratée pourrait entraîner une perte de données définitive : les services de Catena ne gardent aucune copie de leurs données pendant leur mise à jour, et un dommage découvert après qu'une mise à jour a réussi son contrôle de santé n'a rien vers quoi revenir." |
| **Sauvegarde** activée, et aucun test de restauration planifié (l'étape est désactivée et la tâche **Test de restauration** l'est aussi) | "Aucun test de restauration n'est planifié. Une sauvegarde impossible à restaurer n'est découverte qu'au moment où on en a besoin. Activez le test de restauration, selon son propre horaire ou comme étape ici." |
| **Sauvegarde** activée, **Vérification du dépôt de sauvegarde** désactivée | "Le dépôt de sauvegarde n'est pas vérifié après la sauvegarde. Un dommage dans le stockage des sauvegardes n'est découvert qu'au moment d'une restauration." |
| **Mises à jour** ou **Mise à niveau du moteur Docker** activées, **Contrôle de santé avant les mises à jour** désactivé | "Le contrôle de santé avant les mises à jour est désactivé. Une mise à jour peut s'appliquer à un service déjà en panne, et la comparaison qui décide de remettre la version précédente ne peut alors pas savoir que la mise à jour l'a cassé." |
| **Copie hors site** activée, **Vérification de la copie hors site** désactivée | "La vérification de la copie hors site est désactivée. Rien ne prouve que la copie hors site peut être relue : une copie impossible à restaurer n'est découverte qu'au moment où on en a besoin, et les mises à jour n'attendent pas cette preuve." |

Tant que la maintenance est activée et exécute **Mises à jour** ou **Mise à niveau du moteur Docker** avec **Sauvegarde** retirée, la cloche de la barre du haut de chaque page d'administration liste une erreur : "La maintenance met ce serveur à jour sans son étape de sauvegarde. Une mise à jour ou une migration de base de données ratée pourrait entraîner une perte de données définitive. Réactiver l'étape de sauvegarde dans Maintenance, sous Horaire et étapes." L'alerte mène à la liste des étapes.

Avec **Redémarrage** désactivé, la maintenance ne redémarre jamais le serveur. Un redémarrage en attente affiche alors l'avertissement "Des mises à jour du serveur demandent un redémarrage." dans la cloche. Il renvoie à la carte **Redémarrage** de **Maintenance** > **Paquets du système**, qui offre **Redémarrer maintenant** et, avec Catena Pro ou Catena Business, **Redémarrer pendant la maintenance**, qui active l'étape. Vous pouvez aussi redémarrer depuis **Maintenance** > **Paquets du système** > **Redémarrer ce serveur** (voir [Mises à jour](/fr/configuration/updates/)).

### Ce que la maintenance consigne

Le **Journal** (**Rapports et journaux** > **Journal**) consigne le résultat de chaque exécution, et chaque avertissement une seule fois, au moment où sa combinaison commence à s'appliquer :

| Événement |
|---|
| La maintenance s'est terminée. |
| La maintenance ne s'est pas terminée correctement. Étape en échec : `<étape>`. |
| La maintenance applique ses mises à jour sans sa sauvegarde, retirée de ses étapes. Une mise à jour ou une migration de base de données ratée pourrait entraîner une perte de données définitive. |
| La maintenance fait sa sauvegarde sans qu'aucun test de restauration soit planifié dans l'onglet Horaire et conservation, sous Sauvegardes. Une sauvegarde impossible à restaurer n'est découverte qu'au moment où on en a besoin. |
| La maintenance fait sa sauvegarde sans la vérification du dépôt de sauvegarde, retirée de ses étapes. Un dommage dans le stockage des sauvegardes n'est découvert qu'au moment d'une restauration. |
| La maintenance applique ses mises à jour sans le contrôle de santé avant les mises à jour, retiré de ses étapes. Une mise à jour peut s'appliquer à un service déjà en panne, et le contrôle qui la suit ne peut alors pas savoir si elle l'a cassé. |
| La maintenance fait sa copie hors site sans la vérification de la copie hors site, retirée de ses étapes. Rien ne prouve que la copie peut être relue, et les mises à jour n'attendent pas cette preuve. |

L'étape nommée pour une exécution en échec est celle qui l'a arrêtée, sinon la première qui a échoué.

La maintenance signale chaque exécution aux alertes du tableau de bord : quand une exécution échoue ou n'a pas lieu, le serveur déclenche donc une alerte dans la ligne **Une tâche planifiée est en retard** (voir [Alertes](/fr/configuration/alerts/)). Elle ne se signale à la sauvegarde que tant que **Sauvegarde** est une étape, et à la copie hors site que tant que **Copie hors site** en est une.

### Copie hors site et test de restauration

Avant chaque copie du dépôt de sauvegarde de ce serveur, la copie hors site supprime les sauvegardes au-delà des nombres de conservation et vérifie le dépôt. Quand la vérification échoue, rien n'est copié : la copie va vers un stockage dont rien ne peut être supprimé, et un dépôt endommagé ne doit pas s'y retrouver. La copie sautée déclenche une alerte (voir [Alertes](/fr/configuration/alerts/)). Pour remettre en place un dépôt endommagé, voir [Remettre un seau en place depuis sa copie hors site](/fr/configuration/restore-and-migrate/#remettre-un-seau-en-place-depuis-sa-copie-hors-site).

Dans la section **Copie hors site**, la case **Ne copier qu'une sauvegarde qui a réussi un test de restauration** fait attendre à la copie un test de restauration de la plus récente sauvegarde. Quand la plus récente sauvegarde n'en a pas réussi, la copie hors site exécute d'abord un test de restauration et ne copie rien s'il échoue. La case est désactivée par défaut : une sauvegarde jamais testée par une restauration n'est pas pour autant endommagée.

## Syntaxe des horaires

Un horaire est une expression de calendrier systemd, que vous écrivez dans le champ **Horaire** de chaque tâche. Formes courantes :

| Expression | Signification |
|---|---|
| `Sun 3:00` | chaque dimanche à 3 h |
| `3:00` | chaque jour à 3 h |
| `*-*-1 3:00` | à 3 h le premier jour de chaque mois |
| `hourly`, `monthly` | les intervalles nommés |
| `*:0/15` | chaque quart d'heure |

Avec Catena Pro et Catena Business, la fréquence d'exécution d'une tâche n'a pas de limite. Sans abonnement payant, la sauvegarde s'exécute au plus une fois par semaine, par exemple `Sun 3:00` ou `weekly`, et la veille des vulnérabilités au plus une fois par heure, par exemple `hourly`; le jour et l'heure de la sauvegarde sont à votre choix. Un horaire qui exécute l'une ou l'autre plus souvent est refusé avec un message comme "backup: this schedule runs it as often as every 1 day 0 hours. Without a paid subscription the backup runs at most once a week. Choose a weekly or less frequent schedule, such as Sun 3:00, or subscribe to Catena Pro for daily and custom schedules." Une sauvegarde que vous lancez à la main avec **Sauvegarder maintenant** ne compte pas dans la limite hebdomadaire. Le lien **Référence complète de la syntaxe** ouvre la syntaxe complète.

### Outil de vérification

Dans **Maintenance** > **Horaire et étapes**, sous **Vérifier un horaire**, saisissez une expression et appuyez sur **Vérifier**. Le panneau répond "Interprété comme : `<forme normalisée>`" et donne les trois prochaines exécutions, avant tout enregistrement. Chaque tâche a aussi son propre bouton **Vérifier** et une ligne **Prochaines exécutions** en lecture seule. Une valeur vérifiée reste sur la page, marquée "Non enregistré", jusqu'à ce que vous l'enregistriez. Une expression invalide est refusée.

## Activer une tâche

1. Ouvrez l'onglet de la tâche (voir la liste en haut de cette page).
2. Dans la section de la tâche, modifiez **Horaire** si la valeur par défaut ne convient pas, et cochez **Exécuter selon cet horaire**.
3. Appuyez sur **Enregistrer les horaires**. La page confirme par "Horaires enregistrés et appliqués à ce serveur." Un refus affiche "Ce serveur n'a pas accepté l'horaire.", suivi de la raison.

L'enregistrement règle aussi le moment où le tableau de bord attend le signalement de chaque tâche : une tâche est en retard quand elle ne signale aucune exécution à son nouvel horaire plus une marge (voir [Alertes](/fr/configuration/alerts/)). Une tâche désactivée, ou que votre édition n'exécute pas, n'est jamais en retard.

Lorsqu'aucune sauvegarde n'est planifiée, la page avertit : "Aucune tâche n'est planifiée sur ce serveur, donc aucune sauvegarde ne sera faite. Activez l'horaire de sauvegarde dans l'onglet Horaire et conservation, sous Sauvegardes."

## Combien de sauvegardes conserver

Dans **Sauvegardes** > **Horaire et conservation**, sous **Combien de sauvegardes conserver**, cinq nombres déterminent ce qui survit à l'élagage. Chaque ligne est conservée indépendamment.

| Champ | Défaut |
|---|---|
| **Plus récentes** | 0 |
| **Horaires** | 24 |
| **Quotidiennes** | 7 |
| **Hebdomadaires** | 4 |
| **Mensuelles** | 6 |

Conserver les 8 plus récentes et 24 horaires avec un horaire au quart d'heure garde 8 sauvegardes sur les deux dernières heures et 22 autres sur le reste de la journée. Un zéro signifie qu'aucune n'est conservée sur cette base. Chaque nombre doit être un entier supérieur ou égal à zéro, et au moins un doit dépasser zéro : des zéros partout supprimeraient tous les instantanés à l'élagage suivant, et l'enregistrement est donc refusé. Les nombres s'appliquent même si aucune tâche n'est activée.

Les sauvegardes au-delà de ces nombres sont supprimées une fois par jour, avec la première sauvegarde après minuit dans le fuseau horaire du serveur, et avant chaque copie hors site, de sorte que le stockage non réinscriptible ne reçoit que les sauvegardes que vous conservez. D'ici là, chaque sauvegarde reste affichée et peut être restaurée.

## Lorsque l'abonnement prend fin

La sauvegarde continue de s'exécuter une fois par semaine et la veille des vulnérabilités toutes les heures. Lorsque l'horaire de sauvegarde enregistré était plus fréquent qu'hebdomadaire, ou que la sauvegarde ne s'exécutait que comme étape de la maintenance, elle s'exécute à l'heure par défaut (dimanche, 3 h) jusqu'à ce que vous enregistriez un horaire hebdomadaire ou que l'abonnement revienne. Lorsque l'horaire enregistré de la veille était plus fréquent que toutes les heures, la veille s'exécute toutes les heures. La page nomme ce que chacune exécute à la place de l'horaire enregistré. Toute autre tâche cesse de s'exécuter. Les horaires et les nombres de conservation enregistrés sont conservés, et les horaires enregistrés reviennent avec l'abonnement. Les applications, leurs données et les sauvegardes manuelles ne sont pas touchées. Le Journal et la cloche consignent le verrouillage.

## Dépannage

| Symptôme | Cause et correctif |
|---|---|
| "scheduling this lane needs an active Catena Pro licence" | La tâche demande Catena Pro ou Catena Business, et le serveur n'a pas d'abonnement actif. Vérifiez **Paramètres du serveur** > **Abonnement et soutien**. |
| "backup: this schedule runs it as often as every ..." | Sans abonnement payant, la sauvegarde s'exécute au plus une fois par semaine et la veille des vulnérabilités au plus une fois par heure. Choisissez un horaire moins fréquent, comme `Sun 3:00`, ou abonnez-vous à Catena Pro. |
| "Ce serveur exécute la sauvegarde selon ..." ou "Ce serveur exécute la veille des vulnérabilités selon ..." | L'horaire enregistré est plus fréquent que ce que permet un serveur sans abonnement payant. La ligne nomme l'horaire qui s'exécute à la place. Enregistrez un horaire hebdomadaire (sauvegarde) ou horaire (veille), ou renouvelez l'abonnement. |
| "Aucune tâche n'est planifiée sur ce serveur, donc aucune sauvegarde ne sera faite." | Aucun horaire de sauvegarde n'est activé. Activez **Sauvegarde** et enregistrez. |
| "Ce serveur n'a pas accepté l'horaire." | La raison suit le message; le plus souvent, une expression qui ne s'interprète pas. Utilisez **Vérifier**. |
| "Impossible de joindre ce serveur pour lire ou modifier l'horaire." | L'hôte n'a pas répondu; réessayez dans un instant. |
| Une tâche n'a pas démarré à l'heure réglée | L'exécution précédente était encore en cours, ou le serveur était éteint. Une exécution manquée démarre quand le serveur redémarre. |
| L'activation de **Signal de vie hors site** est refusée | L'adresse du signal de vie hors site dans **Surveillance** > **Réglages des alertes** est vide ou n'est pas une adresse web (`http://` ou `https://`). Enregistrez-la d'abord. |
