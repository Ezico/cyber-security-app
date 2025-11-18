"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { FaMoneyBillWave } from "react-icons/fa";
import AdminDashboardSkeleton from "@/components/AdminDashboardSkeleton";

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/admin/dashboard");
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <AdminDashboardSkeleton />;
  }
  if (!data)
    return <p className="p-6 text-red-500">Failed to load dashboard</p>;

  const { kpis, charts } = data;

  console.log("Dashboard data:", data);

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-semibold">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="main-content">
      <main className="p-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Sales KPI Card */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Monthly Revenue
                </p>
                <h2 className="text-3xl font-bold text-gray-900 mt-1">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                  }).format((kpis.totalSales || 0) / 100)}
                </h2>
                <p
                  className={`text-sm mt-1 ${
                    kpis.salesGrowth >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {kpis.salesGrowth >= 0 ? "↗" : "↘"}
                  {Math.abs(kpis.salesGrowth || 0)}% from last month
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-100">
                <FaMoneyBillWave className="text-green-600 text-2xl" />
              </div>
            </div>
          </div>

          <KpiCard
            title="Total Companies"
            value={kpis?.totalCompanies}
            growth={kpis?.companiesGrowth}
            color="blue"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            }
          />

          <KpiCard
            title="Total Users"
            value={kpis?.totalUsers}
            growth={kpis?.usersGrowth}
            color="green"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            }
          />

          <KpiCard
            title="Completed Assessments"
            value={kpis?.completedAssessments}
            growth={kpis?.assessmentsGrowth}
            color="orange"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-orange-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            }
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Companies Growth Chart */}
          <ChartCard title="Companies Growth Over Time">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={charts?.companiesGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="total"
                  name="Companies"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Users by Company Chart */}
          <ChartCard title="Top Companies by Assessment Count">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={charts?.usersByCompany}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  interval={0}
                  fontSize={12}
                />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar
                  dataKey="count"
                  name="Assessments"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Assessments Over Time Chart */}
        <ChartCard title="Assessments Completed Over Time">
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={charts?.assessmentsOverTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="count"
                name="Completed Assessments"
                stroke="#f97316"
                strokeWidth={3}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </main>
    </div>
  );
}

function formatNumber(value: number): string {
  if (value >= 1000000) {
    return (value / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (value >= 1000) {
    return (value / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return value.toString();
}

function KpiCard({
  title,
  value,
  growth,
  color,
  icon,
}: {
  title: string;
  value: number;
  growth: number;
  color: string;
  icon: React.ReactNode;
}) {
  const colors: any = {
    blue: "bg-blue-100",
    green: "bg-green-100",
    purple: "bg-purple-100",
    orange: "bg-orange-100",
  };

  const isPositive = growth >= 0;

  return (
    <div className="bg-white rounded-lg card-shadow p-6 kpi-card">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg ${colors[color]}`}>{icon}</div>
        <div className="ml-4">
          <h2 className="text-sm font-medium text-gray-600">{title}</h2>
          <p className="text-2xl font-semibold text-gray-900">
            {formatNumber(value)}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex items-center">
          <span
            className={`text-sm font-medium ${
              isPositive ? "text-green-600" : "text-red-600"
            }`}
          >
            {isPositive ? "▲" : "▼"} {Math.abs(growth).toFixed(1)}%
          </span>
          <span className="text-sm text-gray-500 ml-2">from last month</span>
        </div>
      </div>
    </div>
  );
}

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-lg card-shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">{title}</h2>
      {children}
    </div>
  );
}
