# SLIDE_CONTENT.md — Konten Exact per Slide (Minggu ke-14)

Total: **12 Slide**. Semua judul menggunakan *Action Title* atau penanda topik yang langsung ke inti. Jangan tambah slide pengantar basa-basi.

---

### Slide 01 — Cover
- **Kicker**: `TUGAS BESAR IF3152 SISTEM INFORMASI • PROGRES MINGGU KE-14`
- **Judul Utama**: Analisis Bisnis & Identifikasi Masalah Sistem Informasi pada PT Great Giant Pineapple
- **Subjudul**: Fokus Modul *Operations* (Sub-modul *Inventory* & *Purchase*)
- **Metadata**:
  - **Kelompok KRD-G05** — Program Studi Teknik Informatika, Institut Teknologi Sumatera (ITERA), 2026
  - **Daftar Anggota (Grid 2x3)**:
    - Adit Saputra (`124140078`)
    - Maulana Muhammad Rizki (`124140008`)
    - Ribka Deuina Manik (`124140014`)
    - Amelinda Simanjuntak (`124140038`)
    - Mohamad Rifky Putra (`124140074`)
    - Bagas Hari Muthi (`124140128`)

---

### Slide 02 — Ruang Lingkup Progres Minggu 14
- **Kicker**: `AGENDA & BATASAN STUDI`
- **Judul**: Progres Minggu 14 Mencakup Akuisisi Informasi, Analisis Porter, dan Pemetaan Masalah Fishbone
- **Konten (3 Blok Progres Minggu 14 + 1 Kotak Batasan)**:
  1. **Poin 1 — Profil Perusahaan (Dokumen 01)**: Identitas, alamat, struktur organisasi manufaktur, dan deskripsi bisnis PT GGP berdasarkan wawancara & TOR.
  2. **Poin 2 — Kerangka Kerja Porter (Dokumen 02)**: Pemetaan *Value Chain*, *Five Forces Model*, dan *Generic Strategies*.
  3. **Poin 3 — Masalah & Fishbone (Dokumen 02)**: Analisis 5 masalah (`M-01` s.d. `M-05`) pada modul *Operations* (*Inventory* & *Purchase*).
- **Batasan & Tahap Berikutnya (Footer Callout)**:
  - **Fokus Studi**: Divisi *Factory* (Manufaktur) — pengadaan bahan dan pengendalian persediaan.
  - **Minggu 15 (Berikutnya)**: Pemodelan BPMN Camunda (`PB-01` s.d. `PB-03`) serta Analisis Kebutuhan & Usulan Solusi Odoo.

---

### Slide 03 — Poin 1: Profil Perusahaan
- **Kicker**: `POIN 1 • DOKUMEN 01 (AKUISISI INFORMASI)`
- **Judul**: PT Great Giant Pineapple: Produsen Nanas Kaleng Terbesar di Dunia Berbasis di Lampung
- **Layout 2 Kolom**:
  - **Kiri (Metrik Kunci — 4 Angka Utama)**:
    - `2.000–2.500 ton/hari` — Kapasitas pengolahan nanas menjadi nanas kaleng (#1 di dunia)
    - `~34.000 ha` — Luas lahan perkebunan terintegrasi
    - `> 60 Negara` — Jangkauan ekspor global
    - `> 25.000` — Total karyawan (berdiri sejak 1973)
  - **Kanan (Tabel Fakta Identitas)**:
    - **Nama**: PT Great Giant Pineapple (GGP), bagian dari Great Giant Foods (GGF)
    - **Alamat**: Jl. Raya Arah Menggala Km 77, Terbanggi Besar, Kab. Lampung Tengah, Lampung 34163
    - **Sertifikasi**: BRCGS Food Safety (Grade A+), IFS Food, ISO 9001, 22000, 14001, 50001, 45001, SA 8000, SEDEX
    - **Sumber Data**: Wawancara Google Meet (26/11/2026) & TOR (28/11/2026) bersama **Yoga Muhyidin Al** (Kabag QC Processing)

---

### Slide 04 — Poin 1: Deskripsi Bisnis & Sistem Informasi Eksisting
- **Kicker**: `POIN 1 • DOKUMEN 01 (MODEL BISNIS & TEKNOLOGI)`
- **Judul**: Model Bisnis B2B Make-to-Stock dengan Dukungan SAP dan Microsoft 365
- **Layout 2 Kolom**:
  - **Kiri (Model Bisnis & Produk)**:
    - **Segmen Pelanggan (B2B)**: Ratusan mitra (60% Amerika & Eropa, sisanya Asia & Timur Tengah), termasuk *brand owner* & ritel (Del Monte, Dole, Carrefour, Tesco, REWE, Cargill, Sysco).
    - **Strategi Operasi**: *Make-to-stock* (nanas matang harus segera diolah tanpa pengawet) dengan rantai terintegrasi dari kebun sendiri hingga ekspor kontainer.
    - **Produk**: Nanas kaleng (utama), konsentrat jus (JC/PJC), Sunpride RTD, *pineapple filling*, selai, *Tropical Fruit Salad* (TFS).
  - **Kanan (Proses Inti & Ekosistem SI Saat Ini)**:
    - **3 Proses Bisnis Utama**: `PB-01` Perencanaan Produksi & Persediaan -> `PB-02` Pengadaan Barang & Bahan Baku -> `PB-03` Produksi s.d. Ekspor.
    - **Sistem Eksisting**:
      - **SAP (ERP)**: Pencatatan barang, stok, PR/PO, produksi, ekspor (sedang migrasi ke **SAP S/4HANA** cloud).
      - **Microsoft 365 & Power BI**: Olah data, Planner, dan dasbor manajemen.
      - **Perangkat Lapangan**: Tablet untuk input QC pabrik (per ±1 jam) & drone pemantau kebun.

---

### Slide 05 — Poin 1: Struktur Organisasi (Fokus Divisi Manufaktur)
- **Kicker**: `POIN 1 • DOKUMEN 01 (STRUKTUR ORGANISASI)`
- **Judul**: Dua Divisi Utama dengan Alur Komando Terstruktur di Divisi Manufaktur
- **Layout Diagram Hierarki SVG + Panel Unit Pendukung**:
  - **Diagram Hierarki**:
    - Level 1: **PT Great Giant Pineapple (GGP)**
    - Level 2: **Divisi Factory (Manufaktur — Fokus Studi)** | *Divisi Plantation (Pembibitan s.d. Panen)*
    - Level 3: **Direktur Manufaktur** (*Top Level*)
    - Level 4 (5 Manager — *Middle Level*): Manager Cannery, Manager Labelling & Packaging, Manager Can Making, Manager QC, Manager KOGEN.
    - Level 5 (Kabag / Subdep): QC Processing, QC System, IPAL, QC Labelling & Packaging.
    - Level 6 (Staff / Kasi — *Low Level*): Staff JC/PJC, QC Raw Material, QC In Plant, QC Cook Room.
  - **Unit Pendukung Terkait Inventory & Purchase**:
    - **Tim PPIC**: Susun rencana produksi & ajukan PR.
    - **Tim Forecasting (Pengadaan)**: Proses PR ke PO & pilih min. 2 supplier.
    - **Tim Gudang & QC Incoming**: Terima, periksa mutu awal, catat stok.
    - **Tim Accounting, QA & IT**: Stok opname, audit sertifikasi, pengelolaan data & dasbor.

---

### Slide 06 — Poin 2: Porter's Value Chain
- **Kicker**: `POIN 2 • DOKUMEN 02 (KERANGKA KERJA PORTER 1/3)`
- **Judul**: Value Chain Menunjukkan Titik Kritis Pengendalian pada Inbound, Operations, dan Procurement
- **Layout Diagram SVG Value Chain Klasik (Support di atas, Primary di bawah)**:
  - **Support Activities**:
    - *Firm Infrastructure*: Manajemen, Accounting, QA & sertifikasi, KOGEN, IPAL.
    - *HRM*: Pengelolaan & pelatihan SDM pabrik dan kebun.
    - *Technology Development*: SAP (ke S/4HANA), M365, Power BI, tablet QC, drone kebun.
    - *Procurement* (**Titik Masalah Purchase**): Pembuatan PR/PO, min. 2 supplier, impor tinplate & bahan lain.
  - **Primary Activities**:
    1. *Inbound Logistics* (**Titik Masalah Inventory**): Terima nanas kebun + bahan impor/lokal (tinplate, foil, gula), QC incoming, gudang.
    2. *Operations*: Olah nanas kaleng & jus, buat kaleng sendiri, labelling & packaging, QC berlapis.
    3. *Outbound Logistics*: Simpan barang jadi & kirim kontainer ekspor ke >60 negara.
    4. *Marketing & Sales*: Penjualan B2B ke pemilik merek, ritel, dan semi-finished goods.
    5. *Services*: Menjaga mutu/sertifikasi, melayani audit customer, menangani keluhan.

---

### Slide 07 — Poin 2: Porter's Five Forces Model
- **Kicker**: `POIN 2 • DOKUMEN 02 (KERANGKA KERJA PORTER 2/3)`
- **Judul**: Persaingan Industri dan Daya Tawar Pembeli Menjadi Tekanan Tertinggi bagi GGP
- **Layout Diagram SVG Five Forces (Tengah + 4 Arah)**:
  - **Persaingan Antar Pesaing — TINGGI**: Banyak eksportir kuat (Thailand, Filipina/Del Monte & Dole, Kenya, Vietnam); tarif bea masuk UE untuk Indonesia lebih tinggi.
  - **Daya Tawar Pembeli — TINGGI**: Ratusan pembeli B2B besar menuntut standar mutu, *private label*, harga kompetitif, serta sertifikasi GFSI & SEDEX/SMETA.
  - **Daya Tawar Pemasok — SEDANG**: Nanas berasal dari kebun sendiri, tetapi bahan kemasan **tinplate impor** memiliki *lead time* ±3 bulan dan bergantung pada pemasok tertentu.
  - **Ancaman Produk Pengganti — SEDANG**: Nanas segar, buah kaleng jenis lain, serta buah kemasan *cup/pouch*.
  - **Ancaman Pendatang Baru — RENDAH–SEDANG**: Membutuhkan modal besar, kebun luas, dan sertifikasi ketat, meski Kenya & Vietnam mulai masuk pasar.

---

### Slide 08 — Poin 2: Porter's Generic Strategies
- **Kicker**: `POIN 2 • DOKUMEN 02 (KERANGKA KERJA PORTER 3/3)`
- **Judul**: GGP Menggabungkan Cost Leadership dan Diferensiasi pada Cakupan Pasar Luas
- **Layout Matriks 2x2 SVG (Sumbu X: Biaya Lebih Rendah vs Diferensiasi | Sumbu Y: Pasar Luas vs Pasar Sempit)**:
  - **Kuadran Aktif GGP (Pasar Luas)**:
    - **Kepemimpinan Biaya (*Cost Leadership*)**: Skala produksi masif (2.000–2.500 ton/hari), integrasi kebun–pabrik sendiri, dan pabrik pembuat kaleng (*Can Making*) internal.
    - **Diferensiasi (*Differentiation*)**: Produk alami tanpa pengawet, sertifikasi internasional lengkap (BRCGS Grade A+, IFS, SA 8000), dan kemampuan *private label*.
  - **Kuadran Non-Utama (Pasar Sempit)**:
    - *Fokus Biaya* & *Fokus Diferensiasi*: Bukan strategi utama karena GGP melayani ratusan segmen customer di >60 negara.

---

### Slide 09 — Poin 3: Pemetaan Masalah Modul Operations (Inventory & Purchase)
- **Kicker**: `POIN 3 • DOKUMEN 02 (IDENTIFIKASI MASALAH)`
- **Judul**: Lima Masalah Utama Teridentifikasi pada Sub-modul Inventory dan Purchase
- **Layout Tabel Ringkas + Penanda Prioritas (Importance-Urgency Matrix)**:

| ID | Sub-modul | Masalah Utama | Dampak Operasional | Prioritas |
| :--- | :--- | :--- | :--- | :--- |
| `M-01` | Inventory | Stok fisik gudang tidak selalu sama dengan stok sistem | Perencanaan produksi/beli meleset; stok opname makan waktu | **Important & Urgent** |
| `M-02` | Purchase | Status & jadwal kedatangan bahan impor (tinplate, *lead time* ±3 bln) sulit dipantau | Risiko kekurangan kemasan & biaya simpan *safety stock* naik | **Important & Urgent** |
| `M-05` | Inventory | Hasil QC bahan masuk & ratusan transaksi/hari belum *real-time* ke stok | Keputusan supervisor lambat; beban input petugas tinggi | **Important & Urgent** |
| `M-03` | Purchase | Jumlah pembelian sulit direncanakan tepat saat permintaan & pasokan berubah | Risiko stok berlebih/kurang; rencana beli sering direvisi | Important (Not Urgent) |
| `M-04` | Inventory | Info perubahan dari kebun (kematangan, ukuran, panen) terlambat ke pabrik | Penyesuaian lini produksi & penerimaan harian tertunda | Important (Not Urgent) |

---

### Slide 10 — Poin 3: Fishbone Masalah Kritis (Urgent): M-01, M-02, M-05
- **Kicker**: `POIN 3 • DOKUMEN 02 (ANALISIS AKAR MASALAH — URGENT)`
- **Judul**: Akar Masalah Kritis Berpusat pada Pencatatan Manual dan Sistem yang Terputus
- **Komponen Interaktif (Tab Switcher di Web; Tampil Semua saat Print PDF)**:
  - **Tab 1 — `M-01` (Inventory: Selisih Stok Fisik vs Sistem)**
    - *Akar Masalah*: Pencatatan stok manual di banyak titik dan belum berbasis pemindaian barcode; selisih baru terdeteksi saat stok opname berkala.
    - *6 Cabang Fishbone*: Proses (rekonsiliasi lewat opname berkala; catat di banyak titik), Teknologi (belum ada scan barcode; update belum real-time), Manusia (input manual banyak petugas; selisih baru tahu saat opname), Data (satuan/kode barang beda antar bagian; volume transaksi harian besar), Material (barang beragam; simpan di beberapa gudang), Lingkungan (pergerakan barang padat saat panen; pemakaian ikut kondisi buah).
  - **Tab 2 — `M-02` (Purchase: Pemantauan Impor Tinplate)**
    - *Akar Masalah*: Status PO dan pengiriman tidak terlihat di satu tempat; peringatan stok minimum belum terhubung ke PO dan rencana produksi.
    - *6 Cabang Fishbone*: Proses (status PO tidak dipantau terpusat; pesan harus jauh hari), Teknologi (alert stok min belum terhubung ke PO; tidak ada tracking pengiriman terpadu), Manusia (konfirmasi manual antar tim; komunikasi supplier banyak jalur), Data (data supplier tersebar; jadwal datang tak terintegrasi rencana produksi), Material (tinplate impor *lead time* ±3 bln; pilihan supplier terbatas), Lingkungan (jadwal kapal/pelabuhan berubah; kondisi geopolitik).
  - **Tab 3 — `M-05` (Inventory: Hasil QC Belum Real-Time ke Stok)**
    - *Akar Masalah*: Analisis mutu tiap ±1 jam diinput manual secara berkala, belum tampil langsung di dasbor dan belum terhubung ke status stok.
    - *6 Cabang Fishbone*: Proses (barang tunggu hasil sebelum masuk stok; analisis tiap ±1 jam), Teknologi (otomasi pabrik masih dikembangkan; hasil belum tampil di dasbor), Manusia (supervisor tunggu laporan; beban input petugas tinggi), Data (format data beda antar titik QC; ratusan data/hari), Material (mutu buah bervariasi; banyak jenis barang diperiksa), Lingkungan (batas mutu ketat customer; beban inspeksi tinggi saat puncak panen).

---

### Slide 11 — Poin 3: Fishbone Masalah Terkait: M-03 & M-04
- **Kicker**: `POIN 3 • DOKUMEN 02 (ANALISIS AKAR MASALAH — IMPORTANT)`
- **Judul**: Koordinasi Manual dan Keterpisahan Data Kebun–Pabrik Menghambat Perencanaan
- **Layout 2 Kolom Sejajar (M-03 & M-04 dengan Mini-Fishbone / 6 Faktor Terstruktur)**:
  - **Kolom Kiri — `M-03` (Purchase: Jumlah Pembelian Sulit Direncanakan)**:
    - *Akar Masalah*: Kebutuhan bahan dihitung lewat koordinasi manual (PPIC, Forecasting, Produksi), belum otomatis dari rencana produksi, stok, dan *lead time*.
    - *Faktor Kunci*: Proses (revisi rencana butuh koordinasi banyak tim), Teknologi (S/4HANA masih dalam pengembangan; hitung kebutuhan belum otomatis penuh), Manusia (perkiraan bergantung pengalaman perencana), Data (data pasokan buah & permintaan customer fluktuatif), Material (pemakaian bahan beda tiap varian; butuh *safety stock* impor), Lingkungan (cuaca/musim & fluktuasi pasar).
  - **Kolom Kanan — `M-04` (Inventory: Info Kebun Terlambat ke Pabrik)**:
    - *Akar Masalah*: Data kebun (termasuk drone) dan pabrik berada di sistem terpisah serta dilaporkan manual secara berkala.
    - *Faktor Kunci*: Proses (jadwal panen & penerimaan belum terpadu; info dikirim berkala), Teknologi (data drone belum masuk ke perencanaan; sistem kebun–pabrik terpisah), Manusia (pelaporan manual & koordinasi lintas divisi Plantation–Factory), Data (belum ada ringkasan harian terpusat; data kematangan belum terstandar), Material (ukuran buah beragam; buah segar cepat turun mutunya), Lingkungan (wilayah kebun luas ~34.000 ha; cuaca ubah kematangan).

---

### Slide 12 — Rangkuman Progres & Target Minggu 15
- **Kicker**: `STATUS PROGRES & LANGKAH LANJUT`
- **Judul**: Fondasi Analisis Selesai di Minggu 14; Fokus Minggu 15 pada BPMN dan Rancangan Sistem
- **Layout 2 Kolom (Selesai vs Berikutnya)**:
  - **Selesai (Minggu 13–14)**:
    - Wawancara & penandatanganan *Terms of Reference* (`TOR/KRD-G05`).
    - **Dokumen 01** (`SI-01/KRD-G05`): Profil, struktur organisasi, model bisnis, proses bisnis `PB-01` s.d. `PB-03`.
    - **Dokumen 02** (`SI-02/KRD-G05`): Tiga kerangka Porter & identifikasi 5 masalah + Fishbone (*Inventory* & *Purchase*).
  - **Target Minggu 15**:
    - **Poin 4**: Pemodelan BPMN menggunakan Camunda untuk `PB-01`, `PB-02`, dan `PB-03`.
    - **Poin 5**: Analisis Kebutuhan Sistem (Dokumen 04), Rancangan Sistem (Dokumen 05), serta Usulan Solusi *cost-benefit* (Dokumen 03) dan prototipe **Odoo** modul *Inventory* & *Purchase*.
