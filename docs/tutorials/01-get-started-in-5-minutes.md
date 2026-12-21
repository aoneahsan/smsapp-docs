---
title: Get started with SMS App
description: "From an empty account to one test message in your own hand: install the app, sign in on both sides, add your own number and start a tiny first campaign."
sidebar_position: 1
slug: /tutorials/get-started
---

# Get started with SMS App

By the end of this page your phone will have sent one real message, to a number you own. Nothing goes to anyone else.

<a id="before-you-start"></a>
## Before you start&nbsp;[#](#before-you-start)

You need an Android phone with a Pakistani SIM that can send SMS, a Google account and a computer. Your carrier charges its normal rate for the test messages.

<a id="connect-the-phone"></a>
## Connect the phone&nbsp;[#](#connect-the-phone)

1. [Install the app](./04-install-the-android-app.md) on the phone.
2. Sign in with Google on the phone, then at [smsapp.aoneahsan.com](https://smsapp.aoneahsan.com) on the computer, with the same account.
3. On the phone, allow SMS. With two SIMs, allow phone access too, so the app can use both.
4. Go to **Settings → Device → Batch sending** and turn it on.
5. On the computer, open **My phones** and wait for your phone to show **Ready to send**.

<a id="check-delivery"></a>
## Check delivery&nbsp;[#](#check-delivery)

On the phone's card, choose **Run a delivery check** and enter your own number. Three messages arrive, and the card tells you how many were reported as delivered. If Android asks whether the app may send many messages, tap **Always allow**.

<a id="add-your-own-number"></a>
## Add your own number&nbsp;[#](#add-your-own-number)

Save this as a CSV file, with your number in it:

```csv
name,number
Me,03001234567
```

Open **Contacts**, import the file and check that it says one was added. To use the phone's address book instead, open **Contacts** in the app and tap **Sync this phone's contacts**. That adds numbers to your contact book and sends nothing.

<a id="send-your-first-campaign"></a>
## Send your first campaign&nbsp;[#](#send-your-first-campaign)

1. Open **New campaign**, name it "Test" and write a short message.
2. Under **Who gets it**, choose one source, the CSV import. It should say 1 will be sent.
3. Choose your phone, then **Start campaign**, then **Yes, start sending**.
4. The campaign page opens. Watch the message go from queued to accepted, and then to delivered if your carrier returns reports.

<a id="what-next"></a>
## What next&nbsp;[#](#what-next)

- [Set up a real campaign](./03-set-up-a-batch-send.md), from list to results.
- [Plan a large send](../how-to/sending-sms/send-a-silent-batch-sms.md) before you message more than a hundred people.
- [Quotas and limits](../reference/quotas-and-limits.md) has the Free allowance: 10 messages on day 1, and more each day in a row that you send.
