/* checkout.js — date chips in the Persian calendar, live summary,
   validation that says what to fix, and the confirmation state.
   NOTE: there is no server yet. On submit the order is kept in
   localStorage so the tracking page can show it; connect this to your
   order API / payment gateway before launch (see README). */
(function () {
  "use strict";
  var L = window.Loghmeh;
  if (!L) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var form = $("[data-checkout-form]");
  if (!form) return;
  var C = L.Cart;
  var F = function (n) { return form.elements.namedItem(n); };
  var params = new URLSearchParams(location.search);

  /* ---- Prefill from links (event pages, packages) ---- */
  if (params.get("event")) {
    var ev = form.querySelector('[name="event"][value="' + params.get("event") + '"]');
    if (ev) ev.checked = true;
  }
  if (params.get("guests")) F("guests").value = L.faDigits(params.get("guests"));
  var pkg = params.get("package");
  if (pkg) {
    var p = $("[data-package]");
    p.hidden = false;
    p.textContent = "پکیج درخواستی: " + pkg;
  }

  /* ---- Date chips: from 48 hours ahead, 40 days ---- */
  var dates = $("[data-dates]");
  var fmt = function (opts) { return new Intl.DateTimeFormat("fa-IR-u-ca-persian", opts); };
  var wd = fmt({ weekday: "short" }), dd = fmt({ day: "numeric" }), mm = fmt({ month: "long" }), full = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
  var start = new Date();
  start.setHours(12, 0, 0, 0);
  start.setDate(start.getDate() + Math.ceil(L.data.site.noticeHours / 24));
  for (var i = 0; i < 40; i++) {
    var d = new Date(start);
    d.setDate(start.getDate() + i);
    var label = document.createElement("label");
    label.className = "date-chip" + (d.getDay() === 5 ? " is-weekend" : "");
    label.innerHTML = '<input type="radio" name="date" value="' + d.toISOString().slice(0, 10) + '" aria-label="' + full.format(d) + '"><span><em>' + wd.format(d) + "</em><b>" + dd.format(d) + "</b>" + mm.format(d) + "</span>";
    dates.appendChild(label);
  }

  /* ---- Summary ---- */
  var consult = !C.count() && !pkg;
  $("[data-consult]").hidden = !consult;
  if (consult) $("[data-submit-label]").textContent = "ارسال درخواست پیشنهاد منو";

  var guests = function () { return Number(L.toEn(F("guests").value)) || 0; };
  var services = function () {
    var g = guests(), s = 0;
    if (F("staff").checked) s += 1400000 * Math.max(1, Math.ceil(g / 40));
    if (F("setup").checked) s += 2800000;
    if (F("china").checked) s += 48000 * g;
    return s;
  };

  var renderSummary = function () {
    var items = $("[data-co-items]");
    items.innerHTML = "";
    C.lines().forEach(function (l) {
      var li = document.createElement("li");
      li.innerHTML = "<span></span><span>" + L.fa(l.qty) + " عدد</span>";
      li.firstChild.textContent = l.item.name;
      items.appendChild(li);
    });
    if (!C.count()) {
      var li = document.createElement("li");
      li.innerHTML = "<span>" + (pkg ? "پکیج " + pkg : "منو پس از مشاوره") + "</span><span>—</span>";
      items.appendChild(li);
    }
    var sub = C.subtotal(), srv = services();
    L.tween($("[data-co-subtotal]"), sub);
    $("[data-co-services]").textContent = srv ? L.fa(srv) + " تومان" : "—";
    $("[data-co-shipping]").textContent = sub >= 15000000 ? "رایگان" : "۲۸۰ تا ۶۵۰ هزار تومان";
    L.tween($("[data-co-deposit]"), Math.round((sub + srv) / 2));
  };
  form.addEventListener("change", renderSummary);
  form.addEventListener("input", renderSummary);
  C.on(renderSummary);

  /* ---- Validation ---- */
  var rules = {
    guests: function () { return guests() >= 10; },
    time: function () { return !!F("time").value; },
    address: function () { return F("address").value.trim().length >= 10; },
    name: function () { return F("name").value.trim().length >= 2; },
    mobile: function () { return /^09\d{9}$/.test(L.toEn(F("mobile").value).replace(/[\s-]/g, "")); },
    email: function () { return !F("email").value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(F("email").value.trim()); },
  };

  var mark = function (el, ok) {
    var f = el.closest("[data-field]");
    if (!f) return;
    f.classList.toggle("is-invalid", !ok);
    el.setAttribute("aria-invalid", String(!ok));
    var err = f.querySelector(".field__error");
    if (err && err.id) el.setAttribute("aria-describedby", [err.id, el.id + "-hint"].filter(function (x) { return document.getElementById(x); }).join(" "));
  };

  Object.keys(rules).forEach(function (k) {
    var el = F(k);
    el.addEventListener("blur", function () { if (el.value) mark(el, rules[k]()); });
    el.addEventListener("input", function () { if (el.closest(".is-invalid")) mark(el, rules[k]()); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = [];
    Object.keys(rules).forEach(function (k) {
      var ok = rules[k]();
      mark(F(k), ok);
      if (!ok) bad.push(F(k));
    });
    var dateField = dates.closest("[data-field]");
    var dateOk = !!form.querySelector('[name="date"]:checked');
    dateField.classList.toggle("is-invalid", !dateOk);
    if (!dateOk) bad.splice(2, 0, dates.querySelector("input"));
    var termsOk = F("terms").checked;
    $("[data-terms-error]").style.display = termsOk ? "" : "flex";
    if (!termsOk) bad.push(F("terms"));

    var alert = $("[data-form-alert]");
    if (bad.length) {
      alert.hidden = false;
      alert.querySelector("span").textContent = L.fa(bad.length) + " مورد هنوز کامل نیست. موارد قرمز را بررسی کنید.";
      bad[0].focus();
      return;
    }
    alert.hidden = true;

    var code = "LQ-1405-" + String(Math.floor(1000 + Math.random() * 9000));
    var mobile = L.toEn(F("mobile").value).replace(/[\s-]/g, "");
    var order = {
      code: code,
      mobile: mobile,
      createdAt: Date.now(),
      date: form.querySelector('[name="date"]:checked').value,
      time: F("time").value,
      guests: guests(),
      event: form.querySelector('[name="event"]:checked').value,
      items: C.get().items,
      package: pkg || "",
    };
    try { localStorage.setItem("loghmeh.lastOrder", JSON.stringify(order)); } catch (err) { /* ignore */ }
    C.clear();

    $("[data-checkout]").hidden = true;
    $("[data-checkout-head]").hidden = true;
    var s = $("[data-success]");
    s.hidden = false;
    $("[data-s-code]").textContent = code;
    $("[data-s-mobile]").textContent = L.faDigits(mobile);
    $("[data-s-track]").href = L.url("track.html") + "?code=" + code;
    window.scrollTo({ top: 0, behavior: L.reducedMotion.matches ? "auto" : "smooth" });
    s.focus({ preventScroll: true });
  });

  $("[data-copy]").addEventListener("click", function () {
    var code = $("[data-s-code]").textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { L.toast("کد پیگیری کپی شد"); });
  });

  renderSummary();
})();
