/* ==========================================================================
   planner.js — the party planner (home teaser and planner page).
   pieces per guest = first hour + extra hours, ×1.4 when it replaces a meal.
   ========================================================================== */
(function () {
  "use strict";
  var L = window.Loghmeh;
  if (!L) return;

  var GROUP = { savory: 0, skewer: 0, cup: 0, sweet: 1, drink: 2 };
  var avg = [0, 0, 0], cnt = [0, 0, 0];
  L.data.menu.forEach(function (m) { var g = GROUP[m.cat]; avg[g] += m.price; cnt[g]++; });
  avg = avg.map(function (s, i) { return s / (cnt[i] || 1); });

  var roundTo = function (n, step) { return Math.max(step, Math.round(n / step) * step); };

  var compute = function (s) {
    var ev = L.data.events.filter(function (e) { return e.key === s.event; })[0] || L.data.events[0];
    var per = ev.plan.first + (s.hours - 1) * ev.plan.extra;
    if (s.meal) per *= 1.4;
    var pieces = roundTo(s.guests * per, 6);
    var parts = ev.plan.mix.map(function (f) { return Math.round(pieces * f); });
    parts[0] = pieces - parts[1] - parts[2];
    var cost = (parts[0] * avg[0] + parts[1] * avg[1] + parts[2] * avg[2]) * s.tier;
    return { ev: ev, per: per, pieces: pieces, parts: parts, low: cost * 0.92, high: cost * 1.08 };
  };

  /* Spread the pieces of each group across the event's suggested dishes. */
  var suggest = function (r) {
    var picks = r.ev.suggested.map(function (id) { return L.byId[id]; }).filter(Boolean);
    var out = {};
    [0, 1, 2].forEach(function (g) {
      var group = picks.filter(function (m) { return GROUP[m.cat] === g; });
      if (!group.length) {
        group = L.data.menu.filter(function (m) { return GROUP[m.cat] === g && m.events.indexOf(r.ev.key) > -1; }).slice(0, 1);
      }
      var each = r.parts[g] / (group.length || 1);
      group.forEach(function (m) { out[m.id] = Math.max(m.min, roundTo(each, m.step)); });
    });
    return out;
  };

  document.querySelectorAll("[data-planner]").forEach(function (root) {
    var form = root.querySelector("form");
    var out = function (k) { return root.querySelector('[data-out="' + k + '"]'); };
    var range = form.querySelector('[name="guests"]');
    var last = null;

    var params = new URLSearchParams(location.search);
    if (params.get("event")) {
      var r0 = form.querySelector('[name="event"][value="' + params.get("event") + '"]');
      if (r0) r0.checked = true;
    }
    if (params.get("guests")) range.value = params.get("guests");

    var read = function () {
      var v = function (n, d) { var el = form.querySelector('[name="' + n + '"]:checked'); return el ? el.value : d; };
      return {
        event: v("event", "parties"),
        hours: Number(v("hours", 2)),
        meal: v("meal", "0") === "1",
        tier: Number(v("tier", 1)),
        guests: Number(range.value),
      };
    };

    var render = function () {
      var s = read();
      var r = compute(s);
      last = { s: s, r: r };
      range.style.setProperty("--p", ((s.guests - range.min) / (range.max - range.min)) * 100 + "%");
      out("guests").textContent = L.fa(s.guests);
      L.tween(out("pieces"), r.pieces);
      out("per").textContent = L.fa(Math.round(r.per * 10) / 10);
      ["savory", "sweet", "drink"].forEach(function (k, i) {
        L.tween(out(k), r.parts[i]);
        var bar = root.querySelector('[data-bar="' + i + '"]');
        if (bar) bar.style.flexGrow = r.parts[i];
      });
      out("budget").textContent = L.million(r.low) + " تا " + L.million(r.high) + " میلیون تومان";
      var link = root.querySelector("[data-planner-link]");
      if (link) link.href = L.url("planner.html") + "?event=" + s.event + "&guests=" + s.guests;
      var list = out("items");
      if (list) {
        var sug = suggest(r);
        list.innerHTML = "";
        Object.keys(sug).forEach(function (id) {
          var li = document.createElement("li");
          li.className = "tag";
          li.textContent = L.byId[id].name + " · " + L.fa(sug[id]);
          list.appendChild(li);
        });
      }
    };

    form.addEventListener("input", render);
    form.addEventListener("change", render);
    render();

    var fill = root.querySelector("[data-planner-fill]");
    if (fill) {
      fill.addEventListener("click", function () {
        var previous = JSON.parse(JSON.stringify(L.Cart.get().items));
        var sug = suggest(last.r);
        L.Cart.replace(sug);
        L.toast("ترکیب پیشنهادی (" + L.fa(Object.keys(sug).length) + " قلم) جای سبد سفارش نشست", {
          action: Object.keys(previous).length
            ? { label: "بازگرداندن سبد قبلی", onClick: function () { L.Cart.replace(previous); L.toast("سبد قبلی برگشت"); } }
            : { label: "دیدن سفارش", href: L.url("cart.html") },
          duration: 8000,
        });
      });
    }
  });

  L.planner = { compute: compute, suggest: suggest };
})();
