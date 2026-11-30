---
title: "Alerts"
description: "Choosing which alerts the server sends and where they go: email addresses and webhook addresses, the test alert, the Alerts tab, the off-site heartbeat address, and how service, resource and job alerts reach you."
---

The server tells you about its own events: an update available or failed, a vulnerability, a restart needed, a certificate not renewed, the paid features locking, and alerts that stop reaching a destination. Every alert is off until you turn it on, except the alert about the paid features locking (the row **The paid features are locked**). Each alert goes to the email addresses you list and to the webhook addresses you save, on every edition.

Alerts about services and resources come from two other on-server tools: the server's own uptime check (is each service and address answering) and Beszel (are CPU, memory and disk healthy). They hand their alerts to the control panel, which sends them like every other alert, and you choose them in the same section. The scheduled jobs report each run to the control panel itself, which raises a job that failed or did not run. The overview is in [Monitoring and alerts](/en/features/monitoring-alerts/). This page covers the settings and the first-time wiring.

## Fields

**Monitoring** > **Alert settings** holds these fields, then the **Webhook addresses** card below it.

| Field | Purpose |
|---|---|
| **Alert email addresses** | Up to ten email addresses, each just the address, separated by commas or spaces. Leave it empty to send to the admin email. |
| The grid of alerts | One row for each event, and a checkbox in each of the columns **Alert**, **Message when it ends** and **Remind every seven days**. See [Alert types](#alert-types). |
| **Lowest vulnerability level named in alerts** | The threshold of the vulnerability alerts. **Exploited vulnerabilities only** names the ones CISA lists as exploited. **Exploited and critical vulnerabilities** adds the critical ones fixed by an update on offer. **Exploited, critical and high vulnerabilities** adds the high ones fixed by an update on offer. It reads as the first one until you choose another. |
| **Off-site heartbeat address** | The ping address of a check at an outside monitoring service, such as a free healthchecks.io check. Used by the off-site heartbeat (Catena Pro), which you turn on in the **Off-site heartbeat** section of the same tab (see [Schedules](/en/configuration/schedules/)). See [Off-site heartbeat](#off-site-heartbeat). |

A blank **Alert email addresses** field leaves the list as it is. To empty the list, tick **Send to the admin email only** under the field and save. Nothing is saved while an address is refused: the field shows "Up to ten email addresses, each just the address, separated by commas or spaces."

The section ends with **Save**, **Send a test heartbeat** and **Send a test alert**. A save takes effect at once and restarts nothing. Everything in the section is free except the off-site heartbeat: without Catena Pro, its address and its **Send a test heartbeat** button are shown locked, with a notice.

## Alert types

Each alert has its own row in the grid, named as in the first column. Tick **Alert** to be told when it happens. A failure alert has two more boxes in its row, **Message when it ends** and **Remind every seven days**. An alert that asks you to do something has the first of the two, and **An emergency patch runs, whatever its outcome** has neither, so its cells are empty. Every box is unticked until you tick it, except **Alert** on the row **The paid features are locked**, which is ticked; its **Message when it ends** is unticked. Press **Save** to apply the boxes: a box you leave unticked is off.

| When this happens | Raised when | Message when it ends | Reminder |
|---|---|---|---|
| **A panel update is available** | A newer version of the control panel is on offer. | The panel now runs it. | No |
| **An application update is available** | An update is on offer for an application. One alert for each application. | No update is on offer any more. | No |
| **An application update fails** | An update failed its checks and was rolled back, or the deployment of the application failed. | An update of the application succeeded. | Yes |
| **An application has a vulnerability** | The vulnerability watch alerts on an application, by the rule in [Security alerts](/en/configuration/vulnerabilities/#security-alerts-every-edition), at or above the level you chose. | No vulnerability at that level remains, or the application is gone. | No |
| **An update fixes a vulnerability** | An update on offer replaces the images of an application that carries those vulnerabilities. | The update was applied, or the vulnerabilities are gone. | No |
| **An emergency patch runs, whatever its outcome** | An emergency patch request ran, whatever its outcome: patched, refused, rolled back, rollback not finished, not verified, or nothing moved. | Never ends. | No |
| **A restart is needed** | Installed updates take effect only after the server restarts. | The server restarted. | No |
| **A restart fails** | A restart by the maintenance did not bring everything back. | A later restart brought everything back. | Yes |
| **A certificate is not renewed** | An application's certificate is missing, has a fifth of its life left, or a renewed one has not reached the application for over a day. | The certificate was renewed. | Yes |
| **The paid features are locked** | The subscription locks the paid features. See [Subscription](/en/configuration/subscription/). | The features unlocked, or the key was removed. | No |
| **The subscription check is failing** | The subscription service has not been reachable to confirm the key. The paid features stay unlocked during the grace period. | The service answered, the grace ended, or the key was removed. | No |
| **Alerts are not delivered** | A destination has failed for a day. | Delivery to it works again. | Yes |
| **A service is down** | The uptime check finds a service or an address down: Catena's own services, an application, or an address you added under [Uptime check](#uptime-check). One alert, then one more when it is back if the message when it ends is on. | The uptime check finds the address answering again. | Yes |
| **The resource monitor raises a rule, or the server goes silent** | The resource monitor (Beszel) raises one of its rules: the server silent, or processor, memory or disk past its threshold. See [How service and job alerts flow](#how-service-and-job-alerts-flow). | The resource monitor reports the rule clear. | Yes |
| **A backup fails** | A backup run failed. A backup held after a restore raises this alert only: the offsite copy and the restore test record a skipped run. | A later backup succeeded. | Yes |
| **A restore test fails** | A run of the restore test failed. | A later restore test succeeded. | Yes |
| **An offsite copy fails** | A run of the offsite copy failed. | A later offsite copy succeeded. | Yes |
| **A backup repository check fails** | A run of the backup repository check failed. | A later backup repository check passed. | Yes |
| **A scheduled job is late** | A job reported no run by its schedule plus a margin (see the rule below), or the maintenance, the vulnerability watch or the off-site heartbeat ended a run failed. | The job reported a run that passed. | Yes |

How an alert behaves:

- **Turning an alert on sends what is open now,** once. An emergency patch that ran while its alert was off is not sent later.
- **One message for each alert type** carries everything due for it at that moment, so several applications raising the same alert together arrive as one message. When **An application has a vulnerability** and **An update fixes a vulnerability** are both on, one message names the vulnerabilities and the update.
- **A reminder** repeats an alert that is still open every seven days.
- **A job is late** when it reports no run by its schedule plus a margin. A job that is turned off, or that your edition does not run, is never late.
- **Nothing is sent without a destination.** With no outgoing mail and no webhook address, an alert that is on stays quiet. **Send a test alert** says so.

## Destinations

### Email

Each alert goes as one email to each address of the list, or to the admin email when the list is empty, through the service chosen in [Outgoing email](/en/configuration/email/). With **No outgoing mail**, no email is sent and only the webhook addresses are used.

The subject reads `Catena yourdomain.com: panel update available / mise à jour du panneau disponible`. The body is in English, then `--`, then French, and each language ends with where to turn the alert off.

### Webhook addresses

The **Webhook addresses** card sends alerts to chat and notification services that take a web address. Paste up to ten addresses, separated by spaces, in **Webhook addresses, separated by spaces, up to ten**, then press **Save the webhook addresses**.

- **Only public https addresses are accepted.** An address that leads to the server itself, its containers, a private network or a local network is refused, at saving and at every sending. A redirect is not followed. A refused address is listed by its position with the reason, for example "Address 2: the address must start with https://.", and nothing is saved until every address passes.
- **Saving replaces the whole list.** The addresses stay on the server and are never shown again. The card shows how many are saved, and each one's position and host, for example "Address 1: chat.example.net". It never shows an address.
- **To remove them all,** tick **Remove every webhook address** and press **Save the webhook addresses**. A blank field without the box saves nothing.

Each address receives one POST for each message, with `Content-Type: application/json`, and a 2xx answer counts as delivered:

```json
{"title": "...", "text": "...", "content": "...", "allowed_mentions": {"parse": []}}
```

`text` and `content` hold the same words: the English text, `--`, then the French, at most 2000 characters, with the longest lists shortened to "and `<count>` more". `allowed_mentions` asks services that read it, such as Discord, not to notify anyone named in the text. Each address is its own destination: one that fails does not hold back the others.

| Service | Address to paste | Reads |
|---|---|---|
| Slack incoming webhook | The address Slack gives. | `text` |
| Discord webhook | The address Discord gives. | `content` |
| Matrix (hookshot generic webhook) | The address hookshot gives. | `text` |
| ntfy | `https://HOST/TOPIC?tpl=yes&t=%7B%7B.title%7D%7D&m=%7B%7B.text%7D%7D`, with your ntfy host and topic in place of `HOST` and `TOPIC`. | The template in the address. |

After saving, press **Send a test alert** to see whether the service takes the message.

### Send a test alert

**Send a test alert** sends one test message to every destination at once, whatever the alert switches say, and answers beside the button:

- "A test alert was sent to every destination."
- "The test alert did not reach every destination." followed by each destination that failed and why.
- "The test alert reached no destination."
- "Nothing to send to yet: set up outgoing mail, or add a webhook address."

The result also updates the state of each destination on the **Alerts** tab.

A destination that does not answer is tried again after a longer wait each time, up to one hour, and given up on after 24 hours. The reason is always in words: "the mail relay could not be reached", "no answer came in time", "the secure connection failed", "the mail relay refused it (code `<number>`)", "the service answered with error `<number>`", "the address leads to this server or a private network, where alerts are not sent", or "the sending failed".

## The Alerts tab

**Monitoring** > **Alerts**, for an administrator, shows what the server has raised and where it goes. Its **Alert settings** link opens **Monitoring** > **Alert settings**.

- **Sending** gives the time of the last check, says whether the emails go to the admin email or how many addresses the list holds, and warns when outgoing mail is not set up.
- **Destinations** lists each destination by its kind and position, and a webhook by its host, never by its address, with its state: "Working. Last delivery `<time>`.", "Nothing has been sent to it yet.", "The last attempt failed (`<time>`): `<reason>`." or "Failing since `<time>`: `<reason>`."
- **Open alerts** lists what is open now, since when, whether it was sent or is waiting to be sent, and when the next reminder is due.
- **Recent history** lists what happened in the last 30 days: alert raised, condition ended, message sent, ending message sent, reminder sent, sending given up and dropped.

When a destination has failed for a day, the bell in the top bar lists an error that reads "Alerts are not reaching one of their destinations. Fix it on the Alert settings tab, under Monitoring: Send a test alert tries each one." The **Alerts** tab shows which destination. When the row **Alerts are not delivered** is ticked, the server tells you through the other destinations that an alert did not arrive.

## Uptime check

The server checks its own services and every address of its applications by itself (see [Monitoring and alerts](/en/features/monitoring-alerts/)). **Monitoring** > **Uptime** also holds the **Uptime check** section, where you list other web addresses to check the same way, such as a device at home or on your tailnet. Private and local addresses are allowed.

| Field | Purpose |
|---|---|
| **Other addresses to check** | Up to 20 web addresses, http or https, separated by commas or spaces, with no user name or password in the address. |

The field reads "Each address is checked every minute, like the applications. It is up when it answers without an error; a redirect counts as an answer." To empty the list, tick **Check no other address** and save. An address that cannot be checked is listed by its position with the reason, for example "Address 2: holds a user name or password", under "These addresses cannot be checked:". The other reasons are "not a web address (http or https)", "no server name", "longer than 2048 characters" and "more than 20 addresses". Each address you add is listed under **Other addresses** on the **Uptime** tab, and, like any other address, the server raises an alert when it is down (the row **A service is down**) (see [Alert types](#alert-types)); it never holds back the updates of the maintenance (see [Schedules](/en/configuration/schedules/)).

## Off-site heartbeat

A monitor on the server cannot report an outage that takes the whole server down. The off-site heartbeat closes that gap: on its schedule, the server checks that its uptime check, resource monitor, alert intake and alert sending work, then calls the off-site address. A plain call means all is well; a failure call names the monitors that stopped answering; no call at all means the server is down, and the outside service raises the alert. Saving the address alone sends nothing: the heartbeat runs once you turn it on in [Schedules](/en/configuration/schedules/), where its section shows the period and grace time to set on the outside check. When your subscription ends, the calls stop, so pause the outside check then.

**Send a test heartbeat** runs the heartbeat once now, on the saved address, and shows beside the button whether the outside service took the call, or which monitor on the server did not answer. It needs Catena Pro.

## How service and job alerts flow

Service, resource and scheduled job alerts are all sent by the control panel, to the email addresses and webhook addresses of **Monitoring** > **Alert settings**, through the service chosen in [Outgoing email](/en/configuration/email/).

1. The uptime check checks Catena's own services (the admin panel, Keycloak, Beszel and, once a domain is set, the Cloudflare tunnel), every address of every application and the addresses you added, every minute. After 3 failed checks in a row it raises an alert, and after 2 good answers it resolves it.
2. The uptime check posts each alert to the control panel, which sends it when the **Alert** box of the row **A service is down** is ticked.
3. Beszel watches the server with rules created once and never overwritten: status (agent silent) for 5 minutes, CPU at 90% for 10 minutes, memory at 90% for 10 minutes, disk at 85% for 10 minutes. It posts each alert to the control panel, which sends it when the **Alert** box of the row **The resource monitor raises a rule, or the server goes silent** is ticked.
4. Scheduled jobs (backup, repository check, restore test, offsite copy, maintenance, vulnerability watch, off-site heartbeat, restart probe) report each run to the control panel. When a run fails, the server raises the job's own alert, in the rows **A backup fails**, **A restore test fails**, **An offsite copy fails** and **A backup repository check fails**, or, for the other jobs, in the row **A scheduled job is late**. The control panel itself notices a job that missed its run, by its schedule plus a margin. The maintenance reports to the backup and offsite copy only while its backup and offsite copy steps are on (see [Choosing the steps](/en/configuration/schedules/#choosing-the-steps)). When the vulnerability watch cannot run, the server also raises an alert, in the row **A scheduled job is late** (see [the second alert on the Vulnerabilities tab](/en/configuration/vulnerabilities/#alerts)).

## Send error reports to Catena support

**Server settings** > **Subscription and support**, in **Error reports to Catena support**, lets a server tell Catena when one of Catena's own checks fails or recovers. It is on every edition and off until you turn it on. On Catena Pro or Catena Business, support can then help you before a small fault becomes a large one. Without a paid subscription, the reports help Catena find and fix problems in the product: the server signs up with a random install identity it keeps for itself, tied to no licence, and a report opens no support ticket.

To turn it on:

1. Read the report the section shows. It is the report this server would send right now.
2. Tick the box that confirms you agree, then press **Turn error reports on**. Within five minutes the server signs up with Catena support.

To turn it off, press **Turn error reports off**. The server stops sending at once and signs off.

A report names each open alert and failing check, since when, the application it concerns, your Catena version and your edition. It never names a vulnerability. It never holds what is inside your applications: no files, log lines, user accounts, email or network addresses, or domain names. A report is sent only when the list of failing checks changes or a one-off event happens.

Below the switch, the section lists the last 100 reports sent, newest first, each with the exact text that left the server and whether Catena support received it.

When a failed job wrote text about what went wrong, that text stays on your server. Without a paid subscription, it is not sent. On Catena Pro or Catena Business, the list offers it for each report that has some:

- **Download the job output** saves the text as it is.
- **Review and send to Catena support** opens the text in a box. Remove whatever you do not want support to see, then press **Send this text to Catena support**. Only the text in the box is sent, and the list shows exactly what you sent.

Support tickets and replies come with Catena Pro and Catena Business, and support answers Monday to Friday, 08:00 to 17:00. Error reports are not round-the-clock monitoring, and a server that is switched off or cannot reach the internet sends nothing: for that, use the [off-site heartbeat](#off-site-heartbeat).

## Where to look

- **Monitoring** > **Uptime** in the admin panel: the state of every checked service and address, with its share of the last 24 hours, 7, 30 or 90 days.
- `https://beszel.yourdomain.com`: Beszel, with the server's resource graphs.
- The **Overview** of the admin panel: the title of **Resources** opens Beszel, the title of **Monitoring** opens the **Uptime** tab, and the title of **Alerts** opens the **Alerts** tab. The **Alerts** card lists what needs attention now (each scheduled job that failed or is late, a pending restart, and each resource alert, named by its key), and "No alert" when there is nothing; the services that are down are on the **Monitoring** card; the **Scheduled jobs** card names each job that is turned on, with a grey dot and "not reporting yet" for one that has not reported.

You can change the subdomain names in [Domain and Cloudflare](/en/configuration/domain/).

## Troubleshooting

- An alert you turned on never arrives: check that a destination exists (outgoing mail set, or a webhook address saved), then press **Send a test alert**. The **Alerts** tab shows each destination's state and what is waiting to be sent.
- An alert arrives only once: an alert is sent once while its condition lasts. Turn on its reminder to hear about it again every seven days.
- Nothing arrives by email, but webhooks work: **Send mail through** is set to **No outgoing mail** in **Server settings** > **Mail**, or the mail went to the spam folder.
- A webhook address is refused: it must be a public https address, and not one that leads to this server or a private network. The card lists each refused address by its position with the reason.
- A job shows failed or late on the **Overview**: the job failed, or did not run at its schedule. Check the **Log** and [Schedules](/en/configuration/schedules/).
- A failed or late job sent no message: turn on its alert in **Monitoring** > **Alert settings** (the rows **A backup fails**, **A restore test fails**, **An offsite copy fails**, **A backup repository check fails** or **A scheduled job is late**). Every one is off until you do.
