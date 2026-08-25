import { useMemo, useState } from "react";
import { Plus, TrendingUp, TrendingDown, Wallet, Pencil, Trash2, Receipt } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import { useData } from "../context/DataContext";
import { peso, formatDate } from "../lib/format";

const CATEGORIES = ["Membership Dues", "Donation", "Sponsorship", "Events", "Community Program", "Training", "Sports", "Utilities", "Other"];
const EMPTY = {
  date: "2026-08-25", member: "", type: "income", category: "Membership Dues",
  amount: 0, status: "paid", note: "",
};

export default function Finances() {
  const { finances, finances_ops } = useData();
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const income = finances.filter((f) => f.type === "income").reduce((s, f) => s + f.amount, 0);
  const expense = finances.filter((f) => f.type === "expense").reduce((s, f) => s + f.amount, 0);
  const balance = income - expense;

  const filtered = useMemo(() => {
    const list = filter === "all" ? finances : finances.filter((f) => f.type === filter);
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [finances, filter]);

  function openAdd() { setForm(EMPTY); setModal({ mode: "add" }); }
  function openEdit(f) { setForm(f); setModal({ mode: "edit", data: f }); }
  function save() {
    const payload = { ...form, amount: Number(form.amount) };
    if (modal.mode === "add") finances_ops.add(payload);
    else finances_ops.update(modal.data.id, payload);
    setModal(null);
  }

  return (
    <div>
      <PageHeader title="Finances" subtitle="Dues, donations, and chapter expenses">
        <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Record Transaction</button>
      </PageHeader>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Income" value={peso(income)} icon={TrendingUp} />
        <StatCard label="Total Expenses" value={peso(expense)} icon={TrendingDown} />
        <StatCard label="Net Balance" value={peso(balance)} icon={Wallet} deltaType={balance >= 0 ? "up" : "down"} delta={balance >= 0 ? "Positive" : "Deficit"} />
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {["all", "income", "expense"].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium capitalize transition ${
              filter === t ? "bg-akr-500/10 text-akr-300 ring-1 ring-inset ring-akr-500/20" : "text-zinc-400 hover:bg-ink-750 hover:text-zinc-200"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-700/70 text-left text-xs uppercase tracking-wide text-zinc-500">
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Source / Payee</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Amount</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-700/50">
              {filtered.map((f) => (
                <tr key={f.id} className="transition hover:bg-ink-750/40">
                  <td className="px-4 py-3 text-zinc-400 tabular-nums">{formatDate(f.date)}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-white">{f.member}</p>
                    <p className="text-xs text-zinc-500">{f.note}</p>
                  </td>
                  <td className="px-4 py-3 text-zinc-300">{f.category}</td>
                  <td className="px-4 py-3"><Badge status={f.status} /></td>
                  <td className={`px-4 py-3 text-right font-semibold tabular-nums ${f.type === "income" ? "text-emerald-400" : "text-red-400"}`}>
                    {f.type === "income" ? "+" : "−"}{peso(f.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(f)} className="rounded-md p-1.5 text-zinc-400 hover:bg-ink-700 hover:text-akr-300" aria-label="Edit"><Pencil size={15} /></button>
                      <button onClick={() => setConfirm(f)} className="rounded-md p-1.5 text-zinc-400 hover:bg-red-500/10 hover:text-red-400" aria-label="Delete"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <Receipt size={32} className="text-zinc-600" />
            <p className="text-sm text-zinc-500">No transactions recorded.</p>
          </div>
        )}
      </div>

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal?.mode === "add" ? "Record Transaction" : "Edit Transaction"}
        size="lg"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn-primary" onClick={save}>Save</button>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Type</label>
            <select className="input capitalize" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div>
            <label className="label">Amount (₱)</label>
            <input className="input" type="number" min="0" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          </div>
          <div>
            <label className="label">Source / Payee</label>
            <input className="input" value={form.member} onChange={(e) => setForm({ ...form, member: e.target.value })} />
          </div>
          <div>
            <label className="label">Category</label>
            <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Status</label>
            <select className="input capitalize" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {["paid", "partial", "unpaid"].map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Date</label>
            <input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Note</label>
            <input className="input" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>
        </div>
      </Modal>

      <Modal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title="Delete Transaction"
        size="sm"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setConfirm(null)}>Cancel</button>
            <button className="btn-danger" onClick={() => { finances_ops.remove(confirm.id); setConfirm(null); }}>Delete</button>
          </>
        }
      >
        <p className="text-sm text-zinc-300">Delete this {confirm?.type} record of {peso(confirm?.amount)}?</p>
      </Modal>
    </div>
  );
}
