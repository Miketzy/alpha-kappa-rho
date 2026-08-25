import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({ label, value, icon: Icon, delta, deltaType = "up", hint }) {
  return (
    <div className="card p-5 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-white tabular-nums">{value}</p>
        </div>
        {Icon && (
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-akr-500/10 text-akr-400 ring-1 ring-inset ring-akr-500/20">
            <Icon size={20} strokeWidth={2} />
          </div>
        )}
      </div>
      {(delta || hint) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {delta && (
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                deltaType === "up" ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {deltaType === "up" ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              {delta}
            </span>
          )}
          {hint && <span className="text-zinc-500">{hint}</span>}
        </div>
      )}
    </div>
  );
}
