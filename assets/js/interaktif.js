"use strict";

/* =========================================================
   Chika Cake and Bakery - Skrip interaktif (Fase 4)
   Dipakai di galeri.html (lightbox), fitur.html (keranjang +
   riwayat localStorage) dan kontak.html (validasi form + pesan).
   Menu hamburger dan animasi scroll (IntersectionObserver)
   ditangani assets/js/main.js yang dimuat di ketiga halaman ini;
   berkas ini hanya memastikan elemen .reveal tidak tertinggal
   tersembunyi.
   Bergantung pada data/data.js dan assets/js/main.js (dimuat lebih dulu).
   ========================================================= */

/* ---------- Fungsi bantu bersama ---------- */
function bacaStorage(kunci, awal) {
  try {
    const mentah = window.localStorage.getItem(kunci);
    if (mentah === null) {
      return awal;
    }
    const data = JSON.parse(mentah);
    return Array.isArray(awal) && !Array.isArray(data) ? awal : data;
  } catch (err) {
    return awal;
  }
}

function tulisStorage(kunci, nilai) {
  try {
    window.localStorage.setItem(kunci, JSON.stringify(nilai));
    return true;
  } catch (err) {
    return false;
  }
}

function hapusStorage(kunci) {
  try {
    window.localStorage.removeItem(kunci);
    return true;
  } catch (err) {
    return false;
  }
}

function dua(angka) {
  return angka < 10 ? "0" + angka : String(angka);
}

function formatWaktu(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) {
    return "";
  }
  const tanggalIso = d.getFullYear() + "-" + dua(d.getMonth() + 1) + "-" + dua(d.getDate());
  return formatTanggal(tanggalIso) + ", " + dua(d.getHours()) + "." + dua(d.getMinutes());
}

function aktifkanRevealBaru(wadah) {
  if (typeof observeReveal === "function") {
    observeReveal(wadah);
    return;
  }
  wadah.querySelectorAll(".reveal").forEach(function (el) {
    el.classList.add("is-visible");
  });
}

function tampilkanStatus(el, teks) {
  el.textContent = teks;
  el.classList.add("is-visible");
}

function sembunyikanStatus(el) {
  el.textContent = "";
  el.classList.remove("is-visible");
}

/* =========================================================
   GALERI: Lightbox buatan sendiri
   ========================================================= */
function initGaleri() {
  const grid = document.getElementById("galeri-grid");
  const kotak = document.getElementById("lightbox");
  if (!grid || !kotak) {
    return;
  }

  const kartu = Array.from(grid.querySelectorAll(".gallery-item"));
  const gambar = kotak.querySelector(".lightbox-img");
  const judul = document.getElementById("lightbox-judul");
  const info = document.getElementById("lightbox-info");
  const hitung = document.getElementById("lightbox-hitung");
  const tombolTutup = kotak.querySelector(".lightbox-close");
  const tombolPrev = kotak.querySelector(".lightbox-prev");
  const tombolNext = kotak.querySelector(".lightbox-next");
  const total = kartu.length;
  let indeks = 0;
  let pemicu = null;

  if (total === 0) {
    return;
  }

  function ambilData(i) {
    const k = kartu[i];
    const img = k.querySelector("img");
    const meta = Array.from(k.querySelectorAll(".gallery-meta span")).map(function (s) {
      return s.textContent.trim();
    });
    return {
      src: img.getAttribute("src"),
      alt: img.getAttribute("alt") || "",
      judul: k.querySelector("figcaption strong").textContent.trim(),
      meta: meta.join(" | ")
    };
  }

  function muatTetangga(i) {
    [(i + 1) % total, (i - 1 + total) % total].forEach(function (j) {
      const pra = new Image();
      pra.src = ambilData(j).src;
    });
  }

  function tampilkan(i) {
    indeks = (i + total) % total;
    const d = ambilData(indeks);
    gambar.src = d.src;
    gambar.alt = d.alt;
    judul.textContent = d.judul;
    info.textContent = d.meta;
    hitung.textContent = "Foto " + (indeks + 1) + " dari " + total;
    muatTetangga(indeks);
  }

  function buka(i, tombolAsal) {
    pemicu = tombolAsal || null;
    tampilkan(i);
    kotak.classList.add("is-open");
    document.body.classList.add("no-scroll");
    tombolTutup.focus();
  }

  function tutup() {
    if (!kotak.classList.contains("is-open")) {
      return;
    }
    kotak.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    gambar.removeAttribute("src");
    if (pemicu) {
      pemicu.focus();
    }
  }

  function terbuka() {
    return kotak.classList.contains("is-open");
  }

  kartu.forEach(function (k, i) {
    const tombol = k.querySelector(".gallery-trigger");
    tombol.addEventListener("click", function () {
      buka(i, tombol);
    });
  });

  tombolTutup.addEventListener("click", tutup);
  tombolPrev.addEventListener("click", function () {
    tampilkan(indeks - 1);
  });
  tombolNext.addEventListener("click", function () {
    tampilkan(indeks + 1);
  });

  kotak.addEventListener("click", function (e) {
    if (e.target === kotak) {
      tutup();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (!terbuka()) {
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      tutup();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      tampilkan(indeks - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      tampilkan(indeks + 1);
    } else if (e.key === "Tab") {
      const urutan = [tombolTutup, tombolPrev, tombolNext];
      const posisi = urutan.indexOf(document.activeElement);
      e.preventDefault();
      if (e.shiftKey) {
        urutan[(posisi <= 0 ? urutan.length : posisi) - 1].focus();
      } else {
        urutan[(posisi + 1) % urutan.length].focus();
      }
    }
  });
}

/* =========================================================
   FITUR: Keranjang & estimasi pesanan + riwayat localStorage
   ========================================================= */
const BATAS_JUMLAH = 99;
const BATAS_RIWAYAT = 50;

const fiturState = {
  keranjang: [],
  riwayat: [],
  konfirmasiHapus: false,
  timerHapus: null
};

function bersihkanKeranjang(data) {
  const hasil = [];
  data.forEach(function (it) {
    const id = it && Number(it.id);
    const jumlah = it && Number(it.jumlah);
    if (getProdukById(id) && Number.isInteger(jumlah) && jumlah >= 1 && jumlah <= BATAS_JUMLAH) {
      hasil.push({ id: id, jumlah: jumlah });
    }
  });
  return hasil;
}

function bersihkanRiwayat(data) {
  return data.filter(function (r) {
    return r && Array.isArray(r.item) && typeof r.total === "number" && r.waktu;
  });
}

function simpanKeranjang() {
  tulisStorage(CONFIG.storageKeys.keranjang, fiturState.keranjang);
}

function cariItemKeranjang(id) {
  return fiturState.keranjang.find(function (it) {
    return it.id === Number(id);
  });
}

function hitungTotal() {
  let uang = 0;
  let item = 0;
  fiturState.keranjang.forEach(function (it) {
    const p = getProdukById(it.id);
    uang += p.harga * it.jumlah;
    item += it.jumlah;
  });
  return { uang: uang, item: item };
}

function renderProdukFitur() {
  const wadah = document.getElementById("daftar-produk-fitur");
  wadah.innerHTML = PRODUK.map(function (p) {
    return (
      '<article class="cart-product">' +
      '<img src="' + fotoSrc(p.foto) + '" alt="' + escapeHTML(p.alt) + '" loading="lazy" width="72" height="72">' +
      '<div class="cart-product-info">' +
      "<strong>" + escapeHTML(p.nama) + "</strong>" +
      '<span class="price">' + formatRupiah(p.harga) + "</span>" +
      '<button class="btn btn-outline btn-sm" type="button" data-aksi="tambah" data-id="' + p.id + '">' +
      'Tambah<span class="visually-hidden"> ' + escapeHTML(p.nama) + " ke keranjang</span></button>" +
      "</div></article>"
    );
  }).join("");
}

function renderKeranjang() {
  const wadah = document.getElementById("isi-keranjang");
  const total = hitungTotal();

  if (fiturState.keranjang.length === 0) {
    wadah.innerHTML = '<p class="empty-state">Keranjang masih kosong. Pilih produk di sebelah untuk mulai menghitung.</p>';
  } else {
    wadah.innerHTML =
      '<ul class="cart-list">' +
      fiturState.keranjang.map(function (it) {
        const p = getProdukById(it.id);
        return (
          '<li class="cart-item">' +
          '<div class="cart-item-top"><span>' + escapeHTML(p.nama) + "</span>" +
          "<span>" + formatRupiah(p.harga * it.jumlah) + "</span></div>" +
          '<div class="qty">' +
          '<button class="qty-btn" type="button" data-aksi="kurang" data-id="' + it.id + '"' +
          (it.jumlah <= 1 ? " disabled" : "") +
          ' aria-label="Kurangi jumlah ' + escapeHTML(p.nama) + '">&minus;</button>' +
          '<span class="qty-value" aria-label="Jumlah ' + escapeHTML(p.nama) + '">' + it.jumlah + "</span>" +
          '<button class="qty-btn" type="button" data-aksi="plus" data-id="' + it.id + '"' +
          (it.jumlah >= BATAS_JUMLAH ? " disabled" : "") +
          ' aria-label="Tambah jumlah ' + escapeHTML(p.nama) + '">+</button>' +
          '<button class="btn btn-outline btn-sm" type="button" data-aksi="hapus" data-id="' + it.id + '">' +
          'Hapus<span class="visually-hidden"> ' + escapeHTML(p.nama) + "</span></button>" +
          "</div>" +
          '<span class="form-hint">' + formatRupiah(p.harga) + " x " + it.jumlah + "</span>" +
          "</li>"
        );
      }).join("") +
      "</ul>";
  }

  document.getElementById("jumlah-item").textContent = total.item;
  document.getElementById("total-harga").textContent = formatRupiah(total.uang);

  const kosong = fiturState.keranjang.length === 0;
  document.getElementById("btn-simpan").disabled = kosong;
  document.getElementById("btn-kosongkan").disabled = kosong;
}

function ringkasItem(daftar) {
  return daftar.map(function (it) {
    return it.jumlah + "x " + it.nama;
  }).join(", ");
}

function renderRiwayat() {
  const wadah = document.getElementById("isi-riwayat");
  const tombol = document.getElementById("hapus-riwayat");

  if (fiturState.riwayat.length === 0) {
    wadah.innerHTML = '<p class="empty-state">Belum ada riwayat. Simpan perhitungan pertama Anda lewat tombol &quot;Hitung &amp; Simpan Pesanan&quot;.</p>';
  } else {
    wadah.innerHTML =
      '<ul class="history-list">' +
      fiturState.riwayat.map(function (r) {
        return (
          '<li class="history-item">' +
          '<time datetime="' + escapeHTML(r.waktu) + '">' + escapeHTML(formatWaktu(r.waktu)) + "</time>" +
          "<p>" + escapeHTML(ringkasItem(r.item)) + "</p>" +
          "<strong>" + r.jumlahItem + " item, total " + formatRupiah(r.total) + "</strong>" +
          "</li>"
        );
      }).join("") +
      "</ul>";
  }

  tombol.disabled = fiturState.riwayat.length === 0;
  tombol.textContent = "Hapus Riwayat";
  fiturState.konfirmasiHapus = false;
}

function ubahJumlah(id, selisih) {
  const it = cariItemKeranjang(id);
  if (!it) {
    return;
  }
  it.jumlah = Math.min(BATAS_JUMLAH, Math.max(1, it.jumlah + selisih));
  simpanKeranjang();
  renderKeranjang();
}

function tambahKeKeranjang(id) {
  const status = document.getElementById("status-fitur");
  const it = cariItemKeranjang(id);
  sembunyikanStatus(status);
  if (it) {
    if (it.jumlah < BATAS_JUMLAH) {
      it.jumlah += 1;
    }
  } else if (getProdukById(id)) {
    fiturState.keranjang.push({ id: Number(id), jumlah: 1 });
  }
  simpanKeranjang();
  renderKeranjang();
}

function hapusDariKeranjang(id) {
  fiturState.keranjang = fiturState.keranjang.filter(function (it) {
    return it.id !== Number(id);
  });
  simpanKeranjang();
  renderKeranjang();
}

function kosongkanKeranjang() {
  fiturState.keranjang = [];
  simpanKeranjang();
  renderKeranjang();
  sembunyikanStatus(document.getElementById("status-fitur"));
}

function hitungDanSimpan() {
  const status = document.getElementById("status-fitur");
  if (fiturState.keranjang.length === 0) {
    tampilkanStatus(status, "Keranjang masih kosong. Tambahkan minimal satu produk terlebih dahulu.");
    return;
  }

  const total = hitungTotal();
  const entri = {
    id: Date.now(),
    waktu: new Date().toISOString(),
    item: fiturState.keranjang.map(function (it) {
      const p = getProdukById(it.id);
      return { id: p.id, nama: p.nama, harga: p.harga, jumlah: it.jumlah };
    }),
    jumlahItem: total.item,
    total: total.uang
  };

  fiturState.riwayat.unshift(entri);
  fiturState.riwayat = fiturState.riwayat.slice(0, BATAS_RIWAYAT);
  const berhasil = tulisStorage(CONFIG.storageKeys.riwayat, fiturState.riwayat);

  fiturState.keranjang = [];
  simpanKeranjang();
  renderKeranjang();
  renderRiwayat();

  tampilkanStatus(
    status,
    "Estimasi pesanan: " + total.item + " item dengan total " + formatRupiah(total.uang) + "." +
      (berhasil ? " Perhitungan sudah masuk ke riwayat." : " Riwayat tidak dapat disimpan permanen di peramban ini.")
  );
}

function hapusRiwayat() {
  const tombol = document.getElementById("hapus-riwayat");
  if (fiturState.riwayat.length === 0) {
    return;
  }

  if (!fiturState.konfirmasiHapus) {
    fiturState.konfirmasiHapus = true;
    tombol.textContent = "Klik lagi untuk menghapus semua";
    window.clearTimeout(fiturState.timerHapus);
    fiturState.timerHapus = window.setTimeout(function () {
      fiturState.konfirmasiHapus = false;
      tombol.textContent = "Hapus Riwayat";
    }, 4000);
    return;
  }

  window.clearTimeout(fiturState.timerHapus);
  fiturState.riwayat = [];
  hapusStorage(CONFIG.storageKeys.riwayat);
  renderRiwayat();
  tampilkanStatus(document.getElementById("status-fitur"), "Riwayat perhitungan telah dihapus.");
}

function initFitur() {
  const daftarProduk = document.getElementById("daftar-produk-fitur");
  const isiKeranjang = document.getElementById("isi-keranjang");
  if (!daftarProduk || !isiKeranjang) {
    return;
  }

  fiturState.keranjang = bersihkanKeranjang(bacaStorage(CONFIG.storageKeys.keranjang, []));
  fiturState.riwayat = bersihkanRiwayat(bacaStorage(CONFIG.storageKeys.riwayat, []));

  renderProdukFitur();
  renderKeranjang();
  renderRiwayat();

  daftarProduk.addEventListener("click", function (e) {
    const tombol = e.target.closest('[data-aksi="tambah"]');
    if (tombol) {
      tambahKeKeranjang(tombol.getAttribute("data-id"));
    }
  });

  isiKeranjang.addEventListener("click", function (e) {
    const tombol = e.target.closest("[data-aksi]");
    if (!tombol || tombol.disabled) {
      return;
    }
    const id = tombol.getAttribute("data-id");
    const aksi = tombol.getAttribute("data-aksi");
    if (aksi === "plus") {
      ubahJumlah(id, 1);
    } else if (aksi === "kurang") {
      ubahJumlah(id, -1);
    } else if (aksi === "hapus") {
      hapusDariKeranjang(id);
    }
  });

  document.getElementById("btn-simpan").addEventListener("click", hitungDanSimpan);
  document.getElementById("btn-kosongkan").addEventListener("click", kosongkanKeranjang);
  document.getElementById("hapus-riwayat").addEventListener("click", hapusRiwayat);
}

/* =========================================================
   KONTAK: Validasi form inline + pesan terkirim localStorage
   ========================================================= */
const BATAS_PESAN_TERSIMPAN = 50;
const MAKS_PESAN = 500;

const kontakState = {
  pesan: []
};

function cekNama(nilai) {
  const aturan = CONFIG.validasi;
  if (nilai === "") {
    return "Nama wajib diisi.";
  }
  if (nilai.length < aturan.minNama) {
    return "Nama minimal " + aturan.minNama + " karakter.";
  }
  return "";
}

function cekKontak(nilai) {
  const aturan = CONFIG.validasi;
  if (nilai === "") {
    return "Nomor WhatsApp wajib diisi.";
  }
  if (!/^\d+$/.test(nilai)) {
    return "Nomor WhatsApp hanya boleh berisi angka, tanpa spasi, tanda hubung, atau tanda +.";
  }
  if (nilai.indexOf(aturan.prefixWA) !== 0) {
    return "Nomor WhatsApp harus diawali " + aturan.prefixWA + ". Contoh: 081234567890.";
  }
  if (nilai.length < aturan.minDigitWA) {
    return "Nomor WhatsApp minimal " + aturan.minDigitWA + " digit angka. Saat ini baru " + nilai.length + " digit.";
  }
  if (nilai.length > aturan.maxDigitWA) {
    return "Nomor WhatsApp maksimal " + aturan.maxDigitWA + " digit angka.";
  }
  return "";
}

function cekPesan(nilai) {
  const aturan = CONFIG.validasi;
  if (nilai === "") {
    return "Pesan wajib diisi.";
  }
  if (nilai.length < aturan.minPesan) {
    return "Pesan minimal " + aturan.minPesan + " karakter. Saat ini baru " + nilai.length + " karakter.";
  }
  if (nilai.length > MAKS_PESAN) {
    return "Pesan maksimal " + MAKS_PESAN + " karakter.";
  }
  return "";
}

const ATURAN_KONTAK = [
  { id: "nama", cek: cekNama },
  { id: "kontak", cek: cekKontak },
  { id: "pesan", cek: cekPesan }
];

function aturError(id, teks) {
  const input = document.getElementById(id);
  const error = document.getElementById("error-" + id);
  const salah = teks !== "";

  error.textContent = teks;
  error.classList.toggle("is-visible", salah);
  input.classList.toggle("is-invalid", salah);
  if (salah) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

function validasiSatu(aturan) {
  const input = document.getElementById(aturan.id);
  const teks = aturan.cek(input.value.trim());
  aturError(aturan.id, teks);
  return teks === "";
}

function renderPesan() {
  const wadah = document.getElementById("isi-pesan");

  if (kontakState.pesan.length === 0) {
    wadah.innerHTML = '<p class="empty-state">Belum ada pesan terkirim. Pesan Anda akan tampil di sini setelah dikirim.</p>';
    return;
  }

  wadah.innerHTML =
    '<ul class="message-list">' +
    kontakState.pesan.map(function (m) {
      return (
        '<li class="message-item">' +
        "<header><strong>" + escapeHTML(m.nama) + "</strong>" +
        '<span class="message-contact">WhatsApp: ' + escapeHTML(m.kontak) + "</span>" +
        '<time datetime="' + escapeHTML(m.waktu) + '">' + escapeHTML(formatWaktu(m.waktu)) + "</time></header>" +
        "<p>" + escapeHTML(m.pesan) + "</p>" +
        "</li>"
      );
    }).join("") +
    "</ul>";
}

function kirimPesan(form) {
  const status = document.getElementById("status-form");
  const hasil = ATURAN_KONTAK.map(validasiSatu);
  const pertamaSalah = hasil.indexOf(false);

  if (pertamaSalah !== -1) {
    sembunyikanStatus(status);
    document.getElementById(ATURAN_KONTAK[pertamaSalah].id).focus();
    return;
  }

  const entri = {
    id: Date.now(),
    nama: document.getElementById("nama").value.trim(),
    kontak: document.getElementById("kontak").value.trim(),
    pesan: document.getElementById("pesan").value.trim(),
    waktu: new Date().toISOString()
  };

  kontakState.pesan.unshift(entri);
  kontakState.pesan = kontakState.pesan.slice(0, BATAS_PESAN_TERSIMPAN);
  const berhasil = tulisStorage(CONFIG.storageKeys.pesan, kontakState.pesan);

  form.reset();
  ATURAN_KONTAK.forEach(function (a) {
    aturError(a.id, "");
  });
  renderPesan();

  tampilkanStatus(
    status,
    "Terima kasih, " + entri.nama + "! Pesan Anda berhasil dikirim." +
      (berhasil ? "" : " Namun pesan tidak dapat disimpan permanen di peramban ini.")
  );
  status.focus();
}

function bersihkanPesan(data) {
  return data.filter(function (m) {
    return m && typeof m.nama === "string" && typeof m.kontak === "string" && typeof m.pesan === "string" && m.waktu;
  });
}

function initKontak() {
  const form = document.getElementById("form-kontak");
  if (!form || !document.getElementById("isi-pesan")) {
    return;
  }

  kontakState.pesan = bersihkanPesan(bacaStorage(CONFIG.storageKeys.pesan, []));
  renderPesan();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    kirimPesan(form);
  });

  ATURAN_KONTAK.forEach(function (aturan) {
    const input = document.getElementById(aturan.id);

    input.addEventListener("blur", function () {
      if (input.value.trim() !== "" || input.classList.contains("is-invalid")) {
        validasiSatu(aturan);
      }
    });

    input.addEventListener("input", function () {
      sembunyikanStatus(document.getElementById("status-form"));
      if (input.classList.contains("is-invalid")) {
        validasiSatu(aturan);
      }
    });
  });
}

/* ---------- Mulai ---------- */
document.addEventListener("DOMContentLoaded", function () {
  initGaleri();
  initFitur();
  initKontak();
  aktifkanRevealBaru(document);
});
