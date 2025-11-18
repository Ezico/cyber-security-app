"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface AssessmentChartProps {
  data: Array<{ month: string; count: number }>;
}

export default function AssessmentChart({ data }: AssessmentChartProps) {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            angle={-45}
            textAnchor="end"
            height={80}
            interval={0}
          />
          <YAxis />
          <Tooltip
            formatter={(value) => [`${value} assessments`, "Count"]}
            labelFormatter={(label) => `Month: ${label}`}
          />
          <Bar
            dataKey="count"
            fill="#0C1E56"
            radius={[4, 4, 0, 0]}
            name="Assessments"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
