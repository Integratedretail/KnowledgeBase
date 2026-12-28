---
id: "gck-a-004"
title: "Bagaimana cara membatalkan struk atau memperbaiki metode pembayarannya?"
description: "Penjualan yang sudah selesai bisa dibatalkan, atau hanya metode pembayarannya yang diperbaiki, di Front Office."
slug: "/cegid-y2/id/cancel-receipt-or-correct-payment-gck-a-004"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-004","batal","void","salah","transaksi","nota","pembayaran","kartu","tunai","koreksi","ubah"]
---

<head>
  <html lang="id" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/cancel-receipt-or-correct-payment-gck-a-004" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/cancel-receipt-or-correct-payment-gck-a-004" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/cancel-receipt-or-correct-payment-gck-a-004" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/cancel-receipt-or-correct-payment-gck-a-004" />
</head>

Penjualan yang sudah selesai bisa dibatalkan, atau hanya metode pembayarannya yang diperbaiki, di Front Office.

**Produk:** Cegid Retail Y2 · **Versi:** V26 · **Modul:** Front Office · **Artikel:** GCK-A-004

**Bahasa lain:** [English](/docs/cegid-y2/en/cancel-receipt-or-correct-payment-gck-a-004) · [ไทย](/docs/cegid-y2/th/cancel-receipt-or-correct-payment-gck-a-004)

:::warning

Baca dulu bagian "Perlu diperhatikan". Kesalahan pada prosedur ini bisa sulit dibatalkan.

:::

## Dampaknya

Ini mengubah data uang dan penjualan.

## Sebelum mulai

- Register harus terhubung. Struk tidak bisa dibatalkan di standalone mode.
- Untuk membatalkan struk hari sebelumnya, Anda perlu hak `Cancel sales receipt of previous day`. Jika tidak, pengguna yang berwenang harus datang dan memasukkan password-nya sendiri. Jangan pernah berbagi password.
- Struk tunai hanya bisa dibatalkan jika register mengizinkannya (`Cancel cash receipts`) dan Anda punya haknya. Tanpa hak itu, pengguna yang berwenang harus memasukkan password-nya sendiri. Register juga bisa punya batas hari (`Time to cancel receipt`). Jika Y2 menolak, tanyakan ke administrator Anda.

## Langkah

1. Jika struk dibayar dengan kartu, atau jika Anda ingin mengubah pembayaran ke kartu atau dari kartu: periksa dulu slip mesin kartu dan baca peringatan pertama di bawah. Jangan membatalkan struk atau mengonfirmasi perubahan sebelum hal ini jelas. Jika pelanggan sudah pergi, tunggu juga. (saran Integrated Retail)
2. Untuk membatalkan: buka `Front Office > Sales receipts > Sales > Cancel transaction`, lalu cari struknya.
3. Klik `[Open]`. Y2 menampilkan detail penjualan. Klik `[Validate]`, pilih alasan jika diminta, lalu konfirmasi.
4. Untuk memperbaiki pembayaran saja: buka `Front Office > Sales receipts > Sales > Payment modification`, cari struknya, klik `[Open]`, pilih metode yang benar di `Method`, lalu konfirmasi. Hapus dulu baris yang salah jika perlu. Ini hanya bisa sampai penutupan harian.

## Periksa hasilnya

- Setelah pembatalan, Y2 biasanya mencetak struk pembatalan.
- Jika tidak ada yang tercetak, jangan ulangi pembatalan. Cari dulu struknya di Y2: pencetakannya bisa saja dimatikan. (saran Integrated Retail)
- Setelah mengubah pembayaran, buka lagi struknya dan periksa metode pembayaran serta totalnya. (saran Integrated Retail)

## Perlu diperhatikan

- Pembayaran kartu: di sebagian register, Y2 mengirim permintaan ke mesin kartu saat Anda membatalkan struk atau mengubah pembayarannya. Pelanggan bisa ditagih atau menerima pengembalian untuk kedua kalinya. Di register lain, Anda harus memperbaikinya sendiri di mesin kartu. Ini bergantung pada pengaturan `Authorization while modifying payment`. Tanyakan ke administrator Anda, cara mana yang berlaku di register Anda.
- Customer order tidak ikut batal bersama struknya. Jika customer order juga harus dibatalkan, batalkan secara terpisah.
- Jika struk berisi gift card, credit note, atau deposit, hubungi IR Support sebelum membatalkan. Jumlahnya mungkin tidak kembali dengan sendirinya. (saran Integrated Retail)
- Periksa slip mesin kartu sebelum mengembalikan uang, supaya pelanggan tidak menerima pengembalian dua kali. (saran Integrated Retail)
- Dokumen tidak menjelaskan cara mengembalikan struk yang salah dibatalkan. Cocokkan layar dengan struk kertas sebelum `[Validate]`. (saran Integrated Retail)
- Jika pelanggan mengembalikan barang, buatlah retur, bukan pembatalan. (saran Integrated Retail)
- Jika menu `Cancel transaction` tidak ada di toko Anda, tanyakan dulu ke administrator Anda. Di toko Anda mungkin harus memakai retur. (saran Integrated Retail)

## Artikel terkait

- [Apa yang harus saya lakukan saat kasir kehilangan koneksi ke server?](/docs/cegid-y2/id/checkout-loses-server-connection-gck-a-002)

## Sumber dan referensi

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: More About Standalone Mode (web page: Miscellaneous issues), halaman 777 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Miscellaneous-issues/746)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Miscellaneous, halaman 356 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Miscellaneous/300)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Receipt management, halaman 729 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Receipt-management/695)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Management tab, halaman 699 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Management-tab/670)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Financing Plans - General Aspects, halaman 792 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Plans_financement_Generalites.htm/766)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Peripherals Tab, halaman 709 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Peripherals-Tab/679)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Enter Transaction, halaman 341 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Enter-Transaction/293)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Additional Information, halaman 539 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Additional-Information/491)

Dicocokkan dengan sumber pada 2026-12-24. Langkah ini sudah dicocokkan dengan dokumen Cegid, tetapi belum diuji di sistem Anda.

Artikel ini adalah panduan yang ditulis Integrated Retail dengan kata-kata sendiri. Ini bukan publikasi resmi Cegid. Dokumen resminya ada di tautan di atas.
