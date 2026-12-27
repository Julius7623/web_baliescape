/* ==========================================================================
   Bali Escape — Brand Settings, Gallery & Interactive Pricing Catalog
   Update `settings` below with live WhatsApp, Instagram, and Email details.
   ========================================================================== */

window.BALI_ESCAPE_DATA = {
  settings: {
    brand: "Bali Escape",
    location: "Bali",
    locationFull: "Bali, Indonesia",
    // Country code + digits without + or spaces
    whatsapp: "6281234567890",
    instagram: "https://www.instagram.com/baliescape.id",
    email: "hello@baliescape.id",
    hours: { en: "Daily, 07:00 – 22:00 WITA", id: "Setiap hari, 07.00 – 22.00 WITA" }
  },

  i18n: {
    en: {
      skip: "Skip to content",
      nav: { gallery: "Gallery", packages: "Packages", booking: "Booking" },
      hero: {
        tags: ["Private Tours", "Experiences", "Photo & Video", "Transfers"],
        tagline: "Explore Bali. Capture Memories.",
        intro: "Private Bali tours, local experiences, airport transfers, and in-house travel photography & cinematic videography—in one seamless team.",
        wa: "Chat WhatsApp",
        prices: "View packages",
        waGreeting: "Hello Bali Escape, I'd like to inquire about Bali tours and photo/video packages."
      },
      gallery: {
        title: "Gallery",
        all: "All",
        more: "More on Instagram",
        showMore: "Show more",
        showLess: "Show less",
        empty: "No items in this category yet."
      },
      packages: {
        title: "Packages & Rates",
        choose: "Select",
        chooseShort: "Select"
      },
      booking: {
        title: "Booking",
        lead: "Prepare your trip details to continue directly on WhatsApp.",
        selected: "Selected package",
        name: "Name",
        namePh: "Your name",
        service: "Service",
        date: "Date",
        dateOpt: "Optional",
        guests: "Travelers",
        area: "Hotel / Area in Bali",
        areaPh: "Ubud, Seminyak, Uluwatu, or DPS",
        notes: "Notes (optional)",
        notesPh: "Pickup time, favorite stops, photo/video style, or flight number",
        preview: "WhatsApp message preview",
        submit: "Continue to WhatsApp",
        opening: "Opening WhatsApp…",
        other: "Custom Trip / Other",
        hours: "Hours",
        location: "Location"
      },
      footer: { top: "Back to top ↑" },
      theme: { toLight: "Switch to light mode", toDark: "Switch to dark mode" },
      toast: {
        copiedWa: "WhatsApp number copied",
        copyErr: "Unable to copy number",
        pkgPicked: "Package selected — complete your details below",
        pkgCleared: "Selected package cleared",
        waReady: "Message ready in WhatsApp"
      },
      err: {
        nameEmpty: "Please enter your name so we can greet you.",
        nameShort: "Name must be at least 2 characters."
      },
      guestsList: [
        "1 Traveler (Solo)",
        "2 Travelers (Couple)",
        "3–4 Travelers (Family / Friends)",
        "5–7 Travelers (Small Group)",
        "8+ Travelers (Private Group)"
      ]
    },

    id: {
      skip: "Lewati ke konten",
      nav: { gallery: "Galeri", packages: "Harga", booking: "Booking" },
      hero: {
        tags: ["Private Tours", "Experiences", "Foto & Video", "Transfers"],
        tagline: "Explore Bali. Capture Memories.",
        intro: "Private tour Bali, pengalaman lokal, antar-jemput bandara, serta jasa foto & video sinematik—dalam satu tim yang menyatu.",
        wa: "Chat WhatsApp",
        prices: "Lihat harga",
        waGreeting: "Halo Bali Escape, saya ingin tanya paket private tour dan foto/video di Bali."
      },
      gallery: {
        title: "Galeri",
        all: "Semua",
        more: "Lainnya di Instagram",
        showMore: "Lihat lebih banyak",
        showLess: "Tampilkan lebih sedikit",
        empty: "Belum ada karya di kategori ini."
      },
      packages: {
        title: "Harga",
        choose: "Pilih",
        chooseShort: "Pilih paket"
      },
      booking: {
        title: "Booking",
        lead: "Siapkan detail perjalanan untuk lanjut ke WhatsApp.",
        selected: "Paket dipilih",
        name: "Nama",
        namePh: "Nama kamu",
        service: "Layanan",
        date: "Tanggal",
        dateOpt: "Opsional",
        guests: "Jumlah peserta",
        area: "Hotel / Area di Bali",
        areaPh: "Ubud, Seminyak, Uluwatu, atau Bandara DPS",
        notes: "Catatan (opsional)",
        notesPh: "Jam jemput, destinasi incaran, gaya foto/video, atau nomor flight",
        preview: "Pratinjau pesan WhatsApp",
        submit: "Lanjut ke WhatsApp",
        opening: "Membuka WhatsApp…",
        other: "Custom Trip / Lainnya",
        hours: "Jam layanan",
        location: "Lokasi"
      },
      footer: { top: "Ke atas ↑" },
      theme: { toLight: "Ganti ke mode terang", toDark: "Ganti ke mode gelap" },
      toast: {
        copiedWa: "Nomor WhatsApp disalin",
        copyErr: "Gagal menyalin nomor",
        pkgPicked: "Paket dipilih — lengkapi detail di form booking",
        pkgCleared: "Pilihan paket dihapus",
        waReady: "Pesan siap dikirim di WhatsApp"
      },
      err: {
        nameEmpty: "Masukkan nama kamu dulu supaya kami bisa menyapamu.",
        nameShort: "Nama minimal 2 karakter."
      },
      guestsList: [
        "1 Orang (Solo)",
        "2 Orang (Pasangan)",
        "3–4 Orang (Keluarga / Teman)",
        "5–7 Orang (Grup Kecil)",
        "8+ Orang (Rombongan Private)"
      ]
    }
  },

  // Gallery & Hero Slideshow works
  works: [
    {
      id: "hero-tegallalang",
      hero: true,
      catId: "photo",
      cat: { en: "Photography", id: "Fotografi" },
      title: { en: "Tegallalang Morning Light", id: "Cahaya Pagi Tegallalang" },
      sub: { en: "Ubud · Honeymoon Editorial", id: "Ubud · Editorial Honeymoon" },
      image: "assets/images/hero-bali.jpg"
    },
    {
      id: "uluwatu-cliffs",
      hero: true,
      catId: "tours",
      cat: { en: "Private Tours", id: "Private Tours" },
      title: { en: "Uluwatu Limestone Cliffs", id: "Tebing Kapur Uluwatu" },
      sub: { en: "South Bali · Sunset Route", id: "Bali Selatan · Rute Senja" },
      image: "assets/images/tour-uluwatu.jpg"
    },
    {
      id: "nusa-penida",
      hero: true,
      catId: "tours",
      cat: { en: "Private Tours", id: "Private Tours" },
      title: { en: "Nusa Penida West Coast", id: "Pesisir Barat Nusa Penida" },
      sub: { en: "Island Day Trip · Fast Boat", id: "Wisata Pulau · Fast Boat" },
      image: "assets/images/tour-penida.jpg"
    },
    {
      id: "batur-jeep",
      hero: true,
      catId: "experiences",
      cat: { en: "Experiences", id: "Pengalaman" },
      title: { en: "Mount Batur 4x4 Sunrise", id: "Sunrise Gunung Batur 4x4" },
      sub: { en: "Kintamani · Black Lava Trail", id: "Kintamani · Jalur Lava Hitam" },
      image: "assets/images/exp-batur.jpg"
    },
    {
      id: "family-ubud",
      hero: true,
      catId: "photo",
      cat: { en: "Photography", id: "Fotografi" },
      title: { en: "Ubud Palm Courtyard Walk", id: "Jalan Santai Keluarga Ubud" },
      sub: { en: "Ubud · Family Lifestyle", id: "Ubud · Foto Keluarga" },
      image: "assets/images/photo-family.jpg"
    },
    {
      id: "cinema-coast",
      hero: true,
      catId: "video",
      cat: { en: "Videography", id: "Videografi" },
      title: { en: "Southern Coast 4K Aerial", id: "Sinema Udara 4K Pesisir Selatan" },
      sub: { en: "4K Holiday Film & Drone", id: "Film Liburan 4K & Drone" },
      image: "assets/images/cinema-frame.jpg"
    },
    {
      id: "ubud-waterfall",
      hero: false,
      catId: "tours",
      cat: { en: "Private Tours", id: "Private Tours" },
      title: { en: "Hidden Canyon Waterfall", id: "Air Terjun Ngarai Ubud" },
      sub: { en: "Ubud Highlands · Full Day", id: "Ubud · Seharian" },
      image: "assets/images/tour-ubud.jpg"
    },
    {
      id: "melukat-spring",
      hero: false,
      catId: "experiences",
      cat: { en: "Experiences", id: "Pengalaman" },
      title: { en: "Sacred Melukat Spring", id: "Ritual Mata Air Melukat" },
      sub: { en: "Tampaksiring · Cultural", id: "Tampaksiring · Budaya Bali" },
      image: "assets/images/exp-melukat.jpg"
    },
    {
      id: "sunset-catamaran",
      hero: false,
      catId: "experiences",
      cat: { en: "Experiences", id: "Pengalaman" },
      title: { en: "Private Sunset Catamaran", id: "Berlayar Sunset Catamaran" },
      sub: { en: "Nusa Coast · Ocean Escape", id: "Pesisir Nusa · Wisata Laut" },
      image: "assets/images/exp-sailing.jpg"
    },
    {
      id: "north-ulun-danu",
      hero: false,
      catId: "tours",
      cat: { en: "Private Tours", id: "Private Tours" },
      title: { en: "Ulun Danu Beratan Dawn", id: "Fajar Pura Ulun Danu Beratan" },
      sub: { en: "Bedugul · North Bali", id: "Bedugul · Bali Utara" },
      image: "assets/images/tour-north.jpg"
    },
    {
      id: "east-tirta-gangga",
      hero: false,
      catId: "tours",
      cat: { en: "Private Tours", id: "Private Tours" },
      title: { en: "Tirta Gangga Water Palace", id: "Istana Air Tirta Gangga" },
      sub: { en: "Karangasem · East Bali", id: "Karangasem · Bali Timur" },
      image: "assets/images/tour-east.jpg"
    },
    {
      id: "villa-sanctuary",
      hero: false,
      catId: "video",
      cat: { en: "Videography", id: "Videografi" },
      title: { en: "Ubud Valley Retreat Film", id: "Dokumentasi Vila Lembah Ubud" },
      sub: { en: "Multi-Day Visual Retreat", id: "Dokumentasi Multi-Hari" },
      image: "assets/images/tour-multiday.jpg"
    }
  ],

  galleryCats: [
    { id: "all", label: { en: "All", id: "Semua" } },
    { id: "tours", label: { en: "Private Tours", id: "Private Tours" } },
    { id: "experiences", label: { en: "Experiences", id: "Pengalaman" } },
    { id: "photo", label: { en: "Photography", id: "Fotografi" } },
    { id: "video", label: { en: "Videography", id: "Videografi" } }
  ],

  // 5 Core Service Tabs inside #harga (Deo Visual interactive radio card & rate list pattern)
  packages: [
    {
      id: "tours",
      title: { en: "Private Tours", id: "Private Tours" },
      subtitle: {
        en: "100% private AC vehicle, local driver-host, fuel & parking. Pair any route with our photographer or 4K filmmaker.",
        id: "100% mobil private ber-AC, driver-host lokal, BBM & parkir. Setiap rute bisa ditambah fotografer atau videografer 4K."
      },
      mode: "cards",
      note: {
        en: "Day-tour rates cover up to 4 guests per car (Nusa Penida & 3-Day cover 2 guests). Custom routes and Halal/family pacing available.",
        id: "Tarif tour harian berlaku hingga 4 orang per mobil (Nusa Penida & 3 Hari untuk 2 orang). Rute bebas disesuaikan."
      },
      cards: [
        {
          meta: { en: "Ubud · 9–10 hrs", id: "Ubud · 9–10 jam" },
          title: { en: "Ubud & Hidden Waterfalls", id: "Ubud & Air Terjun Hutan" },
          desc: { en: "Tegallalang sunrise, canyon waterfall, valley lunch & spring temple.", id: "Pagi Tegallalang, air terjun tersembunyi, makan siang lembah & pura." },
          options: [
            { icon: "ic-car", label: { en: "Tour only", id: "Tour saja" }, usd: 75, idr: 1150000 },
            { icon: "ic-cam", label: { en: "+ Photography", id: "+ Fotografi" }, usd: 215, idr: 3300000 },
            { icon: "ic-layers", label: { en: "+ Photo & Video", id: "+ Foto & Video" }, usd: 335, idr: 5100000, default: true }
          ]
        },
        {
          meta: { en: "South Bali · 8 hrs", id: "Bali Selatan · 8 jam" },
          title: { en: "Uluwatu Cliffs & Sunset", id: "Tebing Uluwatu & Senja" },
          desc: { en: "Melasti or Padang-Padang cove, cliffside coffee, Uluwatu & Kecak.", id: "Pantai Melasti/Padang-Padang, kopi tebing, Pura Uluwatu & Tari Kecak." },
          options: [
            { icon: "ic-car", label: { en: "Tour only", id: "Tour saja" }, usd: 70, idr: 1050000 },
            { icon: "ic-cam", label: { en: "+ Photography", id: "+ Fotografi" }, usd: 210, idr: 3200000 },
            { icon: "ic-layers", label: { en: "+ Photo & Video", id: "+ Foto & Video" }, usd: 330, idr: 5000000, default: true }
          ]
        },
        {
          meta: { en: "Island · 11 hrs · 2 guests", id: "Pulau · 11 jam · 2 orang" },
          title: { en: "Nusa Penida Escape", id: "Eksplorasi Nusa Penida" },
          desc: { en: "Harbor transfer, return fast boat, Kelingking, Broken Beach & Crystal Bay.", id: "Transfer pelabuhan, fast boat PP, Kelingking, Broken Beach & Crystal Bay." },
          options: [
            { icon: "ic-car", label: { en: "Tour only", id: "Tour saja" }, usd: 165, idr: 2550000 },
            { icon: "ic-cam", label: { en: "+ Photography", id: "+ Fotografi" }, usd: 350, idr: 5400000 },
            { icon: "ic-layers", label: { en: "+ Photo & Video", id: "+ Foto & Video" }, usd: 485, idr: 7500000, default: true }
          ]
        },
        {
          meta: { en: "North Bali · 10 hrs", id: "Bali Utara · 10 jam" },
          title: { en: "North Lakes & Waterfalls", id: "Danau Beratan & Munduk" },
          desc: { en: "Ulun Danu Beratan mist, Banyumala twin falls & Twin Lakes ridge.", id: "Pura Ulun Danu Beratan, Air Terjun Banyumala & Danau Kembar." },
          options: [
            { icon: "ic-car", label: { en: "Tour only", id: "Tour saja" }, usd: 85, idr: 1300000 },
            { icon: "ic-cam", label: { en: "+ Photography", id: "+ Fotografi" }, usd: 240, idr: 3650000 },
            { icon: "ic-layers", label: { en: "+ Photo & Video", id: "+ Foto & Video" }, usd: 365, idr: 5600000, default: true }
          ]
        },
        {
          meta: { en: "East Bali · 10–11 hrs", id: "Bali Timur · 10–11 jam" },
          title: { en: "East Bali Water Palace", id: "Istana Air Bali Timur" },
          desc: { en: "Tirta Gangga royal pools, Sidemen hills & quiet Virgin Beach.", id: "Istana Air Tirta Gangga, lembah Sidemen & Virgin Beach." },
          options: [
            { icon: "ic-car", label: { en: "Tour only", id: "Tour saja" }, usd: 85, idr: 1300000 },
            { icon: "ic-cam", label: { en: "+ Photography", id: "+ Fotografi" }, usd: 240, idr: 3650000 },
            { icon: "ic-layers", label: { en: "+ Photo & Video", id: "+ Foto & Video" }, usd: 365, idr: 5600000, default: true }
          ]
        },
        {
          meta: { en: "3 Days · Ubud, Penida & Uluwatu", id: "3 Hari · Ubud, Penida & Uluwatu" },
          title: { en: "3-Day Signature Escape", id: "Paket 3 Hari Signature" },
          desc: { en: "Complete 3-day private car, fast boat, 1x DPS transfer & visual team.", id: "3 hari mobil private, fast boat, 1x transfer DPS & tim dokumentasi." },
          options: [
            { icon: "ic-cam", label: { en: "3 Days + Photo", id: "3 Hari + Foto" }, usd: 490, idr: 7600000 },
            { icon: "ic-layers", label: { en: "3 Days + Photo & 4K Film", id: "3 Hari + Foto & Film 4K" }, usd: 710, idr: 11000000, default: true }
          ]
        }
      ]
    },

    {
      id: "experiences",
      title: { en: "Bali Experiences", id: "Bali Experiences" },
      subtitle: {
        en: "Authentic local Bali moments—book standalone or combine with your day tour.",
        id: "Pengalaman lokal autentik di Bali—bisa dipesan terpisah atau digabung ke itinerary harian."
      },
      mode: "cards",
      note: {
        en: "Includes local host, entrance/equipment for each activity, and flexible morning or golden-hour timing.",
        id: "Sudah termasuk host lokal, perlengkapan aktivitas, dan penyesuaian waktu terbaik."
      },
      cards: [
        {
          meta: { en: "Tampaksiring · 3–4 hrs", id: "Tampaksiring · 3–4 jam" },
          title: { en: "Sacred Melukat Ritual", id: "Ritual Penyucian Melukat" },
          desc: { en: "Guided water blessing at a tranquil spring temple with sarong & offerings.", id: "Ritual penyucian mata air suci bersama host lokal, lengkap kamen & canang." },
          options: [
            { icon: "ic-compass", label: { en: "Experience only", id: "Aktivitas saja" }, usd: 65, idr: 980000 },
            { icon: "ic-cam", label: { en: "+ Photography", id: "+ Fotografi" }, usd: 185, idr: 2850000, default: true }
          ]
        },
        {
          meta: { en: "Kintamani · 5–6 hrs", id: "Kintamani · 5–6 jam" },
          title: { en: "Mount Batur 4x4 Sunrise", id: "Sunrise Gunung Batur 4x4" },
          desc: { en: "Open-top vintage 4x4 Jeep above valley clouds, black lava & coffee.", id: "Jeep 4x4 klasik di atas lautan awan, jalur lava hitam & kopi Kintamani." },
          options: [
            { icon: "ic-compass", label: { en: "Jeep Sunrise", id: "Jeep Sunrise" }, usd: 110, idr: 1650000 },
            { icon: "ic-cam", label: { en: "+ Photography", id: "+ Fotografi" }, usd: 235, idr: 3600000 },
            { icon: "ic-layers", label: { en: "+ Photo & Drone", id: "+ Foto & Drone" }, usd: 345, idr: 5300000, default: true }
          ]
        },
        {
          meta: { en: "South Coast · 4 hrs", id: "Pesisir Selatan · 4 jam" },
          title: { en: "Private Sunset Catamaran", id: "Berlayar Sunset Catamaran" },
          desc: { en: "Private late-afternoon sail along limestone cliffs and clear turquoise bays.", id: "Berlayar private saat senja menyusuri tebing kapur dan teluk jernih." },
          options: [
            { icon: "ic-compass", label: { en: "Private Sail", id: "Berlayar Private" }, usd: 320, idr: 4950000 },
            { icon: "ic-layers", label: { en: "+ Photo & 4K Drone", id: "+ Foto & Drone 4K" }, usd: 520, idr: 8000000, default: true }
          ]
        },
        {
          meta: { en: "Ubud · 3 hrs", id: "Ubud · 3 jam" },
          title: { en: "Ubud Village & Portrait Walk", id: "Jalan Desa Ubud & Foto" },
          desc: { en: "Unhurried morning stroll through palm lanes & courtyards with photographer.", id: "Jalan pagi santai melewati lorong palem & pekarangan Ubud bersama fotografer." },
          options: [
            { icon: "ic-cam", label: { en: "Walk + 60 Photos", id: "Jalan + 60 Foto" }, usd: 145, idr: 2200000, default: true },
            { icon: "ic-layers", label: { en: "Walk + Photo & Reel", id: "Jalan + Foto & Reel" }, usd: 265, idr: 4100000 }
          ]
        }
      ]
    },

    {
      id: "photo",
      title: { en: "Photography", id: "Fotografi" },
      subtitle: {
        en: "Choose your session type. Every booking includes 48-hour sneak peeks and an edited private cloud gallery.",
        id: "Pilih jenis sesi foto. Setiap paket termasuk preview 48 jam dan galeri cloud privat hasil edit."
      },
      mode: "subtabs",
      note: {
        en: "Need transport included? Add a private car + driver for any photoshoot from $55 / Rp 850 rb.",
        id: "Butuh transportasi sekalian? Tambah mobil private + driver mulai Rp 850 rb / $55."
      },
      variants: [
        {
          name: { en: "Couples & Honeymoon", id: "Pasangan & Honeymoon" },
          cards: [
            {
              meta: { en: "1 location · 50 edited photos", id: "1 lokasi · 50 foto teredit" },
              title: { en: "2 Hours", id: "2 Jam" },
              options: [
                { icon: "ic-cam", label: { en: "Photo only", id: "Foto saja" }, usd: 160, idr: 2450000 },
                { icon: "ic-vid", label: { en: "Video reel only", id: "Video reel saja" }, usd: 210, idr: 3200000 },
                { icon: "ic-layers", label: { en: "Photo + Reel", id: "Foto + Reel" }, usd: 310, idr: 4750000, default: true }
              ]
            },
            {
              meta: { en: "Up to 2 locations · 110+ photos", id: "Hingga 2 lokasi · 110+ foto" },
              title: { en: "4 Hours", id: "4 Jam" },
              options: [
                { icon: "ic-cam", label: { en: "Photo only", id: "Foto saja" }, usd: 270, idr: 4150000 },
                { icon: "ic-vid", label: { en: "Video film only", id: "Video saja" }, usd: 320, idr: 4950000 },
                { icon: "ic-layers", label: { en: "Photo + 4K Film", id: "Foto + Film 4K" }, usd: 430, idr: 6600000, default: true }
              ]
            },
            {
              meta: { en: "Full itinerary · 220+ photos", id: "Seharian · 220+ foto" },
              title: { en: "8 Hours", id: "8 Jam" },
              options: [
                { icon: "ic-cam", label: { en: "Photo only", id: "Foto saja" }, usd: 440, idr: 6800000 },
                { icon: "ic-vid", label: { en: "Full 4K Film", id: "Film 4K saja" }, usd: 540, idr: 8300000 },
                { icon: "ic-layers", label: { en: "Photo + 4K Film + Car", id: "Foto + Film 4K + Mobil" }, usd: 690, idr: 10600000, default: true }
              ]
            }
          ]
        },
        {
          name: { en: "Family & Group", id: "Keluarga & Grup" },
          cards: [
            {
              meta: { en: "Villa, beach or Ubud · 60 photos", id: "Vila, pantai atau Ubud · 60 foto" },
              title: { en: "2 Hours", id: "2 Jam" },
              options: [
                { icon: "ic-cam", label: { en: "Photo only", id: "Foto saja" }, usd: 175, idr: 2650000 },
                { icon: "ic-layers", label: { en: "Photo + Reel", id: "Foto + Reel" }, usd: 325, idr: 4950000, default: true }
              ]
            },
            {
              meta: { en: "Up to 2 spots · 120+ photos", id: "Hingga 2 lokasi · 120+ foto" },
              title: { en: "4 Hours", id: "4 Jam" },
              options: [
                { icon: "ic-cam", label: { en: "Photo only", id: "Foto saja" }, usd: 290, idr: 4450000 },
                { icon: "ic-layers", label: { en: "Photo + 4K Film", id: "Foto + Film 4K" }, usd: 460, idr: 7100000, default: true }
              ]
            },
            {
              meta: { en: "Full family day · 240+ photos", id: "Seharian penuh · 240+ foto" },
              title: { en: "8 Hours", id: "8 Jam" },
              options: [
                { icon: "ic-cam", label: { en: "Photo only", id: "Foto saja" }, usd: 460, idr: 7100000 },
                { icon: "ic-layers", label: { en: "Photo + 4K Film + Car", id: "Foto + Film 4K + Mobil" }, usd: 720, idr: 11100000, default: true }
              ]
            }
          ]
        },
        {
          name: { en: "Solo & Proposal", id: "Solo & Lamaran" },
          cards: [
            {
              meta: { en: "1 scenic spot · 45 edited photos", id: "1 lokasi · 45 foto teredit" },
              title: { en: "2 Hours", id: "2 Jam" },
              options: [
                { icon: "ic-cam", label: { en: "Photo only", id: "Foto saja" }, usd: 145, idr: 2200000 },
                { icon: "ic-layers", label: { en: "Photo + Vertical Reel", id: "Foto + Reel Vertikal" }, usd: 275, idr: 4200000, default: true }
              ]
            },
            {
              meta: { en: "Surprise planning + 2 spots", id: "Bantu skenario kejutan + 2 lokasi" },
              title: { en: "4 Hours", id: "4 Jam" },
              options: [
                { icon: "ic-cam", label: { en: "Photo only", id: "Foto saja" }, usd: 260, idr: 4000000 },
                { icon: "ic-layers", label: { en: "Photo + 4K Cinema", id: "Foto + Sinema 4K" }, usd: 420, idr: 6500000, default: true }
              ]
            }
          ]
        }
      ]
    },

    {
      id: "video",
      title: { en: "Videography", id: "Videografi" },
      subtitle: {
        en: "Cinematic 4K holiday films, licensed soundtrack, color grading, and aerial drone coverage.",
        id: "Video liburan sinematik 4K, musik berlisensi, color grading, dan pengambilan gambar drone aerial."
      },
      mode: "list",
      note: {
        en: "Delivered via private download link within 7–10 days. Drone flights depend on weather & local temple/no-fly zones.",
        id: "Dikirim lewat tautan privat dalam 7–10 hari. Penerbangan drone menyesuaikan cuaca dan zona izin lokasi."
      },
      rows: [
        {
          title: { en: "Cinematic Travel Reel (3 hrs)", id: "Cinematic Travel Reel (3 jam)" },
          sub: { en: "60–90 sec 4K film in both vertical (9:16) & widescreen (16:9), 1–2 locations", id: "Video 4K 60–90 detik format vertikal & layar lebar, 1–2 lokasi" },
          usd: 240,
          idr: 3700000
        },
        {
          title: { en: "Signature Holiday Film + Drone (6 hrs)", id: "Film Liburan Signature + Drone (6 jam)" },
          sub: { en: "3–5 min 4K documentary film, aerial drone footage & bonus 60s social cut", id: "Film dokumenter 4K 3–5 menit, footage drone aerial & bonus reel 60 detik" },
          usd: 420,
          idr: 6500000
        },
        {
          title: { en: "Full-Day Expedition Documentary (9 hrs)", id: "Dokumenter Perjalanan Seharian (9 jam)" },
          sub: { en: "5–8 min 4K film, full drone coverage, 2 vertical reels & raw highlight clips", id: "Film utama 4K 5–8 menit, drone penuh, 2 reel vertikal & klip raw pilihan" },
          usd: 640,
          idr: 9900000
        },
        {
          title: { en: "Multi-Day Visual Retreat (2–3 days)", id: "Dokumentasi Multi-Hari (2–3 hari)" },
          sub: { en: "Dedicated private car, photo & 4K film crew, 350+ photos, 5–7 min film & DPS transfers", id: "Mobil private, tim foto & film 4K, 350+ foto, film 5–7 menit & transfer DPS" },
          usd: 1250,
          idr: 19500000
        }
      ]
    },

    {
      id: "transfers",
      title: { en: "Airport Transfers", id: "Airport Transfers" },
      subtitle: {
        en: "Fixed all-in rates from/to Ngurah Rai Airport (DPS) with flight tracking, name-board pickup, parking & tolls.",
        id: "Tarif tetap all-in dari/ke Bandara Ngurah Rai (DPS), sudah termasuk pantauan flight, name-board, parkir & tol."
      },
      mode: "subtabs-list",
      note: {
        en: "Same fixed rate for both Airport → Hotel and Hotel → Airport, including late-night landings and flight delays.",
        id: "Tarif sama untuk Bandara → Hotel maupun Hotel → Bandara, termasuk kedatangan malam hari dan flight delay."
      },
      variants: [
        {
          name: { en: "Comfort MPV (4 pax)", id: "Comfort MPV (4 org)" },
          sub: { en: "Toyota Avanza / Mitsubishi Xpander · up to 4 guests & 3 suitcases", id: "Toyota Avanza / Mitsubishi Xpander · maks 4 penumpang & 3 koper" },
          rows: [
            { title: { en: "Kuta · Seminyak · Legian · Jimbaran", id: "Kuta · Seminyak · Legian · Jimbaran" }, usd: 22, idr: 320000 },
            { title: { en: "Nusa Dua · Sanur · Benoa", id: "Nusa Dua · Sanur · Benoa" }, usd: 25, idr: 360000 },
            { title: { en: "Canggu · Pererenan · Berawa", id: "Canggu · Pererenan · Berawa" }, usd: 28, idr: 420000 },
            { title: { en: "Uluwatu · Ungasan · Pecatu", id: "Uluwatu · Ungasan · Pecatu" }, usd: 30, idr: 450000 },
            { title: { en: "Ubud Central · Sayan · Tegallalang", id: "Ubud Tengah · Sayan · Tegallalang" }, usd: 35, idr: 520000 },
            { title: { en: "Sidemen · Candidasa · Padangbai", id: "Sidemen · Candidasa · Padangbai" }, usd: 48, idr: 720000 },
            { title: { en: "Munduk · Bedugul · Kintamani", id: "Munduk · Bedugul · Kintamani" }, usd: 55, idr: 820000 },
            { title: { en: "Amed · Lovina · Pemuteran", id: "Amed · Lovina · Pemuteran" }, usd: 65, idr: 980000 },
            { title: { en: "10-Hour Private Car Charter (Driver & Fuel)", id: "Sewa Mobil Private 10 Jam (Driver & BBM)" }, usd: 58, idr: 850000 }
          ]
        },
        {
          name: { en: "Executive MPV (5 pax)", id: "Executive MPV (5 org)" },
          sub: { en: "Toyota Innova Zenix · up to 5 guests & 4 suitcases", id: "Toyota Innova Zenix · maks 5 penumpang & 4 koper" },
          rows: [
            { title: { en: "Kuta · Seminyak · Legian · Jimbaran", id: "Kuta · Seminyak · Legian · Jimbaran" }, usd: 32, idr: 470000 },
            { title: { en: "Nusa Dua · Sanur · Benoa", id: "Nusa Dua · Sanur · Benoa" }, usd: 36, idr: 520000 },
            { title: { en: "Canggu · Pererenan · Berawa", id: "Canggu · Pererenan · Berawa" }, usd: 40, idr: 610000 },
            { title: { en: "Uluwatu · Ungasan · Pecatu", id: "Uluwatu · Ungasan · Pecatu" }, usd: 44, idr: 650000 },
            { title: { en: "Ubud Central · Sayan · Tegallalang", id: "Ubud Tengah · Sayan · Tegallalang" }, usd: 50, idr: 750000 },
            { title: { en: "Sidemen · Candidasa · Padangbai", id: "Sidemen · Candidasa · Padangbai" }, usd: 68, idr: 1050000 },
            { title: { en: "Munduk · Bedugul · Kintamani", id: "Munduk · Bedugul · Kintamani" }, usd: 78, idr: 1180000 },
            { title: { en: "Amed · Lovina · Pemuteran", id: "Amed · Lovina · Pemuteran" }, usd: 92, idr: 1400000 },
            { title: { en: "10-Hour Private Car Charter (Driver & Fuel)", id: "Sewa Mobil Private 10 Jam (Driver & BBM)" }, usd: 82, idr: 1250000 }
          ]
        },
        {
          name: { en: "Group / VIP Van (6–10 pax)", id: "Van Grup / VIP (6–10 org)" },
          sub: { en: "Toyota HiAce Premio / Alphard · spacious luggage & group comfort", id: "Toyota HiAce Premio / Alphard · lega untuk rombongan & bagasi" },
          rows: [
            { title: { en: "Kuta · Seminyak · Legian · Jimbaran", id: "Kuta · Seminyak · Legian · Jimbaran" }, usd: 48, idr: 700000 },
            { title: { en: "Nusa Dua · Sanur · Benoa", id: "Nusa Dua · Sanur · Benoa" }, usd: 54, idr: 780000 },
            { title: { en: "Canggu · Pererenan · Berawa", id: "Canggu · Pererenan · Berawa" }, usd: 60, idr: 890000 },
            { title: { en: "Uluwatu · Ungasan · Pecatu", id: "Uluwatu · Ungasan · Pecatu" }, usd: 65, idr: 950000 },
            { title: { en: "Ubud Central · Sayan · Tegallalang", id: "Ubud Tengah · Sayan · Tegallalang" }, usd: 74, idr: 1100000 },
            { title: { en: "Sidemen · Candidasa · Padangbai", id: "Sidemen · Candidasa · Padangbai" }, usd: 98, idr: 1480000 },
            { title: { en: "Munduk · Bedugul · Kintamani", id: "Munduk · Bedugul · Kintamani" }, usd: 115, idr: 1700000 },
            { title: { en: "Amed · Lovina · Pemuteran", id: "Amed · Lovina · Pemuteran" }, usd: 135, idr: 2050000 },
            { title: { en: "10-Hour Private Car Charter (Driver & Fuel)", id: "Sewa Mobil Private 10 Jam (Driver & BBM)" }, usd: 135, idr: 2050000 }
          ]
        }
      ]
    }
  ]
};
