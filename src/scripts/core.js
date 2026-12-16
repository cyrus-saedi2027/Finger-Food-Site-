/* ==========================================================================
   core.js — shared state and helpers (cart store, toasts, formatting).
   Classic script (no modules) so pages also work when opened from disk.
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.LOGHME_DATA || { menu: [], events: [], cats: [], site: {} };
  var byId = {};
  DATA.menu.forEach(function (m) { byId[m.id] = m; });

  var nf = new Intl.NumberFormat("fa-IR");
  var fa = function (n) { return nf.format(n); };
  var faDigits = function (s) { return String(s).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }); };
  var toEn = function (s) {
    return String(s)
      .replace(/[۰-۹]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); })
      .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); });
  };
  var root = document.body ? document.body.getAttribute("data-root") || "" : "";
  var url = function (p) { return root + p; };
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Millions in words for budgets: ۳۴٫۵ میلیون */
  var million = function (n) {
    var m = n / 1e6;
    var r = m >= 100 ? Math.round(m) : Math.round(m * 10) / 10;
    return new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 }).format(r);
  };

  /* ---------------- Cart store ---------------- */
  var KEY = "loghmeh.cart.v1";
  var listeners = [];

  var read = function () {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      return raw && typeof raw === "object" && raw.items ? raw : { items: {} };
    } catch (e) {
      return { items: {} };
    }
  };

  var state = read();

  var persist = function () {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: keep in memory */ }
    listeners.forEach(function (fn) { fn(state); });
  };

  var Cart = {
    get: function () { return state; },
    qty: function (id) { return state.items[id] || 0; },
    lines: function () {
      return Object.keys(state.items)
        .filter(function (id) { return byId[id] && state.items[id] > 0; })
        .map(function (id) { return { item: byId[id], qty: state.items[id], total: byId[id].price * state.items[id] }; });
    },
    count: function () { return Cart.lines().length; },
    pieces: function () { return Cart.lines().reduce(function (s, l) { return s + l.qty; }, 0); },
    subtotal: function () { return Cart.lines().reduce(function (s, l) { return s + l.total; }, 0); },
    set: function (id, qty) {
      if (!byId[id]) return;
      if (qty <= 0) delete state.items[id];
      else state.items[id] = Math.round(qty);
      persist();
    },
    add: function (id, qty) {
      var item = byId[id];
      if (!item) return 0;
      var current = Cart.qty(id);
      var next = current ? current + (qty || item.step) : Math.max(item.min, qty || item.min);
      Cart.set(id, next);
      return next - current;
    },
    remove: function (id) {
      var prev = Cart.qty(id);
      Cart.set(id, 0);
      return prev;
    },
    replace: function (items) {
      state = { items: items || {} };
      persist();
    },
    clear: function () { state = { items: {} }; persist(); },
    on: function (fn) { listeners.push(fn); fn(state); },
  };

  /* Keep tabs in sync */
  window.addEventListener("storage", function (e) {
    if (e.key === KEY) { state = read(); listeners.forEach(function (fn) { fn(state); }); }
  });

  /* ---------------- Toasts ---------------- */
  var toastIcon = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';

  var toast = function (msg, opts) {
    opts = opts || {};
    var host = document.querySelector("[data-toasts]");
    if (!host) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = (opts.icon === false ? "" : toastIcon) + '<span class="toast__msg"></span>';
    el.querySelector(".toast__msg").textContent = msg;
    if (opts.action) {
      var a = document.createElement(opts.action.href ? "a" : "button");
      a.className = "toast__action";
      a.textContent = opts.action.label;
      if (opts.action.href) a.href = opts.action.href;
      else {
        a.type = "button";
        a.addEventListener("click", function () { opts.action.onClick(); dismiss(); });
      }
      el.appendChild(a);
    }
    while (host.children.length > 1) host.removeChild(host.firstChild);
    host.appendChild(el);
    var timer = setTimeout(dismiss, opts.duration || 5200);
    el.addEventListener("mouseenter", function () { clearTimeout(timer); });
    el.addEventListener("mouseleave", function () { timer = setTimeout(dismiss, 2400); });
    function dismiss() {
      clearTimeout(timer);
      if (!el.isConnected) return;
      if (reducedMotion.matches) { el.remove(); return; }
      el.classList.add("is-leaving");
      setTimeout(function () { el.remove(); }, 280);
    }
    return dismiss;
  };

  /* Count-up animation for numbers that change */
  var tween = function (el, to, format) {
    format = format || fa;
    var from = Number(el.getAttribute("data-value") || 0);
    el.setAttribute("data-value", to);
    if (reducedMotion.matches || from === to) { el.textContent = format(to); return; }
    var start = performance.now(), dur = 520;
    cancelAnimationFrame(el._raf);
    var step = function (now) {
      var t = Math.min(1, (now - start) / dur);
      var e = 1 - Math.pow(1 - t, 3);
      el.textContent = format(Math.round(from + (to - from) * e));
      if (t < 1) el._raf = requestAnimationFrame(step);
    };
    el._raf = requestAnimationFrame(step);
  };

  window.Loghmeh = {
    data: DATA,
    byId: byId,
    fa: fa,
    faDigits: faDigits,
    toEn: toEn,
    million: million,
    url: url,
    Cart: Cart,
    toast: toast,
    tween: tween,
    reducedMotion: reducedMotion,
  };
})();
