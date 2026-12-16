import { MENU, CATEGORIES, TAGS, byId } from "../data/menu.mjs";
import { EVENTS, eventByKey } from "../data/events.mjs";
import { SITE } from "../data/site.mjs";
import { icon, arrow, fa, toman } from "../partials/helpers.mjs";
import { pageHero, dishCard, sectionHead, biteFrame } from "../partials/components.mjs";
import { compose, emptyPlate } from "../art/scenes.mjs";

const menuPage = {
  path: "menu.html",
  nav: "menu",
  title: "منوی فینگرفود و قیمت‌ها",
  description: `منوی کامل ${MENU.length} لقمه‌ی شور، شیرین و نوشیدنی برای مراسم‌ها، با قیمت هر عدد و حداقل سفارش.`,
  scripts: ["pages/menu"],
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "منو" }],
  eyebrow: `${fa(MENU.length)} لقمه، همه همان روز مراسم`,
  title: "منو را خودتان بچینید",
  lead: "قیمت‌ها برای هر عدد است. روی + بزنید تا حداقل تعداد هر لقمه به سفارش اضافه شود. تعداد را در سبد سفارش تغییر می‌دهید.",
  art: compose(u, "tray"),
  badge: `<span><strong>${fa(MENU.length)}</strong>لقمه</span>`,
})}
<div class="filterbar" data-filterbar>
  <div class="container filterbar__inner">
    <div class="filterbar__chips" role="group" aria-label="دسته‌بندی منو">
      <button class="chip" type="button" data-cat-filter="all" aria-pressed="true">همه <span class="count">${fa(MENU.length)}</span></button>
      ${CATEGORIES.map((c) => `<button class="chip" type="button" data-cat-filter="${c.key}" aria-pressed="false">${c.label} <span class="count">${fa(MENU.filter((m) => m.cat === c.key).length)}</span></button>`).join("")}
    </div>
    <div class="filterbar__tools">
      <div class="input-group">
        <label class="sr-only" for="menu-search">جست‌وجو در منو</label>
        ${icon("search")}
        <input class="input" id="menu-search" type="search" placeholder="جست‌وجو: برگر، گیاهی، زعفران…" autocomplete="off" data-search>
      </div>
      <label class="sr-only" for="menu-sort">مرتب‌سازی</label>
      <select class="select" id="menu-sort" data-sort>
        <option value="order">پیشنهاد ما</option>
        <option value="price-asc">ارزان‌ترین</option>
        <option value="price-desc">گران‌ترین</option>
      </select>
    </div>
  </div>
</div>
<section class="section" style="padding-top:var(--s-7)" aria-label="فهرست لقمه‌ها">
  <div class="container">
    <div class="menu-sub">
      <div class="events-filter" role="group" aria-label="مناسب برای">
        <button class="chip" type="button" data-event-filter="all" aria-pressed="true">همه‌ی مراسم‌ها</button>
        ${EVENTS.map((e) => `<button class="chip" type="button" data-event-filter="${e.key}" aria-pressed="false">${icon(e.icon)}${e.short}</button>`).join("")}
        <button class="chip" type="button" data-tag-filter="veg" aria-pressed="false">${icon("leaf")}فقط گیاهی</button>
      </div>
      <p class="result-count" aria-live="polite" data-count>${fa(MENU.length)} لقمه</p>
    </div>
    ${CATEGORIES.map(
      (c) => `
    <section class="menu-group" id="${c.key}" data-group="${c.key}" aria-labelledby="g-${c.key}">
      <div class="menu-group__head">
        <h2 id="g-${c.key}">${c.label}</h2>
        <p>${c.intro}</p>
      </div>
      <div class="dish-grid">
        ${MENU.filter((m) => m.cat === c.key).map((m) => dishCard(u, m, MENU.indexOf(m))).join("")}
      </div>
    </section>`
    ).join("")}
    <div class="empty" data-empty hidden>
      <div class="empty__art">${emptyPlate()}</div>
      <h2 class="empty__title" data-empty-title>لقمه‌ای با این مشخصات پیدا نشد</h2>
      <p class="empty__text">کلمه‌ی کوتاه‌تری امتحان کنید یا فیلترها را بردارید. اگر لقمه‌ی خاصی می‌خواهید، به ما بگویید؛ شاید برایتان بپزیم.</p>
      <button class="btn" type="button" data-clear>پاک کردن فیلترها</button>
    </div>
    <p class="notice" style="margin-top:var(--s-8)">${icon("info")}<span>حداقل کل سفارش ${fa(SITE.minOrder)} لقمه است. برای مراسم‌های بیش از ۱۰۰ نفر، یک هفته قبل سفارش بدهید. قیمت‌ها به تومان و بدون هزینه‌ی ارسال و پرسنل است.</span></p>
  </div>
</section>`,
};

const productPage = (d) => ({
  path: `menu/${d.id}.html`,
  nav: "menu",
  title: d.name,
  description: `${d.name}: ${d.desc} قیمت هر عدد ${toman(d.price)} تومان، حداقل سفارش ${fa(d.min)} عدد.`,
  scripts: ["pages/product"],
  body: (u) => {
    const cat = CATEGORIES.find((c) => c.key === d.cat);
    return `
<section class="section" style="padding-top:var(--s-6)">
  <div class="container">
    <nav class="crumbs" aria-label="مسیر صفحه" style="margin-bottom:var(--s-6)">
      <ol><li><a href="${u("index.html")}">خانه</a></li><li><a href="${u("menu.html")}">منو</a></li><li><a href="${u(`menu.html#${d.cat}`)}">${cat.label}</a></li><li><span aria-current="page">${d.name}</span></li></ol>
    </nav>
    <div class="product">
      <div class="product__visual" data-reveal="scale">
        <div class="dish__visual">
          <div class="dish__media" style="--tint:${d.tint}">
            <img src="${u(`assets/img/food/${d.art}.svg`)}" alt="تصویر ${d.name}" width="200" height="200">
          </div>
          <span class="product__seal" aria-hidden="true"><span><strong>${d.weight.split(" ")[0]}</strong>${d.weight.split(" ").slice(1).join(" ")}</span></span>
        </div>
      </div>
      <div class="product__info">
        <div class="cluster">${d.tags.map((t) => `<span class="badge${TAGS[t].tone ? ` badge--${TAGS[t].tone}` : ""}">${TAGS[t].label}</span>`).join("")}<span class="badge">${cat.label}</span></div>
        <h1 class="product__title">${d.name}</h1>
        <p class="lead">${d.long}</p>
        <p class="product__price">${toman(d.price)} <small>تومان برای هر عدد</small></p>
        <div class="product__buy" data-buy data-price="${d.price}">
          <div class="product__buy-row">
            <div class="stepper stepper--lg">
              <button type="button" data-step="-1" aria-label="کم کردن ${fa(d.step)} عدد">${icon("minus")}</button>
              <label class="sr-only" for="qty">تعداد</label>
              <input id="qty" type="text" inputmode="numeric" data-num-input min="${d.min}" step="${d.step}" max="2000" value="${fa(d.min)}" data-qty>
              <button type="button" data-step="1" aria-label="افزودن ${fa(d.step)} عدد">${icon("plus")}</button>
            </div>
            <button class="btn btn--accent btn--lg" type="button" data-add="${d.id}" data-qty-from="#qty">${icon("shopping-bag")} افزودن به سفارش</button>
          </div>
          <p class="product__total"><span>حداقل ${fa(d.min)} عدد، با گام ${fa(d.step)} تایی</span><span>جمع: <strong data-total>${toman(d.price * d.min)}</strong> تومان</span></p>
        </div>
        <dl class="spec-list">
          <div><dt>مواد اصلی</dt><dd>${d.ingredients.join("، ")}</dd></div>
          <div><dt>آلرژن‌ها</dt><dd>${d.allergens.length ? d.allergens.join("، ") : "ندارد"}</dd></div>
          <div><dt>وزن هر عدد</dt><dd>${d.weight}</dd></div>
          <div><dt>مناسب برای</dt><dd>${d.events.map((k) => `<a href="${u(`events/${eventByKey[k].slug}.html`)}">${eventByKey[k].label}</a>`).join("، ")}</dd></div>
          <div><dt>نگهداری</dt><dd>${["sweet", "cup", "drink"].includes(d.cat) ? "در یخچال؛ حداکثر ۲ ساعت پس از تحویل سرو شود." : "در جعبه‌ی گرم‌نگه‌دار تا ۹۰ دقیقه گرم می‌ماند."}</dd></div>
        </dl>
        <p class="notice">${icon("clock")}<span>این لقمه روز مراسم آماده می‌شود. سفارش را حداقل ${fa(SITE.noticeHours)} ساعت قبل ثبت کنید.</span></p>
      </div>
    </div>
  </div>
</section>
<section class="section section--sunken" aria-labelledby="pair-title">
  <div class="container">
    ${sectionHead({ id: "pair-title", eyebrow: "کنار این لقمه", title: "این‌ها را هم کنارش بچینید", row: true, actions: `<a class="link-arrow" href="${u("menu.html")}">کل منو ${arrow()}</a>` })}
    <div class="dish-grid">${d.pair.map((id, i) => dishCard(u, byId[id], i)).join("")}</div>
  </div>
</section>`;
  },
});

export default () => [menuPage, ...MENU.map(productPage)];
