/* faq.js — filter questions as you type; open the ones that match. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var input = $("[data-faq-search]");
  if (!input) return;
  var items = $$("[data-faq]");
  var groups = $$("[data-faq-group]");
  var empty = $("[data-faq-empty]");
  var norm = function (s) { return String(s).replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/‌/g, " ").toLowerCase(); };

  var apply = function () {
    var q = norm(input.value.trim());
    var n = 0;
    items.forEach(function (d) {
      var ok = !q || norm(d.textContent).indexOf(q) > -1;
      d.hidden = !ok;
      if (q && ok) d.open = true;
      if (ok) n++;
    });
    groups.forEach(function (g) { g.hidden = !$$("[data-faq]", g).some(function (d) { return !d.hidden; }); });
    empty.hidden = n > 0;
    if (!n) $("[data-faq-empty-title]").textContent = "برای «" + input.value.trim() + "» پاسخی پیدا نشد";
  };
  var t;
  input.addEventListener("input", function () { clearTimeout(t); t = setTimeout(apply, 120); });
  $("[data-faq-clear]").addEventListener("click", function () { input.value = ""; apply(); input.focus(); });
})();
