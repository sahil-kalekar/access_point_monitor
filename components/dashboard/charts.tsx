"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, BarChart3, PieChart as PieChartIcon } from "lucide-react";

interface TrafficDataPoint {
  time: string;
  traffic: number;
  uploads: number;
  downloads: number;
}

interface ChartsSectionProps {
  trafficData: TrafficDataPoint[];
}

// Mock data for devices per AP
const devicesPerAPData = [
  { ap: "Floor1-Main", devices: 23, maxCapacity: 50 },
  { ap: "Floor2-Conf", devices: 18, maxCapacity: 40 },
  { ap: "Lab-Research", devices: 31, maxCapacity: 35 },
  { ap: "Cafeteria", devices: 45, maxCapacity: 60 },
  { ap: "Library", devices: 0, maxCapacity: 30 },
  { ap: "Gym", devices: 12, maxCapacity: 25 },
];

// Mock data for threat distribution
const threatData = [
  { name: "Rogue APs", value: 3, color: "#ef4444" },
  { name: "Suspicious Logins", value: 8, color: "#f97316" },
  { name: "Deauth Attacks", value: 5, color: "#eab308" },
  { name: "Unauthorized Devices", value: 12, color: "#22c55e" },
  { name: "Signal Anomalies", value: 15, color: "#3b82f6" },
  { name: "Other", value: 4, color: "#8b5cf6" },
];

const COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6"];

export function NetworkTrafficChart({ trafficData }: { trafficData: TrafficDataPoint[] }) {
  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Activity className="h-5 w-5" />
          Network Traffic (Last 24 Hours)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trafficData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="time" stroke="#94a3b8" style={{ fontSize: "12px" }} />
            <YAxis stroke="#94a3b8" style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "6px" }}
              labelStyle={{ color: "#e2e8f0" }}
              formatter={(value, name) => [
                `${value} MB/s`,
                name === "traffic" ? "Total Traffic" : name === "uploads" ? "Uploads" : "Downloads"
              ]}
            />
            <Line
              type="monotone"
              dataKey="downloads"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", r: 4 }}
              activeDot={{ r: 6 }}
              name="downloads"
            />
            <Line
              type="monotone"
              dataKey="uploads"
              stroke="#ef4444"
              strokeWidth={2}
              dot={{ fill: "#ef4444", r: 4 }}
              activeDot={{ r: 6 }}
              name="uploads"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function DevicesPerAPChart() {
  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <BarChart3 className="h-5 w-5" />
          Devices per Access Point
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={devicesPerAPData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="ap" stroke="#94a3b8" style={{ fontSize: "12px" }} />
            <YAxis stroke="#94a3b8" style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "6px" }}
              labelStyle={{ color: "#e2e8f0" }}
              formatter={(value, name) => [
                name === "devices" ? `${value} devices` : `${value} max capacity`,
                name === "devices" ? "Connected Devices" : "Max Capacity"
              ]}
            />
            <Bar dataKey="devices" fill="#3b82f6" name="devices" radius={[4, 4, 0, 0]} />
            <Bar dataKey="maxCapacity" fill="#64748b" name="maxCapacity" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function ThreatDistributionChart() {
  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <PieChartIcon className="h-5 w-5" />
          Threat Distribution (Last 7 Days)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={threatData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name} (${value})`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {threatData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "6px", color: "#e2e8f0" }}
              labelStyle={{ color: "#e2e8f0" }}
              formatter={(value) => [`${value} incidents`, "Count"]} 
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function ChartsSection({ trafficData }: ChartsSectionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="lg:col-span-2">
        <NetworkTrafficChart trafficData={trafficData} />
      </div>
      <DevicesPerAPChart />
      <ThreatDistributionChart />
    </div>
  );
}