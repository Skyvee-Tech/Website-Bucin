// ---------------------------------------------------------------------------
// SITE CONTENT — SEMUA KONTEN YANG BISA DIEDIT ADA DI FILE INI
// ---------------------------------------------------------------------------
// Kamu cukup ubah nilai-nilai di bawah ini, tidak perlu menyentuh kode
// komponen. Setelah diubah, jalankan ulang `npm run build`.
//
// Catatan soal FOTO & MUSIK:
// - Foto mentah taruh di raw-photos/, lalu jalankan `npm run photos`
//   (lihat scripts/optimize-photos.mjs). Hasilnya muncul di public/photos/.
// - File musik di public/music/ (contoh: lagu.mp3, WAJIB mp3)
// - Tulis path-nya di sini DIAWALI "/" tanpa "/public".
// Helper withBase() akan menambahkan prefix repo otomatis saat deploy.

// ---------------------------------------------------------------------------
// Tipe data (kontrak) supaya kalau salah tulis, editor langsung memberi tanda.
// ---------------------------------------------------------------------------
export type Photo = {
  src: string; // lokasi file di folder /public
  caption: string; // tulisan di bawah foto
  alt: string; // deskripsi foto untuk pembaca layar (aksesibilitas)
};

export type Quotes = {
  first: string; // kutipan pertama
  second: string[]; // kutipan kedua, dipecah per kalimat
};

// Satu orang yang ulang tahunnya dihitung di halaman.
export type Birthday = {
  name: string;
  date: string; // "YYYY-MM-DD"; bulan & tanggal dipakai, tahun untuk validasi
};

// Satu lagu di playlist. `note` = cerita singkat kenapa lagu ini ada di sini.
export type PlaylistTrack = {
  src: string;
  note?: string;
};

// Satu orang dalam "Buku Nikah Kita".
export type BookPerson = {
  label: string; // contoh: "Yang Tercinta" / "Yang Mencintai"
  name: string;
  photo: string; // lokasi file di /public
  photoAlt: string;
  // Tempat & tanggal lahir (ditampilkan tanpa label di bawah nama).
  birthPlaceDate?: string;
  // TODO (opsional): isi julukan/panggilan sayang kalau mau. JANGAN dikarang.
  nickname?: string;
};

export type MarriageBook = {
  title: string;
  subtitle: string;
  serial: string; // nomor seri fiktif
  since: string; // teks "Bersama sejak ..."
  stamp: string; // teks cap dekoratif
  promise: string; // satu kalimat janji
  left: BookPerson; // halaman kiri
  right: BookPerson; // halaman kanan
};

export type SiteContent = {
  partnerName: string;
  myName: string;
  startDate: string; // format ISO dengan zona waktu, contoh: "2024-03-28T00:00:00+07:00"
  openingQuote: string;
  openingSubtitle: string;
  loveWords: string[]; // kata-kata yang berjalan (marquee)
  photos: Photo[];
  letter: string;
  letterSignature: string; // tanda tangan di akhir surat
  marriageBook: MarriageBook;
  quotes: Quotes; // section "Kata-kata" (kini di dalam Surat untukmu)
  closingLetter: string[]; // teks penutup di akhir halaman (per paragraf)
  // Daftar lagu latar (file .mp3 di /public/music). Urutan array = urutan putar.
  // `note` = cerita singkat (1-2 kalimat) yang tampil di panel pemutar.
  playlist: PlaylistTrack[];
  // Ulang tahun (tanggal dari "Buku Nikah" di bawah).
  birthdays: Birthday[];
  // App ID OneSignal — PUBLIK, aman di-commit. API key TIDAK di sini.
  oneSignalAppId: string;
};

// ---------------------------------------------------------------------------
// ISI KONTEN
// ---------------------------------------------------------------------------
export const site: SiteContent = {
  // Nama kalian. partnerName dipakai di hero; myName di tanda tangan & footer.
  partnerName: "FIKA ARISTIA PRATAMA",
  myName: "GRESHYA FHAREL IBRAHIM",

  // Tanggal jadian (zona waktu WIB). Dipakai untuk penghitung hari bersama.
  startDate: "2024-03-28T00:00:00+07:00",

  // Kalimat pembuka di layar hero.
  openingQuote: "Setiap detik bersamamu adalah bagian terindah dari ceritaku.",
  openingSubtitle: "Sebuah halaman kecil yang kubuat khusus untukmu.",

  // Kata-kata yang berjalan (marquee) di halaman.
  loveWords: [
    "Selamanya",
    "Kamu & Aku",
    "Bahagia",
    "Rumah",
    "Sayang",
    "Cinta",
    "Kita",
    "Selalu",
  ],

  // Daftar foto galeri (hasil `npm run photos`, file di public/photos/).
  photos: [
    // Caption mengikuti pola "Memori ke-N".
    { src: "/photos/memori-01.jpg", caption: "Memori ke-1", alt: "Foto kenangan ke-1" },
    { src: "/photos/memori-02.jpg", caption: "Memori ke-2", alt: "Foto kenangan ke-2" },
    { src: "/photos/memori-03.jpg", caption: "Memori ke-3", alt: "Foto kenangan ke-3" },
    { src: "/photos/memori-04.jpg", caption: "Memori ke-4", alt: "Foto kenangan ke-4" },
    { src: "/photos/memori-05.jpg", caption: "Memori ke-5", alt: "Foto kenangan ke-5" },
    { src: "/photos/memori-06.jpg", caption: "Memori ke-6", alt: "Foto kenangan ke-6" },
    { src: "/photos/memori-07.jpg", caption: "Memori ke-7", alt: "Foto kenangan ke-7" },
    { src: "/photos/memori-08.jpg", caption: "Memori ke-8", alt: "Foto kenangan ke-8" },
    { src: "/photos/memori-09.jpg", caption: "Memori ke-9", alt: "Foto kenangan ke-9" },
    { src: "/photos/memori-10.jpg", caption: "Memori ke-10", alt: "Foto kenangan ke-10" },
    { src: "/photos/memori-11.jpg", caption: "Memori ke-11", alt: "Foto kenangan ke-11" },
    { src: "/photos/memori-12.jpg", caption: "Memori ke-12", alt: "Foto kenangan ke-12" },
    { src: "/photos/memori-13.jpg", caption: "Memori ke-13", alt: "Foto kenangan ke-13" },
    { src: "/photos/memori-14.jpg", caption: "Memori ke-14", alt: "Foto kenangan ke-14" },
    { src: "/photos/memori-15.jpg", caption: "Memori ke-15", alt: "Foto kenangan ke-15" },
    { src: "/photos/memori-16.jpg", caption: "Memori ke-16", alt: "Foto kenangan ke-16" },
    { src: "/photos/memori-17.jpg", caption: "Memori ke-17", alt: "Foto kenangan ke-17" },
    { src: "/photos/memori-18.jpg", caption: "Memori ke-18", alt: "Foto kenangan ke-18" },
    { src: "/photos/memori-19.jpg", caption: "Memori ke-19", alt: "Foto kenangan ke-19" },
    { src: "/photos/memori-20.jpg", caption: "Memori ke-20", alt: "Foto kenangan ke-20" },
    { src: "/photos/memori-21.jpg", caption: "Memori ke-21", alt: "Foto kenangan ke-21" },
    { src: "/photos/memori-22.jpg", caption: "Memori ke-22", alt: "Foto kenangan ke-22" },
    { src: "/photos/memori-23.jpg", caption: "Memori ke-23", alt: "Foto kenangan ke-23" },
    { src: "/photos/memori-24.jpg", caption: "Memori ke-24", alt: "Foto kenangan ke-24" },
    { src: "/photos/memori-25.jpg", caption: "Memori ke-25", alt: "Foto kenangan ke-25" },
    { src: "/photos/memori-26.jpg", caption: "Memori ke-26", alt: "Foto kenangan ke-26" },
    { src: "/photos/memori-27.jpg", caption: "Memori ke-27", alt: "Foto kenangan ke-27" },
    { src: "/photos/memori-28.jpg", caption: "Memori ke-28", alt: "Foto kenangan ke-28" },
    { src: "/photos/memori-29.jpg", caption: "Memori ke-29", alt: "Foto kenangan ke-29" },
    { src: "/photos/memori-30.jpg", caption: "Memori ke-30", alt: "Foto kenangan ke-30" },
    { src: "/photos/memori-31.jpg", caption: "Memori ke-31", alt: "Foto kenangan ke-31" },
    { src: "/photos/memori-32.jpg", caption: "Memori ke-32", alt: "Foto kenangan ke-32" },
    { src: "/photos/memori-33.jpg", caption: "Memori ke-33", alt: "Foto kenangan ke-33" },
    { src: "/photos/memori-34.jpg", caption: "Memori ke-34", alt: "Foto kenangan ke-34" },
    { src: "/photos/memori-35.jpg", caption: "Memori ke-35", alt: "Foto kenangan ke-35" },
    { src: "/photos/memori-36.jpg", caption: "Memori ke-36", alt: "Foto kenangan ke-36" },
    { src: "/photos/memori-37.jpg", caption: "Memori ke-37", alt: "Foto kenangan ke-37" },
    { src: "/photos/memori-38.jpg", caption: "Memori ke-38", alt: "Foto kenangan ke-38" },
    { src: "/photos/memori-39.jpg", caption: "Memori ke-39", alt: "Foto kenangan ke-39" },
    { src: "/photos/memori-40.jpg", caption: "Memori ke-40", alt: "Foto kenangan ke-40" },
    { src: "/photos/memori-41.jpg", caption: "Memori ke-41", alt: "Foto kenangan ke-41" },
    { src: "/photos/memori-42.jpg", caption: "Memori ke-42", alt: "Foto kenangan ke-42" },
    { src: "/photos/memori-43.jpg", caption: "Memori ke-43", alt: "Foto kenangan ke-43" },
    { src: "/photos/memori-44.jpg", caption: "Memori ke-44", alt: "Foto kenangan ke-44" },
    { src: "/photos/memori-45.jpg", caption: "Memori ke-45", alt: "Foto kenangan ke-45" },
    { src: "/photos/memori-46.jpg", caption: "Memori ke-46", alt: "Foto kenangan ke-46" },
    { src: "/photos/memori-47.jpg", caption: "Memori ke-47", alt: "Foto kenangan ke-47" },
    { src: "/photos/memori-48.jpg", caption: "Memori ke-48", alt: "Foto kenangan ke-48" },
    { src: "/photos/memori-49.jpg", caption: "Memori ke-49", alt: "Foto kenangan ke-49" },
    { src: "/photos/memori-50.jpg", caption: "Memori ke-50", alt: "Foto kenangan ke-50" },
    { src: "/photos/memori-51.jpg", caption: "Memori ke-51", alt: "Foto kenangan ke-51" },
    { src: "/photos/memori-52.jpg", caption: "Memori ke-52", alt: "Foto kenangan ke-52" },
    { src: "/photos/memori-53.jpg", caption: "Memori ke-53", alt: "Foto kenangan ke-53" },
    { src: "/photos/memori-54.jpg", caption: "Memori ke-54", alt: "Foto kenangan ke-54" },
    { src: "/photos/memori-55.jpg", caption: "Memori ke-55", alt: "Foto kenangan ke-55" },
    { src: "/photos/memori-56.jpg", caption: "Memori ke-56", alt: "Foto kenangan ke-56" },
    { src: "/photos/memori-57.jpg", caption: "Memori ke-57", alt: "Foto kenangan ke-57" },
    { src: "/photos/memori-58.jpg", caption: "Memori ke-58", alt: "Foto kenangan ke-58" },
    { src: "/photos/memori-59.jpg", caption: "Memori ke-59", alt: "Foto kenangan ke-59" },
    { src: "/photos/memori-60.jpg", caption: "Memori ke-60", alt: "Foto kenangan ke-60" },
    { src: "/photos/memori-61.jpg", caption: "Memori ke-61", alt: "Foto kenangan ke-61" },
    { src: "/photos/memori-62.jpg", caption: "Memori ke-62", alt: "Foto kenangan ke-62" },
    { src: "/photos/memori-63.jpg", caption: "Memori ke-63", alt: "Foto kenangan ke-63" },
    { src: "/photos/memori-64.jpg", caption: "Memori ke-64", alt: "Foto kenangan ke-64" },
    { src: "/photos/memori-65.jpg", caption: "Memori ke-65", alt: "Foto kenangan ke-65" },
    { src: "/photos/memori-66.jpg", caption: "Memori ke-66", alt: "Foto kenangan ke-66" },
    { src: "/photos/memori-67.jpg", caption: "Memori ke-67", alt: "Foto kenangan ke-67" },
    { src: "/photos/memori-68.jpg", caption: "Memori ke-68", alt: "Foto kenangan ke-68" },
  ],

  // Isi surat cinta. Pakai "\n\n" untuk memisahkan paragraf.
  letter: [
    "Untuk FIKA ARISTIA PRATAMA,",
    "Aku tidak pandai merangkai kata, jadi kubuat halaman ini supaya kamu tahu betapa berartinya kamu. Terima kasih sudah sabar, sudah peduli, dan sudah memilih bertahan.",
    "Kalau suatu hari kamu merasa lelah, ingat ya, kamu tidak harus menjalani semuanya sendiri. Aku ada di sini, untuk dijadikan tempat pulang.",
    "Dengan sayang yang tidak akan pernah selesai,",
  ].join("\n\n"),

  // Tanda tangan di akhir surat (juga tampil di footer).
  letterSignature: "GRESHYA FHAREL IBRAHIM",

  // "Buku Nikah Kita" — versi romantis/candaan, bukan dokumen resmi.
  marriageBook: {
    title: "BUKU NIKAH KITA",
    subtitle: "Edisi Cinta",
    serial: "BN-28032024",
    since: "Bersama sejak 28 Maret 2024",
    stamp: "SAH MENURUT HATI",
    // Kalimat janji (boleh diganti).
    promise: "Aku janji akan terus memilihmu, menjaga, dan menemanimu di setiap keadaan.",
    left: {
      label: "Yang Tercinta",
      name: "FIKA ARISTIA PRATAMA",
      photo: "/photos/fika.jpg",
      photoAlt: "Foto Fika Aristia Pratama",
      birthPlaceDate: "Batang, 2 Juni 2008",
      // nickname: "", // TODO (opsional): isi julukan kalau mau (jangan dikarang)
    },
    right: {
      label: "Yang Mencintai",
      name: "GRESHYA FHAREL IBRAHIM",
      photo: "/photos/greshya.jpg",
      photoAlt: "Foto Greshya Fharel Ibrahim",
      birthPlaceDate: "Demak, 6 Desember 2006",
      // nickname: "", // TODO (opsional): isi julukan kalau mau (jangan dikarang)
    },
  },

  // Section "Kata-kata" — ditulis PERSIS sesuai permintaan (jangan diperbaiki).
  quotes: {
    first:
      "dan jika engkau adalah hujan badai yang penuh gemuruh, aku adalah yang tidak memilih berteduh.",
    // Kutipan kedua dipecah per kalimat agar muncul bertahap di HP.
    second: [
      " jika aku mencintaimu karena kamu baik, mungkin aku sudah tidak mencintaimu lagi saat pertama kali kau menyakitiku,",
      " jika alasanku mencintaimu karna penasaran, mungkin aku sudah tidak mencintaimu lagi saat sudah tau banyak tentangmu,",
      " jika alasanku mencintaimu karna kepribadianmu,mungkin aku sudah tidak mencintaimu lagi saat sudah mengetahui sikapmu di belakangku,",
      " tapi aku mencintaimu karna itu kamu, semua kurang lebihmu.",
    ],
  },

  // Teks penutup di akhir halaman — ditulis PERSIS (bahasa Inggris), per paragraf.
  closingLetter: [
    "sorry if i don't treat you the way you wanted to be treated. i'm sorry for not being enough for you. sorry i'm not good at fixing problems. but i hope you know that i'm always trying my best to be better for you.",
    "with or without me, go chase every dream you've ever talked about. become everything you told me you wanted to be. I'll still be smiling, watching you win from afar.",
    "If i see you falling in love with someone else, i wish you happiness always.",
    "And if i ever did hurt you and you never told me about it, i'm sorry.",
    "Don't worry about hurting my feelings, I've been left in the dark so many times, I've been everyone's last choice and I've have been pushed away. I've learned to accept the disappointed.",
    "Hard work don't scare me. I'll get my hands dirty, bleed a little, sweat a lot, and still won't quit. That's just me. Built to grind, build to endure, built to never give up.",
  ],

  // Daftar lagu latar (file .mp3 di public/music/). Urutan array = urutan putar.
  // Isi `note` dengan cerita singkat; kalau kosong, panel tidak menampilkannya.
  playlist: [
    {
      src: "/music/lagu-3.mp3",
      note: "Lagu pertama di halaman ini. Soal rindu yang tidak bisa dijelaskan, dan seseorang yang selalu ingin dicari.",
    },
    {
      src: "/music/lagu.mp3",
      note: "Untuk malam yang pelan dan obrolan yang tak mau selesai. Tenang, hangat, dan selalu terasa seperti pulang.",
    },
    {
      src: "/music/lagu-2.mp3",
      note: "Sore biasa yang jadi terasa berbeda. Diulang berkali-kali, tetap tidak bosan—seperti cerita kita.",
    },
  ],

  // Ulang tahun — diambil dari tanggal lahir di "Buku Nikah" di atas.
  birthdays: [
    { name: "FIKA ARISTIA PRATAMA", date: "2008-06-02" },
    { name: "GRESHYA FHAREL IBRAHIM", date: "2006-12-06" },
  ],

  // OneSignal (Web Push). App ID ini publik; App API Key disimpan di GitHub
  // Secrets (`ONESIGNAL_API_KEY`) dan hanya dipakai workflow notifikasi.
  oneSignalAppId: "e24a1bc7-6d7c-440a-8322-be38d3f7dbca",
};

export default site;
