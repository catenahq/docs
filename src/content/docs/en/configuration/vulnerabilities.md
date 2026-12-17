---
title: "Vulnerabilities"
description: "Where known vulnerabilities show on a Catena server, how they are found, alerted on and patched, the software inventory, and how the control panel image is verified."
---

A server reports known vulnerabilities (published CVEs) in two places: the software in the running application images, and the packages of the host operating system. Findings are informational: they never stop the maintenance by themselves. The update engine uses the same scans to avoid adopting a release that makes things worse.

## Prerequisites

- Every action is yours to take by hand on every edition: the security alerts, the [Vulnerabilities tab](#vulnerabilities-tab), **Check now** and the one-step patch (see [Security alerts](#security-alerts-every-edition)). Catena Pro runs the same actions on their own, as the automatic patch does. Catena Business adds accountability: the full list of vulnerabilities, the software inventory and the software bill of materials (SBOM) of each image, with the reports (see the [edition comparison](https://catena.run/en/#pricing)).
- The image and package scans run as part of the maintenance, which needs Catena Pro or Catena Business (see [Schedules](/en/configuration/schedules/) and the [edition comparison](https://catena.run/en/#pricing)). Until the vulnerability watch has run, the **Known vulnerabilities** card reads "Not measured yet".
- The scanner ships with the server. If the scan reports it missing, press **Apply the saved settings** in **Server settings** > **Updates and configuration** (see [Server settings](/en/configuration/server/)) to put it back.

## Where findings show

### Known vulnerabilities card

On the **Overview**, the **Known vulnerabilities** card reads what the vulnerability watch found (see [Security alerts](#security-alerts-every-edition)), on every edition. Its big number is the count of applications to update: those with an update on offer that moves an image carrying a vulnerability the watch alerts on and that has a fixed version. An application has an update on offer when its card shows one: "Update available", or the update the maintenance offers an app added from a repository, which moves every image of the app, where "Update available" moves the image of the app's main address. An app whose folder or settings cannot be read has none. The dot beside it is red while attackers exploit any vulnerability the watch found, amber while the watch alerts on one, and green otherwise. When the big number is above 0, the card reads "Check the Applications tab to find which app needs an update." and offers **Open Applications**. It adds "A fix exists for the package, with no update on offer yet, in `<count>`." for alerting findings fixed in their package that no update on offer moves, and "No fix yet in `<count>`." for those with no fixed version; each alerting vulnerability is in exactly one of the three counts. When the big number and the first of these two are both 0, it reads "No application needs an update for a known vulnerability." Under "Checked `<time>`.", the link **All vulnerabilities**. Before the watch has run, the card reads "Not measured yet", and when the watch has not checked for a while, it says since when. When no email can be sent, it warns you to set outgoing mail in **Server settings**, under **Mail**.

The counts of critical and high vulnerabilities with a published fix, from a Trivy scan of every image of a running container, show in the Compliance report and the Monthly report (Catena Business). A finding there means a fixed version exists upstream, even if the application's image does not carry it yet. Each report lists at most 200 findings. On the first of each month it is archived, and the last three monthly archives are kept on the server.

### Log events

The **Log** (**Reports and logs** > **Log**) records changes in the advisories, from both scans:

| Event | Source |
|---|---|
| `<count>` security advisory(ies) flagged in host packages; tracked for the next update cycle. | Operating system packages |
| Security advisories in host packages cleared. | Operating system packages |
| `<count>` security advisory(ies) flagged in application images; tracked for the next update cycle. | Application images |
| Security advisories in application images cleared. | Application images |
| `<app>` (`<images>`) carries `<vulnerability>` (`<severity>`) in `<packages>`; `<version>` or later fixes it. | Vulnerability watch |
| `<app>` (`<images>`) carries `<vulnerability>` (`<severity>`) in `<packages>`; no fix is published yet: limit access to `<app>` or stop it. | Vulnerability watch |
| `<app>` no longer carries `<vulnerability>`. | Vulnerability watch |
| The vulnerability watch stops alerting on `<vulnerability>` in `<app>`: it no longer meets the alert rule (exploited, or critical or high and fixed by an update on offer). | Vulnerability watch |
| `<app>` was moved from `<from>` to `<to>` to patch `<vulnerability>`. | Patch |
| The patch of `<app>` to `<version>` against `<vulnerability>` did not hold and was rolled back. | Patch |

## How the scans run

Two steps of the maintenance produce the findings:

1. **Server package scan.** The list of security advisories that apply to the packages installed on the host.
2. **Image scan.** Runs after the application updates, so it reflects the state after any update. The scanner's vulnerability database is refreshed at each run, and the cached copy is used if that fails.

Both are informational and never abort the maintenance. Only a failing backup, backup verification or status check stops it (see [Schedules](/en/configuration/schedules/#maintenance)).

## How the update engine uses the scans

Before an application update, the candidate releases are scanned the same way:

- A release that adds a new high or critical vulnerability is never adopted. The engine falls back to a lower clean release, or the update waits.
- A newer release that removes a high or critical vulnerability from the running one is applied without the usual waiting period.

The rules for tags, labels and rollback are on the [Updates](/en/configuration/updates/) page.

## What to do about a finding

1. Open the **Log** to see which side the finding is on: an application image or a host package.
2. For an application image, a newer release usually removes it. The maintenance applies such a release by itself, without the waiting period, unless the application is labelled `vps.auto-update=off`, its tag is not a full version tag, or it was changed outside Catena (see [Apps changed outside Catena](/en/configuration/updates/#apps-changed-outside-catena)). For an application added from a repository, the fix is a newer version of the application, and it stops at the application's update level when you lowered it: beyond that level, the fix is offered, the Log gives the reason, and an administrator confirms it (see [Apps added from a repository](/en/configuration/updates/#apps-added-from-a-repository)). Otherwise open the application's card on **Apps** > **Applications**: "Update to fix." leads to its **Update** tab, where you update it by hand (see [Update an app by hand](/en/configuration/updates/#update-an-app-by-hand)).
3. For a host package, the automatic security updates apply the fix. If a restart is pending, restart from **Maintenance** > **System packages** > **Restart this server**. **Pending updates** on the same tab lists what is waiting.
4. If no newer release exists yet, the finding stays until the image is rebuilt upstream. The next image scan reports it as cleared in the Log once it is gone.

## Security alerts (every edition)

Your server checks the software of every running application and service against a vulnerability database and CISA's list of vulnerabilities attackers are actively exploiting. The server downloads both as data and checks locally: no list of your software leaves it. The check is the **Vulnerability watch** job (see [Schedules](/en/configuration/schedules/)). It runs every hour on every edition, and without a paid subscription it never runs more often than that. A server that has never saved its schedules runs it every hour.

The watch alerts on each vulnerability that is:

- listed by CISA as exploited, with or without a fixed version; or
- critical or high, and fixed by an update on offer on this server: it has a fixed version in an image that the update on offer of an application moves (see [Known vulnerabilities card](#known-vulnerabilities-card)).

A vulnerability that is not exploited stays silent when it is medium or low, when no fix is published, and when the fix exists only in the package with no update on offer to apply it. An alert lasts, whatever the age of the vulnerability, while anything on the server carries it and the rule above holds, and ends when nothing does. The alert is kept for each application, and its message lists that application's vulnerabilities, at most 20. A vulnerability that stops matching the rule, because the update that fixed it is no longer on offer, ends too: the **Log** records that the watch no longer alerts on it.

Every vulnerability the watch alerts on is on the [Vulnerabilities tab](#vulnerabilities-tab) in every edition.

The message names each application that carries vulnerabilities and, for each vulnerability, its identifier, its severity ("exploited" when CISA lists it), the package and installed version, and the version that fixes it, "or later", or "no fix published yet". When an update on offer fixes them, it says so. An update that comes on offer after the message raises **Update fixes a vulnerability**, when that alert is on. Update the application to the fixed version (see [Updates](/en/configuration/updates/)): the alert ends once the watch no longer finds the vulnerability.

The message goes to the destinations of **Monitoring** > **Alert settings**: the alert email addresses, or the admin email when the list is empty, through the outgoing mail you set in **Server settings** > **Mail** (see [Outgoing email](/en/configuration/email/)), and the webhook addresses you saved. It is off until you turn on **Vulnerability in an application**, and **Lowest vulnerability level named in alerts** sets the threshold: exploited vulnerabilities only (the default), exploited plus critical ones fixed by an update on offer, or those plus high ones (see [Alerts](/en/configuration/alerts/)). With no outgoing mail and no webhook address, nothing is sent: the findings show on the **Known vulnerabilities** card of the **Overview** and on the [Vulnerabilities tab](#vulnerabilities-tab) only, and when outgoing mail is off the card reads "No email can be sent: set outgoing mail in Server settings, under Mail."

Once the watch has run, the **Known vulnerabilities** card of the **Overview** shows what it found, on every edition: the number of applications to update, when the watch last checked and a link to the [Vulnerabilities tab](#vulnerabilities-tab) (see [Known vulnerabilities card](#known-vulnerabilities-card)).

On every edition, you also start a check on request and the one-step patch yourself. Catena Pro adds the automatic patch, and Catena Business the full list and the software inventory, described below.

## Vulnerabilities tab

The vulnerability watch (see [Security alerts](#security-alerts-every-edition)) refreshes its vulnerability database when the one in use is six hours old.

Open **Security** > **Vulnerabilities**. The tab opens with the **Summary**: when the findings were made, the age of the vulnerability database and the version of CISA's list in use, the warnings below, **Check now** and **Last patch**. Without Catena Business, it opens with the card **The full list is part of Catena Business**, which says what the full list holds and has a **Subscribe** button. The **Automatic patch** setting and the schedule of the vulnerability watch follow (see [Turn the watch on](#turn-the-watch-on) and [Automatic patch](#automatic-patch)). Each application has a section of its own, named after it: the applications with something to act on come first, those with an exploited vulnerability at the top, each badged **Exploited** or **To fix**; the others follow, then **Not checked**.

The watch records every critical, high and medium vulnerability it finds, and a lower one only when attackers exploit it.

Inside an application, **Can be fixed now** lists the findings with a fixed version that sit in an image the update on offer moves (see [Known vulnerabilities card](#known-vulnerabilities-card)), each with the update: "Update `<tag>` waits on the application's page." links to the application's page, where **Update** moves it (see [Update an app by hand](/en/configuration/updates/#update-an-app-by-hand)), and any other offer reads "Update `<tag>` is available." The other findings with a fixed version stand under "A fix exists for the package; no update of this application is on offer yet.", or, for a service of this server's own infrastructure, "A fix exists for the package; this server's updates move it."; when the last patch found no newer version free of the finding, it also reads "No release of this application fixes it yet." **No fix yet** lists the findings with no fixed version, update on offer or not. Without Catena Business, these two groups list only the findings attackers exploit and those the watch alerts on; under them, a line reads "Critical: `<count>`, High: `<count>`, Medium: `<count>`" for the others, each vulnerability counted once at its highest severity, then "Upgrade to Business to see `<count>` vulnerabilities fixed in their package." or "Upgrade to Business to see `<count>` vulnerabilities without a fix.", a link to what Catena Business adds. With Catena Business, every finding is listed. Each finding shows its package, installed and fixed version, and when it was first seen. A vulnerability CISA lists carries an "exploited" badge with the dates CISA gives and, when it applies, a "ransomware" badge. A vulnerability with no fixed version reads "no fix published yet".

To open the tab, follow **All vulnerabilities** on the **Known vulnerabilities** card of the **Overview**, or on the **Vulnerabilities** tab of an application's own page. It needs an administrator account and no paid subscription; each application's own page shows the same lists on its **Vulnerabilities** tab. The application's card on **Apps** > **Applications** shows administrators a line: an **Exploited** badge when attackers exploit one of its vulnerabilities, then "Vulnerability in this version." (or "Vulnerabilities in this version."), then "Update to fix." while an update on offer clears an alert, a link to the **Update** tab of the application's page; "No update offered yet." when a fix exists in the package and no update moves it; or "No fix published yet." The line itself opens the application's page at its **Vulnerabilities** tab, or this tab for an application not added from a repository.

The Summary shows when the findings were made, the age of the vulnerability database and the version of CISA's list in use. It warns when the watch cannot do its job: no scanner installed, no database yet, a database over 48 hours old, CISA's list not read for over 7 days, or the list of running images unreadable. Findings not renewed for over 32 hours are marked "out of date" and offer no patch. Running services whose image has no software list yet appear under **Not checked**.

### Turn the watch on

The watch is the scheduled job **Vulnerability watch**, set on **Security** > **Vulnerabilities** (see [Schedules](/en/configuration/schedules/)). It runs in one of two places, never both: on its own schedule, or, on Catena Pro or Catena Business, as a step of the maintenance, after its updates, so that it alerts only on what the updates did not fix (see [Choosing the steps](/en/configuration/schedules/#choosing-the-steps)). While it runs in neither, the page says so and its findings are renewed only when a check is started.

### Check now

On every edition, **Check now** runs the watch in the background: a fresh database when the one in use is six hours old, CISA's list, then a check of every application. The page shows the findings a few minutes later.

### Alerts

The alerts follow the rule in [Security alerts](#security-alerts-every-edition). They go to the destinations set in **Monitoring** > **Alert settings**, for the alerts you turned on there (see [Alerts](/en/configuration/alerts/)).

A second alert, in the row **A scheduled job is late**, is raised when the watch itself cannot check: the same causes the page warns about. It goes to the destinations set in **Monitoring** > **Alert settings**, when you turned that alert on (see [Alerts](/en/configuration/alerts/#how-service-and-job-alerts-flow)).

### Patch a vulnerability

The patch is yours to start on every edition. It takes only a vulnerability the page lists for your edition.

1. On **Vulnerabilities**, press **Patch** beside the vulnerability.
2. Read the page **Patch a vulnerability**. It lists the application services carrying it and what the patch does. A patch moves at most 20 services; the others stay listed for the next one. Services the patch does not move, such as those that belong to no application deployed on this server, are listed apart.
3. Tick "I understand that each service listed restarts on its new version, and that a service whose move does not hold goes back to the version it runs now."
4. Press **Patch `<vulnerability>`**.

The patch moves each service to a version that a scan on the server shows free of the vulnerability, even when that version is newer than the usual waiting period (see [Updates](/en/configuration/updates/#waiting-period-and-vulnerability-gate)):

- An application added from a repository moves to the newest version of its repository that is free of it, at most one major version ahead.
- Any other service, including Catena's own services (the database, the proxy, sign-in, the sign-in gates and the tunnel), moves to the oldest version its update policy allows that is free of it.

Before each move, the patch copies the service's database and data. It then checks that the server is as healthy as before and puts everything back if it is not, the same way every update does. It scans the new image again and starts the watch, so the alert resolves once the vulnerability is gone.

A service kept off the automatic updates is moved too when you confirm, with its data copied first; its label stays as it is. A patch of one of Catena's own services holds every other update and patch until it ends. The patch never moves a service to a version outside its update policy: when only a newer version is free of the vulnerability, nothing moves and the page names that version. For an application service, you can then widen its `vps.auto-update` label (see the [label reference](/en/configure-apps/#updates)) and patch again. For one of Catena's own services, one alert names that version.

A scan finds what the scanner can identify. Code that an application's authors copied into it can escape the scan, and so escapes this check.

The patch continues on the server if you close the page. **Last patch** on the **Vulnerabilities** page says where each service got to:

| Result | Meaning | What to do |
|---|---|---|
| Moved from `<a>` to `<b>`. The scan after the move no longer finds the vulnerability. | The patch worked. | Nothing. |
| Moved from `<a>` to `<b>`, but the scan after the move still finds the vulnerability, or could not be made: not verified. | The service stays on the new version and the scanner still finds the vulnerability. | Check the reason shown, then watch for a later release. |
| The move did not hold and was rolled back; the version is not offered again. | The health check failed and the service is back on its previous version with its data. | Read the reason shown. |
| The move could not be rolled back cleanly and needs attention. | The rollback did not finish. | Check the **Log** tab and the server's update log. |
| Not moved: no version its update policy allows is free of the vulnerability. `<version>`, past that policy, is. | Only a newer version is free of it. | For an application service, change its `vps.auto-update` label, then patch again. For one of Catena's own services, the alert names the version. |
| Not moved: no published version newer than `<a>` that was scanned is free of the vulnerability yet, or every version free of it brings a new high or critical one. | Upstream has no usable fix yet. | Wait for a new release; the alert stays. |
| Not moved: a scan of the image it runs does not find the vulnerability. | The findings were out of date. | Press **Check now**. |
| Not moved: its label keeps it off the automatic updates. | The automatic patch never moves such a service. | Patch it from this page. |
| Not run: the updates are paused on this server. | The automatic patch waits while updates are paused. | Patch from this page, which a pause does not stop. |
| Not moved: the images could not be scanned, there is no scanner or database yet, the application is stopped, the application or service is no longer deployed, the versions of its image cannot be listed, or the service runs a version on a naming scheme its publisher has left. | The reason follows the message. | Fix the cause it names, press **Check now**, and patch again. |

### Automatic patch

On **Security** > **Vulnerabilities**, the **Patch exploited vulnerabilities automatically** checkbox chooses what the server does about an exploited vulnerability. Press **Save** after you change it:

- Unticked (the default): a person confirms each patch, from this page, on every edition.
- Ticked: each time the watch finds a vulnerability CISA lists as exploited in an application service or in one of Catena's own services, the server patches that service as a confirmed patch would, with the same copy, health check and rollback.

The automatic patch never moves a service kept off the automatic updates, and it waits while updates are paused. It asks about one service and vulnerability at most once a day, so a version published later is still taken. It needs Catena Pro, which automates the patch you start yourself on every edition: the setting can be saved without it, and nothing is patched until the subscription includes it. **Last patch** says "Started by the automatic patch" for its runs.

## Software inventory (Catena Business)

The **Software inventory** tab lists every running service's image with its software bill of materials (SBOM, CycloneDX format) to download, and finds which services carry a package, searched by name or `name@version`. The server makes each SBOM itself, without downloading anything. Open **Security** > **Software inventory**. Without Catena Business, neither the tab nor the SBOM download opens.

- **Find a package**: type a name, for example `openssl`, or `openssl@3.0.15` for one version. The results list each matching package, its version and the services running it. Only the first matches are listed; a longer name narrows the search.
- **Running images**: each service with its application, image, package count and an SBOM to download, for an auditor or another scanner. An image with no SBOM shows why.

The list is empty until the watch or the maintenance has listed the images.

## Verifying the panel image

The control panel runs from a public image, `ghcr.io/catenahq/catena-admin`, pulled without credentials. Each release is published in this order, and the version tag and `latest` are added only at the end, so no tag a server resolves points at an image that failed a step:

1. The image is built for x86_64 and pushed under a commit tag.
2. The exact image digest is scanned with Trivy at high and critical severity, fixable findings only. A finding fails the release.
3. A CycloneDX SBOM (software bill of materials) is generated from that digest.
4. The image is signed with a keyless Sigstore signature, bound to the identity of the publishing workflow and recorded in the public Rekor log. The SBOM is attached to the image as a signed attestation.
5. The version tag and `latest` are pointed at that same digest.

The release workflow also builds the panel binary twice and fails if the two builds differ.

To scan the published image with any scanner, resolve the digest of a version tag, then scan the digest. With Trivy, add `--skip-version-check` and `--disable-telemetry` so the scan does not report to the scanner's maker:

```sh
docker buildx imagetools inspect ghcr.io/catenahq/catena-admin:<tag> --format '{{.Manifest.Digest}}'
trivy image --skip-version-check --disable-telemetry ghcr.io/catenahq/catena-admin@sha256:<digest>
```

To check the signature and read the SBOM with `cosign`:

```sh
IMAGE=ghcr.io/catenahq/catena-admin@sha256:<digest>
cosign verify "$IMAGE" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  --certificate-identity-regexp '^https://github.com/catenahq/catena-admin/\.github/workflows/publish-image\.yml@refs/tags/v'
cosign verify-attestation --type cyclonedx "$IMAGE" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  --certificate-identity-regexp '^https://github.com/catenahq/catena-admin/\.github/workflows/publish-image\.yml@refs/tags/v'
```

Security reports go to security@catena.run.

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| The card reads "Not measured yet" | The vulnerability watch has not run: turn it on in **Security** > **Vulnerabilities** (see [Turn the watch on](#turn-the-watch-on)), or press **Check now**. |
| A line reads "Upgrade to Business to see ..." | Without Catena Business, the page lists the vulnerabilities attackers exploit and those an update on offer fixes, and counts the others. Subscribe to Catena Business to list them all, or update the application to remove them. |
| A finding stays after an update | The image maintainers have not published a fixed rebuild, or the application is held by its label or tag. See the steps above. |
| Counts differ from another scanner | The page lists critical, high and medium findings, and the **Known vulnerabilities** card counts only those the watch alerts on, across the images of running containers. |
