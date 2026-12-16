import { EVENTS } from "../data/events.mjs";
import { SITE } from "../data/site.mjs";
import { icon, arrow, fa } from "../partials/helpers.mjs";
import { pageHero, sectionHead } from "../partials/components.mjs";
import { emptyPlate } from "../art/scenes.mjs";

const field = ({ id, label, type = "text", opt = false, hint = "", error = "", attrs = "", tag = "input", options = "" }) => `
<div class="field" data-field>
  <label class="field__label" for="${id}">${label}${opt ? ' <span class="opt">(اختیاری)</span>' : ""}</label>
  ${
    tag === "select"
      ? `<select class="select" id="${id}" name="${id}" ${attrs}>${options}</select>`
      : tag === "textarea"
      ? `<textarea class="textarea" id="${id}" name="${id}" ${attrs}></textarea>`
      : `<input class="input" id="${id}" name="${id}" type="${type}" ${attrs}>`
  }
  ${hint ? `<p class="field__hint" id="${id}-hint">${hint}</p>` : ""}
  ${error ? `<p class="field__error" id="${id}-error">${icon("circle-alert")}<span>${error}</span></p>` : ""}
</div>`;

const cart = {
  path: "cart.html",
  nav: "",
  title: "سبد سفارش",
  cta: false,
  scripts: ["pages/cart"],
  body: (u) => `
<section class="section" style="padding-top:var(--s-6)">
  <div class="container">
    <div class="stack" style="--stack-gap:var(--s-3);margin-bottom:var(--s-7)">
      <nav class="crumbs" aria-label="مسیر صفحه"><ol><li><a href="${u("index.html")}">خانه</a></li><li><span aria-current="page">سبد سفارش</span></li></ol></nav>
      <h1 class="page-hero__title">سبد سفارش</h1>
      <p class="muted" data-cart-sub></p>
    </div>
    <div class="order-layout" data-cart-filled hidden>
      <div>
        <ul class="cart-list" data-cart-list></ul>
        <div class="cluster" style="margin-top:var(--s-5);justify-content:space-between">
          <a class="link-arrow" href="${u("menu.html")}">افزودن لقمه‌ی دیگر ${arrow()}</a>
          <button class="btn btn--ghost btn--sm" type="button" data-cart-clear>${icon("trash-2")} خالی کردن سبد</button>
        </div>
      </div>
      <aside class="order-summary panel summary" aria-labelledby="sum-title">
        <h2 id="sum-title">خلاصه‌ی سفارش</h2>
        <div class="summary__rows">
          <div class="summary__row"><span>جمع لقمه‌ها (<span data-pieces>۰</span> عدد)</span><span><span data-subtotal>۰</span> تومان</span></div>
          <div class="summary__row summary__row--muted"><span>ارسال</span><span data-shipping>پس از ثبت نشانی</span></div>
          <div class="summary__row summary__row--muted"><span>پرسنل و چیدمان</span><span>در مرحله‌ی بعد</span></div>
        </div>
        <div class="summary__total"><span>مبلغ قابل پرداخت</span><strong><span data-total>۰</span> <small style="font-size:var(--fs-sm);font-weight:500">تومان</small></strong></div>
        <p class="small muted">پیش‌پرداخت ۵۰٪: <b data-deposit>۰</b> تومان</p>
        <p class="notice notice--warn" data-min-warn hidden>${icon("circle-alert")}<span>حداقل سفارش ${fa(SITE.minOrder)} لقمه است. <span data-min-left></span></span></p>
        <a class="btn btn--accent btn--lg btn--block" href="${u("checkout.html")}" data-to-checkout>ادامه‌ی ثبت سفارش ${arrow()}</a>
        <p class="xsmall muted">${icon("shield-check", "icon--sm")} پرداخت از درگاه بانکی امن انجام می‌شود.</p>
      </aside>
    </div>
    <div class="empty" data-cart-empty hidden>
      <div class="empty__art">${emptyPlate()}</div>
      <h2 class="empty__title">سبد سفارش هنوز خالی است</h2>
      <p class="empty__text">از منو لقمه انتخاب کنید، یا با برنامه‌ریز مهمانی یک ترکیب آماده برای تعداد مهمان‌هایتان بسازید.</p>
      <div class="cluster" style="justify-content:center">
        <a class="btn btn--accent" href="${u("menu.html")}">دیدن منو ${arrow()}</a>
        <a class="btn btn--ghost" href="${u("planner.html")}">برنامه‌ریز مهمانی</a>
      </div>
    </div>
  </div>
</section>`,
};

/* Jalali-free date chips are rendered by the script with Intl (fa-IR, persian calendar). */
const checkout = {
  path: "checkout.html",
  nav: "",
  title: "ثبت سفارش",
  cta: false,
  scripts: ["pages/checkout"],
  body: (u) => `
<section class="section" style="padding-top:var(--s-6)">
  <div class="container">
    <div class="stack" style="--stack-gap:var(--s-3);margin-bottom:var(--s-7)" data-checkout-head>
      <nav class="crumbs" aria-label="مسیر صفحه"><ol><li><a href="${u("index.html")}">خانه</a></li><li><a href="${u("cart.html")}">سبد سفارش</a></li><li><span aria-current="page">ثبت سفارش</span></li></ol></nav>
      <h1 class="page-hero__title">جزئیات مراسم و تحویل</h1>
      <p class="muted">چهار بخش کوتاه. بعد از ثبت، در کمتر از یک ساعت کاری برای تأیید تماس می‌گیریم.</p>
    </div>
    <div class="order-layout" data-checkout>
      <form class="form" novalidate data-checkout-form>
        <p class="notice" data-consult hidden>${icon("info")}<span>هنوز لقمه‌ای انتخاب نکرده‌اید. مشکلی نیست: مشخصات مراسم را بفرستید تا منو و قیمت پیشنهادی را برایتان بفرستیم. یا <a href="${u("menu.html")}">از منو انتخاب کنید</a>.</span></p>
        <fieldset class="form-section" style="border:0;margin:0">
          <div class="form-section__head"><span class="form-section__num">۱</span><h2>مراسم</h2></div>
          <div class="choices" role="radiogroup" aria-label="نوع مراسم" style="--choice-min:200px">
            ${EVENTS.map((e, i) => `<label class="choice"><input type="radio" name="event" value="${e.key}"${i === 1 ? " checked" : ""}><span class="choice__mark"></span><span class="choice__body">${e.label}<span class="choice__sub">${e.eyebrow.split("،")[0]}</span></span></label>`).join("")}
          </div>
          <div class="form-row">
            ${field({ id: "guests", label: "تعداد مهمان", type: "text", attrs: 'inputmode="numeric" required data-num-input autocomplete="off" value="۶۰"', error: "تعداد مهمان را بنویسید؛ حداقل ۱۰ نفر." })}
            ${field({ id: "time", label: "ساعت تحویل", tag: "select", attrs: "required", options: `<option value="">انتخاب ساعت</option>${["۸ تا ۸:۳۰", "۱۰ تا ۱۰:۳۰", "۱۲ تا ۱۲:۳۰", "۱۴ تا ۱۴:۳۰", "۱۶ تا ۱۶:۳۰", "۱۸ تا ۱۸:۳۰", "۲۰ تا ۲۰:۳۰", "۲۲ تا ۲۲:۳۰", "بعد از ۲۳ (کنسرت‌ها)"].map((t) => `<option>${t}</option>`).join("")}`, error: "یک بازه‌ی زمانی برای تحویل انتخاب کنید." })}
          </div>
          <div class="field" data-field>
            <span class="field__label" id="date-label">تاریخ مراسم</span>
            <div class="date-chips" role="radiogroup" aria-labelledby="date-label" data-dates></div>
            <p class="field__hint">نزدیک‌ترین تاریخ‌ها با توجه به ${fa(SITE.noticeHours)} ساعت زمان آماده‌سازی نمایش داده شده‌اند. تاریخ دورتر؟ در توضیحات بنویسید.</p>
            <p class="field__error">${icon("circle-alert")}<span>تاریخ مراسم را انتخاب کنید.</span></p>
          </div>
        </fieldset>
        <fieldset class="form-section" style="border:0;margin:0">
          <div class="form-section__head"><span class="form-section__num">۲</span><h2>محل تحویل</h2></div>
          <div class="form-row">
            ${field({ id: "city", label: "شهر", tag: "select", attrs: "required", options: `<option>تهران</option><option>کرج</option><option>لواسان و اطراف تهران</option>`, hint: "برای اطراف تهران، هزینه‌ی ارسال تلفنی اعلام می‌شود." })}
            ${field({ id: "venue", label: "نام محل", opt: true, attrs: 'placeholder="مثلاً سالن همایش، باغ، دفتر شرکت" autocomplete="organization"' })}
          </div>
          ${field({ id: "address", label: "نشانی کامل", tag: "textarea", attrs: 'required rows="3" autocomplete="street-address" placeholder="خیابان، کوچه، پلاک، طبقه؛ و هر نکته‌ای که برای ورود لازم است"', error: "نشانی را کامل بنویسید تا پیک بی‌معطلی برسد." })}
          <fieldset class="choices" style="--choice-min:220px">
            <legend>خدمات کنار سفارش</legend>
            <label class="choice"><input type="checkbox" name="staff" value="1"><span class="choice__mark"></span><span class="choice__body">پرسنل سرو<span class="choice__sub">هر نفر ۴ ساعت</span></span><span class="choice__end">۱٫۴ میلیون</span></label>
            <label class="choice"><input type="checkbox" name="setup" value="1"><span class="choice__mark"></span><span class="choice__body">میز و چیدمان<span class="choice__sub">رومیزی، پایه‌ها، کارت نام</span></span><span class="choice__end">از ۲٫۸ میلیون</span></label>
            <label class="choice"><input type="checkbox" name="china" value="1"><span class="choice__mark"></span><span class="choice__body">ظروف چینی<span class="choice__sub">به‌جای سینی یک‌بارمصرف</span></span><span class="choice__end">نفری ۴۸ هزار</span></label>
          </fieldset>
        </fieldset>
        <fieldset class="form-section" style="border:0;margin:0">
          <div class="form-section__head"><span class="form-section__num">۳</span><h2>اطلاعات تماس</h2></div>
          <div class="form-row">
            ${field({ id: "name", label: "نام و نام خانوادگی", attrs: 'required autocomplete="name"', error: "نام خود را بنویسید." })}
            ${field({ id: "mobile", label: "شماره‌ی موبایل", type: "tel", attrs: 'required dir="ltr" inputmode="numeric" autocomplete="tel" placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹" data-digits', hint: "کد پیگیری و هماهنگی تحویل به همین شماره پیامک می‌شود.", error: "شماره‌ی موبایل ۱۱ رقمی است و با ۰۹ شروع می‌شود." })}
          </div>
          <div class="form-row">
            ${field({ id: "company", label: "نام سازمان", opt: true, attrs: 'autocomplete="organization"' })}
            ${field({ id: "email", label: "ایمیل", type: "email", opt: true, attrs: 'dir="ltr" autocomplete="email"', hint: "برای ارسال پیش‌فاکتور.", error: "این ایمیل درست به نظر نمی‌رسد؛ مثلاً name@company.com" })}
          </div>
          <label class="choice" style="max-width:420px"><input type="checkbox" name="invoice" value="1"><span class="choice__mark"></span><span class="choice__body">فاکتور رسمی لازم دارم<span class="choice__sub">کد اقتصادی را بعداً از شما می‌گیریم</span></span></label>
        </fieldset>
        <fieldset class="form-section" style="border:0;margin:0">
          <div class="form-section__head"><span class="form-section__num">۴</span><h2>پرداخت و توضیحات</h2></div>
          <div class="choices" role="radiogroup" aria-label="روش پرداخت" style="--choice-min:260px">
            <label class="choice"><input type="radio" name="pay" value="deposit" checked><span class="choice__mark"></span><span class="choice__body">پیش‌پرداخت ۵۰٪ آنلاین<span class="choice__sub">باقی‌مانده هنگام تحویل</span></span></label>
            <label class="choice"><input type="radio" name="pay" value="corporate"><span class="choice__mark"></span><span class="choice__body">پرداخت سازمانی<span class="choice__sub">با قرارداد، تا ۱۰ روز بعد از مراسم</span></span></label>
          </div>
          ${field({ id: "notes", label: "توضیحات", tag: "textarea", opt: true, attrs: 'rows="3" placeholder="آلرژی‌ها، رژیم خاص، رنگ چیدمان، رایدر هنرمند…"' })}
          <label class="choice"><input type="checkbox" name="terms" value="1" required data-terms><span class="choice__mark"></span><span class="choice__body">قوانین سفارش و لغو را خوانده‌ام و قبول دارم. <a href="${u("terms.html")}" target="_blank" rel="noopener">قوانین و مقررات</a></span></label>
          <p class="field__error" data-terms-error>${icon("circle-alert")}<span>برای ثبت سفارش، پذیرش قوانین لازم است.</span></p>
          <button class="btn btn--accent btn--lg" type="submit" data-submit>${icon("check")} <span data-submit-label>ثبت سفارش و پرداخت پیش‌پرداخت</span></button>
          <p class="form-alert notice notice--warn" role="alert" data-form-alert hidden>${icon("circle-alert")}<span></span></p>
        </fieldset>
      </form>
      <aside class="order-summary panel summary" aria-labelledby="co-sum">
        <h2 id="co-sum">سفارش شما</h2>
        <p class="small muted" data-package hidden></p>
        <ul class="summary__items" data-co-items></ul>
        <div class="summary__rows">
          <div class="summary__row"><span>جمع لقمه‌ها</span><span><span data-co-subtotal>۰</span> تومان</span></div>
          <div class="summary__row summary__row--muted"><span>خدمات</span><span data-co-services>—</span></div>
          <div class="summary__row summary__row--muted"><span>ارسال</span><span data-co-shipping>—</span></div>
        </div>
        <div class="summary__total"><span>پیش‌پرداخت ۵۰٪</span><strong><span data-co-deposit>۰</span> <small style="font-size:var(--fs-sm);font-weight:500">تومان</small></strong></div>
        <a class="link-arrow" href="${u("cart.html")}">ویرایش سبد ${arrow()}</a>
      </aside>
    </div>
    <div class="success" data-success hidden tabindex="-1">
      <span class="success__mark">${icon("check")}</span>
      <h2 class="section-title">سفارش ثبت شد</h2>
      <p class="lead">کد پیگیری به شماره‌ی <span data-s-mobile dir="ltr"></span> پیامک شد. تا یک ساعت کاری آینده برای تأیید نهایی و پرداخت پیش‌پرداخت تماس می‌گیریم.</p>
      <p class="order-code"><span data-s-code></span><button class="icon-btn" type="button" aria-label="کپی کد پیگیری" data-copy>${icon("copy")}</button></p>
      <div class="cluster" style="justify-content:center">
        <a class="btn" href="${u("track.html")}" data-s-track>پیگیری سفارش ${arrow()}</a>
        <a class="btn btn--ghost" href="${u("index.html")}">بازگشت به خانه</a>
      </div>
    </div>
  </div>
</section>`,
};

const account = {
  path: "account.html",
  nav: "",
  title: "ورود و حساب کاربری",
  cta: false,
  scripts: ["pages/account"],
  body: (u) => `
<section class="section" style="padding-top:var(--s-7)">
  <div class="container auth">
    <div class="stack" style="--stack-gap:var(--s-4)">
      <nav class="crumbs" aria-label="مسیر صفحه"><ol><li><a href="${u("index.html")}">خانه</a></li><li><span aria-current="page">حساب کاربری</span></li></ol></nav>
      <h1 class="page-hero__title">سفارش‌هایتان، یک‌جا</h1>
      <p class="lead">با شماره‌ی موبایل وارد شوید؛ رمز عبور لازم نیست. سفارش‌های قبلی را ببینید و با یک دکمه دوباره سفارش بدهید.</p>
      <ul class="chapter__points" style="margin-top:var(--s-3)">
        <li>${icon("check")}تکرار سفارش‌های قبلی با یک کلیک</li>
        <li>${icon("check")}دریافت پیش‌فاکتور و فاکتور رسمی</li>
        <li>${icon("check")}نشانی‌های ذخیره‌شده برای سفارش‌های سازمانی</li>
      </ul>
    </div>
    <div class="auth__card">
      <form class="form" novalidate data-auth-step="phone">
        <div class="stack" style="--stack-gap:var(--s-2)"><h2 style="font-size:var(--fs-lg)">ورود یا ثبت‌نام</h2><p class="small muted">کد تأیید ۶ رقمی به این شماره پیامک می‌شود.</p></div>
        ${field({ id: "login-mobile", label: "شماره‌ی موبایل", type: "tel", attrs: 'required dir="ltr" inputmode="numeric" autocomplete="tel" placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹" data-digits', error: "شماره‌ی موبایل ۱۱ رقمی است و با ۰۹ شروع می‌شود." })}
        <button class="btn btn--lg btn--block" type="submit">دریافت کد تأیید ${arrow()}</button>
      </form>
      <form class="form" novalidate data-auth-step="code" hidden>
        <div class="stack" style="--stack-gap:var(--s-2)"><h2 style="font-size:var(--fs-lg)">کد تأیید را وارد کنید</h2><p class="small muted">کد به <b data-sent-to dir="ltr"></b> پیامک شد. <button class="link-arrow" type="button" data-edit-phone style="border:0;background:none;padding:0;cursor:pointer">ویرایش شماره</button></p></div>
        <div class="field" data-field>
          <div class="otp" role="group" aria-label="کد ۶ رقمی">${[1, 2, 3, 4, 5, 6].map((i) => `<input type="text" inputmode="numeric" autocomplete="${i === 1 ? "one-time-code" : "off"}" aria-label="رقم ${fa(i)}" data-otp>`).join("")}</div>
          <p class="field__error" style="justify-content:center">${icon("circle-alert")}<span>کد ۶ رقمی را کامل وارد کنید.</span></p>
        </div>
        <button class="btn btn--lg btn--block" type="submit">ورود</button>
        <p class="small muted center" data-resend>ارسال دوباره‌ی کد تا <b data-timer>۰۱:۵۹</b></p>
      </form>
      <div data-auth-step="done" hidden>
        <div class="stack" style="--stack-gap:var(--s-2)"><h2 style="font-size:var(--fs-lg)">خوش آمدید</h2><p class="small muted">وارد شدید با <b data-who dir="ltr"></b></p></div>
        <div class="empty" style="padding:var(--s-6) 0">
          <div class="empty__art" style="width:120px">${emptyPlate()}</div>
          <h3 class="empty__title" style="font-size:var(--fs-md)">هنوز سفارشی ثبت نکرده‌اید</h3>
          <p class="empty__text small">اولین سفارش که ثبت شود، این‌جا با وضعیت و فاکتورش می‌آید.</p>
          <a class="btn btn--accent" href="${u("menu.html")}">چیدن اولین منو ${arrow()}</a>
        </div>
        <button class="btn btn--ghost btn--block btn--sm" type="button" data-logout>${icon("log-out")} خروج از حساب</button>
      </div>
    </div>
  </div>
</section>`,
};

const track = {
  path: "track.html",
  nav: "",
  title: "پیگیری سفارش",
  cta: false,
  scripts: ["pages/track"],
  body: (u) => `
<section class="section" style="padding-top:var(--s-7)">
  <div class="container auth">
    <div class="stack" style="--stack-gap:var(--s-4)">
      <nav class="crumbs" aria-label="مسیر صفحه"><ol><li><a href="${u("index.html")}">خانه</a></li><li><span aria-current="page">پیگیری سفارش</span></li></ol></nav>
      <h1 class="page-hero__title">سفارش شما کجاست؟</h1>
      <p class="lead">کد پیگیری در پیامک تأیید سفارش آمده است؛ چیزی شبیه <span dir="ltr">LQ-1405-0371</span>.</p>
      <p class="small muted">روز مراسم، شماره‌ی پیک هم همین‌جا نمایش داده می‌شود. اگر عجله دارید با <a href="${SITE.phoneHref}" class="num">${SITE.phone}</a> تماس بگیرید.</p>
    </div>
    <div class="auth__card">
      <form class="form" novalidate data-track-form>
        ${field({ id: "code", label: "کد پیگیری", attrs: 'required dir="ltr" autocomplete="off" placeholder="LQ-1405-0371"', error: "کد پیگیری با LQ شروع می‌شود؛ مثلاً LQ-1405-0371" })}
        ${field({ id: "track-mobile", label: "شماره‌ی موبایل ثبت‌شده", type: "tel", attrs: 'required dir="ltr" inputmode="numeric" placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹" data-digits', error: "شماره‌ی موبایل ۱۱ رقمی است و با ۰۹ شروع می‌شود." })}
        <button class="btn btn--lg btn--block" type="submit">${icon("search")} پیگیری</button>
      </form>
      <div data-track-result hidden>
        <div class="cluster" style="justify-content:space-between"><h2 style="font-size:var(--fs-lg)" data-t-code></h2><span class="badge badge--accent" data-t-badge>در حال آماده‌سازی</span></div>
        <ol class="timeline" style="margin-top:var(--s-5)" data-timeline></ol>
        <button class="btn btn--ghost btn--block btn--sm" type="button" data-track-again style="margin-top:var(--s-5)">پیگیری سفارش دیگر</button>
      </div>
    </div>
  </div>
</section>`,
};

export default () => [cart, checkout, account, track];
