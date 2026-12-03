# DATA_FAKTA.md — Referensi Fakta Terverifikasi

Gunakan file ini sebagai *single source of truth*. Dilarang mengubah angka, nama, atau kode di luar daftar ini.

## 1. Identitas Tugas Besar & Kelompok
- **Mata Kuliah**: Sistem Informasi (`IF3152` pada cover Dokumen 01–02; `IF3240` pada Form Interview) — Semester Ganjil TA 2026/2027
- **Institusi**: Program Studi Teknik Informatika, Fakultas Teknologi Industri, Institut Teknologi Sumatera (ITERA), Jl. Terusan Ryacudu, Gedung D215, 2026
- **Dosen Pengampu**: Andre Febrianto, S.Kom., M.Eng.; Miranti Verdiana, M.Si.; Alya Khairunnisa Rizkita, S.Kom., M.Kom.
- **Kelompok**: KRD-G05 (Kelompok 05 / 5 RD)
- **Anggota**:
  1. Adit Saputra (`124140078`)
  2. Maulana Muhammad Rizki (`124140008`)
  3. Ribka Deuina Manik (`124140014`)
  4. Amelinda Simanjuntak (`124140038`)
  5. Mohamad Rifky Putra (`124140074`)
  6. Bagas Hari Muthi (`124140128`)
- **Nomor Dokumen**: `TOR/KRD-G05` (10 hal), `SI-01/KRD-G05` (21 hal), `SI-02/KRD-G05` (20 hal)
- **Wawancara**: Google Meet, 26 November 2026, pukul 20:00–21:00 WIB. Narasumber: **Yoga Muhyidin Al** (Kabag QC / QC Processing Sub. Dept. Head, Index `10024318`). TOR ditandatangani 28 November 2026.

## 2. Profil PT Great Giant Pineapple (GGP)
- **Induk Usaha**: Great Giant Foods (GGF). Berdiri tahun 1973 (Umas Jaya Farm -> Umas Jaya Agrotama 12 Sep 1990 -> PT GGP).
- **Alamat**: Jl. Raya Arah Menggala Km 77, Terbanggi Besar, Kabupaten Lampung Tengah, Lampung 34163. Telp: `(0725) 7573001`.
- **Skala**: Produsen nanas kaleng #1 di dunia; kapasitas olah **2.000–2.500 ton nanas per hari**; lahan **~34.000 ha**; karyawan **> 25.000**; ekspor ke **> 60 negara**.
- **Produk**: Nanas kaleng (utama), konsentrat jus (JC/PJC), Sunpride RTD, *pineapple filling*, selai nanas, *pineapple in cup/can*, *Tropical Fruit Salad* (TFS).
- **Sertifikasi**: BRCGS Food Safety (Grade A+), IFS Food, ISO 9001, ISO 22000, ISO 14001, ISO 50001, ISO 45001, SA 8000, SEDEX.
- **Nilai Perusahaan (GREAT)**: *Governance, Reliability, Excellence, Agile, Teamwork*.

## 3. Proses Bisnis & Teknologi Eksisting
- **PB-01**: Perencanaan Produksi dan Pengendalian Persediaan (PPIC, Produksi, SAP, Gudang, Accounting).
- **PB-02**: Pengadaan Barang dan Bahan Baku (Produksi/User, PPIC, Forecasting/Pengadaan min. 2 supplier, Supplier, Gudang, QC Incoming).
- **PB-03**: Produksi sampai Penjualan atau Ekspor (Plantation, Produksi, QC, Labelling & Packaging, Gudang & Ekspor, Accounting).
- **Teknologi**: SAP (sedang migrasi ke SAP S/4HANA cloud), alert otomatis *safety stock*, Microsoft 365 (Excel, PowerPoint, Planner), Power BI (sebelumnya Tableau), tablet input QC (per ±1 jam, ratusan data/hari), drone di plantation, lini cannery/cook room, lini can making, KOGEN (PLTU batu bara), IPAL.

## 4. Konteks Benchmark (Dokumen 02)
- Data industri (FAOSTAT/CBI): Produksi nanas dunia ~29,6 juta ton (2023); Indonesia produsen terbesar (3,1 juta ton), diikuti Filipina (2,9 juta ton), Kosta Rika (2,9 juta ton). Eropa menyerap ~34% perdagangan nanas kaleng dunia (nilai) pada 2024.
- Pesaing pembanding: **Del Monte Philippines** (kebun ~30.000 ha, Farm Management System + drone, latihan penelusuran rata-rata 2,44 jam, tenaga surya 4 MW) & **Dole Philippines** (~84% ekspor nanas kaleng Filipina, platform AI Clarifruit untuk QC buah).

## 5. Daftar Kode Masalah & Kebutuhan (Modul Operations: Inventory & Purchase)
- `M-01` (Inventory) — Stok fisik di gudang tidak selalu sama dengan stok di sistem.
- `M-02` (Purchase) — Status dan jadwal kedatangan bahan impor (*tinplate*, *lead time* ±3 bulan) sulit dipantau.
- `M-03` (Purchase) — Jumlah pembelian sulit direncanakan tepat karena permintaan customer & pasokan buah berubah-ubah.
- `M-04` (Inventory) — Informasi perubahan dari kebun (kematangan, ukuran, jumlah panen) terlambat sampai ke pabrik dan gudang.
- `M-05` (Inventory) — Hasil QC bahan masuk dan data transaksi yang banyak belum *real-time* dan belum terhubung dengan status stok.
- **Prioritas (Importance-Urgency Matrix)**:
  - *Important & Urgent*: `M-01`, `M-02`, `M-05`
  - *Important & Not Urgent*: `M-03`, `M-04`
