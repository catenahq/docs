---
title: "Backup, restore, and migrate"
description: "Encrypted backups to storage you own, restores from the panel, migrating to another server, and leaving Catena with standard tools."
---

Encrypted copies of all app data and of the server's own configuration go to S3 storage you own. You can rebuild a lost server on a new machine from the backup address, the storage keys and the backup password alone. You can roll back a running server from the panel, and migrate a whole server to another with minutes of downtime.

## How backups work

- **Storage and encryption.** restic encrypts on the server before anything is uploaded. The repository is one address, written `s3:https://<endpoint>/<bucket>`, which you enter in **Backups** > **Destination** with its two S3 keys. The server generates the backup password there, under **Backup password**, shows it once and holds it nowhere else, so save it in a password manager. You can check it against the repository or change it, which re-keys the repository.
- **What is included.** App data and volumes, the server's configuration (including `/etc/catena/config.json`) and the audit trail. You declare extra folders in **Other folders to back up**, such as a disk you attach for an app's files (see [Keep an application's files on a disk you attach](/en/configuration/backups/#keep-an-applications-files-on-a-disk-you-attach)); a container that mounts a path outside the backup set makes the run fail rather than silently skip it.
- **Databases.** Before each snapshot, every running PostgreSQL, MariaDB, MySQL and MongoDB database server is exported, and each database file an application declares is copied whole. Every export and copy is checked complete before the backup counts, and a failed export or check fails the backup and names the application in the alert (see [What a backup contains](/en/configuration/backups/#what-a-backup-contains)).
- **Running apps.** Every running app with files is held for the whole backup: all its services but its database servers are stopped and its address shows a maintenance page, or it is put in the backup mode its entry declares. Database-only apps keep running. The backup takes one snapshot and fails, keeping no copy, when something outside a held app writes its files or an app starts during it. The maintenance events of the backup name each held app and the time it stayed held.
- **Retention.** The defaults keep 24 hourly, 7 daily, 4 weekly and 6 monthly snapshots, which you can edit in **Backups** > **Schedule and retention**. Backups past these numbers are removed once a day, and before each offsite copy. Until then every backup stays listed and restorable.
- **Cadence.** **Back up now** is always available in the header of the **Backups** tabs. A backup schedule (Sunday at 03:00 by default) is off until you turn it on. Without a paid subscription it runs at most once a week, on the day and time you choose; Catena Pro and Catena Business add daily and custom cadences. Each run is reported to the dashboard's alerts: when a backup fails, you are alerted in the row **A backup fails**, and when a backup does not run, in the row **A scheduled job is late**, once you have ticked those rows (see [Alerts](/en/configuration/alerts/)).
- **Browsing.** You can browse the backups read-only and make a file of the latest one from **Restore** > **This server's backups** without a restore.

## Restore

The **Restore** area has a tab for each source. **This server's backups** restores everything from this server's backups. **Another server's backups** restores from another server's backups, or from a copy such as the offsite copy, given its address, backup password and storage keys, held in memory only. The panel, sign-in and the connection stay up while applications are replaced. You can resume an interrupted restore with the same backup. A backup newer than the running version is refused. A restore loads every database export back. A database that does not start on its restored files is started empty and loaded from its export, and its restored files stay on the server, named in the restore's report. The applications a restore brings back stay stopped until you start them from **Restore** > **After a restore**, and a migration starts them with the server. After a rebuild or a migration, the previous server's audit trail is kept beside the new one, and every export carries it. See [Restore and migrate](/en/configuration/restore-and-migrate/).

## Migration

A new server pulls from the old one with **Migrate a live server here**, on **Restore** > **Move a server**. On the old server, the same tab opens a 4-hour window under **Allow this server to be moved** and shows a one-time migration ticket and pairing code, and the new server reaches the old one over SSH with them. Most data is copied while the old server keeps serving. Up to the final backup check you can call off the migration and the old server puts itself back in service. Both servers must run the same version. The subscription key moves with the data.

## Offsite copies

**Offsite copies** keeps a write-once copy of the backup repository in a locked bucket (Object Lock) at a different provider, additively: nothing is ever deleted. You can restore from a copy where it is, or put a bucket back from it. A copy of any other bucket is a plain scheduled copy that no restore matches to an application.

## What each edition adds

Community has manual backups, a scheduled backup at most once a week, snapshot browsing, whole-server restore and rebuild, and the receiving side of a migration. Catena Pro adds daily and custom backup schedules, the other schedules, restoring a single app, the restore report and the source side of a migration, and Catena Business adds offsite copies and the [restore report](/en/configuration/restore-and-migrate/#restore-report)'s item-by-item detail. See the [edition comparison](https://catena.run/en/#pricing).

## Limits

- You need an S3-compatible repository, and if you lose the backup password the backups become unreadable.
- Restoring one app does not roll back the server's settings.
- A backup brings an app's database and its files back to that backup's moment, because an app with files is held during the backup.

## Configuration

- [Backups and S3 storage](/en/configuration/backups/)
- [Schedules](/en/configuration/schedules/)
- [Restore and migrate](/en/configuration/restore-and-migrate/)

## Leaving Catena

Catena is a convenience layer over standard, open tools. Everything on the server lives in formats those tools can read and restore, so leaving costs convenience, never data. The commands below are the ones Catena runs behind its buttons.

What you own, and where it lives:

- **Application data**: each app keeps its database and files on the server in its own standard format.
- **Backups**: a standard [restic](https://restic.net/) repository in a bucket you own, readable by any computer with restic.
- **Settings and internal credentials**: a readable file at `/etc/catena/config.json`, included in every backup.
- **Sign-on accounts**: stored by Keycloak in its own database on the server and exportable with Keycloak's tools.

Three items must live outside the server: the backup repository address, the storage access keys and the backup password (all visible in **Backups** > **Recovery keyset**). With those and any computer, you can recover the data, with or without Catena.

Back up without the panel. The panel's button starts a system service, which you can also start by hand:

```sh
sudo systemctl start catena-backup.service
```

To work with the repository directly, load the connection settings the server already stores, then use plain restic:

```sh
sudo bash -c 'set -a; . /etc/catena/backup.env; set +a; restic snapshots'
```

Restore without the panel. You can restore any file or folder from the latest snapshot:

```sh
sudo bash -c 'set -a; . /etc/catena/backup.env; set +a; \
  restic restore latest --target / --include /path/to/restore'
```

After a restore, the applications it brought back stay stopped. Start them without the panel with the command below, repeating `-app` for each application. The name is the application's name as Docker lists it, such as `catena-nextcloud`. A name the restore did not leave stopped is refused, and the refusal lists the ones it did. It runs the same start as **Restore** > **After a restore**: the database check and the release from backup mode. The start ends there, without a configuration update.

```sh
sudo catena-recovery start-apps -app <name>
```

Apps run under Docker's own orchestrator, so standard Docker commands let you list them and stop or start any one of them:

```sh
docker service ls
docker service scale <name>=0
docker service scale <name>=1
```

Scaling to zero is the stop, and back to one is the start. An application a restore left stopped has no service until it is started, so `docker service scale` does not start it. You rebuild a whole server from the keyset by following [Restore and migrate](/en/configuration/restore-and-migrate/), which works without the admin panel.

### Remove the admin panel and keep the apps

The panel is one Docker service named `catena-admin`. Your apps, their data, the backup tools and the single sign-on run as separate services and files on the server, so removing the panel leaves them as they are.

1. Keep the recovery keyset outside the server (**Backups** > **Recovery keyset**), and take a last backup:

   ```sh
   sudo systemctl start catena-backup.service
   ```

2. Remove the panel:

   ```sh
   sudo docker service rm catena-admin
   ```

3. Check that the panel is gone and the apps still run. `catena-admin` is no longer listed, and each app shows all its replicas (for example `1/1`):

   ```sh
   docker service ls
   ```

4. If a restore left apps stopped, start them as shown above with `sudo catena-recovery start-apps`.

5. Optional: hand the server's operating system updates back to Debian by running the uninstall from your computer, as described in [Re-run, upgrade and uninstall](/en/installation/#re-run-upgrade-and-uninstall). It does not remove the apps or the panel.

Do not run the install again afterwards: it creates the panel service again.

What keeps running: each app and its data, and the public addresses of your apps. What stops: the panel's address and sign-in, and everything you did from it, such as the Overview, the settings, the schedules, the update buttons, the monitoring alerts and restores from the Restore page. From then on, back up with the commands above, restore with restic or [Restore and migrate](/en/configuration/restore-and-migrate/), and update an app by editing its compose file in its folder and redeploying it with Docker.

### Restore one app on any machine

You can bring one app back on any machine that has Docker and restic, without Catena. The backup keeps each app in a folder named after it, holding its compose file (`docker-compose.yml`), its settings in `.env` and a note of where the file came from. Its data lives in Docker volumes that carry its name. Before you start, set `RESTIC_REPOSITORY`, `RESTIC_PASSWORD`, `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` in your shell from the keyset. On the server itself, load them as shown above.

1. Restore the app's folder and its volumes into an empty directory. Replace `<app>` with the app's name and `<volume>` with each of its volumes (`docker volume ls` on the server lists them):

   ```sh
   restic restore latest --target /recovered \
     --include /srv/catena/compose/<app> \
     --include /srv/catena/docker/volumes/<volume>
   ```

2. Create each volume and copy its data in:

   ```sh
   docker volume create <volume>
   sudo cp -a /recovered/srv/catena/docker/volumes/<volume>/_data/. \
     /var/lib/docker/volumes/<volume>/_data/
   ```

3. On a machine that does not run Docker swarm yet, prepare it once. Catena's apps run as swarm services on a network named `catena-network`, on a node labelled `catena.role=data`:

   ```sh
   docker swarm init
   docker network create --driver overlay catena-network
   docker node update --label-add catena.role=data self
   ```

4. Start the app from its folder, with the settings in `.env` loaded:

   ```sh
   cd /recovered/srv/catena/compose/<app>
   set -a; . ./.env; set +a
   docker stack deploy -c docker-compose.yml <app>
   ```

The compose file names the exact image versions that were running, so the app comes back at the version its data expects.

To move away entirely:

1. Export what you need with each app's own tools.
2. Point your domain elsewhere at your DNS provider whenever the time comes; nothing on the server depends on Catena to keep serving until then.
3. Keep the backups: the restic repository stays readable with restic alone for as long as you keep the keyset.

Deleting the admin panel changes nothing about the data or the running apps. What you give up is the automation and convenience: one-command recovery, monitoring wiring, managed updates and the panel itself. Never the data.
