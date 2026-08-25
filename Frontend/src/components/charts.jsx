import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { chart } from "../lib/theme";
import { peso } from "../lib/format";

// Themed tooltip shared by all charts.
function ChartTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-ink-700 bg-ink-850 px-3 py-2 shadow-card">
      {label != null && <p className="mb-1 text-xs font-medium text-zinc-400">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} className="flex items-center gap-2 text-sm font-semibold text-white">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: p.color || p.fill }} />
          {p.name}: {formatter ? formatter(p.value) : p.value}
        </p>
      ))}
    </div>
  );
}

const axisProps = {
  tick: { fill: chart.textMuted, fontSize: 12 },
  axisLine: { stroke: chart.axis },
  tickLine: false,
};

export function DuesAreaChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
        <defs>
          <linearGradient id="duesFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chart.brand} stopOpacity={0.35} />
            <stop offset="100%" stopColor={chart.brand} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={chart.grid} strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" {...axisProps} />
        <YAxis {...axisProps} tickFormatter={(v) => `₱${v / 1000}k`} width={48} />
        <Tooltip content={<ChartTooltip formatter={peso} />} cursor={{ stroke: chart.axis }} />
        <Area
          type="monotone"
          dataKey="dues"
          name="Dues collected"
          stroke={chart.brand}
          strokeWidth={2}
          fill="url(#duesFill)"
          dot={false}
          activeDot={{ r: 4, fill: chart.brand, stroke: chart.surface, strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function MembersLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid stroke={chart.grid} strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" {...axisProps} />
        <YAxis {...axisProps} width={36} domain={[0, "dataMax + 3"]} />
        <Tooltip content={<ChartTooltip />} cursor={{ stroke: chart.axis }} />
        <Line
          type="monotone"
          dataKey="members"
          name="Total members"
          stroke={chart.series[0]}
          strokeWidth={2}
          dot={{ r: 3, fill: chart.series[0] }}
          activeDot={{ r: 5, fill: chart.series[0], stroke: chart.surface, strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function AttendanceBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid stroke={chart.grid} strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="event" {...axisProps} interval={0} />
        <YAxis {...axisProps} width={36} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
        <Tooltip
          content={<ChartTooltip formatter={(v) => `${v}%`} />}
          cursor={{ fill: "rgba(255,255,255,0.04)" }}
        />
        <Bar dataKey="rate" name="Attendance" fill={chart.series[2]} radius={[4, 4, 0, 0]} maxBarSize={44} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function StatusDonut({ data }) {
  // data: [{ name, value, color }]
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <div className="relative">
        <ResponsiveContainer width={180} height={180}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={2}
              stroke={chart.surface}
              strokeWidth={2}
            >
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-white tabular-nums">{total}</span>
          <span className="text-xs text-zinc-500">Total</span>
        </div>
      </div>
      <ul className="flex-1 space-y-2">
        {data.map((d) => (
          <li key={d.name} className="flex items-center gap-2.5 text-sm">
            <span className="h-3 w-3 rounded-sm" style={{ background: d.color }} />
            <span className="capitalize text-zinc-300">{d.name}</span>
            <span className="ml-auto font-semibold text-white tabular-nums">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
