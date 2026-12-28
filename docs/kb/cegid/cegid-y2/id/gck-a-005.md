---
id: "gck-a-005"
title: "Bagaimana cara menutup hari penjualan, dan mengapa penutupan ditolak?"
description: "Penutupan harian mengakhiri hari penjualan. Jika register control aktif, uang yang dihitung dibandingkan dengan penjualan. Di connected mode, penutupan…"
slug: "/cegid-y2/id/close-the-sales-day-gck-a-005"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-005","tutup","toko","kasir","akhir","hari","hitung","uang","selisih","kas"]
---

<head>
  <html lang="id" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/close-the-sales-day-gck-a-005" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/close-the-sales-day-gck-a-005" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/close-the-sales-day-gck-a-005" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/close-the-sales-day-gck-a-005" />
</head>

Penutupan harian mengakhiri hari penjualan. Jika register control aktif, uang yang dihitung dibandingkan dengan penjualan. Di connected mode, penutupan ditolak selama struk offline belum diintegrasikan.

**Produk:** Cegid Retail Y2 · **Versi:** V26 · **Modul:** Front Office · **Artikel:** GCK-A-005

**Bahasa lain:** [English](/docs/cegid-y2/en/close-the-sales-day-gck-a-005) · [ไทย](/docs/cegid-y2/th/close-the-sales-day-gck-a-005)

:::warning

Baca dulu bagian "Perlu diperhatikan". Kesalahan pada prosedur ini bisa sulit dibatalkan.

:::

## Dampaknya

Semua cart yang di-hold terhapus setelah penutupan selesai.

## Sebelum mulai

- Selesaikan atau catat semua cart yang di-hold. Penutupan akan menghapusnya.
- Connected mode: integrasikan dulu semua struk offline (artikel GCK-A-003). Jika tidak, Y2 menampilkan peringatan dan menolak penutupan.
- Jika suatu struk offline tetap `Red`, jangan memaksanya hanya untuk menutup hari. Hubungi IR Support. (saran Integrated Retail)
- Server masih belum tersedia di akhir hari: klik `[Close]` di layar kasir dan pilih `Close and leave standalone mode`. Bank remittance tidak tersedia saat itu. Integrasikan struknya setelah koneksi kembali.
- Perbaiki metode pembayaran yang salah sebelum penutupan (artikel GCK-A-004). Setelah itu tidak bisa lagi di Front Office.

## Langkah

1. Buka `Front Office > Sales receipts > Daily operations > Closing`, pilih salesperson, lalu klik `[Next]`. Tutup setiap register di toko.
2. Baca operasi yang masih tertunda, lalu klik `[Next]`.
3. Isi jumlah hasil hitung untuk tiap metode pembayaran di `Total counted`. Jika register Anda meminta uang kertas dan koin, isi di bagian bawah.
4. Jika ada selisih, pilih `Modify detail` untuk memperbaiki jumlah, atau `Validate discrepancy` untuk menerimanya.
5. Klik `[Next]`. Isi kejadian hari itu jika Y2 meminta. Pilih laporannya. Jika ada langkah bank remittance, klik `[Next]` dan selesaikan. Di toko dengan beberapa register dan safe, lakukan bank remittance hanya di satu register, tetapi tutup semua register. Lalu klik `[End]`.

## Periksa hasilnya

- Kolom `Status` berwarna hijau jika total hitung sama dengan total sistem.
- Z-receipt bisa dicetak setelah hari ditutup.

## Perlu diperhatikan

- Jika Anda menemukan metode pembayaran yang salah setelah penutupan, jangan membatalkan lalu menjual lagi. Tanyakan ke kantor pusat atau IR Support. (saran Integrated Retail)
- Penyebab lain penutupan berhenti: cek yang belum dicentang, cek dengan jumlah negatif, atau salesperson yang belum clock in. Hapus cek hanya jika ceknya memang hilang: Y2 lalu mencatatnya sebagai selisih.
- Hitung uangnya sekali lagi sebelum menerima selisih. (saran Integrated Retail)
- Untuk menerima selisih mungkin diperlukan pengguna yang berwenang, dan Y2 bisa meminta alasan. Di sebagian register, jumlah selisihnya disembunyikan.
- Beberapa layar mungkin tidak muncul. Ini bergantung pada pengaturan register.
- Jika kasir lupa menutup, manajer bisa memaksa accelerated closing, tetapi hanya jika `Accelerated closing` aktif untuk register ini. Secara default fitur ini mati. Uangnya lalu diperiksa pada penutupan manual berikutnya. Tidak boleh dengan printer fiskal.

## Artikel terkait

- [Bagaimana cara memasukkan struk offline ke Y2 setelah jaringan putus?](/docs/cegid-y2/id/recover-offline-receipts-gck-a-003)

## Sumber dan referensi

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Register Opening and Closing, halaman 723, 724, 725 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Register-Opening-and-Closing/692)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Closing a Sales Day in Standalone Mode, halaman 772 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Closing-a-Sales-Day-in-Standalone-Mode/742)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Register Analyses, halaman 729 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Register-Analyses/696)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Financing Plans - General Aspects, halaman 792 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Plans_financement_Generalites.htm/766)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Daily Opening/Closing, halaman 351 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Daily-Opening/Closing/297)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Daily Operations Tab, halaman 702 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Daily-Operations-Tab/672)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Discrepancies of Checks at Register or Safe Control, halaman 755 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Discrepancies-of-Checks-at-Register-or-Safe-Control/722)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: How the Feature Works in Front Office, halaman 854 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/How-the-Feature-Works-in-Front-Office/829)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Safe Management on Cash Register, halaman 753 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Safe-Management-on-Cash-Register/721)

Dicocokkan dengan sumber pada 2026-12-24. Langkah ini sudah dicocokkan dengan dokumen Cegid, tetapi belum diuji di sistem Anda.

Artikel ini adalah panduan yang ditulis Integrated Retail dengan kata-kata sendiri. Ini bukan publikasi resmi Cegid. Dokumen resminya ada di tautan di atas.
