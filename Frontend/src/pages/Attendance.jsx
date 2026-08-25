import { useMemo, useState } from "react";
import { ClipboardCheck, Check, X, Minus } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Avatar from "../components/ui/Avatar";
import StatCard from "../components/ui/StatCard";
import { useData } from "../context/DataContext";
import { formatDate } from "../lib/format";

// Attendance is tracked locally per selected event (not persisted to seed).
const nextState = { present: "absent", absent: "excused", excused: "present" };

const stateStyle = {
  present: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
  absent: "bg-red-500/15 text-red-300 ring-red-500/30",
  excused: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
};
const stateIcon = { present: Check, absent: X, excused: Minus };

export default function Attendance() {
  const { members, events } = useData();
  const trackable = events.filter((e) => e.status !== "cancelled");
  const [eventId, setEventId] = useState(trackable[0]?.id || "");
  const roster = members.filter((m) => ["active", "pending"].includes(m.status));

  // Local attendance map: { [eventId]: { [memberId]: state } }
  const [records, setRecords] = useState({});

  const current = useMemo(() => records[eventId] || {}, [records, eventId]);
  const selectedEvent = events.find((e) => e.id === eventId);

  function toggle(memberId) {
    setRecords((r) => {
      const ev = { ...(r[eventId] || {}) };
      ev[memberId] = nextState[ev[memberId] || "absent"];
      return { ...r, [eventId]: ev };
    });
  }
  function markAll(state) {
    setRecords((r) => ({
      ...r,
      [eventId]: roster.reduce((acc, m) => ({ ...acc, [m.id]: state }), {}),
    }));
  }

  const stats = useMemo(() => {
    const s = { present: 0, absent: 0, excused: 0 };
    roster.forEach((m) => {
      s[current[m.id] || "absent"]++;
    });
    return s;
  }, [current, roster]);

  const rate = roster.length ? Math.round((stats.present / roster.length) * 100) : 0;

  return (
    <div>
      <PageHeader title="Attendance" subtitle="Mark and track member attendance per event">
        <select className="input w-auto" value={eventId} onChange={(e) => setEventId(e.target.value)}>
          {trackable.map((e) => (
            <option key={e.id} value={e.id}>{e.title}</option>
          ))}
        </select>
      </PageHeader>

      {selectedEvent && (
        <p className="mb-4 text-sm text-zinc-500">
          {formatDate(selectedEvent.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })} · {selectedEvent.venue}
        </p>
      )}

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Attendance Rate" value={`${rate}%`} icon={ClipboardCheck} />
        <StatCard label="Present" value={stats.present} icon={Check} />
        <StatCard label="Absent" value={stats.absent} icon={X} />
        <StatCard label="Excused" value={stats.excused} icon={Minus} />
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <button onClick={() => markAll("present")} className="btn-ghost text-xs"><Check size={14} /> Mark all present</button>
        <button onClick={() => markAll("absent")} className="btn-ghost text-xs"><X size={14} /> Reset to absent</button>
        <span className="ml-auto self-center text-xs text-zinc-500">Tap a status to cycle present → absent → excused</span>
      </div>

      <div className="card divide-y divide-ink-700/50">
        {roster.map((m) => {
          const state = current[m.id] || "absent";
          const Icon = stateIcon[state];
          return (
            <div key={m.id} className="flex items-center gap-3 px-4 py-3">
              <Avatar name={m.name} size={40} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-white">{m.name}</p>
                <p className="truncate text-xs text-zinc-500">"{m.alias}" · {m.position}</p>
              </div>
              <button
                onClick={() => toggle(m.id)}
                className={`chip capitalize ring-1 ring-inset transition ${stateStyle[state]}`}
              >
                <Icon size={13} /> {state}
              </button>
            </div>
          );
        })}
        {roster.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <ClipboardCheck size={32} className="text-zinc-600" />
            <p className="text-sm text-zinc-500">No active members to track.</p>
          </div>
        )}
      </div>
    </div>
  );
}
