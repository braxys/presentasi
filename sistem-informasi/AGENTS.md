# AGENTS.md — Instruksi Proyek Presentasi Progres Minggu 14 (GitHub Pages)

File ini adalah panduan utama untuk membangun aplikasi web presentasi statis (**GitHub Pages**) bagi **Presentasi Progres Tugas Besar Sistem Informasi (IF3152) — Minggu ke-14**.

## 1. Tujuan & Ruang Lingkup Ketat
Bangun web presentasi statis (`index.html`, `styles.css`, `script.js`) yang **siap di-deploy langsung ke GitHub Pages** (tanpa build step Node/React/Vite, cukup pure HTML/CSS/JS agar langsung jalan dari root repo atau folder `/docs`).

Presentasi ini **khusus untuk Minggu ke-14** sesuai timeline perkuliahan:
1. **Poin 1 (Dokumen 01)**: Profil Perusahaan — Nama, Alamat, Struktur Organisasi, Deskripsi Bisnis PT Great Giant Pineapple (GGP).
2. **Poin 2 (Dokumen 02)**: Tiga Kerangka Kerja Porter — *Value Chain*, *Five Forces Model*, dan *Generic Strategies*.
3. **Poin 3 (Dokumen 02)**: Deskripsi Masalah menggunakan metode *Fishbone* pada modul **Operations** (sub-modul **Inventory** dan **Purchase**).

> **Aturan Ruang Lingkup**: Jangan membahas detail BPMN Camunda, rancangan sistem, atau implementasi Odoo secara panjang lebar karena itu materi **Minggu ke-15**. Cukup sebutkan sebagai langkah berikutnya di slide penutup.

## 2. Aturan Anti-AI-Slop (Wajib Dipatuhi)
1. **Dilarang mengarang data**: Semua nama, NIM, angka kapasitas, nama produk, sertifikasi, kode proses (`PB-01` s.d. `PB-03`), dan kode masalah (`M-01` s.d. `M-05`) wajib merujuk 100% pada `SLIDE_CONTENT.md` dan `DATA_FAKTA.md`.
2. **Dilarang kalimat klise AI**: Tidak boleh ada kalimat pembuka seperti *"Di era digital saat ini..."*, *"Transformasi teknologi merupakan kunci..."*, *"Kesimpulannya, sinergi antara..."*, atau label generik tanpa isi. Tulis langsung ke fakta dan poin teknis.
3. **Dilarang visual norak**:
   - Tidak ada gradient ungu/biru neon, glassmorphism berlebihan, atau shadow tebal.
   - Tidak ada emoji di judul, bullet, atau kartu.
   - Tidak ada animasi bouncing, typing effect, atau transisi lambat (>200ms) yang menghambat presenter saat pindah slide.
4. **Kepadatan Terkontrol**: Maksimal 1 ide utama per slide. Jangan menjejalkan satu paragraf penuh ke dalam kotak. Gunakan frasa pendek, tabel ringkas, atau diagram SVG yang bersih.

## 3. Fitur Wajib Presentasi Web
1. **Navigasi Slide**:
   - Keyboard: `ArrowRight` / `Space` (slide berikutnya), `ArrowLeft` (slide sebelumnya), `Home` (slide 1), `End` (slide terakhir).
   - Klik tombol Prev/Next dan indikator nomor slide (`01 / 12`) di kontrol bawah yang minimalis.
   - Shortcut `G` untuk toggle *Grid Overview* (melihat semua slide dalam thumbnail untuk lompat cepat saat sesi tanya jawab).
2. **Fullscreen Mode (Tombol `F`)**:
   - Menekan tombol `F` pada keyboard (selama fokus tidak sedang di input) melakukan toggle `Fullscreen` menggunakan Browser Fullscreen API (`document.documentElement.requestFullscreen()` / `document.exitFullscreen()`).
   - Sediakan juga tombol ikon kecil `Fullscreen (F)` di kontrol bar.
3. **Tombol Unduh PDF**:
   - Sediakan tombol **`Unduh PDF`** di kontrol bar (memanggil `window.print()`).
   - Aturan `@media print` wajib rapi: `@page { size: 1280px 720px; margin: 0; }` (atau `landscape`), sembunyikan seluruh kontrol navigasi, paksa setiap `<section class="slide">` tampil (`display: flex/grid` bukan `display: none`), dan terapkan `break-after: page` per slide.
   - Khusus slide yang punya tab interaktif (Slide 10 Fishbone), saat `@media print` aktif, tampilkan **semua** sub-tab atau ringkasan Fishbone yang tercetak rapi agar PDF hasil unduhan tidak kehilangan konten tab yang sedang tersembunyi.

## 4. Arsitektur File Output untuk GitHub Pages
Buat struktur file berikut di root proyek:
- `index.html` — Markup seluruh 12 slide + kontrol navigasi minimalis + grid overview.
- `styles.css` — Styling mengikuti `DESIGN_SYSTEM.md` (rasio 16:9, Swiss-grid, responsif di proyektor 1080p/720p maupun laptop, plus `@media print` yang presisi).
- `script.js` — Logika navigasi keyboard, tombol `F` fullscreen, tombol Unduh PDF, grid overview (`G`), dan tab Fishbone.
- `.nojekyll` — File kosong agar GitHub Pages tidak memproses file lewat Jekyll.

## 5. Alur Kerja Agent
1. Baca `DESIGN_SYSTEM.md` untuk mengunci palet warna, tipografi, grid, dan aturan komponen.
2. Baca `SLIDE_CONTENT.md` untuk memetakan konten exact dari Slide 01 hingga Slide 12.
3. Verifikasi setiap angka dan istilah terhadap `DATA_FAKTA.md`.
4. Implementasikan `index.html`, `styles.css`, `script.js`, dan `.nojekyll`.
5. Pastikan tidak ada teks yang terpotong (*overflow*) pada viewport `1280x720` dan `1920x1080`, serta semua diagram SVG terbaca tajam.
