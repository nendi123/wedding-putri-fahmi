/**
 * ============================================================
 * WEDDING INVITATION — CONFIG
 * Putri & Fahmi · 12 Desember 2026
 * ============================================================
 */
window.WEDDING_CONFIG = {
  /* ---------- Couple ---------- */
  bride: {
    nickname: "Putri",
    fullName: "Anisa Putri Purwanti, S.E.",
    caption: "Putri bungsu dari\nIbu Inon Satiana &\nBapak Raden Gandana (Alm)",
    father: "Raden Gandana (Alm)",
    mother: "Inon Satiana",
    instagram: "putrianisa01",
  },
  groom: {
    nickname: "Fahmi",
    fullName: "Mochamad Fahmi Mauludi, S.Pd.",
    caption: "Putra pertama dari\nIbu Masrifah, S.Pd.I., M.Pd.I. &\nBapak Aam Rahmat",
    father: "Aam Rahmat",
    mother: "Masrifah, S.Pd.I., M.Pd.I.",
    instagram: "fahmimaumakan",
  },
  monogram: "P & F",
  monogramShort: "P F",
  hashtag: "#PutriFahmi",

  /* ---------- Guest (URL ?to=Nama+Tamu overrides this) ---------- */
  defaultGuest: "Family and Friends",

  /* ---------- Date & Events ---------- */
  weddingDate: "2026-12-12T08:00:00+07:00",
  weddingDateDisplay: "12 · 12 · 2026",
  weddingDateShort: "12 . 12 . 26",
  weddingDateBig: "12 | 12 | 2026",
  rsvpIntro:
    "Mohon berkenan mengonfirmasi kehadiran Anda sebagai bagian dari kebahagiaan yang akan kami rayakan bersama.",
  timelineLabel: "",
  established: "",

  events: {
    akad: {
      title: "Akad Nikah",
      note: "",
      day: "Sabtu, 12 Desember 2026",
      date: "",
      time: "08:00 - Selesai WIB",
      start: "20261212T080000",
      end: "20261212T110000",
    },
    reception: {
      title: "Resepsi",
      note: "",
      day: "Sabtu, 12 Desember 2026",
      date: "",
      time: "11:00 - 14:00 WIB",
      start: "20261212T110000",
      end: "20261212T140000",
    },
  },

  location: {
    name: "WYNS Hotel",
    address:
      "Jl. Soekarno-Hatta No.132a, Babakan, Kec. Babakan Ciparay, Kota Bandung",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=WYNS+Hotel+Soekarno+Hatta+Bandung",
  },

  invitees: {
    title: "Turut Mengundang",
    name: "Asep Kusumah, S.Sos., M.Si.",
    text: "(Kepala Dinas Pendidikan Kab. Bandung)",
  },

  /* ---------- Music ---------- */
  music: {
    src: "assets/music/music2.mp3",
    title: "Wedding Soundtrack",
    artist: "Putri & Fahmi",
  },

  /* ---------- Profile intro ---------- */
  profile: {
    salam: "Assalaamu'alaikum wa rahmatullahi wa barakaatuh",
    invite:
      "Dengan penuh rasa syukur, kami mengundang Anda untuk menghadiri acara pernikahan Putra & Putri kami.",
  },

  /* ---------- Story ---------- */
  story: {
    chapters: [
      {
        title: "Titik Mula di Langit Senja (Pertemuan)",
        body:
          "Di sudut Bandung, sebuah perkenalan tak terduga mempertemukan kami. Disaksikan seloyang pizza dalam hening yang canggung, debar itu tumbuh. Berawal dari sebaris nomor yang diperjuangkan, kisah kami pun resmi dimulai.",
      },
      {
        title: "Menyembuhkan & Menemukan Rumah (Jadian)",
        body:
          "Sejak awal 2023, ketulusan mengikat langkah kami dalam satu tujuan. Ragam ujian tak menggoyahkan, justru menempa kami untuk saling menyembuhkan dan menjadi tempat pulang paling nyaman.",
      },
      {
        title: "Mengikat Janji di Bawah Langit April (Pertunangan)",
        body:
          "Keyakinan yang kian tumbuh akhirnya memantapkan langkah kami. Tepat pada 12 April 2025, seutas cincin tersemat indah—mengikat janji pertunangan.",
      },
      {
        title: "Abadi dalam Satu Atap Cinta (Pernikahan)",
        body:
          "Ditempa waktu dan dikuatkan oleh perjalanan, tibalah saatnya merajut keabadian. Di tanggal 12 Desember 2026, dua kehidupan akan menyatu dalam ikatan suci, berjanji untuk selalu ada hingga akhir masa.",
      },
    ],
    quote:
      "Cinta bukanlah tentang siapa yang datang terlebih dahulu, melainkan tentang siapa yang bertahan, menyembuhkan, dan memilih untuk pulang ke tempat yang sama.",
  },

  /* ---------- Gift / Bank ---------- */
  giftIntro:
    "Setiap doa, harapan, dan ucapan yang Anda titipkan akan menjadi kenangan berharga dalam perjalanan kami bersama",
  gifts: [
    {
      type: "bank",
      bank: "BSI",
      number: "7339712683",
      holder: "Anisa Putri Purwanti",
    },
    {
      type: "bank",
      bank: "BCA",
      number: "4373249745",
      holder: "Mochamad Fahmi Mauludi",
    },
  ],
  giftAddress: {
    title: "Send Gift",
    addresses: [
      "Jl. Muhamad No.36, Rt. 05 Rw. 06, Pamoyanan,\nKec. Cicendo, Kota Bandung, Jawa Barat 40173",
      "Jl. Cipadung Rt.002 Rw.011 No.B10, Cipadung,\nCibiru, Kota Bandung (40614)",
    ],
  },

  /* ---------- Social / Footer ---------- */
  social: {
    instagram: "https://instagram.com/putrianisa01",
    tiktok: "https://tiktok.com/",
  },
  craftedBy: "crafted with love",

  /* ---------- RSVP Backend ----------
   * Mode: "local" | "neon" | "appscript" | "supabase"
   * - local     : simpan di localStorage (demo lokal)
   * - neon      : Vercel API + Neon Postgres  ← disarankan untuk production
   * - appscript : Google Apps Script Web App
   * - supabase  : Supabase REST
   */
  rsvp: {
    mode: "neon",
    apiUrl: "/api/rsvp",
    appscriptUrl: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec",
    supabase: {
      url: "https://YOUR_PROJECT.supabase.co",
      anonKey: "YOUR_ANON_KEY",
      table: "wishes",
    },
  },

  /* ---------- Images ---------- */
  images: {
    cover: "assets/images/cover.jpg",
    logoCover: "assets/images/logo-pf.png",
    opening: "assets/images/opening.jpg",
    logoNames: "assets/images/logo-names.png",
    bismillah: "assets/images/bismillah.png",
    titleBride: "assets/images/title-bride.png",
    titleGroom: "assets/images/title-groom.png",
    bride: "assets/images/bride.jpg",
    groom: "assets/images/groom.jpg",
    story1: "assets/images/story-1.jpg",
    story2: "assets/images/story-2.jpg",
    titleStory: "assets/images/title-story.png",
    saveTheDate: "assets/images/save-the-date.jpg",
    titleSaveTheDate: "assets/images/title-save-the-date.png",
    galleryPreview1: "assets/gallery/gallery-01.jpg",
    galleryPreview2: "assets/gallery/gallery-02.jpg",
    titleGalleryNames: "assets/images/title-gallery-names.png",
    titleRsvp: "assets/images/title-rsvp.png",
    titleWishes: "assets/images/title-wishes.png",
    titleGift: "assets/images/title-gift.png",
    titleSeeYou: "assets/images/title-see-you.png",
    footer: "assets/images/closing.jpg",
    gallery: [
      "assets/gallery/gallery-01.jpg",
      "assets/gallery/gallery-02.jpg",
      "assets/gallery/gallery-03.jpg",
      "assets/gallery/gallery-04.jpg",
      "assets/gallery/gallery-05.jpg",
      "assets/gallery/gallery-06.jpg",
      "assets/gallery/gallery-07.jpg",
      "assets/gallery/gallery-08.jpg",
      "assets/gallery/gallery-09.jpg",
      "assets/gallery/gallery-10.jpg",
      "assets/gallery/gallery-12.jpg",
      "assets/gallery/gallery-13.jpg",
      "assets/gallery/gallery-14.jpg",
      "assets/gallery/gallery-15.jpg",
      "assets/gallery/gallery-17.jpg",
    ],
  },
};
