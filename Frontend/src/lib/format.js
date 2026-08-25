// Small formatting helpers used across pages.

export function peso(n) {
  const value = Number(n) || 0;
  return "₱" + value.toLocaleString("en-PH", { maximumFractionDigits: 0 });
}

export function formatDate(iso, opts) {
  if (!iso) return "—";
  const d = new Date(iso + (iso.length === 10 ? "T00:00:00" : ""));
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-PH", opts || { year: "numeric", month: "short", day: "numeric" });
}

export function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

// Deterministic avatar color from a name (uses the validated series hues).
const AVATAR_COLORS = ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#9085e9"];
export function avatarColor(name = "") {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}
