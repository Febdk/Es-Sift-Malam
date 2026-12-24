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
  var PRODUCTS = [
    // Kategori: Minuman Es
    { id: "es-batu", category: "Minuman Es", name: "Es Batu", price: 1000, image: "https://plus.unsplash.com/premium_photo-1692670296309-647dc4751c27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", icon: "🧊", thumb: "thumb-sky" },
    { id: "es-goodday", category: "Minuman Es", name: "Es Good Day", price: 5000, image: "https://down-id.img.susercontent.com/file/2f859ecb38b836da4ad599415fa21a38", icon: "🥤", thumb: "thumb-amber" },
    { id: "es-sirup", category: "Minuman Es", name: "Es Sirup", price: 5000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvvQBunQTY63VkohvBQojcIQvb7qxm3FHw5VuWUJW5Mw&s=10", icon: "🍧", thumb: "thumb-rose" },
    { id: "es-karampul", category: "Minuman Es", name: "Es Karampul", price: 4500, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo5l766ZeQrIgg57muZKrIg0aQWBzCxPpK76up0ws5PA&s=10", icon: "🍹", thumb: "thumb-fuchsia" },
    { id: "es-jeruk", category: "Minuman Es", name: "Es Jeruk", price: 5000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoGg5Xa8eunPzARFp4fDc_pVvAF7rZgGR7X0o6NHlPmg&s", icon: "🍊", thumb: "thumb-orange" },
    { id: "es-nescaffe", category: "Minuman Es", name: "es-nescaffe", price: 5000, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80", icon: "🍋", thumb: "thumb-yellow" },
    { id: "es-teh-tarik", category: "Minuman Es", name: "Es Teh Tarik", price: 4500, image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=400&q=80", icon: "🧋", thumb: "thumb-warm" },
    { id: "es-susu-putih", category: "Minuman Es", name: "Es Susu Bubuk Putih", price: 6000, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80", icon: "🥛", thumb: "thumb-blue" },
    { id: "es-susu-coklat", category: "Minuman Es", name: "Es Susu Bubuk Coklat", price: 6000, image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=400&q=80", icon: "🍫", thumb: "thumb-stone" },
    { id: "es-nescafe", category: "Minuman Es", name: "Es Nescafe 3in1", price: 7000, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80", icon: "☕", thumb: "thumb-coffee" },

    // Kategori: Kemasan
    { id: "le-minerale", category: "Kemasan", name: "Le Minerale", price: 3000, image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=400&q=80", icon: "💧", thumb: "thumb-cyan" },
    { id: "larutan", category: "Kemasan", name: "Larutan / Adem Sari", price: 4500, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80", icon: "🧃", thumb: "thumb-emerald" },
    { id: "aqua-besar", category: "Kemasan", name: "Aqua Besar", price: 6000, image: "https://images.unsplash.com/photo-1616118132534-381148898bb4?auto=format&fit=crop&w=400&q=80", icon: "🧴", thumb: "thumb-aqua" },

    // Kategori: Jajanan
    { id: "morning", category: "Jajanan", name: "Morning / Blabug", price: 2500, image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=400&q=80", icon: "🍿", thumb: "thumb-warm" },
    { id: "roti-sisir", category: "Jajanan", name: "Roti Sisir", price: 2500, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80", icon: "🍞", thumb: "thumb-orange" },
    { id: "paket-tambah", category: "Jajanan", name: "Paket Tambah / Komplak", price: 6000, image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=400&q=80", icon: "🍱", thumb: "thumb-lime" },
    { id: "jajan-mix", category: "Jajanan", name: "Jajan Mix", price: 7500, image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=400&q=80", icon: "🍪", thumb: "thumb-cookie" }
  ];

  var CATEGORIES = ["Semua", "Minuman Es", "Kemasan", "Jajanan"];

  var cart = {};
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
      var qty = cart[item.id] || 0;
      var pillClass =
        item.category === "Minuman Es" ? "es" :
        item.category === "Kemasan" ? "kemasan" : "jajanan";

      var actionHtml = qty > 0
        ? '<div class="qty-control">' +
            '<button type="button" class="qty-btn minus" data-qty-id="' + item.id + '" data-delta="-1" aria-label="Kurangi ' + esc(item.name) + '">−</button>' +
            '<span class="qty-val">' + qty + "</span>" +
            '<button type="button" class="qty-btn plus" data-qty-id="' + item.id + '" data-delta="1" aria-label="Tambah ' + esc(item.name) + '">+</button>' +
          "</div>"
        : '<button type="button" class="btn-add" data-qty-id="' + item.id + '" data-delta="1">+ Tambah</button>';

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
    Object.keys(cart).forEach(function (id) {
      var qty = cart[id];
      var product = PRODUCTS.find(function (p) { return p.id === id; });
      if (product && qty > 0) {
        totalQty += qty;
        totalPrice += product.price * qty;
        items.push({
          id: product.id,
          name: product.name,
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
