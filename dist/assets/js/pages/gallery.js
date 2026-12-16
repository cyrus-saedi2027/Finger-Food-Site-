/* gallery.js — filter by event, lightbox with keyboard navigation. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var shots = $$(".shot");
  var box = $("[data-lightbox]");
  if (!box || !shots.length) return;
  var current = 0, opener = null;

  var visible = function () { return shots.filter(function (s) { return !s.hidden; }); };

  var show = function (shot) {
    var btn = $(".shot__btn", shot);
    current = shots.indexOf(shot);
    $("[data-lb-media]").innerHTML = $("span", btn).innerHTML;
    $("[data-lb-media]").style.setProperty("--tint", btn.style.getPropertyValue("--tint"));
    $("[data-lb-title]").textContent = $(".shot__cap strong", btn).textContent;
    $("[data-lb-meta]").textContent = $(".shot__cap span", btn).textContent;
  };

  var step = function (dir) {
    var v = visible();
    var i = v.indexOf(shots[current]);
    show(v[(i + dir + v.length) % v.length]);
  };

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-shot]");
    if (b) { opener = b; show(b.closest(".shot")); box.showModal(); }
    var f = e.target.closest("[data-g-filter]");
    if (f) {
      var k = f.getAttribute("data-g-filter");
      $$("[data-g-filter]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === f)); });
      shots.forEach(function (s) {
        s.hidden = k !== "all" && s.getAttribute("data-event") !== k;
        if (!s.hidden) s.classList.add("is-in");
      });
    }
  });
  $("[data-lb-prev]").addEventListener("click", function () { step(-1); });
  $("[data-lb-next]").addEventListener("click", function () { step(1); });
  $("[data-lb-close]").addEventListener("click", function () { box.close(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  box.addEventListener("close", function () { if (opener) opener.focus(); });
  box.addEventListener("keydown", function (e) {
    // RTL: the left arrow moves to the next picture
    if (e.key === "ArrowLeft") step(1);
    if (e.key === "ArrowRight") step(-1);
  });
})();
