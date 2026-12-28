---
id: "gck-a-003"
title: "How do I bring offline receipts back into Y2 after a network outage?"
description: "Receipts from standalone mode are only complete in Y2 after they are integrated."
slug: "/cegid-y2/en/recover-offline-receipts-gck-a-003"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-003","offline","sales","receipts","missing","synchronise","upload","integrate","reconnect","red"]
---

<head>
  <html lang="en" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/recover-offline-receipts-gck-a-003" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/recover-offline-receipts-gck-a-003" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/recover-offline-receipts-gck-a-003" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/recover-offline-receipts-gck-a-003" />
</head>

Receipts from standalone mode are only complete in Y2 after they are integrated.

**Product:** Cegid Retail Y2 · **Version:** V26 · **Module:** Front Office · **Article:** GCK-A-003

**Other languages:** [ไทย](/docs/cegid-y2/th/recover-offline-receipts-gck-a-003) · [Bahasa Indonesia](/docs/cegid-y2/id/recover-offline-receipts-gck-a-003)

:::warning

Read the notes first. A mistake in this procedure can be hard to undo.

:::

## What is affected

Sales are missing in Y2 until the integration is finished, and the daily closing is refused.

## Before you start

- The server connection is stable again. (advice of Integrated Retail)
- If the register was offline for several days, contact IR Support before you reconnect. A setting may have to be changed first, so that old files are not deleted. (advice of Integrated Retail)

## Steps

1. Finish the current receipt. At the question `Do you want to quit standalone mode?` or `Do you want to switch to Connected mode?` choose `Return to Connected mode now`, or postpone for 30 minutes. Front Office closes and opens again.
2. If the question does not come although the network is back, finish the receipt and leave the checkout with `[Close]`. On some registers Y2 proposes the connected mode only then. If Y2 says that the server is not yet available, do not choose `Close and leave standalone mode`: this starts the daily closing. Choose it only to close the sales day while the server is still not available (article GCK-A-005).
3. Wait until the first phase is finished. It runs by itself, cannot be interrupted, and the register cannot be used meanwhile.
4. When Y2 asks whether the offline receipts should be integrated, answer Yes. Some registers start the integration by themselves, without this question.
5. If you answered No, start it later: `Front Office > Sales receipts > Daily operations > Sales integration/Interactive`. Do this on every register that was offline. If you do not see this menu, ask your administrator.
6. Look at the colours. If a window opens at a `Red` receipt, do not click the icon with the round arrow and the gear: here it forces the receipt in with default values. Click the icon with the arrow to the right to skip this receipt.
7. Ask the person responsible for items, or IR Support, to correct the cause, for example the unknown item. Then open `Sales integration/Interactive` and click the icon with the round arrow and the gear. In this list, it starts the normal integration. If the window for a `Red` receipt opens again, skip the receipt again and contact IR Support.

## Check the result

- `Front Office > Sales receipts > Daily operations > Sales integration > History` shows the integrated receipts. Check it soon: old history is deleted automatically.
- `Green` is correct. `Orange` is already integrated, but something does not match, for example the price, the discount, or a gift card or credit note that was not linked. Do not integrate it again, and tell the person responsible for sales. `Red` has a blocking error: it is not integrated until someone corrects it or default values are used.

## Please note

- Default values change the data of the sale. Ask IR Support before you use them.
- Registers with automatic integration use default values without asking. After an outage, compare the receipts in `History` with the paper receipts by time, items and total. If your register can finish a sale without printing, some paper receipts are missing: this is not an error. The receipt number can be different after the integration.
- Do not enter an offline sale again by hand, even if you cannot see it in Y2 yet. It would be counted twice. If the computer is broken, contact IR Support first. (advice of Integrated Retail)
- Never delete an offline receipt to get rid of a `Red` line. The sale would be lost. (advice of Integrated Retail)
- A closed customer on an offline receipt is replaced by the default customer in the automatic integration.
- If the connection drops during the first phase, do not sell on this register. Contact IR Support. (advice of Integrated Retail)
- If Y2 says that a payment is not available and shows a list, choose the voucher that the customer really used. If you do not find it, write down the voucher number and tell the person responsible. Otherwise the voucher could be used a second time.

## Related articles

- [What should I do when the checkout loses the server connection?](/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002)
- [How do I close the sales day, and why is the closing refused?](/docs/cegid-y2/en/close-the-sales-day-gck-a-005)

## Source and references

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Restoring Communications, page 771, 772 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Restoring-Communications/741)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Integration of Receipts, page 774, 775 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Integration-of-Receipts/744)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Standalone Mode Tab, page 711 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Standalone-Mode-Tab/681)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Using Outstanding Payments in Standalone Mode, page 773 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Using-Outstanding-Payments-in-Standalone-Mode/743)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Closing a Sales Day in Standalone Mode, page 772 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Closing-a-Sales-Day-in-Standalone-Mode/742)

Compared with the source on 2026-12-24. The steps were compared with the Cegid document. They were not tested on your system.

This article is a guide written by Integrated Retail in its own words. It is not an official Cegid publication. The official documents are linked above.
