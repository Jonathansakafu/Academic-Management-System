"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function SimpleBarChart({
  data,
  color = "#1B2A4A",
  unit = "",
}: {
  data: { label: string; value: number }[];
  color?: string;
  unit?: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2B2F3814" />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: "#2B2F3899" }}
          axisLine={{ stroke: "#2B2F3822" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#2B2F3899" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          formatter={(value: number) => [`${value}${unit}`, ""]}
          contentStyle={{
            borderRadius: 8,
            border: "1px solid #2B2F3822",
            fontSize: 12,
            fontFamily: "var(--font-inter)",
          }}
        />
        <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
