import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { TemperaturePoint } from "@/types/domain";

export function TemperatureChart({ data }: { data: TemperaturePoint[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 14, right: 18, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="#DDE4E8" vertical={false} />
          <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fill: "#667785", fontSize: 12, fontWeight: 700 }} />
          <YAxis domain={[27, 30]} tickLine={false} axisLine={false} tick={{ fill: "#667785", fontSize: 12, fontWeight: 700 }} />
          <Tooltip content={<TemperatureTooltip />} />
          <ReferenceLine y={28} stroke="#D98B17" strokeDasharray="4 4" label={{ value: "기준 28℃", fill: "#D98B17", fontSize: 12, fontWeight: 800 }} />
          {data
            .filter((item) => item.marker)
            .map((item) => (
              <ReferenceLine
                key={`${item.time}-${item.marker}`}
                x={item.time}
                stroke={item.marker === "실패" ? "#C83D3D" : "#1677A6"}
                strokeDasharray="3 3"
                label={{ value: item.marker, fill: item.marker === "실패" ? "#C83D3D" : "#1677A6", fontSize: 12, fontWeight: 800 }}
              />
            ))}
          <Line type="monotone" dataKey="temperature" stroke="#1677A6" strokeWidth={3} dot={{ r: 3, fill: "#1677A6" }} activeDot={{ r: 5, fill: "#C83D3D" }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function TemperatureTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-borderLine bg-white px-3 py-2 shadow-control">
      <p className="text-xs font-bold text-mutedText">{label}</p>
      <p className="mt-1 text-sm font-black text-primaryNavy">수온 {payload[0].value.toFixed(1)}℃</p>
    </div>
  );
}
