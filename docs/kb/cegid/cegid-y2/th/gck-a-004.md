---
id: "gck-a-004"
title: "ยกเลิกใบเสร็จหรือแก้วิธีชำระเงินอย่างไร"
description: "รายการขายที่จบแล้วสามารถยกเลิก หรือแก้เฉพาะวิธีชำระเงินได้ใน Front Office"
slug: "/cegid-y2/th/cancel-receipt-or-correct-payment-gck-a-004"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-004","ยกเลิกบิล","ขายผิด","จ่ายเงินผิด","บัตร","เงินสด","แก้ไข"]
---

<head>
  <html lang="th" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/cancel-receipt-or-correct-payment-gck-a-004" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/cancel-receipt-or-correct-payment-gck-a-004" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/cancel-receipt-or-correct-payment-gck-a-004" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/cancel-receipt-or-correct-payment-gck-a-004" />
</head>

รายการขายที่จบแล้วสามารถยกเลิก หรือแก้เฉพาะวิธีชำระเงินได้ใน Front Office

**ผลิตภัณฑ์:** Cegid Retail Y2 · **เวอร์ชัน:** V26 · **โมดูล:** Front Office · **บทความ:** GCK-A-004

**ภาษาอื่น:** [English](/docs/cegid-y2/en/cancel-receipt-or-correct-payment-gck-a-004) · [Bahasa Indonesia](/docs/cegid-y2/id/cancel-receipt-or-correct-payment-gck-a-004)

:::warning

โปรดอ่านข้อควรทราบก่อน หากทำผิด ขั้นตอนนี้อาจแก้กลับได้ยาก

:::

## ผลกระทบ

มีผลต่อเงินและข้อมูลการขาย

## ก่อนเริ่ม

- register ต้องเชื่อมต่อกับ server อยู่ เพราะยกเลิกใบเสร็จใน standalone mode ไม่ได้
- การยกเลิกใบเสร็จของวันก่อนต้องมีสิทธิ์ `Cancel sales receipt of previous day` มิฉะนั้นผู้มีสิทธิ์ต้องมาใส่รหัสผ่านของตนเอง ห้ามบอกรหัสผ่านแก่กัน
- ใบเสร็จที่จ่ายเงินสดยกเลิกได้เฉพาะเมื่อ register อนุญาต (`Cancel cash receipts`) และคุณมีสิทธิ์ ถ้าไม่มีสิทธิ์ ผู้มีสิทธิ์ต้องใส่รหัสผ่านของตนเอง register อาจจำกัดจำนวนวันด้วย (`Time to cancel receipt`) ถ้า Y2 ไม่ให้ทำ ให้ถามผู้ดูแลระบบ

## ขั้นตอน

1. ถ้าใบเสร็จชำระด้วยบัตร หรือถ้าต้องการเปลี่ยนการชำระเงินเป็นบัตรหรือจากบัตรเป็นวิธีอื่น: ให้ตรวจสลิปของเครื่องรับบัตรและอ่านคำเตือนข้อแรกด้านล่างก่อน อย่ายกเลิกใบเสร็จหรือยืนยันการเปลี่ยนจนกว่าเรื่องนี้จะชัดเจน ถ้าลูกค้ากลับไปแล้ว ก็ให้รอเช่นกัน (คำแนะนำของ Integrated Retail)
2. ยกเลิก: เปิด `Front Office > Sales receipts > Sales > Cancel transaction` แล้วค้นหาใบเสร็จ
3. กด `[Open]` Y2 จะแสดงรายละเอียดการขาย กด `[Validate]` เลือกเหตุผลถ้าระบบถาม แล้วยืนยัน
4. แก้เฉพาะการชำระเงิน: เปิด `Front Office > Sales receipts > Sales > Payment modification` ค้นหาใบเสร็จ กด `[Open]` เลือกวิธีที่ถูกต้องใน `Method` แล้วยืนยัน ลบบรรทัดที่ผิดก่อนถ้าจำเป็น ทำได้ก่อนปิดวันเท่านั้น

## ตรวจผลลัพธ์

- หลังยกเลิก ปกติ Y2 จะพิมพ์ใบยกเลิก
- ถ้าไม่มีอะไรพิมพ์ออกมา อย่ายกเลิกซ้ำ ให้ค้นหาใบเสร็จใน Y2 ก่อน เพราะการพิมพ์อาจถูกปิดไว้ (คำแนะนำของ Integrated Retail)
- หลังแก้การชำระเงิน ให้เปิดใบเสร็จอีกครั้งแล้วตรวจวิธีชำระเงินและยอดรวม (คำแนะนำของ Integrated Retail)

## ข้อควรทราบ

- ชำระด้วยบัตร: บาง register Y2 จะส่งคำขอไปที่เครื่องรับบัตรเมื่อคุณยกเลิกใบเสร็จหรือเปลี่ยนการชำระเงิน ลูกค้าอาจถูกเก็บเงินหรือได้รับเงินคืนซ้ำ บาง register คุณต้องแก้ที่เครื่องรับบัตรเอง ขึ้นกับการตั้งค่า `Authorization while modifying payment` ให้ถามผู้ดูแลระบบว่าเป็นแบบใด
- การยกเลิกใบเสร็จไม่ได้ยกเลิก customer order ไปด้วย ถ้าต้องยกเลิก customer order ด้วย ให้ยกเลิกแยกต่างหาก
- ถ้าใบเสร็จมี gift card, credit note หรือเงินมัดจำ ให้ติดต่อ IR Support ก่อนยกเลิก ยอดเงินอาจไม่กลับคืนเอง (คำแนะนำของ Integrated Retail)
- ตรวจสลิปของเครื่องรับบัตรก่อนคืนเงิน เพื่อไม่ให้คืนเงินลูกค้าสองครั้ง (คำแนะนำของ Integrated Retail)
- เอกสารไม่ได้บอกวิธีย้อนกลับเมื่อยกเลิกผิด เทียบหน้าจอกับใบเสร็จจริงก่อนกด `[Validate]` (คำแนะนำของ Integrated Retail)
- ถ้าลูกค้านำสินค้ามาคืน ให้ทำรายการคืนสินค้า ไม่ใช่ยกเลิกใบเสร็จ (คำแนะนำของ Integrated Retail)
- ถ้าร้านของคุณไม่มีเมนู `Cancel transaction` ให้ถามผู้ดูแลระบบก่อน ร้านของคุณอาจต้องใช้การคืนสินค้าแทน (คำแนะนำของ Integrated Retail)

## บทความที่เกี่ยวข้อง

- [เมื่อหน้าขายขาดการเชื่อมต่อกับ server ต้องทำอย่างไร](/docs/cegid-y2/th/checkout-loses-server-connection-gck-a-002)

## แหล่งที่มาและเอกสารอ้างอิง

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: More About Standalone Mode (web page: Miscellaneous issues), หน้า 777 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Miscellaneous-issues/746)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Miscellaneous, หน้า 356 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Miscellaneous/300)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Receipt management, หน้า 729 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Receipt-management/695)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Management tab, หน้า 699 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Management-tab/670)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Financing Plans - General Aspects, หน้า 792 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Plans_financement_Generalites.htm/766)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Peripherals Tab, หน้า 709 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Peripherals-Tab/679)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Enter Transaction, หน้า 341 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Enter-Transaction/293)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Additional Information, หน้า 539 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Additional-Information/491)

เทียบกับเอกสารต้นทางเมื่อ 2026-12-24. ขั้นตอนเหล่านี้เทียบกับเอกสารของ Cegid แล้ว แต่ยังไม่ได้ทดสอบในระบบของคุณ

บทความนี้เป็นคู่มือที่ Integrated Retail เรียบเรียงขึ้นเอง ไม่ใช่เอกสารทางการของ Cegid เอกสารทางการอยู่ในลิงก์ด้านบน
