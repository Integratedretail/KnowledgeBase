---
id: "gck-a-006"
title: "Bagaimana cara memvalidasi hasil stock count dengan aman?"
description: "Validasi mengoreksi stok sistem sebesar selisih antara jumlah yang dihitung dan stok acuan pada daftar hitung. Stok acuan adalah stok saat daftar dibuat…"
slug: "/cegid-y2/id/validate-inventory-count-gck-a-006"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Inventory","GCK-A-006","stok","opname","hitung","selisih","nol","validasi","penghitungan"]
---

<head>
  <html lang="id" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/validate-inventory-count-gck-a-006" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/validate-inventory-count-gck-a-006" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/validate-inventory-count-gck-a-006" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/validate-inventory-count-gck-a-006" />
</head>

Validasi mengoreksi stok sistem sebesar selisih antara jumlah yang dihitung dan stok acuan pada daftar hitung. Stok acuan adalah stok saat daftar dibuat atau, untuk daftar dengan tanggal hitung lain, stok pagi hari pada tanggal itu. Penjualan sesudahnya tetap tercatat.

**Produk:** Cegid Retail Y2 · **Versi:** V26 · **Modul:** Inventory · **Artikel:** GCK-A-006

**Bahasa lain:** [English](/docs/cegid-y2/en/validate-inventory-count-gck-a-006) · [ไทย](/docs/cegid-y2/th/validate-inventory-count-gck-a-006)

:::warning

Baca dulu bagian "Perlu diperhatikan". Kesalahan pada prosedur ini bisa sulit dibatalkan.

:::

## Dampaknya

Stok seluruh toko bisa berubah.

## Sebelum mulai

- Cetak atau ekspor selisihnya, lalu minta persetujuan penanggung jawab stok. (saran Integrated Retail)
- Sebelum membuat daftar, validasi delivery notice dan transfer notice untuk barang yang sudah ada di toko. Jangan menghitung barang dari notice yang masih terbuka. Kalau tidak, barang itu bisa ditambahkan dua kali. (saran Integrated Retail)
- Sebelum membuat daftar, integrasikan semua struk dari standalone mode (artikel GCK-A-003). Kalau tidak, penjualan itu bisa dipotong dua kali. (saran Integrated Retail)
- Jika ada jumlah negatif, Anda perlu hak `Authorize negative quantities` dan harus mencentang pilihannya di wizard.
- Setiap baris daftar harus ditandai sudah diisi, termasuk baris dengan jumlah nol.
- Pastikan tidak ada file hitung atau terminal yang dimuat dua kali. Jumlah di file kedua ditambahkan ke file pertama.

## Langkah

1. Buka `Back Office > Inventory > Conduct Inventory > Validation` atau `Front Office > Management > Conduct Inventory > Validation`, pilih daftar hitung, lalu klik `[Validate lists]`.
2. Pilih harganya. Lalu tentukan apakah item dengan jumlah nol akan dinolkan di stok. Pilihan ini biasanya aktif dan berlaku untuk semua item pada validasi ini.
3. Jika ada item yang tidak dihitung, matikan pilihan ini. Barisnya harus sudah ditandai sebagai sudah diisi dengan jumlah nol. Jika belum, keluar dari wizard dan tandai di `Enter/Change inventory`. Untuk menghitung sebagian toko saja, pakai daftar parsial yang hanya berisi item yang akan dihitung. (saran Integrated Retail)
4. Untuk penghitungan penuh, pilih inventory closure atau inventory snapshot, atau jangan pilih satu pun. Cegid menyarankan snapshot yang dijadwalkan malam hari. Closure dan snapshot tidak bisa dibuat jika daftarnya dipisah per supplier.
5. Berhenti di sini jika selisihnya belum disetujui. Jika sudah, mulai validasi. Setelah ini daftar tidak bisa diubah lagi.

## Periksa hasilnya

- Y2 membuat dokumen tipe `INV` berisi koreksi tiap item. Tanggalnya bisa sehari sebelum penghitungan. Dengan hak untuk memisahkannya, ada dua dokumen: satu untuk plus dan satu untuk minus. Di toko yang memakai nomor seri selalu ada satu dokumen.
- Cetak `Stock/Inventory comparison` sebelum validasi, untuk persetujuan. Setelah validasi, cocokkan dokumen `INV` dengan daftar yang disetujui. (saran Integrated Retail)

## Perlu diperhatikan

- Jangan menjual atau memindahkan item di antara waktu stok acuan dan penghitungan item itu. Kalau tidak, selisihnya salah. Jika daftar memakai tanggal hitung lain, waktu itu adalah pagi hari pada tanggal tersebut. Cara paling aman: hitung sebelum toko buka. (saran Integrated Retail)
- Jika pilihan nol dimatikan, item yang memang terhitung nol juga tetap memakai stok lama. Periksa dan perbaiki terpisah. (saran Integrated Retail)
- Inventory closure memblokir dokumen transfer yang lebih lama dari penghitungan.
- Validasi hanya bisa dibatalkan di Back Office (`Back Office > Inventory > Conduct Inventory > Cancel validation`), dan hanya selama daftar hitung dan dokumen `INV`-nya masih ada. Pembatalan menghapus dokumen `INV` dan, untuk penghitungan penuh, inventory closure-nya.
- Jangan jalankan `End of inventory` sebelum yakin hitungannya benar: fungsi itu menghapus daftarnya. Tanyakan ke IR Support sebelum membatalkan jika stok sudah bergerak sejak validasi. (saran Integrated Retail)
- Jika baris selisih melebihi batas di company settings, daftar harus dipecah. Y2 melakukannya sendiri atau menawarkannya. Anda mungkin perlu hak `Authorize inventory lists to be divided`. Validasi setiap bagian, dan periksa di setiap bagian bahwa pilihan nol sama dengan keputusan Anda di langkah 3. Snapshot dan closure lalu tidak dibuat otomatis: jalankan atau jadwalkan snapshot setelah semua bagian divalidasi.
- Artikel ini membahas penghitungan biasa, bukan reverse inventory count. Untuk itu, tanyakan ke IR Support. (saran Integrated Retail)
- Jika Y2 menolak validasi, periksa apakah semua area sudah terintegrasi dan nomor batch serta nomor seri sudah lengkap. Jika jumlahnya tidak bisa diubah, toko mungkin sudah melakukan pra-validasi. Jika third party untuk selisih belum diatur di company settings, hubungi IR Support. (saran Integrated Retail)

## Artikel terkait

- [Bagaimana cara memasukkan struk offline ke Y2 setelah jaringan putus?](/docs/cegid-y2/id/recover-offline-receipts-gck-a-003)

## Sumber dan referensi

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Inventory Results and Validation, halaman 88, 89 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Inventory-Results-and-Validation/101)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Splitting an Inventory Count List, halaman 89, 90 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Splitting-an-Inventory-Count-List/102)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Generating an Inventory Preparatory List, halaman 78 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Generating-an-Inventory-Preparatory-List/95)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Manual Inventory Counts without a Portable Inventory Terminal, halaman 80 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Manual-Inventory-Counts-without-a-Portable-Inventory-Terminal/96)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Conduct Inventory (web page: Inventory count), halaman 318 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Inventory-count/280)

Dicocokkan dengan sumber pada 2026-12-24. Langkah ini sudah dicocokkan dengan dokumen Cegid, tetapi belum diuji di sistem Anda.

Artikel ini adalah panduan yang ditulis Integrated Retail dengan kata-kata sendiri. Ini bukan publikasi resmi Cegid. Dokumen resminya ada di tautan di atas.
