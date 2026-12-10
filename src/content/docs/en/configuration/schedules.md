---
title: "Schedules"
description: "The nine scheduled jobs of a Catena server, the schedule syntax, the maintenance and its steps, and backup retention."
---

Each scheduled job is set in the tab of what it does:

- **Backups** > **Schedule and retention**: the **Backup**, **Backup integrity check** and **Restore test** jobs, and how many backups to keep.
- **Backups** > **Offsite copies**: the **Offsite copy** job.
- **Maintenance** > **Schedule and steps**: the **Maintenance** job and its steps.
- **Security** > **Vulnerabilities**: the **Vulnerability watch** job.
- **Monitoring** > **Alert settings**: the **Off-site heartbeat** job.
- **Server settings** > **Updates and configuration**: the **Control panel updates** and **Server configuration** jobs.

Apart from the **Vulnerability watch** on a server that has never saved its schedules, nothing runs on a schedule until you turn it on in its tab. Each tab has its own **Save schedules** button, which saves the jobs of that tab only. You can also start most of the work by hand from the same tabs, in every edition: **Back up now** on each **Backups** tab, **Check now** on **Security** > **Vulnerabilities**, and **Update this panel** and **Apply the saved settings** on **Server settings** > **Updates and configuration**. **Run the maintenance now** on each **Maintenance** tab needs Catena Pro or Catena Business.

## Prerequisites

- A server without a paid subscription (Catena Community) schedules two jobs: the **Backup** job, at most once a week, and the **Vulnerability watch**, at most once an hour. Every other job, and a faster backup, needs Catena Pro or Catena Business (see [Subscription](/en/configuration/subscription/) and the [edition comparison](https://catena.run/en/#pricing)). Without a paid subscription, the **Backup** section reads under its summary "Without a paid subscription, this schedule runs the backup at most once a week, and a faster schedule is refused. A backup started by hand with Back up now does not count: a weekly schedule and backups by hand work together." Each job that needs a paid subscription says under its summary whether it can still be done by hand.
- For the backup job, a configured backup repository (see [Backups and S3 storage](/en/configuration/backups/)).

Saving a job that the subscription does not cover is refused with "scheduling this lane needs an active Catena Pro licence", or "this lane needs an active Catena Business licence" for the offsite copy, after the schedule itself has been checked. Saving a backup or vulnerability watch schedule that runs more often than a server without a paid subscription may is refused too (see [Schedule syntax](#schedule-syntax)).

## The jobs

Every job ships switched off, except the **Vulnerability watch** on a server that has never saved its schedules: it is on from the start.

| Job | What it does |
|---|---|
| **Backup** | Takes a snapshot of the server and sends it to the configured backup storage. Available on every edition: without a paid subscription it runs at most once a week, on any day and time you choose, and Catena Pro adds daily and custom schedules. |
| **Maintenance** | Backs up, checks the backup, copies it offsite, then moves the server's own components and the deployed applications to newer versions behind those checks. You choose which steps it runs (see [Choosing the steps](#choosing-the-steps)). |
| **Offsite copy** | Copies every declared bucket to the write-once storage at the second provider (see [Offsite copies](/en/configuration/backups/#offsite-copies)). Needs Catena Business. |
| **Backup integrity check** | Reads a sample of the backup repository end to end, which catches silent storage corruption between snapshots. |
| **Restore test** | Restores the latest backup into a scratch area and checks what came back, which proves a backup can be restored. It downloads as much as the backup holds and needs as much free disk, so it ships off. Turn it on when the server has the room; it then runs on Sundays at 5 AM until you set another time. A test that fails raises **Restore test failed**, and one that does not run raises **A scheduled job is late** (see [Alerts](/en/configuration/alerts/)). Needs Catena Pro. It can instead run as a step of the maintenance (see [Choosing the steps](#choosing-the-steps)). |
| **Control panel updates** | Moves the control panel to a newer version, and puts the previous one back if the new one makes the server less healthy. The panel is unavailable for about a minute. |
| **Server configuration** | Applies the saved settings to the server on a schedule and puts back anything that changed on the server since. |
| **Off-site heartbeat** | Checks that the uptime check, resource monitor, alert intake and alert sending work, then calls the off-site heartbeat address saved in **Monitoring** > **Alert settings** (see [Alerts](/en/configuration/alerts/)). Needs that address and Catena Pro. Its section shows the period and grace time to set on the outside check. |
| **Vulnerability watch** | Checks the software of every application and service against a fresh vulnerability database and CISA's list of exploited vulnerabilities, and alerts on each one that is exploited, or critical or high and fixed by an update on offer (see [Security alerts](/en/configuration/vulnerabilities/#security-alerts-every-edition)). Available on every edition, every hour by default: without a paid subscription it runs at most once an hour. On Catena Pro or Catena Business it can instead run inside the maintenance, after its updates (see [Choosing the steps](#choosing-the-steps)). |

A job that needs Catena Pro or Catena Business carries a **Pro** or **Business** badge beside its name. The badge is gray while the subscription does not include the job and green once it does; selecting a gray badge opens the page that explains the edition. A gray job stays visible with its controls greyed out.

Each job starts at its set time. A run still going at the next set time is not doubled: the job starts again at the first set time after it ends. A job missed because the server was off or restarting runs when the server starts again.

### Maintenance

The maintenance runs its steps in a fixed order. It resumes by itself if a restart interrupts it.

1. **Preflight.** Checks that at least 5 GiB of disk is free.
2. **Maintenance mode and scripts around the backup.** An application is stopped during the backup only when it has to be: its files changed during the backup, cannot be watched, or its entry asks for it (see [What a backup contains](/en/configuration/backups/#what-a-backup-contains)). Optional pre- and post-backup scripts run when such scripts exist on the server. Nothing else is paused unless a script does it, and a failing script only logs a warning.
3. **Backup.**
4. **Restore test.** Restores the latest snapshot into a scratch area and checks it. Off by default, because the restore test has its own schedule (see [The jobs](#the-jobs)).
5. **Backup repository check.** Verifies the repository's metadata.
6. **Offsite copy.**
7. **Offsite copy check.**
8. **Health check before the updates.** Reads the uptime check. A service of Catena or an address of an application that is down stops the maintenance; an address you added under [Uptime check](/en/configuration/alerts/#uptime-check) never does. When the uptime check has not run lately, the step logs it and the maintenance goes on.
9. **Server package scan.** Lists security advisories flagged in the server's own packages (informational).
10. **Updates.** Updates the server's containers and the deployed applications (see [Updates](/en/configuration/updates/)).
11. **Image scan.** Scans the running images (informational; see [Vulnerabilities](/en/configuration/vulnerabilities/)).
12. **Vulnerability watch.** Runs the watch after the maintenance's updates, when you chose it as a step (see [Choosing the steps](#choosing-the-steps)).
13. **Docker engine upgrade.** Within the current major version; the previous version is put back if the server does not come back healthy.
14. **Cleanup.** Removes unused image layers older than a week.
15. **Restart.** Restarts the server only when a security update needs it, then checks that every service came back. The restart first waits for other work on the server, such as a backup or an update, to finish; work still running after an hour moves the restart to the next maintenance run, and the **Scheduled jobs** card of the **Overview** reads "restart waiting".

These steps stop the maintenance, so that no update is applied on top of a failure: the preflight, the backup, the restore test (when it is a step), the backup repository check, the health check before the updates (any service of Catena or application address down in the uptime check), and the offsite copy check (which is required by default). The other steps log their result and let the maintenance continue. A step you leave out does not run, so it cannot stop the maintenance.

A configured backup that fails, or fails its repository check (or its restore test, when that is a step), therefore stops the maintenance before any update, unless the backup step is left out. A run stopped this way has changed nothing on the server, and it still restarts the server when a restart is due and the **Restart** step is on. When no backup is configured at all, the maintenance skips from the backup step to the health check before the updates, records a Log event, and still applies updates; the bell in the top bar lists a warning on every page until a backup is configured. When the maintenance then changes nothing (it is off, or **Updates** and **Docker engine upgrade** are both left out), the alert is shortened to "No backup is configured. Configure one on the Destination tab, under Backups."

### Choosing the steps

Open **Maintenance** > **Schedule and steps**: the **Maintenance** section comes first. Under **Steps**, at the end of that section, each step is a box with a one-line summary, in the order it runs:

1. **Backup**
2. **Restore test**
3. **Backup repository check**
4. **Offsite copy**
5. **Offsite copy check**
6. **Health check before the updates**
7. **Server package scan**
8. **Updates**
9. **Image scan**
10. **Vulnerability watch**
11. **Docker engine upgrade**
12. **Restart**

Every step is on except **Restore test** and **Vulnerability watch**. The disk space check at the start and the cleanup of old image layers at the end always run and have no box. To leave a step out, untick its box and press **Save schedules**: the maintenance skips it at every run. To put it back, tick the box and save again.

Some choices are held or refused:

- While the offsite copy is on and an offsite copy is declared (see [Offsite copies](/en/configuration/backups/#offsite-copies)), **Backup repository check** stays ticked and greyed, with the reason "This step stays on while the offsite copy is on: the copy goes to storage nothing can delete from, so it runs only after the backup repository has passed its check." Once saved, it stays ticked after the offsite copy is off, until you untick it and save again.
- The restore test runs either as a step or on its own schedule, never both. Ticking **Restore test** while its own schedule is on, or turning that schedule on while the step is ticked, is refused with "The restore test runs either in the maintenance or on its own schedule, not both. Turn one of them off." Turn one of the two off and save again.
- On Catena Pro, **Offsite copy** and **Offsite copy check** are greyed, because the offsite copy needs Catena Business.
- With no offsite copy declared, **Offsite copy** shows the hint "No offsite copy is declared on the Offsite copies tab, so this step copies nothing."
- The vulnerability watch runs either as a step or on its own schedule, never both. Ticking **Vulnerability watch** while its own schedule is on, or turning that schedule on while the step is ticked, is refused with "The vulnerability watch runs either in the maintenance or on its own schedule, not both. Turn one of them off." and the page reads "Nothing was saved. The steps of the maintenance below say why." Turn one of the two off and save again.

Five combinations save, with a warning under the list:

| Combination | Warning |
|---|---|
| **Updates** or **Docker engine upgrade** on, **Backup** off | "The updates or the Docker engine upgrade are on and the backup is not. A failed update or database migration could cause permanent data loss: Catena's own services keep no copy of their data while they update, and damage found after an update has passed its health check has nothing to go back to." |
| **Backup** on, and no restore test scheduled (the step is off and the **Restore test** job is off) | "No restore test is scheduled. A backup that cannot be restored is found only when it is needed. Turn on the restore test, on its own schedule or as a step here." |
| **Backup** on, **Backup repository check** off | "The backup repository is not checked after the backup. Damage in the backup storage is found only when a backup is restored." |
| **Updates** or **Docker engine upgrade** on, **Health check before the updates** off | "The health check before the updates is off. An update can land on a service that is already down, and the comparison that decides whether to put the previous version back then cannot tell that the update broke it." |
| **Offsite copy** on, **Offsite copy check** off | "The offsite copy check is off. Nothing proves the offsite copy can be read back, so a copy that cannot be restored is found only when it is needed, and the updates do not wait for that proof." |

While the maintenance is on and runs **Updates** or **Docker engine upgrade** with **Backup** left out, the bell in the top bar of every admin page lists an error: "The maintenance updates this server with its backup step left out. A failed update or database migration could cause permanent data loss. Turn the backup step back on in Maintenance, under Schedule and steps." The alert links to the list of steps.

With **Restart** off, the maintenance never restarts the server. A pending restart then shows the warning "Server updates need a restart to apply." in the bell. It links to the **Restart** card of **Maintenance** > **System packages**, which offers **Restart now** and, on Catena Pro or Catena Business, **Restart during the maintenance**, which turns the step on. You can also restart from **Maintenance** > **System packages** > **Restart this server** (see [Updates](/en/configuration/updates/)).

### What the maintenance reports

The **Log** (**Reports and logs** > **Log**) records the result of each run, and each warning once, when its combination starts to hold:

| Event |
|---|
| The maintenance completed. |
| The maintenance did not complete cleanly. Step that failed: `<step>`. |
| The maintenance runs its updates with its backup left out of its steps. A failed update or database migration could cause permanent data loss. |
| The maintenance takes its backup with no restore test scheduled on the Schedule and retention tab, under Backups. A backup that cannot be restored is found only when it is needed. |
| The maintenance takes its backup with the backup repository check left out of its steps. Damage in the backup storage is found only when a backup is restored. |
| The maintenance runs its updates with the health check before the updates left out of its steps. An update can land on a service that is already down, and the check after it then cannot tell whether the update broke it. |
| The maintenance makes its offsite copy with the offsite copy check left out of its steps. Nothing proves the copy can be read back, and the updates do not wait for that proof. |

The step named in a failed run is the one that stopped it, or else the first that failed.

The maintenance reports each run to the dashboard's alerts, so when a run fails or does not run, the server raises an alert in the row **A scheduled job is late** (see [Alerts](/en/configuration/alerts/)). It reports to the backup only while **Backup** is a step, and to the offsite copy only while **Offsite copy** is.

### Offsite copy and the restore test

Before every copy of this server's backup repository, the offsite copy removes the backups past the retention numbers and checks the repository. When the check fails, nothing is copied: the copy goes to storage nothing can delete from, so a damaged repository must not land there. The skipped copy raises an alert (see [Alerts](/en/configuration/alerts/)). To put a damaged repository back, see [Put a bucket back from its offsite copy](/en/configuration/restore-and-migrate/#put-a-bucket-back-from-its-offsite-copy).

Under the **Offsite copy** section, the box **Copy only a backup that passed a restore test** makes the copy wait for a restore test of the newest backup. When the newest backup has not passed one, the offsite copy runs a restore test first and copies nothing if it fails. The box is off by default: a backup that was never restore-tested is not thereby damaged.

## Schedule syntax

A schedule is a systemd calendar expression, which you write in the **Schedule** field of each job. Common forms:

| Expression | Meaning |
|---|---|
| `Sun 3:00` | every Sunday at 3 AM |
| `3:00` | every day at 3 AM |
| `*-*-1 3:00` | at 3 AM on the first day of each month |
| `hourly`, `monthly` | the named intervals |
| `*:0/15` | every quarter hour |

On Catena Pro and Catena Business, there is no limit on how often a job runs. Without a paid subscription, the backup runs at most once a week, for example `Sun 3:00` or `weekly`, and the vulnerability watch at most once an hour, for example `hourly`; the day and time of the backup are yours to choose. A schedule that runs either job more often is refused with a message such as "backup: this schedule runs it as often as every 1 day 0 hours. Without a paid subscription the backup runs at most once a week. Choose a weekly or less frequent schedule, such as Sun 3:00, or subscribe to Catena Pro for daily and custom schedules." A backup you start by hand with **Back up now** does not count toward the weekly limit. The **Full syntax reference** link opens the complete syntax.

### Check tool

On **Maintenance** > **Schedule and steps**, under **Check a schedule**, type an expression and press **Check**. The panel replies "Read as: `<normalized form>`" and the next three run times, before anything is saved. Each job also has its own **Check** button and a read-only **Next runs** line. A value you check stays on the page, marked "Not saved", until you save it. An invalid expression is refused.

## Turning a job on

1. Open the tab of the job (see the list at the top of this page).
2. In the job's section, edit **Schedule** if the default does not suit, and tick **Run on this schedule**.
3. Press **Save schedules**. The page confirms with "Schedules saved and applied to this server." A refusal reads "This server did not accept the schedule." followed by the reason.

Saving also sets when the dashboard expects each job to report: a job is late when it reports no run by its new schedule plus a margin (see [Alerts](/en/configuration/alerts/)). A job that is turned off, or that your edition does not run, is never late.

When no backup is scheduled, the page warns "Nothing is scheduled on this server, so no backup will run. Turn on the backup schedule on the Schedule and retention tab, under Backups."

## How many backups to keep

On **Backups** > **Schedule and retention**, under **How many backups to keep**, five numbers decide what survives pruning. Each row is kept independently.

| Field | Default |
|---|---|
| **Most recent** | 0 |
| **Hourly** | 24 |
| **Daily** | 7 |
| **Weekly** | 4 |
| **Monthly** | 6 |

Keeping the last 8 and 24 hourly on a quarter-hour schedule holds 8 backups across the last two hours and 22 more across the rest of the day. A zero means none are kept on that basis. Every number must be a whole number of zero or more, and at least one must be above zero: all zeros would delete every snapshot on the next prune, so the save is refused. The numbers apply even when no job is enabled.

Backups past these numbers are removed once a day, with the first backup after midnight in the server's time zone, and before each offsite copy, so the write-once storage receives only the backups you keep. Until then, every backup stays listed and can be restored.

## When the subscription lapses

The backup keeps running once a week and the vulnerability watch every hour. When the saved backup schedule was faster than weekly, or the backup ran only as a step of the maintenance, it runs at the default time (Sunday 3 AM) until you save a weekly schedule or the subscription returns. When the saved watch schedule was faster than hourly, the watch runs every hour. The page names what each one runs in place of the saved schedule. Every other job stops. The saved schedules and retention numbers are kept, and the saved schedules return with the subscription. Applications, their data and manual backups are not affected. The Log and the bell record the lock.

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| "scheduling this lane needs an active Catena Pro licence" | The job needs Catena Pro or Catena Business, and the server has no active subscription. Check **Server settings** > **Subscription and support**. |
| "backup: this schedule runs it as often as every ..." | Without a paid subscription, the backup runs at most once a week and the vulnerability watch at most once an hour. Choose a slower schedule, such as `Sun 3:00`, or subscribe to Catena Pro. |
| "This server runs the backup on ..." or "This server runs the vulnerability watch on ..." | The saved schedule is faster than a server without a paid subscription may run. The line names the schedule that runs instead. Save a weekly (backup) or hourly (watch) schedule, or renew the subscription. |
| "Nothing is scheduled on this server, so no backup will run." | No backup schedule is on. Turn on **Backup** and save. |
| "This server did not accept the schedule." | The reason follows the message; most often an expression that does not parse. Use **Check**. |
| "Could not reach this server to read or change the schedule." | The host did not answer; retry in a moment. |
| A job did not start at the set time | The previous run was still going, or the server was off. A missed run starts when the server starts again. |
| Turning on **Off-site heartbeat** is refused | The off-site heartbeat address in **Monitoring** > **Alert settings** is empty or not a web address (`http://` or `https://`). Save it there first. |
