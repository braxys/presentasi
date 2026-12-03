# DESIGN_SYSTEM.md — Panduan Visual Minimalis (Anti-AI-Slop)

Desain mengadopsi gaya **Swiss-Grid Editorial**: bersih, kontras tinggi untuk proyektor kelas, hierarki tipografi tegas, dan bebas dekorasi generik.

## 1. Palet Warna (Terinspirasi PT Great Giant Pineapple)
Gunakan CSS Variables di `:root`. Jangan gunakan warna neon atau gradient mencolok.

| Token | Nilai Hex | Fungsi |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F7F8F5` | Latar utama slide (off-white nyaman di mata & proyektor) |
| `--bg-surface` | `#FFFFFF` | Latar kartu/tabel/diagram |
| `--bg-muted` | `#EEF1EC` | Latar sel tabel ganjil atau blok sekunder |
| `--text-primary` | `#141A15` | Teks judul & isi utama (kontras > 12:1) |
| `--text-secondary` | `#4A554C` | Subjudul, caption, label pendukung |
| `--brand-primary` | `#1B4D2E` | Hijau korporat GGP (aksen utama, header tabel, penanda aktif) |
| `--brand-accent` | `#B87A1E` | Kuning-emas nanas kalem (highlight metrik, badge `Urgent`) |
| `--border-subtle` | `#D5DBD4` | Garis pemisah tipis `1px solid` (pengganti drop-shadow) |
| `--status-urgent` | `#A63A2B` | Merah bata kalem khusus status Tinggi / Urgent (`M-01`, `M-02`, `M-05`) |

## 2. Tipografi
Gunakan Google Fonts (dimuat via `<link>` di `index.html` dengan fallback system sans-serif):
- **Heading & Body**: `Plus Jakarta Sans` atau `Inter` (weight 400, 500, 600, 700).
- **Kode / ID (`PB-01`, `M-01`, `NIM`)**: `JetBrains Mono` (weight 500).

Skala ukuran (gunakan `clamp()` atau unit proporsional terhadap container 16:9 agar aman di `1280x720` hingga `1920x1080`):
- **Judul Cover**: `2.75rem` (44px), bold, `line-height: 1.15`, `letter-spacing: -0.02em`.
- **Judul Slide (Action Title)**: `1.65rem`–`1.85rem` (26–30px), bold.
- **Kicker / Penanda Poin** (mis. `POIN 1 — PROFIL PERUSAHAAN`): `0.75rem` (12px), uppercase, `letter-spacing: 0.08em`, `JetBrains Mono`, warna `--brand-primary`.
- **Body / Bullet**: `0.95rem`–`1.05rem` (15–17px), `line-height: 1.45`. Jangan pernah lebih kecil dari `13px` untuk teks utama.
- **Tabel & Diagram SVG**: `0.85rem` (13.5px) agar terbaca dari barisan belakang kelas.

## 3. Layout & Grid Slide
- Setiap `<section class="slide">` menempati area rasio **16:9** yang terpusat di viewport (`max-width: 1280px; aspect-ratio: 16 / 9;`), atau memenuhi layar penuh saat mode Fullscreen.
- **Padding internal slide**: `40px 52px` (cukup ruang bernapas di tepi).
- **Struktur 3 zona vertikal**:
  1. **Header** (`kicker` + `h2` Action Title + garis tipis `1px solid var(--border-subtle)` di bawahnya).
  2. **Main Content** (mengisi sisa ruang dengan CSS Grid 2 kolom, 3 kolom, tabel, atau SVG diagram).
  3. **Footer tipis** (kiri: `IF3152 Sistem Informasi • KRD-G05 • PT GGP`, kanan: nomor slide `01 / 12` — atau digabung dengan kontrol bar agar tidak duplikat).
- **Aturan Kartu**: Jika menggunakan kotak/blok, gunakan `border: 1px solid var(--border-subtle); border-radius: 6px; box-shadow: none;`. Hindari `border-radius: 16px+` dan shadow melayang.

## 4. Kontrol Bar & Fitur UI
Letakkan kontrol bar di sudut kanan bawah (atau bar tipis di bawah layar, `position: fixed; bottom: 16px; right: 24px;`) yang semi-transparan bersih dan tidak menutupi konten slide:
- Indikator halaman: `01 / 12`
- Tombol: `←` | `→` | `Grid (G)` | `Fullscreen (F)` | `Unduh PDF`
- Saat mode Fullscreen aktif, kontrol bar tetap bisa diakses atau memudar halus saat mouse diam (opsional, pastikan tetap mudah diklik).

## 5. Aturan Diagram SVG (Value Chain, Five Forces, Generic Strategies, Fishbone)
- Gambar diagram langsung sebagai **inline SVG** dengan `viewBox` tetap sehingga tajam di resolusi apa pun.
- Gunakan garis tegas `1.5px`, panah sederhana, dan teks dengan kontras tinggi.
- Untuk **Fishbone Diagram (M-01 s.d. M-05)**:
  - Tulang utama horizontal menuju kotak kepala ikan (Masalah) di kanan.
  - 6 tulang cabang atas & bawah: **Proses, Teknologi, Manusia** (atas) dan **Data, Material, Lingkungan** (bawah).
  - Setiap cabang berisi maksimal 1–2 frasa inti yang ringkas agar tidak bertabrakan teksnya.
  - Gunakan **tab switcher** (`M-01` | `M-02` | `M-05`) di Slide 10 agar satu diagram Fishbone tampil besar dan jelas di layar saat presentasi, dan tampilkan ketiganya berurutan saat `@media print` untuk Unduh PDF.
