import { EVENTS } from "../data/events.mjs";
import { SITE } from "../data/site.mjs";
import { icon, arrow, fa, toman } from "../partials/helpers.mjs";
import { pageHero, sectionHead, faqList, planner } from "../partials/components.mjs";
import { compose } from "../art/scenes.mjs";

const packages = {
  path: "packages.html",
  nav: "packages",
  title: "پکیج‌های پذیرایی و قیمت برای هر نفر",
  description: "پکیج‌های آماده‌ی فینگرفود برای بک‌استیج، جشن‌ها، رویدادهای سازمانی و همایش‌ها، با قیمت برای هر مهمان.",
  scripts: ["pages/packages"],
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "پکیج‌ها" }],
  variant: "center",
  eyebrow: "قیمت برای هر مهمان",
  title: "پکیج‌های آماده، بدون حساب و کتاب",
  lead: "اگر نمی‌خواهید منو را تک‌تک بچینید، یکی از این پکیج‌ها را انتخاب کنید. تعداد مهمان را بدهید تا جمع هر پکیج را ببینید.",
})}
<section class="section section--flush-top">
  <div class="container">
    <div class="guests-bar">
      <div class="voice-tabs" role="tablist" aria-label="نوع مراسم">
        ${EVENTS.map((e, i) => `<button class="chip" type="button" role="tab" id="pk-tab-${e.key}" aria-controls="pk-${e.key}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${icon(e.icon)}${e.label}</button>`).join("")}
      </div>
    </div>
    <div class="guests-bar">
      <label class="field__label" for="pk-guests">تعداد مهمان</label>
      <div class="stepper">
        <button type="button" data-step="-1" aria-label="کم کردن ۱۰ نفر">${icon("minus")}</button>
        <input id="pk-guests" type="text" inputmode="numeric" data-num-input min="20" max="2000" step="10" value="۶۰" data-guests>
        <button type="button" data-step="1" aria-label="افزودن ۱۰ نفر">${icon("plus")}</button>
      </div>
      <span class="small muted">نفر</span>
    </div>
    ${EVENTS.map(
      (e, ei) => `
    <div class="tiers" role="tabpanel" id="pk-${e.key}" aria-labelledby="pk-tab-${e.key}"${ei ? " hidden" : ""}>
      ${e.tiers
        .map(
          (t) => `
      <article class="tier${t.featured ? " tier--featured on-dark" : ""}" data-per="${t.per}">
        ${t.featured ? `<span class="badge badge--accent tier__flag">انتخاب بیشتر میزبان‌ها</span>` : ""}
        <div class="stack" style="--stack-gap:var(--s-2)">
          <h3>${t.name}</h3>
          <p class="tier__desc">${t.desc}</p>
        </div>
        <div class="tier__price">
          <strong>${toman(t.per)} <small style="font-size:var(--fs-sm);font-weight:500">تومان</small></strong>
          <span class="tier__per">برای هر مهمان · جمع برای <span data-g>۶۰</span> نفر: <b data-sum>${toman(t.per * 60)}</b> تومان</span>
        </div>
        <ul class="tier__list">${t.items.map((it) => `<li>${icon("check")}${it}</li>`).join("")}</ul>
        <a class="btn${t.featured ? " btn--accent" : " btn--ghost"} btn--block" href="${u(`checkout.html?event=${e.key}&package=${encodeURIComponent(t.name)}`)}" data-pk-link>درخواست پکیج ${t.name}</a>
      </article>`
        )
        .join("")}
    </div>`
    ).join("")}
    <p class="notice" style="margin-top:var(--s-7)">${icon("info")}<span>قیمت پکیج‌ها برای حداقل ۲۰ مهمان است. هزینه‌ی ارسال بر اساس منطقه و برای سفارش‌های بالای ۱۵ میلیون تومان رایگان است.</span></p>
  </div>
</section>
<section class="section section--sunken" aria-labelledby="pkfaq">
  <div class="container container--narrow">
    ${sectionHead({ id: "pkfaq", eyebrow: "قبل از انتخاب", title: "درباره‌ی پکیج‌ها" })}
    ${faqList([
      ["می‌شود لقمه‌های یک پکیج را عوض کرد؟", "بله. هر لقمه را می‌شود با لقمه‌ای هم‌قیمت از منو جابه‌جا کرد. اگر گران‌تر باشد، فقط مابه‌التفاوت حساب می‌شود."],
      ["پکیج شامل ظروف و میز هم هست؟", "پکیج‌هایی که «چیدمان» یا «ظروف چینی» دارند، شامل آن‌ها هستند. بقیه در سینی‌های یک‌بارمصرف شیک و آماده‌ی سرو تحویل می‌شوند."],
      ["برای کمتر از ۲۰ نفر چه کنیم؟", "از صفحه‌ی منو، لقمه‌ها را تک‌تک انتخاب کنید. حداقل سفارش ۲۴ لقمه است."],
    ], 0)}
  </div>
</section>`,
};

const plannerPage = {
  path: "planner.html",
  nav: "",
  title: "برنامه‌ریز مهمانی: چند لقمه لازم دارم؟",
  description: "تعداد مهمان، نوع و مدت مراسم را بدهید؛ تعداد لقمه، ترکیب شور و شیرین و بودجه‌ی تقریبی را بگیرید.",
  scripts: ["planner"],
  body: (u) => `
${pageHero(u, {
  crumbs: [{ label: "برنامه‌ریز مهمانی" }],
  eyebrow: "ابزار رایگان",
  title: "مهمانی شما چند لقمه لازم دارد؟",
  lead: "حساب ما بر اساس صدها مراسم: ساعت اول هر مهمان بیشترین لقمه را برمی‌دارد، بعد آرام‌تر. تنظیم کنید، پیشنهاد بگیرید، و با یک دکمه همان ترکیب را به سفارش اضافه کنید.",
  art: compose(u, "skewers"),
  badge: `<span><strong>۳۰</strong>ثانیه</span>`,
})}
<section class="section section--flush-top">
  <div class="container">
    ${planner(u, EVENTS, { full: true })}
    <div class="values" style="margin-top:var(--s-8)">
      ${[
        ["info", "عددها از کجا می‌آیند؟", "ساعت اول ۴ تا ۶ لقمه برای هر نفر و هر ساعت بعد ۲ تا ۳ لقمه، بسته به نوع مراسم. وقتی فینگرفود جای ناهار یا شام را می‌گیرد، ۴۰٪ بیشتر."],
        ["sliders-horizontal", "ترکیب پیشنهادی", "لقمه‌ها از منوی پیشنهادی همان مراسم انتخاب و بین اقلام پخش می‌شوند. در سبد سفارش هر عددی را تغییر می‌دهید."],
        ["wallet", "بودجه‌ی تقریبی", "بر اساس میانگین قیمت منو است. هزینه‌ی ارسال و پرسنل سرو جداگانه است و پیش از پرداخت اعلام می‌شود."],
      ].map(([ic, t, d]) => `<div class="feature"><span class="feature__icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}
    </div>
  </div>
</section>`,
};

export default () => [packages, plannerPage];
