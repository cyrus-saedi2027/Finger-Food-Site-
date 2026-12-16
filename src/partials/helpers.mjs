/* Small helpers shared by every template. */
import { ICONS } from "../data/icons.mjs";

const nf = new Intl.NumberFormat("fa-IR");

/** Persian digits with Persian thousands separator. */
export const fa = (n) => nf.format(n);

/** Price in Toman, e.g. ۱۱۸٬۰۰۰ */
export const toman = (n) => nf.format(Math.round(n));

/** Replace Latin digits inside a string with Persian ones. */
export const faDigits = (s) => String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

/** Two-digit Persian ordinal number, e.g. ۰۱ */
export const num2 = (n) => faDigits(String(n).padStart(2, "0"));

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Inline Lucide icon. `cls` adds classes (icon--sm, icon--flip, …). */
export const icon = (name, cls = "") => {
  const body = ICONS[name];
  if (!body) throw new Error(`Missing icon: ${name}`);
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
};

/** Forward arrow: in RTL "forward" points left. */
export const arrow = () => icon("arrow-left", "icon-forward");

/** Deterministic hue from a name, for initials avatars. */
export const initials = (name) => {
  const parts = name.replace(/^دکتر\s+/, "").split(/\s+/);
  return parts.length > 1 ? `${parts[0][0]}‌${parts[1][0]}` : parts[0].slice(0, 2);
};

/** Build a url() function for a page at a given depth. */
export const makeU = (path) => {
  const depth = path.split("/").length - 1;
  const root = depth ? "../".repeat(depth) : "";
  return (p = "") => root + p;
};
