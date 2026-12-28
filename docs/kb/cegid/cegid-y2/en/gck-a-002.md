---
id: "gck-a-002"
title: "What should I do when the checkout loses the server connection?"
description: "Front Office can continue to sell without the server in standalone mode, if this was prepared for the register."
slug: "/cegid-y2/en/checkout-loses-server-connection-gck-a-002"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-002","till","network","internet","server","down","offline","outage","standalone","disconnected"]
---

<head>
  <html lang="en" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/checkout-loses-server-connection-gck-a-002" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/checkout-loses-server-connection-gck-a-002" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002" />
</head>

Front Office can continue to sell without the server in standalone mode, if this was prepared for the register.

**Product:** Cegid Retail Y2 · **Version:** V26 · **Module:** Front Office · **Article:** GCK-A-002

**Other languages:** [ไทย](/docs/cegid-y2/th/checkout-loses-server-connection-gck-a-002) · [Bahasa Indonesia](/docs/cegid-y2/id/checkout-loses-server-connection-gck-a-002)

## What is affected

The current action is cancelled and some functions are not available. The receipts must be integrated later.

## Before you start

- Your administrator has allowed standalone mode for this register (`Authorize standalone mode`, and `Counter per store` in the store record).
- The register has received its data for standalone mode at an earlier opening or closing. This is a selection: some items or customers may be unknown offline.
- A user who signs in with a company account (`Federated identity`) cannot log in to standalone mode. Keep one normal Y2 user ready.

## Steps

1. At the message `Attention! Server connection lost.` choose `[Retry]` first. If the connection does not come back, choose `[Standalone Mode]`.
2. Front Office restarts without the server. The action you were doing is cancelled.
3. Find out how far the interrupted sale went, for example from the customer and the payment terminal. If the payment was not finished, enter the sale again. If the sale was finished, or if you are not sure, do not enter it again: write down the time, the items and the amount. A missing paper receipt is no proof, because a receipt can be sent by e-mail or not printed. Check the sale in Y2 when the connection is back and the offline receipts are integrated. Enter it only if it is not there. (advice of Integrated Retail)
4. Open the day if it is not open yet, then sell.

## Check the result

- After the connection is back, integrate the receipts (article GCK-A-003). (advice of Integrated Retail)

## Please note

- If you were taking a card payment, check on the payment terminal whether it was approved before you enter the sale again. Do not charge the customer twice. (advice of Integrated Retail)
- Gift card, gift certificate, credit note or deposit as payment: offline, Y2 cannot see whether it was already used. Call headquarters and ask for an authorization number before you accept it. If you cannot get one, ask for another payment method.
- Until the receipts are integrated, the offline sales are stored only on this computer. Do not replace, reset or clean it. Keep the paper receipts.
- Not available in standalone mode, among others: `Cancel receipt`, `Receipt lookup`, `Inventory query`, `Printing invoices` and `Putting carts on hold`. Customer orders and reservations are not available either. Sales conditions are limited. Wait for the connection if you need one of these.
- France (French Law V2): at most 30 days in standalone mode.

## Related articles

- [How do I bring offline receipts back into Y2 after a network outage?](/docs/cegid-y2/en/recover-offline-receipts-gck-a-003)

## Source and references

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Standalone Mode Tab, page 711, 712 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Standalone-Mode-Tab/681)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Standalone Mode Settings, page 761 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Standalone-Mode-Settings/730)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Switch to standalone mode, page 771 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Switch-to-standalone-mode/740)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: More About Standalone Mode (web page: Miscellaneous issues), page 777, 779 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Miscellaneous-issues/746)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Using Outstanding Payments in Standalone Mode, page 772, 773 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Using-Outstanding-Payments-in-Standalone-Mode/743)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Close-Up on Files and Directories, page 775 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Close-Up-on-Files-and-Directories/745)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Additional Information, page 539 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Additional-Information/491)

Compared with the source on 2026-12-24. The steps were compared with the Cegid document. They were not tested on your system.

This article is a guide written by Integrated Retail in its own words. It is not an official Cegid publication. The official documents are linked above.
