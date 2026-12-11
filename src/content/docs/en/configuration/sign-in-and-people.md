---
title: "Sign-in and people"
description: "The sign-in requirement setting, the group model that decides who reaches which application, managing accounts in Keycloak, and the People panel."
---

One account signs in to every application on the server. Accounts live in Keycloak, the sign-in service at `auth.yourdomain.com`, in a single realm named `vps`. The groups an account belongs to decide which applications it can open.

## Sign-in requirements

In **Security** > **Settings**, the **Sign-in requirements** section has one checkbox, **Require an authenticator app at sign-in, in addition to the password**:

| Checkbox | Effect |
|---|---|
| Unticked | The default: the password alone signs in. |
| Ticked | Every account must set up an authenticator app. |

The setting applies to every account, existing ones included: each person is asked to set up an authenticator app at the next sign-in and cannot skip it. It covers the administrators of Keycloak's own console too, described below. The section ends with **Save and apply**; the sign-in service restarts briefly.

While the box is unticked, the bell in the top bar of every admin page lists a recommendation to use the authenticator app. Its **Dismiss** button hides it for good, and ticking **Require an authenticator app at sign-in, in addition to the password** hides it too.

The realm also keeps these rules on every configuration run: self-registration is off, the email address is the username, duplicate emails are refused, usernames cannot be edited, and brute-force protection is on. An application's refusal of an account outside its groups is not a failed sign-in for that protection (see [Groups](#groups)).

## Groups

Access is decided by Keycloak groups.

| Group | Meaning |
|---|---|
| `admin` | Whoever runs the server. Opens every application and the admin panel. Assigned deliberately, never by default. |
| `staff` | Employees. Departments are subgroups of `staff` (for example `accounting`), giving finer-grained access. |
| `client` | External users such as customers or partners. New accounts land here. |
| `visitor` | A keyword in an application's access setting meaning "anyone, signed in or not". It is never a real group and never appears in a sign-in token. |

An application lists the groups allowed to open it; `admin` is always allowed. An application opened to a department subgroup admits only that department. See [Configure an app for Catena](/en/configure-apps/) for the labels that set this.

An application that signs in by itself refuses an account outside its groups. This holds for an account that signs in through an identity provider added in Keycloak, including an organization's. The refusal never counts toward the account's lockout (see [Sign-in requirements](#sign-in-requirements)).

A change of group takes effect the next time the person signs in.

## Sign in with an emailed code

The sign-in page is one screen: an address or username, and a password. A client who prefers a code chooses **Try another way**, then the emailed code, types their address and receives a code that works for 10 minutes. Staff and administrators sign in with their password. The page answers every address the same way, so it never tells whether an account exists. Nobody receives a code while the server has no [Outgoing email](/en/configuration/email/).

## Manage people in Keycloak (every edition)

You manage everyone by signing in to `auth.yourdomain.com` (realm `vps`) with an admin account. From the administration console:

- **Add a person**: create the user with username and email, put the account in the right group, and either set a password or leave it blank and send an invitation (this needs [Outgoing email](/en/configuration/email/)).
- **Change access**: add or remove the account in a group.
- **Remove someone**: disable the account to block sign-in at once across every application while keeping its record, or delete it.
- **Lost second factor**: you clear it on the account in Keycloak, and the person sets it up again.

People can reset their own password from the sign-in page, edit their profile and set up their own authenticator app without any request.

:::note
Password reset and invitations send email. With **No outgoing mail** selected, neither works.
:::

## Keycloak's own administration console

The top-level console at `auth.yourdomain.com/admin` (the master realm) has its own admin account, separate from the people above.

- At your first sign-in there, Keycloak asks you to set up a one-time code in an authenticator app. It asks for that code at every sign-in after.
- With **Password and an authenticator app** selected in **Security** > **Settings**, every other account holding the admin role in that console, such as a recovery account you created, is asked to set up a one-time code at its next sign-in too. The configuration run that **Save and apply** starts asks for it; an account that already has a code is left alone. The automation account the server uses to configure Keycloak is not a person's account and is not asked.
- After repeated wrong passwords the account locks for a pause that grows with each failure, up to 15 minutes.

## Switching off the sign-in service

If you switch the `vps` realm off in Keycloak, it stays off. Updates and configuration runs never switch it back on, and apps that sign in through it show as waiting on **Apps** > **Applications** until you switch it on again.

## The sign-in page name

The name on the sign-in page follows the server's domain: after a [domain change](/en/configuration/domain/) it takes the new domain. A name you set yourself in the realm settings stays.

## People

**People** in the menu lists the server's accounts and groups on every edition: **Groups**, with the applications each one opens, and **People**, with username, email and a "disabled" marker for disabled accounts. Without Catena Pro the page only lists, and its link **Edit users and groups in Keycloak** opens the sign-in service's console (see [Manage people in Keycloak](#manage-people-in-keycloak-every-edition)).

With Catena Pro or Business, you manage accounts and groups from the admin panel: invite people, create, rename and delete groups, add people to groups and disable accounts. The link **Advanced access configuration** opens the same console. The editions are compared at [catena.run](https://catena.run/en/#pricing).

**Invite a person** takes an email address, a first name, a last name and a group, and for a client the app access to give. The person gets an email from the sign-in service with a link to confirm the address and choose a password; the link works for 3 days. **Email a password link**, on the person's row, sends a new one. Invitations need [Outgoing email](/en/configuration/email/).

App access is for clients only; staff roles are given inside the app. Removing someone's access closes the app to them at their next sign-in.

Before a group is renamed or deleted, the panel shows "What this change affects": the "Applications gated on this group" and the "People currently in this group". Applications left with no group would be open to administrators only: "These applications would be left open to administrators only. They keep running, and quietly stop admitting everyone else." Confirming applies exactly the change that was shown; if the list changed in the meantime, the panel asks you to read it again.

Every change is recorded in the administrative log.

If the panel reports "This server has no directory credential yet, so the list of people cannot be read. It arrives with the next configuration run.", press **Apply the saved settings** in **Server settings** > **Updates and configuration** (see [Server settings](/en/configuration/server/)) to provide it.

## Troubleshooting

- A person reaches an application they should not: check their groups in Keycloak, then the groups the application lists.
- An application admits no one but admins: its group was deleted or renamed. The impact preview in **People** shows this beforehand.
- No reset email: see [Outgoing email](/en/configuration/email/).
