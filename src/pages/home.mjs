import { SITE } from "../data/site.mjs";
import { MENU, byId } from "../data/menu.mjs";
import { EVENTS } from "../data/events.mjs";
import { TESTIMONIALS } from "../data/content.mjs";
import { icon, arrow, fa, num2 } from "../partials/helpers.mjs";
import { sectionHead, dishCard, biteFrame, planner, avatar } from "../partials/components.mjs";
import { standSvg, SCENES } from "../art/scenes.mjs";

/* Items on the serving stand: art, left %, bottom %, width %, label */
const STAND = [
  ["macaron", 22, 62, 21, "ماکارون"],
  ["cupcake", 39.5, 62, 21, "کاپ‌کیک"],
  ["canapeSalmon", 57, 62, 21, "کاناپه سالمون"],
  ["slider", 5, 28.5, 26, "مینی‌برگر"],
  ["skewerCaprese", 29, 28.5, 17, "سیخ کاپرزه"],
  ["tart", 44, 28.5, 24, "تارت لیمو"],
  ["cone", 66, 28.5, 26, "سوخاری"],
];

const words = (s, start = 0) =>
  s.split(" ").map((w, i) => `<span class="w" style="--wi:${start + i}">${w}</span>`).join(" ");

const hero = (u) => `
<section class="hero" aria-labelledby="hero-title">
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="eyebrow" style="--ri:0">فینگرفود و کیترینگ ایستاده در ${SITE.serviceArea}</p>
      <h1 class="hero__title" id="hero-title">
        <span class="line">${words("لقمه‌های")} <span class="w hero__small" style="--wi:1">کوچک،</span></span>
        <span class="line">${words("مهمانی‌های", 2)} <span class="w hero__big" style="--wi:3">بزرگ.</span></span>
      </h1>
      <p class="lead" style="--ri:1">برای بک‌استیج کنسرت‌ها، دورهمی‌ها، رویدادهای سازمانی و همایش‌ها. روز مراسم پخته می‌شود، سر وقت می‌رسد و مرتب چیده می‌شود.</p>
      <div class="hero__actions" style="--ri:2">
        <a class="btn btn--accent btn--lg" href="${u("menu.html")}">دیدن منو و قیمت‌ها ${arrow()}</a>
        <a class="btn btn--ghost btn--lg" href="${u("planner.html")}">${icon("users")} چند لقمه لازم دارم؟</a>
      </div>
      <ul class="hero__facts" style="--ri:3">
        <li>${icon("hand-platter")} حداقل سفارش ${fa(SITE.minOrder)} لقمه</li>
        <li>${icon("clock")} ثبت تا ${fa(SITE.noticeHours)} ساعت قبل</li>
        <li>${icon("truck")} تحویل تا ۲ بامداد</li>
      </ul>
    </div>
    <div class="hero__art">
      <div class="stand" data-stand>
        <div class="stand__sun" aria-hidden="true"></div>
        <div class="stand__svg">${standSvg()}</div>
        ${STAND.map(
          ([art, x, y, w, label], i) => `<span class="stand__item" style="--x:${x}%;--y:${y}%;--w:${w}%;--di:${i}" data-bite aria-hidden="true">
          <span class="stand__label">${label}</span>
          <img src="${u(`assets/img/food/${art}.svg`)}" alt="" width="200" height="200" fetchpriority="${i > 2 ? "high" : "auto"}">
        </span>`
        ).join("")}
      </div>
      <p class="hero__note" aria-hidden="true"><span class="dot"></span>امروز ۷ مراسم در حال آماده‌سازی</p>
      <p class="hero__hint" aria-hidden="true">${icon("hand-platter")} <span><span class="hover-word">روی لقمه‌ها بزنید</span><span> — یک گاز مهمان ما</span></span></p>
    </div>
  </div>
</section>`;

const marqueeItems = ["مینی‌برگر گوساله", "سیخ جوجه زعفرانی", "کاناپه سالمون", "کوکو سبزی با زرشک", "تارت لیمو", "الویه در کاپ", "ماکارون پسته و گل‌سرخ", "سمبوسه سبزیجات", "شربت زعفران و گلاب", "کیک‌پاپ شکلاتی", "سیخ کاپرزه", "مینی‌کروسان مرغ"];

const marquee = () => `
<div class="marquee" data-marquee aria-label="نمونه‌ای از منو">
  <div class="marquee__viewport">
    <div class="marquee__track">
      ${[0, 1].map((k) => `<ul class="marquee__group"${k ? ' aria-hidden="true"' : ""}>${marqueeItems.map((m) => `<li>${m}</li>`).join("")}</ul>`).join("")}
    </div>
  </div>
  <button class="icon-btn marquee__toggle" type="button" aria-label="توقف حرکت نوار منو" data-marquee-toggle>${icon("pause")}</button>
</div>`;

const chapters = (u) => `
<section class="section" aria-labelledby="chapters-title">
  <div class="container">
    ${sectionHead({
      id: "chapters-title",
      eyebrow: "چهار صحنه، چهار منو",
      title: "هر مراسم <em>لقمه‌ی خودش</em> را می‌خواهد",
      lead: "پشت صحنه‌ی کنسرت با سالن همایش فرق دارد. منو، بسته‌بندی و زمان‌بندی را برای هر کدام جداگانه طراحی کرده‌ایم.",
    })}
    <ol class="chapter-stack" style="--n:${EVENTS.length}">
      ${EVENTS.map(
        (e, i) => `
      <li class="chapter-slot" style="--i:${i + 1}">
        <article class="chapter${e.dark ? " chapter--dark on-dark" : ""}" style="--tint:${e.tint};--i:${i + 1};--n:${EVENTS.length}" aria-labelledby="ch-${e.key}">
          <div class="chapter__text">
            <p class="chapter__num">${num2(i + 1)} / ${num2(EVENTS.length)}</p>
            <p class="eyebrow">${e.label}</p>
            <h3 class="chapter__title" id="ch-${e.key}">${e.title}</h3>
            <p class="chapter__lead">${e.lead}</p>
            <ul class="chapter__points">${e.points.map((p) => `<li>${icon("check")}${p}</li>`).join("")}</ul>
            <ul class="tag-list" aria-label="پیشنهاد منو">${e.suggested.slice(0, 4).map((id) => `<li class="tag">${byId[id].name}</li>`).join("")}</ul>
            <div class="chapter__actions">
              <a class="btn" href="${u(`events/${e.slug}.html`)}">منو و پکیج‌های ${e.short} ${arrow()}</a>
            </div>
          </div>
          <div class="chapter__art">${biteFrame(SCENES[e.scene](u), `<span><strong>${num2(i + 1)}</strong>${e.short}</span>`)}</div>
        </article>
      </li>`
      ).join("")}
    </ol>
  </div>
</section>`;

const FEATURED = ["mini-burger", "saffron-chicken-skewer", "kuku-bite", "salmon-canape", "cup-olivieh", "lemon-tart", "macaron", "sharbat"];

const featured = (u) => `
<section class="section section--sunken" aria-labelledby="fav-title">
  <div class="container">
    ${sectionHead({
      id: "fav-title",
      eyebrow: "پرطرفدارهای این فصل",
      title: "لقمه‌هایی که اول تمام می‌شوند",
      row: true,
      actions: `<div class="rail-controls"><button class="icon-btn" type="button" data-rail-prev aria-label="لقمه‌های قبلی">${icon("chevron-right")}</button><button class="icon-btn" type="button" data-rail-next aria-label="لقمه‌های بعدی">${icon("chevron-left")}</button></div><a class="link-arrow" href="${u("menu.html")}">همه‌ی ${fa(MENU.length)} لقمه ${arrow()}</a>`,
    })}
    <div class="rail-wrap">
      <div class="rail" data-rail tabindex="0" aria-label="لقمه‌های پرطرفدار">
        ${FEATURED.map((id, i) => dishCard(u, byId[id], i)).join("")}
      </div>
    </div>
  </div>
</section>`;

const STEPS = [
  ["hand-platter", "منو را بچینید", "از منو انتخاب کنید یا برنامه‌ریز مهمانی ترکیب مناسب را پیشنهاد بدهد."],
  ["calendar", "تاریخ و جزئیات", "روز، ساعت، نشانی و تعداد مهمان را ثبت کنید؛ حداقل ۴۸ ساعت قبل."],
  ["badge-check", "تأیید و پیش‌پرداخت", "در کمتر از یک ساعت کاری تماس می‌گیریم و با ۵۰٪ پیش‌پرداخت سفارش قطعی می‌شود."],
  ["truck", "تحویل و چیدمان", "روز مراسم، تازه و سر وقت می‌رسیم و اگر بخواهید میز را هم می‌چینیم."],
];

const process = () => `
<section class="section" aria-labelledby="steps-title">
  <div class="container">
    ${sectionHead({ id: "steps-title", eyebrow: "سفارش در چهار قدم", title: "از انتخاب تا اولین لقمه", center: true })}
    <div style="position:relative">
      <svg class="steps__path" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke-width="2" stroke-linecap="round">
        <path class="track" d="M1000 20C840 -10 680 50 500 20S160 -10 0 20"/>
        <path class="ink" pathLength="1" d="M1000 20C840 -10 680 50 500 20S160 -10 0 20"/>
      </svg>
      <ol class="steps">
      ${STEPS.map(
        ([ic, t, d], i) => `<li class="step" data-reveal style="--i:${i}">
        <span class="step__icon">${icon(ic)}<span class="step__num">${fa(i + 1)}</span></span>
        <h3>${t}</h3>
        <p>${d}</p>
      </li>`
      ).join("")}
      </ol>
    </div>
  </div>
</section>`;

const plannerSection = (u) => `
<section class="section section--flush-top" aria-labelledby="planner-title">
  <div class="container">
    ${sectionHead({
      id: "planner-title",
      eyebrow: "برنامه‌ریز مهمانی",
      title: "مهمانی شما <em>چند لقمه</em> لازم دارد؟",
      lead: "سه چیز را تنظیم کنید تا تعداد لقمه، ترکیب شور و شیرین و بودجه‌ی تقریبی را ببینید. حسابش بر اساس صدها مراسمی است که پذیرایی کرده‌ایم.",
    })}
    <div data-reveal>${planner(u, EVENTS)}</div>
  </div>
</section>`;

const voices = () => `
<section class="section section--sunken" aria-labelledby="voices-title">
  <div class="container voices">
    <div class="stack" style="--stack-gap:var(--s-4)">
      <p class="eyebrow">از زبان میزبان‌ها</p>
      <h2 class="section-title" id="voices-title">۱٬۲۴۷ مراسم، و این چند جمله</h2>
      <p class="lead">از پشت صحنه‌ی کنسرت تا سالن کنگره، این‌ها حرف کسانی است که مراسمشان را به ما سپردند.</p>
    </div>
    <div class="voices__panel" data-voices>
      ${TESTIMONIALS.map(
        (t, i) => `<figure class="quote" id="voice-${i}" role="tabpanel" aria-labelledby="voice-tab-${i}"${i ? " hidden" : ""}>
        <blockquote>${t.text}</blockquote>
        <figcaption>${avatar(t.name, t.hue)}<span><strong>${t.name}</strong><span>${t.role}</span></span></figcaption>
      </figure>`
      ).join("")}
      <div class="voice-tabs" role="tablist" aria-label="نظر مشتری‌ها">
        ${TESTIMONIALS.map(
          (t, i) => `<button class="voice-tab" type="button" role="tab" id="voice-tab-${i}" aria-controls="voice-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${avatar(t.name, t.hue)}${EVENTS.find((e) => e.key === t.event).short}</button>`
        ).join("")}
      </div>
    </div>
  </div>
</section>`;

export default () => ({
  path: "index.html",
  nav: "home",
  title: "",
  description: SITE.description,
  bodyClass: "page-home",
  scripts: ["planner", "pages/home"],
  head: `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: SITE.name,
    description: SITE.description,
    telephone: "+982191004237",
    address: { "@type": "PostalAddress", streetAddress: SITE.address, addressLocality: "تهران", addressCountry: "IR" },
    servesCuisine: "فینگرفود",
    url: SITE.url,
  })}</script>`,
  body: (u) => hero(u) + marquee() + chapters(u) + featured(u) + process() + plannerSection(u) + voices(),
});
