---
id: "gck-a-002"
title: "Apa yang harus saya lakukan saat kasir kehilangan koneksi ke server?"
description: "Front Office bisa tetap berjualan tanpa server lewat standalone mode, jika register sudah disiapkan."
slug: "/cegid-y2/id/checkout-loses-server-connection-gck-a-002"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-002","mesin","kasir","internet","jaringan","putus","mati","server","offline","tetap","jualan"]
---

<head>
  <html lang="id" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/checkout-loses-server-connection-gck-a-002" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/checkout-loses-server-connection-gck-a-002" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002" />
</head>

Front Office bisa tetap berjualan tanpa server lewat standalone mode, jika register sudah disiapkan.

**Produk:** Cegid Retail Y2 · **Versi:** V26 · **Modul:** Front Office · **Artikel:** GCK-A-002

**Bahasa lain:** [English](/docs/cegid-y2/en/checkout-loses-server-connection-gck-a-002) · [ไทย](/docs/cegid-y2/th/checkout-loses-server-connection-gck-a-002)

## Dampaknya

Aksi yang sedang berjalan dibatalkan dan beberapa fungsi tidak tersedia. Struk harus diintegrasikan kemudian.

## Sebelum mulai

- Administrator sudah mengizinkan standalone mode untuk register ini (`Authorize standalone mode`, dan `Counter per store` di store record).
- Register sudah menerima data untuk standalone mode saat pembukaan atau penutupan sebelumnya. Data ini hanya sebagian: beberapa item atau pelanggan mungkin tidak dikenal saat offline.
- Pengguna yang masuk dengan akun perusahaan (`Federated identity`) tidak bisa login di standalone mode. Siapkan satu pengguna Y2 biasa.

## Langkah

1. Saat muncul pesan `Attention! Server connection lost.`, pilih `[Retry]` dulu. Jika koneksi belum kembali, pilih `[Standalone Mode]`.
2. Front Office dimulai ulang tanpa server. Tindakan yang sedang berjalan dibatalkan.
3. Cari tahu sampai mana penjualan yang terputus tadi, misalnya dari pelanggan dan mesin kartu. Jika pembayarannya belum selesai, masukkan lagi penjualan itu. Jika penjualannya sudah selesai, atau Anda tidak yakin, jangan masukkan lagi: catat jam, item, dan total uangnya. Tidak adanya struk kertas bukan bukti, karena struk bisa dikirim lewat email atau tidak dicetak. Periksa penjualan itu di Y2 setelah koneksi kembali dan struk offline sudah diintegrasikan. Masukkan hanya jika tidak ada di sana. (saran Integrated Retail)
4. Buka hari penjualan jika belum dibuka, lalu lanjutkan berjualan.

## Periksa hasilnya

- Setelah koneksi kembali, integrasikan struk (artikel GCK-A-003). (saran Integrated Retail)

## Perlu diperhatikan

- Jika sedang menerima pembayaran kartu, periksa di mesin kartu apakah sudah disetujui sebelum memasukkan lagi penjualannya. Jangan menagih pelanggan dua kali. (saran Integrated Retail)
- Pembayaran dengan gift card, gift certificate, credit note, atau deposit: saat offline, Y2 tidak bisa melihat apakah sudah pernah dipakai. Telepon kantor pusat dan minta authorization number sebelum menerimanya. Jika tidak bisa mendapatkannya, minta metode pembayaran lain.
- Sebelum struk diintegrasikan, penjualan offline hanya tersimpan di komputer ini. Jangan mengganti, me-reset, atau membersihkannya. Simpan struk kertasnya.
- Antara lain tidak tersedia di standalone mode: `Cancel receipt`, `Receipt lookup`, `Inventory query`, `Printing invoices`, dan `Putting carts on hold`. Customer orders dan reservations juga tidak tersedia. Sales conditions terbatas. Tunggu koneksi jika Anda membutuhkan salah satunya.
- Prancis (French Law V2): paling lama 30 hari dalam standalone mode.

## Artikel terkait

- [Bagaimana cara memasukkan struk offline ke Y2 setelah jaringan putus?](/docs/cegid-y2/id/recover-offline-receipts-gck-a-003)

## Sumber dan referensi

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Standalone Mode Tab, halaman 711, 712 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Standalone-Mode-Tab/681)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Standalone Mode Settings, halaman 761 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Standalone-Mode-Settings/730)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Switch to standalone mode, halaman 771 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Switch-to-standalone-mode/740)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: More About Standalone Mode (web page: Miscellaneous issues), halaman 777, 779 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Miscellaneous-issues/746)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Using Outstanding Payments in Standalone Mode, halaman 772, 773 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Using-Outstanding-Payments-in-Standalone-Mode/743)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Close-Up on Files and Directories, halaman 775 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Close-Up-on-Files-and-Directories/745)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Additional Information, halaman 539 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Additional-Information/491)

Dicocokkan dengan sumber pada 2026-12-24. Langkah ini sudah dicocokkan dengan dokumen Cegid, tetapi belum diuji di sistem Anda.

Artikel ini adalah panduan yang ditulis Integrated Retail dengan kata-kata sendiri. Ini bukan publikasi resmi Cegid. Dokumen resminya ada di tautan di atas.
