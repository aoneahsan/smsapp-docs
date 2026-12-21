---
title: Set up a campaign from a contact list
description: "One campaign from a spreadsheet to its results: import the list, read what was left out and why, write the message, start the campaign and follow it."
sidebar_position: 3
slug: /tutorials/set-up-a-batch-send
---

# Set up a campaign from a contact list

This walks through one real campaign: a shop telling its customers about new opening hours. Use your own list as you go. You need a phone that shows **Ready to send** on **My phones**; [Get started](./01-get-started-in-5-minutes.md) covers that.

<a id="bring-in-the-list"></a>
## Bring in the list&nbsp;[#](#bring-in-the-list)

Export the customers to a CSV file with a `name` and a `number` column, then import it under **Contacts**. A file holds up to 5,000 rows and 5 MB.

Say the shop's file has 240 rows. **Last import** might read: 221 added, 12 repeated in the file, 7 not sendable. Open the **Not sendable** filter and look at the reasons. A landline there is expected. A mobile number with a digit missing is worth correcting in your own records, then importing again.

<a id="write-something-short"></a>
## Write something short&nbsp;[#](#write-something-short)

Open **New campaign**. The shop writes:

> Rehman Stores: from Monday we open at 9 am and close at 10 pm, Sunday too. Reply STOP to this number if you'd rather not hear from us.

That fits in one part. The page counts parts while you type, because every extra part is another SMS for every person. The app doesn't read replies, so look at the phone's own messages for anyone who answers STOP and leave them out next time.

<a id="choose-the-audience-and-phone"></a>
## Choose the audience and phone&nbsp;[#](#choose-the-audience-and-phone)

Pick **One source**, the CSV import, so the rest of your contact book isn't included. Then choose the shop's phone. The estimate says about 2 days: 221 people at 150 a day from one SIM. On the Free plan a campaign holds 100 people, so this one needs Pro.

<a id="start-and-follow"></a>
## Start and follow&nbsp;[#](#start-and-follow)

**Start campaign** shows the number of people, the parts and the phone once more. Confirm, and the campaign page opens. You can close the browser; the phone carries on.

Look in again after an hour. A few failures are normal. If many fail, or the count stops moving, the page says why: see [Handle failed and stalled messages](../how-to/admin/handle-failures-and-partial-sends.md).

<a id="when-it-finishes"></a>
## When it finishes&nbsp;[#](#when-it-finishes)

Compare **Delivered** with **Accepted by the network**, and read the list of reasons. Numbers that can't be reached are now on your excluded numbers, so the next campaign starts with a cleaner list.
