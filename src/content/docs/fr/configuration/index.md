---
title: "Vue d'ensemble de la configuration"
description: "Où se trouve chaque réglage dans le panneau d'administration, comment fonctionne un enregistrement et dans quel ordre un nouveau serveur se configure."
---

Un serveur fraîchement installé ne demande que la façon de l'atteindre. Vous réglez ensuite le domaine, Cloudflare, les sauvegardes, le courriel, le réseau privé et le reste dans le panneau d'administration, dans l'onglet qui contient chacun d'eux.

## Où se trouvent les réglages

Les réglages se trouvent dans le menu de gauche du panneau d'administration, que seuls les administrateurs voient, et chaque zone du menu s'ouvre sur des onglets. Vous ouvrez le panneau à l'adresse :

- `https://dash.yourdomain.com` une fois que vous avez appliqué un domaine;
- `http://localhost:9010` avant cela, par le transfert de port SSH que l'installateur garde ouvert (ou rouvre avec `uvx catena-installer connect --inventory <nom>`). Sans l'installateur, le transfert se fait ainsi :

```bash
ssh -N -L 9010:127.0.0.1:9010 -L 9000:127.0.0.1:9000 panel@<adresse-du-serveur>
```

Connectez-vous avec le courriel de l'administrateur et le mot de passe administrateur affiché une seule fois à l'installation. Voir [Installation](/fr/installation/).

Chaque réglage se trouve dans l'onglet de ce qu'il gouverne :

| Zone du menu > onglet | Réglages qu'il contient |
|---|---|
| **Paramètres du serveur** > **Domaine** | Le jeton Cloudflare et le domaine, les sous-domaines des applications d'infrastructure, les autres domaines, le redémarrage du tunnel |
| **Paramètres du serveur** > **Courriel** | Le courriel sortant |
| **Paramètres du serveur** > **Heure et langue** | Le fuseau horaire et les paramètres régionaux |
| **Paramètres du serveur** > **Partage de stockage** | Le compte du partage de stockage de masse |
| **Paramètres du serveur** > **Mises à jour et configuration** | La version du panneau de contrôle, la configuration du serveur et leurs horaires |
| **Paramètres du serveur** > **Abonnement et soutien** | La clé d'abonnement, les rapports d'erreurs au soutien de Catena |
| **Sécurité** > **Connexion** | L'exigence de connexion |
| **Sécurité** > **Réseau privé et SSH** | Le réseau privé et le SSH public |
| **Sécurité** > **Vulnérabilités** | Le correctif automatique et l'horaire de la veille des vulnérabilités |
| **Sauvegardes** > **Destination** | Le dépôt de sauvegarde et ses clés, le mot de passe de sauvegarde |
| **Sauvegardes** > **Horaire et conservation** | Les horaires de la sauvegarde, de la vérification du dépôt de sauvegarde et du test de restauration, et le nombre de sauvegardes conservées |
| **Sauvegardes** > **Copies hors site** | Les copies hors site et leur horaire |
| **Sauvegardes** > **Trousse de reprise** | La trousse de reprise après sinistre |
| **Maintenance** > **Horaire et étapes** | L'horaire et les étapes de la maintenance |
| **Surveillance** > **Réglages des alertes** | Les alertes, les adresses de webhook, le signal de vie hors site et son horaire |
| **Surveillance** > **Disponibilité** | Les autres adresses que la vérification de disponibilité surveille |

La barre du haut contient un interrupteur **Avancé**, désactivé par défaut, à côté des boutons de langue et de thème. Activez-le pour afficher les outils qui servent à empaqueter et à diagnostiquer les applications : **Dépôts** et **Vérificateur Compose** dans **Applications**, **Journaux** dans la page de chaque application, le bouton qui ouvre le fichier de réglages d'une application et la carte de la console de connexion dans **Applications** > **Applications**. L'interrupteur est conservé dans ce navigateur seulement, et chacune de ces pages s'ouvre toujours par son adresse quand il est désactivé.

## Comment fonctionne un enregistrement

- Un onglet affiche ses sections l'une sous l'autre, chacune dans sa propre carte.
- Une section dont l'étiquette est **En attente**, **Non vérifié** ou **Échec** porte en haut un court indice qui dit la prochaine action. Le bouton de fermeture, à son extrémité, le cache dans ce navigateur; il réapparaît si l'état de la section change.
- La page vérifie d'elle-même les valeurs enregistrées à son ouverture, pour chaque section utilisée dont les valeurs actuelles n'ont aucune vérification réussie au dossier. **Domaine** lit les domaines que le jeton Cloudflare atteint, **Dépôt de sauvegarde** en liste le contenu, et **Courriel sortant** ouvre une session sans rien envoyer. L'étiquette indique **Vérification** jusqu'à la réponse, puis **Appliqué**, ou **Échec** avec la raison dans son infobulle. Un serveur qui ne répond pas la laisse **Non vérifié**. Une vérification réussie vaut tant que les valeurs ne changent pas : les visites suivantes relisent la réponse, et enregistrer de nouvelles valeurs demande une nouvelle vérification.
- **Tunnel d'accès administrateur** et **Alertes** ne sont vérifiés que par leurs boutons **Tester**, car leur vérification crée une clé de courte durée chez le fournisseur ou appelle le moniteur externe. Tant que le bouton n'a pas été utilisé, leur étiquette est le **Non vérifié** gris. Une section indique **En attente** seulement pour un changement qui lui est propre et que le serveur n'a pas encore appliqué. **Trousse de reprise après sinistre** indique **À faire** tant que vous n'avez pas affiché ses clés une fois. Une section que seule une exécution de la configuration du serveur applique (Sous-domaines des applications d'infrastructure, Exigences de connexion, Fuseau horaire et paramètres régionaux) indique **En attente** depuis son enregistrement jusqu'à ce qu'une exécution lancée après l'enregistrement l'ait appliquée, puis **Appliqué**; une exécution lancée pour une autre section ne la garde pas **En attente**.
- Une section qui ne contient rien indique **Par défaut** en gris quand elle a une valeur par défaut, et **Non défini** en gris sinon. Une section que la vérification du serveur lui-même a jugée en **Échec** après une exécution le dit dans son indice, qui renvoie à **Configuration du serveur** pour l'étape et son journal. Quand cette vérification ne juge aucune section en particulier, toutes les sections enregistrées depuis la dernière bonne exécution indiquent **Échec**.
- Une section qui fait partie de Catena Pro ou de Catena Business (**Vulnérabilités**, **Copies hors site**) porte un badge **Pro** ou **Business** à côté de son nom, dans la carte et dans la section. Dans **Alertes**, le badge se trouve à côté de **Adresse du signal de vie hors site**, la seule partie de Catena Pro. Le badge est gris tant que l'abonnement n'inclut pas la section, et le sélectionner ouvre la page qui explique l'édition; il devient vert dès que l'abonnement inclut la section, qui affiche alors aussi son badge de vérification lorsqu'elle est utilisée.
- Chaque section est un formulaire distinct, avec son propre bouton. Enregistrer une section ne touche jamais une autre.
- La réponse à un bouton s'affiche juste sous ce bouton, et la page reste là où vous êtes. Lorsque la réponse ne doit pas passer inaperçue, un avis en haut de la page y renvoie : un secret affiché une seule fois (le mot de passe de sauvegarde, les clés de reprise après sinistre) et un enregistrement refusé qui laisse une étape de configuration à faire (domaine, dépôt et mot de passe de sauvegarde, courriel sortant).
- Les pages se mettent à jour d'elles-mêmes quand quelque chose change sur le serveur, y compris un travail que lance un autre administrateur ou [la maintenance](/fr/configuration/schedules/), sans rechargement : les boutons d'une application deviennent indisponibles pendant qu'elle change et reviennent quand le changement se termine. La cloche intitulée **Alertes et travaux en cours**, dans la barre du haut, que seuls les administrateurs voient, regroupe ce qui demande votre attention et les travaux en cours. Son nombre compte les deux, et sa couleur est celle du plus grave : rouge pour une erreur, or pour un avertissement, bleu pour une information ou un travail en cours. Sélectionnez-la pour ouvrir la liste. Sous **À traiter**, chaque alerte dit ce qui ne va pas, avec sa gravité, renvoie à l'endroit qui le corrige et quitte la liste une fois cela fait. La liste contient aussi chaque alerte que le serveur suit pour ses courriels et ses webhooks, même celle dont le courriel est désactivé; **Toutes les alertes** ouvre **Surveillance** > **Alertes**. Une nouvelle erreur fait pulser le nombre une fois. Sous les alertes, chaque tâche indique son état (**En cours**, un état d'attente, **Terminée** ou **Échouée**) et le moment où elle a commencé ou pris fin. Sélectionnez une tâche pour ouvrir la page qui en montre le déroulement. Une tâche terminée ou échouée reste dans la liste dix minutes. Quand la connexion en direct tombe, la barre du haut indique "Mises à jour en direct suspendues, reconnexion en cours" et la page se met à jour à son retour. Un onglet dont les mises à jour en direct sont passées à un onglet plus récent indique "Les mises à jour en direct sont en pause dans cet onglet. Cliquez n'importe où pour reprendre." Les jauges de ressources de **Vue d'ensemble** se rafraîchissent toutes les 30 secondes.
- Chaque valeur est stockée sur le serveur et fait partie de chaque sauvegarde.
- Un champ laissé vide conserve la valeur stockée. Saisir une valeur la remplace. Un secret déjà stocké porte l'étiquette **défini** et n'est jamais réaffiché; les champs obligatoires portent l'étiquette **requis**.
- Une valeur que la section ne peut pas accepter est refusée en bloc : "Rien n'a été enregistré. Corrigez les champs signalés ci-dessous."
- Les sections qui se terminent par **Enregistrer et appliquer** (Sous-domaines des applications d'infrastructure, Courriel sortant, Exigences de connexion, Fuseau horaire et paramètres régionaux) appliquent aussitôt les paramètres enregistrés. La note sous le bouton indique : "L'enregistrement applique ces réglages immédiatement : les services qui les utilisent redémarrent et sont brièvement indisponibles." Le déroulement s'affiche dans la section enregistrée.
- Les autres sections ont leur propre action : **Appliquer** pour **Domaine**, la jonction pour **Tunnel d'accès administrateur**, et un simple **Enregistrer** pour le reste. Les valeurs de sauvegarde sont lues par la sauvegarde elle-même et n'exigent aucun redémarrage.
- Si le serveur applique déjà ses paramètres, la section l'indique : "Enregistré. Le serveur applique déjà ses paramètres, et appliquera ce changement dès que cette opération sera terminée. Le déroulement s'affiche ci-dessous." Le serveur applique les valeurs enregistrées lors d'une exécution de plus, juste après celle en cours; il n'y a rien à refaire.
- Si l'application ne peut ni démarrer ni être mise en file, la section l'indique : "Enregistré, mais l'application n'a pas démarré, sans doute parce que le serveur applique déjà ses paramètres. Appliquez les paramètres enregistrés dans Paramètres du serveur, sous Mises à jour et configuration, une fois cette opération terminée." Appuyez sur **Appliquer les paramètres enregistrés** dans **Paramètres du serveur** > **Mises à jour et configuration** une fois l'autre opération terminée pour appliquer les valeurs enregistrées. Voir [Paramètres du serveur](/fr/configuration/server/).

## Ordre de la première configuration

L'ordre ci-dessous évite les impasses : chaque étape s'appuie sur les précédentes. Le domaine, les sauvegardes, l'horaire des sauvegardes et la trousse de reprise après sinistre sont les étapes obligatoires.

1. [Abonnement](/fr/configuration/subscription/), si vous avez acheté une clé Catena Pro ou Catena Business. Enregistrer la clé en premier permet aux étapes suivantes d'utiliser ce qu'elle débloque, comme les horaires plus fréquents et les domaines supplémentaires.
2. [Domaine et Cloudflare](/fr/configuration/domain/) : le jeton d'API Cloudflare, le domaine, puis **Appliquer**. Tant que vous ne l'avez pas faite, le serveur fonctionne sans adresses publiques.
3. [Sauvegardes et stockage S3](/fr/configuration/backups/) : le dépôt et ses clés, puis **Générer le mot de passe de chiffrement des sauvegardes**, puis la trousse de reprise après sinistre à conserver dans un gestionnaire de mots de passe.
4. [Horaires](/fr/configuration/schedules/) : l'activation de l'horaire de sauvegarde dans **Sauvegardes** > **Horaire et conservation**, au plus une fois par semaine dans toutes les éditions, et les autres horaires, dont la maintenance (Catena Pro ou Catena Business).
5. [Courriel sortant](/fr/configuration/email/) : le service de courriel utilisé pour les réinitialisations de mot de passe, les invitations et les alertes.
6. [Accès administrateur et réseau privé](/fr/configuration/admin-access/) : le réseau privé, puis éventuellement **Fermer le SSH sur le port public 22**.
7. [Alertes](/fr/configuration/alerts/) : l'adresse du signal de vie hors site et les canaux de notification.
8. [Connexion et personnes](/fr/configuration/sign-in-and-people/) : l'exigence du deuxième facteur et les comptes.
9. [Paramètres du serveur](/fr/configuration/server/) : fuseau horaire, paramètres régionaux et application manuelle des paramètres enregistrés.

## Autres pages de configuration

- [Mises à jour](/fr/configuration/updates/) : la version du panneau de contrôle et la mise à jour des applications.
- [Vulnérabilités](/fr/configuration/vulnerabilities/) : les alertes de sécurité que toutes les éditions reçoivent, ce qui est analysé et comment les constats s'affichent.
- [Restauration et migration](/fr/configuration/restore-and-migrate/) : restaurer depuis une sauvegarde et migrer vers un autre serveur.
- [Configurer une application pour Catena](/fr/configure-apps/) : raccorder une application à la connexion et au tableau de bord.

## Panneaux payants

Certains panneaux exigent Catena Pro ou Catena Business. Un panneau que l'abonnement ne comprend pas reste dans le menu, grisé avec un cadenas après son nom, et ouvre une courte explication. Les éditions sont comparées sur [catena.run](https://catena.run/fr/#pricing).
