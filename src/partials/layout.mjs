/* Page shell: <head>, header (with events mega menu), mobile drawer,
   footer, toasts and scripts. */
import { SITE, NAV } from "../data/site.mjs";
import { EVENTS } from "../data/events.mjs";
import { CATEGORIES } from "../data/menu.mjs";
import { icon, arrow, esc } from "./helpers.mjs";
import { logoMark } from "../art/scenes.mjs";
import { ctaBand } from "./components.mjs";

const logo = (u, id) => `
<a class="logo" href="${u("index.html")}" aria-label="${SITE.name}، ${SITE.tagline} — صفحه‌ی اصلی">
  ${logoMark(id)}
  <span class="logo__text" aria-hidden="true"><span class="logo__word">${SITE.name}</span><span class="logo__tag">${SITE.tagline}</span></span>
</a>`;

const mega = (u) => `
<div class="mega" id="mega-events" data-mega-panel>
  <ul class="mega__list">
    ${EVENTS.map(
      (e) => `<li><a class="mega__link" href="${u(`events/${e.slug}.html`)}">
      <span class="mega__icon" style="--tint:${e.dark ? "var(--inverse)" : e.tint};${e.dark ? "color:var(--inverse-ink)" : ""}">${icon(e.icon)}</span>
      <span class="mega__title">${e.label}</span>
      <span class="mega__desc">${e.points[0]}</span>
    </a></li>`
    ).join("")}
  </ul>
  <a class="mega__promo" href="${u("planner.html")}">
    <strong>چند لقمه لازم دارید؟</strong>
    <p>تعداد مهمان، نوع و مدت مراسم را بدهید؛ تعداد لقمه، ترکیب منو و بودجه‌ی تقریبی را بگیرید.</p>
    <span class="link-arrow">برنامه‌ریز مهمانی ${arrow()}</span>
  </a>
</div>`;

const header = (u, active) => `
<a class="skip-link" href="#main">پرش به محتوای اصلی</a>
<header class="site-header" data-header>
  <div class="container site-header__inner">
    ${logo(u, "lm-h")}
    <nav class="nav" aria-label="منوی اصلی">
      <ul class="nav__list">
        ${NAV.map((n) =>
          n.mega
            ? `<li class="nav__item" data-mega>
                <button class="nav__link${active === n.key ? " is-current" : ""}" type="button" aria-expanded="false" aria-controls="mega-events">${n.label}${icon("chevron-down")}</button>
                ${mega(u)}
              </li>`
            : `<li><a class="nav__link" href="${u(n.href)}"${active === n.key ? ' aria-current="page"' : ""}>${n.label}</a></li>`
        ).join("")}
      </ul>
    </nav>
    <div class="header-actions">
      <a class="header-phone" href="${SITE.phoneHref}">${icon("phone")}<span class="num">${SITE.phone}</span></a>
      <a class="icon-btn" href="${u("cart.html")}" aria-label="سبد سفارش" data-cart-link>
        ${icon("shopping-bag")}<span class="cart-count" data-cart-count aria-hidden="true"></span>
      </a>
      <a class="btn btn--sm header-cta" href="${u("checkout.html")}">ثبت سفارش</a>
      <button class="icon-btn burger" type="button" aria-label="باز کردن منو" aria-controls="drawer" aria-expanded="false" data-drawer-open>${icon("menu")}</button>
    </div>
  </div>
</header>
<dialog class="drawer" id="drawer" aria-label="منوی سایت">
  <div class="drawer__inner">
    <div class="drawer__top">
      ${logo(u, "lm-d")}
      <button class="icon-btn" type="button" aria-label="بستن منو" data-drawer-close>${icon("x")}</button>
    </div>
    <ul class="drawer__nav">
      ${NAV.filter((n) => !n.mega).map((n, i) => `<li style="--i:${i}"><a class="drawer__link" href="${u(n.href)}"${active === n.key ? ' aria-current="page"' : ""}>${n.label}${icon("chevron-left")}</a></li>`).join("")}
    </ul>
    <div class="stack" style="--stack-gap:var(--s-3)">
      <p class="eyebrow">مراسم‌ها</p>
      <ul class="drawer__events">
        ${EVENTS.map((e, i) => `<li style="--i:${i + 6}"><a class="drawer__event${e.dark ? " is-dark" : ""}" href="${u(`events/${e.slug}.html`)}" style="--tint:${e.tint}">${icon(e.icon)}${e.label}</a></li>`).join("")}
      </ul>
    </div>
    <div class="drawer__foot">
      <a class="btn btn--accent btn--block btn--lg" href="${u("checkout.html")}">ثبت سفارش ${arrow()}</a>
      <a class="btn btn--ghost btn--block" href="${SITE.phoneHref}">${icon("phone")}<span class="num">${SITE.phone}</span></a>
    </div>
  </div>
</dialog>`;

const footer = (u) => `
<footer class="site-footer on-dark">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        ${logo(u, "lm-f")}
        <p>${SITE.description}</p>
        <ul class="socials">
          <li><a href="${SITE.instagram}" aria-label="اینستاگرام ${SITE.name}" rel="noopener">${icon("instagram")}</a></li>
          <li><a href="${SITE.telegram}" aria-label="تلگرام ${SITE.name}" rel="noopener">${icon("send")}</a></li>
          <li><a href="${SITE.whatsapp}" aria-label="واتس‌اپ ${SITE.name}" rel="noopener">${icon("message-circle")}</a></li>
          <li><a href="mailto:${SITE.email}" aria-label="ایمیل ${SITE.name}">${icon("mail")}</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2>منو</h2>
        <ul>${CATEGORIES.map((c) => `<li><a href="${u(`menu.html#${c.key}`)}">${c.label}</a></li>`).join("")}<li><a href="${u("packages.html")}">پکیج‌های آماده</a></li></ul>
      </div>
      <div class="footer-col">
        <h2>مراسم‌ها</h2>
        <ul>${EVENTS.map((e) => `<li><a href="${u(`events/${e.slug}.html`)}">${e.label}</a></li>`).join("")}<li><a href="${u("planner.html")}">برنامه‌ریز مهمانی</a></li></ul>
      </div>
      <div class="footer-col">
        <h2>${SITE.name}</h2>
        <ul>
          <li><a href="${u("about.html")}">درباره ما</a></li>
          <li><a href="${u("gallery.html")}">گالری مراسم‌ها</a></li>
          <li><a href="${u("blog.html")}">مجله</a></li>
          <li><a href="${u("faq.html")}">سؤال‌های متداول</a></li>
          <li><a href="${u("track.html")}">پیگیری سفارش</a></li>
          <li><a href="${u("account.html")}">حساب کاربری</a></li>
        </ul>
      </div>
      <div class="footer-col footer-contact">
        <h2>تماس</h2>
        <ul>
          <li>${icon("phone")}<a href="${SITE.phoneHref}" class="num">${SITE.phone}</a></li>
          <li>${icon("message-circle")}<a href="${SITE.whatsapp}" class="num">${SITE.mobile}</a></li>
          <li>${icon("map-pin")}<span>${SITE.address}</span></li>
          <li>${icon("clock")}<span>${SITE.hours.map((h) => h.join(": ")).join("، ")}</span></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ۱۴۰۵ ${SITE.name}. همه‌ی لقمه‌ها همان روز مراسم آماده می‌شوند.</p>
      <ul>
        <li><a href="${u("terms.html")}">قوانین و مقررات</a></li>
        <li><a href="${u("terms.html#privacy")}">حریم خصوصی</a></li>
        <li><a href="${u("contact.html")}">تماس با ما</a></li>
      </ul>
      <!-- Place the e-Namad / Samandehi trust badge code here. -->
    </div>
  </div>
  <p class="footer-word" aria-hidden="true">${SITE.name}</p>
</footer>`;

export const layout = (page, u) => {
  const title = page.title ? `${page.title} | ${SITE.name}، ${SITE.tagline}` : `${SITE.name} | ${SITE.tagline}`;
  const desc = page.description || SITE.description;
  const scripts = ["data", "core", "main", ...(page.scripts || [])];
  return `<!doctype html>
<html lang="fa" dir="rtl" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#F5EFE4">
<meta property="og:type" content="website">
<meta property="og:locale" content="fa_IR">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<link rel="icon" href="${u("assets/img/favicon.svg")}" type="image/svg+xml">
<link rel="preload" href="${u("assets/fonts/estedad-arabic.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u("assets/css/site.css")}">
<script>document.documentElement.className='js'</script>
${page.head || ""}
</head>
<body class="${page.bodyClass || ""}" data-root="${u("")}">
${header(u, page.nav)}
<main id="main" tabindex="-1">
${page.body}
${page.cta === false ? "" : ctaBand(u)}
</main>
${footer(u)}
<div class="toasts" data-toasts role="status" aria-live="polite"></div>
${scripts.map((s) => `<script src="${u(`assets/js/${s}.js`)}" defer></script>`).join("\n")}
</body>
</html>
`;
};
