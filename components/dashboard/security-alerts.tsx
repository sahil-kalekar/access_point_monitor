"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertTriangle,
  Shield,
  Wifi,
  UserX,
  Zap,
  Clock,
  Search,
  Download,
} from "lucide-react";
import { useState } from "react";

interface SecurityAlert {
  id: string;
  type: "rogue_ap" | "suspicious_login" | "deauth_attack" | "unauthorized_device" | "weak_signal" | "anomaly";
  severity: "critical" | "high" | "medium" | "low";
  title: string;
  description: string;
  affectedDevice?: string;
  affectedAP?: string;
  timestamp: string;
  status: "active" | "investigating" | "resolved";
}

interface SecurityAlertsProps {
  alerts: SecurityAlert[];
}

function getAlertIcon(type: SecurityAlert["type"]) {
  switch (type) {
    case "rogue_ap":
      return <Wifi className="h-4 w-4" />;
    case "suspicious_login":
      return <UserX className="h-4 w-4" />;
    case "deauth_attack":
      return <Zap className="h-4 w-4" />;
    case "unauthorized_device":
      return <Shield className="h-4 w-4" />;
    case "weak_signal":
      return <Wifi className="h-4 w-4" />;
    case "anomaly":
      return <AlertTriangle className="h-4 w-4" />;
    default:
      return <AlertTriangle className="h-4 w-4" />;
  }
}

function getSeverityBadge(severity: SecurityAlert["severity"]) {
  switch (severity) {
    case "critical":
      return <Badge className="bg-red-500 text-white border-red-600">Critical</Badge>;
    case "high":
      return <Badge className="bg-orange-600 text-white border-orange-700">High</Badge>;
    case "medium":
      return <Badge className="bg-yellow-600 text-white border-yellow-700">Medium</Badge>;
    case "low":
      return <Badge className="bg-blue-600 text-white border-blue-700">Low</Badge>;
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
}

function getStatusBadge(status: SecurityAlert["status"]) {
  switch (status) {
    case "active":
      return <Badge className="bg-red-500 text-white border-red-600">Active</Badge>;
    case "investigating":
      return <Badge className="bg-blue-600 text-white border-blue-700">Investigating</Badge>;
    case "resolved":
      return <Badge className="bg-green-600 text-white border-green-700">Resolved</Badge>;
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
}

export function SecurityAlerts({ alerts }: SecurityAlertsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Filter alerts based on search and filters
  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === "all" || alert.severity === severityFilter;
    const matchesStatus = statusFilter === "all" || alert.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const activeAlerts = filteredAlerts.filter(alert => alert.status !== "resolved");
  const criticalAlerts = activeAlerts.filter(alert => alert.severity === "critical");

  const exportToCSV = () => {
    const headers = ["ID", "Type", "Severity", "Title", "Description", "Affected Device/AP", "Timestamp", "Status"];
    const csvData = filteredAlerts.map(alert => [
      alert.id,
      alert.type,
      alert.severity,
      alert.title,
      alert.description,
      alert.affectedDevice || alert.affectedAP || "",
      alert.timestamp,
      alert.status
    ]);

    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `security-alerts-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-red-400" />
            <span className="text-white">Security Alerts</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-red-400 border-red-400">
              {criticalAlerts.length} Critical
            </Badge>
            <Badge variant="outline" className="text-slate-300 border-slate-600">
              {activeAlerts.length} Active
            </Badge>
            <Button
              onClick={exportToCSV}
              variant="outline"
              size="sm"
              className="bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600"
            >
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </CardTitle>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              placeholder="Search alerts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
            />
          </div>
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-full sm:w-32 bg-slate-700 border-slate-600 text-white">
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="all" className="text-white hover:bg-slate-600">All</SelectItem>
              <SelectItem value="critical" className="text-white hover:bg-slate-600">Critical</SelectItem>
              <SelectItem value="high" className="text-white hover:bg-slate-600">High</SelectItem>
              <SelectItem value="medium" className="text-white hover:bg-slate-600">Medium</SelectItem>
              <SelectItem value="low" className="text-white hover:bg-slate-600">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-32 bg-slate-700 border-slate-600 text-white">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="all" className="text-white hover:bg-slate-600">All</SelectItem>
              <SelectItem value="active" className="text-white hover:bg-slate-600">Active</SelectItem>
              <SelectItem value="investigating" className="text-white hover:bg-slate-600">Investigating</SelectItem>
              <SelectItem value="resolved" className="text-white hover:bg-slate-600">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {filteredAlerts.map((alert) => (
          <Alert
            key={alert.id}
            className={`border-l-4 ${
              alert.severity === "critical"
                ? "border-l-red-500 bg-red-950/30"
                : alert.severity === "high"
                ? "border-l-orange-500 bg-orange-950/30"
                : alert.severity === "medium"
                ? "border-l-yellow-500 bg-yellow-950/30"
                : "border-l-blue-500 bg-blue-950/30"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                {getAlertIcon(alert.type)}
                <div className="flex-1">
                  <AlertTitle className="flex items-center gap-2 mb-1">
                    {alert.title}
                    {getSeverityBadge(alert.severity)}
                  </AlertTitle>
                  <AlertDescription className="mb-2 text-slate-300">
                    {alert.description}
                  </AlertDescription>
                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    {(alert.affectedDevice || alert.affectedAP) && (
                      <span>
                        Affected: {alert.affectedDevice || alert.affectedAP}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {alert.timestamp}
                    </span>
                    {getStatusBadge(alert.status)}
                  </div>
                </div>
              </div>
            </div>
          </Alert>
        ))}
      </CardContent>
    </Card>
  );
}