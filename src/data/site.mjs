/* ==========================================================================
   SITE CONFIG — change the brand, contact details and hours here once;
   every page picks them up on the next build.
   ========================================================================== */

export const SITE = {
  name: "لقمه",
  latin: "Loghmeh",
  tagline: "فینگرفود مجالس",
  description:
    "فینگرفود و کیترینگ ایستاده برای بک‌استیج کنسرت‌ها، دورهمی‌ها و جشن‌ها، رویدادهای سازمانی و همایش‌ها در تهران و کرج.",
  url: "https://loghmeh.example", // replace with the real domain
  city: "تهران",
  phone: "۰۲۱-۹۱۰۰۴۲۳۷",
  phoneHref: "tel:+982191004237",
  mobile: "۰۹۱۲ ۴۱۸ ۷۳۰۶",
  mobileHref: "tel:+989124187306",
  whatsapp: "https://wa.me/989124187306",
  telegram: "https://t.me/loghmeh_catering",
  instagram: "https://instagram.com/loghmeh.catering",
  email: "order@loghmeh.example",
  address: "تهران، خیابان شریعتی، بالاتر از پل صدر، کوچه نیلوفر، پلاک ۱۴، واحد ۲",
  kitchen: "آشپزخانه مرکزی: شهرک غرب، بلوار فرحزادی",
  hours: [
    ["شنبه تا چهارشنبه", "۹ تا ۲۱"],
    ["پنجشنبه", "۹ تا ۱۸"],
    ["جمعه", "فقط تحویل سفارش‌های ثبت‌شده"],
  ],
  since: "۱۳۹۸",
  noticeHours: 48,
  serviceArea: "تهران و کرج",
  minOrder: 24,
};

export const NAV = [
  { href: "index.html", label: "خانه", key: "home" },
  { href: "menu.html", label: "منو", key: "menu" },
  { href: "events.html", label: "مراسم‌ها", key: "events", mega: true },
  { href: "packages.html", label: "پکیج‌ها", key: "packages" },
  { href: "gallery.html", label: "گالری", key: "gallery" },
  { href: "blog.html", label: "مجله", key: "blog" },
  { href: "about.html", label: "درباره ما", key: "about" },
  { href: "contact.html", label: "تماس", key: "contact" },
];
