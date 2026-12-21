---
title: Resend undelivered messages
description: "Who Resend undelivered picks, why it starts a new campaign, what to check before you press it, and when somebody could receive the same message twice."
sidebar_position: 2
---

# Resend undelivered messages

SMS App already retries phone and SIM problems while a campaign runs. **Resend undelivered**, on the campaign page, is for the people still without a delivery report once it has finished.

<a id="who-it-picks"></a>
## Who it picks&nbsp;[#](#who-it-picks)

Everyone in that campaign with no delivery report, apart from your excluded numbers. It starts a new campaign, so the first one stays as your record. The button shows how many people that is.

<a id="before-you-press-it"></a>
## Before you press it&nbsp;[#](#before-you-press-it)

1. Find the cause in [Why messages did not arrive](../admin/handle-failures-and-partial-sends.md). Resending into the same problem gets the same result.
2. Run a [delivery check](../auth-and-devices/register-your-android-device.md#prove-it-delivers) on the phone. Resend stays locked until one passes.
3. Wait for late reports. A phone that was switched off can report hours later.

<a id="could-someone-get-it-twice"></a>
## Could someone get it twice?&nbsp;[#](#could-someone-get-it-twice)

Yes. No report doesn't prove that a message didn't arrive; some carriers never send one. If getting it twice would be a problem, as with a payment request, ask those people another way instead.

<a id="numbers-it-never-retries"></a>
## Numbers it never retries&nbsp;[#](#numbers-it-never-retries)

Excluded numbers stay out of every campaign, and so does anything that isn't an ordinary Pakistani mobile number. Nothing on the resend page overrides that.
