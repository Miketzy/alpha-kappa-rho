// Chart + status color tokens.
// Categorical series & status colors are the dataviz-validated dark-mode palette
// (colorblind-safe on a ~#1a1a1d surface). Swap `brand` for your own gold if needed.

export const chart = {
  surface: "#1a1a1d",
  grid: "#2c2c2a",
  axis: "#383835",
  textPrimary: "#ffffff",
  textSecondary: "#c3c2b7",
  textMuted: "#898781",
  brand: "#d4a017",
  // Fixed-order categorical hues — never cycle a 9th; fold to "Other".
  series: [
    "#3987e5", // blue
    "#d95926", // orange
    "#199e70", // aqua
    "#c98500", // yellow
    "#d55181", // magenta
    "#008300", // green
    "#9085e9", // violet
    "#e66767", // red
  ],
  status: {
    good: "#0ca30c",
    warning: "#fab219",
    serious: "#ec835a",
    critical: "#d03b3b",
  },
};

// Status → badge styling for member/event/finance states.
export const statusStyles = {
  active: "bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-500/30",
  inactive: "bg-zinc-500/15 text-zinc-300 ring-1 ring-inset ring-zinc-500/30",
  pending: "bg-amber-500/15 text-amber-300 ring-1 ring-inset ring-amber-500/30",
  approved: "bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-500/30",
  rejected: "bg-red-500/15 text-red-300 ring-1 ring-inset ring-red-500/30",
  alumni: "bg-sky-500/15 text-sky-300 ring-1 ring-inset ring-sky-500/30",
  suspended: "bg-red-500/15 text-red-300 ring-1 ring-inset ring-red-500/30",
  upcoming: "bg-akr-500/15 text-akr-300 ring-1 ring-inset ring-akr-500/30",
  ongoing: "bg-sky-500/15 text-sky-300 ring-1 ring-inset ring-sky-500/30",
  completed: "bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-300 ring-1 ring-inset ring-red-500/30",
  paid: "bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-500/30",
  partial: "bg-amber-500/15 text-amber-300 ring-1 ring-inset ring-amber-500/30",
  unpaid: "bg-red-500/15 text-red-300 ring-1 ring-inset ring-red-500/30",
};
