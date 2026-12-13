---
title: "Server settings"
description: "Time zone and locale, applying the saved settings to the server, and where the disaster-recovery keyset lives."
---

## Domain, network and sign-in

- In **Server settings** > **Domain**, enter the Cloudflare API token first. The panel checks it with Cloudflare and offers the domains it can reach. Until you apply a domain, reach the panel through the SSH forward. In **Infrastructure app subdomains**, enter only the name before the domain, such as `auth`. See [Domain and Cloudflare](/en/configuration/domain/).
- In **Security** > **Settings**, choose which private network the server joins. The panel checks the settings with the provider before saving. If you choose no private network, keep key-only SSH on the public address to reach the server. See [Admin access and tailnet](/en/configuration/admin-access/).
- In the same **Settings** tab, require an authenticator app at sign-in if you want a second factor. This applies to existing and new accounts, including sign-in service administrators. Each person sets up the app at their next sign-in. See [Sign-in and people](/en/configuration/sign-in-and-people/).

## Time zone and locale

**Server settings** > **Time and language**, in **Time zone and locale**, sets the server's clock zone and the locale of its command-line sessions. They decide what logs and scheduled jobs are stamped with. They do not change the language of the panel, which each visitor picks.

| Field | Content |
|---|---|
| **Time zone** | A zone from the server's list. Default `America/Toronto`. |
| **Locale** | Default `en_CA.UTF-8`. Options: English (Canada), French (Canada), English (United States), English (United Kingdom), French (France), German (Germany), Spanish (Spain), Italian (Italy), Dutch (Netherlands), Portuguese (Brazil), Neutral (C). |

The section ends with **Save and apply**. A name that is not a time zone is refused: "A time zone name such as America/Toronto." Schedules follow the server's time zone, so a change here shifts the clock time at which they run. See [Schedules](/en/configuration/schedules/).

## Server configuration

**Server settings** > **Updates and configuration**, in **Server configuration**, applies the saved settings to the server, and puts back anything that changed on the server since. Settings already in place are left alone. The settings sections that need it start this by themselves when saved.

### What it shows

- **Last applied**: a timestamp, or "not yet".
- While running: "Applying the saved settings to the server." Some services restart meanwhile, so parts of the server may be briefly unavailable. The work continues even if you close the page.
- While Catena applies the saved settings, the bell in the top bar of every admin page lists the task "Applying settings" under **Work under way**. The settings sections whose own save waits for the run, and the actions that would wait behind it, such as **Restart this server**, are greyed out and read "Unavailable while Catena applies the saved settings". The other sections stay editable, and their save waits for the run to end before it applies.
- While the server checks itself after applying: "The settings are applied. The server is checking itself; other changes wait until it ends."
- After that check fails: "The settings were applied, and the check of the server afterwards failed at: {step}. The sections it concerns read Failed; the log is below. Applying again checks it again."
- After a failure: "The last attempt stopped at: {step}. What it applied before that step stays applied, and the log is below. Applying again is safe." When no step is known, the text reads "The last attempt did not finish. What it applied before that stays applied, and the log is below. Applying again is safe." A log of the attempt is folded under "What the server recorded during this attempt".
- While a later run is in progress, the step and the log of the last failed attempt stay shown under "The previous attempt stopped at this step:" and "What the server recorded during the previous attempt".

### Run it

1. Read the warning: "Services restart as they are brought back to their intended configuration, so parts of this server are briefly unavailable. Data is not touched."
2. Tick "I understand that services restart and are briefly unavailable."
3. Press **Apply the saved settings**.

The form is hidden while a run is in progress or when the server cannot be asked.

### When to use it

- After a section reports "Saved, but applying it did not start, most likely because the server is already applying its settings."
- After you attach or remove an extra domain, or after your subscription starts or lapses, so that what it unlocks is switched on or off.
- When **People** reports it has no directory credential yet.
- To repair a drifted service without reinstalling.

### Files managed by Catena

Files that Catena manages on the server are put back to their intended content on every run, so hand edits to them do not survive. Change settings meant to be changed in the panel instead, where the value is stored and survives the run. Lines you add by hand to the `ops` account's authorized SSH keys are the exception: they stay. See [Admin access and tailnet](/en/configuration/admin-access/).

To apply the saved settings during the maintenance, select **Server configuration** in [Schedules](/en/configuration/schedules/#choosing-the-steps).

## Disaster-recovery keyset

The keyset (backup repository address, storage keys and backup encryption password) that rebuilds the server on a new machine is shown and managed on **Backups** > **Recovery keyset**: see [Backups and S3 storage](/en/configuration/backups/#disaster-recovery-keyset). Viewing it is recorded in the server's administrative log.

## Troubleshooting

- A section reports that it will apply the change as soon as the running update finishes: nothing to do, the server applies it in one more run right after.
- A section reports that applying did not start: it could be neither started nor queued behind the configuration run in progress. Wait for that run to finish, then press **Apply the saved settings**.
- The last attempt failed: read the step and the log under "What the server recorded during this attempt". What it applied before the step stays applied, and applying again is safe.
- A section reads Failed and its hint links here: the server's check of that section failed after the last run. The step and the log are in this section; applying again checks it again.
- A time zone is refused: use the exact name, for example `America/Toronto`.
