---
id: "gck-a-003"
title: "Bagaimana cara memasukkan struk offline ke Y2 setelah jaringan putus?"
description: "Struk dari standalone mode baru lengkap di Y2 setelah diintegrasikan."
slug: "/cegid-y2/id/recover-offline-receipts-gck-a-003"
custom_edit_url: null
keywords: ["Cegid Retail Y2","V26","Front Office","GCK-A-003","penjualan","offline","struk","hilang","sinkron","kirim","integrasi","jaringan","kembali","merah"]
---

<head>
  <html lang="id" />
  <link rel="alternate" hrefLang="en" href="https://kb.integratedretail.com/docs/cegid-y2/en/recover-offline-receipts-gck-a-003" />
  <link rel="alternate" hrefLang="th" href="https://kb.integratedretail.com/docs/cegid-y2/th/recover-offline-receipts-gck-a-003" />
  <link rel="alternate" hrefLang="id" href="https://kb.integratedretail.com/docs/cegid-y2/id/recover-offline-receipts-gck-a-003" />
  <link rel="alternate" hrefLang="x-default" href="https://kb.integratedretail.com/docs/cegid-y2/en/recover-offline-receipts-gck-a-003" />
</head>

Struk dari standalone mode baru lengkap di Y2 setelah diintegrasikan.

**Produk:** Cegid Retail Y2 · **Versi:** V26 · **Modul:** Front Office · **Artikel:** GCK-A-003

**Bahasa lain:** [English](/docs/cegid-y2/en/recover-offline-receipts-gck-a-003) · [ไทย](/docs/cegid-y2/th/recover-offline-receipts-gck-a-003)

:::warning

Baca dulu bagian "Perlu diperhatikan". Kesalahan pada prosedur ini bisa sulit dibatalkan.

:::

## Dampaknya

Penjualan belum lengkap di Y2 sampai integrasi selesai, dan penutupan harian ditolak.

## Sebelum mulai

- Koneksi server sudah stabil lagi. (saran Integrated Retail)
- Jika register sudah offline beberapa hari, hubungi IR Support sebelum menyambung lagi. Mungkin ada pengaturan yang harus diubah dulu, supaya file lama tidak terhapus. (saran Integrated Retail)

## Langkah

1. Selesaikan struk yang sedang berjalan. Pada pertanyaan `Do you want to quit standalone mode?` atau `Do you want to switch to Connected mode?`, pilih `Return to Connected mode now`, atau tunda 30 menit. Front Office menutup dan membuka lagi.
2. Jika pertanyaan itu tidak muncul padahal jaringan sudah kembali, selesaikan struknya dan keluar dari layar kasir dengan `[Close]`. Di sebagian register, Y2 baru menawarkan connected mode saat itu. Jika Y2 memberi tahu bahwa server belum tersedia, jangan pilih `Close and leave standalone mode`: itu memulai penutupan harian. Pilih opsi itu hanya untuk menutup hari penjualan saat server masih belum tersedia (artikel GCK-A-005).
3. Tunggu fase pertama selesai. Fase ini berjalan sendiri, tidak bisa dihentikan, dan register tidak bisa dipakai selama itu.
4. Saat Y2 bertanya apakah struk offline akan diintegrasikan, jawab Yes. Sebagian register memulai integrasi sendiri tanpa pertanyaan ini.
5. Jika tadi menjawab No, jalankan nanti di `Front Office > Sales receipts > Daily operations > Sales integration/Interactive`. Lakukan ini di setiap register yang tadi offline. Jika menu ini tidak terlihat, tanyakan ke administrator Anda.
6. Perhatikan warnanya. Jika muncul jendela pada struk `Red`, jangan klik ikon panah melingkar dengan roda gigi: di sini ikon itu memaksa struk masuk dengan nilai default. Klik ikon panah ke kanan untuk melewati struk ini.
7. Minta penanggung jawab item, atau IR Support, untuk memperbaiki penyebabnya, misalnya item yang tidak dikenal. Lalu buka `Sales integration/Interactive` dan klik ikon panah melingkar dengan roda gigi. Di daftar ini, ikon itu memulai integrasi biasa. Jika jendela untuk struk `Red` terbuka lagi, lewati lagi struknya dan hubungi IR Support.

## Periksa hasilnya

- `Front Office > Sales receipts > Daily operations > Sales integration > History` menampilkan struk yang sudah diintegrasikan. Periksa segera: riwayat lama dihapus otomatis.
- `Green` benar. `Orange` sudah masuk, tetapi ada yang tidak cocok, misalnya harga, diskon, atau gift card atau credit note yang belum terhubung. Jangan integrasikan lagi, dan beri tahu penanggung jawab penjualan. `Red` punya error yang memblokir: belum masuk sampai diperbaiki atau nilai default dipakai.

## Perlu diperhatikan

- Nilai default mengubah data penjualan. Tanyakan ke IR Support sebelum memakainya.
- Register dengan integrasi otomatis memakai nilai default tanpa bertanya. Setelah gangguan, cocokkan struk di `History` dengan struk kertas berdasarkan jam, item, dan total. Jika register Anda bisa menyelesaikan penjualan tanpa mencetak, sebagian struk kertas tidak ada: ini bukan kesalahan. Nomor struk bisa berbeda setelah integrasi.
- Jangan memasukkan lagi penjualan offline secara manual, walaupun belum terlihat di Y2. Penjualan itu akan terhitung dua kali. Jika komputernya rusak, hubungi IR Support dulu. (saran Integrated Retail)
- Jangan pernah menghapus struk offline untuk menghilangkan baris `Red`. Penjualannya akan hilang. (saran Integrated Retail)
- Customer yang sudah ditutup pada struk offline diganti dengan default customer saat integrasi otomatis.
- Jika koneksi putus saat fase pertama, jangan berjualan di register ini. Hubungi IR Support. (saran Integrated Retail)
- Jika Y2 memberi tahu bahwa suatu pembayaran tidak tersedia dan menampilkan daftar, pilih voucher yang benar-benar dipakai pelanggan. Jika tidak ada, catat nomor voucher-nya dan beri tahu penanggung jawab. Jika tidak, voucher itu bisa dipakai untuk kedua kalinya.

## Artikel terkait

- [Apa yang harus saya lakukan saat kasir kehilangan koneksi ke server?](/docs/cegid-y2/id/checkout-loses-server-connection-gck-a-002)
- [Bagaimana cara menutup hari penjualan, dan mengapa penutupan ditolak?](/docs/cegid-y2/id/close-the-sales-day-gck-a-005)

## Sumber dan referensi

- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Restoring Communications, halaman 771, 772 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Restoring-Communications/741)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Integration of Receipts, halaman 774, 775 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Integration-of-Receipts/744)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Standalone Mode Tab, halaman 711 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Standalone-Mode-Tab/681)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Using Outstanding Payments in Standalone Mode, halaman 773 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Using-Outstanding-Payments-in-Standalone-Mode/743)
- Cegid, Cegid Retail Y2 - Functional Documentation, Version 26: Closing a Sales Day in Standalone Mode, halaman 772 - [Buka halaman Cegid](https://retail-docs.cegid.cloud/r/en-US/Y2/Core/Functional_Doc/Version-26/Closing-a-Sales-Day-in-Standalone-Mode/742)

Dicocokkan dengan sumber pada 2026-12-24. Langkah ini sudah dicocokkan dengan dokumen Cegid, tetapi belum diuji di sistem Anda.

Artikel ini adalah panduan yang ditulis Integrated Retail dengan kata-kata sendiri. Ini bukan publikasi resmi Cegid. Dokumen resminya ada di tautan di atas.
