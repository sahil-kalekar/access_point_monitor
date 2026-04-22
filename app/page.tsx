"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { MetricCard } from "@/components/dashboard/metric-card";
import { AccessPointTable } from "@/components/dashboard/access-point-table";
import { ConnectedDevices } from "@/components/dashboard/connected-devices";
import { SecurityAlerts } from "@/components/dashboard/security-alerts";
import { ThreatHeatmap } from "@/components/dashboard/threat-heatmap";
import { ChartsSection } from "@/components/dashboard/charts";
import { useMockData } from "@/hooks/use-mock-data";
import { Wifi, Users, ShieldX, AlertTriangle, AlertCircle } from "lucide-react";

export default function Home() {
  const { metrics, trafficData, devices, alerts, threatData } = useMockData();

  const metricsData = [
    {
      title: "Access Points Online",
      value: metrics.accessPointsOnline,
      icon: Wifi,
      trend: { value: 0, label: "from last hour" },
    },
    {
      title: "Connected Devices",
      value: metrics.connectedDevices,
      icon: Users,
      trend: { value: 5.2, label: "from last hour" },
    },
    {
      title: "Unauthorized Devices",
      value: metrics.unauthorizedDevices,
      icon: ShieldX,
      trend: { value: -25, label: "from last hour" },
    },
    {
      title: "Failed Login Attempts",
      value: metrics.failedLoginAttempts,
      icon: AlertTriangle,
      trend: { value: 12.5, label: "from last hour" },
    },
    {
      title: "Security Alerts",
      value: metrics.securityAlerts,
      icon: AlertCircle,
      trend: { value: -50, label: "from last hour" },
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400">Real-time monitoring of wireless access points and network security</p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {metricsData.map((metric) => (
            <MetricCard
              key={metric.title}
              title={metric.title}
              value={metric.value}
              icon={metric.icon}
              trend={metric.trend}
            />
          ))}
        </div>

        {/* Access Point Monitoring Table */}
        <AccessPointTable />

        {/* Connected Devices Section */}
        <ConnectedDevices devices={devices} />

        {/* Security Alerts Panel */}
        <SecurityAlerts alerts={alerts} />

        {/* Threat Heatmap */}
        <ThreatHeatmap data={threatData} />

        {/* Charts Section */}
        <ChartsSection trafficData={trafficData} />
      </div>
    </DashboardLayout>
  );
}
