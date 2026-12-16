/* track.js — order status timeline (interface only).
   Replace `lookup` with a call to your order API before launch. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  if (!L) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var form = $("[data-track-form]");
  var result = $("[data-track-result]");
  if (!form) return;
  var code = $("#code"), mobile = $("#track-mobile");
  var params = new URLSearchParams(location.search);
  if (params.get("code")) code.value = params.get("code");

  var STEPS = [
    ["ثبت شد", "سفارش و جزئیات مراسم دریافت شد", "receipt"],
    ["تأیید و پیش‌پرداخت", "منو و زمان تحویل نهایی شد", "badge-check"],
    ["در حال آماده‌سازی", "صبح روز مراسم در آشپزخانه", "chef-hat"],
    ["در راه", "پیک با جعبه‌های گرم‌نگه‌دار حرکت کرد", "truck"],
    ["تحویل شد", "نوش جان مهمان‌ها", "hand-platter"],
  ];
  var ICON = {
    check: '<path d="M20 6 9 17l-5-5"/>',
  };

  var lookup = function (c, m) {
    var last = null;
    try { last = JSON.parse(localStorage.getItem("loghmeh.lastOrder") || "null"); } catch (e) { last = null; }
    if (last && last.code === c && last.mobile === m) return { code: c, stage: 1, date: last.date };
    if (c === "LQ-1405-0371") return { code: c, stage: 2, date: null };
    return null;
  };

  var setInvalid = function (el, bad) {
    el.closest("[data-field]").classList.toggle("is-invalid", bad);
    el.setAttribute("aria-invalid", String(bad));
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var c = L.toEn(code.value).trim().toUpperCase().replace(/\s/g, "");
    var m = L.toEn(mobile.value).replace(/[\s-]/g, "");
    var cOk = /^LQ-\d{4}-\d{4}$/.test(c), mOk = /^09\d{9}$/.test(m);
    setInvalid(code, !cOk);
    setInvalid(mobile, !mOk);
    if (!cOk) { code.focus(); return; }
    if (!mOk) { mobile.focus(); return; }
    var order = lookup(c, m);
    if (!order) {
      setInvalid(code, true);
      code.closest("[data-field]").querySelector(".field__error span").textContent =
        "سفارشی با این کد و شماره پیدا نکردیم. کد را از پیامک تأیید دوباره بخوانید یا با " + L.data.site.phone + " تماس بگیرید.";
      code.focus();
      return;
    }
    $("[data-t-code]").textContent = order.code;
    $("[data-t-badge]").textContent = STEPS[order.stage][0];
    var tl = $("[data-timeline]");
    tl.innerHTML = "";
    STEPS.forEach(function (s, i) {
      var li = document.createElement("li");
      li.className = "timeline__item" + (i < order.stage ? " is-done" : i === order.stage ? " is-current" : "");
      li.innerHTML = '<span class="timeline__dot">' + (i < order.stage ? '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON.check + "</svg>" : "") + '</span><div><p class="timeline__title"></p><p class="timeline__meta"></p></div>';
      li.querySelector(".timeline__title").textContent = s[0];
      li.querySelector(".timeline__meta").textContent = i === order.stage ? "اکنون: " + s[1] : s[1];
      if (i === order.stage) li.setAttribute("aria-current", "step");
      tl.appendChild(li);
    });
    form.hidden = true;
    result.hidden = false;
    $("[data-t-code]").setAttribute("tabindex", "-1");
    $("[data-t-code]").focus();
  });

  $("[data-track-again]").addEventListener("click", function () {
    result.hidden = true;
    form.hidden = false;
    code.value = "";
    code.focus();
  });
})();
