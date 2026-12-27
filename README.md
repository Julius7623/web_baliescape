# Bali Escape — *Explore Bali. Capture Memories.*

Website resmi **Bali Escape**, menggabungkan layanan **Private Tours & Travel**, **Bali Experiences**, **Travel Photography**, **Cinematic Videography**, dan **Airport Transfers** untuk wisatawan lokal maupun mancanegara.

## Fitur Utama

- **Bilingual (EN / ID) & Dual Currency (USD / IDR)**: Transisi bahasa dan mata uang instan tanpa reload halaman.
- **Private Tours & Itinerary Modal**: Filter kategori rute (Culture & Highlands, Coast & Cliffs, Islands, Multi-Day), tampilan itinerary jam per jam, serta upgrade opsional fotografer / videografer langsung di dalam modal.
- **Curated Bali Experiences**: Pengalaman lokal autentik (Melukat Purification, Mount Batur Sunrise 4x4 Jeep, Sunset Catamaran, Ubud Lifestyle Walk) dengan integrasi 1-klik ke rencana perjalanan.
- **Photography & Videography Studio Showcase**: Bagian editorial gelap untuk paket Fotografi, Videografi 4K, dan Bundel Foto + Film, lengkap dengan **Visual Journal Gallery** berfilter dan **Fullscreen Lightbox** (navigasi keyboard `←`, `→`, `Esc`).
- **Interactive Airport Transfer Estimator**: Kalkulator tarif tetap dari/ke Bandara Ngurah Rai (DPS) atau sewa mobil private 10 jam lintas 8 area Bali dan 3 kelas kendaraan.
- **Private Trip Concierge & WhatsApp Integration**: Menyusun ringkasan pilihan paket, estimasi total, serta tautan langsung ke WhatsApp (atau salin ringkasan) dalam format bahasa yang dipilih.

## Struktur Proyek

```text
web_baliescape/
├── index.html
├── robots.txt
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   ├── data.js      # Konfigurasi kontak, harga, konten EN/ID
    │   └── app.js       # Logika interaktif, estimator, modal, lightbox
    └── images/          # Aset foto editorial lokal
```

## Konfigurasi Kontak & Harga

Buka [`assets/js/data.js`](assets/js/data.js) lalu ubah bagian `brand` di baris paling atas:

```js
brand: {
  name: "Bali Escape",
  whatsapp: "6281234567890", // Ganti dengan nomor WhatsApp resmi Bali Escape
  instagram: "https://www.instagram.com/baliescape.id",
  email: "hello@baliescape.id"
}
```

## Deployment

Karena proyek ini murni static HTML/CSS/JS tanpa langkah build wajib, website bisa langsung di-deploy ke **GitHub Pages**, **Cloudflare Pages**, **Vercel**, atau **Netlify** langsung dari root repository.
