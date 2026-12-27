# Bali Escape — *Explore Bali. Capture Memories.*

Website **Bali Escape** dengan desain monokrom Swiss editorial yang selaras dengan [Deo Visual](https://teswebdeo.jultzyyy.workers.dev/) — cepat, ringan, bersih, dengan mode gelap/terang, bilingual `EN / ID`, serta mata uang `USD / IDR`.

## Layanan

- **Private Tours** — 6 rute private Bali dengan opsi pilihan langsung di dalam kartu (*Tour only*, *+ Photography*, *+ Photo & Video*).
- **Bali Experiences** — *Sacred Melukat Ritual*, *Mount Batur 4x4 Sunrise*, *Private Sunset Catamaran*, dan *Ubud Village & Portrait Walk*.
- **Photography** — Sub-tab *Couples & Honeymoon*, *Family & Group*, dan *Solo & Proposal* dengan durasi 2–8 jam.
- **Videography** — *Cinematic Travel Reel*, *Signature Holiday Film + Drone*, *Full-Day Expedition*, hingga *Multi-Day Visual Retreat*.
- **Airport Transfers** — Daftar tarif tetap all-in dari/ke Bandara Ngurah Rai (DPS) & sewa mobil 10 jam (*Comfort MPV*, *Executive MPV*, *Group / VIP Van*).

## Fitur UI/UX

- **Mode Gelap & Terang 1-Frame** (`theme.js` + tombol tema di header) tanpa flicker.
- **Hero Slideshow Interaktif** dengan progress bar tipis, jeda pintar, swipe sentuh, dan lightbox View Transitions.
- **Bilingual (`EN` / `ID`) & Dual Currency (`USD` / `IDR`)** instan termasuk pratinjau pesan WhatsApp.
- **Form Booking Terintegrasi** dengan chip paket terpilih, validasi inline, salin nomor WA sekali klik, date picker kustom, dan pratinjau pesan WhatsApp live.

## Konfigurasi Kontak

Edit bagian `settings` di [`assets/js/data.js`](assets/js/data.js):

```js
settings: {
  brand: "Bali Escape",
  location: "Bali",
  locationFull: "Bali, Indonesia",
  whatsapp: "6281234567890",
  instagram: "https://www.instagram.com/baliescape.id",
  email: "hello@baliescape.id"
}
```
