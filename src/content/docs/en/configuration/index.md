---
title: "Configuration overview"
description: "Where each setting lives in the admin panel, how a save works, and the order in which a new server is configured."
---

An installed server asks for nothing beyond how to reach it. You set the domain, Cloudflare, backups, email, the private network and the rest afterwards in the admin panel, in the tab that holds each of them.

## Where the settings live

The settings are in the left menu of the admin panel, which administrators only see, and each menu area opens on tabs. You reach the panel at:

- `https://dash.yourdomain.com` once you apply a domain;
- `http://localhost:9010` before that, through the SSH forward the installer keeps open (or reopens with `uvx catena-installer connect --inventory <name>`). Without the installer, the forward is:

```bash
ssh -N -L 9010:127.0.0.1:9010 -L 9000:127.0.0.1:9000 panel@<server-address>
```

Sign in with the admin email and the admin password shown once at install. See [Installation](/en/installation/).

Each setting sits in the tab of what it governs:

| Menu area > tab | Settings it holds |
|---|---|
| **Server settings** > **Domain** | The Cloudflare token and the domain, the infrastructure app subdomains, the other domains, the restart of the tunnel |
| **Server settings** > **Mail** | Outgoing mail |
| **Server settings** > **Time and language** | Time zone and locale |
| **Server settings** > **Storage share** | The bulk storage share account |
| **Server settings** > **Updates and configuration** | The control panel version, the server configuration, and their schedules |
| **Server settings** > **Subscription and support** | The subscription key, the error reports to Catena support |
| **Security** > **Sign-in** | The sign-in requirement |
| **Security** > **Private network and SSH** | The private network and public SSH |
| **Security** > **Vulnerabilities** | The automatic patch and the schedule of the vulnerability watch |
| **Backups** > **Destination** | The backup repository and its keys, the backup password |
| **Backups** > **Schedule and retention** | The schedules of the backup, the backup repository check and the restore test, and how many backups to keep |
| **Backups** > **Offsite copies** | The offsite copies and their schedule |
| **Backups** > **Recovery keyset** | The disaster-recovery keyset |
| **Maintenance** > **Schedule and steps** | The schedule and the steps of the maintenance |
| **Monitoring** > **Alert settings** | The alerts, the webhook addresses, the off-site heartbeat and its schedule |
| **Monitoring** > **Uptime** | The other addresses the uptime check watches |

The top bar holds an **Advanced** switch, off by default, beside the language and theme buttons. Turn it on to show the tools for packaging and diagnosing applications: **Repositories** and **Compose checker** in **Apps**, **Logs** on the page of each application, the button that opens an application's settings file, and the sign-in console card in **Apps** > **Applications**. The switch is kept in that browser only, and each of those pages still opens from its address while the switch is off.

## How a save works

- A tab shows its sections one under the other, each in a card of its own.
- A section whose badge is **Pending**, **Not checked** or **Failed** carries a short hint at the top saying the next action. The close button at its end hides it in that browser; it shows again if the section's state changes.
- The page checks saved values by itself when it opens, for each section in use that has no passing check of its current values on record. **Domain** reads the domains the Cloudflare token reaches, **Backup repository** lists the repository, and **Outgoing mail** signs in without sending anything. The badge reads **Checking** until the answer, then **Applied**, or **Failed** with the reason in its tooltip. A server that does not answer leaves it **Not checked**. A passing check stands until the values change: later visits read the answer, and saving new values asks for a new check.
- **Admin access tunnel** and **Alerts** are checked only by their **Test** buttons, because their check creates a short-lived key at the provider or calls the outside monitor. Until the button is pressed, their badge is the gray **Not checked**. A section reads **Pending** only for a change of its own that the server has not applied yet. **Disaster-recovery keyset** reads **To do** until you show its keys once. A section that only a server configuration run applies (Infrastructure app subdomains, Sign-in requirements, Time zone and locale) reads **Pending** from its save until a run that started after the save has applied it, then **Applied**; a run started for another section does not hold it **Pending**.
- A section that holds nothing reads a gray **Default** when it has a default value and a gray **Not set** when it has none. A section the server's own check judged **Failed** after a run says so in its hint, which links to **Server configuration** for the step and its log. When that check judges no single section, every section saved since the last good run reads **Failed**.
- A section that is part of Catena Pro or Catena Business (**Vulnerabilities**, **Offsite copies**) carries a **Pro** or **Business** badge beside its name, in the card and in the section. In **Alerts**, the badge sits beside **Off-site heartbeat address**, the only Catena Pro part. The badge is gray while the subscription does not include the section, and selecting it opens the page that explains the edition; it turns green once the subscription includes the section, which then also shows its check badge when it is in use.
- Each section is its own form with its own button. Saving one section never touches another.
- The answer to a button shows right under that button, and the page stays where you are. When the answer must not be missed, a notice at the top of the page links to it: a secret shown once (the backup password, the disaster-recovery keys) and a refused save that leaves a setup step undone (domain, backup repository and password, outgoing mail).
- Pages update by themselves when something changes on the server, including work another administrator or [the maintenance](/en/configuration/schedules/) starts, with no reload: an application's buttons become unavailable while it changes and come back when it ends. The bell titled **Alerts and work under way** in the top bar, which only administrators see, holds what needs your attention and the work under way. Its number counts both, and its colour is the most serious one: red for an error, gold for a warning, blue for information or work under way. Select it to open the list. Under **Needs attention**, each alert says what is wrong with its severity and links to the place that fixes it, and leaves the list once that is done. The list also holds every alert the server tracks for its emails and webhooks, even one whose email is off; **All alerts** opens **Monitoring** > **Alerts**. A new error makes the number pulse once. Under the alerts, each task shows its state (**Running**, a waiting state, **Done** or **Failed**) and when it started or ended. Select a task to open the page that shows its progress. A finished or failed task stays in the list for ten minutes. When the live connection drops, the top bar reads "Live updates paused, reconnecting" and the page catches up when it returns. A tab whose live updates moved to a newer tab reads "Live updates are paused in this tab. Click anywhere to resume." The resource gauges of **Overview** refresh every 30 seconds.
- Every value is stored on the server and is part of every backup.
- A blank field keeps the stored value. Typing a value replaces it. Secrets already stored carry a **set** badge and are never shown again; fields that must be filled carry a **required** badge.
- A value the section cannot accept is refused as a whole: "Nothing was saved. Correct the fields marked below."
- Sections that end with **Save and apply** (Infrastructure app subdomains, Outgoing mail, Sign-in requirements, Time zone and locale) apply the saved settings right away. The note under the button reads: "Saving applies these settings right away: the services that use them restart and are briefly unavailable." Progress shows in the section you saved.
- Other sections have their own action: **Apply** for **Domain**, the join for **Admin access tunnel**, and a plain **Save** for the rest. Backup values are read by the backup itself and need no restart.
- If the server is already applying its settings, the section reports: "Saved. The server is already applying its settings, and will apply this change as soon as that finishes. The progress shows below." The server applies the saved values in one more run right after the running one; there is nothing to repeat.
- If applying can neither start nor be queued, the section reports: "Saved, but applying it did not start, most likely because the server is already applying its settings. Apply the saved settings in Server settings, under Updates and configuration, once that finishes." Press **Apply the saved settings** in **Server settings** > **Updates and configuration** once the other work finishes to apply the saved values. See [Server settings](/en/configuration/server/).

## First-time setup order

The order below avoids dead ends: later steps rely on earlier ones. The domain, the backups, the backup schedule and the disaster-recovery keyset are the required steps.

1. [Subscription](/en/configuration/subscription/), if you bought a Catena Pro or Catena Business key. Saving the key first lets the later steps use the features it unlocks, such as faster schedules and extra domains.
2. [Domain and Cloudflare](/en/configuration/domain/): the Cloudflare API token, the domain, then **Apply**. Until you do this, the server runs without public addresses.
3. [Backups and S3 storage](/en/configuration/backups/): the repository and its keys, then **Generate backup encryption password**, then save the disaster-recovery keyset in a password manager.
4. [Schedules](/en/configuration/schedules/): turning on the backup schedule in **Backups** > **Schedule and retention**, at most once a week on every edition, and the other schedules, the maintenance among them (Catena Pro or Catena Business).
5. [Outgoing email](/en/configuration/email/): the mail service used for password resets, invitations and alerts.
6. [Admin access and tailnet](/en/configuration/admin-access/): the private network, then optionally **Close SSH on public port 22**.
7. [Alerts](/en/configuration/alerts/): the off-site heartbeat address and notification channels.
8. [Sign-in and people](/en/configuration/sign-in-and-people/): second-factor requirement and accounts.
9. [Server settings](/en/configuration/server/): time zone, locale and the manual configuration run.

## Other configuration pages

- [Updates](/en/configuration/updates/): the control panel version and how applications are kept current.
- [Vulnerabilities](/en/configuration/vulnerabilities/): the security alerts every edition gets, what is scanned and how findings are shown.
- [Restore and migrate](/en/configuration/restore-and-migrate/): restoring from a backup and migrating to another server.
- [Configure an app for Catena](/en/configure-apps/): wiring an application into sign-in and the dashboard.

## Paid panels

Some panels need Catena Pro or Catena Business. A panel the subscription does not include stays in the menu, greyed with a lock after its name, and opens a short explanation. The editions are compared at [catena.run](https://catena.run/en/#pricing).
