---
title: Android permissions
description: "The Android permissions the SMS App sender uses, why each one is needed, and the permissions it deliberately leaves out, such as reading or receiving SMS."
sidebar_position: 2
---

# Android permissions

| Permission | Purpose |
|---|---|
| `INTERNET`, `ACCESS_NETWORK_STATE` | Authenticate and synchronize phone, contact, job and result state with the Supabase database. |
| `SEND_SMS` | Send owner-authorized SMS through Android `SmsManager`. Granted at runtime. |
| `READ_CONTACTS` | Read names and phone values for an explicit device-scoped sync. Granted at runtime. |
| `READ_PHONE_STATE` | List the phone's active SIMs so a dual-SIM phone can rotate between them. Asked at runtime with a plain reason; never used to read the phone number, IMEI or call state. Denied: the default SMS SIM alone is used. |
| `RECORD_AUDIO`, `MODIFY_AUDIO_SETTINGS` | Record a spoken description for the message writer, only after you press the microphone. Granted at runtime. |
| `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_DATA_SYNC` | Run the visible Android sender while work is active. |
| `POST_NOTIFICATIONS` | Show foreground/local notifications where Android requires runtime approval. |
| `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK` | Restore scheduling support and let bounded native work complete. |
| `VIBRATE` | Haptic feedback and notification behavior. |
| `com.google.android.gms.permission.AD_ID` | Declared in the manifest, as in every app the SMS App team ships, so store data declarations stay the same across them. |

SMS App does not request inbox/read-SMS, receive-SMS, call-log, location, legacy external-storage, exact-alarm or Privacy Sandbox ad-services access; the build removes the ones its libraries would add. It is not a default SMS handler.

SMS permission and contact permission are independent. Granting contact access does not enable sending or upload contacts; granting SMS access does not start a job. Sender enrollment and cloud contact sync each require a separate owner action.
