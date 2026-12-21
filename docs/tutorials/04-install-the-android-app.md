---
title: Install the Android app
description: "Install SMS App from its signed APK, check the SHA-256 checksum against the Apps page, and confirm the app's identity before you start setting it up."
sidebar_position: 2
slug: /tutorials/install-the-android-app
---

# Install the Android app

The Android app `com.aoneahsan.smsapp` ("SMS Mobile App") is installed as a signed APK from the [Apps page](https://smsapp.aoneahsan.com/apps#download), not from Google Play. Updates to the app's web layer arrive inside the app.

<a id="obtain-the-apk"></a>
## Obtain the APK&nbsp;[#](#obtain-the-apk)

Download the APK from the [Apps page](https://smsapp.aoneahsan.com/apps#download). The page shows the current version and the file's SHA-256 checksum; compare the checksum with the file you downloaded before you install it. Do not use an APK from an unrelated website or message.

The current executable application ID is `com.aoneahsan.smsapp`. A future package migration would require a separately signed installation and coordinated documentation update.

<a id="install"></a>
## Install&nbsp;[#](#install)

1. Open the verified APK on the Android phone.
2. If Android blocks the install, allow installs from the specific app you used to open the file.
3. Complete installation, then remove that temporary install permission if you do not need it.
4. Open SMS App and confirm that it reaches the sign-in screen.

Android may refuse an update if the installed app was signed with a different key. Do not uninstall an existing copy until you understand what local state may be removed.

<a id="next-steps"></a>
## Next steps&nbsp;[#](#next-steps)

Continue with [Get started with SMS App](./01-get-started-in-5-minutes.md). Installing the app sends nothing: allowing SMS and turning on batch sending are separate steps.
