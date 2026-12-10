---
title: "Abonnement"
description: "Enregistrer votre clé d'abonnement Polar, le sens de chaque état, le transfert d'une clé entre serveurs, et ce qui se verrouille ou continue de fonctionner à la fin de votre abonnement."
---

Catena Communauté est gratuit et n'exige aucune clé. Catena Pro et Catena Business débloquent des fonctions supplémentaires du panneau d'administration grâce à une clé d'abonnement vendue par Polar. Vous enregistrez la clé dans **Paramètres du serveur** > **Abonnement et soutien**. Avec Catena Communauté, vous faites chaque action à la main, Catena Pro exécute les mêmes actions de lui-même, et Catena Business ajoute la reddition de comptes : listes complètes, inventaire logiciel, SBOM, exportations et rapports. Les éditions sont comparées sur [catena.run](https://catena.run/fr/#pricing).

## Prérequis

- Une clé d'abonnement de Polar. Une commande passée avec **S'abonner à Catena Pro** ou **S'abonner à Catena Business** dans **Paramètres du serveur** > **Abonnement et soutien**, ou dans la section des prix de [catena.run](https://catena.run/fr/#pricing), vous en donne une.
- Le serveur doit pouvoir joindre Polar en HTTPS.

## Enregistrer la clé

1. Ouvrez **Paramètres du serveur** > **Abonnement et soutien**.
2. Collez la clé dans **Clé d'abonnement** et appuyez sur **Enregistrer**.

La clé est stockée sur le serveur et n'est jamais réaffichée. La section montre alors :

| Ligne | Contenu |
|---|---|
| **Clé enregistrée** | Une courte empreinte de la clé et le nom du titulaire de la licence. |
| **Édition** | Catena Communauté, Catena Pro ou Catena Business. |
| **État** | L'une des phrases ci-dessous. |
| **Activation sans réponse** | Affichée seulement quand une activation envoyée à Polar est restée sans réponse : Polar peut détenir pour ce serveur une activation dont le serveur n'a jamais eu connaissance (voir [Dépannage](#dépannage)). |
| **Dernière erreur** | La raison, quand la dernière vérification n'a obtenu aucune réponse de Polar ou que les fichiers du serveur n'ont pu être lus. |

Un champ vide conserve la clé enregistrée. Une clé nouvelle ou renouvelée prend effet dès son enregistrement, sans attendre la vérification horaire. L'enregistrement interroge Polar aussitôt (la requête cesse d'attendre après 60 secondes) et donne l'un de quatre résultats :

- "Enregistrée. Polar a confirmé la clé sur ce serveur."
- "Enregistrée. Polar était injoignable pour vérifier la clé ; le serveur réessaie toutes les heures."
- "Enregistrée. La clé ne débloque aucune fonction payante sur ce serveur ; la raison figure ci-dessous."
- "Enregistrée. La vérification auprès de Polar n'a pas abouti ; le serveur réessaie toutes les heures."

La section renvoie aussi à **Gérer l'abonnement dans le portail client de Polar**, où vous gérez la clé elle-même et les activations par serveur.

Tant que le serveur n'a aucune clé, ou que Polar ne l'accorde pas (les états Aucune clé et Non accordée ci-dessous), la section affiche aussi **S'abonner à Catena Pro** et **S'abonner à Catena Business**. Chaque bouton ouvre le paiement Polar de cette édition dans un nouvel onglet, dans la langue du panneau. La commande vous donne une clé d'abonnement : collez-la dans **Clé d'abonnement**, dans cette même section, puis appuyez sur **Enregistrer**. Les autres états n'affichent aucun bouton d'abonnement, car la clé qu'ils nomment appartient à un abonnement que vous avez déjà.

## Une clé, un serveur

Une clé n'est active que sur un serveur à la fois. L'activation est liée à l'identité matérielle de la machine (son UUID matériel, ou l'identifiant de machine à défaut). Un clone du serveur, ou une restauration sur un autre matériel, compte comme un autre serveur et est refusé tant que la place de la clé est prise.

Pour déplacer une clé vers un autre serveur :

1. Libérez la place tenue par l'ancien serveur dans le portail client.
2. Enregistrez la clé sur le nouveau serveur, dans **Paramètres du serveur** > **Abonnement et soutien**.

L'ancien serveur l'apprend à sa prochaine vérification horaire : son état devient la phrase "Polar n'accorde pas cette clé" ci-dessous et ses fonctions payantes se verrouillent. Un déplacement fait avec [Restauration et migration](/fr/configuration/restore-and-migrate/) libère automatiquement l'ancienne place et active la clé sur le nouveau serveur.

Une restauration du serveur entier sur une nouvelle machine vérifie la clé à sa fin, par la même vérification que la vérification horaire : la nouvelle machine prend la place de la clé dès la fin de la restauration, sans attente et sans ressaisir la clé. Si l'ancien serveur tient encore la place, Polar refuse la nouvelle machine : libérez la place dans le portail client, puis enregistrez de nouveau la clé.

## La vérification horaire et le délai de grâce

Chaque serveur interroge Polar au sujet de sa clé une fois par heure, à un décalage fixe qui lui est propre dans l'heure. Un serveur sans clé enregistrée ne demande rien. Entre deux vérifications, les fonctions suivent la dernière réponse, sans réseau.

- Quand Polar refuse la clé, les fonctions payantes se verrouillent aussitôt.
- Quand Polar est injoignable (panne réseau, erreur côté Polar ou limite de débit), les fonctions payantes restent activées pendant 48 heures après la dernière confirmation. Passé ce délai, elles se verrouillent jusqu'à ce que Polar réponde de nouveau.

## Phrases d'état

La ligne **État** affiche l'une de ces phrases. Le texte entre accolades est remplacé par une date.

| Situation | Phrase | Que faire |
|---|---|---|
| Aucune clé | "Aucune clé d'abonnement n'est enregistrée. Les fonctions payantes sont désactivées." | Enregistrez une clé si vous voulez les fonctions payantes, ou appuyez sur **S'abonner à Catena Pro** ou **S'abonner à Catena Business** pour en obtenir une. |
| En attente | "La clé est enregistrée et Polar n'a pas encore répondu à son sujet pour ce serveur. Les fonctions payantes restent désactivées jusqu'à sa réponse ; le serveur la demande toutes les heures, et l'enregistrement de la clé la demande aussitôt." | Attendez la prochaine vérification, ou enregistrez de nouveau la clé pour la demander aussitôt. |
| Active | "Active. Polar a confirmé la clé sur ce serveur pour la dernière fois le {date}." | Rien. |
| Délai de grâce | "Active pendant le délai de grâce : Polar est injoignable depuis le {date}. Les fonctions payantes restent activées jusqu'au {date}, et le serveur continue de vérifier toutes les heures." | Vérifiez le réseau sortant et le DNS du serveur. |
| Non accordée | "Polar n'accorde pas cette clé sur ce serveur : l'abonnement a été annulé ou n'a pas été renouvelé, la clé a été révoquée ou remplacée, ou l'activation de ce serveur a été libérée dans le portail client. Les fonctions payantes sont désactivées. Une fois l'abonnement actif, l'enregistrement de la clé l'active de nouveau ici." | Renouvelez l'abonnement (**S'abonner à Catena Pro** ou **S'abonner à Catena Business** ouvre une nouvelle commande), ou enregistrez de nouveau la clé une fois l'abonnement actif. |
| Refusée | "Polar a refusé d'activer cette clé sur ce serveur : elle est active sur un autre serveur (une clé n'est active que sur un serveur à la fois), ou elle est révoquée, désactivée ou expirée. Libérer l'autre activation dans le portail client de Polar, puis enregistrer de nouveau la clé ici, l'active sur ce serveur." | Libérez l'autre activation dans le portail, puis enregistrez de nouveau la clé. |
| Aucune édition connue | "Polar accorde cette clé, mais elle n'appartient à aucune édition de Catena connue de ce panneau. Les fonctions payantes sont désactivées." | Vérifiez dans le portail pour quel produit la clé a été émise. |
| Injoignable | "Polar est injoignable depuis le {date}, au-delà du délai de grâce de 48 heures. Les fonctions payantes sont désactivées jusqu'à ce que Polar réponde de nouveau ; le serveur continue de vérifier toutes les heures." | Rétablissez l'accès sortant vers Polar; les fonctions reviennent à la première vérification réussie. |
| Horloge en retard | "L'horloge de ce serveur est en retard sur la date de sa dernière vérification de licence. Les fonctions payantes sont désactivées jusqu'à ce que l'heure soit de nouveau juste ; l'enregistrement de la clé les déverrouille alors aussitôt." | Corrigez l'horloge du serveur, puis enregistrez la clé. |

## Ce qui se verrouille à la fin d'un abonnement, et ce qui ne se verrouille jamais

Quand Polar cesse d'accorder la clé, ou que le délai de grâce est écoulé :

- Les panneaux payants que l'abonnement ne comprend plus restent à leur place dans le menu de gauche, grisés, avec un cadenas après leur nom. Chacun ouvre une explication de la fonction, de l'édition qui la comprend et un bouton **S'abonner**.
- Tous les horaires sont désactivés, puisque l'activation d'un horaire exige une édition payante, sauf deux : la sauvegarde continue de s'exécuter une fois par semaine et la veille des vulnérabilités toutes les heures, à l'heure par défaut de la sauvegarde et à l'exécution horaire de la veille quand l'horaire enregistré était plus fréquent (voir [Lorsque l'abonnement prend fin](/fr/configuration/schedules/#lorsque-labonnement-prend-fin)). Les choix enregistrés sont conservés et reviennent avec l'abonnement.
- Les actions payantes sont refusées, et les domaines supplémentaires au-delà du domaine principal cessent d'être servis (ils restent enregistrés).
- Un avertissement dans la cloche de la barre du haut de chaque page d'administration renvoie aux **Paramètres du serveur**, sous **Abonnement et soutien**, pour la raison, une entrée s'ajoute au **Journal**, et un courriel part vers votre adresse d'administrateur par le service de courriel configuré (en anglais puis en français). Sans service de courriel, l'avertissement et l'entrée du journal sont les seuls avis. Voir [Courriel sortant](/fr/configuration/email/).

Ce qui ne se verrouille jamais : les applications et leurs données, la sauvegarde hebdomadaire, les alertes de sécurité, une vérification sur demande et le correctif d'urgence que vous lancez vous-même (voir [Vulnérabilités](/fr/configuration/vulnerabilities/)), les rapports d'erreurs (voir [Alertes](/fr/configuration/alerts/#envoyer-des-rapports-derreurs-au-soutien-de-catena)), les sauvegardes manuelles, les restaurations du serveur entier, les mises à jour lancées à la main, l'authentification unique et la supervision. Une clé absente, refusée ou non confirmée laisse le serveur sur Catena Communauté et n'empêche jamais une installation ni l'accès aux données.

## Dépannage

- L'état reste "En attente" : vérifiez que le serveur joint Polar en HTTPS, puis enregistrez de nouveau la clé pour la demander aussitôt.
- "Refusée" juste après une reconstruction ou une restauration : la nouvelle machine est un autre serveur aux yeux de Polar et l'ancien serveur tient encore la place. Libérez l'ancienne activation dans le portail client, puis enregistrez de nouveau la clé.
- Un panneau reste grisé après l'enregistrement : l'édition enregistrée ne le comprend pas. La ligne **Édition** indique ce que la clé accorde.
- Une ligne **Activation sans réponse** s'affiche : une activation a atteint Polar mais sa réponse s'est perdue, de sorte que Polar peut tenir la place de ce serveur pour prise sans que le serveur le sache. Libérez l'activation de ce serveur, nommée d'après son domaine, dans le portail client de Polar, puis enregistrez de nouveau la clé.
