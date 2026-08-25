import { useMemo, useState } from "react";
import { Plus, MapPin, Clock, Users, Pencil, Trash2, CalendarDays } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import { useData } from "../context/DataContext";
import { formatDate } from "../lib/format";

const TYPES = ["Meeting", "Community", "Training", "Sports", "Social", "Ceremony", "Anniversary"];
const STATUSES = ["upcoming", "ongoing", "completed", "cancelled"];
const EMPTY = {
  title: "", type: "Meeting", date: "", time: "", venue: "",
  status: "upcoming", capacity: 50, registered: 0, description: "",
};

export default function Events() {
  const { events, events_ops } = useData();
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const filtered = useMemo(() => {
    const list = filter === "all" ? events : events.filter((e) => e.status === filter);
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [events, filter]);

  function openAdd() {
    setForm(EMPTY);
    setModal({ mode: "add" });
  }
  function openEdit(e) {
    setForm(e);
    setModal({ mode: "edit", data: e });
  }
  function save() {
    if (!form.title.trim()) return;
    const payload = { ...form, capacity: Number(form.capacity), registered: Number(form.registered) };
    if (modal.mode === "add") events_ops.add(payload);
    else events_ops.update(modal.data.id, payload);
    setModal(null);
  }

  return (
    <div>
      <PageHeader title="Events & Activities" subtitle={`${events.length} events on record`}>
        <button onClick={openAdd} className="btn-primary">
          <Plus size={16} /> New Event
        </button>
      </PageHeader>

      <div className="mb-5 flex flex-wrap gap-1.5">
        <Tab label="All" active={filter === "all"} onClick={() => setFilter("all")} />
        {STATUSES.map((s) => (
          <Tab key={s} label={s} active={filter === s} onClick={() => setFilter(s)} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((e) => {
          const pct = e.capacity ? Math.min(100, Math.round((e.registered / e.capacity) * 100)) : 0;
          return (
            <div key={e.id} className="card flex flex-col p-5 animate-fade-in">
              <div className="flex items-start justify-between gap-2">
                <span className="chip bg-ink-750 text-akr-300 ring-1 ring-inset ring-ink-700">{e.type}</span>
                <Badge status={e.status} />
              </div>
              <h3 className="mt-3 font-semibold text-white">{e.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-zinc-400">{e.description}</p>

              <div className="mt-4 space-y-1.5 text-sm text-zinc-400">
                <p className="flex items-center gap-2"><CalendarDays size={14} className="text-akr-400" /> {formatDate(e.date, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</p>
                <p className="flex items-center gap-2"><Clock size={14} className="text-akr-400" /> {e.time}</p>
                <p className="flex items-center gap-2"><MapPin size={14} className="text-akr-400" /> {e.venue}</p>
              </div>

              <div className="mt-4">
                <div className="mb-1 flex items-center justify-between text-xs text-zinc-500">
                  <span className="flex items-center gap-1"><Users size={12} /> {e.registered}/{e.capacity} registered</span>
                  <span className="tabular-nums">{pct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-750">
                  <div className="h-full rounded-full bg-akr-500" style={{ width: `${pct}%` }} />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-end gap-1 border-t border-ink-700/60 pt-3">
                <button onClick={() => openEdit(e)} className="rounded-md p-1.5 text-zinc-400 hover:bg-ink-700 hover:text-akr-300" aria-label="Edit">
                  <Pencil size={15} />
                </button>
                <button onClick={() => setConfirm(e)} className="rounded-md p-1.5 text-zinc-400 hover:bg-red-500/10 hover:text-red-400" aria-label="Delete">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="card flex flex-col items-center gap-2 py-16 text-center">
          <CalendarDays size={32} className="text-zinc-600" />
          <p className="text-sm text-zinc-500">No events in this category.</p>
        </div>
      )}

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal?.mode === "add" ? "Create Event" : "Edit Event"}
        size="lg"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn-primary" onClick={save}>Save Event</button>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label">Event Title <span className="text-akr-400">*</span></label>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <label className="label">Type</label>
            <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Status</label>
            <select className="input capitalize" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {STATUSES.map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Date</label>
            <input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          <div>
            <label className="label">Time</label>
            <input className="input" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Venue</label>
            <input className="input" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} />
          </div>
          <div>
            <label className="label">Capacity</label>
            <input className="input" type="number" min="0" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
          </div>
          <div>
            <label className="label">Registered</label>
            <input className="input" type="number" min="0" value={form.registered} onChange={(e) => setForm({ ...form, registered: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Description</label>
            <textarea className="input min-h-[80px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
        </div>
      </Modal>

      <Modal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title="Delete Event"
        size="sm"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setConfirm(null)}>Cancel</button>
            <button className="btn-danger" onClick={() => { events_ops.remove(confirm.id); setConfirm(null); }}>Delete</button>
          </>
        }
      >
        <p className="text-sm text-zinc-300">
          Delete <span className="font-semibold text-white">{confirm?.title}</span>? This cannot be undone.
        </p>
      </Modal>
    </div>
  );
}

function Tab({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-3.5 py-2 text-sm font-medium capitalize transition ${
        active ? "bg-akr-500/10 text-akr-300 ring-1 ring-inset ring-akr-500/20" : "text-zinc-400 hover:bg-ink-750 hover:text-zinc-200"
      }`}
    >
      {label}
    </button>
  );
}
