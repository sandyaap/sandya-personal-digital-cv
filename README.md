# Personal Digital CV — Sandya Ayu Paramita

Website **Personal Digital CV** statis yang dibangun menggunakan **HTML5**, **CSS3**, dan **JavaScript modern (Vanilla)** tanpa backend atau API berbayar. Mengusung konsep visual **Playful Editorial Minimalism** dengan palet pastel powder blue & soft sakura pink yang bersih, responsif, dan ramah aksesibilitas.

## Fitur Utama

- **Floating Pill Navbar + ScrollSpy**: Navigasi kapsul melayang dengan efek glassmorphism (`backdrop-filter: blur(12px)`), indikator section aktif saat scroll, dan menu responsif untuk perangkat mobile.
- **Hero Editorial & Arch Frame**: Tipografi *Fraunces* dan *Plus Jakarta Sans*, gradasi radial/mesh lembut, ornamen kilau SVG, serta bingkai foto profil bergaya arch.
- **Interactive Skills & Projects Filter**: Tab filter kategori interaktif pada bagian **Skills** dan **Projects** tanpa reload halaman.
- **Bento Grid Showcase & Modal Preview**: Kartu proyek bergaya Bento Grid dengan ilustrasi visual serta modal preview detail untuk setiap proyek dan sertifikat.
- **One-Click Copy + Toast Notification**: Salin alamat email maupun Credential ID sekali klik dengan umpan balik notifikasi toast.
- **Validasi Form Kontak Front-End**: Validasi input JavaScript dan komposisi pesan langsung melalui aplikasi email (`mailto:`).

## Struktur Folder

```text
personal-digital-cv-sandya/
├── index.html                        # Struktur semantik HTML5 seluruh halaman
├── style.css                         # Desain Playful Editorial Minimalism & responsivitas
├── script.js                         # Interaktivitas (filter, modal, copy, validasi form, ScrollSpy)
├── README.md                         # Dokumentasi proyek & panduan deployment
└── assets/
    ├── favicon.svg                   # Ikon tab browser
    ├── profile.jpg                   # Foto profil utama
    ├── profile-placeholder.svg       # Fallback placeholder foto profil
    ├── project-preview-placeholder.svg # Fallback placeholder preview proyek
    └── projects/                     # Dokumentasi foto untuk 8 proyek
```

## Teknologi yang Digunakan

- **HTML5**: Elemen semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), meta tag SEO, Open Graph, serta atribut aksesibilitas ARIA.
- **CSS3**: CSS Custom Properties, Flexbox, CSS Grid (Bento Layout), Glassmorphism, animasi halus, serta media queries untuk layar mobile (`375px`), tablet (`768px`), dan desktop (`1280px+`).
- **JavaScript (ES6+ Vanilla)**: `IntersectionObserver` (ScrollSpy & Scroll Reveal), Clipboard API dengan fallback, manajemen fokus modal, filter kategori, dan validasi form kontak.
- **Google Fonts**: `Fraunces` (display headings) & `Plus Jakarta Sans` (body, badge, dan navigasi).

## Panduan Kustomisasi

1. **Mengganti Foto Profil**:
   - Ganti file `assets/profile.jpg` dengan foto profil terbaru Anda (rasio potret/3:4 disarankan).
2. **Memperbarui Foto atau Detail Proyek**:
   - Simpan atau ganti file gambar di folder `assets/projects/`, lalu perbarui path pada `index.html` dan objek `PROJECTS_DATA` di `script.js`.

## Cara Deploy ke GitHub & Vercel

1. **Unggah ke GitHub (`https://github.com/sandyaap`)**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Personal Digital CV Sandya Ayu Paramita"
   git branch -M main
   git remote add origin https://github.com/sandyaap/<nama-repository>.git
   git push -u origin main
   ```
2. **Deploy ke Vercel**:
   - Masuk ke [vercel.com](https://vercel.com) menggunakan akun GitHub Anda.
   - Klik **Add New Project** → pilih repository yang baru diunggah.
   - Pastikan **Framework Preset** diset ke `Other` (Static Site) dan **Output Directory** dibiarkan default (`./`).
   - Klik **Deploy**. Website siap diakses secara publik.
