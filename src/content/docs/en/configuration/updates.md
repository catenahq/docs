---
title: "Updates"
description: "What a Catena server updates on its own, what needs a decision, and how an update is gated, rolled back and recorded."
---

A Catena server has five layers that each update their own way: the operating system, the control panel, the Docker engine, Catena's own services and the applications. This page lists what moves on its own, what needs a click, and what Catena Pro adds.

| Layer | How it updates | Edition |
|---|---|---|
| Operating system | Security updates apply automatically; the restart is a decision. | All |
| Control panel | **Update this panel**, or the **Control panel updates** job. | Button: all. Job: Catena Pro or Catena Business |
| Docker engine | The control panel update moves it to the version the release carries; the maintenance also moves it within the current major version (see [Docker engine](#docker-engine)). | Control panel update: all. Maintenance step: Catena Pro or Catena Business |
| Catena's own services | Patch releases by the maintenance; newer versions arrive with a control panel update (see [Catena's own services](#catenas-own-services)). | Catena Pro or Catena Business |
| Applications | The maintenance, behind a waiting period, a vulnerability check and a rollback; an app added from a repository also updates by hand from its page (see [Update an app by hand](#update-an-app-by-hand)). | Maintenance: Catena Pro or Catena Business. By hand: all |

On Community, the maintenance updates no application; you update an app added from a repository by hand (see [Community: applications](#community-applications)). The [edition comparison](https://catena.run/en/#pricing) lists the editions.

## Operating system

Debian's automatic security updates run on every server, in every edition. They cover the security suite, stable updates, point releases and the private-network client's own repository. They never restart the server by themselves.

A restart is needed when an update replaces something that is already running. The server is asked whether one is due when a page loads, and the answer is kept for 30 seconds, so the alert and the card clear soon after a restart. While one is due, the bell in the top bar of every admin page lists the warning "Server updates need a restart to apply.", which links to the **Restart** card of **Maintenance** > **System packages**. That card offers **Restart now** and lists what asked for it and which services still run on replaced libraries. When the server does not answer, that card reads "Unknown: this server did not answer the restart check. Reload the page in a minute to ask again."

To restart:

1. Open **Maintenance** > **System packages**, to the **Restart** card.
2. Tick "I understand this stops every application on this server for about a minute."
3. Press **Restart this server**.

When the maintenance and its **Restart** step are on, its last step restarts the server when one is due and then checks that every service came back. The **Restart** card reports "Last restart by the maintenance" and its outcome, and the Log records it. Restarting is otherwise left to you because the downtime is a decision.

On **Maintenance** > **System packages**, **Pending updates** lists what is waiting and **Automatic upgrade log** shows what the automatic updates did.

## Control panel version

Open **Server settings** > **Updates and configuration**, to the **Control panel version** section.

1. **Running now** shows the version the server runs.
2. Pick the target under **Version to install**. The list holds the published versions of this same panel. When the list cannot be fetched, the field becomes a text box and you type the version (for example `v1.2.3`); only a version of this same panel is accepted.
3. Tick "I understand the panel restarts, and every application restarts for about a minute if Docker changes version."
4. Press **Update this panel**.

The section follows the update through Downloading, Installing, Restarting, Checking health, Applying its configuration, Checking the services and Moving the container engine; applications restart for about a minute. While it downloads, the section shows the layers done and the MiB downloaded, refreshed every 5 seconds. The panel is unreachable for about a minute while it restarts and returns on its own; the update continues on the server even if you close the page. Everything else keeps running, until the update moves Docker to the version the release carries: every application then restarts for about a minute (see [Docker engine](#docker-engine)).

An update brings the newer versions of Catena's own services that were tested together with it (see [Catena's own services](#catenas-own-services)). It checks the server's health again after applying its configuration, and one that makes the server less healthy than before is put back automatically, along with the data copied for it (see [Rollback and quarantine](#rollback-and-quarantine)). The section then reads "The last attempt did not finish. This server put the previous version back and is running normally on it, one version behind." with the server's log of the attempt folded below.

The button works in every edition. The **Control panel updates** job, set on the same tab (see [Schedules](/en/configuration/schedules/); Catena Pro or Catena Business), does the same on a schedule, through the same checks.

### When the panel cannot update itself

If the panel is unavailable or its update cannot run, run the install command again from your admin computer with the target release (see [Installation](/en/installation/)):

```sh
uvx catena-installer install --inventory <name> --release v1.2.3
```

The server moves to that release with that release's own code, the same end state as the panel update. After you have closed public SSH, add `--address <tailnet-ip>` for that run. Without `--release` the command re-applies the release the server already records.

## Docker engine

Docker follows the Catena release. In every edition, the [control panel update](#control-panel-version) moves Docker to the version the release carries once the update has applied the server's configuration and passed its checks. Every application restarts for about a minute during the move. The server then checks that every service came back, and puts the previous Docker version back if one did not. A move that does not hold never undoes the control panel update: the panel stays on its new version and the server runs normally.

A release that carries a new major version of Docker moves Docker across it too.

On Catena Pro and Catena Business, the **Docker engine upgrade** step of the maintenance (see [Choosing the steps](/en/configuration/schedules/#choosing-the-steps)) moves Docker the same way within the current major version.

## Catena's own services

Catena's own services are the sign-in service, the reverse proxy, the monitoring services, the shared database and the helpers of the server dashboard.

- **Patch releases, by themselves.** On Catena Pro and Catena Business, the maintenance moves each of them to its newest patch release. For the shared database, a minor release counts as a patch.
- **Newer minor and major versions, with a control panel update.** They arrive only with a control panel update (see [Control panel version](#control-panel-version)), after they were tested together before release. The control panel's own update takes any newer version.
- **The tunnel connector.** It is the one exception: after the waiting period and the vulnerability check, it takes any newer release by itself. The move stands only once the new connector reconnects to Cloudflare; otherwise the server puts the previous one back by itself.

The **Monitoring** card of the **Overview** names each of them that stops answering (see [Monitoring and alerts](/en/features/monitoring-alerts/)).

A service that keeps data has it copied before it moves, and put back if the move rolls back (see [Rollback and quarantine](#rollback-and-quarantine)).

## Applications (Catena Pro)

The maintenance updates every application listed in **Apps** > **Applications**, and Catena's own services as described in [Catena's own services](#catenas-own-services). It first takes a backup and verifies it, and stops before any update if that fails, unless you left the backup step out (see [Schedules](/en/configuration/schedules/#maintenance)). You can leave out any step, and Catena warns when the combination is unsafe (see [Choosing the steps](/en/configuration/schedules/#choosing-the-steps)).

An application is updated in two ways, and the maintenance does both: it moves an application added from a repository to a newer version of itself from its repository, and it moves the images of an application that was not added from a repository to newer tags.

### Apps added from a repository

You add an application from a repository on the server's list (see [Add an app from a repository](/en/configure-apps/#add-an-app-from-a-repository)). The repository publishes each version of an application as a tag, written `<app>/<version>-<revision>`, and **Apps** > **Applications** shows the one an application runs as "Version `<tag>` from `<repository>`". A newer version is a newer tag of the same application.

Every hour, on every edition, the server reads the repository of each application added from one. It applies a new version only in the maintenance, and it never moves the images of such an application by itself: the application moves only to a newer version of its repository.

1. **Waiting period.** A tag is taken only after it has waited for the waiting period (3 days by default, the same setting as for images: see [Waiting period and vulnerability gate](#waiting-period-and-vulnerability-gate)). The count starts at the release date of the newest image the version changes. A version that changes no image waits from when Catena first saw it, and a version published again does not restart the wait. When the newest tag has not waited long enough, the newest one that has is taken.
2. **Trusted repository.** The update applies by itself. Catena's catalog is trusted. A repository you add is trusted only if you tick **Trusted: apply its updates by themselves**.
3. **Repository that is not trusted.** The update is offered and waits for you. The tile shows "Update `<tag>` offered", and the **Update** tab of the application's page, opened with the gear on its card, reads "Update to: `<version>`". Tick "Move to version `<version>` now" and press **Update to `<version>`**. The update then runs as one by the maintenance would, without the waiting period (see [Update an app by hand](#update-an-app-by-hand)).
4. **Version older than 12 months.** When the version an application runs dates from more than 12 months ago, an update to a newer one is only offered, even from a trusted repository.
5. **Beyond the update level.** A catalog app has the setting **Automatic updates: major, minor, patch or off** in its settings file, `major` by default (see [The vps.auto-update label](#the-vpsauto-update-label)). The maintenance applies a newer tag only within that level: `minor` stays within the running major version, `patch` within the running minor version, and `off` moves nothing. A newer tag beyond the level is offered as in step 3, and the Log gives the reason. You confirm it as in step 3, whatever the level.

A version whose content changes after Catena first saw it is refused and set aside. When the application declares versions it must pass through, the update goes through each of them in turn. When a newer major version of the application is published upstream and its repository has not released it, the Log says so once for each such major version, and the update waits until the repository releases it.

Every update first holds the application: its address answers a bare 503 (service unavailable) until the update stands or its rollback is complete, with no page that says why, and the application's writers are kept still with its own backup mode or update steps when it declares them (see [Declare the backup mode and update steps](/en/configure-apps/#declare-the-backup-mode-and-update-steps-optional)). The update takes a copy of the application's databases and data first, then checks the application's health, and rolls back by itself when the application is less healthy than before (see [Rollback and quarantine](#rollback-and-quarantine)).

### Revert an update

After an update stands, Catena keeps the application's previous files and the copies of its data for 14 days and until a backup taken after the update has succeeded, whichever is later. While they exist, an administrator can put the application back as it was before the update, on every edition:

1. On **Apps** > **Applications**, open the application's page with the gear on its card. While the copies exist, its **Update** tab offers "Put back the previous version", with a note that the files and data go back to how they were before the update.
2. Tick "Put `<app>` back to what it ran before its last update".
3. Press **Put back the previous version**.

The revert stops the application, puts back its previous files and data and starts it. The page then reads "`<app>` was put back to what it ran before its last update." and says what the revert dropped. The data written since the update is dropped, and the databases are copied as they are now and kept like the other copies. The version the application ran is set aside, so the maintenance does not apply it again. When the server refuses, the page reads "The server refused the revert: the application was not updated by Catena, or the copies kept for it are gone."; an application changed outside Catena is refused too.

### Apps changed outside Catena

Catena updates an application only while its files and its services are what Catena last deployed. **Apps** > **Applications** says when they are not, with a badge on the application's card and on the **Overview** tab of its page:

| Badge | Meaning |
|---|---|
| **Files changed by hand** | The compose file or the settings file in the application's folder differs from what Catena last deployed. |
| **Changed outside Catena** | A service of the application differs from the deploy, is missing, or a new one appeared, for example after a change in Docker or in another container manager. |
| **Own version of the file** | The files and services are as deployed, but the compose file is not that of a version of a repository. |
| **Stopped** | The application is stopped. |

The maintenance leaves such an application alone, and a revert refuses it. A service that runs on the server without having been added by Catena is listed under **Outside Catena** on **Apps** > **Applications** and is never updated. Portainer and Arcane are optional apps of the catalog. The applications you deploy with them are in this group: Catena gives them routes, sign-in, monitoring and backups of their data through their labels, and their updates are that manager's job. Catena updates Portainer and Arcane themselves.

### Which images are eligible

Only images pinned to a full version tag are updated automatically: `1.2.3`, `v1.2.3`, or those with a suffix such as `1.2.3-alpine`. Partial tags (`18`, `1.2`) and floating tags (`latest`, `stable`, `main`) are never touched, whatever the label says. Images from registries other than Docker Hub and GitHub's container registry are not listed for updates.

### The vps.auto-update label

An application's `vps.auto-update` label sets how far its tag may move, from `off` to `major`; its values are in the [label reference](/en/configure-apps/#updates). A catalog app's services carry `vps.auto-update=${UPDATE_LEVEL:-major}`, so the label reads the app's setting **Automatic updates: major, minor, patch or off** (`UPDATE_LEVEL`) in its settings file: `major` until you set `minor`, `patch` or `off`. The databases and caches of a catalog app keep a label of their own.

An app added from a repository never has its images moved by themselves, whatever the label: it moves only to a newer tag of its repository (see [Apps added from a repository](#apps-added-from-a-repository)). An app you wrote yourself moves as its label says and defaults to `patch`, which keeps the major and minor numbers. Catena's own services follow the rule in [Catena's own services](#catenas-own-services). Services that share one image take the most restrictive label.

### Waiting period and vulnerability gate

A new release is only adopted after it has waited a number of days, 3 by default. For an image, the wait counts from the date the version was first published, as the server first saw it: when a registry publishes the same version again, for example rebuilt on a newer base image, the wait does not start over. For an application added from a repository, it counts from the release date of the newest image the new version changes (see [Apps added from a repository](#apps-added-from-a-repository)). To change it, set **Days a new version waits before an update takes it** (0 to 90, where 0 means no wait) beside **Updates** on **Maintenance** > **Schedule and steps** (see [Choosing the steps](/en/configuration/schedules/#choosing-the-steps)). A release no source can date is adopted only when its scan is clean.

Before an update, the candidate releases are scanned for known vulnerabilities (Trivy, high and critical severities, up to four candidates):

- A release that adds a new high or critical vulnerability is skipped in favour of a lower clean one, or the update waits.
- A newer release that removes a high or critical vulnerability present in the running one is applied without the waiting period.

Without a scanner the vulnerability check is off and the waiting period still applies. See [Vulnerabilities](/en/configuration/vulnerabilities/). A vulnerability the vulnerability watch finds can also be patched without the waiting period: a person confirms the patch from the Vulnerabilities page on every edition, and Catena Pro or Catena Business patches the vulnerabilities CISA lists as exploited automatically, Catena's own services included (see [Patch a vulnerability](/en/configuration/vulnerabilities/#patch-a-vulnerability)).

### Rollback and quarantine

After each update the server compares its health with the state before. It looks at the application every 15 seconds for up to two minutes. The update is kept as soon as two looks in a row find its containers started, every service running and, when the application declares one, its ready question answered, with no container of the server less healthy than before. It is rolled back as soon as two looks in a row find the same container less healthy than before. Otherwise the look at the end of the two minutes decides. Catena's own services wait the whole two minutes. On a rollback, the previous version is put back and the failed tag is quarantined, so the next run tries the next version up instead of the same one. An application with a database gets a dump taken before the update, put back on rollback. When the new version of an application also upgrades its code, configuration and add-ons in place, as Nextcloud does, a copy of those is taken before the update too and put back on rollback while the application is stopped; its users' files are never put back. The copies are deleted once the update is kept or the rollback completes. A rollback that cannot finish keeps them on the server.

Before one of Catena's own services that keeps data moves to a new version, its data is copied, and the service is held for the copy. This covers the sign-in service and the stores of the monitoring services. If the move rolls back, or a control panel update does, the copied data and the previous versions are put back. Anything written between the copy and the rollback is lost, a few minutes at most.

### Services kept off the automatic updates

A catalog app's template can set `vps.auto-update=off` on a service whose files a new version may rewrite past what the version before it reads. The maintenance never moves such a service. One catalog service is kept off this way: Plane's object storage.

On every edition, a check each day looks at each of these services for a newer version, and on Catena Pro the maintenance looks too. The check only reports: it moves nothing. When it finds a newer version, the app's tile on **Apps** > **Applications** shows a notice that only administrators see:

- "`<service>` is kept off the automatic updates. Version `<new>` is available; it runs `<current>`." names the service, the version it runs and the version found.
- A second line says what is known of the vulnerabilities. It reads "Not checked for known vulnerabilities." when the scanner is off or could not read the running version, and "The running version has no known high or critical vulnerability with a fix." when it is clean. Otherwise it counts the high or critical vulnerabilities of the running version that have a fix. A newer version is checked only once it is on the server, so until then the line adds "Whether `<new>` fixes them is not known". Once it is on the server, the line reads "`<new>` fixes `<n>` of the `<m>` known high or critical vulnerabilities of the running version and brings `<k>` new ones.", and the confirmation page lists them under **Fixed:** and **New:**.

The notice disappears when no check has reported for two days, so it never names a version nothing has checked since. You confirm the move yourself on every edition, and nothing moves such a service by itself.

To apply the update:

1. On **Apps** > **Applications**, press **Update `<service>`** on the notice.
2. Read the page **Update a service kept off the automatic updates**. It names the service, the version it runs and the version offered.
3. Tick "I understand that `<service>` pauses while its data is copied, then restarts on the new version, and that the application stops for a few minutes if the update has to be rolled back."
4. Press **Update `<service>` to `<new>`**.

The page then reads "Update started. It continues on the server even if this page closes; this page and the Apps tab say where it got to." The update:

1. Copies the data of the service, pausing the service for the copy.
2. Moves the service to the new version.
3. Checks that the server is as healthy as before.
4. If it is not, puts the service back on its previous version with its data as it was, and does not offer the failed version again.

The service stays off the automatic updates afterwards, and its next version is offered the same way. Only one such update runs at a time ("An update of a service kept off the automatic updates is already running."). If another check has replaced the offered version while the page was open, nothing starts and the page shows the current one.

The tile and the page report where the update got to: "Updating `<service>` to `<new>`.", "`<service>` was updated to `<new>`.", or, when it did not hold, "The update of `<service>` to `<new>` did not hold and was rolled back" with the reason. A rollback that could not finish cleanly needs your attention; the **Log** tab and the server's update log say how far it got.

### Managed updates tab

**Maintenance** > **Managed updates** (Catena Pro) shows "Current state" (IDLE when nothing runs) and a table of the last 14 runs with **Time**, **Terminal state** and **Result**. It reads "No managed-update runs recorded yet." until one has run. **Run the maintenance now**, in the header of every **Maintenance** tab, runs the whole maintenance immediately, backup first.

## Log events

The **Log** (**Reports and logs** > **Log**) records every update decision, among them:

| Event |
|---|
| Security updates installed. |
| `<count>` non-security update(s) available; scheduled for the next maintenance window. |
| `<app>` updated from `<from>` to `<to>`. |
| The update of `<app>` to `<version>` did not complete and was rolled back. |
| Host restarted during the maintenance, or the restart did not go as expected. |
| Security advisories flagged in host packages or application images, and cleared. |
| No backup is configured; the updates run without one. |
| The maintenance completed, or did not complete cleanly and the step that failed. |
| A combination of steps chosen on the Schedule and steps tab is unsafe (see [Choosing the steps](/en/configuration/schedules/#choosing-the-steps)). |
| `<app>` was updated to `<version>` but the update could not be recorded, so applying the saved settings puts the previous version back. |
| The update of `<app>` to `<version>` was rolled back but its record could not be cleared, so applying the saved settings may install `<version>` again. |
| The update leaves `<app>` alone: a service of it is not running. Its updates resume once the service runs. |
| An update of `<app>` to `<version>` waits for an administrator to confirm it: `<reason>`. |
| `<app>`: version `<version>` is published, and its repository has not released it yet. The update waits until it does. |

## Update an app by hand

On every edition, Community included, you update an app added from a repository from its own page, at any time after its first start. The **Update** tab is on the page of every app that has a folder on this server. Before the first start it holds **Version**, to choose the version the app starts with (see [Settings, deploy, stop and delete](/en/configure-apps/#settings-deploy-stop-and-delete)). An app not added from a repository reads "It was not added from a repository, so Catena has no newer version to move it to." An app whose folder or settings cannot be read names the problem and reads "Catena cannot check for an update until this is fixed."

1. Open **Apps** > **Applications**, the app's page with the gear on its card, then **Update**.
2. Read "Running: `<version>`" and "Update to: `<version>`". When the app must pass through other versions on the way, the part says how many.
3. Tick the confirmation and press **Update to `<version>`**.

From the press, the button reads **Updating** and stays greyed out until the update ends. Beside it, the **Update** tab says what the update waits for, such as [another task that changes the whole server](/en/configure-apps/#changes-that-run-together), then each step as it comes: checking the app and the new version, copying its data and databases, deploying and downloading the new version with the amount received, waiting for its services to start, checking that it answers and stays healthy and, when it does not, putting the previous version back. Meanwhile the other buttons of the app's page that change it (deploy, stop, delete, name, settings, back up, [put back the previous version](#revert-an-update)) are unavailable. The page follows the update by itself: at its end, the tab reads "Updated to `<version>`.", or "The last update failed on `<date>`:" with the server's reason, which stays until the app's next change. A page you open while the update runs shows the same. A second press while an update runs is refused with "`<app>` is already being updated. Nothing new was started."

The update takes a copy of the app's databases and data first, checks the app's health afterwards and puts the previous version back by itself if the app is less healthy than before (see [Rollback and quarantine](#rollback-and-quarantine)). It skips the waiting period, as an update you start always does.

An update moves an app at most one major version at a time, whether the maintenance or you start it. When the repository publishes a later major version, the **Update** tab says that it comes after this update: once this update stands, the tab offers the next one. The server refuses a version that is not newer than the one running, that was set aside after a rollback or that is more than one major version ahead, and gives the reason in the tab. The tab reads "This is the newest version its repository publishes." when there is nothing to move to, and a held update shows why, for example files changed by hand (see [Apps changed outside Catena](#apps-changed-outside-catena)).

## Community: applications

Without the maintenance, Catena applies no newer version of your applications by itself, although it reads the repository of each application added from one every hour: an application stays on the version you added until you update it by hand (see [Update an app by hand](#update-an-app-by-hand)). The security alerts tell you when an application carries an exploited vulnerability, or a critical or high one that an update on offer fixes (see [Security alerts](/en/configuration/vulnerabilities/#security-alerts-every-edition)). **Run the maintenance now** needs a subscription.

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| An application never updates | Its tag is partial or floating, its label is `off` (see [Services kept off the automatic updates](#services-kept-off-the-automatic-updates)), or its newest release has not waited long enough (see [Waiting period and vulnerability gate](#waiting-period-and-vulnerability-gate)) or adds a vulnerability. |
| "The last attempt did not finish." under **Control panel version** | The update was put back. Read the log in the section, then retry. |
| The restart alert stays in the bell | Restart from **Maintenance** > **System packages** > **Restart this server**, or let the maintenance do it. |
| The version list is replaced by a text box | The registry could not be reached; type the version. |
| An application is never updated, though its repository has newer versions | The application's page shows why: a badge such as **Files changed by hand** (see [Apps changed outside Catena](#apps-changed-outside-catena)), or an offer waiting for you because the repository is not trusted. The **Update** part says why an update is held. |
| The update leaves an application alone | Fix the service that is down. The next maintenance run takes the application again once every service runs. |
| The Log says an update "waits for an administrator to confirm it" | The reason names the cause. When it is the update level, confirm the update from the app's page (see [Update an app by hand](#update-an-app-by-hand)), or change **Automatic updates** in the app's settings. |
| The Log says a version "is published, and its repository has not released it yet" | Nothing is wrong on your server. The app stays on its version until its repository releases that one. |
