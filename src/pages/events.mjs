import { EVENTS } from "../data/events.mjs";
import { byId } from "../data/menu.mjs";
import { SITE } from "../data/site.mjs";
import { icon, arrow, fa, toman, num2 } from "../partials/helpers.mjs";
import { pageHero, eventCard, sectionHead, dishCard, faqList, planner, biteFrame } from "../partials/components.mjs";
import { SCENES } from "../art/scenes.mjs";

const tierCards = (u, e) => `
<div class="tiers">
  ${e.tiers
    .map(
      (t, i) => `
  <article class="tier${t.featured ? " tier--featured on-dark" : ""}" data-reveal style="--i:${i}">
    ${t.featured ? `<span class="badge badge--accent tier__flag">انتخاب بیشتر میزبان‌ها</span>` : ""}
    <div class="stack" style="--stack-gap:var(--s-2)">
      <h3>${t.name}</h3>
      <p class="tier__desc">${t.desc}</p>
    </div>
    <div class="tier__price">
      <strong>${toman(t.per)} <small style="font-size:var(--fs-sm);font-weight:500">تومان</small></strong>
      <span class="tier__per">برای هر مهمان، از ۲۰ نفر به بالا</span>
    </div>
    <ul class="tier__list">${t.items.map((it) => `<li>${icon("check")}${it}</li>`).join("")}</ul>
    <a class="btn${t.featured ? " btn--accent" : " btn--ghost"} btn--block" href="${u(`checkout.html?event=${e.key}&package=${encodeURIComponent(t.name)}`)}">درخواست پکیج ${t.name}</a>
  </article>`
    )
    .join("")}
</div>`;

const indexPage = {
  path: "events.html",
  nav: "events",
  title: "مراسم‌ها",
  description: "فینگرفود برای بک‌استیج کنسرت‌ها، دورهمی و جشن‌ها، ایونت‌های سازمانی و سمینارها و کنگره‌ها.",
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "مراسم‌ها" }],
  variant: "center",
  eyebrow: "چهار صحنه، چهار منو",
  title: "برای کدام مراسم می‌چینیم؟",
  lead: "منو، بسته‌بندی، زمان‌بندی تحویل و پرسنل را برای هر نوع مراسم جداگانه طراحی کرده‌ایم. مراسم خود را انتخاب کنید تا منوی پیشنهادی و پکیج‌ها را ببینید.",
})}
<section class="section section--flush-top">
  <div class="container event-cards">
    ${EVENTS.map((e, i) => eventCard(u, e, i)).join("")}
  </div>
</section>
<section class="section section--sunken" aria-labelledby="common-title">
  <div class="container">
    ${sectionHead({ id: "common-title", eyebrow: "در همه‌ی مراسم‌ها", title: "چیزهایی که هیچ‌وقت تغییر نمی‌کنند", center: true })}
    <div class="values">
      ${[
        ["flame", "پخت همان روز", "هیچ لقمه‌ای از روز قبل نمی‌ماند؛ نان را هم خودمان می‌پزیم."],
        ["clock", "تحویل در بازه‌ی ۳۰ دقیقه‌ای", "تأخیر بیش از نیم ساعت از سوی ما، ۱۰٪ تخفیف روی کل سفارش دارد."],
        ["shield-check", "برچسب آلرژن", "مواد و آلرژن‌های هر لقمه روی سینی و جعبه چاپ می‌شود."],
        ["receipt", "قیمت شفاف", "قیمت هر عدد در منو آمده است؛ ارسال و پرسنل جدا و از قبل مشخص است."],
      ]
        .map(([ic, t, d], i) => `<div class="feature" data-reveal style="--i:${i}"><span class="feature__icon" style="--tint:var(--card)">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></div>`)
        .join("")}
    </div>
  </div>
</section>`,
};

const eventPage = (e, idx) => ({
  path: `events/${e.slug}.html`,
  nav: "events",
  title: `فینگرفود ${e.label}`,
  description: `${e.title}. ${e.lead}`,
  scripts: ["planner"],
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "مراسم‌ها", href: "events.html" }, { label: e.label }],
  eyebrow: e.eyebrow,
  title: e.title,
  lead: e.lead,
  tint: e.dark ? "" : e.tint,
  dark: !!e.dark,
  art: SCENES[e.scene](u),
  badge: `<span><strong>${num2(idx + 1)}</strong>${e.short}</span>`,
  actions: `<a class="btn btn--accent btn--lg" href="#menu">منوی پیشنهادی ${arrow()}</a><a class="btn btn--ghost btn--lg" href="#packages">پکیج‌ها و قیمت</a>`,
})}
<section class="section" aria-labelledby="how-title">
  <div class="container">
    ${sectionHead({ id: "how-title", eyebrow: "چطور کار می‌کنیم", title: `برای ${e.label}، این‌طور می‌چینیم` })}
    <ul class="facts">
      ${e.facts.map((f, i) => `<li class="fact" data-reveal style="--i:${i}">${icon(f.icon)}<strong>${f.title}</strong><span>${f.text}</span></li>`).join("")}
    </ul>
  </div>
</section>
<section class="section section--sunken" id="menu" aria-labelledby="menu-title">
  <div class="container">
    ${sectionHead({
      id: "menu-title",
      eyebrow: "منوی پیشنهادی",
      title: "لقمه‌هایی که برای این مراسم جواب داده‌اند",
      row: true,
      actions: `<a class="link-arrow" href="${u(`menu.html?event=${e.key}`)}">همه‌ی لقمه‌های مناسب ${arrow()}</a>`,
    })}
    <div class="dish-grid">${e.suggested.map((id, i) => dishCard(u, byId[id], i)).join("")}</div>
  </div>
</section>
<section class="section" id="packages" aria-labelledby="pk-title">
  <div class="container">
    ${sectionHead({ id: "pk-title", eyebrow: "پکیج‌ها", title: "سه پکیج آماده، یا منوی دلخواه شما", lead: "قیمت‌ها برای هر مهمان است و ارسال جداگانه محاسبه می‌شود. هر پکیج را می‌شود با لقمه‌های دیگر منو جابه‌جا کرد.", center: true })}
    ${tierCards(u, e)}
  </div>
</section>
<section class="section section--flush-top" aria-labelledby="pl-title">
  <div class="container">
    ${sectionHead({ id: "pl-title", eyebrow: "برنامه‌ریز مهمانی", title: `برای ${e.short} شما، چند لقمه؟` })}
    ${planner(u, EVENTS, { selected: e.key })}
  </div>
</section>
<section class="section section--sunken" aria-labelledby="efaq-title">
  <div class="container container--narrow">
    ${sectionHead({ id: "efaq-title", eyebrow: "سؤال‌های رایج", title: `درباره‌ی پذیرایی ${e.short}` })}
    ${faqList(e.faqs, 0)}
    <p class="small muted" style="margin-top:var(--s-5)">سؤال دیگری دارید؟ <a href="${u("faq.html")}">همه‌ی سؤال‌ها</a> یا تماس با <a href="${SITE.phoneHref}" class="num">${SITE.phone}</a></p>
  </div>
</section>`,
});

export default () => [indexPage, ...EVENTS.map(eventPage)];
