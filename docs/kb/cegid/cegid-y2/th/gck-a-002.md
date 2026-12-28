---
id: "gck-a-002"
title: "เมื่อหน้าขายขาดการเชื่อมต่อกับ server ต้องทำอย่างไร"
description: "Front Office ขายต่อได้โดยไม่มี server ด้วย standalone mode ถ้าเตรียม register ไว้แล้ว"
slug: "/cegid-y2/th/checkout-loses-server-connection-gck-a-002"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-002","เน็ตล่ม","อินเทอร์เน็ต","เครือข่ายล่ม","เซิร์ฟเวอร์","ออฟไลน์","ขายต่อ"]
---

<head>
  <html lang="th" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/checkout-loses-server-connection-gck-a-002" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/checkout-loses-server-connection-gck-a-002" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002" />
</head>

Front Office ขายต่อได้โดยไม่มี server ด้วย standalone mode ถ้าเตรียม register ไว้แล้ว

**ผลิตภัณฑ์:** Cegid Retail Y2 · **เวอร์ชัน:** V26 · **โมดูล:** Front Office · **บทความ:** GCK-A-002

**ภาษาอื่น:** [English](/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002) · [Bahasa Indonesia](/docs/cegid-y2/id/checkout-loses-server-connection-gck-a-002)

## ผลกระทบ

รายการที่ทำอยู่จะถูกยกเลิก บางฟังก์ชันใช้ไม่ได้ และต้อง integrate ใบเสร็จภายหลัง

## ก่อนเริ่ม

- ผู้ดูแลระบบเปิดให้ register นี้ใช้ standalone mode แล้ว (`Authorize standalone mode` และ `Counter per store` ใน store record)
- register ได้รับข้อมูลสำหรับ standalone mode แล้ว ในการเปิดวันหรือปิดวันครั้งก่อนๆ ข้อมูลนี้เป็นเพียงบางส่วน: item หรือลูกค้าบางรายอาจไม่มีตอน offline
- ผู้ใช้ที่ล็อกอินด้วยบัญชีบริษัท (`Federated identity`) เข้า standalone mode ไม่ได้ ให้เตรียมผู้ใช้ Y2 ปกติไว้หนึ่งคน

## ขั้นตอน

1. เมื่อขึ้นข้อความ `Attention! Server connection lost.` ให้กด `[Retry]` ก่อน ถ้ายังเชื่อมต่อไม่ได้ ให้กด `[Standalone Mode]`
2. Front Office จะเริ่มใหม่โดยไม่มี server งานที่ทำค้างอยู่จะถูกยกเลิก
3. ตรวจดูว่าการขายที่ถูกขัดจังหวะไปถึงขั้นไหนแล้ว เช่น ถามลูกค้าและดูที่เครื่องรับบัตร ถ้ายังชำระเงินไม่เสร็จ ให้ป้อนการขายใหม่ ถ้าการขายเสร็จแล้วหรือไม่แน่ใจ อย่าป้อนซ้ำ: ให้จดเวลา item และยอดเงินไว้ การไม่มีใบเสร็จกระดาษไม่ใช่หลักฐาน เพราะใบเสร็จอาจถูกส่งทางอีเมลหรือไม่ได้พิมพ์ ให้ตรวจการขายนี้ใน Y2 เมื่อเชื่อมต่อได้แล้วและ integrate ใบเสร็จ offline ครบแล้ว และป้อนเฉพาะเมื่อไม่พบใน Y2 (คำแนะนำของ Integrated Retail)
4. เปิดวันขายถ้ายังไม่ได้เปิด แล้วขายตามปกติ

## ตรวจผลลัพธ์

- เมื่อเชื่อมต่อได้แล้ว ให้ integrate ใบเสร็จ (บทความ GCK-A-003) (คำแนะนำของ Integrated Retail)

## ข้อควรทราบ

- ถ้ากำลังรับชำระด้วยบัตร ให้ตรวจที่เครื่องรับบัตรก่อนว่าอนุมัติแล้วหรือไม่ ก่อนป้อนการขายใหม่ อย่าเก็บเงินลูกค้าสองครั้ง (คำแนะนำของ Integrated Retail)
- รับชำระด้วย gift card, gift certificate, credit note หรือเงินมัดจำ: ตอน offline Y2 ดูไม่ได้ว่าถูกใช้ไปแล้วหรือไม่ ให้โทรหาสำนักงานใหญ่เพื่อขอ authorization number ก่อนรับ ถ้าขอไม่ได้ ให้ลูกค้าใช้วิธีชำระอื่น
- จนกว่าจะ integrate ใบเสร็จ ยอดขาย offline จะเก็บอยู่ในคอมพิวเตอร์เครื่องนี้เท่านั้น อย่าเปลี่ยน รีเซ็ต หรือล้างเครื่อง และเก็บใบเสร็จกระดาษไว้
- ตัวอย่างฟังก์ชันที่ใช้ไม่ได้ใน standalone mode: `Cancel receipt`, `Receipt lookup`, `Inventory query`, `Printing invoices` และ `Putting carts on hold` รวมถึง customer orders และ reservations ส่วน sales conditions ใช้ได้จำกัด ถ้าต้องใช้ฟังก์ชันเหล่านี้ ให้รอการเชื่อมต่อ
- ฝรั่งเศส (French Law V2): ใช้ standalone mode ได้ไม่เกิน 30 วัน

## บทความที่เกี่ยวข้อง

- [นำใบเสร็จที่ขายแบบ offline กลับเข้า Y2 หลังเครือข่ายล่มอย่างไร](/docs/cegid-y2/th/recover-offline-receipts-gck-a-003)

## แหล่งที่มาและเอกสารอ้างอิง

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Standalone Mode Tab, หน้า 711, 712 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Standalone-Mode-Tab/681)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Standalone Mode Settings, หน้า 761 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Standalone-Mode-Settings/730)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Switch to standalone mode, หน้า 771 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Switch-to-standalone-mode/740)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: More About Standalone Mode (web page: Miscellaneous issues), หน้า 777, 779 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Miscellaneous-issues/746)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Using Outstanding Payments in Standalone Mode, หน้า 772, 773 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Using-Outstanding-Payments-in-Standalone-Mode/743)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Close-Up on Files and Directories, หน้า 775 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Close-Up-on-Files-and-Directories/745)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Additional Information, หน้า 539 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Additional-Information/491)

เทียบกับเอกสารต้นทางเมื่อ 2026-12-24. ขั้นตอนเหล่านี้เทียบกับเอกสารของ Cegid แล้ว แต่ยังไม่ได้ทดสอบในระบบของคุณ

บทความนี้เป็นคู่มือที่ Integrated Retail เรียบเรียงขึ้นเอง ไม่ใช่เอกสารทางการของ Cegid เอกสารทางการอยู่ในลิงก์ด้านบน
