---
title: Grant Android permissions
description: "What SMS App asks Android for, when it asks, why it never asks to read your messages, and what still works if you say no to contacts or to phone access."
sidebar_position: 3
---

# Grant Android permissions

<a id="sms-permission"></a>
## SMS permission&nbsp;[#](#sms-permission)

Android asks for `SEND_SMS` when the phone is about to become a sender. Allow it only on a phone you own and want to send from. If you refuse it or take it back later, **My phones** says so and the phone can't be chosen for a campaign.

SMS App only sends. It does not request permission to read or receive SMS and is not a default SMS handler.

<a id="contacts-permission"></a>
## Contacts permission&nbsp;[#](#contacts-permission)

Grant `READ_CONTACTS` only if you want this phone's address book in your contact book. Allowing it uploads nothing. That happens when you open **Contacts** in the app and tap **Sync this phone's contacts**.

The sync sends only the name and phone fields required for recipient selection. Address-book presence does not establish consent to message a person.

<a id="sims"></a>
## SIMs&nbsp;[#](#sims)

A single-SIM phone sends through that SIM. On a dual-SIM phone the app asks for phone-state access, only to list the SIMs, and then rotates between them: 50 sends on one, the next 50 on the other. Each SIM keeps its own daily cap, which starts at 150 and can rise to 400 as delivery reports come back. The figures are in [Quotas and limits](../../reference/quotas-and-limits.md).
