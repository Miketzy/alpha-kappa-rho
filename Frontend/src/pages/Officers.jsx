import { Award, Mail, Phone, Crown } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Avatar from "../components/ui/Avatar";
import { useData } from "../context/DataContext";

// Council hierarchy — top to bottom.
const ORDER = [
  "Grand Chancellor",
  "Vice Grand Chancellor",
  "Secretary",
  "Treasurer",
  "Auditor",
  "P.R.O.",
  "Sergeant-at-Arms",
  "Adviser",
];

export default function Officers() {
  const { members } = useData();

  const officers = members
    .filter((m) => ORDER.includes(m.position))
    .sort((a, b) => ORDER.indexOf(a.position) - ORDER.indexOf(b.position));

  const head = officers.find((m) => m.position === "Grand Chancellor");
  const rest = officers.filter((m) => m.position !== "Grand Chancellor" && m.position !== "Adviser");
  const advisers = officers.filter((m) => m.position === "Adviser");

  return (
    <div>
      <PageHeader title="Officers & Council" subtitle="Elected leadership of the Davao Ground Council" />

      {/* Grand Chancellor — highlighted */}
      {head && (
        <div className="mb-6 overflow-hidden rounded-xl border border-akr-500/30 bg-gradient-to-br from-akr-500/10 via-ink-800 to-ink-800 p-6">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="relative">
              <Avatar name={head.name} size={80} />
              <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-akr-500 text-ink-950 ring-4 ring-ink-800">
                <Crown size={16} />
              </span>
            </div>
            <div className="flex-1">
              <span className="chip bg-akr-500/15 text-akr-300 ring-1 ring-inset ring-akr-500/30">Highest Office</span>
              <h2 className="mt-2 text-xl font-bold text-white">{head.name}</h2>
              <p className="text-akr-400">{head.position}</p>
              <p className="mt-1 text-sm text-zinc-400">"{head.alias}" · Batch {head.batch} · {head.course}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-4 text-sm text-zinc-400 sm:justify-start">
                <span className="flex items-center gap-1.5"><Mail size={14} className="text-akr-400" /> {head.email}</span>
                <span className="flex items-center gap-1.5"><Phone size={14} className="text-akr-400" /> {head.phone}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Other officers */}
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">
        <Award size={15} className="text-akr-400" /> Executive Officers
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((m) => (
          <div key={m.id} className="card p-5 animate-fade-in">
            <div className="flex items-center gap-4">
              <Avatar name={m.name} size={56} />
              <div className="min-w-0">
                <p className="font-semibold text-akr-400">{m.position}</p>
                <p className="truncate font-medium text-white">{m.name}</p>
                <p className="truncate text-xs text-zinc-500">Batch {m.batch}</p>
              </div>
            </div>
            <div className="mt-4 space-y-1.5 border-t border-ink-700/60 pt-3 text-xs text-zinc-400">
              <p className="flex items-center gap-2"><Mail size={12} /> {m.email}</p>
              <p className="flex items-center gap-2"><Phone size={12} /> {m.phone}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Advisers */}
      {advisers.length > 0 && (
        <>
          <h3 className="mb-3 mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">
            <Award size={15} className="text-akr-400" /> Board of Advisers
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {advisers.map((m) => (
              <div key={m.id} className="card p-5">
                <div className="flex items-center gap-4">
                  <Avatar name={m.name} size={56} />
                  <div className="min-w-0">
                    <p className="font-semibold text-sky-400">{m.position}</p>
                    <p className="truncate font-medium text-white">{m.name}</p>
                    <p className="truncate text-xs text-zinc-500">Batch {m.batch} · {m.course}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
