---
title: Monitor campaign progress
description: "What queued, accepted, delivered and stalled mean on the campaign page, how to pause, resume or cancel a campaign, and what to do when nothing goes out."
sidebar_position: 3
---

# Monitor campaign progress

Open **Campaigns** in the dashboard and pick one. The page updates by itself while the phone sends.

<a id="what-each-count-means"></a>
## What each count means&nbsp;[#](#what-each-count-means)

| Count | Meaning |
|---|---|
| Queued | Not sent yet. The phone will get to it |
| Accepted by the network | Your carrier took the message. This isn't delivery |
| Delivered | The receiving phone's delivery report came back |
| Delivery failed | The network reported that it didn't arrive |
| Stalled on the phone | Android is waiting for you. Look at the phone |
| Not sent | The campaign ended before this one went out |

Some carriers never return a report, so **Accepted** can stay higher than **Delivered** on a campaign that went well. A message without a report is never counted as delivered.

<a id="pause-resume-cancel"></a>
## Pause, resume, cancel&nbsp;[#](#pause-resume-cancel)

- **Pause** stops the phone after the message it is sending.
- **Resume** carries on with the people who are left.
- **Cancel campaign** ends it. Queued messages won't go out, and those already sent can't be recalled.

<a id="nothing-is-going-out"></a>
## Nothing is going out?&nbsp;[#](#nothing-is-going-out)

The page says why: sending is switched off, SMS isn't allowed, every SIM is resting, or the phone is offline. On the Free plan it may say **Waiting for tomorrow**. Sending then carries on by itself at 12:00 am Pakistan time.

<a id="learn-from-it"></a>
## Learn from it&nbsp;[#](#learn-from-it)

The same page splits the results by day and by SIM, and lists why messages failed. **Delivery insights** compares your last 7 or 14 days by network, message length, hour, and with or without a link. For a message that failed, see [what each failure means](./handle-failures-and-partial-sends.md).
