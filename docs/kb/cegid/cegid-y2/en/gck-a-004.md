---
id: "gck-a-004"
title: "How do I cancel a receipt or correct its payment method?"
description: "A finished sale can be cancelled, or only its payment method can be corrected, in Front Office."
slug: "/cegid-y2/en/cancel-receipt-or-correct-payment-gck-a-004"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-004","cancel","void","wrong","sale","ticket","payment","card","cash","mistake","correct"]
---

<head>
  <html lang="en" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/cancel-receipt-or-correct-payment-gck-a-004" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/cancel-receipt-or-correct-payment-gck-a-004" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/cancel-receipt-or-correct-payment-gck-a-004" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/cancel-receipt-or-correct-payment-gck-a-004" />
</head>

A finished sale can be cancelled, or only its payment method can be corrected, in Front Office.

**Product:** Cegid Retail Y2 · **Version:** V26 · **Module:** Front Office · **Article:** GCK-A-004

**Other languages:** [ไทย](/docs/cegid-y2/th/cancel-receipt-or-correct-payment-gck-a-004) · [Bahasa Indonesia](/docs/cegid-y2/id/cancel-receipt-or-correct-payment-gck-a-004)

:::warning

Read the notes first. A mistake in this procedure can be hard to undo.

:::

## What is affected

This changes money and sales data.

## Before you start

- The register is connected. Receipts cannot be cancelled in standalone mode.
- To cancel a receipt of an earlier day you need the right `Cancel sales receipt of previous day`. Otherwise an authorised user must come and enter their own password. Never share a password.
- A receipt paid in cash can be cancelled only if the register allows it (`Cancel cash receipts`) and you have the right for it. Without the right, an authorised user must enter their own password. The register can also have a limit in days (`Time to cancel receipt`). If Y2 refuses, ask your administrator.

## Steps

1. If the receipt was paid by card, or if you want to change a payment to or from a card: first check the slip of the payment terminal and read the first warning below. Do not cancel the receipt or confirm the change before this is clear. If the customer has already left, wait too. (advice of Integrated Retail)
2. To cancel: open `Front Office > Sales receipts > Sales > Cancel transaction` and find the receipt.
3. Click `[Open]`. Y2 shows the details of the sale. Click `[Validate]`, choose a reason if Y2 asks for one, and confirm.
4. To correct only the payment: open `Front Office > Sales receipts > Sales > Payment modification`, find the receipt, click `[Open]`, choose the right method in `Method`, and confirm. Delete the wrong line first if necessary. This is possible only until the daily closing.

## Check the result

- After a cancellation Y2 normally prints a cancellation receipt.
- If nothing is printed, do not repeat the cancellation. Look the receipt up in Y2 first: the print can be switched off. (advice of Integrated Retail)
- After a payment change, open the receipt again and check the payment method and the total. (advice of Integrated Retail)

## Please note

- Card payment: on some registers Y2 sends a request to the payment terminal when you cancel a receipt or change its payment. The customer could then be charged or refunded a second time. On other registers you must correct the terminal yourself. This depends on the setting `Authorization while modifying payment`. Ask your administrator which case applies.
- A customer order is not cancelled together with the receipt. If the order must be cancelled too, do this separately.
- If the receipt contains a gift card, a credit note or a deposit, contact IR Support before you cancel. The amount may not go back by itself. (advice of Integrated Retail)
- Check the slip of the payment terminal before you give money back, so that the customer is not refunded twice. (advice of Integrated Retail)
- The document gives no way back after a wrong cancellation. Compare the screen with the paper receipt before `[Validate]`. (advice of Integrated Retail)
- If the customer brings goods back, make a return and not a cancellation. (advice of Integrated Retail)
- If the menu `Cancel transaction` is not there in your store, ask your administrator first. A return may be the right way in your store. (advice of Integrated Retail)

## Related articles

- [What should I do when the checkout loses the server connection?](/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002)

## Source and references

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: More About Standalone Mode (web page: Miscellaneous issues), page 777 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Miscellaneous-issues/746)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Miscellaneous, page 356 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Miscellaneous/300)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Receipt management, page 729 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Receipt-management/695)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Management tab, page 699 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Management-tab/670)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Financing Plans - General Aspects, page 792 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Plans_financement_Generalites.htm/766)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Peripherals Tab, page 709 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Peripherals-Tab/679)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Enter Transaction, page 341 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Enter-Transaction/293)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Additional Information, page 539 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Additional-Information/491)

Compared with the source on 2026-12-24. The steps were compared with the Cegid document. They were not tested on your system.

This article is a guide written by Integrated Retail in its own words. It is not an official Cegid publication. The official documents are linked above.
