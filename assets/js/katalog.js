"use strict";

/* =========================================================
   Chika Cake and Bakery - Katalog, pencarian, filter, detail
   Dipakai di katalog.html dan detail.html.
   Bergantung pada data/data.js dan assets/js/main.js (dimuat lebih dulu).
   ========================================================= */

const KATALOG_SEMUA = "Semua";

const katalogState = {
  kata: "",
  kategori: KATALOG_SEMUA
};

/* ---------- Fungsi bantu ---------- */
function normalisasiTeks(teks) {
  return String(teks)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function aktifkanReveal(wadah) {
  if (typeof observeReveal === "function") {
    observeReveal(wadah);
    return;
  }
  wadah.querySelectorAll(".reveal").forEach(function (el) {
    el.classList.add("is-visible");
  });
}

function cocokProduk(produk, kata, kategori) {
  if (kategori !== KATALOG_SEMUA && produk.kategori !== kategori) {
    return false;
  }
  if (!kata) {
    return true;
  }
  const gudang = normalisasiTeks(
    [produk.nama, produk.kategori, produk.ringkas, produk.deskripsi, produk.bahan.join(" ")].join(" ")
  );
  return kata.split(" ").every(function (potongan) {
    return gudang.indexOf(potongan) !== -1;
  });
}

function ambilProdukTersaring() {
  const kata = normalisasiTeks(katalogState.kata);
  return PRODUK.filter(function (produk) {
    return cocokProduk(produk, kata, katalogState.kategori);
  });
}

/* ---------- Katalog: sinkron dengan URL ---------- */
function bacaParameterAwal() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  const kategori = params.get("kategori");

  if (q) {
    katalogState.kata = q.slice(0, 100);
  }
  if (kategori && KATEGORI.indexOf(kategori) !== -1) {
    katalogState.kategori = kategori;
  }
}

function simpanKeUrl() {
  if (!window.history || typeof window.history.replaceState !== "function") {
    return;
  }
  const params = new URLSearchParams();
  const kata = katalogState.kata.trim();

  if (kata) {
    params.set("q", kata);
  }
  if (katalogState.kategori !== KATALOG_SEMUA) {
    params.set("kategori", katalogState.kategori);
  }

  const query = params.toString();
  try {
    window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : ""));
  } catch (err) {
    /* Pada beberapa peramban/mode file:// pembaruan URL ditolak; abaikan. */
  }
}

/* ---------- Katalog: tampilan ---------- */
function renderFilter() {
  const wadah = document.getElementById("filter-kategori");
  if (!wadah) {
    return;
  }

  wadah.innerHTML = [KATALOG_SEMUA].concat(KATEGORI).map(function (nama) {
    const aktif = nama === katalogState.kategori;
    return (
      '<button type="button" class="chip' + (aktif ? " is-active" : "") + '" ' +
      'data-kategori="' + escapeHTML(nama) + '" ' +
      'aria-pressed="' + (aktif ? "true" : "false") + '">' +
      escapeHTML(nama) + "</button>"
    );
  }).join("");
}

function perbaruiChip() {
  document.querySelectorAll("#filter-kategori .chip").forEach(function (tombol) {
    const aktif = tombol.getAttribute("data-kategori") === katalogState.kategori;
    tombol.classList.toggle("is-active", aktif);
    tombol.setAttribute("aria-pressed", aktif ? "true" : "false");
  });
}

function buatPesanKosong() {
  const kata = katalogState.kata.trim();
  const kategori = katalogState.kategori;
  let kalimat = "Maaf, kami belum menemukan produk";

  if (kata) {
    kalimat += ' untuk kata kunci "' + escapeHTML(kata) + '"';
  }
  if (kategori !== KATALOG_SEMUA) {
    kalimat += " pada kategori " + escapeHTML(kategori);
  }
  kalimat += ".";

  return (
    '<div class="empty-state">' +
    "<h3>Produk belum ditemukan</h3>" +
    "<p>" + kalimat + " Coba periksa ejaan, gunakan kata kunci yang lebih singkat, atau pilih kategori lain.</p>" +
    '<button type="button" class="btn btn-primary" data-aksi="reset">Tampilkan Semua Produk</button>' +
    "</div>"
  );
}

function perbaruiInfoHasil(jumlah) {
  const info = document.getElementById("info-hasil");
  if (!info) {
    return;
  }

  const kata = katalogState.kata.trim();
  const kategori = katalogState.kategori;

  if (jumlah === 0) {
    info.textContent = "Tidak ada produk yang cocok dengan pencarian Anda.";
    return;
  }
  if (!kata && kategori === KATALOG_SEMUA) {
    info.textContent = "Menampilkan semua " + jumlah + " produk.";
    return;
  }

  let teks = "Menampilkan " + jumlah + " dari " + PRODUK.length + " produk";
  if (kata) {
    teks += ' untuk "' + kata + '"';
  }
  if (kategori !== KATALOG_SEMUA) {
    teks += " pada kategori " + kategori;
  }
  info.textContent = teks + ".";
}

function renderKatalog() {
  const grid = document.getElementById("katalog-grid");
  if (!grid) {
    return;
  }

  const hasil = ambilProdukTersaring();

  if (hasil.length === 0) {
    grid.innerHTML = buatPesanKosong();
  } else {
    grid.innerHTML = hasil.map(buatKartuProduk).join("");
    aktifkanReveal(grid);
  }

  perbaruiInfoHasil(hasil.length);
}

function resetKatalog() {
  const input = document.getElementById("cari-produk");

  katalogState.kata = "";
  katalogState.kategori = KATALOG_SEMUA;
  if (input) {
    input.value = "";
    input.focus();
  }
  perbaruiChip();
  renderKatalog();
  simpanKeUrl();
}

function initKatalog() {
  const grid = document.getElementById("katalog-grid");
  const input = document.getElementById("cari-produk");
  const filter = document.getElementById("filter-kategori");
  const form = document.getElementById("form-katalog");

  if (!grid || !input || !filter) {
    return;
  }

  bacaParameterAwal();
  input.value = katalogState.kata;
  renderFilter();
  renderKatalog();

  input.addEventListener("input", function () {
    katalogState.kata = input.value;
    renderKatalog();
    simpanKeUrl();
  });

  filter.addEventListener("click", function (e) {
    const tombol = e.target.closest(".chip");
    if (!tombol) {
      return;
    }
    katalogState.kategori = tombol.getAttribute("data-kategori");
    perbaruiChip();
    renderKatalog();
    simpanKeUrl();
  });

  grid.addEventListener("click", function (e) {
    if (e.target.closest('[data-aksi="reset"]')) {
      resetKatalog();
    }
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  }
}

/* ---------- Detail produk ---------- */
function bacaIdProduk() {
  const params = new URLSearchParams(window.location.search);
  const mentah = (params.get("id") || "").trim();
  return /^\d+$/.test(mentah) ? mentah : "";
}

function aturJudulHalaman(judul, deskripsi) {
  document.title = judul + " | " + CONFIG.namaToko;
  const meta = document.querySelector('meta[name="description"]');
  if (meta && deskripsi) {
    meta.setAttribute("content", deskripsi);
  }
}

function renderTidakDitemukan(wadah) {
  aturJudulHalaman("Produk tidak ditemukan", "Produk yang Anda cari tidak ditemukan di katalog Chika Cake and Bakery.");

  const crumb = document.getElementById("breadcrumb-nama");
  if (crumb) {
    crumb.textContent = "Produk tidak ditemukan";
    crumb.setAttribute("aria-current", "page");
  }

  wadah.innerHTML =
    '<div class="empty-state">' +
    "<h1>Produk tidak ditemukan</h1>" +
    "<p>Maaf, produk yang Anda cari tidak tersedia atau tautannya sudah tidak berlaku. Silakan kembali ke katalog untuk melihat produk Chika lainnya.</p>" +
    '<a class="btn btn-primary" href="katalog.html">Kembali ke Katalog</a>' +
    "</div>";
}

function renderDetail(wadah, produk) {
  aturJudulHalaman(produk.nama, produk.ringkas);

  const crumb = document.getElementById("breadcrumb-nama");
  if (crumb) {
    crumb.textContent = produk.nama;
    crumb.setAttribute("aria-current", "page");
  }

  const bahan = produk.bahan.map(function (item) {
    return "<li>" + escapeHTML(item) + "</li>";
  }).join("");

  wadah.innerHTML =
    '<article class="detail">' +
    '<div class="detail-media reveal">' +
    '<img src="' + fotoSrc(produk.foto) + '" alt="' + escapeHTML(produk.alt) + '" width="800" height="800">' +
    "</div>" +
    '<div class="detail-info reveal">' +
    '<span class="badge">' + escapeHTML(produk.kategori) + "</span>" +
    "<h1>" + escapeHTML(produk.nama) + "</h1>" +
    '<span class="price">' + formatRupiah(produk.harga) + "</span>" +
    "<p>" + escapeHTML(produk.deskripsi) + "</p>" +
    "<h2>Komposisi</h2>" +
    '<ul class="ingredient-list">' + bahan + "</ul>" +
    '<dl class="detail-meta">' +
    "<div><dt>Kategori</dt><dd>" + escapeHTML(produk.kategori) + "</dd></div>" +
    "<div><dt>Porsi</dt><dd>" + escapeHTML(produk.porsi) + "</dd></div>" +
    "<div><dt>Ketahanan</dt><dd>" + escapeHTML(produk.ketahanan) + "</dd></div>" +
    "</dl>" +
    '<div class="detail-actions">' +
    '<a class="btn btn-primary" href="katalog.html">Kembali ke Katalog</a>' +
    "</div>" +
    "</div>" +
    "</article>";

  aktifkanReveal(wadah);
}

function renderTerkait(produk) {
  const bagian = document.getElementById("bagian-terkait");
  const grid = document.getElementById("produk-terkait");
  if (!bagian || !grid) {
    return;
  }

  const terkait = getProdukTerkait(produk.id, 3);
  if (terkait.length === 0) {
    bagian.hidden = true;
    return;
  }

  grid.innerHTML = terkait.map(buatKartuProduk).join("");
  bagian.hidden = false;
  aktifkanReveal(bagian);
}

function initDetail() {
  const wadah = document.getElementById("detail-produk");
  if (!wadah) {
    return;
  }

  const id = bacaIdProduk();
  const produk = id ? getProdukById(id) : null;

  if (!produk) {
    renderTidakDitemukan(wadah);
    return;
  }

  renderDetail(wadah, produk);
  renderTerkait(produk);
}

/* ---------- Mulai ---------- */
document.addEventListener("DOMContentLoaded", function () {
  initKatalog();
  initDetail();
});
