---
title: Handle failed and stalled messages
description: "Tell a number problem from a phone or SIM problem, answer the Android bulk SMS prompt, know when a SIM rests and what SMS App retries on its own."
sidebar_position: 4
---

# Handle failed and stalled messages

The campaign page lists why messages didn't arrive. Every reason is one of two kinds, and SMS App treats them differently.

<a id="number-problems"></a>
## Number problems&nbsp;[#](#number-problems)

The delivery report says failed, the number is invalid, or two campaigns reached nobody there. The number joins your excluded numbers and later campaigns leave it out. There is nothing to fix on the phone.

<a id="phone-and-sim-problems"></a>
## Phone and SIM problems&nbsp;[#](#phone-and-sim-problems)

These are tried again and never block the number.

| Reason shown | What to check |
|---|---|
| Radio off (code 2) | Flight mode, or a SIM switched off |
| No service on the phone (code 4) | Signal, and whether the SIM is active |
| Android's sending limit (code 5) | Answer Android's prompt on the phone |
| Send failed on the phone | Usually passes. If it keeps happening, restart the phone |

After three such faults in a row, that SIM rests for an hour. On a dual-SIM phone the other SIM carries on.

<a id="androids-bulk-sms-prompt"></a>
## Android's bulk SMS prompt&nbsp;[#](#androids-bulk-sms-prompt)

Android asks before an app sends many messages, about 30 in 30 minutes. Until someone answers, messages stall on the phone. Tap **Always allow** the first time it appears. The question is for the whole app, so switching SIMs doesn't avoid it.

<a id="a-sim-that-rests-for-a-day"></a>
## A SIM that rests for a day&nbsp;[#](#a-sim-that-rests-for-a-day)

If delivery on a SIM drops below 80%, it rests for 24 hours and its daily cap returns to 150. That protects the number: carriers block SIMs that keep sending messages nobody receives. Check the message for a link or extra parts before the next campaign.

<a id="no-report-at-all"></a>
## No report at all&nbsp;[#](#no-report-at-all)

After 48 hours without a delivery report, the page says so. The message may have arrived. Ask one of the recipients before you [resend](../sending-sms/retry-failed-messages.md).
