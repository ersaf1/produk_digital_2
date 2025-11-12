# 🏎️ SportCars - Platform Jual Beli Mobil Sport Premium

Platform website modern untuk jual beli mobil sport digital yang dibangun dengan Next.js 14, React, TypeScript, dan Tailwind CSS. Website ini menampilkan desain futuristik dengan animasi smooth menggunakan Framer Motion.

## 🎨 Fitur Utama

- ✨ **Landing Page** dengan hero section yang menarik dan animasi smooth
- 🚗 **Halaman Koleksi Mobil** dengan filter berdasarkan kategori
- 📱 **Halaman Detail Mobil** dengan carousel foto dan spesifikasi lengkap
- 📝 **Halaman Jual Mobil** dengan form upload data mobil
- 📞 **Halaman Kontak** dengan form kontak dan FAQ
- 🎭 **Animasi Interaktif** di semua halaman menggunakan Framer Motion
- 📱 **Fully Responsive** - Mobile-first design
- 🌗 **Dark Mode** dengan tema custom (glossy black, metallic gray, red & blue accents)

## 🛠️ Teknologi yang Digunakan

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Icons:** Lucide React

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js 18.17 atau lebih tinggi
- npm atau yarn

### Instalasi

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Buka browser dan akses:
```
http://localhost:3000
```

## 📁 Struktur Folder

```
produk_digital_2/
├── app/                    # Next.js App Router pages
│   ├── cars/              # Halaman koleksi mobil
│   │   └── [id]/         # Halaman detail mobil (dynamic route)
│   ├── sell/              # Halaman jual mobil
│   ├── contact/           # Halaman kontak
│   ├── layout.tsx         # Root layout dengan Navbar & Footer
│   ├── page.tsx           # Landing page
│   └── globals.css        # Global styles & custom theme
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── navbar.tsx        # Navigation bar
│   ├── footer.tsx        # Footer
│   ├── car-card.tsx      # Car card component
│   └── page-transition.tsx
├── lib/                   # Utility functions & stores
│   ├── store.ts          # Zustand store untuk data mobil
│   └── utils.ts          # Utility functions
├── types/                 # TypeScript type definitions
│   └── car.ts            # Car interface & types
└── public/               # Static assets
```

## 🎨 Tema Warna

Website ini menggunakan tema custom dengan warna:

### Light Mode
- Background: Off-white
- Primary: Red accent
- Secondary: Metallic gray-blue
- Accent: Electric blue

### Dark Mode (Default)
- Background: Glossy black
- Primary: Bright red accent
- Secondary: Metallic gray
- Accent: Electric blue

## 📄 Halaman yang Tersedia

### 1. Home (`/`)
- Hero section dengan animasi gradient background
- Statistics section
- Features section (3 fitur utama)
- Featured cars grid (3 mobil pilihan)
- Call-to-action section

### 2. Koleksi Mobil (`/cars`)
- Filter berdasarkan kategori (All, Hypercar, Supercar, Sports, Luxury)
- Grid cards menampilkan semua mobil
- Animasi hover pada setiap card

### 3. Detail Mobil (`/cars/[id]`)
- Carousel foto mobil (dengan thumbnail)
- Informasi lengkap mobil
- Spesifikasi detail (8 specs)
- Fitur unggulan
- Tombol "Beli Sekarang" dan "Hubungi Penjual"

### 4. Jual Mobil (`/sell`)
- Form lengkap untuk upload data mobil
- Validasi input
- Success animation setelah submit
- Auto-reset form

### 5. Kontak (`/contact`)
- Form kontak dengan validasi
- Contact info cards (Alamat, Telepon, Email, Jam Operasional)
- About us section
- FAQ section (4 pertanyaan umum)
- Map placeholder

## 🎯 Fitur Interaktif

### Animasi
- Scroll animations menggunakan `whileInView`
- Hover effects pada cards dan buttons
- Page transitions
- Smooth scroll behavior
- Loading animations

### State Management
- Global state dengan Zustand
- Data mobil tersimpan di store
- Add car functionality (di halaman Jual Mobil)
- Featured cars filtering

## 📱 Responsive Design

Website fully responsive untuk semua ukuran layar:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Build untuk Production

```bash
# Build aplikasi
npm run build

# Start production server
npm start
```

## 🎨 Customization

### Menambah Mobil Baru
Edit file `lib/store.ts` dan tambahkan data mobil di array `initialCars`.

### Mengubah Tema
Edit file `app/globals.css` pada bagian `:root` dan `.dark` untuk custom colors.

### Menambah Halaman Baru
Buat folder baru di `app/` dan tambahkan `page.tsx`.

## 📝 Best Practices yang Diterapkan

- ✅ TypeScript untuk type safety
- ✅ Component-based architecture
- ✅ Reusable components
- ✅ Proper folder structure
- ✅ Semantic HTML
- ✅ Accessibility considerations
- ✅ Performance optimization (Image optimization dengan Next.js Image)
- ✅ SEO-friendly (metadata di layout.tsx)

---

**Dibuat dengan ❤️ menggunakan Next.js 14, TypeScript, dan Tailwind CSS**
