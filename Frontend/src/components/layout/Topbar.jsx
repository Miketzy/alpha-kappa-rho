import { useState, useRef, useEffect } from "react";
import { Menu, Bell, Search, ChevronDown, LogOut, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import Avatar from "../ui/Avatar";

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth();
  const { announcements } = useData();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setMenuOpen(false);
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const recent = announcements.slice(0, 4);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-ink-700/70 bg-ink-900/80 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={onMenu}
        className="rounded-md p-2 text-zinc-400 hover:bg-ink-750 hover:text-white lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="relative hidden max-w-md flex-1 sm:block">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
        <input
          type="search"
          placeholder="Search members, events, records…"
          className="input pl-9 py-2"
        />
      </div>

      <div className="ml-auto flex items-center gap-2" ref={ref}>
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setNotifOpen((v) => !v);
              setMenuOpen(false);
            }}
            className="relative rounded-lg p-2 text-zinc-400 transition hover:bg-ink-750 hover:text-white"
            aria-label="Notifications"
          >
            <Bell size={19} />
            {recent.length > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-akr-500 ring-2 ring-ink-900" />
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 animate-fade-in card p-2">
              <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Recent Announcements
              </p>
              <div className="max-h-80 space-y-1 overflow-y-auto">
                {recent.map((a) => (
                  <div key={a.id} className="rounded-lg px-3 py-2 hover:bg-ink-750">
                    <p className="text-sm font-medium text-zinc-100">{a.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-zinc-500">{a.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => {
              setMenuOpen((v) => !v);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-lg p-1 pr-2 transition hover:bg-ink-750"
          >
            <Avatar name={user?.name || "Admin"} size={34} />
            <div className="hidden text-left sm:block">
              <p className="max-w-[9rem] truncate text-sm font-semibold text-white">{user?.name}</p>
              <p className="text-xs text-zinc-500">{user?.position}</p>
            </div>
            <ChevronDown size={16} className="hidden text-zinc-500 sm:block" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-56 animate-fade-in card p-1.5">
              <div className="border-b border-ink-700/70 px-3 py-2.5">
                <p className="truncate text-sm font-semibold text-white">{user?.name}</p>
                <p className="truncate text-xs text-zinc-500">{user?.email}</p>
              </div>
              <button className="mt-1 flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-ink-750">
                <User size={16} /> My Profile
              </button>
              <button
                onClick={logout}
                className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-red-400 hover:bg-red-500/10"
              >
                <LogOut size={16} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
