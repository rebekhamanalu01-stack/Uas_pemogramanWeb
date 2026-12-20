"use strict";

/* =========================================================
   Chika Cake and Bakery - Skrip bersama (dimuat di semua halaman)
   Isi: isi data dari CONFIG, menu hamburger, animasi .reveal,
   render produk unggulan, tahun otomatis di footer, mode gelap.
   Bergantung pada data/data.js (dimuat lebih dulu).
   ========================================================= */

/* ---------- Isi teks/tautan dari CONFIG ---------- */
function isiKonfigurasi() {
  if (typeof CONFIG === "undefined") {
    return;
  }

  document.querySelectorAll("[data-config]").forEach(function (el) {
    const kunci = el.getAttribute("data-config");
    if (CONFIG[kunci] !== undefined) {
      el.textContent = CONFIG[kunci];
    }
  });

  document.querySelectorAll("[data-config-href]").forEach(function (el) {
    const kunci = el.getAttribute("data-config-href");
    const nilai = CONFIG[kunci];
    if (nilai === undefined) {
      return;
    }
    if (kunci === "telepon") {
      el.setAttribute("href", "tel:" + String(nilai).replace(/[^\d+]/g, ""));
    } else if (kunci === "email") {
      el.setAttribute("href", "mailto:" + nilai);
    } else {
      el.setAttribute("href", nilai);
    }
  });
}

/* ---------- Menu hamburger ---------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) {
    return;
  }

  function setOpen(buka) {
    menu.classList.toggle("is-open", buka);
    toggle.setAttribute("aria-expanded", buka ? "true" : "false");
    toggle.setAttribute("aria-label", buka ? "Tutup menu navigasi" : "Buka menu navigasi");
  }

  function isOpen() {
    return menu.classList.contains("is-open");
  }

  toggle.addEventListener("click", function () {
    setOpen(!isOpen());
  });

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (isOpen() && !e.target.closest(".nav-bar")) {
      setOpen(false);
    }
  });

  const desktop = window.matchMedia("(min-width: 960px)");
  function saatUkuranBerubah(e) {
    if (e.matches) {
      setOpen(false);
    }
  }
  if (desktop.addEventListener) {
    desktop.addEventListener("change", saatUkuranBerubah);
  } else {
    desktop.addListener(saatUkuranBerubah);
  }
}

/* ---------- Animasi muncul saat di-scroll ---------- */
let revealObserver = null;

function observeReveal(root) {
  const area = root || document;
  const daftar = area.querySelectorAll(".reveal:not(.is-visible)");

  daftar.forEach(function (el) {
    if (revealObserver) {
      revealObserver.observe(el);
    } else {
      el.classList.add("is-visible");
    }
  });
}

function initReveal() {
  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    /* Amati elemen .reveal yang dirender belakangan oleh skrip lain. */
    if ("MutationObserver" in window) {
      new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          m.addedNodes.forEach(function (node) {
            if (node.nodeType !== 1) {
              return;
            }
            if (node.matches(".reveal")) {
              observeReveal(node.parentNode);
            } else if (node.querySelector(".reveal")) {
              observeReveal(node);
            }
          });
        });
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  observeReveal(document);
}

/* ---------- Produk unggulan di beranda ---------- */
function renderProdukUnggulan() {
  const wadah = document.getElementById("produk-unggulan");
  if (!wadah || typeof getProdukUnggulan !== "function" || typeof buatKartuProduk !== "function") {
    return;
  }

  wadah.innerHTML = getProdukUnggulan().map(buatKartuProduk).join("");
  observeReveal(wadah);
}

/* ---------- Tahun otomatis di footer ---------- */
function isiTahun() {
  document.querySelectorAll("[data-tahun]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Mode gelap / terang (disimpan di localStorage) ---------- */
const KUNCI_TEMA = "chika_tema";

function bacaTema() {
  try {
    const t = window.localStorage.getItem(KUNCI_TEMA);
    return t === "dark" || t === "light" ? t : null;
  } catch (e) {
    return null;
  }
}

function simpanTema(tema) {
  try {
    window.localStorage.setItem(KUNCI_TEMA, tema);
  } catch (e) {
    /* localStorage tidak tersedia: tema tetap berlaku untuk halaman ini. */
  }
}

function terapkanTema(tema) {
  document.documentElement.setAttribute("data-theme", tema);
  const gelap = tema === "dark";

  document.querySelectorAll(".theme-toggle").forEach(function (tombol) {
    tombol.setAttribute("aria-pressed", gelap ? "true" : "false");
    tombol.setAttribute("aria-label", gelap ? "Aktifkan mode terang" : "Aktifkan mode gelap");
    const label = tombol.querySelector(".theme-label");
    if (label) {
      label.textContent = gelap ? "Mode Terang" : "Mode Gelap";
    }
  });
}

function initTema() {
  const tombol = document.querySelector(".theme-toggle");
  const awal = document.documentElement.getAttribute("data-theme") || bacaTema() || "light";
  terapkanTema(awal);

  if (!tombol) {
    return;
  }

  tombol.addEventListener("click", function () {
    const baru = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    terapkanTema(baru);
    simpanTema(baru);
  });
}

/* ---------- Mulai ---------- */
document.addEventListener("DOMContentLoaded", function () {
  isiKonfigurasi();
  initTema();
  initNav();
  initReveal();
  renderProdukUnggulan();
  isiTahun();
});
