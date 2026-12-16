/* menu.js — category, event and diet filters, search and sort, with an
   empty state that names what was searched. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var dishes = $$("[data-dish]");
  var groups = $$("[data-group]");
  var search = $("[data-search]");
  var sort = $("[data-sort]");
  var count = $("[data-count]");
  var empty = $("[data-empty]");
  var emptyTitle = $("[data-empty-title]");

  var state = { cat: "all", event: "all", veg: false, q: "", sort: "order" };

  var params = new URLSearchParams(location.search);
  if (params.get("event")) state.event = params.get("event");
  if (location.hash && $('[data-cat-filter="' + location.hash.slice(1) + '"]')) state.cat = location.hash.slice(1);

  var norm = function (s) { return L.toEn(String(s)).replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/‌/g, " ").toLowerCase(); };

  var apply = function () {
    var q = norm(state.q.trim());
    var shown = 0;
    dishes.forEach(function (d) {
      var item = L.byId[d.getAttribute("data-dish")];
      var hay = norm(item.name + " " + d.querySelector(".dish__desc").textContent + " " + (item.tags.indexOf("veg") > -1 ? "گیاهی" : ""));
      var ok =
        (state.cat === "all" || item.cat === state.cat) &&
        (state.event === "all" || item.events.indexOf(state.event) > -1) &&
        (!state.veg || item.tags.indexOf("veg") > -1) &&
        (!q || hay.indexOf(q) > -1);
      d.hidden = !ok;
      if (ok) { shown++; d.classList.add("is-in"); }
    });
    groups.forEach(function (g) {
      var grid = g.querySelector(".dish-grid");
      var cards = $$("[data-dish]", grid);
      cards.sort(function (a, b) {
        var pa = +a.getAttribute("data-price"), pb = +b.getAttribute("data-price");
        if (state.sort === "price-asc") return pa - pb;
        if (state.sort === "price-desc") return pb - pa;
        return +a.getAttribute("data-order") - +b.getAttribute("data-order");
      }).forEach(function (c) { grid.appendChild(c); });
      g.hidden = !cards.some(function (c) { return !c.hidden; });
    });
    count.textContent = L.fa(shown) + " لقمه";
    empty.hidden = shown > 0;
    if (!shown) {
      emptyTitle.textContent = state.q.trim()
        ? "برای «" + state.q.trim() + "» لقمه‌ای پیدا نشد"
        : "با این فیلترها لقمه‌ای پیدا نشد";
    }
    $$("[data-cat-filter]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-cat-filter") === state.cat)); });
    $$("[data-event-filter]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-event-filter") === state.event)); });
    $$("[data-tag-filter]").forEach(function (b) { b.setAttribute("aria-pressed", String(state.veg)); });
  };

  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-cat-filter]");
    var ev = e.target.closest("[data-event-filter]");
    var t = e.target.closest("[data-tag-filter]");
    if (c) {
      state.cat = c.getAttribute("data-cat-filter");
      history.replaceState(null, "", state.cat === "all" ? location.pathname + location.search : "#" + state.cat);
    }
    if (ev) state.event = ev.getAttribute("data-event-filter");
    if (t) state.veg = !state.veg;
    if (e.target.closest("[data-clear]")) {
      state = { cat: "all", event: "all", veg: false, q: "", sort: state.sort };
      search.value = "";
    }
    if (c || ev || t || e.target.closest("[data-clear]")) apply();
  });

  var timer;
  search.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(function () { state.q = search.value; apply(); }, 120);
  });
  sort.addEventListener("change", function () { state.sort = sort.value; apply(); });

  apply();
})();
