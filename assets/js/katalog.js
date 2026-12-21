"use strict";



const katalogState = {
  kata: "",
  kategori: "Semua"
};


function renderKatalog() {
  const grid = document.getElementById("katalog-grid");
  const info = document.getElementById("info-hasil");
  if (!grid) {
    return;
  }

  const kata = katalogState.kata.trim().toLowerCase();
  const hasil = PRODUK.filter(function (p) {
    const cocokKategori = katalogState.kategori === "Semua" || p.kategori === katalogState.kategori;
    const teks = (p.nama + " " + p.ringkas + " " + p.deskripsi).toLowerCase();
    return cocokKategori && (kata === "" || teks.indexOf(kata) !== -1);
  });

  if (hasil.length === 0) {
    grid.innerHTML = '<p class="empty-state">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</p>';
  } else {
    grid.innerHTML = hasil.map(buatKartuProduk).join("");
  }
  if (info) {
    info.textContent = "Menampilkan " + hasil.length + " dari " + PRODUK.length + " produk.";
  }
}

function renderFilterKategori() {
  const wadah = document.getElementById("filter-kategori");
  if (!wadah) {
    return;
  }
  wadah.innerHTML = "";
  ["Semua"].concat(KATEGORI).forEach(function (nama) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "chip";
    tombol.textContent = nama;
    tombol.setAttribute("aria-pressed", nama === katalogState.kategori ? "true" : "false");
    tombol.addEventListener("click", function () {
      katalogState.kategori = nama;
      wadah.querySelectorAll(".chip").forEach(function (c) {
        c.setAttribute("aria-pressed", c === tombol ? "true" : "false");
      });
      renderKatalog();
    });
    wadah.appendChild(tombol);
  });
}

function initKatalog() {
  const form = document.getElementById("form-katalog");
  const input = document.getElementById("cari-produk");
  if (!form || !input) {
    return;
  }
  renderFilterKategori();
  renderKatalog();
  input.addEventListener("input", function () {
    katalogState.kata = input.value;
    renderKatalog();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
  });
}

/* ---------- Detail produk ---------- */
function tambahDariDetail(id, tombol, status) {
  let data = [];
  try {
    data = JSON.parse(window.localStorage.getItem(CONFIG.storageKeys.keranjang) || "[]");
    if (!Array.isArray(data)) {
      data = [];
    }
  } catch (err) {
    data = [];
  }
  const ada = data.find(function (it) {
    return Number(it.id) === Number(id);
  });
  if (ada) {
    ada.jumlah = Math.min(99, Number(ada.jumlah) + 1);
  } else {
    data.push({ id: Number(id), jumlah: 1 });
  }
  let berhasil = true;
  try {
    window.localStorage.setItem(CONFIG.storageKeys.keranjang, JSON.stringify(data));
  } catch (err) {
    berhasil = false;
  }
  status.textContent = berhasil
    ? "Ditambahkan ke keranjang."
    : "Penyimpanan peramban tidak tersedia, keranjang tidak tersimpan.";
}

function initDetail() {
  const wadah = document.getElementById("detail-produk");
  if (!wadah) {
    return;
  }
  const id = new URLSearchParams(window.location.search).get("id");
  const p = getProdukById(id);

  if (!p) {
    wadah.innerHTML =
      '<div class="empty-state"><h1>Produk tidak ditemukan</h1>' +
      '<p>Produk yang Anda cari tidak ada atau sudah tidak tersedia.</p>' +
      '<a class="btn btn-primary" href="katalog.html">Kembali ke Katalog</a></div>';
    return;
  }

  document.title = p.nama + " | Chika Cake & Bakery";
  const crumb = document.getElementById("breadcrumb-nama");
  if (crumb) {
    crumb.textContent = p.nama;
  }

  const bahan = p.bahan.map(function (b) {
    return "<li>" + escapeHTML(b) + "</li>";
  }).join("");

  wadah.innerHTML =
    '<div class="detail">' +
    '<div class="detail-media"><img src="' + fotoSrc(p.foto) + '" alt="' + escapeHTML(p.alt) + '" width="800" height="800"></div>' +
    '<div class="detail-info">' +
    '<span class="badge">' + escapeHTML(p.kategori) + "</span>" +
    "<h1>" + escapeHTML(p.nama) + "</h1>" +
    '<span class="price">' + formatRupiah(p.harga) + "</span>" +
    "<p>" + escapeHTML(p.deskripsi) + "</p>" +
    '<dl class="detail-meta">' +
    "<div><dt>Porsi</dt><dd>" + escapeHTML(p.porsi) + "</dd></div>" +
    "<div><dt>Ketahanan</dt><dd>" + escapeHTML(p.ketahanan) + "</dd></div>" +
    "</dl>" +
    "<h2>Bahan Utama</h2>" +
    '<ul class="ingredient-list">' + bahan + "</ul>" +
    '<div class="detail-actions">' +
    '<a class="btn btn-primary" id="btn-wa" href="' + buatLinkWA(pesanWAProduk(p)) + '" target="_blank" rel="noopener">Pesan via WhatsApp</a>' +
    '<button class="btn btn-outline" type="button" id="btn-tambah">Tambah ke Keranjang</button>' +
    '<a class="btn btn-outline" href="katalog.html">Kembali ke Katalog</a>' +
    "</div>" +
    '<p class="result-info" id="status-detail" role="status" aria-live="polite"></p>' +
    "</div></div>";

  document.getElementById("btn-tambah").addEventListener("click", function () {
    tambahDariDetail(p.id, this, document.getElementById("status-detail"));
  });

  const terkait = getProdukTerkait(p.id, 3);
  const bagian = document.getElementById("bagian-terkait");
  const grid = document.getElementById("produk-terkait");
  if (bagian && grid && terkait.length) {
    grid.innerHTML = terkait.map(buatKartuProduk).join("");
    bagian.hidden = false;
  }
}
document.addEventListener("DOMContentLoaded", function () {
  initKatalog();
  initDetail();
});
