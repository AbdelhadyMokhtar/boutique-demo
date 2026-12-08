(function () {
  "use strict";

  var WA_NUMBER = "201159722749";
  var STORE_KEY = "layla-cart-v1";

  function money(n) { return Math.round(n).toLocaleString("en-US"); }
  function waLink(text) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  /* ---------- catalogue data ---------- */
  var SIZES = ["S", "M", "L", "XL", "XXL"];
  var COLORS = {
    navy:  { hex: "#2C3A4F", name: "كحلي" },
    terra: { hex: "#C4613F", name: "ترابي" },
    black: { hex: "#1B1B1B", name: "أسود" },
    olive: { hex: "#3F4A3C", name: "زيتي" },
    cream: { hex: "#E7D8C2", name: "كريمي" },
    rose:  { hex: "#C98D86", name: "روز" },
    sand:  { hex: "#D9B382", name: "بيج" }
  };

  var PRODUCTS = [
    { id: "d1", cat: "dress",  name: "فستان سمر",       price: 1250, type: "dress",  badge: "الأكثر مبيعًا", colors: ["navy", "terra", "black"] },
    { id: "d2", cat: "dress",  name: "فستان نوارة",     price: 1690, type: "dress2", colors: ["olive", "rose", "black"] },
    { id: "b1", cat: "blouse", name: "بلوزة قطن مطرزة", price: 480,  type: "blouse", colors: ["cream", "navy", "rose"] },
    { id: "b2", cat: "blouse", name: "بلوزة ساتان",     price: 620,  type: "blouse2", colors: ["sand", "black", "terra"] },
    { id: "s1", cat: "skirt",  name: "جيبة بليسيه",     price: 750,  type: "skirt",  colors: ["black", "olive", "navy"] },
    { id: "s2", cat: "skirt",  name: "جيبة كتان",       price: 690,  type: "skirt2", colors: ["sand", "cream", "terra"] },
    { id: "a1", cat: "abaya",  name: "عباية مطرزة",     price: 1850, type: "abaya",  badge: "قطع محدودة", colors: ["black", "navy", "olive"] },
    { id: "t1", cat: "set",    name: "طقم كتان",        price: 1450, type: "set",    colors: ["cream", "sand", "olive"] }
  ];

  /* ---------- garment svg ---------- */
  function art(type, color) {
    var c = COLORS[color] ? COLORS[color].hex : "#C4613F";
    var shade = "rgba(0,0,0,.16)";
    var common = '<rect width="200" height="200" fill="#F2E8DB"/>';
    var shapes = {
      dress: '<path d="M78 44h44l10 22-10 8 12 96H66l12-96-10-8z" fill="' + c + '"/>' +
              '<path d="M78 44c8-8 36-8 44 0" fill="none" stroke="' + shade + '" stroke-width="2"/>' +
              '<path d="M100 74v88" stroke="' + shade + '" stroke-width="2"/>' +
              '<path d="M84 44l6-8M116 44l-6-8" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>',
      dress2: '<path d="M76 40h48l14 34-16 6 10 92H68l10-92-16-6z" fill="' + c + '"/>' +
              '<path d="M100 80v84" stroke="' + shade + '" stroke-width="2"/>' +
              '<path d="M76 40c10-10 38-10 48 0" fill="none" stroke="' + shade + '" stroke-width="2"/>' +
              '<circle cx="100" cy="72" r="7" fill="none" stroke="' + shade + '" stroke-width="2"/>',
      blouse: '<path d="M74 54l16-10h20l16 10 12 26-18 8-4-10v82H84V88l-4 10-18-8z" fill="' + c + '"/>' +
              '<path d="M90 44c4 8 16 8 20 0" fill="none" stroke="' + shade + '" stroke-width="2"/>' +
              '<g fill="' + shade + '"><circle cx="100" cy="90" r="2.6"/><circle cx="100" cy="110" r="2.6"/><circle cx="100" cy="130" r="2.6"/></g>',
      blouse2: '<path d="M72 58l18-14h20l18 14 10 30-18 6-4-10v76H84V94l-4 10-18-6z" fill="' + c + '"/>' +
              '<path d="M88 44l12 12 12-12" fill="none" stroke="' + shade + '" stroke-width="2"/>' +
              '<path d="M84 150h32" stroke="' + shade + '" stroke-width="2"/>',
      skirt: '<path d="M76 60h48l14 104H62z" fill="' + c + '"/>' +
              '<g stroke="' + shade + '" stroke-width="2"><path d="M84 64v96M94 64v96M106 64v96M116 64v96"/></g>' +
              '<rect x="76" y="52" width="48" height="10" rx="4" fill="' + shade + '"/>',
      skirt2: '<path d="M78 60h44l16 100H62z" fill="' + c + '"/>' +
              '<path d="M100 60v100" stroke="' + shade + '" stroke-width="2"/>' +
              '<rect x="78" y="52" width="44" height="9" rx="4" fill="' + shade + '"/>' +
              '<path d="M86 60l-6 100M114 60l6 100" stroke="' + shade + '" stroke-width="1.6" opacity=".7"/>',
      abaya: '<path d="M72 46h56l18 118H54z" fill="' + c + '"/>' +
              '<path d="M100 46v118" stroke="' + shade + '" stroke-width="2"/>' +
              '<path d="M88 46c4 14 20 14 24 0" fill="none" stroke="' + shade + '" stroke-width="2"/>' +
              '<g fill="' + shade + '"><circle cx="86" cy="96" r="2.4"/><circle cx="114" cy="112" r="2.4"/><circle cx="100" cy="132" r="2.4"/><circle cx="88" cy="146" r="2.4"/><circle cx="112" cy="146" r="2.4"/></g>',
      set: '<path d="M70 52l14-8h18l-2 26H72z" fill="' + c + '"/>' +
           '<path d="M112 44h18l14 8-2 18h-30z" fill="' + c + '" opacity=".92"/>' +
           '<path d="M74 74h36v70H74z" fill="' + c + '"/>' +
           '<path d="M112 74h30v88h-30z" fill="' + c + '" opacity=".92"/>' +
           '<path d="M92 74v70M127 74v88" stroke="' + shade + '" stroke-width="2"/>'
    };
    return '<svg viewBox="0 0 200 200" role="img" aria-hidden="true">' + common + (shapes[type] || shapes.dress) + '</svg>';
  }

  /* ---------- state ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(STORE_KEY) || "[]") || []; } catch (e) { cart = []; }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (e) {}
  }

  var sel = {};
  PRODUCTS.forEach(function (p) { sel[p.id] = { size: "M", color: p.colors[0] }; });

  /* ---------- render products ---------- */
  var grid = document.getElementById("products");
  var activeCat = "all";

  function renderProducts() {
    var html = PRODUCTS.filter(function (p) {
      return activeCat === "all" || p.cat === activeCat;
    }).map(function (p) {
      var sizes = SIZES.map(function (s) {
        return '<button type="button" class="size-opt' + (sel[p.id].size === s ? " is-on" : "") +
          '" data-size="' + s + '" data-id="' + p.id + '">' + s + '</button>';
      }).join("");
      var colors = p.colors.map(function (c) {
        return '<button type="button" class="color-opt' + (sel[p.id].color === c ? " is-on" : "") +
          '" data-color="' + c + '" data-id="' + p.id + '" style="background:' + COLORS[c].hex +
          '" title="' + COLORS[c].name + '" aria-label="' + COLORS[c].name + '"></button>';
      }).join("");
      return '<article class="pcard" data-id="' + p.id + '">' +
        '<div class="pcard-art" data-art="' + p.id + '">' + art(p.type, sel[p.id].color) +
        (p.badge ? '<span class="pcard-badge">' + p.badge + '</span>' : "") + '</div>' +
        '<div class="pcard-body">' +
        '<h3>' + p.name + '</h3>' +
        '<p class="pcard-price">' + money(p.price) + ' <small>ج.م</small></p>' +
        '<div class="opt-row"><span>المقاس</span><div class="sizes">' + sizes + '</div></div>' +
        '<div class="opt-row"><span>اللون</span><div class="colors">' + colors + '</div></div>' +
        '<button class="btn btn-primary" type="button" data-add="' + p.id + '">أضيفي للسلة</button>' +
        '</div></article>';
    }).join("");
    grid.innerHTML = html;
  }

  grid.addEventListener("click", function (e) {
    var t = e.target;
    var sizeBtn = t.closest("[data-size]");
    var colorBtn = t.closest("[data-color]");
    var addBtn = t.closest("[data-add]");
    if (sizeBtn) {
      var id = sizeBtn.getAttribute("data-id");
      sel[id].size = sizeBtn.getAttribute("data-size");
      renderProducts();
    } else if (colorBtn) {
      var id2 = colorBtn.getAttribute("data-id");
      sel[id2].color = colorBtn.getAttribute("data-color");
      renderProducts();
    } else if (addBtn) {
      addToCart(addBtn.getAttribute("data-add"));
    }
  });

  document.getElementById("filters").addEventListener("click", function (e) {
    var chip = e.target.closest("[data-cat]");
    if (!chip) return;
    activeCat = chip.getAttribute("data-cat");
    Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (c) {
      c.classList.toggle("is-on", c === chip);
    });
    renderProducts();
  });

  /* ---------- cart ---------- */
  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }

  function addToCart(id) {
    var p = findProduct(id);
    if (!p) return;
    var key = id + "-" + sel[id].size + "-" + sel[id].color;
    var line = null;
    for (var i = 0; i < cart.length; i++) if (cart[i].key === key) line = cart[i];
    if (line) line.qty += 1;
    else cart.push({ key: key, id: id, size: sel[id].size, color: sel[id].color, qty: 1 });
    save(); renderCart(); openCart();
  }

  function cartTotal() {
    return cart.reduce(function (s, l) {
      var p = findProduct(l.id);
      return s + (p ? p.price * l.qty : 0);
    }, 0);
  }

  function cartCount() {
    return cart.reduce(function (s, l) { return s + l.qty; }, 0);
  }

  var cartBody = document.getElementById("cartBody");
  var cartTotalEl = document.getElementById("cartTotal");

  function renderCart() {
    var n = cartCount();
    document.getElementById("cartCount").textContent = n;
    document.getElementById("mCartCount").textContent = n;
    if (!cart.length) {
      cartBody.innerHTML = '<p class="cart-empty">السلة فاضية. اختاري قطعة من الكتالوج وضيفيها.</p>';
    } else {
      cartBody.innerHTML = cart.map(function (l) {
        var p = findProduct(l.id);
        if (!p) return "";
        return '<div class="citem">' +
          '<div class="citem-art">' + art(p.type, l.color) + '</div>' +
          '<div class="citem-info"><b>' + p.name + '</b>' +
          '<span>مقاس ' + l.size + ' · ' + COLORS[l.color].name + '</span>' +
          '<div class="citem-row">' +
          '<div class="qty"><button type="button" data-dec="' + l.key + '" aria-label="تقليل">−</button>' +
          '<span>' + l.qty + '</span>' +
          '<button type="button" data-inc="' + l.key + '" aria-label="زيادة">+</button></div>' +
          '<span class="citem-price">' + money(p.price * l.qty) + ' ج.م</span>' +
          '</div>' +
          '<button class="citem-del" type="button" data-del="' + l.key + '">شيلها</button>' +
          '</div></div>';
      }).join("");
    }
    cartTotalEl.textContent = money(cartTotal()) + " ج.م";
  }

  cartBody.addEventListener("click", function (e) {
    var inc = e.target.closest("[data-inc]");
    var dec = e.target.closest("[data-dec]");
    var del = e.target.closest("[data-del]");
    var key = inc ? inc.getAttribute("data-inc") : dec ? dec.getAttribute("data-dec") : del ? del.getAttribute("data-del") : null;
    if (!key) return;
    var idx = -1;
    for (var i = 0; i < cart.length; i++) if (cart[i].key === key) idx = i;
    if (idx < 0) return;
    if (inc) cart[idx].qty += 1;
    if (dec) { cart[idx].qty -= 1; if (cart[idx].qty < 1) cart.splice(idx, 1); }
    if (del) cart.splice(idx, 1);
    save(); renderCart();
  });

  /* ---------- drawer ---------- */
  var cartEl = document.getElementById("cart");
  var overlay = document.getElementById("overlay");
  function openCart() { cartEl.classList.add("is-open"); overlay.classList.add("is-on"); cartEl.setAttribute("aria-hidden", "false"); }
  function closeCart() { cartEl.classList.remove("is-open"); overlay.classList.remove("is-on"); cartEl.setAttribute("aria-hidden", "true"); }

  document.getElementById("openCart").addEventListener("click", openCart);
  document.getElementById("mCart").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

  /* ---------- send order ---------- */
  document.getElementById("sendOrder").addEventListener("click", function () {
    if (!cart.length) { openCart(); return; }
    var lines = ["مرحبًا ليلى بوتيك،", "عايزة أطلب القطع دي:", ""];
    cart.forEach(function (l, i) {
      var p = findProduct(l.id);
      if (!p) return;
      lines.push((i + 1) + ") " + p.name + " — مقاس " + l.size + " — لون " + COLORS[l.color].name +
        " — عدد " + l.qty + " — " + money(p.price * l.qty) + " ج.م");
    });
    lines.push("");
    lines.push("الإجمالي: " + money(cartTotal()) + " ج.م");
    lines.push("العنوان: ");
    lines.push("الاسم: ");
    lines.push("الموبايل: ");
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });

  /* ---------- generic whatsapp ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-wa]"), function (el) {
    el.setAttribute("href", waLink("مرحبًا ليلى بوتيك، عايزة أسأل على تشكيلة الشتاء والمقاسات المتاحة."));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* ---------- reveal ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    Array.prototype.forEach.call(document.querySelectorAll(".sec, .trust, .shot, .steps li, .pcard"), function (t) {
      t.classList.add("reveal"); io.observe(t);
    });
  }

  renderProducts();
  renderCart();

  /* ---------- motion: stagger reveal, count-up, price pulse ---------- */
  (function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    Array.prototype.forEach.call(
      document.querySelectorAll(".cards,.trust-in,.gallery,.steps,.svc-grid,.grid-products,.rows,.chips,.faq"),
      function (g) {
        Array.prototype.forEach.call(g.children, function (c, i) {
          c.style.setProperty("--d", Math.min(i * 80, 480) + "ms");
        });
      }
    );

    function animate(el) {
      var box = el.querySelector("bdi") || el;
      var m = (box.textContent || "").trim().match(/^([0-9,]{1,12})(\s*\+)?$/);
      if (!m) return;
      var target = Number(m[1].replace(/,/g, ""));
      if (!isFinite(target) || target <= 0) return;
      var suffix = m[2] ? "+" : "";
      if (reduce) { box.textContent = target.toLocaleString("en-US") + suffix; return; }
      var t0 = null;
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / 1000);
        var e = 1 - Math.pow(1 - p, 3);
        box.textContent = Math.round(target * e).toLocaleString("en-US") + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    var counters = document.querySelectorAll(".trust-item b,.price span,.svc-price b");
    if ("IntersectionObserver" in window && counters.length) {
      var cio = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) { animate(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.4 });
      Array.prototype.forEach.call(counters, function (c) { cio.observe(c); });
    }

    function pulse(el) {
      if (!el || reduce) return;
      el.classList.remove("bump");
      void el.offsetWidth;
      el.classList.add("bump");
    }
    var total = document.getElementById("fTotal") || document.getElementById("fPrice");
    if (total && !reduce && window.MutationObserver) {
      new MutationObserver(function () { pulse(total); })
        .observe(total, { childList: true, characterData: true, subtree: true });
    }
  })();

  /* colour swatches change the drawn garment */
  (function () {
    var art = document.querySelector(".hero-art svg");
    var sws = document.querySelectorAll(".sw");
    var name = document.getElementById("swName");
    if (!art || !sws.length) return;
    Array.prototype.forEach.call(sws, function (b) {
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(sws, function (x) { x.classList.remove("is-on"); });
        b.classList.add("is-on");
        art.style.setProperty("--garment", b.getAttribute("data-color"));
        art.style.setProperty("--garment-ink", b.getAttribute("data-ink"));
        if (name) name.textContent = b.getAttribute("data-name");
      });
    });
  })();
})();
