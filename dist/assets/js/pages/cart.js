/* cart.js — the order basket: quantities, removal with undo, totals. */
(function () {
  "use strict";
  var L = window.Loghmeh;
  if (!L) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var C = L.Cart;
  var FREE = 15000000;
  var list = $("[data-cart-list]");
  var filled = $("[data-cart-filled]");
  var empty = $("[data-cart-empty]");
  var renderedIds = "";

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var minus = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>';
  var plus = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
  var trash = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';

  var lineHtml = function (l) {
    var m = l.item;
    var href = L.url("menu/" + m.id + ".html");
    return '<li class="cart-line" data-line="' + m.id + '">' +
      '<a class="cart-line__img" href="' + href + '" style="--tint:' + m.tint + '" tabindex="-1" aria-hidden="true"><img src="' + L.url("assets/img/food/" + m.art + ".svg") + '" alt="" width="80" height="80"></a>' +
      '<div><p class="cart-line__name"><a href="' + href + '">' + esc(m.name) + "</a></p>" +
      '<p class="cart-line__unit">' + L.fa(m.price) + " تومان · حداقل " + L.fa(m.min) + " عدد</p></div>" +
      '<div class="cart-line__controls">' +
      '<div class="stepper"><button type="button" data-step="-1" aria-label="کم کردن ' + L.fa(m.step) + ' عدد ' + esc(m.name) + '">' + minus + "</button>" +
      '<input type="text" inputmode="numeric" data-num-input min="' + m.min + '" step="' + m.step + '" max="2000" value="' + L.faDigits(l.qty) + '" aria-label="تعداد ' + esc(m.name) + '" data-line-qty>' +
      '<button type="button" data-step="1" aria-label="افزودن ' + L.fa(m.step) + ' عدد ' + esc(m.name) + '">' + plus + "</button></div>" +
      '<button class="cart-line__remove" type="button" data-remove="' + m.id + '">' + trash + "حذف</button></div>" +
      '<p class="cart-line__total"><span data-line-total>' + L.fa(l.total) + "</span> تومان</p>" +
      "</li>";
  };

  var render = function () {
    var lines = C.lines();
    var ids = lines.map(function (l) { return l.item.id; }).join(",");
    filled.hidden = !lines.length;
    empty.hidden = !!lines.length;
    $("[data-cart-sub]").textContent = lines.length
      ? L.fa(lines.length) + " قلم، " + L.fa(C.pieces()) + " لقمه"
      : "";
    if (!lines.length) { renderedIds = ""; return; }
    if (ids !== renderedIds) {
      list.innerHTML = lines.map(lineHtml).join("");
      renderedIds = ids;
    } else {
      lines.forEach(function (l) {
        var row = list.querySelector('[data-line="' + l.item.id + '"]');
        L.tween(row.querySelector("[data-line-total]"), l.total);
        var input = row.querySelector("[data-line-qty]");
        if (document.activeElement !== input) input.value = L.faDigits(l.qty);
      });
    }
    list.querySelectorAll(".cart-line").forEach(function (row) {
      var m = L.byId[row.getAttribute("data-line")];
      row.querySelector('[data-step="-1"]').disabled = C.qty(m.id) <= m.min;
    });
    var sub = C.subtotal();
    $("[data-pieces]").textContent = L.fa(C.pieces());
    L.tween($("[data-subtotal]"), sub);
    L.tween($("[data-total]"), sub);
    L.tween($("[data-deposit]"), Math.round(sub / 2));
    $("[data-shipping]").textContent = sub >= FREE ? "رایگان" : "پس از ثبت نشانی";
    var left = L.data.site.minOrder - C.pieces();
    $("[data-min-warn]").hidden = left <= 0;
    if (left > 0) $("[data-min-left]").textContent = L.fa(left) + " لقمه‌ی دیگر اضافه کنید.";
    var go = $("[data-to-checkout]");
    go.setAttribute("aria-disabled", String(left > 0));
  };

  list.addEventListener("input", function (e) {
    var input = e.target.closest("[data-line-qty]");
    if (!input) return;
    var id = input.closest("[data-line]").getAttribute("data-line");
    var m = L.byId[id];
    var v = Number(L.toEn(input.value));
    if (v >= m.min) C.set(id, v);
  });

  list.addEventListener("change", function (e) {
    var input = e.target.closest("[data-line-qty]");
    if (!input) return;
    var id = input.closest("[data-line]").getAttribute("data-line");
    var m = L.byId[id];
    var v = Number(L.toEn(input.value)) || m.min;
    v = Math.max(m.min, Math.round((v - m.min) / m.step) * m.step + m.min);
    input.value = L.faDigits(v);
    C.set(id, v);
  });

  document.addEventListener("click", function (e) {
    var r = e.target.closest("[data-remove]");
    if (r) {
      var id = r.getAttribute("data-remove");
      var prev = C.remove(id);
      L.toast(L.byId[id].name + " از سفارش حذف شد", {
        action: { label: "بازگردانی", onClick: function () { C.set(id, prev); } },
        duration: 7000,
      });
    }
    if (e.target.closest("[data-cart-clear]")) {
      var snapshot = JSON.parse(JSON.stringify(C.get().items));
      var n = Object.keys(snapshot).length;
      C.clear();
      L.toast(L.fa(n) + " قلم از سبد حذف شد", {
        action: { label: "بازگردانی", onClick: function () { C.replace(snapshot); } },
        duration: 8000,
      });
    }
  });

  C.on(render);
})();
