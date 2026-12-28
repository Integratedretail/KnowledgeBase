---
id: "gck-a-006"
title: "validate ผลการนับสต็อกให้ปลอดภัยได้อย่างไร"
description: "การ validate จะปรับสต็อกในระบบด้วยส่วนต่างระหว่างจำนวนที่นับกับสต็อกอ้างอิงของรายการนับ สต็อกอ้างอิงคือสต็อกตอนสร้างรายการ…"
slug: "/cegid-y2/th/validate-inventory-count-gck-a-006"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Inventory","GCK-A-006","ตรวจนับ","นับสต็อก","ส่วนต่าง","ปรับสต็อก","สินค้าคงคลัง"]
---

<head>
  <html lang="th" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/validate-inventory-count-gck-a-006" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/validate-inventory-count-gck-a-006" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/validate-inventory-count-gck-a-006" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/validate-inventory-count-gck-a-006" />
</head>

การ validate จะปรับสต็อกในระบบด้วยส่วนต่างระหว่างจำนวนที่นับกับสต็อกอ้างอิงของรายการนับ สต็อกอ้างอิงคือสต็อกตอนสร้างรายการ หรือถ้ารายการมีวันที่นับเป็นวันอื่น คือสต็อกตอนเช้าของวันนั้น การขายหลังจากนั้นยังคงอยู่

**ผลิตภัณฑ์:** Cegid Retail Y2 · **เวอร์ชัน:** V26 · **โมดูล:** Inventory · **บทความ:** GCK-A-006

**ภาษาอื่น:** [English](/docs/cegid-y2/en/validate-inventory-count-gck-a-006) · [Bahasa Indonesia](/docs/cegid-y2/id/validate-inventory-count-gck-a-006)

:::warning

โปรดอ่านข้อควรทราบก่อน หากทำผิด ขั้นตอนนี้อาจแก้กลับได้ยาก

:::

## ผลกระทบ

สต็อกของทั้งร้านอาจเปลี่ยน

## ก่อนเริ่ม

- พิมพ์หรือ export ส่วนต่าง แล้วให้ผู้รับผิดชอบสต็อกอนุมัติก่อน (คำแนะนำของ Integrated Retail)
- ก่อนสร้างรายการนับ ให้ validate ใบแจ้งส่งและใบแจ้งโอนของสินค้าที่อยู่ในร้านแล้ว อย่านับสินค้าของใบแจ้งที่ยังเปิดอยู่ มิฉะนั้นอาจถูกเพิ่มสองครั้ง (คำแนะนำของ Integrated Retail)
- ก่อนสร้างรายการนับ ให้ integrate ใบเสร็จจาก standalone mode ให้ครบ (บทความ GCK-A-003) มิฉะนั้นยอดขายเหล่านี้อาจถูกตัดสองครั้ง (คำแนะนำของ Integrated Retail)
- ถ้ามีการป้อนจำนวนติดลบ คุณต้องมีสิทธิ์ `Authorize negative quantities` และต้องติ๊กตัวเลือกสำหรับจำนวนติดลบใน wizard ด้วย
- ทุกบรรทัดในรายการต้องถูกทำเครื่องหมายว่าป้อนแล้ว รวมถึงบรรทัดที่จำนวนเป็นศูนย์
- ตรวจว่าไม่ได้โหลดไฟล์นับหรือเครื่องนับซ้ำสองครั้ง จำนวนในไฟล์ที่สองจะถูกบวกเข้ากับไฟล์แรก

## ขั้นตอน

1. เปิด `Back Office > Inventory > Conduct Inventory > Validation` หรือ `Front Office > Management > Conduct Inventory > Validation` เลือกรายการนับแล้วกด `[Validate lists]`
2. เลือกราคา แล้วตัดสินใจว่าจะตั้งสต็อกเป็นศูนย์สำหรับ item ที่จำนวนเป็นศูนย์หรือไม่ ปกติตัวเลือกนี้เปิดอยู่และใช้กับทุก item ในการ validate นี้
3. ถ้ามีบาง item ที่ไม่ได้นับ ให้ปิดตัวเลือกนี้ บรรทัดเหล่านั้นต้องทำเครื่องหมายว่าป้อนแล้วด้วยจำนวนศูนย์ไว้ก่อน ถ้ายังไม่ได้ทำ ให้ออกจาก wizard แล้วทำเครื่องหมายใน `Enter/Change inventory` ถ้าจะนับเพียงบางส่วนของร้าน ให้ใช้รายการนับบางส่วนที่มีเฉพาะ item ที่จะนับ (คำแนะนำของ Integrated Retail)
4. ถ้าเป็นการนับทั้งร้าน ให้เลือก inventory closure หรือ inventory snapshot หรือไม่เลือกเลย Cegid แนะนำ snapshot ที่ตั้งเวลาไว้ตอนกลางคืน ถ้าสร้างรายการแยกตาม supplier จะทำ closure และ snapshot ไม่ได้
5. หยุดที่นี่ถ้าส่วนต่างยังไม่ได้รับอนุมัติ ถ้าอนุมัติแล้วให้เริ่ม validate หลังจากนี้จะแก้รายการนับไม่ได้

## ตรวจผลลัพธ์

- Y2 สร้างเอกสารชนิด `INV` ที่มีการปรับของแต่ละ item วันที่ของเอกสารอาจเป็นวันก่อนวันนับ ถ้ามีสิทธิ์แยก จะมีสองเอกสาร คือใบหนึ่งสำหรับจำนวนที่เพิ่ม และอีกใบสำหรับจำนวนที่ลดลง ร้านที่ใช้ serial number จะมีเอกสารเดียวเสมอ
- พิมพ์ `Stock/Inventory comparison` ก่อน validate เพื่อขออนุมัติ หลัง validate ให้เทียบเอกสาร `INV` กับรายการที่อนุมัติ (คำแนะนำของ Integrated Retail)

## ข้อควรทราบ

- อย่าขายหรือย้าย item ระหว่างเวลาของสต็อกอ้างอิงกับตอนนับ item นั้น มิฉะนั้นส่วนต่างจะผิด ถ้ารายการมีวันที่นับเป็นวันอื่น เวลานั้นคือตอนเช้าของวันนั้น วิธีที่ปลอดภัยที่สุดคือนับก่อนเปิดร้าน (คำแนะนำของ Integrated Retail)
- ถ้าปิดตัวเลือกตั้งเป็นศูนย์ item ที่นับได้ศูนย์จริงก็จะยังมีสต็อกเดิมอยู่ด้วย ให้ตรวจและแก้แยกต่างหาก (คำแนะนำของ Integrated Retail)
- inventory closure จะบล็อกเอกสารโอนที่เก่ากว่าการนับ
- การยกเลิก validate ทำได้ใน Back Office เท่านั้น (`Back Office > Inventory > Conduct Inventory > Cancel validation`) และเฉพาะเมื่อรายการนับและเอกสาร `INV` ยังอยู่ การยกเลิกจะลบเอกสาร `INV` และถ้าเป็นการนับทั้งร้านจะลบ inventory closure ด้วย
- อย่าใช้ `End of inventory` จนกว่าจะแน่ใจว่าการนับถูกต้อง เพราะจะลบรายการนับ ถ้าสต็อกเคลื่อนไหวหลัง validate ให้ถาม IR Support ก่อนยกเลิก (คำแนะนำของ Integrated Retail)
- ถ้ารายการมีบรรทัดส่วนต่างเกินขีดจำกัดใน company settings ต้องแบ่งรายการ Y2 จะแบ่งเองหรือเสนอให้แบ่ง คุณอาจต้องมีสิทธิ์ `Authorize inventory lists to be divided` ต้อง validate ทุกส่วน และตรวจทุกส่วนว่าตัวเลือกตั้งเป็นศูนย์ตรงกับที่ตัดสินใจในขั้นตอนที่ 3 ระบบจะไม่ทำ snapshot และ closure ให้อัตโนมัติ: ให้เริ่มหรือตั้งเวลา snapshot หลังจาก validate ครบทุกส่วนแล้ว
- บทความนี้เกี่ยวกับการนับปกติ ไม่ได้อธิบาย reverse inventory count ให้ถาม IR Support (คำแนะนำของ Integrated Retail)
- ถ้า Y2 ไม่ให้ validate ให้ตรวจว่าทุก area ถูก integrate แล้ว และเลข batch กับ serial number ครบ ถ้าแก้จำนวนไม่ได้ ร้านอาจ pre-validate รายการไปแล้ว ถ้าใน company settings ไม่มี third party สำหรับส่วนต่าง ให้ติดต่อ IR Support (คำแนะนำของ Integrated Retail)

## บทความที่เกี่ยวข้อง

- [นำใบเสร็จที่ขายแบบ offline กลับเข้า Y2 หลังเครือข่ายล่มอย่างไร](/docs/cegid-y2/th/recover-offline-receipts-gck-a-003)

## แหล่งที่มาและเอกสารอ้างอิง

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Inventory Results and Validation, หน้า 88, 89 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Inventory-Results-and-Validation/101)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Splitting an Inventory Count List, หน้า 89, 90 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Splitting-an-Inventory-Count-List/102)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Generating an Inventory Preparatory List, หน้า 78 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Generating-an-Inventory-Preparatory-List/95)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Manual Inventory Counts without a Portable Inventory Terminal, หน้า 80 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Manual-Inventory-Counts-without-a-Portable-Inventory-Terminal/96)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Conduct Inventory (web page: Inventory count), หน้า 318 - [เปิดหน้าเอกสาร Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Inventory-count/280)

เทียบกับเอกสารต้นทางเมื่อ 2026-12-24. ขั้นตอนเหล่านี้เทียบกับเอกสารของ Cegid แล้ว แต่ยังไม่ได้ทดสอบในระบบของคุณ

บทความนี้เป็นคู่มือที่ Integrated Retail เรียบเรียงขึ้นเอง ไม่ใช่เอกสารทางการของ Cegid เอกสารทางการอยู่ในลิงก์ด้านบน
