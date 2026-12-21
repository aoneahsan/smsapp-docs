---
title: "Not a default SMS handler, by design"
sidebar_label: "Why SMS App is not a default SMS handler"
description: "SMS App can send but never reads your inbox. What that protects, what you give up in return, and where to find the replies people send back to your phone."
sidebar_position: 5
---

# Why SMS App is not a default SMS handler

Your phone has one default SMS app: the one that shows your conversations. SMS App never asks to take its place.

<a id="what-it-asks-for"></a>
## What it asks for&nbsp;[#](#what-it-asks-for)

SMS App asks to send SMS. It doesn't ask to read or receive them, so Android itself keeps your messages out of its reach. You can check this on the phone under **Settings → Apps → SMS Mobile App → Permissions**. The full list is in [Android permissions](../reference/permissions.md).

<a id="why-we-chose-that"></a>
## Why we chose that&nbsp;[#](#why-we-chose-that)

An inbox holds bank codes, passwords and private conversations. A tool for telling customers about opening hours has no business near them. Not asking is a stronger promise than asking and saying we won't look.

<a id="what-you-give-up"></a>
## What you give up&nbsp;[#](#what-you-give-up)

- **Replies don't appear in SMS App.** They arrive in your normal messages app, on the phone that sent the campaign.
- **It can't act on "STOP".** Check the replies yourself and leave those people out of the next campaign.
- **It can't tell you who read a message.** SMS has no read receipts. A delivery report says only that the phone received it.

If you need replies, automatic opt-outs and conversations in one place, a hosted messaging service does that and SMS App doesn't. [The comparisons](../compare/index.md) say which ones.
