import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Megaphone,
  Wallet,
  Award,
  ClipboardCheck,
  UserCheck,
  Settings,
  X,
} from "lucide-react";
import Logo from "../Logo";
import { useAuth } from "../../context/AuthContext";
import { ORG } from "../../data/seed";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/members", label: "Members", icon: Users },
  { to: "/events", label: "Events", icon: CalendarDays },
  { to: "/announcements", label: "Announcements", icon: Megaphone },
  { to: "/finances", label: "Finances", icon: Wallet },
  { to: "/officers", label: "Officers", icon: Award },
  { to: "/attendance", label: "Attendance", icon: ClipboardCheck },
  { to: "/approvals", label: "Admin Requests", icon: UserCheck },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  const { pendingCount } = useAuth();
  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-30 bg-black/60 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-ink-700/70 bg-ink-900 transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 border-b border-ink-700/70 px-5 py-4">
          <Logo size={40} />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-white">{ORG.name}</p>
            <p className="truncate text-xs text-akr-400">{ORG.council}</p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto rounded-md p-1 text-zinc-400 hover:bg-ink-750 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-akr-500/10 text-akr-300 ring-1 ring-inset ring-akr-500/20"
                    : "text-zinc-400 hover:bg-ink-750 hover:text-zinc-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
                    className={isActive ? "text-akr-400" : "text-zinc-500 group-hover:text-zinc-300"}
                  />
                  {label}
                  {to === "/approvals" && pendingCount > 0 && (
                    <span className="ml-auto grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-akr-500 px-1.5 text-[11px] font-bold text-ink-950 tabular-nums">
                      {pendingCount}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-ink-700/70 px-5 py-3">
          <p className="text-[11px] leading-relaxed text-zinc-600">
            {ORG.tagline}
            <br />
            Est. {ORG.founded} · {ORG.location}
          </p>
        </div>
      </aside>
    </>
  );
}
