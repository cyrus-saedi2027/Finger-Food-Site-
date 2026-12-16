import { SITE } from "../data/site.mjs";
import { EVENTS, eventByKey } from "../data/events.mjs";
import { GALLERY, FAQ, TEAM, MILESTONES, VALUES, TERMS } from "../data/content.mjs";
import { POSTS } from "../data/posts.mjs";
import { icon, arrow, fa } from "../partials/helpers.mjs";
import { pageHero, sectionHead, faqList, postCard, sceneFor, avatar, biteFrame } from "../partials/components.mjs";
import { compose, cookie, mapArt, emptyPlate, SCENES } from "../art/scenes.mjs";

/* ---------------- Gallery ---------------- */
const gallery = {
  path: "gallery.html",
  nav: "gallery",
  title: "گالری مراسم‌ها",
  description: "نمونه‌هایی از پذیرایی لقمه در کنسرت‌ها، جشن‌ها، رویدادهای سازمانی و همایش‌ها.",
  scripts: ["pages/gallery"],
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "گالری" }],
  variant: "center",
  eyebrow: "از آشپزخانه تا سالن",
  title: "میزهایی که چیده‌ایم",
  lead: "چند نمونه از مراسم‌های سال گذشته. روی هر تصویر بزنید تا بزرگ‌تر ببینید.",
})}
<section class="section section--flush-top">
  <div class="container">
    <div class="guests-bar" role="group" aria-label="فیلتر گالری">
      <button class="chip" type="button" data-g-filter="all" aria-pressed="true">همه</button>
      ${EVENTS.map((e) => `<button class="chip" type="button" data-g-filter="${e.key}" aria-pressed="false">${icon(e.icon)}${e.short}</button>`).join("")}
    </div>
    <ul class="gallery" style="list-style:none" data-gallery>
      ${GALLERY.map(
        (g, i) => `
      <li class="shot" data-event="${g.event}" data-reveal style="--i:${i % 3}">
        <button class="shot__btn" type="button" style="--tint:${eventByKey[g.event].dark ? "var(--inverse)" : eventByKey[g.event].tint}" data-shot="${i}" aria-label="نمایش بزرگ: ${g.title}">
          <span style="display:block;aspect-ratio:${(1 / g.h).toFixed(3)}">${sceneFor(u, g.scene)}</span>
          <span class="shot__cap"><strong>${g.title}</strong><span>${g.meta}</span></span>
        </button>
      </li>`
      ).join("")}
    </ul>
    <p class="notice" style="margin-top:var(--s-6)">${icon("camera")}<span>عکس مراسم خودتان را با ما به اشتراک بگذارید؛ با اجازه‌ی شما و بدون نام مهمان‌ها منتشر می‌کنیم.</span></p>
  </div>
</section>
<dialog class="modal lightbox" data-lightbox aria-label="نمایش تصویر">
  <div class="lightbox__inner">
    <div class="lightbox__media" data-lb-media></div>
    <div class="lightbox__bar">
      <div><strong data-lb-title></strong><p data-lb-meta></p></div>
      <div class="lightbox__nav">
        <button class="icon-btn" type="button" data-lb-prev aria-label="تصویر قبلی">${icon("chevron-right")}</button>
        <button class="icon-btn" type="button" data-lb-next aria-label="تصویر بعدی">${icon("chevron-left")}</button>
        <button class="icon-btn" type="button" data-lb-close aria-label="بستن">${icon("x")}</button>
      </div>
    </div>
  </div>
</dialog>`,
};

/* ---------------- Blog ---------------- */
const blog = {
  path: "blog.html",
  nav: "blog",
  title: "مجله‌ی لقمه",
  description: "راهنمای برنامه‌ریزی پذیرایی، منوی بک‌استیج، کافی‌بریک همایش و چیدمان سینی فینگرفود.",
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "مجله" }],
  eyebrow: "مجله‌ی لقمه",
  title: "یادداشت‌هایی از پشت میز پذیرایی",
  lead: "آن‌چه از صدها مراسم یاد گرفته‌ایم: چقدر سفارش بدهید، چه چیزی بچینید و چطور صف کافی‌بریک را حذف کنید.",
  variant: "center",
})}
<section class="section section--flush-top">
  <div class="container posts">
    ${POSTS.map((p, i) => postCard(u, p, { lead: i === 0, i, h: i === 0 ? "h2" : "h3" })).join("")}
  </div>
</section>`,
};

const postPage = (p) => ({
  path: `blog/${p.slug}.html`,
  nav: "blog",
  title: p.title,
  description: p.excerpt,
  scripts: ["pages/article"],
  body: (u) => {
    const toc = [...p.body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
    const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
    return `
<div class="progress" aria-hidden="true"></div>
<article class="section" style="padding-top:var(--s-6)">
  <div class="container">
    <header class="article-head">
      <nav class="crumbs" aria-label="مسیر صفحه"><ol><li><a href="${u("index.html")}">خانه</a></li><li><a href="${u("blog.html")}">مجله</a></li><li><span aria-current="page">${p.tag}</span></li></ol></nav>
      <h1>${p.title}</h1>
      <p class="lead">${p.excerpt}</p>
      <p class="post-card__meta"><span class="badge">${p.tag}</span><span>${p.date}</span><span>${p.read} مطالعه</span></p>
    </header>
    <div class="article-cover" style="--tint:${p.tint}" data-reveal="mask">${sceneFor(u, p.art)}</div>
    <div class="article-layout">
      <div class="prose">${p.body}</div>
      <aside class="article-aside" aria-label="فهرست مطالب">
        <p class="eyebrow">در این یادداشت</p>
        <ul class="toc" data-toc>${toc.map((m) => `<li><a href="#${m[1]}">${m[2]}</a></li>`).join("")}</ul>
        <div class="panel panel--sunken stack" style="--stack-gap:var(--s-3);margin-top:var(--s-4)">
          <strong>حسابش را به ما بسپارید</strong>
          <p class="small muted">برنامه‌ریز مهمانی تعداد لقمه و بودجه را در ۳۰ ثانیه حساب می‌کند.</p>
          <a class="link-arrow" href="${u("planner.html")}">برنامه‌ریز مهمانی ${arrow()}</a>
        </div>
        <button class="btn btn--ghost btn--sm" type="button" data-share>${icon("share-2")} اشتراک‌گذاری</button>
      </aside>
    </div>
  </div>
</article>
<section class="section section--sunken" aria-labelledby="more-title">
  <div class="container">
    ${sectionHead({ id: "more-title", eyebrow: "بیشتر بخوانید", title: "یادداشت‌های دیگر", row: true, actions: `<a class="link-arrow" href="${u("blog.html")}">همه‌ی یادداشت‌ها ${arrow()}</a>` })}
    <div class="posts">${others.map((o, i) => postCard(u, o, { i })).join("")}</div>
  </div>
</section>`;
  },
});

/* ---------------- About ---------------- */
const about = {
  path: "about.html",
  nav: "about",
  title: "درباره ما",
  description: `داستان ${SITE.name}: از یک آشپزخانه‌ی کوچک در ${SITE.since} تا ۱٬۲۴۷ مراسم.`,
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "درباره ما" }],
  eyebrow: `از ${SITE.since}`,
  title: "ما لقمه‌ها را کوچک می‌گیریم، کار را جدی",
  lead: `${SITE.name} از یک آشپزخانه‌ی کوچک برای مهمانی دوستان شروع شد. امروز تیمی ۲۶ نفره هستیم با آشپزخانه‌ی مرکزی، نانوایی اختصاصی و پرسنل پذیرایی؛ اما هنوز هر لقمه را همان روز مراسم آماده می‌کنیم.`,
  art: compose(u, "tray"),
  badge: `<span><strong>${SITE.since}</strong>از سال</span>`,
})}
<section class="section section--flush-top">
  <div class="container">
    <ul class="stats" style="padding-block:var(--s-6);border-block:1px solid var(--line)">
      ${[["۱٬۲۴۷", "مراسم پذیرایی‌شده"], ["۲۷", "لقمه در منوی ثابت"], ["۵۲۰", "بزرگ‌ترین همایش (نفر)"], ["۹۸٪", "تحویل در بازه‌ی تعیین‌شده"]].map(([n, l], i) => `<li class="stat" data-reveal style="--i:${i}"><span class="stat__num">${n}</span><span class="stat__label">${l}</span></li>`).join("")}
    </ul>
  </div>
</section>
<section class="section" aria-labelledby="values-title">
  <div class="container">
    ${sectionHead({ id: "values-title", eyebrow: "چیزهایی که رویشان کوتاه نمی‌آییم", title: "چهار قاعده‌ی آشپزخانه‌ی ما" })}
    <div class="values">
      ${VALUES.map((v, i) => `<div class="feature" data-reveal style="--i:${i}"><span class="feature__icon">${icon(v.icon)}</span><h3>${v.title}</h3><p>${v.text}</p></div>`).join("")}
    </div>
  </div>
</section>
<section class="section section--inverse on-dark" aria-labelledby="ms-title">
  <div class="container split split--wide-end" style="align-items:start">
    <div class="stack" style="--stack-gap:var(--s-4)">
      <p class="eyebrow">مسیر ما</p>
      <h2 class="section-title" id="ms-title">از سه نفر تا ۲۶ نفر</h2>
      <p class="lead">هر مرحله با یک مراسم شروع شد که مجبورمان کرد کارمان را بهتر کنیم.</p>
    </div>
    <ol class="milestones">
      ${MILESTONES.map(([y, t, d]) => `<li class="milestone" data-reveal><b>${y}</b><p><strong>${t}</strong>${d}</p></li>`).join("")}
    </ol>
  </div>
</section>
<section class="section" aria-labelledby="team-title">
  <div class="container">
    ${sectionHead({ id: "team-title", eyebrow: "تیم", title: "آدم‌های پشت لقمه‌ها" })}
    <ul class="team">
      ${TEAM.map((m, i) => `<li class="member" data-reveal style="--i:${i}">${avatar(m.name, m.hue)}<strong>${m.name}</strong><span>${m.role}</span></li>`).join("")}
    </ul>
    <p class="notice" style="margin-top:var(--s-7)">${icon("shield-check")}<span>آشپزخانه‌ی مرکزی ما در ${SITE.kitchen.replace("آشپزخانه مرکزی: ", "")} با پروانه‌ی بهداشت فعالیت می‌کند. بازدید از آشپزخانه برای مشتری‌های سازمانی با هماهنگی قبلی ممکن است.</span></p>
  </div>
</section>`,
};

/* ---------------- Contact ---------------- */
const contact = {
  path: "contact.html",
  nav: "contact",
  title: "تماس با ما",
  description: `تماس با ${SITE.name}: ${SITE.phone}، ${SITE.address}.`,
  cta: false,
  scripts: ["pages/contact"],
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "تماس" }],
  variant: "center",
  eyebrow: "در ساعت کاری، کمتر از ۲۰ دقیقه",
  title: "بگویید مراسم کی است",
  lead: "تلفن سریع‌ترین راه است. اگر ترجیح می‌دهید بنویسید، فرم پایین را پر کنید یا در واتس‌اپ پیام بدهید.",
})}
<section class="section section--flush-top">
  <div class="container">
    <ul class="contact-cards">
      <li><a class="contact-card" href="${SITE.phoneHref}">${icon("phone")}<strong class="num">${SITE.phone}</strong><span>سفارش و مشاوره، ${SITE.hours[0][0]} ${SITE.hours[0][1]}</span></a></li>
      <li><a class="contact-card" href="${SITE.whatsapp}" rel="noopener">${icon("message-circle")}<strong class="num">${SITE.mobile}</strong><span>واتس‌اپ و پیامک</span></a></li>
      <li><a class="contact-card" href="mailto:${SITE.email}">${icon("mail")}<strong dir="ltr">${SITE.email}</strong><span>پیش‌فاکتور و قرارداد سازمانی</span></a></li>
      <li><a class="contact-card" href="${SITE.instagram}" rel="noopener">${icon("instagram")}<strong dir="ltr">@loghmeh.catering</strong><span>نمونه‌کارها و منوی فصل</span></a></li>
    </ul>
  </div>
</section>
<section class="section section--flush-top">
  <div class="container split" style="align-items:start">
    <div class="panel">
      <form class="form" novalidate data-contact-form>
        <div class="stack" style="--stack-gap:var(--s-2)"><h2 style="font-size:var(--fs-lg)">پیام بگذارید</h2><p class="small muted">در ساعت کاری، کمتر از یک ساعت جواب می‌دهیم.</p></div>
        <div class="form-row">
          <div class="field" data-field><label class="field__label" for="c-name">نام</label><input class="input" id="c-name" name="cname" required autocomplete="name"><p class="field__error" id="c-name-error">${icon("circle-alert")}<span>نامتان را بنویسید.</span></p></div>
          <div class="field" data-field><label class="field__label" for="c-phone">شماره‌ی تماس</label><input class="input" id="c-phone" name="cphone" type="tel" dir="ltr" inputmode="numeric" required data-digits placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"><p class="field__error" id="c-phone-error">${icon("circle-alert")}<span>شماره‌ی تماس ۱۱ رقمی را وارد کنید.</span></p></div>
        </div>
        <div class="field" data-field><label class="field__label" for="c-topic">موضوع</label>
          <select class="select" id="c-topic" name="ctopic"><option>سفارش و مشاوره‌ی منو</option><option>قرارداد سازمانی و فاکتور</option><option>پیگیری سفارش ثبت‌شده</option><option>همکاری و استخدام</option><option>پیشنهاد یا شکایت</option></select>
        </div>
        <div class="field" data-field><label class="field__label" for="c-msg">پیام</label><textarea class="textarea" id="c-msg" name="cmsg" required rows="4" placeholder="تاریخ، تعداد مهمان و نوع مراسم را بنویسید تا دقیق‌تر جواب بدهیم."></textarea><p class="field__error" id="c-msg-error">${icon("circle-alert")}<span>پیام کمی کوتاه است؛ حداقل یک جمله بنویسید.</span></p></div>
        <button class="btn btn--lg" type="submit">${icon("send", "icon--flip")} ارسال پیام</button>
      </form>
      <div class="success" data-contact-done hidden tabindex="-1" style="padding:var(--s-7) 0">
        <span class="success__mark">${icon("check")}</span>
        <h2 style="font-size:var(--fs-lg)">پیامتان رسید</h2>
        <p class="muted">در ساعت کاری کمتر از یک ساعت با شماره‌ای که گذاشتید تماس می‌گیریم.</p>
        <button class="btn btn--ghost btn--sm" type="button" data-contact-again>ارسال پیام دیگر</button>
      </div>
    </div>
    <div class="stack" style="--stack-gap:var(--s-5)">
      <div class="map" data-reveal="scale">
        ${mapArt()}
        <span class="map__pin"><span>دفتر ${SITE.name}</span><i></i></span>
      </div>
      <p class="small">${icon("map-pin", "icon--sm")} ${SITE.address}</p>
      <div class="hours" data-hours>
        ${SITE.hours.map(([d, h], i) => `<div data-day="${i}"><span>${d}</span><span>${h}</span></div>`).join("")}
      </div>
      <p class="small muted">${SITE.kitchen}. تحویل سفارش‌ها از آشپزخانه انجام می‌شود؛ مراجعه‌ی حضوری با هماهنگی.</p>
    </div>
  </div>
</section>`,
};

/* ---------------- FAQ ---------------- */
const faq = {
  path: "faq.html",
  nav: "",
  title: "سؤال‌های متداول",
  description: "پاسخ سؤال‌های رایج درباره‌ی ثبت سفارش، پرداخت، ارسال، منو و پرسنل پذیرایی.",
  scripts: ["pages/faq"],
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "سؤال‌های متداول" }],
  variant: "center",
  eyebrow: `${fa(FAQ.reduce((s, g) => s + g.items.length, 0))} پاسخ کوتاه`,
  title: "قبل از تماس، شاید جوابش این‌جاست",
})}
<section class="section section--flush-top">
  <div class="container faq-layout">
    <div class="faq-nav stack" style="--stack-gap:var(--s-4)">
      <div class="input-group"><label class="sr-only" for="faq-q">جست‌وجو در سؤال‌ها</label>${icon("search")}<input class="input" id="faq-q" type="search" placeholder="مثلاً لغو، ارسال، گیاهی" data-faq-search></div>
      <ul class="toc">${FAQ.map((g) => `<li><a href="#${g.key}">${g.title}</a></li>`).join("")}</ul>
    </div>
    <div>
      ${FAQ.map((g) => `<section class="faq-group" id="${g.key}" data-faq-group aria-labelledby="fq-${g.key}"><h2 id="fq-${g.key}">${g.title}</h2>${faqList(g.items)}</section>`).join("")}
      <div class="empty" data-faq-empty hidden>
        <div class="empty__art">${emptyPlate()}</div>
        <h2 class="empty__title" data-faq-empty-title>پاسخی پیدا نشد</h2>
        <p class="empty__text">کلمه‌ی دیگری امتحان کنید یا مستقیم بپرسید: <a href="${SITE.phoneHref}" class="num">${SITE.phone}</a></p>
        <button class="btn btn--ghost" type="button" data-faq-clear>نمایش همه‌ی سؤال‌ها</button>
      </div>
    </div>
  </div>
</section>`,
};

/* ---------------- Terms ---------------- */
const terms = {
  path: "terms.html",
  nav: "",
  title: "قوانین و مقررات",
  description: `قوانین ثبت، تغییر و لغو سفارش، پرداخت، تحویل و حریم خصوصی ${SITE.name}.`,
  scripts: ["pages/article"],
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "قوانین و مقررات" }],
  title: "قوانین و مقررات",
  lead: "کوتاه و روشن نوشته‌ایم تا قبل از سفارش بدانید چه انتظاری داشته باشید. آخرین به‌روزرسانی: آذر ۱۴۰۵.",
  variant: "center",
})}
<section class="section section--flush-top">
  <div class="container legal-layout">
    <div class="toc-wrap"><ul class="toc" data-toc>${TERMS.map((t) => `<li><a href="#${t.id}">${t.title}</a></li>`).join("")}</ul></div>
    <div class="prose">
      ${TERMS.map((t, i) => `<h2 id="${t.id}"${i === 0 ? ' style="margin-top:0"' : ""}>${t.title}</h2><ol>${t.body.map((b) => `<li>${b}</li>`).join("")}</ol>`).join("")}
      <p class="note">سؤالی درباره‌ی این قوانین دارید؟ با <a href="${SITE.phoneHref}">${SITE.phone}</a> تماس بگیرید.</p>
    </div>
  </div>
</section>`,
};

/* ---------------- 404 ---------------- */
const notFound = {
  path: "404.html",
  nav: "",
  title: "صفحه پیدا نشد",
  cta: false,
  body: (u) => `
<section class="container lost">
  <div class="lost__art">${cookie()}</div>
  <p class="lost__code">خطای ۴۰۴</p>
  <h1>این لقمه را قبلاً کسی برداشته</h1>
  <p class="lead">صفحه‌ای که دنبالش بودید این‌جا نیست؛ شاید نشانی‌اش عوض شده یا اشتباه تایپ شده است.</p>
  <div class="cluster" style="justify-content:center">
    <a class="btn btn--accent" href="${u("menu.html")}">دیدن منو ${arrow()}</a>
    <a class="btn btn--ghost" href="${u("index.html")}">صفحه‌ی اصلی</a>
  </div>
</section>`,
};

export default () => [gallery, blog, ...POSTS.map(postPage), about, contact, faq, terms, notFound];
