---
title: Prepare a CSV recipient file
description: "Which columns and number formats the contact book accepts, what it does with numbers it cannot use, and how to fix a refused or mangled spreadsheet file."
sidebar_position: 4
---

# Prepare a CSV recipient file

A CSV file adds people to your contact book without touching a phone's address book. Two columns are enough: a name and a number.

```csv
name,number
Example recipient,03001234567
Second example,+923061234567
```

<a id="import-it"></a>
## Import it&nbsp;[#](#import-it)

1. Open **Contacts** in the dashboard.
2. Choose the CSV file. Importing only fills the contact book; nothing is sent.
3. Read **Last import**. It counts what was added, updated and repeated, and what can't be sent to, by reason.

<a id="columns-and-size"></a>
## Columns and size&nbsp;[#](#columns-and-size)

- The first row holds the column names. `number`, `phone` and `mobile` all work for the number. `name` is optional.
- Any other column is ignored. The message isn't part of the file: you write it when you [start a campaign](../admin/create-a-job-from-the-admin-dashboard.md).
- A file can be up to 5 MB with 5,000 rows. A longer list is refused, never cut short, so split it into several files.

<a id="numbers-it-accepts"></a>
## Numbers it accepts&nbsp;[#](#numbers-it-accepts)

`03…`, `923…`, `00923…` and `+923…` all work, with or without spaces and dashes. Only ordinary Pakistani mobile numbers from `030` to `036` can receive messages. Foreign numbers, landlines, short codes and invalid entries stay in your contact book marked **Not sendable**, with the reason, so you can see why and they are never imported twice.

<a id="two-spreadsheet-traps"></a>
## Two spreadsheet traps&nbsp;[#](#two-spreadsheet-traps)

- **`3.00123E+09` instead of a number.** The spreadsheet turned the number into scientific notation. Format the column as text, then export again.
- **A missing first zero.** The same fix: format the column as text before you paste the numbers in.

Save as "CSV UTF-8" so names in Urdu arrive intact.
