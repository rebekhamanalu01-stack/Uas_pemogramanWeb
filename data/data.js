"use strict";

/* =========================================================
   Chika Cake and Bakery - Data & fungsi bantu bersama
   Dimuat di halaman yang membutuhkan data produk/galeri/tim.
   ========================================================= */

const CONFIG = {
  namaToko: "Chika Cake and Bakery",
  slogan: "Always Fresh, Always Delicious",
  alamat: "Kabupaten Tapanuli Utara, Sumatera Utara, Indonesia",
  jamBuka: "Setiap hari, 07.00 - 21.00 WIB",
  telepon: "0812-0000-0000",
  email: "halo@chikabakery.example",
  repoUrl: "https://github.com/username/Uas_pemogramanWeb",
  jumlahItemKatalog: 14,
  fitur: "keranjang",
  validasi: {
    prefixWA: "08",
    minDigitWA: 10,
    maxDigitWA: 15,
    minNama: 3,
    minPesan: 10
  },
  storageKeys: {
    keranjang: "chika_keranjang",
    riwayat: "chika_riwayat_pesanan",
    pesan: "chika_pesan_kontak"
  }
};

const FOTO_DIR = "assets/img/";

const FOTO = {
  logo: "logo.jpeg",
  kura: "roti-coklat-kura-kura.jpeg",
  bomboloni: "bomboloni.jpeg",
  paha: "paha-ayam.jpeg",
  donat_mini: "donat-mini-mix-toping.jpeg",
  donat_super: "donat-super-mix-toping.jpeg",
  ananas: "ananas-per-ktk.jpeg",
  corn: "biscuit-yummy-corn.jpeg",
  brownies: "brownies-coklat-premium.jpeg",
  peanuts: "biscuit-yummy-peanuts.jpeg",
  bolu: "bolu-jadul.jpeg"
};

const KATEGORI = ["Roti", "Donat & Roti", "Cake & Bolu", "Oleh-Oleh"];

const PRODUK = [
  {
    id: 1,
    nama: "Roti Coklat Kura-Kura",
    kategori: "Roti",
    harga: 8000,
    foto: FOTO.kura,
    alt: "Tangan memegang nampan berisi roti coklat kura-kura dalam kemasan plastik berlogo Chika",
    ringkas: "Roti lembut berbentuk kura-kura dengan isian cokelat, dikemas satuan.",
    deskripsi: "Roti manis berbentuk kura-kura dengan isian cokelat yang lembut. Dikemas satuan dalam plastik berlogo Chika, praktis untuk sarapan atau bekal.",
    bahan: ["Tepung terigu", "Ragi", "Telur", "Mentega", "Cokelat"],
    porsi: "1 roti per kemasan",
    ketahanan: "1-2 hari pada suhu ruang",
    unggulan: false
  },
  {
    id: 2,
    nama: "Bomboloni",
    kategori: "Donat & Roti",
    harga: 40000,
    foto: FOTO.bomboloni,
    alt: "Kotak kuning berisi bomboloni bertabur gula",
    ringkas: "Donat empuk ala Italia, tersusun rapi dalam box kuning Chika.",
    deskripsi: "Bomboloni adalah donat goreng yang empuk dengan taburan gula. Disajikan dalam box kuning khas Chika sehingga mudah dibawa sebagai bingkisan.",
    bahan: ["Tepung terigu", "Ragi", "Telur", "Susu", "Gula"],
    porsi: "Satu box berisi beberapa buah",
    ketahanan: "1 hari pada suhu ruang",
    unggulan: true
  },
  {
    id: 3,
    nama: "Roti Paha Ayam",
    kategori: "Roti",
    harga: 30000,
    foto: FOTO.paha,
    alt: "Kotak kuning berisi roti paha ayam bertabur meses cokelat pada tusuk",
    ringkas: "Roti berbentuk paha ayam dengan tusuk dan taburan meses cokelat.",
    deskripsi: "Roti unik berbentuk paha ayam yang ditusuk dan dilapisi meses cokelat. Favorit anak-anak dan cocok untuk acara ulang tahun.",
    bahan: ["Tepung terigu", "Ragi", "Mentega", "Meses cokelat"],
    porsi: "Satu box berisi beberapa buah",
    ketahanan: "1-2 hari pada suhu ruang",
    unggulan: false
  },
  {
    id: 4,
    nama: "Donat Mini Mix Toping",
    kategori: "Donat & Roti",
    harga: 40000,
    foto: FOTO.donat_mini,
    alt: "Kotak berisi donat mini dengan aneka topping cokelat, putih, dan hijau",
    ringkas: "Donat mini aneka topping, pas untuk dibagi bersama.",
    deskripsi: "Donat berukuran mini dengan beragam topping dalam satu box. Pilihan tepat untuk arisan, rapat kantor, atau camilan keluarga.",
    bahan: ["Tepung terigu", "Ragi", "Telur", "Cokelat", "Gula"],
    porsi: "Satu box berisi aneka donat mini",
    ketahanan: "1 hari pada suhu ruang",
    unggulan: false
  },
  {
    id: 5,
    nama: "Donat Super Mix Toping",
    kategori: "Donat & Roti",
    harga: 30000,
    foto: FOTO.donat_super,
    alt: "Kotak kuning berisi donat besar dengan aneka topping",
    ringkas: "Donat ukuran besar dengan aneka topping yang mengenyangkan.",
    deskripsi: "Donat berukuran lebih besar dengan topping cokelat, gula, dan hiasan lainnya. Dikemas dalam box kuning berlogo Chika.",
    bahan: ["Tepung terigu", "Ragi", "Telur", "Cokelat", "Gula"],
    porsi: "Satu box berisi aneka donat",
    ketahanan: "1 hari pada suhu ruang",
    unggulan: false
  },
  {
    id: 6,
    nama: "Ananas Per Kotak",
    kategori: "Oleh-Oleh",
    harga: 60000,
    foto: FOTO.ananas,
    alt: "Kue ananas berbentuk batang berwarna keemasan di atas alas putih",
    ringkas: "Kue ananas berbentuk batang dengan isian selai nanas, per kotak.",
    deskripsi: "Kue kering lembut berisi selai nanas yang manis-asam. Dijual per kotak dan cocok sebagai oleh-oleh dari Tapanuli Utara.",
    bahan: ["Tepung terigu", "Mentega", "Selai nanas", "Telur", "Gula"],
    porsi: "Satu kotak",
    ketahanan: "Beberapa minggu dalam wadah tertutup rapat",
    unggulan: true
  },
  {
    id: 7,
    nama: "Biscuit Yummy Corn",
    kategori: "Oleh-Oleh",
    harga: 35000,
    foto: FOTO.corn,
    alt: "Kotak Biscuit Yummy rasa corn, biskuit, dan secangkir teh di atas talenan",
    ringkas: "Biskuit renyah rasa jagung yang pas ditemani teh.",
    deskripsi: "Biscuit Yummy varian corn dengan tekstur renyah dan rasa gurih-manis jagung. Cocok untuk teman minum teh atau kopi.",
    bahan: ["Tepung terigu", "Mentega", "Gula", "Jagung"],
    porsi: "Satu kotak",
    ketahanan: "Sekitar 1 bulan dalam wadah tertutup",
    unggulan: false
  },
  {
    id: 8,
    nama: "Brownies Coklat Premium",
    kategori: "Cake & Bolu",
    harga: 110000,
    foto: FOTO.brownies,
    alt: "Kotak kuning terbuka berisi brownies cokelat dengan taburan meses dan lelehan putih",
    ringkas: "Brownies cokelat pekat dengan taburan meses dalam box kuning.",
    deskripsi: "Brownies cokelat premium dengan taburan meses dan hiasan lelehan putih. Dikemas dalam box kuning Chika yang rapi, cocok untuk hadiah maupun oleh-oleh.",
    bahan: ["Tepung terigu", "Cokelat", "Mentega", "Telur", "Meses cokelat"],
    porsi: "Satu box",
    ketahanan: "3 hari pada suhu ruang",
    unggulan: true
  },
  {
    id: 9,
    nama: "Biscuit Yummy Peanuts",
    kategori: "Oleh-Oleh",
    harga: 35000,
    foto: FOTO.peanuts,
    alt: "Tumpukan biskuit kacang bundar berwarna cokelat keemasan",
    ringkas: "Biskuit bundar bertabur kacang dengan rasa gurih manis.",
    deskripsi: "Biscuit Yummy varian peanuts dengan aroma kacang yang khas dan tekstur renyah. Mudah dibawa dan tahan lama.",
    bahan: ["Tepung terigu", "Kacang tanah", "Mentega", "Gula"],
    porsi: "Satu kotak",
    ketahanan: "Sekitar 1 bulan dalam wadah tertutup",
    unggulan: false
  },
  {
    id: 10,
    nama: "Bolu Pandan Toping Keju",
    kategori: "Cake & Bolu",
    harga: 40000,
    foto: FOTO.bolu,
    alt: "Bolu jadul berbentuk cincin dengan corak marmer cokelat dan krem",
    ringkas: "Bolu pandan lembut dengan taburan keju parut.",
    deskripsi: "Bolu jadul beraroma pandan dengan taburan keju parut yang gurih. Teksturnya lembut dan cocok untuk teman minum teh.",
    bahan: ["Tepung terigu", "Telur", "Pandan", "Keju parut", "Mentega"],
    porsi: "Satu bolu",
    ketahanan: "2-3 hari pada suhu ruang",
    unggulan: false
  },
  {
    id: 11,
    nama: "Bolu Pandan Mix Toping",
    kategori: "Cake & Bolu",
    harga: 50000,
    foto: FOTO.bolu,
    alt: "Bolu jadul berbentuk cincin dengan corak marmer cokelat dan krem",
    ringkas: "Bolu pandan dengan beberapa pilihan topping dalam satu bolu.",
    deskripsi: "Bolu jadul beraroma pandan dengan campuran topping. Cocok untuk yang suka mencoba beberapa rasa sekaligus.",
    bahan: ["Tepung terigu", "Telur", "Pandan", "Keju parut", "Meses cokelat"],
    porsi: "Satu bolu",
    ketahanan: "2-3 hari pada suhu ruang",
    unggulan: false
  },
  {
    id: 12,
    nama: "Bolu Coklat",
    kategori: "Cake & Bolu",
    harga: 45000,
    foto: FOTO.bolu,
    alt: "Bolu jadul berbentuk cincin dengan corak marmer cokelat dan krem",
    ringkas: "Bolu jadul rasa cokelat yang lembut dan harum.",
    deskripsi: "Bolu cokelat bertekstur lembut dengan rasa cokelat yang seimbang. Pilihan aman untuk semua usia.",
    bahan: ["Tepung terigu", "Telur", "Cokelat", "Mentega", "Gula"],
    porsi: "Satu bolu",
    ketahanan: "2-3 hari pada suhu ruang",
    unggulan: false
  },
  {
    id: 13,
    nama: "Bolu Pisang Jumbo",
    kategori: "Cake & Bolu",
    harga: 80000,
    foto: FOTO.bolu,
    alt: "Bolu jadul berbentuk cincin dengan corak marmer cokelat dan krem",
    ringkas: "Bolu pisang ukuran jumbo yang wangi dan lembut.",
    deskripsi: "Bolu pisang berukuran jumbo dengan aroma pisang yang harum. Pas untuk acara keluarga atau dibagikan ke banyak orang.",
    bahan: ["Tepung terigu", "Pisang", "Telur", "Mentega", "Gula"],
    porsi: "Satu bolu jumbo",
    ketahanan: "2-3 hari pada suhu ruang",
    unggulan: false
  },
  {
    id: 14,
    nama: "Bolu Gulung",
    kategori: "Cake & Bolu",
    harga: 65000,
    foto: FOTO.bolu,
    alt: "Bolu jadul berbentuk cincin dengan corak marmer cokelat dan krem",
    ringkas: "Bolu gulung lembut dengan isian krim.",
    deskripsi: "Bolu gulung berlapis krim yang lembut dan mudah dipotong. Cocok untuk hidangan penutup atau suguhan tamu.",
    bahan: ["Tepung terigu", "Telur", "Mentega", "Krim", "Gula"],
    porsi: "Satu gulung",
    ketahanan: "1-2 hari, simpan di tempat sejuk",
    unggulan: false
  }
];

const GALERI = [
  {
    id: 1,
    foto: FOTO.kura,
    judul: "Roti coklat kura-kura",
    alt: "Tangan memegang nampan berisi roti coklat kura-kura dalam kemasan plastik berlogo Chika",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Felicia Simanjuntak"
  },
  {
    id: 2,
    foto: FOTO.bomboloni,
    judul: "Bomboloni dalam box kuning",
    alt: "Kotak kuning berisi bomboloni bertabur gula",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Rebekha Manalu"
  },
  {
    id: 3,
    foto: FOTO.paha,
    judul: "Roti paha ayam meses cokelat",
    alt: "Kotak kuning berisi roti paha ayam bertabur meses cokelat pada tusuk",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Michael Simanjuntak"
  },
  {
    id: 4,
    foto: FOTO.donat_mini,
    judul: "Donat mini mix toping",
    alt: "Kotak berisi donat mini dengan aneka topping cokelat, putih, dan hijau",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Felicia Simanjuntak"
  },
  {
    id: 5,
    foto: FOTO.donat_super,
    judul: "Donat super mix toping",
    alt: "Kotak kuning berisi donat besar dengan aneka topping",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Rebekha Manalu"
  },
  {
    id: 6,
    foto: FOTO.ananas,
    judul: "Kue ananas per kotak",
    alt: "Kue ananas berbentuk batang berwarna keemasan di atas alas putih",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Michael Simanjuntak"
  },
  {
    id: 7,
    foto: FOTO.corn,
    judul: "Biscuit Yummy Corn dan teh hangat",
    alt: "Kotak Biscuit Yummy rasa corn, biskuit, dan secangkir teh di atas talenan",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Felicia Simanjuntak"
  },
  {
    id: 8,
    foto: FOTO.brownies,
    judul: "Brownies coklat premium",
    alt: "Kotak kuning terbuka berisi brownies cokelat dengan taburan meses dan lelehan putih",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Rebekha Manalu"
  },
  {
    id: 9,
    foto: FOTO.peanuts,
    judul: "Biscuit Yummy Peanuts",
    alt: "Tumpukan biskuit kacang bundar berwarna cokelat keemasan",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Michael Simanjuntak"
  },
  {
    id: 10,
    foto: FOTO.bolu,
    judul: "Bolu jadul motif marmer",
    alt: "Bolu jadul berbentuk cincin dengan corak marmer cokelat dan krem",
    lokasi: "Outlet Chika Cake & Bakery, Tapanuli Utara",
    tanggal: "2026-12-18",
    fotografer: "Felicia Simanjuntak"
  }
];

const TIM = [
  {
    nama: "Rebekha Manalu",
    nim: "250305052",
    bagian: [
      "Mengatur tampilan dan warna website (CSS)",
      "Memastikan tampilan rapi di HP dan laptop",
      "Membuat halaman Beranda dan Tentang"
    ]
  },
  {
    nama: "Michael Simanjuntak",
    nim: "250305050",
    bagian: [
      "Membuat kode JavaScript agar daftar produk dan fitur berjalan otomatis",
      "Menyimpan data di browser (localStorage)",
      "Mengecek isian formulir kontak"
    ]
  },
  {
    nama: "Felicia Simanjuntak",
    nim: "250305029",
    bagian: [
      "Mengumpulkan data harga dan memotret kue/roti langsung di toko",
      "Membuat halaman Galeri beserta tampilan perbesar foto (lightbox)",
      "Membuat halaman Kontak dan mengecek semua fitur agar tidak ada error"
    ]
  }
];

/* ---------- Fungsi bantu ---------- */

function fotoSrc(namaFile) {
  return FOTO_DIR + encodeURIComponent(namaFile);
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

function formatTanggal(iso) {
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const [y, m, d] = iso.split("-").map(Number);
  return d + " " + bulan[m - 1] + " " + y;
}

function escapeHTML(teks) {
  return String(teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getProdukById(id) {
  return PRODUK.find(function (p) {
    return p.id === Number(id);
  }) || null;
}

function getProdukUnggulan() {
  return PRODUK.filter(function (p) {
    return p.unggulan;
  }).slice(0, 3);
}

function getProdukTerkait(id, jumlah) {
  const asal = getProdukById(id);
  if (!asal) {
    return [];
  }
  const sama = PRODUK.filter(function (p) {
    return p.id !== asal.id && p.kategori === asal.kategori;
  });
  const lain = PRODUK.filter(function (p) {
    return p.id !== asal.id && p.kategori !== asal.kategori;
  });
  return sama.concat(lain).slice(0, jumlah || 3);
}

function buatKartuProduk(p) {
  const url = "detail.html?id=" + encodeURIComponent(p.id);
  return (
    '<article class="product-card reveal">' +
    '<a class="product-card-media" href="' + url + '" tabindex="-1" aria-hidden="true">' +
    '<img src="' + fotoSrc(p.foto) + '" alt="' + escapeHTML(p.alt) + '" loading="lazy" width="600" height="450">' +
    "</a>" +
    '<div class="product-card-body">' +
    '<span class="badge">' + escapeHTML(p.kategori) + "</span>" +
    '<h3><a href="' + url + '">' + escapeHTML(p.nama) + "</a></h3>" +
    "<p>" + escapeHTML(p.ringkas) + "</p>" +
    '<div class="product-card-foot">' +
    '<span class="price">' + formatRupiah(p.harga) + "</span>" +
    '<a class="btn btn-outline btn-sm" href="' + url + '">Lihat detail' +
    '<span class="visually-hidden"> ' + escapeHTML(p.nama) + "</span></a>" +
    "</div></div></article>"
  );
}
