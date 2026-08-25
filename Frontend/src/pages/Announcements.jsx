import { useState } from "react";
import { Plus, Pin, Pencil, Trash2, Megaphone, AlertCircle } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Avatar from "../components/ui/Avatar";
import Modal from "../components/ui/Modal";
import { useData } from "../context/DataContext";
import { formatDate } from "../lib/format";

const CATEGORIES = ["General", "Events", "Finance", "Community", "Membership"];
const PRIORITIES = ["low", "normal", "high"];
const EMPTY = {
  title: "", body: "", author: "Juan Miguel Santos", role: "Grand Chancellor",
  date: "2026-08-25", priority: "normal", category: "General", pinned: false,
};

const priorityStyle = {
  high: "text-red-400",
  normal: "text-akr-400",
  low: "text-zinc-500",
};

export default function Announcements() {
  const { announcements, announcements_ops } = useData();
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const sorted = [...announcements].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.date.localeCompare(a.date);
  });

  function openAdd() { setForm(EMPTY); setModal({ mode: "add" }); }
  function openEdit(a) { setForm(a); setModal({ mode: "edit", data: a }); }
  function save() {
    if (!form.title.trim()) return;
    if (modal.mode === "add") announcements_ops.add(form);
    else announcements_ops.update(modal.data.id, form);
    setModal(null);
  }

  return (
    <div>
      <PageHeader title="Announcements" subtitle="Post updates and reminders for the brotherhood">
        <button onClick={openAdd} className="btn-primary"><Plus size={16} /> New Post</button>
      </PageHeader>

      <div className="space-y-4">
        {sorted.map((a) => (
          <article key={a.id} className={`card p-5 animate-fade-in ${a.pinned ? "ring-1 ring-akr-500/30" : ""}`}>
            <div className="flex items-start gap-4">
              <Avatar name={a.author} size={44} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {a.pinned && (
                    <span className="chip bg-akr-500/15 text-akr-300 ring-1 ring-inset ring-akr-500/30">
                      <Pin size={11} /> Pinned
                    </span>
                  )}
                  <span className="chip bg-ink-750 text-zinc-300 ring-1 ring-inset ring-ink-700">{a.category}</span>
                  <span className={`chip capitalize ${priorityStyle[a.priority]}`}>
                    <AlertCircle size={11} /> {a.priority}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-white">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-300">{a.body}</p>
                <p className="mt-3 text-xs text-zinc-500">
                  By <span className="font-medium text-zinc-400">{a.author}</span> · {a.role} · {formatDate(a.date)}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <button
                  onClick={() => announcements_ops.update(a.id, { pinned: !a.pinned })}
                  className={`rounded-md p-1.5 hover:bg-ink-700 ${a.pinned ? "text-akr-400" : "text-zinc-500 hover:text-akr-300"}`}
                  aria-label="Pin"
                >
                  <Pin size={15} />
                </button>
                <button onClick={() => openEdit(a)} className="rounded-md p-1.5 text-zinc-400 hover:bg-ink-700 hover:text-akr-300" aria-label="Edit">
                  <Pencil size={15} />
                </button>
                <button onClick={() => setConfirm(a)} className="rounded-md p-1.5 text-zinc-400 hover:bg-red-500/10 hover:text-red-400" aria-label="Delete">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </article>
        ))}
        {sorted.length === 0 && (
          <div className="card flex flex-col items-center gap-2 py-16 text-center">
            <Megaphone size={32} className="text-zinc-600" />
            <p className="text-sm text-zinc-500">No announcements yet.</p>
          </div>
        )}
      </div>

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal?.mode === "add" ? "New Announcement" : "Edit Announcement"}
        size="lg"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn-primary" onClick={save}>Publish</button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label">Title <span className="text-akr-400">*</span></label>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <label className="label">Message</label>
            <textarea className="input min-h-[120px]" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="label">Category</label>
              <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Priority</label>
              <select className="input capitalize" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {PRIORITIES.map((p) => <option key={p} value={p} className="capitalize">{p}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Date</label>
              <input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
          </div>
          <label className="flex items-center gap-2.5 text-sm text-zinc-300">
            <input
              type="checkbox"
              checked={form.pinned}
              onChange={(e) => setForm({ ...form, pinned: e.target.checked })}
              className="h-4 w-4 rounded border-ink-600 bg-ink-850 text-akr-500 focus:ring-akr-500/40"
            />
            Pin this announcement to the top
          </label>
        </div>
      </Modal>

      <Modal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title="Delete Announcement"
        size="sm"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setConfirm(null)}>Cancel</button>
            <button className="btn-danger" onClick={() => { announcements_ops.remove(confirm.id); setConfirm(null); }}>Delete</button>
          </>
        }
      >
        <p className="text-sm text-zinc-300">Delete "<span className="font-semibold text-white">{confirm?.title}</span>"?</p>
      </Modal>
    </div>
  );
}
