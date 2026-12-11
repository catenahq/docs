---
title: "Vulnérabilités"
description: "Où s'affichent les vulnérabilités connues sur un serveur Catena, comment elles sont repérées, signalées et corrigées, l'inventaire logiciel, et comment l'image du panneau se vérifie."
---

Un serveur signale les vulnérabilités connues (CVE publiées) à deux endroits : les logiciels des images d'applications en cours d'exécution, et les paquets du système d'exploitation de l'hôte. Les constats sont informatifs : ils n'arrêtent jamais la maintenance à eux seuls. Le moteur de mise à jour se sert des mêmes analyses pour éviter d'adopter une version qui aggrave les choses.

## Prérequis

- Chaque action est à vous de la faire à la main dans toutes les éditions : les alertes de sécurité, la [onglet Vulnérabilités](#onglet-vulnérabilités), **Vérifier maintenant** et le correctif en une étape (voir [Alertes de sécurité](#alertes-de-sécurité-toutes-les-éditions)). Catena Pro exécute les mêmes actions de lui-même, comme le fait le correctif automatique. Catena Business ajoute la reddition de comptes : la liste complète des vulnérabilités, l'inventaire logiciel et la nomenclature logicielle (SBOM) de chaque image, avec les rapports (voir la [comparaison des éditions](https://catena.run/fr/#pricing)).
- Les analyses des images et des paquets font partie de la maintenance, qui demande Catena Pro ou Catena Business (voir [Horaires](/fr/configuration/schedules/) et la [comparaison des éditions](https://catena.run/fr/#pricing)). Tant que la veille des vulnérabilités n'a pas été exécutée, la carte **Vulnérabilités connues** indique "Pas encore mesuré".
- L'analyseur est livré avec le serveur. Si l'analyse le signale absent, appuyez sur **Appliquer les paramètres enregistrés** dans **Paramètres du serveur** > **Mises à jour et configuration** (voir [Paramètres du serveur](/fr/configuration/server/)) pour le rétablir.

## Où les constats s'affichent

### Carte Vulnérabilités connues

Dans la **Vue d'ensemble**, la carte **Vulnérabilités connues** lit ce que la veille des vulnérabilités a trouvé (voir [Alertes de sécurité](#alertes-de-sécurité-toutes-les-éditions)), dans toutes les éditions. Son grand nombre est celui des applications à mettre à jour : celles dont une mise à jour proposée fait avancer une image qui porte une vulnérabilité sur laquelle la veille alerte et qui a une version corrigée. Une application a une mise à jour proposée quand sa carte en montre une : "Mise à jour disponible", ou la mise à jour que la maintenance propose pour une application ajoutée depuis un dépôt, qui fait avancer toutes les images de l'application, alors que "Mise à jour disponible" fait avancer l'image de l'adresse principale de l'application. Une application dont le dossier ou les réglages sont illisibles n'en a aucune. Le point à côté est rouge tant que des attaquants exploitent une vulnérabilité que la veille a trouvée, orange tant que la veille alerte sur une vulnérabilité, et vert sinon. Quand le grand nombre dépasse 0, la carte indique "Consultez l'onglet Applications pour trouver quelle application mettre à jour." et offre **Ouvrir les applications**. Elle ajoute "Correctif publié pour le paquet, sans mise à jour proposée pour l'instant : `<nombre>`." pour les constats d'alerte corrigés dans leur paquet qu'aucune mise à jour proposée ne fait avancer, et "Sans correctif pour l'instant : `<nombre>`." pour ceux qui n'ont pas de version corrigée; chaque vulnérabilité en alerte figure dans un seul des trois nombres. Quand le grand nombre et le premier de ces deux nombres sont tous deux à 0, elle indique "Aucune application n'a besoin d'une mise à jour pour une vulnérabilité connue." Sous "Vérifié le `<moment>`.", le lien **Toutes les vulnérabilités**. Avant la première exécution de la veille, la carte indique "Pas encore mesuré", et quand la veille n'a pas vérifié depuis un moment, elle dit depuis quand. Quand aucun courriel ne peut être envoyé, elle vous avertit de régler le courriel sortant dans **Paramètres du serveur**, sous **Courriel**.

Les nombres de vulnérabilités critiques et élevées ayant un correctif publié, issus d'une analyse Trivy de chaque image d'un conteneur en marche, figurent dans le Rapport de conformité et le Rapport mensuel (Catena Business). Un constat y signifie qu'une version corrigée existe en amont, même si l'image de l'application ne la porte pas encore. Chaque rapport liste au plus 200 constats. Le premier de chaque mois, il est archivé, et les trois dernières archives mensuelles sont conservées sur le serveur.

### Événements du Journal

Le **Journal** (**Rapports et journaux** > **Journal**) consigne les changements d'avis, pour les deux analyses :

| Événement | Source |
|---|---|
| `<nombre>` avis de sécurité signalé(s) dans les paquets de l'hôte; suivi(s) pour le prochain cycle de mise à jour. | Paquets du système d'exploitation |
| Avis de sécurité dans les paquets de l'hôte corrigés. | Paquets du système d'exploitation |
| `<nombre>` avis de sécurité signalé(s) dans les images d'application; suivi(s) pour le prochain cycle de mise à jour. | Images d'application |
| Avis de sécurité dans les images d'application corrigés. | Images d'application |
| `<application>` (`<images>`) est atteint par `<vulnérabilité>` (`<gravité>`) dans `<paquets>`; la version `<version>` ou une plus récente le corrige. | Veille des vulnérabilités |
| `<application>` (`<images>`) est atteint par `<vulnérabilité>` (`<gravité>`) dans `<paquets>`; aucun correctif n'est encore publié : limiter l'accès à `<application>` ou l'arrêter. | Veille des vulnérabilités |
| `<application>` n'est plus atteint par `<vulnérabilité>`. | Veille des vulnérabilités |
| La veille des vulnérabilités cesse d'alerter sur `<vulnérabilité>` dans `<application>` : elle ne répond plus à la règle d'alerte (exploitée, ou critique ou élevée et corrigée par une mise à jour proposée). | Veille des vulnérabilités |
| `<application>` est passé de `<version>` à `<version>` pour corriger `<vulnérabilité>`. | Correctif |
| Le correctif de `<application>` vers `<version>` contre `<vulnérabilité>` n'a pas tenu et a été annulé. | Correctif |

## Déroulement des analyses

Deux étapes de la maintenance produisent les constats :

1. **Analyse des paquets du serveur.** La liste des avis de sécurité qui touchent les paquets installés sur l'hôte.
2. **Analyse des images.** S'exécute après les mises à jour des applications, et reflète donc l'état après toute mise à jour. La base de vulnérabilités de l'analyseur est rafraîchie à chaque exécution, et la copie en cache sert si le rafraîchissement échoue.

Les deux sont informatives et n'interrompent jamais la maintenance. Seul l'échec de la sauvegarde, de sa vérification ou du contrôle d'état l'arrête (voir [Horaires](/fr/configuration/schedules/#maintenance)).

## Usage par le moteur de mise à jour

Avant la mise à jour d'une application, les versions candidates sont analysées de la même façon :

- Une version qui ajoute une nouvelle vulnérabilité élevée ou critique n'est jamais adoptée. Le moteur se rabat sur une version inférieure propre, ou la mise à jour attend.
- Une version plus récente qui supprime une vulnérabilité élevée ou critique de la version en cours est appliquée sans le délai d'attente habituel.

Les règles sur les étiquettes, les étiquettes d'application et le retour arrière se trouvent dans la page [Mises à jour](/fr/configuration/updates/).

## Que faire d'un constat

1. Ouvrez le **Journal** pour voir de quel côté vient le constat : une image d'application ou un paquet de l'hôte.
2. Pour une image d'application, une version plus récente l'élimine généralement. La maintenance applique une telle version d'elle-même, sans le délai d'attente, sauf si l'application porte l'étiquette `vps.auto-update=off` si son étiquette d'image n'est pas une étiquette de version complète, ou si elle a été modifiée hors de Catena (voir [Applications modifiées hors de Catena](/fr/configuration/updates/#applications-modifiées-hors-de-catena)). Pour une application ajoutée depuis un dépôt, le correctif est une version plus récente de l'application, et il s'arrête au niveau de mise à jour de l'application lorsque vous l'avez abaissé : au-delà de ce niveau, le correctif est proposé, le Journal en donne la raison et un administrateur le confirme (voir [Applications ajoutées depuis un dépôt](/fr/configuration/updates/#applications-ajoutées-depuis-un-dépôt)). Sinon, "Mettre à jour pour corriger." mène à son onglet **Mise à jour**, où vous la mettez à jour à la main (voir [Mettre une application à jour à la main](/fr/configuration/updates/#mettre-une-application-à-jour-à-la-main)).
3. Pour un paquet de l'hôte, les mises à jour de sécurité automatiques appliquent le correctif. Si un redémarrage est en attente, redémarrez depuis **Maintenance** > **Paquets du système** > **Redémarrer ce serveur**. **Mises à jour en attente**, sur le même onglet, liste ce qui attend.
4. Si aucune version plus récente n'existe encore, le constat demeure jusqu'à la reconstruction de l'image en amont. La prochaine analyse des images le déclare corrigé dans le Journal dès qu'il a disparu.

## Alertes de sécurité (toutes les éditions)

Votre serveur vérifie les logiciels de chaque application et service en marche à l'aide d'une base de vulnérabilités et de la liste de la CISA des vulnérabilités que des attaquants exploitent activement. Le serveur télécharge les deux comme des données et fait la vérification localement : aucune liste de vos logiciels ne le quitte. La vérification est la tâche **Veille des vulnérabilités** (voir [Horaires](/fr/configuration/schedules/)). Elle s'exécute toutes les heures dans toutes les éditions, et sans abonnement payant jamais plus souvent. Un serveur qui n'a jamais enregistré ses horaires l'exécute toutes les heures.

La veille alerte sur chaque vulnérabilité qui est :

- signalée par la CISA comme exploitée, avec ou sans version corrigée; ou
- critique ou élevée, et corrigée par une mise à jour proposée sur ce serveur : elle a une version corrigée dans une image que fait avancer la mise à jour proposée d'une application (voir [Carte Vulnérabilités connues](#carte-vulnérabilités-connues)).

Une vulnérabilité non exploitée reste silencieuse lorsqu'elle est moyenne ou faible, lorsqu'aucun correctif n'est publié, et lorsque le correctif n'existe que dans le paquet sans mise à jour proposée pour l'appliquer. Une alerte dure, quel que soit l'âge de la vulnérabilité, tant que quelque chose sur le serveur en est atteint et que la règle ci-dessus tient, et elle prend fin lorsque plus rien ne l'est. L'alerte est tenue par application, et son message liste les vulnérabilités de cette application, vingt au plus. Une vulnérabilité qui cesse de répondre à la règle, parce que la mise à jour qui la corrigeait n'est plus proposée, prend fin aussi : le **Journal** consigne que la veille n'alerte plus sur elle.

Chaque vulnérabilité sur laquelle la veille alerte figure sur la [onglet Vulnérabilités](#onglet-vulnérabilités) dans toutes les éditions.

Le message nomme chaque application atteinte et, pour chaque vulnérabilité, son identifiant, sa gravité ("exploitée" quand la CISA la signale), le paquet et sa version installée, et la version qui la corrige, "ou ultérieure", ou "aucun correctif publié". Quand une mise à jour proposée les corrige, il le dit. Une mise à jour qui est proposée après le message déclenche **Une mise à jour corrige une vulnérabilité**, quand cette alerte est activée. Mettez l'application à la version corrigée (voir [Mises à jour](/fr/configuration/updates/)) : l'alerte prend fin quand la veille ne trouve plus la vulnérabilité.

Le message va aux destinations de **Surveillance** > **Réglages des alertes** : les adresses de courriel des alertes, ou l'adresse de l'administrateur quand la liste est vide, par le courriel sortant réglé dans **Paramètres du serveur** > **Courriel** (voir [Courriel sortant](/fr/configuration/email/)), et les adresses de webhook que vous avez enregistrées. Il est désactivé tant que vous n'activez pas **Vulnérabilité dans une application**, et **Plus bas niveau de vulnérabilité signalé dans les alertes** fixe le seuil : seulement les vulnérabilités exploitées (par défaut), les exploitées et les critiques corrigées par une mise à jour proposée, ou celles-là et les élevées (voir [Alertes](/fr/configuration/alerts/)). Sans courriel sortant ni adresse de webhook, rien n'est envoyé : les constats n'apparaissent que sur la carte **Vulnérabilités connues** de la **Vue d'ensemble** et sur l'[onglet Vulnérabilités](#onglet-vulnérabilités), et quand le courriel sortant est désactivé, la carte indique "Aucun courriel ne peut être envoyé : réglez le courrier sortant dans les Paramètres du serveur, sous Courriel."

Une fois la veille exécutée, la carte **Vulnérabilités connues** de la **Vue d'ensemble** affiche ce qu'elle a trouvé, dans toutes les éditions : le nombre d'applications à mettre à jour, le moment de la dernière vérification et un lien vers la [onglet Vulnérabilités](#onglet-vulnérabilités) (voir [Carte Vulnérabilités connues](#carte-vulnérabilités-connues)).

Dans toutes les éditions, vous lancez aussi vous-même une vérification sur demande et le correctif en une étape. Catena Pro ajoute le correctif automatique, et Catena Business la liste complète et l'inventaire logiciel, décrits plus bas.

## Onglet Vulnérabilités

La veille des vulnérabilités (voir [Alertes de sécurité](#alertes-de-sécurité-toutes-les-éditions)) rafraîchit sa base de vulnérabilités lorsque celle en usage date de six heures.

Ouvrez **Sécurité** > **Vulnérabilités**. L'onglet s'ouvre sur le **Sommaire** : le moment où les résultats ont été établis, l'âge de la base de vulnérabilités et la version de la liste de la CISA en usage, les avertissements ci-dessous, **Vérifier maintenant** et **Dernier correctif**. Sans Catena Business, il s'ouvre sur la carte **La liste complète fait partie de Catena Business**, qui dit ce que contient la liste complète et porte un bouton **S'abonner**. Le réglage **Correctif automatique** et l'horaire de la veille des vulnérabilités suivent (voir [Activer la veille](#activer-la-veille) et [Correctif automatique](#correctif-automatique)). Chaque application a sa propre section, nommée d'après elle : les applications qui ont quelque chose à traiter viennent d'abord, celles qui portent une vulnérabilité exploitée en tête, chacune avec le badge **Exploitée** ou **À corriger**; les autres suivent, puis **Non vérifiés**.

La veille consigne chaque vulnérabilité critique, élevée et moyenne qu'elle trouve, et une vulnérabilité de gravité moindre seulement quand des attaquants l'exploitent.

Dans une application, **Corrigeable maintenant** liste les constats qui ont une version corrigée et qui se trouvent dans une image que la mise à jour proposée fait avancer (voir [Carte Vulnérabilités connues](#carte-vulnérabilités-connues)), chacun avec la mise à jour : "La mise à jour `<étiquette>` attend sur la page de l'application." mène à la page de l'application, où **Mise à jour** la fait avancer (voir [Mettre une application à jour à la main](/fr/configuration/updates/#mettre-une-application-à-jour-à-la-main)), et toute autre proposition indique "La mise à jour `<étiquette>` est disponible." Les autres constats qui ont une version corrigée figurent sous "Un correctif existe pour le paquet; aucune mise à jour de cette application n'est encore proposée.", ou, pour un service de l'infrastructure propre à ce serveur, "Un correctif existe pour le paquet; les mises à jour de ce serveur l'appliquent."; quand le dernier correctif n'a trouvé aucune version plus récente qui en soit exempte, ils indiquent aussi "Aucune version publiée de cette application ne la corrige encore." **Pas encore de correctif** liste les constats sans version corrigée, avec ou sans mise à jour proposée. Sans Catena Business, ces deux groupes ne listent que les constats que des attaquants exploitent et ceux sur lesquels la veille alerte; dessous, une ligne indique "Critique : `<nombre>`, élevée : `<nombre>`, moyenne : `<nombre>`" pour les autres, chaque vulnérabilité comptée une fois à sa gravité la plus élevée, puis "Passer à Catena Business pour voir les `<nombre>` vulnérabilités corrigées dans leur paquet." ou "Passer à Catena Business pour voir les `<nombre>` vulnérabilités sans correctif.", un lien vers ce qu'ajoute Catena Business. Avec Catena Business, chaque constat est listé. Chaque constat indique son paquet, sa version installée et sa version corrigée, et le moment où il a été vu pour la première fois. Une vulnérabilité que la CISA signale porte un badge "exploitée" avec les dates que fournit la CISA et, le cas échéant, un badge "rançongiciel". Une vulnérabilité sans version corrigée indique "aucun correctif publié".

Pour ouvrir l'onglet, suivez **Toutes les vulnérabilités** sur la carte **Vulnérabilités connues** de la **Vue d'ensemble**, ou dans l'onglet **Vulnérabilités** de la page propre à une application. Il exige un compte administrateur et aucun abonnement payant; la page propre à chaque application montre les mêmes listes dans son onglet **Vulnérabilités**. La carte d'une application, dans **Applications** > **Applications**, affiche aux administrateurs une ligne : un badge **Exploitée** quand des attaquants exploitent l'une de ses vulnérabilités, puis "Vulnérabilité dans cette version." (ou "Vulnérabilités dans cette version."), puis "Mettre à jour pour corriger." tant qu'une mise à jour proposée lève une alerte, un lien vers l'onglet **Mise à jour** de la page de l'application; "Aucune mise à jour proposée pour l'instant." quand un correctif existe dans le paquet et qu'aucune mise à jour ne le fait avancer; ou "Aucun correctif publié pour l'instant." La ligne elle-même ouvre la page de l'application à son onglet **Vulnérabilités**, ou cet onglet pour une application non ajoutée depuis un dépôt.

Le Sommaire indique quand les résultats ont été établis, l'âge de la base de vulnérabilités et la version de la liste de la CISA en usage. Il avertit lorsque la veille ne peut pas faire son travail : aucun analyseur installé, pas encore de base, une base de plus de 48 heures, la liste de la CISA non lue depuis plus de 7 jours, ou la liste des images en marche illisible. Des résultats non renouvelés depuis plus de 32 heures sont marqués "périmé" et n'offrent aucun correctif. Les services en marche dont l'image n'a pas encore de liste de logiciels apparaissent sous **Non vérifiés**.

### Activer la veille

La veille est la tâche planifiée **Veille des vulnérabilités**, réglée dans **Sécurité** > **Vulnérabilités** (voir [Horaires](/fr/configuration/schedules/)). Elle s'exécute à l'un de deux endroits, jamais aux deux : selon son propre horaire, ou, avec Catena Pro ou Catena Business, comme étape de la maintenance, après ses mises à jour, de sorte qu'elle n'alerte que sur ce que les mises à jour n'ont pas corrigé (voir [Choisir les étapes](/fr/configuration/schedules/#choisir-les-étapes)). Tant qu'elle ne s'exécute à aucun des deux, la page l'indique et ses résultats ne sont renouvelés que lorsqu'une vérification est lancée.

### Vérifier maintenant

Dans toutes les éditions, **Vérifier maintenant** lance la veille en arrière-plan : une base fraîche si celle en usage date de six heures, la liste de la CISA, puis la vérification de chaque application. La page en montre les résultats quelques minutes plus tard.

### Alertes

Les alertes suivent la règle des [Alertes de sécurité](#alertes-de-sécurité-toutes-les-éditions). Elles vont aux destinations réglées dans **Surveillance** > **Réglages des alertes**, pour les alertes que vous y avez activées (voir [Alertes](/fr/configuration/alerts/)).

Une seconde alerte, dans la ligne **Une tâche planifiée est en retard**, est déclenchée lorsque la veille elle-même ne peut pas vérifier : les mêmes causes que celles dont la page avertit. Elle va aux destinations réglées dans **Surveillance** > **Réglages des alertes**, quand vous avez activé cette alerte (voir [Alertes](/fr/configuration/alerts/#parcours-dune-alerte-de-service-ou-de-tâche)).

### Corriger une vulnérabilité

Le correctif est à vous de le lancer dans toutes les éditions. Il ne prend qu'une vulnérabilité que la page liste pour votre édition.

1. Dans **Vulnérabilités**, appuyez sur **Corriger** à côté de la vulnérabilité.
2. Lisez la page **Corriger une vulnérabilité**. Elle liste les services d'application atteints et ce que fait le correctif. Un correctif fait évoluer au plus 20 services; les autres restent listés pour le suivant. Les services que le correctif ne fait pas évoluer, comme ceux qui n'appartiennent à aucune application déployée sur ce serveur, sont listés à part.
3. Cochez "Je comprends que chaque service listé redémarre sur sa nouvelle version, et qu'un service dont le passage ne tient pas revient à la version qu'il exécute maintenant."
4. Appuyez sur **Corriger `<vulnérabilité>`**.

Le correctif fait passer chaque service à une version qu'une analyse sur le serveur montre exempte de la vulnérabilité, même si cette version est plus récente que le délai d'attente habituel (voir [Mises à jour](/fr/configuration/updates/#délai-dattente-et-barrière-de-vulnérabilités)) :

- Une application ajoutée depuis un dépôt passe à la version la plus récente de son dépôt qui en est exempte, une version majeure d'avance au plus.
- Tout autre service, y compris les services propres à Catena (la base de données, le mandataire, la connexion, les barrières de connexion et le tunnel), passe à la plus ancienne version que permet sa politique de mise à jour et qui en est exempte.

Avant chaque passage, le correctif copie la base de données et les données du service. Il vérifie ensuite que le serveur est en aussi bonne santé qu'avant et remet tout en place sinon, comme le fait toute mise à jour. Il analyse de nouveau la nouvelle image et lance la veille : l'alerte est donc levée dès que la vulnérabilité a disparu.

Un service exclu des mises à jour automatiques évolue aussi lorsque vous confirmez, après la copie de ses données; son étiquette reste telle quelle. Un correctif d'un service propre à Catena retient toute autre mise à jour et tout autre correctif jusqu'à sa fin. Le correctif ne fait jamais passer un service à une version hors de sa politique de mise à jour : lorsque seule une version plus récente est exempte de la vulnérabilité, rien ne bouge et la page nomme cette version. Pour un service d'application, vous pouvez alors élargir son étiquette `vps.auto-update` (voir la [référence des étiquettes](/fr/configure-apps/#mises-à-jour)) et corriger de nouveau. Pour un service propre à Catena, une alerte nomme cette version.

Une analyse trouve ce que l'analyseur sait identifier. Du code que les auteurs d'une application y ont copié peut échapper à l'analyse, et donc à cette vérification.

Le correctif se poursuit sur le serveur si vous fermez la page. **Dernier correctif**, dans la page **Vulnérabilités**, indique où en est chaque service :

| Résultat | Signification | Que faire |
|---|---|---|
| Passé de `<a>` à `<b>`. L'analyse après le passage ne trouve plus la vulnérabilité. | Le correctif a fonctionné. | Rien. |
| Passé de `<a>` à `<b>`, mais l'analyse après le passage trouve encore la vulnérabilité, ou n'a pas pu se faire : non vérifié. | Le service reste sur la nouvelle version et l'analyseur trouve encore la vulnérabilité. | Lisez la raison affichée, puis surveillez une version ultérieure. |
| Le passage n'a pas tenu et a été annulé; la version n'est plus proposée. | Le contrôle de santé a échoué et le service est revenu à sa version précédente avec ses données. | Lisez la raison affichée. |
| Le passage n'a pas pu être annulé proprement et demande une intervention. | Le retour arrière n'a pas abouti. | Consultez l'onglet **Journal** et le journal de mise à jour du serveur. |
| Non modifié : aucune version que permet sa politique de mise à jour n'est exempte de la vulnérabilité. `<version>`, au-delà de cette politique, l'est. | Seule une version plus récente en est exempte. | Pour un service d'application, changez son étiquette `vps.auto-update`, puis corrigez de nouveau. Pour un service propre à Catena, l'alerte nomme la version. |
| Non modifié : aucune version publiée plus récente que `<a>` et analysée n'est encore exempte de la vulnérabilité, ou chaque version qui en est exempte en apporte une nouvelle, élevée ou critique. | L'éditeur n'a pas encore de correctif utilisable. | Attendez une nouvelle version; l'alerte demeure. |
| Non modifié : une analyse de l'image qu'il exécute ne trouve pas la vulnérabilité. | Les résultats étaient périmés. | Appuyez sur **Vérifier maintenant**. |
| Non modifié : son étiquette l'exclut des mises à jour automatiques. | Le correctif automatique ne fait jamais évoluer un tel service. | Corrigez-le depuis cette page. |
| Non lancé : les mises à jour sont en pause sur ce serveur. | Le correctif automatique attend pendant que les mises à jour sont en pause. | Corrigez depuis cette page, qu'une pause n'arrête pas. |
| Non modifié : les images n'ont pas pu être analysées, il n'y a pas encore d'analyseur ou de base, l'application est arrêtée, l'application ou le service n'est plus déployé, les versions de son image ne peuvent pas être listées, ou le service exécute une version dans un schéma de nommage que son éditeur a abandonné. | La raison suit le message. | Corrigez la cause indiquée, appuyez sur **Vérifier maintenant**, puis corrigez de nouveau. |

### Correctif automatique

Dans **Sécurité** > **Vulnérabilités**, la case **Corriger automatiquement les vulnérabilités exploitées** choisit ce que le serveur fait face à une vulnérabilité exploitée. Appuyez sur **Enregistrer** après l'avoir changée :

- Décochée (par défaut) : une personne confirme chaque correctif, depuis cette page, dans toutes les éditions.
- Cochée : chaque fois que la veille trouve, dans un service d'application ou un service propre à Catena, une vulnérabilité que la CISA signale comme exploitée, le serveur corrige ce service comme le ferait un correctif confirmé, avec la même copie, le même contrôle de santé et le même retour arrière.

Le correctif automatique ne fait jamais évoluer un service exclu des mises à jour automatiques, et il attend pendant que les mises à jour sont en pause. Il ne s'enquiert d'un service et d'une vulnérabilité qu'une fois par jour au plus, de sorte qu'une version publiée plus tard est tout de même prise. Il exige Catena Pro, qui automatise le correctif que vous lancez vous-même dans toutes les éditions : le réglage peut s'enregistrer sans, et rien n'est corrigé tant que l'abonnement ne l'inclut pas. **Dernier correctif** indique "Lancé par le correctif automatique" pour ses exécutions.

## Inventaire logiciel (Catena Business)

**Inventaire logiciel** liste l'image de chaque service en marche avec sa nomenclature logicielle (SBOM, format CycloneDX) à télécharger, et trouve quels services portent un paquet, recherché par son nom ou sous la forme `nom@version`. Le serveur établit lui-même chaque SBOM, sans rien télécharger. Ouvrez **Sécurité** > **Inventaire logiciel**. Sans Catena Business, ni l'onglet ni le téléchargement d'une SBOM ne s'ouvrent.

- **Trouver un paquet** : saisissez un nom, par exemple `openssl`, ou `openssl@3.0.15` pour une version précise. Les résultats listent chaque paquet correspondant, sa version et les services qui l'exécutent. Seules les premières correspondances sont listées; un nom plus long resserre la recherche.
- **Images en service** : chaque service avec son application, son image, son nombre de paquets et une SBOM à télécharger, pour un auditeur ou un autre analyseur. Une image sans SBOM indique pourquoi.

La liste est vide tant que la veille ou la maintenance n'a pas listé les images.

## Vérifier l'image du panneau

Le panneau de contrôle tourne à partir d'une image publique, `ghcr.io/catenahq/catena-admin`, téléchargée sans identifiants. Chaque version est publiée dans cet ordre, et l'étiquette de version ainsi que `latest` ne sont ajoutées qu'à la fin, de sorte qu'aucune étiquette qu'un serveur résout ne pointe vers une image qui a échoué à une étape :

1. L'image est construite pour x86_64 et poussée sous une étiquette de commit.
2. Le condensat exact de l'image est analysé avec Trivy aux gravités élevée et critique, constats corrigeables seulement. Un constat fait échouer la publication.
3. Une nomenclature logicielle (SBOM) au format CycloneDX est générée à partir de ce condensat.
4. L'image est signée par une signature Sigstore sans clé, liée à l'identité du flux de publication et consignée dans le journal public Rekor. La SBOM est jointe à l'image sous forme d'attestation signée.
5. L'étiquette de version et `latest` sont pointées vers ce même condensat.

Le flux de publication construit aussi le binaire du panneau deux fois et échoue si les deux constructions diffèrent.

Pour analyser l'image publiée avec n'importe quel analyseur, résolvez le condensat d'une étiquette de version, puis analysez le condensat. Avec Trivy, ajoutez `--skip-version-check` et `--disable-telemetry` pour que l'analyse ne fasse aucun rapport au fabricant de l'analyseur :

```sh
docker buildx imagetools inspect ghcr.io/catenahq/catena-admin:<etiquette> --format '{{.Manifest.Digest}}'
trivy image --skip-version-check --disable-telemetry ghcr.io/catenahq/catena-admin@sha256:<condensat>
```

Pour vérifier la signature et lire la SBOM avec `cosign` :

```sh
IMAGE=ghcr.io/catenahq/catena-admin@sha256:<condensat>
cosign verify "$IMAGE" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  --certificate-identity-regexp '^https://github.com/catenahq/catena-admin/\.github/workflows/publish-image\.yml@refs/tags/v'
cosign verify-attestation --type cyclonedx "$IMAGE" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  --certificate-identity-regexp '^https://github.com/catenahq/catena-admin/\.github/workflows/publish-image\.yml@refs/tags/v'
```

Les signalements de sécurité vont à security@catena.run.

## Dépannage

| Symptôme | Cause et correctif |
|---|---|
| La carte indique "Pas encore mesuré" | La veille des vulnérabilités n'a pas été exécutée : activez-la dans **Sécurité** > **Vulnérabilités** (voir [Activer la veille](#activer-la-veille)), ou appuyez sur **Vérifier maintenant**. |
| Une ligne indique "Passer à Catena Business pour voir ..." | Sans Catena Business, la page liste les vulnérabilités que des attaquants exploitent et celles qu'une mise à jour proposée corrige, et compte les autres. Abonnez-vous à Catena Business pour toutes les lister, ou mettez l'application à jour pour les éliminer. |
| Un constat demeure après une mise à jour | Les responsables de l'image n'ont pas publié de reconstruction corrigée, ou l'application est retenue par son étiquette d'application ou d'image. Voir les étapes ci-dessus. |
| Les chiffres diffèrent d'un autre analyseur | La page liste les constats critiques, élevés et moyens, et la carte **Vulnérabilités connues** ne compte que ceux sur lesquels la veille alerte, sur les images des conteneurs en marche. |
