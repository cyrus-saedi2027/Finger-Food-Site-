/* home.js — the serving stand: tap a dish to take a bite. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  var stand = document.querySelector("[data-stand]");
  if (!stand || !L) return;

  var bite = function (item) {
    if (item.classList.contains("b2")) {
      // Third tap: the plate is refilled.
      item.classList.remove("b1", "b2");
      if (!L.reducedMotion.matches) {
        item.style.animation = "none";
        void item.offsetWidth;
        item.style.animation = "drop 900ms var(--ease-out) both";
      }
      return;
    }
    item.classList.add(item.classList.contains("b1") ? "b2" : "b1");
    if (!L.reducedMotion.matches) {
      item.classList.remove("crunch");
      void item.offsetWidth;
      item.classList.add("crunch");
    }
  };

  stand.addEventListener("click", function (e) {
    var item = e.target.closest("[data-bite]");
    if (item) bite(item);
  });

  // A single wink once the dishes have landed.
  if (!L.reducedMotion.matches) {
    setTimeout(function () {
      var first = stand.querySelector("[data-bite]");
      if (first && !first.className.match(/b\d/)) bite(first);
    }, 2600);
  }
})();
