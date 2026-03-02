# Region Filter App – React Router Data Mode

Aplikasi **filter wilayah Indonesia** menggunakan **React + TypeScript + React Router Data API + Tailwind CSS** dengan fitur **dependent dropdown** (Provinsi → Kota/Kabupaten → Kecamatan) dan persistence state melalui URL.

Project ini dibuat sebagai implementasi studi kasus **frontend assessment** dengan pendekatan clean architecture tanpa library tambahan.

---

## Preview Features

- Dependent Combobox:
  - Provinsi → Kota/Kabupaten → Kecamatan
- State filter tetap tersimpan saat refresh
- Breadcrumb dinamis berdasarkan filter
- Reset filter
- Data menggunakan loader (React Router Data Mode)
- Tanpa state management library
- Tanpa UI framework tambahan
- Layout menggunakan Tailwind CSS

---

## Tech Stack

- React
- TypeScript
- Vite
- React Router (Data Mode)
- Tailwind CSS

---

## Project Structure

src/
├─ pages/
│ └─ RegionPage.tsx
├─ types/
│ └─ region.ts
├─ router.tsx
├─ main.tsx
└─ index.css

public/
└─ data/
├─ provinces.json
├─ regencies.json
└─ districts.json

Author

Frontend Implementation by:
Fikri Firmansyah
