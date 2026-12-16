/* Reusable markup blocks. Every function takes `u` (url resolver) first
   when it needs links or images. */
import { icon, arrow, fa, toman, num2, esc, initials } from "./helpers.mjs";
import { TAGS, CATEGORIES } from "../data/menu.mjs";
import { SITE } from "../data/site.mjs";
import { SCENES, compose } from "../art/scenes.mjs";

export const sectionHead = ({ eyebrow, title, lead, actions = "", center = false, row = false, id = "" }) => `
<header class="section-head${center ? " section-head--center" : ""}${row ? " section-head--row" : ""}">
  <div class="stack" style="--stack-gap:var(--s-4)">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
    <h2 class="section-title"${id ? ` id="${id}"` : ""}>${title}</h2>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
  </div>
  ${actions ? `<div class="cluster">${actions}</div>` : ""}
</header>`;

export const crumbs = (u, items) => `
<nav class="crumbs" aria-label="مسیر صفحه">
  <ol>
    <li><a href="${u("index.html")}">خانه</a></li>
    ${items
      .map((it, i) =>
        i === items.length - 1
          ? `<li><span aria-current="page">${it.label}</span></li>`
          : `<li><a href="${u(it.href)}">${it.label}</a></li>`
      )
      .join("")}
  </ol>
</nav>`;

export const pageHero = (u, { crumbs: cr = [], eyebrow = "", title, lead = "", art = "", actions = "", variant = "split", tint = "", dark = false, badge = "" }) => `
<section class="page-hero page-hero--${variant}${tint ? " page-hero--tint" : ""}${dark ? " page-hero--dark on-dark" : ""}"${tint ? ` style="--tint:${tint}"` : ""}>
  <div class="container page-hero__inner">
    <div class="page-hero__text">
      ${cr.length ? crumbs(u, cr) : ""}
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
      <h1 class="page-hero__title">${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ""}
      ${actions ? `<div class="cluster" style="margin-top:var(--s-2)">${actions}</div>` : ""}
    </div>
    ${art ? `<div class="page-hero__art" data-reveal="scale">${badge ? biteFrame(art, badge) : art}</div>` : ""}
  </div>
</section>`;

export const biteFrame = (art, badge, tint = "") => `
<div class="bite-frame">
  <div class="bite-frame__panel"${tint ? ` style="--tint:${tint}"` : ""}>${art}</div>
  <span class="bite-frame__badge">${badge}</span>
</div>`;

export const dishCard = (u, d, i = 0, { reveal = true } = {}) => {
  const badges = d.tags
    .filter((t) => TAGS[t] && t !== "spicy")
    .slice(0, 2)
    .map((t) => `<span class="badge${TAGS[t].tone ? ` badge--${TAGS[t].tone}` : ""}">${TAGS[t].label}</span>`)
    .join("");
  return `
<article class="dish"${reveal ? ` data-reveal style="--i:${i % 4}"` : ""} data-dish="${d.id}" data-cat="${d.cat}" data-events="${d.events.join(" ")}" data-tags="${d.tags.join(" ")}" data-price="${d.price}" data-order="${i}" data-name="${esc(d.name)}">
  <div class="dish__visual">
    <div class="dish__media" style="--tint:${d.tint}">
      <img src="${u(`assets/img/food/${d.art}.svg`)}" alt="" width="200" height="200" loading="lazy" decoding="async">
    </div>
    ${badges ? `<div class="dish__badges">${badges}</div>` : ""}
    <button class="dish__add" type="button" data-add="${d.id}" aria-label="افزودن ${esc(d.name)} به سفارش، ${fa(d.min)} عدد">${icon("plus", "icon-plus")}${icon("check", "icon-check")}</button>
  </div>
  <div class="dish__body">
    <h3 class="dish__title"><a href="${u(`menu/${d.id}.html`)}">${d.name}</a></h3>
    <p class="dish__desc">${d.desc}</p>
    <div class="dish__meta">
      <span class="price">${toman(d.price)} <small>تومان</small></span>
      <span class="dish__min">حداقل ${fa(d.min)} عدد</span>
    </div>
  </div>
</article>`;
};

export const sceneFor = (u, key) => (SCENES[key] ? SCENES[key](u) : compose(u, key));

export const eventCard = (u, e, i = 0) => `
<a class="event-card${e.dark ? " event-card--dark on-dark" : ""}" href="${u(`events/${e.slug}.html`)}" style="--tint:${e.tint};--i:${i}" data-reveal>
  <div class="event-card__art">${sceneFor(u, e.scene)}</div>
  <div class="event-card__body">
    <p class="eyebrow">${num2(i + 1)} · ${e.short}</p>
    <h2>${e.label}</h2>
    <p>${e.lead}</p>
    <span class="link-arrow">منو و پکیج‌های ${e.short} ${arrow()}</span>
  </div>
</a>`;

export const ctaBand = (u) => `
<section class="section section--flush-top" aria-labelledby="cta-title">
  <div class="container">
    <div class="cta-band-wrap" data-reveal="scale">
      <div class="cta-band">
        <h2 class="cta-band__title" id="cta-title">تاریخ مراسم را بگویید؛ بقیه‌اش با ما.</h2>
        <p class="cta-band__text">منو را خودتان بچینید یا مشخصات مراسم را بفرستید تا در کمتر از یک ساعت کاری، پیشنهاد منو و قیمت را برایتان بفرستیم.</p>
        <div class="cluster">
          <a class="btn btn--light btn--lg" href="${u("menu.html")}">چیدن منو ${arrow()}</a>
          <a class="btn btn--ghost btn--lg" href="${SITE.phoneHref}">${icon("phone")} <span class="num">${SITE.phone}</span></a>
        </div>
      </div>
      <span class="stamp" aria-hidden="true">${icon("chef-hat")}<span>تازه، همان<br>روز مراسم</span></span>
    </div>
  </div>
</section>`;

export const faqList = (items, open = -1) => `
<div class="acc-list">
  ${items
    .map(
      ([q, a], i) => `
  <details class="acc" data-faq${i === open ? " open" : ""}>
    <summary><span>${q}</span><span class="acc__icon" aria-hidden="true"></span></summary>
    <div class="acc__body"><p>${a}</p></div>
  </details>`
    )
    .join("")}
</div>`;

export const avatar = (name, hue) => `<span class="avatar" style="--h:${hue}" aria-hidden="true">${initials(name)}</span>`;

export const postCard = (u, p, { lead = false, i = 0, h = "h3" } = {}) => `
<article class="post-card${lead ? " post-card--lead" : ""}" data-reveal style="--i:${i}">
  <div class="post-card__media" style="--tint:${p.tint}">${sceneFor(u, p.art)}</div>
  <div class="stack" style="--stack-gap:var(--s-3)">
    <p class="post-card__meta"><span class="badge">${p.tag}</span><span>${p.date}</span><span>${p.read} مطالعه</span></p>
    <${h}><a href="${u(`blog/${p.slug}.html`)}">${p.title}</a></${h}>
    <p>${p.excerpt}</p>
  </div>
</article>`;

/* The party planner (home teaser and full page share this markup). */
export const planner = (u, events, { full = false, selected = "parties" } = {}) => `
<div class="planner" data-planner data-full="${full ? 1 : 0}">
  <form class="planner__controls" onsubmit="return false">
    <fieldset class="planner__group segmented-wrap" style="border:0;padding:0;margin:0">
      <legend class="planner__label" style="margin-bottom:var(--s-3)">نوع مراسم</legend>
      <div class="segmented">
        ${events
          .map(
            (e, i) => `<label><input type="radio" name="event" value="${e.key}"${e.key === selected ? " checked" : ""}><span>${icon(e.icon)}${e.short}</span></label>`
          )
          .join("")}
      </div>
    </fieldset>
    <div class="planner__group">
      <label class="planner__label" for="pl-guests${full ? "-f" : ""}">تعداد مهمان <span class="planner__value"><output data-out="guests">۶۰</output> <small>نفر</small></span></label>
      <input class="range" id="pl-guests${full ? "-f" : ""}" type="range" name="guests" min="10" max="600" step="5" value="60">
      <div class="planner__scale" aria-hidden="true"><span>۱۰</span><span>۲۰۰</span><span>۴۰۰</span><span>۶۰۰</span></div>
    </div>
    <fieldset class="planner__group" style="border:0;padding:0;margin:0">
      <legend class="planner__label" style="margin-bottom:var(--s-3)">مدت پذیرایی</legend>
      <div class="segmented">
        ${[1, 2, 3, 4].map((h) => `<label><input type="radio" name="hours" value="${h}"${h === 2 ? " checked" : ""}><span>${fa(h)} ساعت${h === 4 ? " و بیشتر" : ""}</span></label>`).join("")}
      </div>
    </fieldset>
    ${
      full
        ? `<fieldset class="planner__group" style="border:0;padding:0;margin:0">
      <legend class="planner__label" style="margin-bottom:var(--s-3)">زمان مراسم</legend>
      <div class="segmented">
        <label><input type="radio" name="meal" value="0" checked><span>${icon("sun")}بین دو وعده</span></label>
        <label><input type="radio" name="meal" value="1"><span>${icon("utensils")}جای ناهار یا شام</span></label>
      </div>
      <p class="field__hint">اگر فینگرفود جای وعده‌ی اصلی را می‌گیرد، حدود ۴۰٪ لقمه‌ی بیشتری لازم است.</p>
    </fieldset>
    <fieldset class="planner__group" style="border:0;padding:0;margin:0">
      <legend class="planner__label" style="margin-bottom:var(--s-3)">سطح منو</legend>
      <div class="segmented">
        <label><input type="radio" name="tier" value="0.86"><span>اقتصادی</span></label>
        <label><input type="radio" name="tier" value="1" checked><span>متعادل</span></label>
        <label><input type="radio" name="tier" value="1.22"><span>ویژه</span></label>
      </div>
    </fieldset>`
        : ""
    }
  </form>
  <div class="planner__result on-dark" aria-live="polite">
    <p class="eyebrow">پیشنهاد ما برای مراسم شما</p>
    <div>
      <p class="planner__big"><span data-out="pieces">۴۸۰</span> <small>لقمه</small></p>
      <p class="planner__per">حدود <b data-out="per">۸</b> لقمه برای هر نفر</p>
    </div>
    <div class="mix">
      <div class="mix__bar" aria-hidden="true"><span class="c-savory" data-bar="0" style="flex-grow:60"></span><span class="c-sweet" data-bar="1" style="flex-grow:28"></span><span class="c-drink" data-bar="2" style="flex-grow:12"></span></div>
      <ul class="mix__legend">
        <li><i class="c-savory"></i>شور <b data-out="savory">۲۸۸</b></li>
        <li><i class="c-sweet"></i>شیرین <b data-out="sweet">۱۳۴</b></li>
        <li><i class="c-drink"></i>نوشیدنی <b data-out="drink">۵۸</b></li>
      </ul>
    </div>
    <div class="planner__budget">
      <span>بودجه‌ی تقریبی</span>
      <strong data-out="budget">۳۴ تا ۴۰ میلیون تومان</strong>
      <span>بدون هزینه‌ی ارسال و پرسنل. قیمت دقیق بعد از چیدن منو مشخص می‌شود.</span>
    </div>
    ${
      full
        ? `<div class="stack" style="--stack-gap:var(--s-3)"><p class="small muted" style="color:var(--inverse-muted)">اقلام پیشنهادی برای همین مراسم:</p><ul class="tag-list" data-out="items"></ul></div>
    <button class="btn btn--accent btn--block" type="button" data-planner-fill>افزودن همین ترکیب به سفارش ${arrow()}</button>`
        : `<a class="btn btn--accent btn--block" href="${u("planner.html")}" data-planner-link>برنامه‌ریزی دقیق‌تر و چیدن منو ${arrow()}</a>`
    }
  </div>
</div>`;

export const catLabel = (key) => CATEGORIES.find((c) => c.key === key)?.label || key;
