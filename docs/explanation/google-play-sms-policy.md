---
title: SMS permission and Google Play
description: "Google Play allows the SMS permission mostly to default messaging apps. Why SMS App ships as a signed APK, how you check the file, and how updates arrive."
sidebar_position: 7
---

# SMS permission and Google Play

SMS App isn't on Google Play. You install it from a signed APK on the [Apps page](https://smsapp.aoneahsan.com/apps#download).

<a id="why-it-isnt-on-play"></a>
## Why it isn't on Play&nbsp;[#](#why-it-isnt-on-play)

Google Play restricts the permission to send SMS to a small set of approved uses, mainly apps that are the phone's default messaging app. SMS App [chooses not to be one](./not-a-default-sms-handler.md), because that would give it your inbox. Sending from your own SIM is its whole purpose, so it can't drop the permission either.

<a id="how-to-check-the-file"></a>
## How to check the file&nbsp;[#](#how-to-check-the-file)

The Apps page shows the current version and the file's SHA-256 checksum. Compare the checksum with the file you downloaded, then install it. [Install the Android app](../tutorials/04-install-the-android-app.md) has the steps. Android also refuses an update that isn't signed with the same key as the app you already have, so nobody else can replace it with their own.

<a id="how-updates-arrive"></a>
## How updates arrive&nbsp;[#](#how-updates-arrive)

Most fixes reach the app over the air, signed, without a reinstall. When Android itself needs something new, such as delivery reports in 1.12.0, you download the new APK and open it. Your account and contact book stay as they are.

<a id="only-from-our-site"></a>
## Only from our site&nbsp;[#](#only-from-our-site)

Don't install a copy from another website or from a message, even if it has our name and icon. An app that can send SMS from your SIM can spend your money.
