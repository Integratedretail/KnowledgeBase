---
id: "gck-a-005"
title: "How do I close the sales day, and why is the closing refused?"
description: "The daily closing ends the sales day. If register control is switched on, it compares the counted money with the sales. In connected mode the closing is…"
slug: "/cegid-y2/en/close-the-sales-day-gck-a-005"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-005","close","day","end","of","closing","cash","count","difference","float","till"]
---

<head>
  <html lang="en" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/close-the-sales-day-gck-a-005" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/close-the-sales-day-gck-a-005" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/close-the-sales-day-gck-a-005" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/close-the-sales-day-gck-a-005" />
</head>

The daily closing ends the sales day. If register control is switched on, it compares the counted money with the sales. In connected mode the closing is refused while offline receipts are not integrated.

**Product:** Cegid Retail Y2 · **Version:** V26 · **Module:** Front Office · **Article:** GCK-A-005

**Other languages:** [ไทย](/docs/cegid-y2/th/close-the-sales-day-gck-a-005) · [Bahasa Indonesia](/docs/cegid-y2/id/close-the-sales-day-gck-a-005)

:::warning

Read the notes first. A mistake in this procedure can be hard to undo.

:::

## What is affected

All carts on hold are deleted when the closing is finished.

## Before you start

- Finish or write down all carts on hold. The closing deletes them.
- Connected mode: integrate all offline receipts first (article GCK-A-003). Otherwise Y2 shows a warning and refuses the closing.
- If an offline receipt stays `Red`, do not force it only to close the day. Contact IR Support. (advice of Integrated Retail)
- Server still not available at the end of the day: click `[Close]` in the checkout and choose `Close and leave standalone mode`. Bank remittance is not available then. Integrate the receipts when the connection is back.
- Correct wrong payment methods before the closing (article GCK-A-004). Afterwards it is not possible in Front Office.

## Steps

1. Open `Front Office > Sales receipts > Daily operations > Closing`, choose the salesperson and click `[Next]`. Close every register of the store.
2. Read the pending operations and click `[Next]`.
3. Enter the counted amount of each payment method in `Total counted`. If your register asks for notes and coins, enter them in the lower part.
4. If there is a difference, choose `Modify detail` to correct the amount or `Validate discrepancy` to accept it.
5. Click `[Next]`. Enter the events of the day if Y2 asks. Choose the reports. If a bank remittance step follows, click `[Next]` and complete it. In a store with several registers and a safe, make the bank remittance on one register only, but close every register. Then click `[End]`.

## Check the result

- The field `Status` is green when the counted and the calculated total are equal.
- The Z-receipt can be printed after the day is closed.

## Please note

- If you find a wrong payment method after the closing, do not cancel and sell again. Ask the head office or IR Support. (advice of Integrated Retail)
- Other reasons why the closing stops: checks that are not ticked off, a check with a negative amount, or a salesperson who has not clocked in. Delete a check only if it is really missing: Y2 then records a difference.
- Count the money again before you accept a difference. (advice of Integrated Retail)
- You may need an authorised user to accept a difference, and Y2 may ask for a reason. On some registers the amount of the difference is hidden.
- Some screens may not appear. This depends on the settings of the register.
- If the cashier forgot to close, a manager can force an accelerated closing, but only if `Accelerated closing` is enabled for this register. It is off by default. The money is then checked at the next manual closing. It is not allowed with a fiscal printer.

## Related articles

- [How do I bring offline receipts back into Y2 after a network outage?](/docs/cegid-y2/en/recover-offline-receipts-gck-a-003)

## Source and references

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Register Opening and Closing, page 723, 724, 725 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Register-Opening-and-Closing/692)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Closing a Sales Day in Standalone Mode, page 772 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Closing-a-Sales-Day-in-Standalone-Mode/742)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Register Analyses, page 729 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Register-Analyses/696)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Financing Plans - General Aspects, page 792 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Plans_financement_Generalites.htm/766)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Daily Opening/Closing, page 351 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Daily-Opening/Closing/297)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Daily Operations Tab, page 702 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Daily-Operations-Tab/672)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Discrepancies of Checks at Register or Safe Control, page 755 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Discrepancies-of-Checks-at-Register-or-Safe-Control/722)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: How the Feature Works in Front Office, page 854 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/How-the-Feature-Works-in-Front-Office/829)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Safe Management on Cash Register, page 753 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Safe-Management-on-Cash-Register/721)

Compared with the source on 2026-12-24. The steps were compared with the Cegid document. They were not tested on your system.

This article is a guide written by Integrated Retail in its own words. It is not an official Cegid publication. The official documents are linked above.
