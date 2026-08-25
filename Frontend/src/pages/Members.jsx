import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, Mail, Phone, Users } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Badge from "../components/ui/Badge";
import Avatar from "../components/ui/Avatar";
import Modal from "../components/ui/Modal";
import { useData } from "../context/DataContext";
import { formatDate } from "../lib/format";

const STATUSES = ["active", "pending", "alumni", "inactive", "suspended"];
const EMPTY = {
  name: "", alias: "", batch: "", status: "active", position: "Member",
  course: "", email: "", phone: "", joined: "", address: "",
};

export default function Members() {
  const { members, members_ops } = useData();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(null); // { mode: 'add'|'edit', data }
  const [confirm, setConfirm] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const matchesQuery =
        !query ||
        [m.name, m.alias, m.course, m.position, m.email]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesFilter = filter === "all" || m.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [members, query, filter]);

  function openAdd() {
    setForm(EMPTY);
    setModal({ mode: "add" });
  }
  function openEdit(m) {
    setForm(m);
    setModal({ mode: "edit", data: m });
  }
  function save() {
    if (!form.name.trim()) return;
    if (modal.mode === "add") members_ops.add(form);
    else members_ops.update(modal.data.id, form);
    setModal(null);
  }

  const counts = STATUSES.reduce(
    (acc, s) => ({ ...acc, [s]: members.filter((m) => m.status === s).length }),
    {},
  );

  return (
    <div>
      <PageHeader title="Members" subtitle={`${members.length} brods on the roster`}>
        <button onClick={openAdd} className="btn-primary">
          <Plus size={16} /> Add Member
        </button>
      </PageHeader>

      {/* Filters */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            className="input pl-9"
            placeholder="Search by name, alias, course…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <FilterChip label="All" count={members.length} active={filter === "all"} onClick={() => setFilter("all")} />
          {STATUSES.map((s) => (
            <FilterChip key={s} label={s} count={counts[s]} active={filter === s} onClick={() => setFilter(s)} />
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-700/70 text-left text-xs uppercase tracking-wide text-zinc-500">
                <th className="px-4 py-3 font-medium">Member</th>
                <th className="px-4 py-3 font-medium">Position</th>
                <th className="px-4 py-3 font-medium">Batch</th>
                <th className="px-4 py-3 font-medium">Contact</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-700/50">
              {filtered.map((m) => (
                <tr key={m.id} className="transition hover:bg-ink-750/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={m.name} size={38} />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-white">{m.name}</p>
                        <p className="truncate text-xs text-zinc-500">
                          "{m.alias}" · {m.course}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-zinc-300">{m.position}</td>
                  <td className="px-4 py-3 text-zinc-400 tabular-nums">{m.batch}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-0.5 text-xs text-zinc-400">
                      <span className="flex items-center gap-1.5"><Mail size={12} /> {m.email}</span>
                      <span className="flex items-center gap-1.5"><Phone size={12} /> {m.phone}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><Badge status={m.status} /></td>
                  <td className="px-4 py-3 text-zinc-400 tabular-nums">{formatDate(m.joined)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => openEdit(m)}
                        className="rounded-md p-1.5 text-zinc-400 hover:bg-ink-700 hover:text-akr-300"
                        aria-label="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => setConfirm(m)}
                        className="rounded-md p-1.5 text-zinc-400 hover:bg-red-500/10 hover:text-red-400"
                        aria-label="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <Users size={32} className="text-zinc-600" />
            <p className="text-sm text-zinc-500">No members match your search.</p>
          </div>
        )}
      </div>

      {/* Add/Edit modal */}
      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal?.mode === "add" ? "Add New Member" : "Edit Member"}
        size="lg"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn-primary" onClick={save}>Save Member</button>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
          <Field label="Alias / Name" value={form.alias} onChange={(v) => setForm({ ...form, alias: v })} />
          <Field label="Batch (Year)" value={form.batch} onChange={(v) => setForm({ ...form, batch: v })} />
          <div>
            <label className="label">Status</label>
            <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {STATUSES.map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
            </select>
          </div>
          <Field label="Position" value={form.position} onChange={(v) => setForm({ ...form, position: v })} />
          <Field label="Course / Profession" value={form.course} onChange={(v) => setForm({ ...form, course: v })} />
          <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          <Field label="Date Joined" type="date" value={form.joined} onChange={(v) => setForm({ ...form, joined: v })} />
          <Field label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} />
        </div>
      </Modal>

      {/* Delete confirm */}
      <Modal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title="Remove Member"
        size="sm"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setConfirm(null)}>Cancel</button>
            <button
              className="btn-danger"
              onClick={() => {
                members_ops.remove(confirm.id);
                setConfirm(null);
              }}
            >
              Remove
            </button>
          </>
        }
      >
        <p className="text-sm text-zinc-300">
          Are you sure you want to remove <span className="font-semibold text-white">{confirm?.name}</span> from the
          roster? This cannot be undone.
        </p>
      </Modal>
    </div>
  );
}

function FilterChip({ label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`chip capitalize transition ${
        active
          ? "bg-akr-500 text-ink-950"
          : "bg-ink-800 text-zinc-400 ring-1 ring-inset ring-ink-700 hover:text-zinc-200"
      }`}
    >
      {label}
      <span className={`tabular-nums ${active ? "text-ink-900/70" : "text-zinc-600"}`}>{count}</span>
    </button>
  );
}

function Field({ label, value, onChange, type = "text", required }) {
  return (
    <div>
      <label className="label">{label}{required && <span className="text-akr-400"> *</span>}</label>
      <input className="input" type={type} value={value} onChange={(e) => onChange(e.target.value)} required={required} />
    </div>
  );
}
