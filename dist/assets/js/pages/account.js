/* account.js — mobile + one-time code sign-in (interface only).
   Hook `sendCode` and `verify` to your SMS / auth backend before launch. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  if (!L) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var steps = {
    phone: $('[data-auth-step="phone"]'),
    code: $('[data-auth-step="code"]'),
    done: $('[data-auth-step="done"]'),
  };
  if (!steps.phone) return;
  var KEY = "loghmeh.session";
  var mobileInput = $("#login-mobile");
  var otp = $$("[data-otp]");
  var timer;

  var show = function (name) {
    Object.keys(steps).forEach(function (k) { steps[k].hidden = k !== name; });
  };
  var clean = function (v) { return L.toEn(v).replace(/[\s-]/g, ""); };
  var setInvalid = function (el, bad) {
    var f = el.closest("[data-field]");
    f.classList.toggle("is-invalid", bad);
    el.setAttribute("aria-invalid", String(bad));
  };

  var startTimer = function () {
    var left = 119;
    var out = $("[data-timer]");
    var p = $("[data-resend]");
    clearInterval(timer);
    p.innerHTML = 'ارسال دوباره‌ی کد تا <b data-timer>۰۱:۵۹</b>';
    out = $("[data-timer]");
    timer = setInterval(function () {
      left--;
      out.textContent = L.faDigits("0" + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"));
      if (left <= 0) {
        clearInterval(timer);
        p.innerHTML = '<button class="link-arrow" type="button" data-resend-btn style="border:0;background:none;cursor:pointer">ارسال دوباره‌ی کد</button>';
      }
    }, 1000);
  };

  var session = null;
  try { session = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { session = null; }
  if (session) { $("[data-who]").textContent = L.faDigits(session.mobile); show("done"); }

  steps.phone.addEventListener("submit", function (e) {
    e.preventDefault();
    var m = clean(mobileInput.value);
    var ok = /^09\d{9}$/.test(m);
    setInvalid(mobileInput, !ok);
    if (!ok) { mobileInput.focus(); return; }
    $("[data-sent-to]").textContent = L.faDigits(m);
    show("code");
    otp.forEach(function (i) { i.value = ""; i.classList.remove("is-filled"); });
    otp[0].focus();
    startTimer();
  });

  $("[data-edit-phone]").addEventListener("click", function () { show("phone"); mobileInput.focus(); });

  otp.forEach(function (input, i) {
    input.addEventListener("input", function () {
      var v = L.toEn(input.value).replace(/\D/g, "");
      if (v.length > 1) {
        // pasted the whole code
        v.split("").slice(0, otp.length - i).forEach(function (ch, k) { otp[i + k].value = ch; otp[i + k].classList.add("is-filled"); });
        otp[Math.min(otp.length - 1, i + v.length - 1)].focus();
        return;
      }
      input.value = v.slice(-1);
      input.classList.toggle("is-filled", !!v);
      if (v && otp[i + 1]) otp[i + 1].focus();
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !input.value && otp[i - 1]) otp[i - 1].focus();
    });
  });

  steps.code.addEventListener("submit", function (e) {
    e.preventDefault();
    var code = otp.map(function (i) { return i.value; }).join("");
    var ok = /^\d{6}$/.test(code);
    otp[0].closest("[data-field]").classList.toggle("is-invalid", !ok);
    if (!ok) { (otp.filter(function (i) { return !i.value; })[0] || otp[0]).focus(); return; }
    clearInterval(timer);
    var m = clean(mobileInput.value);
    try { localStorage.setItem(KEY, JSON.stringify({ mobile: m })); } catch (err) { /* ignore */ }
    $("[data-who]").textContent = L.faDigits(m);
    show("done");
    L.toast("وارد حساب شدید");
  });

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-resend-btn]")) { startTimer(); L.toast("کد تازه پیامک شد"); }
    if (e.target.closest("[data-logout]")) {
      try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
      show("phone");
      L.toast("از حساب خارج شدید");
    }
  });
})();
