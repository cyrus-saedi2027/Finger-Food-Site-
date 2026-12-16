/* packages.js — totals per package follow the guest count. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  var input = document.querySelector("[data-guests]");
  if (!input || !L) return;
  var sync = function () {
    var g = Math.max(20, Number(L.toEn(input.value)) || 20);
    document.querySelectorAll("[data-per]").forEach(function (t) {
      t.querySelector("[data-g]").textContent = L.fa(g);
      L.tween(t.querySelector("[data-sum]"), Number(t.getAttribute("data-per")) * g);
      var a = t.querySelector("[data-pk-link]");
      if (a) a.href = a.href.replace(/&guests=\d+/, "") + "&guests=" + g;
    });
  };
  input.addEventListener("input", sync);
  input.addEventListener("change", function () {
    var g = Math.max(20, Number(L.toEn(input.value)) || 20);
    input.value = L.faDigits(g);
    sync();
  });
  sync();
})();
