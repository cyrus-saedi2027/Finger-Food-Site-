# Finger-food site: work in progress

This file records the design decisions behind the site.

## Brief (from the user)
- A finger-food catering site, structured like hellochef.ir (main reference) and styled with the warmth of cafee7.ir, but original.
- Home page sections (required): بک‌استیج کنسرت‌ها · دورهمی و جشن‌ها · ایونت‌های سازمانی · سمینارها و کنگره‌ها
- Chic, formal, minimal, professional; not "AI-looking". Smooth, subtle animations; vector/cartoon touches; never cluttered.
- Build all pages, fully responsive, following design principles.
- Note: hellochef.ir and cafee7.ir refused connections from the build server (likely geo-blocked), so the structure is based on typical Iranian catering/WooCommerce sites.

## Decisions
- **Brand placeholder:** «لقمه» (Loghmeh), tagline «فینگرفود مجالس». Keep it in one config file so it is easy to rename.
- **Signature idea:** "the bite": a circular notch cut from shapes (logo mark, eyebrow dot, product-card corner that holds the round add button, chapter cards, empty states).
- **Palette:** cream `#F5EFE4` / espresso ink `#1E1A15` / one paprika accent `#C8401F`, plus scene tints (peach, sage, sand) for the four event chapters. Contrast was checked (see `src/styles/01-tokens.css`).
- **Type:** Estedad variable (OFL, self-hosted in `assets/fonts`), one family. No letter-spacing on Persian text. Persian digits throughout.
- **Icons:** Lucide (ISC), extracted to `src/data/icons.mjs` (101 icons) and inlined as SVG.
- **Tech:** a zero-dependency static generator, `node build.mjs` → `dist/`. Sources live in `src/` (styles, pages, partials, data, art). Use classic `defer` scripts, not ES modules, so pages also work when opened from the file system. Data goes to the browser as `window.LOGHME_DATA`.
- **Motion:** time-based reveals triggered by IntersectionObserver, only when `html.js` is present and reduced motion is not requested. Scroll-driven CSS for stacking chapter cards and the process path, as progressive enhancement. Cross-document view transitions. Marquee has a pause button.

## Pages to build
index · menu · menu/{slug} (≈26 products) · events · events/{backstage, parties, corporate, seminars} · packages · planner (party calculator, a new idea) · cart · checkout (Jalali date chips) · account (OTP login UI) · track · gallery (lightbox) · blog + blog/{4 posts} · about · contact · faq · terms · 404

## Home page plan
1. Hero: headline «لقمه‌های کوچک، مهمانی‌های بزرگ» (small «کوچک», large «بزرگ»), with an animated two-tier serving stand. Items drop in, and a click takes a "bite".
2. Thin marquee of dish names, with a pause button.
3. Four event chapters as sticky stacking cards, each with its own animated SVG scene (dark backstage with a spotlight, a party with bunting, a corporate event with a name badge and coffee steam, a seminar with a lectern and a coffee-break box).
4. Signature-dishes rail (scroll-snap) using the bite-notch cards.
5. Process: four steps on a path that draws as you scroll.
6. Party planner teaser (guests, event type, duration → pieces and budget).
7. One large testimonial with switchable tabs.
8. Paprika call-to-action panel, then the footer.

## Status
All 51 pages are built (see README.md for the page list and how to edit content).
Checked: no console errors or horizontal overflow on any page at 1440 and 390 widths; cart, menu filters, planner, checkout validation and success, tracking, sign-in, FAQ search and contact were exercised in a browser; content stays visible with reduced motion.

## Next ideas
- Replace placeholder brand name, contact details, prices and testimonials with real ones.
- Connect checkout, SMS sign-in, tracking and the contact form to a backend and payment gateway.
- Swap illustrations for real food photography where available.
