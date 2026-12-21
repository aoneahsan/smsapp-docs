---
title: How Android SMS dispatch works
description: "From Start to Delivered: how the phone claims one person at a time, sends through a SIM, waits for delivery reports and spaces its messages minutes apart."
sidebar_position: 4
---

# How Android SMS dispatch works

When you start a campaign, nothing is sent from the dashboard. It marks the campaign as ready, and your phone takes over.

<a id="one-person-at-a-time"></a>
## One person at a time&nbsp;[#](#one-person-at-a-time)

The phone asks the server for the next person. The server checks the plan's allowance and the SIM's cap, then lends that person to this phone for a short time. Nothing else can send to them meanwhile. The phone checks the number again, hands the text to Android and reports back. Then it waits 45 to 120 seconds and asks for the next one.

<a id="accepted-and-delivered"></a>
## Accepted and delivered&nbsp;[#](#accepted-and-delivered)

Android gives two separate answers.

1. **Accepted.** The network took the message from the phone. A long text is split into parts, and it counts only when every part is accepted.
2. **Delivered.** Later, the carrier may return a report from the receiving phone. It may take seconds or hours, and some carriers never send one.

SMS App shows them as two counts. Calling the first one "delivered" would look better and be untrue.

<a id="two-sims"></a>
## Two SIMs&nbsp;[#](#two-sims)

With two SIMs, the phone sends 50 messages from one and the next 50 from the other. Each SIM has its own daily cap, and one can rest while the other carries on.

<a id="when-nobody-knows"></a>
## When nobody knows&nbsp;[#](#when-nobody-knows)

If the app is stopped in the second between handing a message over and hearing back, there is no way to tell whether it went. SMS App doesn't send it again by itself, because a missing message is usually better than the same one twice. You can decide to [resend](../how-to/sending-sms/retry-failed-messages.md) it.

<a id="why-the-gaps"></a>
## Why the gaps&nbsp;[#](#why-the-gaps)

A person doesn't send 400 identical messages in ten minutes, and networks block SIMs that do. The gaps and caps keep your number working. They don't guarantee delivery or exempt you from your carrier's terms.
