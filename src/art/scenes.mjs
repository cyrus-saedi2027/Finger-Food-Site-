/* ==========================================================================
   SCENES — inline SVG illustrations for the four event chapters, the hero
   stand, gallery/blog compositions and small spot illustrations.
   `u` resolves a site-relative path for the current page (food images).
   Motion classes (.beam .sway .bob .eq .steam .confetti .twinkle .lid)
   are defined in 08-motion.css and only run without reduced motion.
   ========================================================================== */

const INK = "#1E1A15";
const CREAM = "#FFFCF6";
const RIM = "#E3D6C0";
const ACCENT = "#C8401F";

const img = (u, key, x, y, w, extra = "") =>
  `<image href="${u(`assets/img/food/${key}.svg`)}" x="${x}" y="${y}" width="${w}" height="${w}" ${extra}/>`;

const platter = (cx, cy, rx, ry = rx * 0.16, fill = CREAM) =>
  `<ellipse cx="${cx}" cy="${cy + 6}" rx="${rx}" ry="${ry}" fill="${RIM}"/>` +
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>` +
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.86}" ry="${ry * 0.72}" fill="none" stroke="#EFE5D4" stroke-width="2"/>`;

const svg = (vb, body, label = "") =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} preserveAspectRatio="xMidYMid meet">${body}</svg>`;

/* ---------- Logo mark: a plate with a bite ---------- */
export const logoMark = (id = "lm") => `
<svg class="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
  <defs><mask id="${id}"><rect width="40" height="40" fill="#fff"/><circle cx="33" cy="8" r="7.5" fill="#000"/><circle cx="37.5" cy="15" r="5" fill="#000"/><circle cx="26" cy="3.5" r="5" fill="#000"/></mask></defs>
  <g mask="url(#${id})"><circle cx="20" cy="20" r="18" fill="currentColor"/><circle cx="20" cy="20" r="11.5" fill="none" stroke="#FFF8F0" stroke-opacity=".35" stroke-width="1.6"/></g>
</svg>`;

/* ---------- Hero stand (food is placed on it as HTML images) ---------- */
export const standSvg = () => svg("0 0 500 520", `
  <ellipse cx="250" cy="505" rx="78" ry="11" fill="#4A2E14" opacity=".14"/>
  <path d="M206 498c0-14 20-22 44-22s44 8 44 22z" fill="${INK}"/>
  <rect x="244" y="190" width="12" height="300" rx="6" fill="${INK}"/>
  <ellipse cx="250" cy="372" rx="222" ry="32" fill="${RIM}"/>
  <ellipse cx="250" cy="362" rx="222" ry="30" fill="${CREAM}"/>
  <ellipse cx="250" cy="362" rx="196" ry="22" fill="none" stroke="#EFE5D4" stroke-width="2.5"/>
  <ellipse cx="250" cy="200" rx="146" ry="22" fill="${RIM}"/>
  <ellipse cx="250" cy="192" rx="146" ry="20" fill="${CREAM}"/>
  <ellipse cx="250" cy="192" rx="126" ry="14" fill="none" stroke="#EFE5D4" stroke-width="2.5"/>
  <circle class="twinkle" cx="62" cy="120" r="4" fill="${ACCENT}" opacity=".7"/>
  <circle class="twinkle" cx="452" cy="250" r="3" fill="${INK}" opacity=".5" style="animation-delay:-1.2s"/>
  <circle class="twinkle" cx="420" cy="86" r="5" fill="#EDB440" style="animation-delay:-.6s"/>
  <g fill="#C79250" opacity=".55"><circle cx="160" cy="402" r="2.4"/><circle cx="178" cy="398" r="1.6"/><circle cx="360" cy="404" r="2"/></g>`);

/* ---------- Event scenes ---------- */
export const SCENES = {
  backstage: (u) => svg("0 0 480 380", `
    <defs>
      <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4DE" stop-opacity=".42"/><stop offset="1" stop-color="#FFF4DE" stop-opacity="0"/></linearGradient>
    </defs>
    <g class="beam"><path d="M138 14L52 330h176z" fill="url(#bm)"/></g>
    <g class="beam beam--b"><path d="M340 14L254 330h176z" fill="url(#bm)"/></g>
    <rect x="118" y="2" width="40" height="22" rx="6" fill="#3B322A"/><circle cx="138" cy="20" r="7" fill="#FFF4DE"/>
    <rect x="320" y="2" width="40" height="22" rx="6" fill="#3B322A"/><circle cx="340" cy="20" r="7" fill="#FFF4DE"/>
    <rect x="0" y="318" width="480" height="62" fill="#2B241E"/>
    <path d="M0 318h480" stroke="#4A3F35" stroke-width="2"/>
    <rect x="22" y="200" width="88" height="118" rx="8" fill="#2E2721"/>
    <circle cx="66" cy="238" r="22" fill="#1A1612"/><circle cx="66" cy="238" r="9" fill="#3B322A"/>
    <circle cx="66" cy="290" r="14" fill="#1A1612"/><circle cx="66" cy="290" r="5" fill="#3B322A"/>
    <g class="eq" fill="${ACCENT}"><rect x="134" y="84" width="8" height="44" rx="4"/><rect x="148" y="74" width="8" height="54" rx="4"/><rect x="162" y="92" width="8" height="36" rx="4"/><rect x="176" y="70" width="8" height="58" rx="4"/><rect x="190" y="86" width="8" height="42" rx="4"/></g>
    <rect x="128" y="250" width="234" height="68" rx="8" fill="#3A3029"/>
    <rect x="128" y="250" width="234" height="10" rx="4" fill="#4A3F35"/>
    <g fill="#8A7F70"><rect x="128" y="250" width="16" height="16" rx="3"/><rect x="346" y="250" width="16" height="16" rx="3"/><rect x="128" y="302" width="16" height="16" rx="3"/><rect x="346" y="302" width="16" height="16" rx="3"/></g>
    ${platter(245, 248, 112, 16)}
    ${img(u, "slider", 156, 158, 96)}
    ${img(u, "cone", 232, 166, 88)}
    ${img(u, "lemonade", 300, 160, 78)}
    <g><path d="M418 318V168" stroke="#8A7F70" stroke-width="5" stroke-linecap="round"/><path d="M418 172l-30-26" stroke="#8A7F70" stroke-width="5" stroke-linecap="round"/><rect x="368" y="124" width="26" height="40" rx="13" fill="#B5A994" transform="rotate(-40 381 144)"/><ellipse cx="418" cy="320" rx="26" ry="5" fill="#8A7F70"/></g>
    <g class="sway" style="transform-origin:438px 0">
      <path d="M424 0l12 100M452 0l-12 100" stroke="${ACCENT}" stroke-width="5"/>
      <rect x="404" y="96" width="70" height="92" rx="9" fill="${CREAM}"/>
      <rect x="404" y="96" width="70" height="26" rx="9" fill="${ACCENT}"/>
      <rect x="404" y="112" width="70" height="10" fill="${ACCENT}"/>
      <text x="439" y="155" text-anchor="middle" font-family="Estedad,sans-serif" font-weight="900" font-size="22" fill="${INK}">AAA</text>
      <rect x="418" y="166" width="42" height="5" rx="2.5" fill="#D8CDBA"/>
      <rect x="426" y="176" width="26" height="4" rx="2" fill="#D8CDBA"/>
    </g>
    <circle class="twinkle" cx="250" cy="40" r="3" fill="#FFF4DE"/>
    <circle class="twinkle" cx="90" cy="120" r="2.5" fill="#FFF4DE" style="animation-delay:-1s"/>
    <circle class="twinkle" cx="300" cy="96" r="2" fill="#FFF4DE" style="animation-delay:-1.8s"/>`, "پذیرایی پشت صحنه‌ی کنسرت: سینی مینی‌برگر و سوخاری روی فلایت‌کیس، زیر نور صحنه"),

  party: (u) => svg("0 0 480 380", `
    <g class="sway" style="transform-origin:240px 0">
      <path d="M8 26Q240 110 472 26" stroke="#8A5530" stroke-width="2.5" fill="none"/>
      ${[[40, 36, ACCENT], [86, 50, "#EDB440"], [132, 62, "#93AA62"], [178, 70, "#E9A6A0"], [224, 74, ACCENT], [270, 73, "#EDB440"], [316, 68, "#93AA62"], [362, 59, "#E9A6A0"], [408, 46, ACCENT], [446, 34, "#EDB440"]]
        .map(([x, y, c]) => `<path d="M${x - 16} ${y - 4}h32l-16 34z" fill="${c}"/>`).join("")}
    </g>
    <g class="bob"><path d="M58 222c-2 20 8 40-2 66" stroke="#8A7F70" stroke-width="1.6" fill="none"/><ellipse cx="58" cy="182" rx="30" ry="38" fill="${ACCENT}"/><path d="M54 220l4 6 4-6z" fill="${ACCENT}"/><path d="M44 164c4-10 12-14 18-14" stroke="#EC6E4E" stroke-width="6" stroke-linecap="round" fill="none"/></g>
    <g class="bob bob--b"><path d="M418 212c-4 24 6 44-2 74" stroke="#8A7F70" stroke-width="1.6" fill="none"/><ellipse cx="420" cy="170" rx="28" ry="36" fill="#EDB440"/><path d="M416 206l4 6 4-6z" fill="#EDB440"/><path d="M406 152c4-10 12-12 16-12" stroke="#F8DD82" stroke-width="6" stroke-linecap="round" fill="none"/></g>
    <g class="bob" style="animation-delay:-2s"><path d="M98 236c-2 20 6 30 0 50" stroke="#8A7F70" stroke-width="1.6" fill="none"/><ellipse cx="96" cy="208" rx="20" ry="26" fill="#93AA62"/></g>
    <rect x="70" y="296" width="340" height="84" fill="#E7BFA3"/>
    <path d="M70 296h340v16q-14 14-28 0t-28 0-28 0-28 0-28 0-28 0-28 0-28 0-28 0-28 0-28 0-28 0z" fill="#DDAB8B"/>
    <rect x="232" y="190" width="16" height="104" rx="5" fill="${INK}"/>
    <path d="M198 298c0-10 18-14 42-14s42 4 42 14z" fill="${INK}"/>
    ${platter(240, 190, 96, 14)}
    ${img(u, "cupcake", 158, 100, 86)}
    ${img(u, "cupcake", 236, 100, 86)}
    ${platter(160, 290, 78, 12)}
    ${img(u, "macaron", 96, 206, 90)}
    ${img(u, "cakepop", 166, 200, 86)}
    ${platter(330, 290, 74, 12)}
    ${img(u, "skewerFruit", 286, 196, 86)}
    ${img(u, "sharbat", 338, 216, 70)}
    ${[[150, 110, ACCENT, 0], [330, 120, "#93AA62", -1.4], [280, 90, "#EDB440", -2.6], [120, 150, "#E9A6A0", -3.4], [370, 160, ACCENT, -4.2], [210, 70, "#93AA62", -0.7]]
      .map(([x, y, c, d]) => `<rect class="confetti" x="${x}" y="${y}" width="9" height="5" rx="1.5" fill="${c}" style="animation-delay:${d}s"/>`).join("")}`, "میز جشن با کاپ‌کیک، ماکارون و ریسه‌ی پرچم"),

  corporate: (u) => svg("0 0 480 380", `
    <rect x="270" y="88" width="170" height="108" rx="10" fill="#2E2A26"/>
    <rect x="280" y="98" width="150" height="88" rx="4" fill="#F1F3EA"/>
    <path d="M292 170l26-22 22 12 28-30 26 16 24-22" stroke="#6F8A3E" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="418" cy="124" r="5" fill="${ACCENT}"/>
    <path d="M250 196h210l-14 14H264z" fill="#3B3632"/>
    <g class="sway" style="transform-origin:96px 0">
      <path d="M78 0l14 120M118 0l-14 120" stroke="#5F7C35" stroke-width="6"/>
      <rect x="56" y="114" width="84" height="108" rx="10" fill="${CREAM}"/>
      <rect x="86" y="108" width="24" height="12" rx="4" fill="#8A7F70"/>
      <circle cx="98" cy="150" r="16" fill="#DCE2CF"/>
      <circle cx="98" cy="146" r="6" fill="#93AA62"/><path d="M88 162c2-7 18-7 20 0" fill="#93AA62"/>
      <rect x="72" y="176" width="52" height="7" rx="3.5" fill="${INK}"/>
      <rect x="80" y="190" width="36" height="5" rx="2.5" fill="#B5A994"/>
      <path d="M56 206h84v6a10 10 0 0 1-10 10H66a10 10 0 0 1-10-10z" fill="${ACCENT}"/>
    </g>
    <rect x="0" y="312" width="480" height="68" fill="#C9D2B8"/>
    <rect x="96" y="276" width="300" height="34" rx="8" fill="#2E2A26"/>
    <rect x="96" y="300" width="300" height="10" rx="5" fill="#24201D"/>
    ${img(u, "canapeSalmon", 106, 196, 96)}
    ${img(u, "canapeCucumber", 196, 196, 96)}
    ${img(u, "skewerCaprese", 290, 186, 100)}
    <g>${img(u, "coffee", 378, 214, 90)}</g>
    <rect x="148" y="320" width="56" height="18" rx="4" fill="${CREAM}"/><rect x="156" y="327" width="40" height="4" rx="2" fill="#B5A994"/>
    <rect x="252" y="320" width="56" height="18" rx="4" fill="${CREAM}"/><rect x="260" y="327" width="40" height="4" rx="2" fill="#B5A994"/>`, "پذیرایی رویداد سازمانی: کاناپه روی تخته‌ی اسلیت، کارت شناسایی و قهوه"),

  seminar: (u) => svg("0 0 480 380", `
    <rect x="200" y="22" width="250" height="160" rx="8" fill="${CREAM}"/>
    <rect x="200" y="22" width="250" height="14" rx="6" fill="#B5A994"/>
    <g class="eq" style="--d:1" fill="#C8401F"><rect x="236" y="96" width="24" height="66" rx="5"/><rect x="276" y="76" width="24" height="86" rx="5" fill="#E6A532"/><rect x="316" y="110" width="24" height="52" rx="5" fill="#93AA62"/><rect x="356" y="64" width="24" height="98" rx="5"/><rect x="396" y="88" width="24" height="74" rx="5" fill="#E6A532"/></g>
    <path d="M232 168h196" stroke="#D8CDBA" stroke-width="2"/>
    <path d="M325 182v40M290 230l35-8 35 8" stroke="#8A7F70" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M40 140h110l-14 178H54z" fill="#3B322A"/>
    <rect x="30" y="128" width="130" height="18" rx="5" fill="${INK}"/>
    <circle cx="95" cy="196" r="20" fill="#C8401F" opacity=".9"/>
    <path d="M86 196l7 7 12-14" stroke="#FFF8F0" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M124 128c0-24 10-36 26-40" stroke="#8A7F70" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="144" y="76" width="14" height="22" rx="7" fill="#B5A994" transform="rotate(20 151 87)"/>
    <rect x="0" y="318" width="480" height="62" fill="#DCCDAA"/>
    <rect x="186" y="262" width="276" height="56" rx="6" fill="#E3D6C0"/>
    <rect x="186" y="262" width="276" height="10" rx="4" fill="#CDBE9F"/>
    <rect x="216" y="232" width="128" height="62" rx="6" fill="#D9BC8F"/>
    <g class="lid"><path d="M216 232h128l-10-34H226z" fill="#C7A672"/></g>
    ${img(u, "croissant", 214, 186, 72)}
    ${img(u, "roll", 268, 186, 72)}
    <rect x="216" y="252" width="128" height="8" fill="#BF9F70"/>
    ${img(u, "coffee", 360, 202, 84)}`, "پذیرایی همایش: تریبون، پرده‌ی نمایش و باکس کافی‌بریک"),
};

/* ---------- Compositions for gallery and blog covers ---------- */
const COMPOSE = {
  tray: ["slider", "skewerChicken", "cupOlivieh", "kuku", "tart"],
  dessert: ["cupcake", "macaron", "cakepop", "tart", "cheesecake"],
  canapes: ["canapeSalmon", "canapeCucumber", "bruschetta", "skewerCaprese", "sharbat"],
  boxes: ["croissant", "roll", "cinnamon", "coffee", "fruit"],
  skewers: ["skewerCaprese", "skewerFruit", "skewerChicken", "falafel", "lemonade"],
};

export const compose = (u, key, { w = 480, h = 360, tint = "" } = {}) => {
  if (SCENES[key]) return SCENES[key](u);
  const items = (COMPOSE[key] || COMPOSE.tray).map((k) => (k === "fruit" ? "skewerFruit" : k));
  const cx = w / 2, cy = h * 0.72;
  const size = w * 0.24;
  const xs = [-0.34, -0.17, 0, 0.17, 0.34].map((f) => cx + f * w - size / 2);
  const ys = [0, -0.06, -0.1, -0.06, 0].map((f) => cy + f * h - size * 0.92);
  return svg(`0 0 ${w} ${h}`, `
    ${tint ? `<rect width="${w}" height="${h}" fill="${tint}"/>` : ""}
    <circle cx="${cx}" cy="${h * 0.46}" r="${h * 0.38}" fill="#FFFCF6" opacity=".35"/>
    ${platter(cx, cy, w * 0.44, h * 0.07)}
    ${items.map((k, i) => img(u, k, xs[i], ys[i], size)).join("")}`);
};

/* ---------- Spot illustrations ---------- */
export const emptyPlate = () => svg("0 0 160 120", `
  <ellipse cx="80" cy="96" rx="70" ry="14" fill="#4A2E14" opacity=".1"/>
  <ellipse cx="80" cy="84" rx="70" ry="22" fill="${RIM}"/>
  <ellipse cx="80" cy="80" rx="70" ry="22" fill="${CREAM}"/>
  <ellipse cx="80" cy="80" rx="48" ry="14" fill="none" stroke="#EFE5D4" stroke-width="2"/>
  <g fill="#C79250"><circle cx="66" cy="80" r="2.4"/><circle cx="74" cy="84" r="1.6"/><circle cx="92" cy="78" r="2"/><circle cx="98" cy="84" r="1.4"/></g>
  <path d="M120 30l8-14M132 40l14-6M112 22l-2-14" stroke="${ACCENT}" stroke-width="3" stroke-linecap="round"/>`);

export const cookie = () => svg("0 0 240 240", `
  <defs><mask id="ck"><rect width="240" height="240" fill="#fff"/><circle cx="196" cy="50" r="34" fill="#000"/><circle cx="222" cy="92" r="24" fill="#000"/><circle cx="150" cy="22" r="22" fill="#000"/></mask></defs>
  <ellipse cx="120" cy="220" rx="86" ry="10" fill="#4A2E14" opacity=".12"/>
  <g mask="url(#ck)">
    <circle cx="120" cy="116" r="96" fill="#D8914A"/>
    <circle cx="120" cy="116" r="84" fill="#E3A35C"/>
    <g fill="#5A3424"><circle cx="86" cy="80" r="9"/><circle cx="140" cy="100" r="8"/><circle cx="96" cy="140" r="10"/><circle cx="150" cy="156" r="8"/><circle cx="66" cy="120" r="6"/><circle cx="120" cy="60" r="6"/><circle cx="176" cy="124" r="7"/></g>
  </g>
  <g fill="#D8914A"><circle cx="210" cy="150" r="5"/><circle cx="222" cy="168" r="3.5"/><circle cx="200" cy="176" r="2.5"/></g>`, "کلوچه‌ای که یک گاز از آن خورده شده");

export const mapArt = () => svg("0 0 480 360", `
  <rect width="480" height="360" fill="#DCE2CF"/>
  <g fill="#E8ECDD"><rect x="20" y="20" width="130" height="90" rx="8"/><rect x="170" y="20" width="110" height="90" rx="8"/><rect x="300" y="20" width="160" height="90" rx="8"/><rect x="20" y="130" width="90" height="110" rx="8"/><rect x="130" y="130" width="150" height="110" rx="8"/><rect x="300" y="130" width="70" height="110" rx="8"/><rect x="390" y="130" width="70" height="110" rx="8"/><rect x="20" y="260" width="200" height="80" rx="8"/><rect x="240" y="260" width="220" height="80" rx="8"/></g>
  <path d="M0 120h480M0 250h480M160 0v360M290 0v360M380 120v130" stroke="#FFFCF6" stroke-width="10"/>
  <path d="M-10 330C90 280 170 300 250 220S410 90 500 70" stroke="#F3E2B8" stroke-width="16" fill="none"/>
  <circle cx="80" cy="180" r="22" fill="#B9C79B"/><circle cx="420" cy="300" r="26" fill="#B9C79B"/>`);

export const stamp = (text) => `
<span class="stamp" aria-hidden="true">
  <svg viewBox="0 0 100 100"><defs><path id="stamp-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"/></defs><text><textPath href="#stamp-circle">${text}</textPath></text></svg>
  STAMP_ICON
</span>`;
