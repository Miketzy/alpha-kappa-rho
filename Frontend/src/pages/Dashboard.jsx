import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  CalendarDays,
  Wallet,
  ArrowRight,
  Megaphone,
  UserPlus,
  CalendarPlus,
  Banknote,
} from "lucide-react";
import StatCard from "../components/ui/StatCard";
import Badge from "../components/ui/Badge";
import { DuesAreaChart, MembersLineChart, AttendanceBarChart, StatusDonut } from "../components/charts";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { monthlyTrends, attendanceByEvent, activityFeed, ORG } from "../data/seed";
import { peso, formatDate } from "../lib/format";
import { chart } from "../lib/theme";

const activityIcon = {
  finance: Banknote,
  announcement: Megaphone,
  event: CalendarPlus,
  member: UserPlus,
};

export default function Dashboard() {
  const { members, events, finances } = useData();
  const { user } = useAuth();

  const activeCount = members.filter((m) => m.status === "active").length;
  const pendingCount = members.filter((m) => m.status === "pending").length;
  const upcoming = events
    .filter((e) => e.status === "upcoming")
    .sort((a, b) => a.date.localeCompare(b.date));
  const totalIncome = finances
    .filter((f) => f.type === "income")
    .reduce((s, f) => s + f.amount, 0);
  const totalExpense = finances
    .filter((f) => f.type === "expense")
    .reduce((s, f) => s + f.amount, 0);
  const balance = totalIncome - totalExpense;

  const statusData = [
    { name: "active", value: members.filter((m) => m.status === "active").length, color: chart.series[2] },
    { name: "pending", value: pendingCount, color: chart.series[3] },
    { name: "alumni", value: members.filter((m) => m.status === "alumni").length, color: chart.series[0] },
    { name: "inactive", value: members.filter((m) => m.status === "inactive").length, color: chart.textMuted },
    { name: "suspended", value: members.filter((m) => m.status === "suspended").length, color: chart.series[7] },
  ].filter((d) => d.value > 0);

  const quickActions = [
    { to: "/members", label: "Add Member", icon: UserPlus },
    { to: "/events", label: "New Event", icon: CalendarPlus },
    { to: "/announcements", label: "Post News", icon: Megaphone },
    { to: "/finances", label: "Record Payment", icon: Banknote },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-col gap-4 rounded-xl border border-akr-500/20 bg-gradient-to-br from-akr-500/10 to-transparent p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Mabuhay, {user?.name?.split(" ")[0]}! 👑
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Here's what's happening with the {ORG.council} today.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {quickActions.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className="btn-ghost text-xs">
              <Icon size={15} /> {label}
            </Link>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Members" value={members.length} icon={Users} delta="+1 this month" hint="vs. last month" />
        <StatCard label="Active Brods" value={activeCount} icon={UserCheck} delta={`${Math.round((activeCount / members.length) * 100)}%`} hint="of roster" />
        <StatCard label="Upcoming Events" value={upcoming.length} icon={CalendarDays} hint="next 60 days" />
        <StatCard
          label="Chapter Balance"
          value={peso(balance)}
          icon={Wallet}
          delta={peso(totalIncome)}
          deltaType={balance >= 0 ? "up" : "down"}
          hint="total income"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-white">Dues Collection</h2>
              <p className="text-xs text-zinc-500">Monthly, last 8 months</p>
            </div>
            <span className="text-sm font-semibold text-akr-400">{peso(monthlyTrends.reduce((s, m) => s + m.dues, 0))}</span>
          </div>
          <DuesAreaChart data={monthlyTrends} />
        </div>

        <div className="card p-5">
          <h2 className="mb-4 font-semibold text-white">Member Status</h2>
          <StatusDonut data={statusData} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-4 font-semibold text-white">Membership Growth</h2>
          <MembersLineChart data={monthlyTrends} />
        </div>
        <div className="card p-5">
          <h2 className="mb-1 font-semibold text-white">Event Attendance</h2>
          <p className="mb-3 text-xs text-zinc-500">Attendance rate by recent event</p>
          <AttendanceBarChart data={attendanceByEvent} />
        </div>
      </div>

      {/* Activity + upcoming */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h2 className="mb-4 font-semibold text-white">Recent Activity</h2>
          <ul className="space-y-1">
            {activityFeed.map((a) => {
              const Icon = activityIcon[a.kind] || Megaphone;
              return (
                <li key={a.id} className="flex items-start gap-3 rounded-lg px-2 py-2.5 hover:bg-ink-750/60">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink-750 text-akr-400">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-zinc-300">
                      <span className="font-semibold text-white">{a.actor}</span> {a.action}{" "}
                      <span className="font-medium text-akr-300">{a.target}</span>
                    </p>
                    <p className="text-xs text-zinc-500">{a.time}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-white">Upcoming Events</h2>
            <Link to="/events" className="flex items-center gap-1 text-xs text-akr-400 hover:text-akr-300">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <ul className="space-y-3">
            {upcoming.slice(0, 4).map((e) => (
              <li key={e.id} className="rounded-lg border border-ink-700/60 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium text-zinc-100">{e.title}</p>
                  <Badge status={e.status} />
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  {formatDate(e.date)} · {e.venue}
                </p>
              </li>
            ))}
            {upcoming.length === 0 && <p className="text-sm text-zinc-500">No upcoming events.</p>}
          </ul>
        </div>
      </div>
    </div>
  );
}
