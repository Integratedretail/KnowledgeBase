---
id: "gck-a-005"
title: "ปิดวันขายอย่างไร และทำไมระบบไม่ให้ปิด"
description: "การปิดวันเป็นการจบวันขาย ถ้าเปิดใช้ register control ระบบจะเทียบเงินที่นับได้กับยอดขาย ใน connected mode จะปิดไม่ได้ถ้ายังมีใบเสร็จ offline ที่ไม่ได้…"
slug: "/cegid-y2/th/close-the-sales-day-gck-a-005"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-005","ปิดร้าน","ปิดยอด","นับเงิน","เงินขาด","เงินเกิน","สิ้นวัน"]
---

<head>
  <html lang="th" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/close-the-sales-day-gck-a-005" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/close-the-sales-day-gck-a-005" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/close-the-sales-day-gck-a-005" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/close-the-sales-day-gck-a-005" />
</head>

การปิดวันเป็นการจบวันขาย ถ้าเปิดใช้ register control ระบบจะเทียบเงินที่นับได้กับยอดขาย ใน connected mode จะปิดไม่ได้ถ้ายังมีใบเสร็จ offline ที่ไม่ได้ integrate

**ผลิตภัณฑ์:** Cegid Retail Y2 · **เวอร์ชัน:** V26 · **โมดูล:** Front Office · **บทความ:** GCK-A-005

**ภาษาอื่น:** [English](/docs/cegid-y2/en/close-the-sales-day-gck-a-005) · [Bahasa Indonesia](/docs/cegid-y2/id/close-the-sales-day-gck-a-005)

:::warning

โปรดอ่านข้อควรทราบก่อน หากทำผิด ขั้นตอนนี้อาจแก้กลับได้ยาก

:::

## ผลกระทบ

cart ที่พักไว้ (on hold) ทั้งหมดจะถูกลบเมื่อปิดวันเสร็จ

## ก่อนเริ่ม

- ทำ cart ที่พักไว้ให้เสร็จ หรือจดไว้ก่อน เพราะการปิดวันจะลบทิ้ง
- connected mode: integrate ใบเสร็จ offline ให้ครบก่อน (บทความ GCK-A-003) มิฉะนั้น Y2 จะเตือนและไม่ให้ปิด
- ถ้าใบเสร็จ offline ยังเป็น `Red` อย่าบังคับ integrate เพียงเพื่อปิดวัน ให้ติดต่อ IR Support (คำแนะนำของ Integrated Retail)
- ถ้าสิ้นวันแล้ว server ยังใช้ไม่ได้: กด `[Close]` ในหน้าขายแล้วเลือก `Close and leave standalone mode` กรณีนี้ใช้ bank remittance ไม่ได้ เมื่อเชื่อมต่อได้แล้วให้ integrate ใบเสร็จ
- แก้วิธีชำระเงินที่ผิดก่อนปิดวัน (บทความ GCK-A-004) หลังปิดวันจะแก้ใน Front Office ไม่ได้

## ขั้นตอน

1. เปิด `Front Office > Sales receipts > Daily operations > Closing` เลือกพนักงานขายแล้วกด `[Next]` ต้องปิดทุก register ของร้าน
2. อ่านรายการที่ค้างอยู่แล้วกด `[Next]`
3. กรอกยอดที่นับได้ของแต่ละวิธีชำระเงินใน `Total counted` ถ้า register ของคุณให้กรอกธนบัตรและเหรียญ ให้กรอกในส่วนล่าง
4. ถ้ามีส่วนต่าง ให้เลือก `Modify detail` เพื่อแก้ยอด หรือ `Validate discrepancy` เพื่อยอมรับส่วนต่าง
5. กด `[Next]` ป้อนเหตุการณ์ของวันถ้าระบบถาม เลือกรายงาน ถ้ามีขั้นตอน bank remittance ให้กด `[Next]` และทำให้เสร็จ ถ้าร้านมีหลาย register และมี safe ให้ทำ bank remittance ที่ register เดียวเท่านั้น แต่ต้องปิดวันทุก register แล้วกด `[End]`

## ตรวจผลลัพธ์

- ช่อง `Status` เป็นสีเขียวเมื่อยอดที่นับเท่ากับยอดที่คำนวณ
- พิมพ์ Z-receipt ได้หลังปิดวัน

## ข้อควรทราบ

- ถ้าพบวิธีชำระเงินผิดหลังปิดวันแล้ว อย่ายกเลิกแล้วขายใหม่ ให้ถามสำนักงานใหญ่หรือ IR Support (คำแนะนำของ Integrated Retail)
- สาเหตุอื่นที่ปิดวันไม่ได้: เช็คที่ยังไม่ได้ติ๊ก เช็คที่มียอดติดลบ หรือพนักงานขายที่ยังไม่ได้ clock in ให้ลบเช็คเฉพาะเมื่อหาเช็คไม่พบจริงๆ เพราะ Y2 จะบันทึกเป็นส่วนต่าง
- นับเงินอีกครั้งก่อนยอมรับส่วนต่าง (คำแนะนำของ Integrated Retail)
- การยอมรับส่วนต่างอาจต้องใช้ผู้มีสิทธิ์ และ Y2 อาจถามเหตุผล บาง register จะซ่อนยอดส่วนต่าง
- บางหน้าจออาจไม่แสดง ขึ้นกับการตั้งค่าของ register
- ถ้าแคชเชียร์ลืมปิด ผู้จัดการสามารถบังคับ accelerated closing ได้ เฉพาะเมื่อ register นี้เปิดใช้ `Accelerated closing` ซึ่งปกติปิดอยู่ แล้วตรวจเงินตอนปิดวันแบบปกติครั้งถัดไป ห้ามใช้กับ fiscal printer

## บทความที่เกี่ยวข้อง

- [นำใบเสร็จที่ขายแบบ offline กลับเข้า Y2 หลังเครือข่ายล่มอย่างไร](/docs/cegid-y2/th/recover-offline-receipts-gck-a-003)

## แหล่งที่มาและเอกสารอ้างอิง

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Register Opening and Closing, หน้า 723, 724, 725 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Register-Opening-and-Closing/692)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Closing a Sales Day in Standalone Mode, หน้า 772 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Closing-a-Sales-Day-in-Standalone-Mode/742)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Register Analyses, หน้า 729 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Register-Analyses/696)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Financing Plans - General Aspects, หน้า 792 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Plans_financement_Generalites.htm/766)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Daily Opening/Closing, หน้า 351 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Daily-Opening/Closing/297)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Daily Operations Tab, หน้า 702 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Daily-Operations-Tab/672)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Discrepancies of Checks at Register or Safe Control, หน้า 755 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Discrepancies-of-Checks-at-Register-or-Safe-Control/722)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: How the Feature Works in Front Office, หน้า 854 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/How-the-Feature-Works-in-Front-Office/829)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Safe Management on Cash Register, หน้า 753 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Safe-Management-on-Cash-Register/721)

เทียบกับเอกสารต้นทางเมื่อ 2026-12-24. ขั้นตอนเหล่านี้เทียบกับเอกสารของ Cegid แล้ว แต่ยังไม่ได้ทดสอบในระบบของคุณ

บทความนี้เป็นคู่มือที่ Integrated Retail เรียบเรียงขึ้นเอง ไม่ใช่เอกสารทางการของ Cegid เอกสารทางการอยู่ในลิงก์ด้านบน
