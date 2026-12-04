---
title: "Admin dashboard"
description: "The catena-admin panel: overview, monitoring, security, apps, backups, restore, maintenance, reports, people and server settings."
---

The admin dashboard is one panel for status, apps, backups, restores, schedules and settings. Staff see only the apps they may open; as an administrator, you get everything. It is served at `dash.yourdomain.com` once you apply a domain, and through the SSH forward before that (see [Installation](/en/installation/)). The panel is available in English and French, with light and dark themes.

## How it works

**Menu and tabs.** The menu is in a dark sidebar at the left; on a narrow screen, a button at the top opens it. Each entry opens an area, and an area with several parts shows them as tabs across the top. Non-admins see only **Apps**, with tiles filtered to their groups. As an administrator, you get the areas below, plus the paid panels your subscription unlocks.

- **Overview.** A grid of cards, all read from the server itself. The cards show the services as they are when the page opens, so reload the page to see them again; a service that did not answer says so on its card instead of showing an old figure. **Backup** shows the size, the snapshot count and the integrity line (it says verified only for a check of the repository backups go to now, and says the destination changed until the check has run on the new one). **Resources** shows disk, memory and processor as three big numbers of one size; the processor reads the load over the last minute as a percentage of its cores, with the load and the core count beneath, and **Where the space goes** breaks the disk down. **Scheduled jobs** reads the dashboard's alerts: it counts the jobs whose last run was on time, out of the jobs that are turned on, and names each one, with a dot and a link to where it is set; a job that failed or is late says "failed" or "late", and one that has not reported yet reads "not reporting yet" with a grey dot. Three proof cards show whether a restore was tested, whether the offsite copy was verified, and the health of single sign-on with the unexpected exposed ports. **Monitoring** counts the services that answer and names each one that is down. **Known vulnerabilities** counts the applications to update, with a button to **Apps** and the link to every vulnerability (see [Known vulnerabilities card](/en/configuration/vulnerabilities/#known-vulnerabilities-card)). **Alerts** lists what needs attention now, or "No alert": each scheduled job that failed or is late, a pending restart, and each resource alert, named by its key. The title of **Resources** opens Beszel in a new tab, the title of **Monitoring** opens the **Uptime** tab (see [Monitoring and alerts](/en/features/monitoring-alerts/)), and the title of **Alerts** opens the **Alerts** tab (see [Alerts](/en/configuration/alerts/#the-alerts-tab)). **Scheduled jobs** and **Monitoring** each carry a dot: green when everything measured is fine, red when a job failed or is late or a service is down, grey when nothing is measured. A vulnerability alert is neither a failed job nor a service down: the vulnerability card has it. Below the cards, when files that decide who reaches the server have changed, the list of those files. Docker follows the Catena release (see [Docker engine](/en/configuration/updates/#docker-engine)).
- **Monitoring.** **Uptime** shows the state of every checked service and address, **Alerts** what the server has raised and where it goes, and **Alert settings** which alerts are sent and to whom (see [Alerts](/en/configuration/alerts/)).
- **Security.** **Sign-in** holds the second-factor requirement, **Private network and SSH** the private network and public SSH (see [Admin access and tailnet](/en/configuration/admin-access/)), **Vulnerabilities** what the vulnerability watch found, and **Software inventory** (Catena Business) the software in every running image (see [Vulnerabilities](/en/configuration/vulnerabilities/)).
- **Apps.** **Applications** holds one tile per routed app, with a status dot. As an administrator, you also see badges such as **admin-only** or **public**, **Accounts only** instead of **public** for an app whose address is open but whose own sign-in admits only Catena accounts, and, on the tile of each app that signs in by itself, a badge saying whether its sign-in is ready, waiting or failed, with the reason when it is not ready. Staff see no badge: only an administrator can change who reaches an app. From a deploy, an update or a restore until the app answers its ready question or its time to answer passes, the status dot of its tile reads **Starting** for everyone who sees the tile, and as an administrator you also see **Starting** on its page (see [Declare the backup mode and update steps](/en/configure-apps/#declare-the-backup-mode-and-update-steps-optional)). You also see the version each app runs and, when a newer one exists, "Update available" with that version. On Catena Pro, a service its template keeps off the automatic updates shows a notice on the app's tile when a newer version exists (see [Services kept off the automatic updates](/en/configuration/updates/#services-kept-off-the-automatic-updates)). See [Sign in with Catena accounts](/en/configure-apps/#sign-in-with-catena-accounts-optional). Each app is one card. Its logo, the app's first letter when it has none, opens the app, and the card holds the app's description. In the **Catena services** group, the cards of Keycloak and Beszel show each project's own logo. As an administrator, you also see on a card a line about the vulnerabilities of the version it runs: an **Exploited** badge when attackers exploit one, "Vulnerability in this version.", then "Update to fix." while an update on offer clears an alert, "No update offered yet." when a fix exists in the package and no update moves it, or "No fix published yet." (see [Vulnerabilities tab](/en/configuration/vulnerabilities/#vulnerabilities-tab)). A gear on the card of each app added from a repository opens the app's own page, with the tabs **Overview** (which says where the app keeps its files and ends with **Deploy, take down and delete**, where you also delete the app with its data), **Settings** (the app's settings file in one text editor, opened on request and recorded, with every value shown and the compose file read-only, and a **Back up now** button), **Logs** (shown with the Advanced switch), **Uptime**, **Vulnerabilities** and **Update** (the version the app runs and the one an update moves it to, on every edition; before the app's first start, the version it starts with) (see [Settings, deploy, take down and delete](/en/configure-apps/#settings-deploy-take-down-and-delete)). An app that runs nothing has a card too, for an administrator only: its logo is not a link, and the card says **Not started** for an app added and never started, or **Stopped**. The services Catena did not add are listed under **Outside Catena** (see [Updates](/en/configuration/updates/#apps-changed-outside-catena)). **Add an application** adds an app from a repository, and **Repositories** edits the list of repositories (see [Add an app from a repository](/en/configure-apps/#add-an-app-from-a-repository)). **Repositories**, the settings file button, the sign-in console card and the **Compose checker** show once the [Advanced switch](/en/configuration/) is on.
- **Compose checker.** The last tab of **Apps**, shown with the Advanced switch. Paste an app's compose file to see its errors and warnings and get a corrected file before you deploy it; the tiles of **Applications** link each app's own findings here. See [Check an app with the panel](/en/configure-apps/#check-an-app-with-the-panel).
- **Backups.** **Destination** holds the backup repository, its keys and the backup password; **Schedule and retention** when the backup, the backup repository check and the restore test run and how many backups are kept; **Offsite copies** the locked copies at another provider; **Recovery keyset** the values that rebuild the server from its backups. **Back up now** is in the header of each (see [Backups and S3 storage](/en/configuration/backups/)).
- **Restore.** **This server's backups**, **Another server's backups**, **After a restore**, **Repair a bucket** and **Move a server** (see [Restore and migrate](/en/configuration/restore-and-migrate/)).
- **Maintenance.** **Schedule and steps** sets when the maintenance runs and the steps it takes, **Managed updates** shows its state and recent runs, and **System packages** the operating system's pending updates, its automatic upgrade log and the **Restart** card. **Run the maintenance now** is in the header of each (see [Schedules](/en/configuration/schedules/) and [Updates](/en/configuration/updates/)).
- **Reports and logs.** **Log** is the maintenance log; **Restore report**, **Monthly report**, **Compliance report** and **Audit log** are the paid reports below.
- **People.** The accounts and groups that sign in to the apps (see [Sign-in and people](/en/configuration/sign-in-and-people/)).
- **Server settings.** **Domain**, **Mail**, **Time and language**, **Storage share**, **Updates and configuration** and **Subscription and support** (see [Configuration overview](/en/configuration/)).

**Safe actions.** The panel container never edits the server directly. A button dispatches a named action to the host over SSH, and unknown names are rejected. Every action a button triggers is logged in the server's system journal.

**Paid panels.** A panel your subscription unlocks opens normally. One it does not unlock stays in its place, in the menu or in the tabs of its area, greyed with a lock after its name, and opens an explainer with what it does, the edition that includes it and a **Subscribe** button. The panel stays refused until a key unlocks it.

**Bell.** The bell in the top bar of every admin page lists what needs attention, such as a pending restart, no backup configured or locked paid features, each with its severity and a link to the place that fixes it, and the work under way (see [Configuration overview](/en/configuration/)). Applications and their data keep running in every case.

**Disaster-recovery keyset.** Hidden by default; the log records when you reveal it.

## Consoles

Every console of the panel shows its lines as they arrive and carries the same toolbar: the output of the buttons that run a named operation (**Back up now** and the others), and the runs and logs of a restore, a configuration run, a panel update and a lockdown.

- **Newest line.** The console follows the newest line while you are at the bottom. Scroll up and it stays where you are; **Jump to the newest** then takes you back to the bottom.
- **Search.** Type in **Search the output**: the lines that match are marked, and the count reads "1 of 3", or "No match". Press Enter or **Next** for the next match, Shift+Enter or **Previous** for the one before, and Esc to clear the search.
- **Wrap lines.** On, long lines wrap; off, they scroll sideways. Your browser keeps the choice.
- **Copy.** Copies the text of the console. The button reads "Copied" once done, or "Could not copy: select the text instead".
- **Size.** Drag the bottom-right corner of a console to make it taller, shorter, wider or narrower. It keeps that size while you stay on the page, **Refresh** and **Show** included. The consoles that show the output of a button have no corner: they scroll with the page.

## What each edition adds

Community has Overview, Monitoring, Security, Apps (with the Compose checker), Backups, Restore, Maintenance, Reports and logs (the Log) and Server settings, with the schedules of the backup and the vulnerability watch and the **Vulnerabilities** tab (see [Vulnerabilities tab](/en/configuration/vulnerabilities/#vulnerabilities-tab)). Catena Pro adds **Managed updates**, several domains, **People**, the migration of this server to another one (under **Move a server**) and **Restore report**. Catena Business adds **Offsite copies**, **Audit log**, **Compliance report** and **Monthly report**, and the full list of vulnerabilities with the **Software inventory** tab (see [Vulnerabilities tab](/en/configuration/vulnerabilities/#vulnerabilities-tab)). See the [edition comparison](https://catena.run/en/#pricing).

## Monthly report (Catena Business)

**Reports and logs** > **Monthly report** shows one calendar month of what the server recorded about its own upkeep. It opens on the last full month. To show another month, use the arrows above the report, which step to the previous or the next month, or choose a year and a month and press **Show**. You can go back to the earliest month the server keeps records for, or to the last full month on a newer server, and forward to the current month, shown so far. The month has these sections:

- **Backups**, **Restore tests** and **Updates** (applied, rolled back, restarts, and components with a newer version available).
- **Vulnerabilities**: critical and high ones with a published fix in the images that run on the server, at the start and end of the month, with how many were fixed and found.
- **Availability**: for each watched service, the share of the time it answered, how many times it stopped answering and for how long.
- **Alerts and warnings** raised by the dashboard's alerts and the maintenance log.

Every figure is read on the server, and nothing is sent elsewhere. All times are UTC. To keep a copy, press **Download as PDF**: the PDF holds the month the page shows, and each of its pages names who the server is licensed to.

A figure the server does not record is never estimated. It appears under **Not shown for this period** as not shown, with the reason (for example, "The maintenance log on this server goes back to `<date>`, so the backups, updates and warnings before that date are not shown."). The section **What this server does not record** lists what is never part of the report, such as operating-system updates and the result of each restore test.

## Compliance report (Catena Business)

**Reports and logs** > **Compliance report** maps your server's security and privacy controls to ISO/IEC 27001:2022, Quebec's Law 25, PIPEDA, the GDPR and SOC 2. SOC 2 is shown as a self-assessment: only an independent auditor issues a SOC 2 report. Tick one or more frameworks and press **Show** to see only their controls and evidence files, with a **Summary** of the clauses they cover and how many you have attested; **All frameworks** shows every one again. Press **Download as PDF** to save the page as you see it, with the frameworks you ticked, without its forms and buttons.

Each control shows what the server measures for it as you open the page: the latest restore test, the backups kept, vulnerability counts, who can reach each application, whether a second factor is required at sign-in. A measurement older than its limit is marked out of date. For a control you own or share, press **Record the state of this control** and choose its state (**Met**, **In progress**, **Not met** or **Not applicable**), with a note, evidence files and an optional review date. A control Catena operates carries Catena's statement.

You can add your own controls under **Add a control**, mapped to the clauses they help satisfy, and keep evidence files under **Add a file**: PDF, PNG, JPEG, text, CSV, Office or OpenDocument, up to 10 MiB each, 500 files and 200 MiB in all. If your server runs the ClamAV antivirus app from the catalog, each file is scanned before it is kept, and refused when ClamAV is not the catalog's unchanged version, when another antivirus app is installed beside it, or when it is not running and able to scan the file. If no antivirus app is installed, the list says the file was not scanned.

Nothing is edited or deleted: each change is one more record carrying the hash of the one before it, and a withdrawn file still downloads.

**Review timings.** An attestation is due for review 12 months after you record it, the latest backup is out of date after 7 days, and the drills and checks after 8 days. Press **Change the timings** to change them; the change is recorded like any other.

**Where the data is kept.** The page lists the storage your backups and offsite copies go to, read from your settings, and Catena's own subprocessors.

**Export.** **Download the records** saves every record and evidence file as one archive, on every edition. If your subscription ends, open **Reports and logs** > **Compliance report** to download them.

The page documents the infrastructure side. It does not replace your organization's privacy officer.

## Limits

- The panel is a closed-source image, published publicly; removing it leaves your apps and backups untouched.
- Renaming the panel's own subdomain moves it to a new address; the page opens there once the new address answers.
- Versions come from a periodic check. When it has not reported recently, no version is shown. Update results are in **Reports and logs** > **Log**.

## Configuration

- [Configuration overview](/en/configuration/)
- [Subscription](/en/configuration/subscription/)
- [Server settings](/en/configuration/server/)
- [Configure an app for Catena](/en/configure-apps/)
