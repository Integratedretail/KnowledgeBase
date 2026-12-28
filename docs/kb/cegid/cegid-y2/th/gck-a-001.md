---
id: "gck-a-001"
title: "ปลดล็อก register ที่ถูกล็อกใน Front Office อย่างไร"
description: "Front Office แจ้งว่า register ถูกล็อก คุณปลดล็อกได้ในเมนู Settings ถ้าผู้ใช้ของคุณเข้าเมนูนั้นได้"
slug: "/cegid-y2/th/release-locked-register-gck-a-001"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-001","เครื่องขาย","เครื่องแคชเชียร์","ล็อก","ปลดล็อก","เปิดไม่ได้","มีคนใช้อยู่"]
---

<head>
  <html lang="th" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/release-locked-register-gck-a-001" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/release-locked-register-gck-a-001" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/release-locked-register-gck-a-001" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/release-locked-register-gck-a-001" />
</head>

Front Office แจ้งว่า register ถูกล็อก คุณปลดล็อกได้ในเมนู Settings ถ้าผู้ใช้ของคุณเข้าเมนูนั้นได้

**ผลิตภัณฑ์:** Cegid Retail Y2 · **เวอร์ชัน:** V26 · **โมดูล:** Front Office · **บทความ:** GCK-A-001

**ภาษาอื่น:** [English](/docs/cegid-y2/en/release-locked-register-gck-a-001) · [Bahasa Indonesia](/docs/cegid-y2/id/release-locked-register-gck-a-001)

## ผลกระทบ

ถ้ายังมีคนขายอยู่บน register นี้ งานของเขาอาจถูกรบกวน

## ก่อนเริ่ม

- สอบถามร้านก่อนว่ายังมีใครใช้ register นี้อยู่หรือไม่ ถ้ามี ให้หยุดก่อน รอให้เขาทำงานเสร็จและออกจาก Front Office (คำแนะนำของ Integrated Retail)

## ขั้นตอน

1. เปิด `Front Office > Settings > Registers > Deallocate register`
2. ใช้ปุ่ม space bar เพื่อเลือก register ที่ถูกล็อก จากนั้น register ที่เลือกจะแสดงเป็นตัวเอียง
3. ตรวจรหัส register: ต้องมีเฉพาะ register ที่ล็อกเท่านั้นที่เป็นตัวเอียง (คำแนะนำของ Integrated Retail)
4. กด `[Deallocate register]` แล้วยืนยัน

## ตรวจผลลัพธ์

- เปิด register อีกครั้งบนคอมพิวเตอร์เครื่องเดิม ถ้ายังล็อกอยู่ ให้ติดต่อ IR Support (คำแนะนำของ Integrated Retail)

## ข้อควรทราบ

- อย่าเปิด register นี้บนคอมพิวเตอร์เครื่องอื่น ใบเสร็จที่ทำตอน offline เก็บอยู่ในคอมพิวเตอร์เครื่องเดิมที่ใช้ขาย และจะค้างอยู่ที่นั่น ถ้าคอมพิวเตอร์เครื่องเดิมเสียหรือถูกเปลี่ยน ให้หยุดและติดต่อ IR Support
- ขั้นตอนนี้ใช้กับ Front Office เท่านั้น สำหรับ Live Store ให้ถาม IR Support (คำแนะนำของ Integrated Retail)
- ดูก่อนว่าเปิด Front Office ซ้อนสองหน้าต่างบนคอมพิวเตอร์นี้หรือไม่ ถ้าใช่ ให้ใช้หน้าต่างแรก (คำแนะนำของ Integrated Retail)

## บทความที่เกี่ยวข้อง

- [ปิดวันขายอย่างไร และทำไมระบบไม่ให้ปิด](/docs/cegid-y2/th/close-the-sales-day-gck-a-005)

## แหล่งที่มาและเอกสารอ้างอิง

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Front Office Getting Started, หน้า 723 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Front-Office-Getting-Started/691)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Close-Up on Files and Directories, หน้า 775 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Close-Up-on-Files-and-Directories/745)

เทียบกับเอกสารต้นทางเมื่อ 2026-12-24. ขั้นตอนเหล่านี้เทียบกับเอกสารของ Cegid แล้ว แต่ยังไม่ได้ทดสอบในระบบของคุณ

บทความนี้เป็นคู่มือที่ Integrated Retail เรียบเรียงขึ้นเอง ไม่ใช่เอกสารทางการของ Cegid เอกสารทางการอยู่ในลิงก์ด้านบน
