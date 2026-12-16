/* ==========================================================================
   main.js — behaviour on every page: header, mega menu, drawer, reveals,
   add-to-order buttons, rails, marquee, tabs, accordions.
   ========================================================================== */
(function () {
  "use strict";
  var L = window.Loghmeh;
  if (!L) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header state ---------- */
  var header = $("[data-header]");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mega menu (click + hover intent) ---------- */
  $$("[data-mega]").forEach(function (item) {
    var btn = $("button", item);
    var panel = $("[data-mega-panel]", item);
    var timer;
    var set = function (open) {
      clearTimeout(timer);
      btn.setAttribute("aria-expanded", String(open));
      if (open) panel.setAttribute("data-open", "");
      else panel.removeAttribute("data-open");
    };
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    if (window.matchMedia("(hover: hover)").matches) {
      item.addEventListener("mouseenter", function () { clearTimeout(timer); timer = setTimeout(function () { set(true); }, 90); });
      item.addEventListener("mouseleave", function () { clearTimeout(timer); timer = setTimeout(function () { set(false); }, 220); });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) { if (!item.contains(e.target)) set(false); });
    item.addEventListener("focusout", function (e) { if (!item.contains(e.relatedTarget)) set(false); });
  });

  /* ---------- Mobile drawer (<dialog>) ---------- */
  var drawer = $("#drawer");
  var opener = $("[data-drawer-open]");
  if (drawer && opener && drawer.showModal) {
    opener.addEventListener("click", function () {
      drawer.showModal();
      opener.setAttribute("aria-expanded", "true");
      document.documentElement.style.overflow = "hidden";
    });
    var close = function () { drawer.close(); };
    $$("[data-drawer-close]", drawer).forEach(function (b) { b.addEventListener("click", close); });
    drawer.addEventListener("click", function (e) { if (e.target === drawer) close(); });
    drawer.addEventListener("close", function () {
      opener.setAttribute("aria-expanded", "false");
      document.documentElement.style.overflow = "";
    });
  }

  /* ---------- Cart badge ---------- */
  var badge = $("[data-cart-count]");
  var cartLink = $("[data-cart-link]");
  var lastCount = null;
  L.Cart.on(function () {
    var n = L.Cart.count();
    if (badge) {
      badge.textContent = L.fa(n);
      badge.classList.toggle("has-items", n > 0);
      if (lastCount !== null && n !== lastCount && !L.reducedMotion.matches) {
        badge.classList.remove("bump");
        void badge.offsetWidth;
        badge.classList.add("bump");
      }
    }
    if (cartLink) cartLink.setAttribute("aria-label", n ? "سبد سفارش، " + L.fa(n) + " قلم" : "سبد سفارش، خالی");
    lastCount = n;
    $$("[data-add]").forEach(function (b) {
      var q = L.Cart.qty(b.getAttribute("data-add"));
      var tag = $(".dish__qty", b);
      if (q && !tag) { tag = document.createElement("span"); tag.className = "dish__qty"; b.appendChild(tag); }
      if (tag) { if (q) tag.textContent = L.fa(q); else tag.remove(); }
    });
  });

  /* ---------- Add to order ---------- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-add]");
    if (!btn) return;
    var id = btn.getAttribute("data-add");
    var item = L.byId[id];
    if (!item) return;
    var qtyInput = btn.getAttribute("data-qty-from") ? $(btn.getAttribute("data-qty-from")) : null;
    var qty = qtyInput ? Number(L.toEn(qtyInput.value)) : 0;
    var before = L.Cart.qty(id);
    if (qtyInput) L.Cart.set(id, before + qty); else L.Cart.add(id);
    var added = L.Cart.qty(id) - before;
    btn.classList.add("is-added");
    setTimeout(function () { btn.classList.remove("is-added"); }, 1300);
    L.toast(L.fa(added) + " عدد " + item.name + " به سفارش اضافه شد", {
      action: { label: "دیدن سفارش", href: L.url("cart.html") },
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$("[data-reveal]");
  if (reveals.length) {
    if (!("IntersectionObserver" in window) || L.reducedMotion.matches) {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Rails (prev / next) ---------- */
  $$("[data-rail]").forEach(function (rail) {
    var section = rail.closest("section") || document;
    var step = function (dir) {
      var card = rail.firstElementChild;
      var w = card ? card.getBoundingClientRect().width + 24 : 300;
      var rtl = getComputedStyle(rail).direction === "rtl";
      rail.scrollBy({ left: dir * w * (rtl ? -1 : 1), behavior: L.reducedMotion.matches ? "auto" : "smooth" });
    };
    var prev = $("[data-rail-prev]", section), next = $("[data-rail-next]", section);
    if (prev) prev.addEventListener("click", function () { step(-1); });
    if (next) next.addEventListener("click", function () { step(1); });
  });

  /* ---------- Marquee pause (WCAG 2.2.2) ---------- */
  $$("[data-marquee]").forEach(function (m) {
    var b = $("[data-marquee-toggle]", m);
    if (!b) return;
    var pauseIcon = b.innerHTML;
    var playIcon = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>';
    b.addEventListener("click", function () {
      var paused = m.hasAttribute("data-paused");
      if (paused) { m.removeAttribute("data-paused"); b.innerHTML = pauseIcon; b.setAttribute("aria-label", "توقف حرکت نوار منو"); }
      else { m.setAttribute("data-paused", ""); b.innerHTML = playIcon; b.setAttribute("aria-label", "ادامه‌ی حرکت نوار منو"); }
    });
  });

  /* ---------- Tabs (testimonials, packages) ---------- */
  $$('[role="tablist"]').forEach(function (list) {
    var tabs = $$('[role="tab"]', list);
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) {
          panel.hidden = !on;
          if (on) { panel.classList.remove("is-entering"); void panel.offsetWidth; panel.classList.add("is-entering"); }
        }
      });
      if (focus) tab.focus();
      list.dispatchEvent(new CustomEvent("tabchange", { detail: tab }));
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = tabs.length, j = -1;
        // RTL: ArrowLeft moves forward
        if (k === "ArrowLeft") j = (i + 1) % n;
        if (k === "ArrowRight") j = (i - 1 + n) % n;
        if (k === "Home") j = 0;
        if (k === "End") j = n - 1;
        if (j > -1) { e.preventDefault(); select(tabs[j], true); }
      });
    });
  });

  /* ---------- Steppers ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-step]");
    if (!b) return;
    var wrap = b.closest(".stepper");
    if (!wrap) return;
    var input = $("input", wrap);
    if (!input) return;
    var step = Number(input.getAttribute("step")) || 1, min = Number(input.getAttribute("min")) || 0, max = Number(input.getAttribute("max")) || 99999;
    var v = Number(L.toEn(input.value)) || min;
    v = Math.min(max, Math.max(min, v + Number(b.getAttribute("data-step")) * step));
    input.value = L.faDigits(v);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });

  /* ---------- Phone & digit inputs accept Persian digits ---------- */
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.matches && t.matches("[data-num-input]")) {
      t.value = L.faDigits(L.toEn(t.value).replace(/\D/g, ""));
    }
    if (t.matches && t.matches("[data-digits]")) {
      var pos = t.selectionStart;
      t.value = L.toEn(t.value).replace(/[^\d\s-]/g, "");
      try { t.setSelectionRange(pos, pos); } catch (err) { /* number inputs */ }
    }
  });
})();
