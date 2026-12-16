/* ==========================================================================
   FOOD ILLUSTRATIONS
   One technique: flat shapes, two tones, no outlines, a soft warm shadow.
   Every piece is drawn on a 200×200 board standing on the line y≈176.
   The build writes each one to assets/img/food/<key>.svg.
   ========================================================================== */

const C = {
  bun: "#D8914A", bunHi: "#E9AC66", bunDark: "#B8733A",
  seed: "#F7EBD0",
  leaf: "#7E9A47", leafDark: "#5F7C35", leafHi: "#9DB866",
  cheese: "#EDB440", cheeseDark: "#D89A26",
  patty: "#6B3A22", pattyDark: "#4F2915",
  tomato: "#D9482B", tomatoHi: "#EC6E4E", tomatoDark: "#B5361D",
  cream: "#F7EEDC", creamShade: "#E6D8BE",
  stick: "#DCBB8B", stickDark: "#C29F6C",
  crust: "#E3B46E", crustDark: "#C79250", crustHi: "#F0CB8D",
  saffron: "#E6A532", char: "#A8661F",
  salmon: "#F08A6A", salmonHi: "#F8AC90", salmonDark: "#DB6E4F",
  cuc: "#9DBA6A", cucDark: "#5F7C35", cucLight: "#D4E3AE",
  choco: "#5A3424", chocoHi: "#7C4D36", chocoDark: "#40231A",
  pink: "#E9A6A0", pinkDark: "#D4847E", pinkHi: "#F3C1BB",
  pista: "#B7C98A", pistaDark: "#93AA62",
  lemon: "#F2C94C", lemonHi: "#F8DD82",
  berry: "#B4283B", berryHi: "#D1495A",
  ink: "#1E1A15",
  paper: "#D9BC8F", paperDark: "#BF9F70",
  glass: "#FFFFFF",
  rye: "#8A6444", ryeDark: "#6E4D32",
  grape: "#7D4B7E", grapeHi: "#9C6A9D",
  melon: "#F2A05A",
  kiwi: "#8DB24C", kiwiLight: "#C9DD8F",
  olive: "#3B3430",
  saff: "#F0A92E", saffLight: "#F7C866",
};

const shadow = (rx = 62, cx = 100) =>
  `<ellipse cx="${cx}" cy="178" rx="${rx}" ry="9" fill="#4A2E14" opacity=".13"/>`;

const pick = (x, y, h = 40, flag = C.tomato) =>
  `<rect x="${x - 2}" y="${y}" width="4" height="${h}" rx="2" fill="${C.stick}"/>` +
  `<path d="M${x + 2} ${y + 2}h20l-6 7 6 7h-20z" fill="${flag}"/>`;

const glassCup = (inner, { x = 58, w = 84, top = 70, bottom = 172, taper = 8 } = {}) => {
  const l1 = x, r1 = x + w, l2 = x + taper, r2 = x + w - taper;
  return `
  <clipPath id="cupclip-${top}"><path d="M${l1} ${top}H${r1}L${r2} ${bottom - 6}a6 6 0 0 1-6 6H${l2 + 6}a6 6 0 0 1-6-6z"/></clipPath>
  <g clip-path="url(#cupclip-${top})">${inner}</g>
  <path d="M${l1} ${top}H${r1}L${r2} ${bottom - 6}a6 6 0 0 1-6 6H${l2 + 6}a6 6 0 0 1-6-6z" fill="${C.glass}" opacity=".22"/>
  <path d="M${l1 + 6} ${top + 8}L${l2 + 8} ${bottom - 12}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  <ellipse cx="${x + w / 2}" cy="${top}" rx="${w / 2}" ry="5" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>`;
};

export const FOOD = {
  slider: () => `
    ${shadow(60)}
    ${pick(100, 26, 46)}
    <path d="M50 150h100a8 8 0 0 1 8 8v1a15 15 0 0 1-15 15H57a15 15 0 0 1-15-15v-1a8 8 0 0 1 8-8z" fill="${C.bunDark}"/>
    <rect x="44" y="131" width="112" height="24" rx="12" fill="${C.patty}"/>
    <path d="M60 140h16M86 143h18M114 140h16M138 144h8" stroke="${C.pattyDark}" stroke-width="3" stroke-linecap="round"/>
    <path d="M46 127h108l-5 11-9-5-9 13-9-11-12 15-10-13-12 11-10-11-12 9-9-9z" fill="${C.cheese}"/>
    <rect x="50" y="119" width="100" height="11" rx="5.5" fill="${C.tomato}"/>
    <path d="M42 122q8-11 16 0t16 0 16 0 16 0 16 0 16 0 16 0v7H42z" fill="${C.leaf}"/>
    <path d="M44 116c0-38 25-58 56-58s56 20 56 58a4 4 0 0 1-4 4H48a4 4 0 0 1-4-4z" fill="${C.bun}"/>
    <path d="M63 94c5-15 18-24 33-26" stroke="${C.bunHi}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <g fill="${C.seed}"><ellipse cx="82" cy="80" rx="3.4" ry="1.8" transform="rotate(-30 82 80)"/><ellipse cx="104" cy="74" rx="3.4" ry="1.8" transform="rotate(10 104 74)"/><ellipse cx="124" cy="84" rx="3.4" ry="1.8" transform="rotate(35 124 84)"/><ellipse cx="96" cy="94" rx="3.4" ry="1.8" transform="rotate(-10 96 94)"/><ellipse cx="136" cy="100" rx="3.4" ry="1.8" transform="rotate(50 136 100)"/><ellipse cx="70" cy="102" rx="3.4" ry="1.8" transform="rotate(-50 70 102)"/><ellipse cx="114" cy="102" rx="3.4" ry="1.8" transform="rotate(20 114 102)"/></g>`,

  kotlet: () => `
    ${shadow(58)}
    ${pick(108, 34, 40, C.leaf)}
    <path d="M46 150h108v8a16 16 0 0 1-16 16H62a16 16 0 0 1-16-16z" fill="${C.crustDark}"/>
    <ellipse cx="100" cy="150" rx="54" ry="11" fill="${C.crust}"/>
    <path d="M50 138c0-17 22-27 50-27s50 10 50 27c0 7-12 11-50 11s-50-4-50-11z" fill="#8A5530"/>
    <path d="M56 140c4 4 20 6 44 6s40-2 44-6" stroke="#6E3F22" stroke-width="4" stroke-linecap="round" fill="none"/>
    <g fill="#A86C3F"><circle cx="72" cy="126" r="2.6"/><circle cx="92" cy="120" r="2.2"/><circle cx="118" cy="124" r="2.6"/><circle cx="134" cy="132" r="2"/><circle cx="82" cy="134" r="1.8"/><circle cx="106" cy="132" r="2"/></g>
    <ellipse cx="100" cy="108" rx="32" ry="9.5" fill="${C.cucDark}"/>
    <ellipse cx="100" cy="106" rx="29" ry="8" fill="${C.cuc}"/>
    <ellipse cx="100" cy="106" rx="20" ry="5" fill="${C.cucLight}"/>
    <g fill="${C.cucDark}" opacity=".6"><circle cx="90" cy="106" r="1.4"/><circle cx="100" cy="104" r="1.4"/><circle cx="110" cy="106" r="1.4"/></g>
    <path d="M80 98c6-8 14-10 22-6 6-6 16-4 18 4" fill="${C.tomato}"/>`,

  skewerChicken: () => `
    ${shadow(66)}
    <g transform="rotate(-32 100 110)">
      <rect x="96" y="12" width="7" height="180" rx="3.5" fill="${C.stick}"/>
      <path d="M99.5 12l-4 10h8z" fill="${C.stickDark}"/>
      ${[
        [34, C.saffron, "chunk"], [70, C.leaf, "pep"], [86, C.saffron, "chunk"], [122, "#E9D5DE", "onion"], [138, C.saffron, "chunk"],
      ].map(([y, c, k]) => k === "chunk"
        ? `<rect x="78" y="${y}" width="44" height="34" rx="11" fill="${c}"/><rect x="78" y="${y + 22}" width="44" height="12" rx="6" fill="${C.char}" opacity=".35"/><path d="M86 ${y + 9}l10 10M102 ${y + 7}l12 12" stroke="${C.char}" stroke-width="3.5" stroke-linecap="round"/>`
        : k === "pep"
        ? `<rect x="80" y="${y}" width="40" height="16" rx="6" fill="${c}"/><rect x="80" y="${y + 10}" width="40" height="6" rx="3" fill="${C.leafDark}"/>`
        : `<rect x="82" y="${y}" width="36" height="16" rx="7" fill="${c}"/><path d="M84 ${y + 5}h32" stroke="#C49AB4" stroke-width="3" stroke-linecap="round"/>`).join("")}
    </g>`,

  samosa: () => `
    ${shadow(66)}
    <path d="M38 166c-4 0-6-4-4-7L92 60c3-5 10-5 13 0l58 99c2 3 0 7-4 7z" fill="${C.crust}"/>
    <path d="M100 66L66 160h68z" fill="${C.crustHi}" opacity=".55"/>
    <path d="M46 160h108" stroke="${C.crustDark}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/>
    <g fill="${C.crustDark}" opacity=".7"><circle cx="86" cy="120" r="3"/><circle cx="114" cy="132" r="2.4"/><circle cx="100" cy="100" r="2"/><circle cx="72" cy="146" r="2.2"/><circle cx="128" cy="150" r="2.6"/></g>
    <path d="M150 166c0-12 8-18 20-18s20 6 20 18z" fill="${C.cream}"/>
    <ellipse cx="170" cy="150" rx="18" ry="5" fill="#7A3B1E"/>`,

  roll: () => `
    ${shadow(64)}
    ${pick(118, 22, 44, C.cheese)}
    <circle cx="80" cy="122" r="40" fill="#D2A764"/>
    <circle cx="80" cy="122" r="36" fill="#E9CB93"/>
    <circle cx="80" cy="122" r="28" fill="${C.leaf}"/>
    <circle cx="80" cy="122" r="24" fill="#F1D6B8"/>
    <circle cx="80" cy="122" r="17" fill="#E9CB93"/>
    <circle cx="80" cy="122" r="13" fill="${C.cream}"/>
    <circle cx="80" cy="122" r="8" fill="${C.leaf}"/>
    <circle cx="80" cy="122" r="4" fill="#E9CB93"/>
    <circle cx="124" cy="126" r="46" fill="#D2A764"/>
    <circle cx="124" cy="126" r="42" fill="#E9CB93"/>
    <circle cx="124" cy="126" r="33" fill="${C.leaf}"/>
    <circle cx="124" cy="126" r="28" fill="#F1D6B8"/>
    <circle cx="124" cy="126" r="20" fill="#E9CB93"/>
    <circle cx="124" cy="126" r="15" fill="${C.cream}"/>
    <circle cx="124" cy="126" r="9" fill="${C.leaf}"/>
    <circle cx="124" cy="126" r="4.5" fill="#E9CB93"/>
    <g fill="#C89A7A" opacity=".55"><circle cx="110" cy="112" r="2.4"/><circle cx="140" cy="118" r="2"/><circle cx="132" cy="146" r="2.4"/></g>`,

  canapeSalmon: () => `
    ${shadow(64)}
    <path d="M36 142l64-20 64 20-64 22z" fill="${C.rye}"/>
    <path d="M36 142v14l64 22v-14z" fill="${C.ryeDark}"/>
    <path d="M164 142v14l-64 22v-14z" fill="#5E412A"/>
    <g fill="#A47D58" opacity=".7"><circle cx="70" cy="140" r="1.8"/><circle cx="130" cy="138" r="1.8"/><circle cx="100" cy="152" r="1.6"/></g>
    <path d="M58 138c0-14 18-24 42-24s42 10 42 24c0 6-18 10-42 10s-42-4-42-10z" fill="${C.cream}"/>
    <path d="M70 128c2-20 14-34 30-34s28 14 30 34c-8 6-52 6-60 0z" fill="${C.salmonDark}"/>
    <path d="M76 124c2-14 12-24 24-24s22 10 24 24c-8 4-40 4-48 0z" fill="${C.salmon}"/>
    <path d="M88 116c2-8 6-12 12-12s10 4 12 12c-6 2-18 2-24 0z" fill="${C.salmonHi}"/>
    <path d="M84 110c6-4 10 0 16-3M100 102c6 2 10 6 14 4" stroke="${C.salmonHi}" stroke-width="2" stroke-linecap="round" fill="none"/>
    <g stroke="${C.leafDark}" stroke-width="2" stroke-linecap="round" fill="none"><path d="M100 96v-14M100 86l-6-5M100 90l7-6M100 84l-4-7M100 88l5-8"/></g>
    <g fill="${C.lemon}"><circle cx="72" cy="138" r="2"/><circle cx="128" cy="140" r="2"/><circle cx="116" cy="146" r="1.6"/></g>`,

  canapeCucumber: () => `
    ${shadow(62)}
    <rect x="40" y="138" width="120" height="28" rx="10" fill="${C.crustDark}"/>
    <rect x="40" y="132" width="120" height="24" rx="10" fill="${C.crust}"/>
    <g fill="${C.crustDark}"><circle cx="62" cy="144" r="2"/><circle cx="84" cy="144" r="2"/><circle cx="106" cy="144" r="2"/><circle cx="128" cy="144" r="2"/><circle cx="148" cy="144" r="2"/></g>
    <path d="M48 132c0-10 22-16 52-16s52 6 52 16z" fill="${C.cream}"/>
    <ellipse cx="86" cy="114" rx="26" ry="10" fill="${C.cucDark}" transform="rotate(-12 86 114)"/>
    <ellipse cx="86" cy="112" rx="23" ry="8" fill="${C.cucLight}" transform="rotate(-12 86 112)"/>
    <g fill="${C.cuc}"><circle cx="78" cy="113" r="1.6"/><circle cx="86" cy="111" r="1.6"/><circle cx="94" cy="110" r="1.6"/></g>
    <ellipse cx="120" cy="110" rx="26" ry="10" fill="${C.cucDark}" transform="rotate(10 120 110)"/>
    <ellipse cx="120" cy="108" rx="23" ry="8" fill="${C.cucLight}" transform="rotate(10 120 108)"/>
    <g fill="${C.cuc}"><circle cx="112" cy="107" r="1.6"/><circle cx="120" cy="108" r="1.6"/><circle cx="128" cy="110" r="1.6"/></g>
    <circle cx="104" cy="92" r="12" fill="${C.olive}"/>
    <circle cx="104" cy="92" r="4" fill="${C.tomato}"/>
    <path d="M98 86a8 8 0 0 1 6-3" stroke="#6B625C" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,

  bruschetta: () => `
    ${shadow(66)}
    <path d="M34 150c-2-14 30-30 70-34s66 6 64 22-36 30-72 32-60-6-62-20z" fill="${C.crustDark}"/>
    <path d="M40 146c-1-10 28-24 64-27s58 4 57 16-32 24-64 26-56-5-57-15z" fill="${C.crustHi}"/>
    <g fill="${C.tomato}"><rect x="60" y="120" width="16" height="14" rx="4" transform="rotate(-12 68 127)"/><rect x="82" y="112" width="16" height="14" rx="4" transform="rotate(8 90 119)"/><rect x="104" y="116" width="16" height="14" rx="4" transform="rotate(-6 112 123)"/><rect x="126" y="122" width="16" height="14" rx="4" transform="rotate(14 134 129)"/><rect x="92" y="130" width="16" height="14" rx="4" transform="rotate(-18 100 137)"/><rect x="70" y="134" width="14" height="12" rx="4"/></g>
    <g fill="${C.tomatoHi}"><rect x="86" y="114" width="6" height="4" rx="2"/><rect x="108" y="118" width="6" height="4" rx="2"/><rect x="64" y="122" width="6" height="4" rx="2"/></g>
    <g stroke="${C.leafDark}" stroke-width="4" stroke-linecap="round"><path d="M78 118l8-6M116 128l10-4M98 142l8 2"/></g>`,

  kuku: () => `
    ${shadow(62)}
    <path d="M38 150h124l-4 18a8 8 0 0 1-8 6H50a8 8 0 0 1-8-6z" fill="${C.crustDark}"/>
    <rect x="36" y="138" width="128" height="18" rx="7" fill="#E5C08A"/>
    <g fill="#9C6B3A" opacity=".7"><circle cx="54" cy="146" r="2.4"/><circle cx="80" cy="149" r="2"/><circle cx="118" cy="146" r="2.4"/><circle cx="146" cy="149" r="2"/></g>
    <rect x="52" y="88" width="96" height="52" rx="10" fill="${C.leafDark}"/>
    <rect x="52" y="88" width="96" height="40" rx="10" fill="${C.leaf}"/>
    <g fill="#4C6629"><circle cx="66" cy="104" r="3"/><circle cx="84" cy="98" r="2.4"/><circle cx="102" cy="108" r="3"/><circle cx="124" cy="100" r="2.6"/><circle cx="136" cy="114" r="2.4"/><circle cx="76" cy="118" r="2.4"/><circle cx="112" cy="122" r="2"/></g>
    <g fill="#B58A5A"><ellipse cx="94" cy="116" rx="4" ry="3"/><ellipse cx="128" cy="124" rx="4" ry="3"/></g>
    <path d="M78 88c0-12 10-18 22-18s22 6 22 18z" fill="${C.cream}"/>
    <path d="M86 80c4-4 10-5 16-3" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>
    <g fill="${C.berry}"><circle cx="94" cy="72" r="3.2"/><circle cx="104" cy="70" r="3.2"/><circle cx="110" cy="76" r="3"/><circle cx="99" cy="78" r="2.8"/></g>`,

  falafel: () => `
    ${shadow(54)}
    <rect x="98" y="24" width="5" height="70" rx="2.5" fill="${C.stick}"/>
    <circle cx="100" cy="128" r="46" fill="#7A5530"/>
    <circle cx="100" cy="124" r="44" fill="#96693C"/>
    <g fill="#5E7C35"><circle cx="80" cy="112" r="3"/><circle cx="96" cy="140" r="3.4"/><circle cx="118" cy="116" r="2.6"/><circle cx="126" cy="142" r="3"/><circle cx="76" cy="140" r="2.4"/><circle cx="108" cy="100" r="2.4"/></g>
    <g fill="#B88A55"><circle cx="90" cy="124" r="2.4"/><circle cx="112" cy="132" r="2"/><circle cx="72" cy="126" r="2"/><circle cx="130" cy="124" r="2.2"/></g>
    <path d="M64 98c10-14 24-18 36-14 12-4 28 0 36 14-6 10-12 4-18 12-6-6-12 2-18-6-6 8-12 2-18 6-6-8-12-4-18-12z" fill="${C.cream}"/>
    <path d="M78 96c6-6 14-8 22-6" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>
    <g fill="${C.leafDark}"><circle cx="92" cy="92" r="1.8"/><circle cx="110" cy="96" r="1.8"/></g>`,

  croissant: () => `
    ${shadow(68)}
    <path d="M28 150c-6-10 6-26 22-30l10 34c-14 6-26 6-32-4z" fill="${C.bunDark}"/>
    <path d="M172 150c6-10-6-26-22-30l-10 34c14 6 26 6 32-4z" fill="${C.bunDark}"/>
    <path d="M44 154c-6-20 6-40 26-46l14 50c-18 6-34 8-40-4z" fill="${C.bun}"/>
    <path d="M156 154c6-20-6-40-26-46l-14 50c18 6 34 8 40-4z" fill="${C.bun}"/>
    <path d="M66 160c-8-34 8-66 34-66s42 32 34 66c-10 6-58 6-68 0z" fill="${C.bun}"/>
    <path d="M72 128c8-6 48-6 56 0" stroke="${C.cream}" stroke-width="9" stroke-linecap="round"/>
    <g fill="${C.leaf}"><circle cx="86" cy="127" r="2.6"/><circle cx="104" cy="126" r="2.6"/><circle cx="118" cy="128" r="2.2"/></g>
    <path d="M84 104c8-6 24-6 32 0" stroke="${C.bunHi}" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M74 150c10 4 42 4 52 0" stroke="${C.bunDark}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M54 130c4 6 8 14 10 22M146 130c-4 6-8 14-10 22" stroke="${C.bunDark}" stroke-width="3.5" stroke-linecap="round" fill="none"/>`,

  cupOlivieh: () => `
    ${shadow(50)}
    <rect x="118" y="36" width="5" height="62" rx="2.5" fill="${C.stick}" transform="rotate(14 120 66)"/>
    ${glassCup(`
      <rect x="40" y="86" width="120" height="100" fill="#F1E2B0"/>
      <rect x="40" y="86" width="120" height="10" fill="#E8D398"/>
      <g fill="${C.leaf}"><circle cx="76" cy="112" r="4"/><circle cx="104" cy="126" r="4"/><circle cx="122" cy="108" r="4"/><circle cx="88" cy="146" r="4"/><circle cx="118" cy="152" r="4"/><circle cx="70" cy="136" r="3.4"/></g>
      <g fill="#E8B48A"><rect x="94" y="104" width="7" height="7" rx="2"/><rect x="80" y="126" width="7" height="7" rx="2"/><rect x="128" y="132" width="7" height="7" rx="2"/></g>
      <g fill="#fff" opacity=".7"><rect x="108" y="138" width="9" height="7" rx="2"/><rect x="66" y="152" width="9" height="7" rx="2"/></g>`, { top: 80 })}
    <path d="M70 80c6-16 22-22 34-18 10-6 26 0 28 14-8 6-54 10-62 4z" fill="${C.cheese}"/>
    <path d="M80 72c8-6 20-8 30-4" stroke="${C.lemonHi}" stroke-width="3" stroke-linecap="round" fill="none"/>`,

  cupCaesar: () => `
    ${shadow(50)}
    <path d="M62 84c-8-22 0-44 14-52 4 18 8 34 4 52z" fill="${C.leafDark}"/>
    <path d="M136 84c8-22 0-44-14-52-4 18-8 34-4 52z" fill="${C.leaf}"/>
    <path d="M86 84c-4-26 4-50 16-60 10 16 12 40 6 60z" fill="${C.leafHi}"/>
    <path d="M100 30v52" stroke="${C.cucLight}" stroke-width="2.5" stroke-linecap="round"/>
    ${glassCup(`
      <rect x="40" y="80" width="120" height="100" fill="${C.leaf}"/>
      <path d="M40 110q20-10 40 0t40 0 40 0v80H40z" fill="${C.leafDark}"/>
      <g fill="${C.crustHi}"><rect x="70" y="96" width="14" height="12" rx="3" transform="rotate(10 77 102)"/><rect x="112" y="122" width="14" height="12" rx="3" transform="rotate(-14 119 128)"/><rect x="84" y="140" width="14" height="12" rx="3"/></g>
      <g fill="#F1D6B8"><rect x="96" y="104" width="18" height="8" rx="4"/><rect x="64" y="124" width="18" height="8" rx="4"/><rect x="104" y="152" width="18" height="8" rx="4"/></g>`, { top: 80 })}
    <g fill="${C.cream}"><path d="M78 80l10-8 6 10z"/><path d="M108 82l12-6 2 10z"/></g>`,

  skewerCaprese: () => `
    ${shadow(40)}
    <rect x="97" y="18" width="6" height="160" rx="3" fill="${C.stick}"/>
    <path d="M100 30c-14-4-22-14-20-26 12 0 20 8 20 26z" fill="${C.leaf}"/>
    <path d="M100 30c10-8 22-8 30-2-8 8-18 8-30 2z" fill="${C.leafDark}"/>
    <circle cx="100" cy="60" r="24" fill="${C.tomato}"/>
    <path d="M86 50a16 16 0 0 1 12-8" stroke="${C.tomatoHi}" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M92 38l8 4 8-4-4 8 6 4h-20l6-4z" fill="${C.leafDark}"/>
    <circle cx="100" cy="106" r="24" fill="${C.creamShade}"/>
    <circle cx="98" cy="103" r="21" fill="${C.cream}"/>
    <path d="M88 96a12 12 0 0 1 10-6" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M76 132c10-6 38-6 48 0-6 10-42 10-48 0z" fill="${C.leaf}"/>
    <circle cx="100" cy="152" r="18" fill="${C.tomato}"/>
    <path d="M90 145a11 11 0 0 1 8-5" stroke="${C.tomatoHi}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <g fill="#3E1F17"><circle cx="78" cy="170" r="2.4"/><circle cx="124" cy="172" r="2"/></g>`,

  cone: () => `
    ${shadow(66)}
    <g fill="${C.saffron}">
      <path d="M50 108c0-14 10-22 22-20 4-10 18-12 24-4 8-8 22-6 26 4 12-2 22 8 20 20z"/>
    </g>
    <g fill="#D9932A"><circle cx="70" cy="100" r="3"/><circle cx="92" cy="92" r="2.6"/><circle cx="116" cy="96" r="3"/><circle cx="134" cy="104" r="2.4"/></g>
    <path d="M60 96c6-8 14-10 22-6M104 90c8-6 18-6 24 2" stroke="${C.saffLight}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M40 106h120l-14 62a8 8 0 0 1-8 6H62a8 8 0 0 1-8-6z" fill="${C.paper}"/>
    <path d="M40 106h120l-3 14H43z" fill="${C.paperDark}"/>
    <g fill="${C.tomato}"><rect x="58" y="132" width="12" height="12" rx="2"/><rect x="82" y="132" width="12" height="12" rx="2"/><rect x="106" y="132" width="12" height="12" rx="2"/><rect x="130" y="132" width="12" height="12" rx="2"/><rect x="70" y="146" width="12" height="12" rx="2"/><rect x="94" y="146" width="12" height="12" rx="2"/><rect x="118" y="146" width="12" height="12" rx="2"/></g>
    <path d="M150 166c0-10 7-16 17-16s17 6 17 16z" fill="${C.cream}"/>
    <ellipse cx="167" cy="152" rx="15" ry="4.5" fill="${C.cheese}"/>`,

  pizza: () => `
    ${shadow(70)}
    <path d="M28 132v14c0 14 32 26 72 26s72-12 72-26v-14z" fill="${C.bunDark}"/>
    <ellipse cx="100" cy="132" rx="72" ry="26" fill="${C.bun}"/>
    <ellipse cx="100" cy="131" rx="60" ry="20" fill="${C.tomato}"/>
    <g fill="${C.lemonHi}"><ellipse cx="78" cy="126" rx="14" ry="6"/><ellipse cx="112" cy="122" rx="16" ry="6"/><ellipse cx="124" cy="138" rx="13" ry="5"/><ellipse cx="88" cy="140" rx="15" ry="5.5"/><ellipse cx="62" cy="136" rx="9" ry="4"/><ellipse cx="140" cy="128" rx="9" ry="4"/></g>
    <g fill="${C.cream}"><path d="M94 124a7 7 0 0 1 14 0z"/><path d="M66 128a6 6 0 0 1 12 0z"/><path d="M128 132a6 6 0 0 1 12 0z"/></g>
    <g fill="none" stroke="${C.olive}" stroke-width="3.5"><circle cx="102" cy="138" r="4"/><circle cx="80" cy="132" r="3.5"/><circle cx="120" cy="126" r="3.5"/></g>
    <g fill="${C.leaf}"><rect x="108" y="132" width="10" height="4" rx="2" transform="rotate(20 113 134)"/><rect x="70" y="120" width="10" height="4" rx="2"/><rect x="132" y="140" width="10" height="4" rx="2" transform="rotate(-14 137 142)"/></g>
    <path d="M44 124c10-10 30-16 56-17" stroke="${C.bunHi}" stroke-width="4" stroke-linecap="round" fill="none"/>`,

  tart: () => `
    ${shadow(60)}
    <path d="M44 122h112l-10 46a8 8 0 0 1-8 6H62a8 8 0 0 1-8-6z" fill="${C.crust}"/>
    <g stroke="${C.crustDark}" stroke-width="4" stroke-linecap="round"><path d="M60 128l4 42M76 128l2 42M92 128v42M108 128v42M124 128l-2 42M140 128l-4 42"/></g>
    <ellipse cx="100" cy="122" rx="56" ry="11" fill="${C.crustDark}"/>
    <ellipse cx="100" cy="120" rx="50" ry="9" fill="${C.lemon}"/>
    <g fill="${C.cream}">
      <path d="M62 120c0-12 6-22 12-26 6 4 12 14 12 26z"/><path d="M84 118c0-16 8-30 16-34 8 4 16 18 16 34z"/><path d="M114 120c0-12 6-22 12-26 6 4 12 14 12 26z"/>
    </g>
    <g fill="#D99A55"><path d="M70 96c2-3 6-3 8 0-2 2-6 2-8 0z"/><path d="M96 86c2-4 6-4 8 0-2 2-6 2-8 0z"/><path d="M122 96c2-3 6-3 8 0-2 2-6 2-8 0z"/></g>
    <path d="M92 104c4-6 6-10 6-16" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>
    <path d="M118 78c6-8 16-10 22-6-4 8-14 10-22 6z" fill="${C.leaf}"/>`,

  macaron: () => `
    ${shadow(66)}
    <g transform="translate(26 -20)">
      <path d="M62 120c0-16 18-26 42-26s42 10 42 26z" fill="${C.pistaDark}"/>
      <path d="M62 132h84v8H62z" fill="${C.cream}"/>
      <path d="M62 120h84v14H62z" fill="${C.pista}"/>
      <path d="M62 140h84c0 14-18 22-42 22s-42-8-42-22z" fill="${C.pista}"/>
    </g>
    <path d="M38 136c0-18 20-30 48-30s48 12 48 30z" fill="${C.pink}"/>
    <path d="M38 136h96v8H38z" fill="${C.pinkDark}"/>
    <path d="M38 144h96v10H38z" fill="${C.cream}"/>
    <path d="M38 152h96v8H38z" fill="${C.pinkDark}"/>
    <path d="M38 160h96c0 10-20 16-48 16s-48-6-48-16z" fill="${C.pink}"/>
    <path d="M54 124c8-8 20-12 34-12" stroke="${C.pinkHi}" stroke-width="5" stroke-linecap="round" fill="none"/>
    <g fill="${C.pinkHi}"><circle cx="46" cy="148" r="2"/><circle cx="58" cy="149" r="2"/><circle cx="126" cy="148" r="2"/></g>`,

  cheesecake: () => `
    ${shadow(48)}
    ${glassCup(`
      <rect x="40" y="70" width="120" height="120" fill="${C.cream}"/>
      <rect x="40" y="150" width="120" height="40" fill="#C49460"/>
      <g fill="#A57A49"><circle cx="70" cy="160" r="2.4"/><circle cx="96" cy="166" r="2"/><circle cx="122" cy="158" r="2.4"/></g>
      <rect x="40" y="70" width="120" height="22" fill="${C.berry}"/>
      <path d="M40 92q12 8 24 0t24 0 24 0 24 0 24 0v6H40z" fill="${C.berry}"/>`, { top: 74, w: 84, x: 58, taper: 4 })}
    <circle cx="88" cy="70" r="11" fill="${C.berry}"/>
    <circle cx="110" cy="66" r="11" fill="${C.berryHi}"/>
    <path d="M110 55c2-10 8-16 16-18" stroke="${C.leafDark}" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M104 62a6 6 0 0 1 5-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>`,

  cupcake: () => `
    ${shadow(54)}
    <path d="M58 118h84l-10 50a8 8 0 0 1-8 6H76a8 8 0 0 1-8-6z" fill="${C.tomato}"/>
    <g stroke="${C.tomatoDark}" stroke-width="3.5" stroke-linecap="round"><path d="M70 124l6 46M86 124l2 46M100 124v46M114 124l-2 46M130 124l-6 46"/></g>
    <path d="M54 118c0-10 20-14 46-14s46 4 46 14c0 6-20 6-46 6s-46 0-46-6z" fill="${C.cream}"/>
    <path d="M62 108c0-12 16-18 38-18s38 6 38 18c0 6-16 8-38 8s-38-2-38-8z" fill="${C.cream}"/>
    <path d="M62 112c8 4 68 4 76 0" stroke="${C.creamShade}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M72 90c0-12 12-20 28-20s28 8 28 20c0 6-12 8-28 8s-28-2-28-8z" fill="${C.cream}"/>
    <path d="M86 70c0-10 6-16 14-16s14 6 14 16c-4 4-24 4-28 0z" fill="${C.cream}"/>
    <path d="M78 88c4-8 12-12 22-12" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="100" cy="50" r="11" fill="${C.berry}"/>
    <path d="M100 40c4-10 10-14 18-14" stroke="${C.leafDark}" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M94 46a6 6 0 0 1 4-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>`,

  cakepop: () => `
    ${shadow(46)}
    <rect x="122" y="88" width="5" height="88" rx="2.5" fill="${C.stick}" transform="rotate(8 124 132)"/>
    <circle cx="128" cy="78" r="22" fill="${C.pink}"/>
    <path d="M112 70a16 16 0 0 1 12-8" stroke="${C.pinkHi}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <rect x="80" y="96" width="6" height="80" rx="3" fill="${C.stick}"/>
    <circle cx="83" cy="84" r="28" fill="${C.choco}"/>
    <path d="M58 80c8 6 14-2 22 4s16-2 24 2 6 8 4 10" stroke="${C.chocoHi}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <g><rect x="70" y="66" width="7" height="3" rx="1.5" fill="${C.lemon}" transform="rotate(30 73 67)"/><rect x="88" y="62" width="7" height="3" rx="1.5" fill="${C.pistaDark}" transform="rotate(-20 91 63)"/><rect x="96" y="76" width="7" height="3" rx="1.5" fill="${C.pinkHi}" transform="rotate(60 99 77)"/><rect x="66" y="96" width="7" height="3" rx="1.5" fill="${C.cream}" transform="rotate(-40 69 97)"/><rect x="92" y="98" width="7" height="3" rx="1.5" fill="${C.lemon}" transform="rotate(10 95 99)"/></g>
    <path d="M64 74a20 20 0 0 1 12-12" stroke="${C.chocoHi}" stroke-width="4" stroke-linecap="round" fill="none"/>`,

  baklava: () => `
    ${shadow(70)}
    ${[[56, 140], [118, 140], [87, 108]].map(([x, y]) => `
      <path d="M${x - 34} ${y}l34-14 34 14v14l-34 14-34-14z" fill="${C.crustDark}"/>
      <path d="M${x - 34} ${y}l34-14 34 14-34 14z" fill="${C.crustHi}"/>
      <path d="M${x - 34} ${y + 5}l34 14 34-14M${x - 34} ${y + 10}l34 14 34-14" stroke="${C.crust}" stroke-width="2" fill="none"/>
      <path d="M${x - 16} ${y}l16-6 16 6-16 6z" fill="${C.pista}"/>
      <g fill="${C.pistaDark}"><circle cx="${x - 4}" cy="${y - 1}" r="1.6"/><circle cx="${x + 5}" cy="${y + 1}" r="1.6"/></g>`).join("")}`,

  skewerFruit: () => `
    ${shadow(40)}
    <rect x="97" y="12" width="6" height="166" rx="3" fill="${C.stick}"/>
    <path d="M100 66c-18 0-28-14-26-28 2-10 12-12 26-6 14-6 24-4 26 6 2 14-8 28-26 28z" fill="${C.berry}"/>
    <path d="M86 28c4-6 10-8 14-4 4-4 10-2 14 4-6 4-22 4-28 0z" fill="${C.leaf}"/>
    <g fill="${C.lemonHi}"><circle cx="88" cy="44" r="1.6"/><circle cx="100" cy="50" r="1.6"/><circle cx="112" cy="42" r="1.6"/><circle cx="94" cy="58" r="1.6"/><circle cx="108" cy="56" r="1.6"/></g>
    <circle cx="100" cy="90" r="20" fill="#6E9238"/>
    <circle cx="100" cy="90" r="17" fill="${C.kiwi}"/>
    <circle cx="100" cy="90" r="7" fill="${C.kiwiLight}"/>
    <g fill="${C.chocoDark}"><circle cx="100" cy="80" r="1.4"/><circle cx="109" cy="85" r="1.4"/><circle cx="109" cy="95" r="1.4"/><circle cx="100" cy="100" r="1.4"/><circle cx="91" cy="95" r="1.4"/><circle cx="91" cy="85" r="1.4"/></g>
    <rect x="80" y="112" width="40" height="32" rx="9" fill="${C.melon}"/>
    <rect x="80" y="134" width="40" height="10" rx="5" fill="#DD8740"/>
    <circle cx="100" cy="160" r="15" fill="${C.grape}"/>
    <path d="M92 154a8 8 0 0 1 6-4" stroke="${C.grapeHi}" stroke-width="3" stroke-linecap="round" fill="none"/>`,

  cinnamon: () => `
    ${shadow(64)}
    <path d="M40 140v12c0 12 26 22 60 22s60-10 60-22v-12z" fill="${C.bunDark}"/>
    <ellipse cx="100" cy="140" rx="60" ry="24" fill="${C.bun}"/>
    <path d="M104 140a4 2 0 1 0-8 0a8 4 0 1 0 16 0a14 7 0 1 0-28 0a20 10 0 1 0 40 0a28 13 0 1 0-56 0a36 16 0 1 0 72 0" stroke="${C.bunDark}" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M70 128c8-4 14 2 20-2s12 4 18 0 12 2 18-1" stroke="${C.cream}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".92"/>`,

  lemonade: () => `
    ${shadow(46)}
    <rect x="104" y="18" width="8" height="70" rx="4" fill="${C.tomato}" transform="rotate(12 108 54)"/>
    <path d="M105 22l7 2M103 34l7 2M101 46l7 2M99 58l7 2" stroke="#fff" stroke-width="3" stroke-linecap="round" transform="rotate(12 108 54)"/>
    ${glassCup(`
      <rect x="40" y="70" width="130" height="120" fill="${C.lemonHi}" opacity=".85"/>
      <rect x="68" y="92" width="22" height="22" rx="5" fill="#fff" opacity=".55" transform="rotate(14 79 103)"/>
      <rect x="98" y="110" width="22" height="22" rx="5" fill="#fff" opacity=".5" transform="rotate(-10 109 121)"/>
      <path d="M70 140c8-6 18-6 26 0M100 150c6-4 14-4 20 0" stroke="${C.leaf}" stroke-width="6" stroke-linecap="round" fill="none"/>`, { top: 70, x: 56, w: 88, taper: 6 })}
    <circle cx="140" cy="72" r="20" fill="${C.lemon}"/>
    <circle cx="140" cy="72" r="16" fill="${C.lemonHi}"/>
    <g stroke="${C.lemon}" stroke-width="2"><path d="M140 58v28M126 72h28M130 62l20 20M150 62l-20 20"/></g>
    <path d="M64 66c4-10 12-14 20-12-2 8-10 12-20 12z" fill="${C.leaf}"/>`,

  sharbat: () => `
    ${shadow(46)}
    ${glassCup(`
      <rect x="40" y="60" width="130" height="130" fill="${C.saff}"/>
      <rect x="40" y="60" width="130" height="16" fill="${C.saffLight}"/>
      <g fill="#3D2A1E"><circle cx="76" cy="100" r="2.2"/><circle cx="90" cy="118" r="2"/><circle cx="110" cy="104" r="2.2"/><circle cx="122" cy="132" r="2"/><circle cx="82" cy="146" r="2.2"/><circle cx="104" cy="152" r="2"/><circle cx="96" cy="88" r="1.8"/><circle cx="118" cy="160" r="1.8"/></g>
      <g fill="#fff" opacity=".35"><circle cx="76" cy="100" r="4"/><circle cx="110" cy="104" r="4"/><circle cx="82" cy="146" r="4"/></g>`, { top: 66, x: 60, w: 80, taper: 10 })}
    <path d="M86 64c-4-8 0-16 8-18 4 6 2 14-8 18z" fill="${C.pink}"/>
    <path d="M104 62c2-10 10-14 18-12-2 8-8 12-18 12z" fill="${C.pinkDark}"/>
    <path d="M96 58c0-8 4-12 10-12 2 6-2 10-10 12z" fill="${C.pinkHi}"/>`,

  coffee: () => `
    ${shadow(64)}
    <g fill="none" stroke="${C.creamShade}" stroke-width="5" stroke-linecap="round">
      <path class="steam" d="M84 56c-8-10 8-16 0-28"/>
      <path class="steam" d="M100 52c-8-10 8-16 0-28"/>
      <path class="steam" d="M116 56c-8-10 8-16 0-28"/>
    </g>
    <ellipse cx="100" cy="166" rx="64" ry="12" fill="${C.creamShade}"/>
    <ellipse cx="100" cy="162" rx="58" ry="9" fill="${C.cream}"/>
    <path d="M136 96c20 0 26 10 24 20s-12 18-28 16" stroke="${C.cream}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M54 78h92v44c0 26-20 40-46 40s-46-14-46-40z" fill="${C.cream}"/>
    <path d="M54 96h92v12H54z" fill="${C.ink}"/>
    <ellipse cx="100" cy="78" rx="46" ry="10" fill="${C.creamShade}"/>
    <ellipse cx="100" cy="79" rx="40" ry="7" fill="${C.chocoHi}"/>
    <path d="M64 120c2 16 12 26 24 30" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>
    <style>@media (prefers-reduced-motion:no-preference){.steam{animation:s 3.2s ease-out infinite;transform-box:fill-box;transform-origin:50% 100%}.steam:nth-child(2){animation-delay:1.1s}.steam:nth-child(3){animation-delay:2.1s}@keyframes s{0%{opacity:0;transform:translateY(6px)}30%{opacity:.9}100%{opacity:0;transform:translateY(-14px)}}}</style>`,
};

export const foodSvg = (key) => {
  const draw = FOOD[key];
  if (!draw) throw new Error(`Unknown food art: ${key}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">${draw()}</svg>`;
};
