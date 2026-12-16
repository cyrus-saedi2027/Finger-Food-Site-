/* contact.js — validation and confirmation. Connect the submit to your
   inbox (form endpoint or API) before launch. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var form = $("[data-contact-form]");
  if (!form || !L) return;
  var done = $("[data-contact-done]");
  var F = function (n) { return form.elements.namedItem(n); };
  var rules = {
    cname: function (v) { return v.trim().length >= 2; },
    cphone: function (v) { return /^0\d{10}$/.test(L.toEn(v).replace(/[\s-]/g, "")); },
    cmsg: function (v) { return v.trim().length >= 8; },
  };
  var check = function (name) {
    var el = F(name), ok = rules[name](el.value);
    el.closest("[data-field]").classList.toggle("is-invalid", !ok);
    el.setAttribute("aria-invalid", String(!ok));
    el.setAttribute("aria-describedby", el.id + "-error");
    return ok;
  };
  Object.keys(rules).forEach(function (n) {
    F(n).addEventListener("blur", function () { if (F(n).value) check(n); });
    F(n).addEventListener("input", function () { if (F(n).closest(".is-invalid")) check(n); });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (n) { return !check(n); });
    if (bad.length) { F(bad[0]).focus(); return; }
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
  $("[data-contact-again]").addEventListener("click", function () {
    form.reset();
    done.hidden = true;
    form.hidden = false;
    F("cname").focus();
  });
  // highlight today in the opening hours (Sat–Wed / Thu / Fri)
  var day = new Date().getDay();
  var row = day === 5 ? 2 : day === 4 ? 1 : 0;
  var r = document.querySelector('[data-day="' + row + '"]');
  if (r) r.classList.add("is-today");
})();
