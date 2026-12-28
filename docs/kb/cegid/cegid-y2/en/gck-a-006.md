---
id: "gck-a-006"
title: "How do I validate an inventory count safely?"
description: "The validation corrects the computer stock by the difference between the counted quantity and the reference stock of the count list. The reference stock is…"
slug: "/cegid-y2/en/validate-inventory-count-gck-a-006"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Inventory","GCK-A-006","stock","take","stocktake","count","difference","zero","uncounted","validate","list"]
---

<head>
  <html lang="en" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/validate-inventory-count-gck-a-006" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/validate-inventory-count-gck-a-006" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/validate-inventory-count-gck-a-006" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/validate-inventory-count-gck-a-006" />
</head>

The validation corrects the computer stock by the difference between the counted quantity and the reference stock of the count list. The reference stock is the stock when the list was created or, for a list with another inventory date, the stock on the morning of that date. Later sales are kept.

**Product:** Cegid Retail Y2 · **Version:** V26 · **Module:** Inventory · **Article:** GCK-A-006

**Other languages:** [ไทย](/docs/cegid-y2/th/validate-inventory-count-gck-a-006) · [Bahasa Indonesia](/docs/cegid-y2/id/validate-inventory-count-gck-a-006)

:::warning

Read the notes first. A mistake in this procedure can be hard to undo.

:::

## What is affected

The stock of the whole store can change.

## Before you start

- Print or export the discrepancies and let the person responsible for the stock approve them. (advice of Integrated Retail)
- Before you create the list, validate the delivery and transfer notices of goods that are already in the store. Do not count goods of open notices. Otherwise they can be added twice. (advice of Integrated Retail)
- Before you create the list, integrate all receipts from standalone mode (article GCK-A-003). Otherwise these sales can be deducted twice. (advice of Integrated Retail)
- If negative quantities were entered, you need the right `Authorize negative quantities` and must tick the option for them in the wizard.
- Every line of the list must be marked as entered, also a line with the quantity zero.
- Check that no counting file or terminal was loaded twice. The quantities of a second file are added to the first.

## Steps

1. Open `Back Office > Inventory > Conduct Inventory > Validation` or `Front Office > Management > Conduct Inventory > Validation`, select the count and click `[Validate lists]`.
2. Choose the prices. Then decide whether items with the quantity zero are set to zero in the stock. This option is normally on and applies to all items of this validation.
3. If some items were not counted, switch this option off. Their lines must already be marked as entered with the quantity zero. If they are not, leave the wizard and mark them in `Enter/Change inventory`. To count only a part of the store, use a partial list with only these items. (advice of Integrated Retail)
4. For a full count, choose inventory closure or inventory snapshot, or choose nothing. Cegid recommends a snapshot that is scheduled for the night. Closure and snapshot are not possible if the list was made with separate lists per supplier.
5. Stop here if the differences are not approved. Otherwise start the validation. After this the lists can no longer be changed.

## Check the result

- Y2 creates a document of type `INV` with the correction of each item. Its date can be the day before the count. With the right for it, there are two documents: one for plus and one for minus. In a store that handles serial numbers there is always one document.
- Print `Stock/Inventory comparison` before the validation, for the approval. After the validation, compare the `INV` document with the approved list. (advice of Integrated Retail)

## Please note

- Do not sell or move an item between the moment of the reference stock and the counting of that item. Otherwise the difference is wrong. If the list has another inventory date, this moment is the morning of that date. The safest way: count before the store opens. (advice of Integrated Retail)
- If you switch the zero option off, items that were really counted as zero also keep their old stock. Check and correct them separately. (advice of Integrated Retail)
- An inventory closure blocks transfer documents that are older than the count.
- A validation can be cancelled only in the Back Office (`Back Office > Inventory > Conduct Inventory > Cancel validation`), and only while the count list and its `INV` document exist. The cancellation deletes the `INV` document and, for a full count, the inventory closure.
- Do not run `End of inventory` before you are sure that the count is right: it deletes the lists. Ask IR Support before a cancellation if stock has moved since the validation. (advice of Integrated Retail)
- If a list has more discrepancy lines than the limit in the company settings, the list must be split. Y2 does this itself or proposes it. You may need the right `Authorize inventory lists to be divided`. Validate every part, and check for every part that the zero option is set the same way as you decided in step 3. Snapshots and closures are then not made automatically: start or schedule the snapshot after all parts are validated.
- This article is about a normal count. It does not explain the reverse inventory count. Ask IR Support for that. (advice of Integrated Retail)
- If Y2 refuses the validation, check that all areas are integrated and that batch and serial numbers are complete. If the quantities cannot be changed, the store may have pre-validated the list. If a third party for discrepancies is missing in the company settings, contact IR Support. (advice of Integrated Retail)

## Related articles

- [How do I bring offline receipts back into Y2 after a network outage?](/docs/cegid-y2/en/recover-offline-receipts-gck-a-003)

## Source and references

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Inventory Results and Validation, page 88, 89 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Inventory-Results-and-Validation/101)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Splitting an Inventory Count List, page 89, 90 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Splitting-an-Inventory-Count-List/102)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Generating an Inventory Preparatory List, page 78 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Generating-an-Inventory-Preparatory-List/95)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Manual Inventory Counts without a Portable Inventory Terminal, page 80 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Manual-Inventory-Counts-without-a-Portable-Inventory-Terminal/96)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Conduct Inventory (web page: Inventory count), page 318 - [Open the Cegid page](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Inventory-count/280)

Compared with the source on 2026-12-24. The steps were compared with the Cegid document. They were not tested on your system.

This article is a guide written by Integrated Retail in its own words. It is not an official Cegid publication. The official documents are linked above.
