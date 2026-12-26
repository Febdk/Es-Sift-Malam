/* ==========================================================================
   Es Emoon — Marketplace & Direct WhatsApp QRIS Logic
   Untuk menambah/mengubah menu & harga, edit langsung array PRODUCTS di bawah.
   Untuk mengubah QRIS Statis, Nama Toko & No WA Admin, edit file config.js.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.APP_CONFIG || {};
  var STORE_NAME = cfg.BRAND_NAME || "Es Emoon";
  var OWNER_WA = String(cfg.OWNER_WA || "6285291619898").replace(/\D/g, "");
  var STATIC_QRIS = String(cfg.STATIC_QRIS || "").trim();

  /* ---------- DAFTAR MENU (edit / tambah di sini, ganti URL foto di `image`) ---------- */
  var IMG_BATU = "https://plus.unsplash.com/premium_photo-1692670296309-647dc4751c27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  var IMG_GOODDAY = "https://down-id.img.susercontent.com/file/2f859ecb38b836da4ad599415fa21a38";
  var IMG_SIRUP = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvvQBunQTY63VkohvBQojcIQvb7qxm3FHw5VuWUJW5Mw&s=10";
  var IMG_KARAMPUL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo5l766ZeQrIgg57muZKrIg0aQWBzCxPpK76up0ws5PA&s=10";
  var IMG_JERUK = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoGg5Xa8eunPzARFp4fDc_pVvAF7rZgGR7X0o6NHlPmg&s";
  var IMG_NESCAFE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIPCLbVGRTgw1MXBIwg2Sak0fLm_pZIh8-0TsYqNCo8w&s=10";
  var IMG_TEH_TARIK = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnX-uKgr-HDpYNXJEEH3DkYjLi8PsrwRg0r6PAqyVavw&s=10";
  var IMG_SUSU_BUBUK = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp71SvvqkXdYIzan7kJ6erlrEl8qfuTZdzJiXLx0LAMQ&s=10";
  var IMG_SUSU_SKM = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX863YS_iVa_haLSPt6MYBZokLWy3E8DpsAc6gOvHC5Q&s=10";
  var IMG_Josu = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQblHX9Ixs8vDqAMvBl2J1QVEdjTFy3K17d1TX6CLCVng&s=10";
  var IMG_Milo = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrVSKN5p0pHNgwPIesKfr5e96dPHoFet7IQvxRKGZptw&s=10";
  var IMG_Bang_Bang = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT24ZsHsSzMBF2XVaTQLW_sebpmx9Ynranr1_xYwH5BYw&s=10";
  var IMG_KOPI = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThmJqPZlRqCbEGdhjrzC_OVdVcWrKNK7zgFIGi4gmzrA&s=10";
  var IMG_KuSU = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ11mUwm8FgJPVoSCvcuDuEiLY8B7WKYpF9SlmJI6Blag&s=10";
  var IMG_TEH = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3-RK_MRoi2W3rZ6MsyzbcEBZKNEBAwJXS9AW8_i9brw&s=10";
  var IMG_CAMPUR = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGCFSbLJhxtHq-wM5fK4L0xkQxyNnNUt4xNMp-aFD3Nw&s=10";
  var IMG_AIR_Aqua = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvP18PX29BHNCBDTOqjyEGx1ifu2WOg4QCWX2Aon1gyw&s=10";
  var IMG_AIR_LeMineral = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRylDVi1P-JcQ-4gQmQYG7cC5nPicsEtG79XubWgP-VLg&s";
  var IMG_RotSisir = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGN1mr8zX1f2T7MDMERz0qCoixwlFdOTIhRNOTPYGC7g&s=10";
  var IMG_RotiAoka = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcResE_HF47B5TMUEhuta0r7xOB2QiKm-Sjc0ymbuj3BGw&s=10";
  var IMG_RotiBonita = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSFXU_tZCjDTj0yAyrQq03BdoD7YwrRLviLMpulXL2Xg&s=10";
  var IMG_RotiAbon = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5fPZ7USkMVu2LzJ4b2MhNscd-YUZVSxEjWi85QC9u-w&s=10";
  var IMG_BrowniesKu = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvdB5-3o7MbrHfVxffXmO5tgaZTMzrZI4h5o1DTygT7A&s=10";
  var IMG_Biskitop = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxn_7KWYM12EwmxmyhdXckr1tO1bxzMBdXzWqZ9U0cTQ&s";
  var IMG_Nabati = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTIMHs_IzD9TxdYmTNqeSrmSMhB0nT_pgYyA43Ao-3VA&s";
  var IMG_Kacangtelor = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUCWccJX6KVJDdB-sJoLla57fYMXS2XLSqwN0lRZU2gQ&s=10";
  var IMG_Marneg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKhp9qsKhfNpX3UwbI8ND623rHkNx2zw71ZmPkQL67Ww&s=10";
  var IMG_KripikTelo = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQyhnBcOxbVI_rsSFLBAAFrc9on8GcbqWUq-xQFpqmYA&s=10";
  var IMG_KripikSingkong = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAIqAgzMDEeAAv9MoAzV1GGozsD-oBO1qAGonXm859WA&s=10";
  var IMG_KrupukUdang = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWcQ9gvmpiRWmzngrafK9q_8hyqQwLR_aemb2xGJafrA&s=10";
  var IMG_KrupukOranye = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT19mG9Dbblccsdb16_xo9Vrm9KyHz3chyNjulEE75W8w&s=10";
  var IMG_Lanteng = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSClzvcxp-WALY4Hp2zQDU5bEdyQjaToz0K9bjHvPL81A&s=10";
  

  var PRODUCTS = [
    // 1. Kategori: Minuman (Seduhan & Es)
    { id: "jeruk", category: "Minuman", name: "Jeruk", price: 5000, variants: ["Es", "Anget"], image: IMG_JERUK, icon: "🍊", thumb: "thumb-orange" },
    { id: "teh", category: "Minuman", name: "Teh", price: 4000, variants: ["Es", "Anget"], image: IMG_TEH, icon: "🍵", thumb: "thumb-yellow" },
    { id: "teh-karampul", category: "Minuman", name: "Teh Karampul", price: 4500, variants: ["Es", "Anget"], image: IMG_KARAMPUL, icon: "🍋", thumb: "thumb-fuchsia" },
    { id: "es-teh-tarik", category: "Minuman", name: "Es Teh Tarik", price: 5000, image: IMG_TEH_TARIK, icon: "🧋", thumb: "thumb-warm" },
    { id: "es-sirup", category: "Minuman", name: "Es Sirup", price: 5000, image: IMG_SIRUP, icon: "🍧", thumb: "thumb-rose" },
    { id: "es-campur", category: "Minuman", name: "Es Campur", price: 6000, image: IMG_CAMPUR, icon: "🍨", thumb: "thumb-rose" },
    { id: "goodday", category: "Minuman", name: "Good Day", price: 5000, variants: ["Es", "Anget"], image: IMG_GOODDAY, icon: "🥤", thumb: "thumb-amber" },
    { id: "nescafe", category: "Minuman", name: "Nescafe (3in1 / Double)", price: 5500, variants: ["Es", "Anget"], image: IMG_NESCAFE, icon: "☕", thumb: "thumb-coffee" },
    { id: "kopi-hitam", category: "Minuman", name: "Kopi Hitam", price: 4000, variants: ["Es", "Anget"], image: IMG_KOPI, icon: "☕", thumb: "thumb-stone" },
    { id: "abc-klepon", category: "Minuman", name: "ABC Klepon", price: 5000, variants: ["Es", "Anget"], image: IMG_TEH_TARIK, icon: "🍡", thumb: "thumb-emerald" },
    { id: "beng-beng", category: "Minuman", name: "Beng-Beng", price: 5500, variants: ["Es", "Anget"], image: IMG_Bang_Bang, icon: "🍫", thumb: "thumb-amber" },
    { id: "es-milo", category: "Minuman", name: "Es Milo", price: 6000, image: IMG_Milo, icon: "🍫", thumb: "thumb-stone" },
    { id: "susu-skm", category: "Minuman", name: "Susu Kental Manis (SKM)", price: 6000, variants: ["Es", "Anget"], image: IMG_SUSU_SKM, icon: "🥛", thumb: "thumb-blue" },
    { id: "es-susu-putih", category: "Minuman", name: "Es Susu Bubuk Putih", price: 5000, image: IMG_SUSU_BUBUK, icon: "🥛", thumb: "thumb-blue" },
    { id: "es-susu-coklat", category: "Minuman", name: "Es Susu Bubuk Coklat", price: 5000, image: IMG_SUSU_BUBUK, icon: "🍫", thumb: "thumb-stone" },
    { id: "es-kuku-bima", category: "Minuman", name: "Es Kuku Bima", price: 5000, image: IMG_KuSU , icon: "🍇", thumb: "thumb-fuchsia" },
    { id: "es-josu", category: "Minuman", name: "Es Josu (Extra Joss Susu)", price: 7000, image: IMG_Josu, icon: "⚡", thumb: "thumb-yellow" },
    { id: "es-batu", category: "Minuman", name: "Es Batu", price: 1000, image: IMG_BATU, icon: "🧊", thumb: "thumb-sky" },

    // 2. Kategori: Air Mineral / Botolan
    { id: "aqua-kecil", category: "Air Mineral", name: "Aqua Kecil", price: 3000, image: IMG_AIR_Aqua, icon: "💧", thumb: "thumb-cyan" },
    { id: "aqua-besar", category: "Air Mineral", name: "Aqua Besar", price: 6000, image: IMG_AIR_Aqua, icon: "🧴", thumb: "thumb-aqua" },
    { id: "le-minerale", category: "Air Mineral", name: "Le Minerale", price: 3000, image: IMG_AIR_LeMineral, icon: "💧", thumb: "thumb-cyan" },

    // 3. Kategori: Roti & Jajanan
    { id: "roti-sisir", category: "Roti & Jajanan", name: "Roti Sisir", price: 2500, image: IMG_RotSisir, icon: "🍞", thumb: "thumb-orange" },
    { id: "roti-aoka", category: "Roti & Jajanan", name: "Roti Aoka", price: 2500, image: IMG_RotiAoka, icon: "🥐", thumb: "thumb-amber" },
    { id: "roti-abon", category: "Roti & Jajanan", name: "Roti Abon", price: 3000, image: IMG_RotiAbon, icon: "🥖", thumb: "thumb-warm" },
    { id: "roti-bonita", category: "Roti & Jajanan", name: "Roti Bonita", price: 2500, image: IMG_RotiBonita, icon: "🍞", thumb: "thumb-orange" },
    { id: "browniesku", category: "Roti & Jajanan", name: "BrowniesKu", price: 1000, image: IMG_BrowniesKu, icone: "🍰", thumb: "thumb-stone" },
    { id: "biskitop", category: "Roti & Jajanan", name: "Biskitop", price: 2000, image: IMG_Biskitop, icon: "🍪", thumb: "thumb-cookie" },
    { id: "nabati", category: "Roti & Jajanan", name: "Nabati", price: 2000, image: IMG_Nabati, icon: "🧇", thumb: "thumb-amber" },
    { id: "kacang-telur", category: "Roti & Jajanan", name: "Kacang Telur", price: 2000, image: IMG_Kacangtelor, icon: "🥜", thumb: "thumb-yellow" },
    { id: "keripik-singkong", category: "Roti & Jajanan", name: "Keripik Singkong", price: 2000, image: IMG_KripikSingkong, icon: "🥔", thumb: "thumb-lime" },
    { id: "telo", category: "Roti & Jajanan", name: "Telo", price: 2000, image: IMG_KripikTelo, icon: "🍠", thumb: "thumb-orange" },
    { id: "lanting", category: "Roti & Jajanan", name: "Lanting", price: 2000, image: IMG_AIR_LeMineral, icon: "🥨", thumb: "thumb-warm" },
    { id: "kerupuk-udang", category: "Roti & Jajanan", name: "Kerupuk Udang", price: 2000, image: IMG_KrupukUdang, icon: "🍘", thumb: "thumb-rose" },
    { id: "kerupuk-orange", category: "Roti & Jajanan", name: "Kerupuk Orange", price: 2000, image: IMG_KrupukOranye, icon: "🍘", thumb: "thumb-orange" },
    { id: "lanting", category: "Roti & Jajanan", name: "Lanting", price: 2000, image: IMG_Lanteng, icon: "🍘", thumb: "thumb-yellow" },
    { id: "mareneng", category: "Roti & Jajanan", name: "Mareneng (Morning/Blabug)", priice:20000, image: IMG_Marneg, icon: "🍿", thumb: "thumb-warm" }
  ];

  var CATEGORIES = ["Semua", "Minuman", "Air Mineral", "Roti & Jajanan"];

  var cart = {};
  var selectedVariant = {};
  var activeCategory = "Semua";
  var searchQuery = "";
  var toastTimer = null;

  /* ---------- Helpers ---------- */

  function $(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRp(num) {
    return "Rp" + Number(num || 0).toLocaleString("id-ID");
  }

  function showToast(msg) {
    var toast = $("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  /* ---------- QRIS Statis -> Dinamis (CRC16-CCITT) ---------- */

  function calcCRC16(str) {
    var crc = 0xFFFF;
    for (var c = 0; c < str.length; c++) {
      crc ^= str.charCodeAt(c) << 8;
      for (var i = 0; i < 8; i++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      }
    }
    return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, "0");
  }

  function convertQrisStaticToDynamic(staticQris, amount) {
    try {
      var qris = String(staticQris || "").trim();
      if (!qris) return "";

      var crcIdx = qris.lastIndexOf("6304");
      if (crcIdx !== -1) qris = qris.substring(0, crcIdx);

      qris = qris.replace("010211", "010212");
      qris = qris.replace(/54\d{2}\d+/, "");

      var nominalStr = String(Math.round(amount));
      var lengthStr = String(nominalStr.length).padStart(2, "0");
      var tag54 = "54" + lengthStr + nominalStr;

      var targetIdx = qris.indexOf("5802ID");
      if (targetIdx !== -1) {
        qris = qris.slice(0, targetIdx) + tag54 + qris.slice(targetIdx);
      } else {
        qris += tag54;
      }

      var payload = qris + "6304";
      return payload + calcCRC16(payload);
    } catch (err) {
      return staticQris;
    }
  }

  /* ---------- Render Kategori & Produk ---------- */

  function renderCategoryTabs() {
    var container = $("categoryTabs");
    container.innerHTML = CATEGORIES.map(function (cat) {
      var active = activeCategory === cat;
      return '<button type="button" class="cat-tab' + (active ? " active" : "") + '" data-cat="' + esc(cat) + '">' + esc(cat) + "</button>";
    }).join("");
  }

  function renderProducts() {
    var filtered = PRODUCTS.filter(function (p) {
      var matchCat = activeCategory === "Semua" || p.category === activeCategory;
      var matchSearch = !searchQuery ||
        p.name.toLowerCase().indexOf(searchQuery) !== -1 ||
        p.category.toLowerCase().indexOf(searchQuery) !== -1;
      return matchCat && matchSearch;
    });

    $("sectionTitle").textContent = activeCategory === "Semua" ? "Semua Produk" : activeCategory;
    $("productCount").textContent = filtered.length + " produk";

    var grid = $("productGrid");
    var emptyState = $("emptyState");

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    grid.innerHTML = filtered.map(function (item) {
      var activeVar = item.variants ? (selectedVariant[item.id] || item.variants[0]) : "";
      var cartKey = activeVar ? (item.id + "::" + activeVar) : item.id;
      var qty = cart[cartKey] || 0;
      var pillClass =
        item.category === "Minuman" ? "es" :
        item.category === "Air Mineral" ? "kemasan" : "jajanan";

      var variantHtml = item.variants
        ? '<div class="variant-switch" role="group" aria-label="Pilih suhu ' + esc(item.name) + '">' +
            item.variants.map(function (v) {
              var isSel = activeVar === v;
              var icon = v === "Es" ? "🧊" : "☕";
              return '<button type="button" class="var-btn' + (isSel ? " active" : "") + '" data-var-id="' + item.id + '" data-var="' + v + '">' + icon + " " + v + "</button>";
            }).join("") +
          "</div>"
        : "";

      var actionHtml = qty > 0
        ? '<div class="qty-control">' +
            '<button type="button" class="qty-btn minus" data-qty-id="' + cartKey + '" data-delta="-1" aria-label="Kurangi ' + esc(item.name) + '">−</button>' +
            '<span class="qty-val">' + qty + "</span>" +
            '<button type="button" class="qty-btn plus" data-qty-id="' + cartKey + '" data-delta="1" aria-label="Tambah ' + esc(item.name) + '">+</button>' +
          "</div>"
        : '<button type="button" class="btn-add" data-qty-id="' + cartKey + '" data-delta="1">+ Tambah</button>';

      var thumbHtml = item.image
        ? '<img class="product-img" src="' + esc(item.image) + '" alt="' + esc(item.name) + '" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">' +
          '<span class="product-emoji" aria-hidden="true" hidden>' + item.icon + "</span>"
        : '<span class="product-emoji" aria-hidden="true">' + item.icon + "</span>";

      return '' +
        '<article class="product-card' + (qty > 0 ? " in-cart" : "") + '">' +
          '<div class="product-thumb ' + item.thumb + '">' +
            thumbHtml +
            '<span class="cat-pill ' + pillClass + '">' + esc(item.category) + "</span>" +
          "</div>" +
          '<div class="product-body">' +
            "<div>" +
              '<h3 class="product-name">' + esc(item.name) + "</h3>" +
              '<p class="product-price">' + formatRp(item.price) + "</p>" +
              variantHtml +
            "</div>" +
            actionHtml +
          "</div>" +
        "</article>";
    }).join("");
  }

  /* ---------- Keranjang ---------- */

  function getCartSummary() {
    var totalQty = 0;
    var totalPrice = 0;
    var items = [];
    Object.keys(cart).forEach(function (cartKey) {
      var qty = cart[cartKey];
      var parts = cartKey.split("::");
      var baseId = parts[0];
      var variant = parts[1] || "";
      var product = PRODUCTS.find(function (p) { return p.id === baseId; });
      if (product && qty > 0) {
        totalQty += qty;
        totalPrice += product.price * qty;
        items.push({
          id: cartKey,
          name: variant ? (product.name + " (" + variant + ")") : product.name,
          price: product.price,
          image: product.image,
          icon: product.icon,
          thumb: product.thumb,
          qty: qty,
          subtotal: product.price * qty
        });
      }
    });
    return { totalQty: totalQty, totalPrice: totalPrice, items: items };
  }

  function updateQty(id, delta) {
    var nextQty = (cart[id] || 0) + delta;
    if (nextQty <= 0) delete cart[id];
    else cart[id] = nextQty;

    renderProducts();
    updateCartUI();
    if ($("cartDialog").open) renderCartSheetItems();
  }

  function removeItem(id) {
    delete cart[id];
    renderProducts();
    updateCartUI();
    renderCartSheetItems();
  }

  function updateCartUI() {
    var summary = getCartSummary();
    var badge = $("headerCartBadge");
    badge.textContent = String(summary.totalQty);
    badge.hidden = summary.totalQty === 0;

    var bar = $("floatingCartBar");
    $("floatingCartQty").textContent = String(summary.totalQty);
    $("floatingCartTotal").textContent = formatRp(summary.totalPrice);
    bar.hidden = summary.totalQty === 0;
  }

  function renderCartSheetItems() {
    var summary = getCartSummary();
    var listEl = $("cartItemsList");
    var formSec = $("buyerFormSection");
    var footerSec = $("cartSheetFooter");

    if (summary.totalQty === 0) {
      listEl.innerHTML =
        '<div class="cart-empty">' +
          '<div class="cart-empty-emoji" aria-hidden="true">🛒</div>' +
          "<p>Keranjang masih kosong</p>" +
          "<small>Yuk pilih es segar atau jajanan dulu!</small>" +
        "</div>";
      formSec.hidden = true;
      footerSec.hidden = true;
      return;
    }

    formSec.hidden = false;
    footerSec.hidden = false;
    $("sheetTotalPrice").textContent = formatRp(summary.totalPrice);

    listEl.innerHTML = summary.items.map(function (item) {
      var cartThumb = item.image
        ? '<img class="cart-row-img" src="' + esc(item.image) + '" alt="" onerror="this.hidden=true;this.nextElementSibling.hidden=false">' +
          '<span aria-hidden="true" hidden>' + item.icon + "</span>"
        : '<span aria-hidden="true">' + item.icon + "</span>";

      return '' +
        '<div class="cart-row">' +
          '<div class="cart-row-icon ' + item.thumb + '">' + cartThumb + "</div>" +
          '<div class="cart-row-info">' +
            '<p class="cart-row-name">' + esc(item.name) + "</p>" +
            '<p class="cart-row-price">' + formatRp(item.subtotal) + "</p>" +
          "</div>" +
          '<div class="cart-row-actions">' +
            '<button type="button" class="cart-row-btn minus" data-qty-id="' + item.id + '" data-delta="-1" aria-label="Kurangi">−</button>' +
            '<span class="cart-row-qty">' + item.qty + "</span>" +
            '<button type="button" class="cart-row-btn plus" data-qty-id="' + item.id + '" data-delta="1" aria-label="Tambah">+</button>' +
            '<button type="button" class="cart-row-del" data-remove-id="' + item.id + '" aria-label="Hapus item">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>' +
            "</button>" +
          "</div>" +
        "</div>";
    }).join("");
  }

  function openCartDialog() {
    renderCartSheetItems();
    var dlg = $("cartDialog");
    if (!dlg.open) dlg.showModal();
  }

  /* ---------- QRIS Payment & Direct WhatsApp ---------- */

  function openQrisPayment() {
    var summary = getCartSummary();
    if (summary.totalQty === 0) {
      showToast("Keranjang masih kosong!");
      return;
    }

    var cartDlg = $("cartDialog");
    if (cartDlg.open) cartDlg.close();

    $("qrisTotalDisplay").textContent = formatRp(summary.totalPrice);
    var dynamicQris = convertQrisStaticToDynamic(STATIC_QRIS, summary.totalPrice);
    var container = $("qrisCanvasContainer");
    container.innerHTML = "";

    if (!dynamicQris) {
      container.innerHTML = '<p style="font-size:12px;color:#e11d48;font-weight:600;">STATIC_QRIS di config.js belum diisi.</p>';
    } else if (typeof window.QRCode === "function") {
      new window.QRCode(container, {
        text: dynamicQris,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M
      });
    } else {
      container.innerHTML = '<p style="font-size:12px;color:#64748b;">Memuat QR generator...</p>';
    }

    var qrisDlg = $("qrisDialog");
    if (!qrisDlg.open) qrisDlg.showModal();
  }

  function copyNominal() {
    var summary = getCartSummary();
    var text = String(summary.totalPrice);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("Nominal " + formatRp(summary.totalPrice) + " disalin!");
      }).catch(function () {
        fallbackCopy(text, summary.totalPrice);
      });
    } else {
      fallbackCopy(text, summary.totalPrice);
    }
  }

  function fallbackCopy(text, totalPrice) {
    var temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast("Nominal " + formatRp(totalPrice) + " disalin!");
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function downloadQRIS() {
    var container = $("qrisCanvasContainer");
    var source = container.querySelector("canvas") || container.querySelector("img");

    if (!source) {
      showToast("QR Code belum siap diunduh.");
      return;
    }

    var summary = getCartSummary();
    var buyerName = ($("buyerName") && $("buyerName").value.trim()) || "";

    var W = 640;
    var H = 840;
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");

    // Background luar
    ctx.fillStyle = "#F1F5F9";
    ctx.fillRect(0, 0, W, H);

    // Kartu putih utama
    var pad = 28;
    var cardW = W - pad * 2;
    var cardH = H - pad * 2;
    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.08)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = "#FFFFFF";
    roundRectPath(ctx, pad, pad, cardW, cardH, 28);
    ctx.fill();
    ctx.restore();

    // Header gradient hijau emerald
    ctx.save();
    roundRectPath(ctx, pad, pad, cardW, 176, 28);
    ctx.clip();
    var grad = ctx.createLinearGradient(pad, pad, pad + cardW, pad + 176);
    grad.addColorStop(0, "#10B981");
    grad.addColorStop(1, "#059669");
    ctx.fillStyle = grad;
    ctx.fillRect(pad, pad, cardW, 176);

    // Aksen lingkaran dekoratif di header
    ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
    ctx.beginPath();
    ctx.arc(pad + cardW - 24, pad + 20, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pad + cardW - 90, pad + 166, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Tutup sudut bawah header agar rata
    ctx.fillStyle = grad;
    ctx.fillRect(pad, pad + 148, cardW, 28);

    // Teks header: Nama Toko & Total
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(236, 253, 245, 0.92)";
    ctx.font = "700 18px Inter, 'Segoe UI', Arial, sans-serif";
    ctx.fillText(STORE_NAME.toUpperCase() + "  ·  QRIS OTOMATIS", W / 2, pad + 52);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 46px Inter, 'Segoe UI', Arial, sans-serif";
    ctx.fillText(formatRp(summary.totalPrice), W / 2, pad + 112);

    ctx.fillStyle = "rgba(236, 253, 245, 0.9)";
    ctx.font = "500 16px Inter, 'Segoe UI', Arial, sans-serif";
    ctx.fillText(
      buyerName ? "Pemesan: " + buyerName + "  ·  " + summary.totalQty + " item" : summary.totalQty + " item pesanan",
      W / 2,
      pad + 148
    );

    // Area QR Code dengan quiet zone putih luas (margin >= 60px)
    var qrSize = 400;
    var qrX = (W - qrSize) / 2;
    var qrY = pad + 224;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(qrX - 48, qrY - 36, qrSize + 96, qrSize + 72);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(source, qrX, qrY, qrSize, qrSize);

    // Garis pemisah putus-putus di bawah QR
    var footerY = qrY + qrSize + 52;
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(pad + 36, footerY);
    ctx.lineTo(W - pad - 36, footerY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Footer info
    ctx.fillStyle = "#059669";
    ctx.font = "700 17px Inter, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Nominal otomatis terkunci saat di-scan", W / 2, footerY + 42);

    ctx.fillStyle = "#64748B";
    ctx.font = "500 15px Inter, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("BCA · Mandiri · BRI · DANA · GoPay · OVO · ShopeePay", W / 2, footerY + 72);

    var dataUrl = canvas.toDataURL("image/png");
    var link = document.createElement("a");
    link.href = dataUrl;
    link.download = "QRIS-" + STORE_NAME.replace(/\s+/g, "-") + "-" + summary.totalPrice + ".png";
    link.click();
    showToast("Kartu QRIS berhasil diunduh!");
  }

  function confirmToWhatsApp() {
    var summary = getCartSummary();
    if (summary.totalQty === 0) return;

    var name = $("buyerName").value.trim() || "Pelanggan";
    var note = $("buyerNote").value.trim() || "-";

    var msg = "Halo *" + STORE_NAME + "*! 🧊\n";
    msg += "Saya mau konfirmasi pesanan & pembayaran QRIS:\n\n";
    msg += "*Nama:* " + name + "\n";
    msg += "*Catatan:* " + note + "\n\n";
    msg += "*Rincian Pesanan:*\n";
    summary.items.forEach(function (item) {
      msg += "• " + item.qty + "x " + item.name + " = " + formatRp(item.subtotal) + "\n";
    });
    msg += "\n*Total Bayar:* " + formatRp(summary.totalPrice) + "\n";
    msg += "_(Bukti bayar QRIS saya lampirkan di bawah ya)_";

    window.open("https://wa.me/" + OWNER_WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  }

  /* ---------- Dialog Light-Dismiss Fallback (Safari) ---------- */

  function setupDialogLightDismiss() {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    var dialogs = document.querySelectorAll('dialog[closedby="any"]');
    dialogs.forEach(function (dialog) {
      var pressedOutside = false;
      var isOutside = function (e) {
        var r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dialog.addEventListener("pointerdown", function (e) { pressedOutside = isOutside(e); });
      dialog.addEventListener("pointerup", function (e) {
        if (pressedOutside && isOutside(e)) dialog.close();
      });
    });
  }

  /* ---------- Events & Init ---------- */

  function bindEvents() {
    $("searchInput").addEventListener("input", function (e) {
      searchQuery = e.target.value.trim().toLowerCase();
      $("clearSearchBtn").hidden = !searchQuery;
      renderProducts();
    });

    function clearSearch() {
      searchQuery = "";
      $("searchInput").value = "";
      $("clearSearchBtn").hidden = true;
      renderProducts();
    }

    $("clearSearchBtn").addEventListener("click", clearSearch);
    $("resetSearchBtn").addEventListener("click", clearSearch);

    $("categoryTabs").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-cat");
      renderCategoryTabs();
      renderProducts();
    });

    $("productGrid").addEventListener("click", function (e) {
      var varBtn = e.target.closest("[data-var-id]");
      if (varBtn) {
        selectedVariant[varBtn.getAttribute("data-var-id")] = varBtn.getAttribute("data-var");
        renderProducts();
        return;
      }
      var btn = e.target.closest("[data-qty-id]");
      if (!btn) return;
      updateQty(btn.getAttribute("data-qty-id"), parseInt(btn.getAttribute("data-delta"), 10));
    });

    $("cartItemsList").addEventListener("click", function (e) {
      var qtyBtn = e.target.closest("[data-qty-id]");
      if (qtyBtn) {
        updateQty(qtyBtn.getAttribute("data-qty-id"), parseInt(qtyBtn.getAttribute("data-delta"), 10));
        return;
      }
      var delBtn = e.target.closest("[data-remove-id]");
      if (delBtn) removeItem(delBtn.getAttribute("data-remove-id"));
    });

    $("headerCartBtn").addEventListener("click", openCartDialog);
    $("floatingCheckoutBtn").addEventListener("click", openCartDialog);

    $("createQrisBtn").addEventListener("click", openQrisPayment);
    $("copyNominalBtn").addEventListener("click", copyNominal);
    $("downloadQrisBtn").addEventListener("click", downloadQRIS);
    $("confirmWaBtn").addEventListener("click", confirmToWhatsApp);

    document.addEventListener("click", function (e) {
      var closeBtn = e.target.closest("[data-close-dialog]");
      if (!closeBtn) return;
      var dlg = $(closeBtn.getAttribute("data-close-dialog"));
      if (dlg && dlg.open) dlg.close();
    });

    setupDialogLightDismiss();
  }

  function init() {
    $("storeNameBanner").textContent = STORE_NAME;
    renderCategoryTabs();
    renderProducts();
    updateCartUI();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
