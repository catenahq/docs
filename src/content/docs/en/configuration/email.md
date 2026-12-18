---
title: "Outgoing email"
description: "Choosing the mail service the server sends through, the fields each service needs, what depends on it and the account-side steps for Resend and Brevo."
---

## Choose an outgoing mail service

Open **Server settings** > **Mail** to choose an outside service for the server's automated email. Set one sender address and the credential your provider requires. The panel shows only the fields the chosen service needs. Choose **No outgoing mail** to turn off this sending service.

## What uses it

- Password resets, address confirmations and invitations from the sign-in service (Keycloak). See [Sign-in and people](/en/configuration/sign-in-and-people/).
- The alerts you turn on in **Monitoring** > **Alert settings** (an update available or failed, a vulnerability, a restart needed, a certificate not renewed, the paid features locking), sent to the alert email addresses, or to the admin email when the list is empty. See [Alerts](/en/configuration/alerts/).
- Monitoring alerts to the admin email: a scheduled job such as the backup late or failed, a service that stops answering, the server short of disk, memory or processor. See [Alerts](/en/configuration/alerts/#how-service-and-job-alerts-flow).
- Alerts from the resource monitor to other addresses added in it.
- Email from website applications, such as contact form messages.
- The email sent to you when your paid subscription locks, which is the alert of the row **The paid features are locked**, ticked until you untick it. See [Subscription](/en/configuration/subscription/).

A mailbox application deployed on the server (a mail server app) keeps its own separate settings. Its relay password and its Spamhaus key are set in the **Settings** tab of the mail server's page under **Apps**; the stored value is never shown again.

## Prerequisites

- An account with a sending service, and your sending domain verified there (see the account-side steps below), or an existing SMTP relay.
- An address on that domain to use as sender.

## Fields

In **Server settings** > **Mail**, the **Outgoing mail** section's **Send mail through** offers:

| Option | Meaning |
|---|---|
| **No outgoing mail** | Mail is off. This also turns off password-reset email and alert email; alerts still reach the webhook addresses you saved. |
| **Resend (API key)** | Resend knows its own host and port. |
| **Brevo (API key)** | Brevo knows its own host and port. |
| **Custom SMTP server** | Any SMTP relay. |

Only the fields the chosen option needs are shown:

| Field | Resend | Brevo | Custom |
|---|---|---|---|
| **Sender address** | yes | yes | yes |
| **SMTP server host** | no | no | yes |
| **SMTP server port** | no | no | yes (587, or 465 for a server that takes TLS from the first byte) |
| **Username** | no | yes | yes |
| **API key or password** | yes | yes | yes |

The secret is stored and never shown again; a blank field keeps it. The provider choice is the only value the panel validates ("Choose one of the options offered."). The section ends with **Save and apply**: the services that send mail restart briefly.

Saving also signs in to the mail service with the saved values and sends nothing. When the login is refused, or the service cannot be reached, the section says so beside the button; the values stay saved. **Test the mail login** repeats that check at any time on the saved values, and the section's badge follows its answer. **Send a test email** sends one real message to the admin email address and shows the address it went to. Both are refused until a mail service is saved.

Mail settings changed in the sign-in service's own Email tab (in the Keycloak admin console) stay, and this section no longer changes them. The exception is the password alone: a new password entered only there cannot be detected, so the next time the server's configuration is applied this section's password replaces it.

## Account-side steps

### Resend

1. Create a Resend account and add the sending domain.
2. Add the DNS records Resend lists to the domain in Cloudflare, then wait for the domain to show as verified in Resend.
3. Create an API key.
4. In the panel, choose **Resend (API key)**, enter a sender address on the verified domain and the API key, then press **Save and apply**.

### Brevo

1. Create a Brevo account and add and authenticate the sending domain, using the DNS records Brevo lists.
2. In the Brevo account, find the SMTP login and create the key to use with the SMTP relay.
3. In the panel, choose **Brevo (API key)**, enter the sender address on the authenticated domain, the SMTP login in **Username** and the key in **API key or password**, then press **Save and apply**.

### Custom SMTP server

Enter the relay's host and port, its username and password, and a sender address the relay accepts. Port 465 uses TLS from the first byte. Any other port uses STARTTLS.

## Check that it works

Press **Send a test email** in **Server settings** > **Mail**. If nothing arrives at the admin address, check the spam folder, then the sender domain's verification state at the provider. A refusal by the service is shown beside the button in the service's own words.

To test the sign-in service's own use of the mail service, **Forgot password** on the sign-in page at `auth.yourdomain.com` sends a reset email to an existing account. If nothing arrives, check the spam folder, then the sender domain's verification state at the provider. **Send a test alert** in **Monitoring** > **Alert settings** sends a test alert to your alert addresses (see [Alerts](/en/configuration/alerts/)).

## Troubleshooting

- No reset emails after you choose **No outgoing mail**: expected, this option turns them off.
- The provider rejects the sender: the sender address must be on a domain verified at the provider.
- Mail worked and then stopped: the key may have been revoked or the provider account suspended. Create a new key and save it; a blank secret field keeps the old one, so type the new value.
