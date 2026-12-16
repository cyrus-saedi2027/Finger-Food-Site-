/* product.js — live total next to the quantity stepper. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  var buy = document.querySelector("[data-buy]");
  if (!buy || !L) return;
  var input = buy.querySelector("[data-qty]");
  var total = buy.querySelector("[data-total]");
  var price = Number(buy.getAttribute("data-price"));
  var sync = function () {
    var min = Number(input.getAttribute("min")), step = Number(input.getAttribute("step"));
    var v = Number(L.toEn(input.value)) || min;
    total.textContent = L.fa(Math.max(min, v) * price);
    buy.querySelector('[data-step="-1"]').disabled = v <= min;
  };
  input.addEventListener("input", sync);
  input.addEventListener("change", function () {
    var min = Number(input.getAttribute("min")), step = Number(input.getAttribute("step"));
    var v = Number(L.toEn(input.value)) || min;
    v = Math.max(min, Math.round((v - min) / step) * step + min);
    input.value = L.faDigits(v);
    sync();
  });
  sync();
})();
