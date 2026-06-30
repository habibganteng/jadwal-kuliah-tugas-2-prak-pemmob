# Jadwal Kuliah — React Native (Expo)

Tugas Praktikum Pemrograman Mobile — Handling Lists & Data Rendering.

Aplikasi Sistem Jadwal Kuliah yang menampilkan data perkuliahan menggunakan tiga teknik rendering list: `.map()`, `FlatList`, dan `SectionList`, dengan data statis (hardcode) di dalam proyek.

## Teknologi

- Expo (React Native)
- Expo Router (file-based navigation, bottom tabs)
- TypeScript

## Struktur Halaman

### 1. Ringkasan Mata Kuliah (`app/(tabs)/ringkasan.tsx`)
Menampilkan seluruh mata kuliah semester ini menggunakan `.map()` pada array statis (`data/mataKuliah.ts`). Setiap item menampilkan nama mata kuliah, kode, jumlah SKS, dan dosen pengampu, dengan `key` unik per item.

### 2. Daftar Pertemuan (`app/(tabs)/pertemuan.tsx`)
Menampilkan 20 pertemuan dari seluruh mata kuliah menggunakan `FlatList` (`data/pertemuan.ts`), lengkap dengan:
- `keyExtractor` — key unik per pertemuan
- `ItemSeparatorComponent` — pemisah visual antar item
- `ListHeaderComponent` — judul & ringkasan total pertemuan
- `ListEmptyComponent` — tampilan saat data kosong (bisa dicoba lewat tombol "Lihat Kosong" di pojok kanan atas halaman ini)

### 3. Jadwal Mingguan (`app/(tabs)/jadwal.tsx`)
Menampilkan jadwal kuliah dikelompokkan per hari menggunakan `SectionList` (`data/jadwalMingguan.ts`). Header setiap section (nama hari) memiliki gaya visual berbeda (warna latar biru solid) dibanding item biasa (kartu putih).

## Struktur Data

Seluruh data aplikasi didefinisikan secara statis di folder `data/`:
- `mataKuliah.ts`
- `pertemuan.ts`
- `jadwalMingguan.ts`

## Menjalankan Proyek

```bash
npm install
npx expo start
```

Scan QR code dengan aplikasi Expo Go di HP, atau jalankan di emulator Android/iOS.
