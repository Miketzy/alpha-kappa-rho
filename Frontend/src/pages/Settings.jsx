import { useState } from "react";
import { Save, RotateCcw, User, Building2, ShieldAlert, Bell, LogOut } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Avatar from "../components/ui/Avatar";
import Modal from "../components/ui/Modal";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { ORG } from "../data/seed";

export default function Settings() {
  const { resetAll, members, events, announcements, finances } = useData();
  const { user, logout } = useAuth();
  const [confirmReset, setConfirmReset] = useState(false);
  const [org, setOrg] = useState({
    name: ORG.name,
    council: ORG.council,
    location: ORG.location,
    founded: ORG.founded,
  });
  const [prefs, setPrefs] = useState({ emailNotif: true, duesReminder: true, eventAlerts: false });
  const [saved, setSaved] = useState(false);

  function saveProfile() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your account and council configuration" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Account */}
          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 font-semibold text-white">
              <User size={17} className="text-akr-400" /> Admin Account
            </h2>
            <div className="flex items-center gap-4">
              <Avatar name={user?.name} size={56} />
              <div>
                <p className="font-medium text-white">{user?.name}</p>
                <p className="text-sm text-zinc-400">{user?.position}</p>
                <p className="text-xs text-zinc-500">{user?.email}</p>
              </div>
            </div>
          </section>

          {/* Organization */}
          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 font-semibold text-white">
              <Building2 size={17} className="text-akr-400" /> Organization Profile
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Fraternity Name</label>
                <input className="input" value={org.name} onChange={(e) => setOrg({ ...org, name: e.target.value })} />
              </div>
              <div>
                <label className="label">Council / Chapter</label>
                <input className="input" value={org.council} onChange={(e) => setOrg({ ...org, council: e.target.value })} />
              </div>
              <div>
                <label className="label">Location</label>
                <input className="input" value={org.location} onChange={(e) => setOrg({ ...org, location: e.target.value })} />
              </div>
              <div>
                <label className="label">Year Founded</label>
                <input className="input" value={org.founded} onChange={(e) => setOrg({ ...org, founded: e.target.value })} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <button className="btn-primary" onClick={saveProfile}>
                <Save size={15} /> Save Changes
              </button>
              {saved && <span className="text-sm text-emerald-400">✓ Saved</span>}
            </div>
          </section>

          {/* Notifications */}
          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 font-semibold text-white">
              <Bell size={17} className="text-akr-400" /> Notifications
            </h2>
            <div className="space-y-3">
              <Toggle label="Email notifications" desc="Receive updates via email" checked={prefs.emailNotif} onChange={(v) => setPrefs({ ...prefs, emailNotif: v })} />
              <Toggle label="Dues reminders" desc="Auto-remind members with pending dues" checked={prefs.duesReminder} onChange={(v) => setPrefs({ ...prefs, duesReminder: v })} />
              <Toggle label="Event alerts" desc="Notify roster on new events" checked={prefs.eventAlerts} onChange={(v) => setPrefs({ ...prefs, eventAlerts: v })} />
            </div>
          </section>
        </div>

        {/* Sidebar column */}
        <div className="space-y-6">
          <section className="card p-5">
            <h2 className="mb-4 font-semibold text-white">Data Overview</h2>
            <dl className="space-y-3 text-sm">
              <Row label="Members" value={members.length} />
              <Row label="Events" value={events.length} />
              <Row label="Announcements" value={announcements.length} />
              <Row label="Transactions" value={finances.length} />
            </dl>
          </section>

          <section className="card border-red-500/20 p-5">
            <h2 className="mb-2 flex items-center gap-2 font-semibold text-red-400">
              <ShieldAlert size={17} /> Danger Zone
            </h2>
            <p className="mb-4 text-sm text-zinc-400">
              Reset all data back to the original sample records. Your changes will be lost.
            </p>
            <button className="btn-danger w-full" onClick={() => setConfirmReset(true)}>
              <RotateCcw size={15} /> Reset All Data
            </button>
          </section>

          <button onClick={logout} className="btn-ghost w-full">
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset All Data"
        size="sm"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setConfirmReset(false)}>Cancel</button>
            <button className="btn-danger" onClick={() => { resetAll(); setConfirmReset(false); }}>Reset Everything</button>
          </>
        }
      >
        <p className="text-sm text-zinc-300">
          This will restore all members, events, announcements, and finances to the original sample data.
          This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}

function Toggle({ label, desc, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-ink-700/60 p-3">
      <div>
        <p className="text-sm font-medium text-zinc-200">{label}</p>
        <p className="text-xs text-zinc-500">{desc}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? "bg-akr-500" : "bg-ink-700"}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${checked ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </label>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-zinc-400">{label}</dt>
      <dd className="font-semibold text-white tabular-nums">{value}</dd>
    </div>
  );
}
