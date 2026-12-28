---
id: "gck-a-003"
title: "นำใบเสร็จที่ขายแบบ offline กลับเข้า Y2 หลังเครือข่ายล่มอย่างไร"
description: "ใบเสร็จจาก standalone mode จะเข้า Y2 ครบเมื่อ integrate แล้วเท่านั้น"
slug: "/cegid-y2/th/recover-offline-receipts-gck-a-003"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-003","ใบเสร็จออฟไลน์","ยอดขายหาย","ส่งข้อมูล","ซิงค์","เน็ตกลับมา"]
---

<head>
  <html lang="th" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/recover-offline-receipts-gck-a-003" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/recover-offline-receipts-gck-a-003" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/recover-offline-receipts-gck-a-003" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/recover-offline-receipts-gck-a-003" />
</head>

ใบเสร็จจาก standalone mode จะเข้า Y2 ครบเมื่อ integrate แล้วเท่านั้น

**ผลิตภัณฑ์:** Cegid Retail Y2 · **เวอร์ชัน:** V26 · **โมดูล:** Front Office · **บทความ:** GCK-A-003

**ภาษาอื่น:** [English](/docs/cegid-y2/en/recover-offline-receipts-gck-a-003) · [Bahasa Indonesia](/docs/cegid-y2/id/recover-offline-receipts-gck-a-003)

:::warning

โปรดอ่านข้อควรทราบก่อน หากทำผิด ขั้นตอนนี้อาจแก้กลับได้ยาก

:::

## ผลกระทบ

ยอดขายจะยังไม่ครบใน Y2 จนกว่าจะ integrate เสร็จ และปิดวันขายไม่ได้

## ก่อนเริ่ม

- การเชื่อมต่อ server กลับมาปกติแล้ว (คำแนะนำของ Integrated Retail)
- ถ้า register offline มาหลายวัน ให้ติดต่อ IR Support ก่อนเชื่อมต่อใหม่ อาจต้องเปลี่ยนการตั้งค่าก่อน เพื่อไม่ให้ไฟล์เก่าถูกลบ (คำแนะนำของ Integrated Retail)

## ขั้นตอน

1. ทำใบเสร็จปัจจุบันให้เสร็จก่อน เมื่อถามว่า `Do you want to quit standalone mode?` หรือ `Do you want to switch to Connected mode?` ให้เลือก `Return to Connected mode now` หรือเลื่อนไป 30 นาที Front Office จะปิดและเปิดใหม่
2. ถ้าเครือข่ายกลับมาแล้วแต่ระบบไม่ถาม ให้ทำใบเสร็จให้เสร็จ แล้วออกจากหน้าขายด้วย `[Close]` บาง register จะเสนอ connected mode ตอนนั้นเท่านั้น ถ้า Y2 แจ้งว่ายังติดต่อ server ไม่ได้ อย่าเลือก `Close and leave standalone mode` เพราะจะเริ่มการปิดวัน เลือกตัวเลือกนี้เฉพาะเมื่อต้องการปิดวันขายในขณะที่ server ยังใช้ไม่ได้ (บทความ GCK-A-005)
3. รอให้ช่วงแรกเสร็จ ระบบทำงานเอง หยุดกลางคันไม่ได้ และใช้ register ไม่ได้ระหว่างนั้น
4. เมื่อ Y2 ถามว่าจะ integrate ใบเสร็จ offline หรือไม่ ให้ตอบ Yes บาง register จะเริ่ม integrate เองโดยไม่ถาม
5. ถ้าตอบ No ไปแล้ว ให้เริ่มภายหลังที่ `Front Office > Sales receipts > Daily operations > Sales integration/Interactive` ทำบนทุก register ที่ขายแบบ offline ในช่วงที่ผ่านมา ถ้าไม่เห็นเมนูนี้ ให้ถามผู้ดูแลระบบ
6. ดูสี ถ้ามีหน้าต่างเปิดขึ้นที่ใบเสร็จ `Red` อย่ากดไอคอนลูกศรวงกลมที่มีเฟือง เพราะในหน้าต่างนี้จะบังคับ integrate ด้วยค่า default ให้กดไอคอนลูกศรไปทางขวาเพื่อข้ามใบเสร็จนี้
7. ขอให้ผู้รับผิดชอบ item หรือ IR Support แก้สาเหตุ เช่น item ที่ไม่รู้จัก แล้วเปิด `Sales integration/Interactive` และกดไอคอนลูกศรวงกลมที่มีเฟือง ในรายการนี้ ไอคอนนี้จะเริ่มการ integrate ตามปกติ ถ้าหน้าต่างของใบเสร็จ `Red` เปิดขึ้นอีก ให้ข้ามใบเสร็จนั้นอีกครั้งแล้วติดต่อ IR Support

## ตรวจผลลัพธ์

- `Front Office > Sales receipts > Daily operations > Sales integration > History` แสดงใบเสร็จที่ integrate แล้ว ให้ตรวจโดยเร็ว เพราะประวัติเก่าจะถูกลบอัตโนมัติ
- `Green` = ถูกต้อง · `Orange` = เข้าแล้วแต่มีบางอย่างไม่ตรง เช่น ราคา ส่วนลด หรือ gift card หรือ credit note ที่ยังไม่ได้เชื่อม อย่า integrate ซ้ำ ให้แจ้งผู้รับผิดชอบการขาย · `Red` = มี error ที่บล็อก จะยังไม่เข้าจนกว่าจะแก้ หรือใช้ค่า default

## ข้อควรทราบ

- ค่า default ทำให้ข้อมูลการขายเปลี่ยน ต้องถาม IR Support ก่อนใช้ค่า default
- register ที่ integrate อัตโนมัติจะใช้ค่า default เองโดยไม่ถาม หลังระบบล่ม ให้เทียบใบเสร็จใน `History` กับใบเสร็จกระดาษ โดยดูเวลา item และยอดรวม ถ้า register ของคุณจบการขายโดยไม่พิมพ์ได้ อาจไม่มีใบเสร็จกระดาษบางใบ ซึ่งไม่ใช่ข้อผิดพลาด เลขใบเสร็จอาจเปลี่ยนไปหลังการ integrate
- อย่าป้อนการขาย offline ซ้ำด้วยมือ แม้ยังไม่เห็นใน Y2 เพราะจะถูกนับสองครั้ง ถ้าคอมพิวเตอร์เสีย ให้ติดต่อ IR Support ก่อน (คำแนะนำของ Integrated Retail)
- ห้ามลบใบเสร็จ offline เพื่อให้บรรทัด `Red` หายไป เพราะยอดขายจะหาย (คำแนะนำของ Integrated Retail)
- ลูกค้าที่ถูกปิดแล้วในใบเสร็จ offline จะถูกแทนด้วย default customer ตอน integrate อัตโนมัติ
- ถ้าการเชื่อมต่อหลุดระหว่างช่วงแรก อย่าขายบน register นี้ ให้ติดต่อ IR Support (คำแนะนำของ Integrated Retail)
- ถ้า Y2 แจ้งว่าการชำระเงินนี้ใช้ไม่ได้ (unavailable) และแสดงรายการ ให้เลือก voucher ที่ลูกค้าใช้จริง ถ้าไม่พบ ให้จดเลข voucher และแจ้งผู้รับผิดชอบ มิฉะนั้น voucher อาจถูกใช้อีกครั้ง

## บทความที่เกี่ยวข้อง

- [เมื่อหน้าขายขาดการเชื่อมต่อกับ server ต้องทำอย่างไร](/docs/cegid-y2/th/checkout-loses-server-connection-gck-a-002)
- [ปิดวันขายอย่างไร และทำไมระบบไม่ให้ปิด](/docs/cegid-y2/th/close-the-sales-day-gck-a-005)

## แหล่งที่มาและเอกสารอ้างอิง

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Restoring Communications, หน้า 771, 772 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Restoring-Communications/741)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Integration of Receipts, หน้า 774, 775 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Integration-of-Receipts/744)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Standalone Mode Tab, หน้า 711 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Standalone-Mode-Tab/681)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Using Outstanding Payments in Standalone Mode, หน้า 773 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Using-Outstanding-Payments-in-Standalone-Mode/743)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Closing a Sales Day in Standalone Mode, หน้า 772 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Closing-a-Sales-Day-in-Standalone-Mode/742)

เทียบกับเอกสารต้นทางเมื่อ 2026-12-24. ขั้นตอนเหล่านี้เทียบกับเอกสารของ Cegid แล้ว แต่ยังไม่ได้ทดสอบในระบบของคุณ

บทความนี้เป็นคู่มือที่ Integrated Retail เรียบเรียงขึ้นเอง ไม่ใช่เอกสารทางการของ Cegid เอกสารทางการอยู่ในลิงก์ด้านบน
