import { useMemo, useState } from "react";
import {
  Search,
  ShieldCheck,
  Mail,
  Check,
  X,
  Trash2,
  Clock,
  Crown,
} from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Badge from "../components/ui/Badge";
import Avatar from "../components/ui/Avatar";
import Modal from "../components/ui/Modal";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../lib/format";

const STATUSES = ["pending", "approved", "rejected"];

export default function AdminApprovals() {
  const { admins, approveAdmin, rejectAdmin, removeAdmin, pendingCount } = useAuth();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("pending");
  const [confirm, setConfirm] = useState(null); // { action, acct }

  const filtered = useMemo(() => {
    return admins.filter((a) => {
      const matchesQuery =
        !query ||
        [a.name, a.username, a.email, a.position]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesFilter = filter === "all" || a.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [admins, query, filter]);

  const counts = STATUSES.reduce(
    (acc, s) => ({ ...acc, [s]: admins.filter((a) => a.status === s).length }),
    {},
  );

  function runConfirm() {
    if (!confirm) return;
    const { action, acct } = confirm;
    if (action === "reject") rejectAdmin(acct.id);
    else if (action === "remove") removeAdmin(acct.id);
    setConfirm(null);
  }

  return (
    <div>
      <PageHeader
        title="Admin Requests"
        subtitle={
          pendingCount > 0
            ? `${pendingCount} request${pendingCount > 1 ? "s" : ""} awaiting your approval`
            : "Review and manage admin accounts"
        }
      />

      {/* Filters */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            className="input pl-9"
            placeholder="Search by name, username, email…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <FilterChip label="All" count={admins.length} active={filter === "all"} onClick={() => setFilter("all")} />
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
                <th className="px-4 py-3 font-medium">Applicant</th>
                <th className="px-4 py-3 font-medium">Position</th>
                <th className="px-4 py-3 font-medium">Username</th>
                <th className="px-4 py-3 font-medium">Requested</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-700/50">
              {filtered.map((a) => (
                <tr key={a.id} className="transition hover:bg-ink-750/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={a.name} size={38} />
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 truncate font-medium text-white">
                          {a.name}
                          {a.role === "super" && (
                            <Crown size={13} className="shrink-0 text-akr-400" title="Super admin" />
                          )}
                        </p>
                        <p className="flex items-center gap-1.5 truncate text-xs text-zinc-500">
                          <Mail size={11} /> {a.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-zinc-300">{a.position}</td>
                  <td className="px-4 py-3 text-zinc-400">@{a.username}</td>
                  <td className="px-4 py-3 text-zinc-400 tabular-nums">{formatDate(a.requestedAt)}</td>
                  <td className="px-4 py-3"><Badge status={a.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {a.role === "super" ? (
                        <span className="text-xs text-zinc-600">Protected</span>
                      ) : (
                        <>
                          {a.status !== "approved" && (
                            <button
                              onClick={() => approveAdmin(a.id)}
                              className="rounded-md p-1.5 text-zinc-400 hover:bg-emerald-500/10 hover:text-emerald-400"
                              aria-label="Approve"
                              title="Approve"
                            >
                              <Check size={16} />
                            </button>
                          )}
                          {a.status !== "rejected" && (
                            <button
                              onClick={() => setConfirm({ action: "reject", acct: a })}
                              className="rounded-md p-1.5 text-zinc-400 hover:bg-amber-500/10 hover:text-amber-400"
                              aria-label="Reject"
                              title="Reject"
                            >
                              <X size={16} />
                            </button>
                          )}
                          <button
                            onClick={() => setConfirm({ action: "remove", acct: a })}
                            className="rounded-md p-1.5 text-zinc-400 hover:bg-red-500/10 hover:text-red-400"
                            aria-label="Delete"
                            title="Delete account"
                          >
                            <Trash2 size={15} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            {filter === "pending" ? (
              <>
                <ShieldCheck size={32} className="text-zinc-600" />
                <p className="text-sm text-zinc-500">No pending requests. You’re all caught up!</p>
              </>
            ) : (
              <>
                <Clock size={32} className="text-zinc-600" />
                <p className="text-sm text-zinc-500">No accounts match your search.</p>
              </>
            )}
          </div>
        )}
      </div>

      {/* Confirm modal (reject / remove) */}
      <Modal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title={confirm?.action === "remove" ? "Delete Account" : "Reject Request"}
        size="sm"
        footer={
          <>
            <button className="btn-ghost" onClick={() => setConfirm(null)}>Cancel</button>
            <button className="btn-danger" onClick={runConfirm}>
              {confirm?.action === "remove" ? "Delete" : "Reject"}
            </button>
          </>
        }
      >
        <p className="text-sm text-zinc-300">
          {confirm?.action === "remove" ? (
            <>
              Permanently delete the account for{" "}
              <span className="font-semibold text-white">{confirm?.acct?.name}</span>? This cannot be undone.
            </>
          ) : (
            <>
              Reject the admin request from{" "}
              <span className="font-semibold text-white">{confirm?.acct?.name}</span>? They will not be able
              to sign in. You can approve them later.
            </>
          )}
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
