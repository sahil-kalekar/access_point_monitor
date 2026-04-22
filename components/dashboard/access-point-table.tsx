"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { useState } from "react";

interface AccessPoint {
  id: string;
  name: string;
  ipAddress: string;
  status: "online" | "offline" | "warning";
  connectedUsers: number;
  signalStrength: number; // percentage
  securityType: string;
}

const mockAccessPoints: AccessPoint[] = [
  {
    id: "1",
    name: "AP-Floor1-Main",
    ipAddress: "192.168.1.10",
    status: "online",
    connectedUsers: 23,
    signalStrength: 85,
    securityType: "WPA3-Enterprise",
  },
  {
    id: "2",
    name: "AP-Floor2-Conference",
    ipAddress: "192.168.1.11",
    status: "online",
    connectedUsers: 18,
    signalStrength: 92,
    securityType: "WPA3-Enterprise",
  },
  {
    id: "3",
    name: "AP-Lab-Research",
    ipAddress: "192.168.1.12",
    status: "warning",
    connectedUsers: 31,
    signalStrength: 67,
    securityType: "WPA2-Enterprise",
  },
  {
    id: "4",
    name: "AP-Cafeteria",
    ipAddress: "192.168.1.13",
    status: "online",
    connectedUsers: 45,
    signalStrength: 78,
    securityType: "WPA3-Personal",
  },
  {
    id: "5",
    name: "AP-Library",
    ipAddress: "192.168.1.14",
    status: "offline",
    connectedUsers: 0,
    signalStrength: 0,
    securityType: "WPA3-Enterprise",
  },
  {
    id: "6",
    name: "AP-Gym",
    ipAddress: "192.168.1.15",
    status: "online",
    connectedUsers: 12,
    signalStrength: 71,
    securityType: "WPA2-Personal",
  },
];

function getStatusBadge(status: AccessPoint["status"]) {
  switch (status) {
    case "online":
      return <Badge variant="default" className="bg-green-100 text-green-800">Online</Badge>;
    case "offline":
      return <Badge variant="destructive">Offline</Badge>;
    case "warning":
      return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Warning</Badge>;
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
}

function getSignalStrengthColor(strength: number) {
  if (strength >= 80) return "text-green-400";
  if (strength >= 60) return "text-yellow-400";
  return "text-red-400";
}

export function AccessPointTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Mock data - in real app this would come from props
  const mockAccessPoints: AccessPoint[] = [
    {
      id: "1",
      name: "AP-Floor1-Main",
      ipAddress: "192.168.1.10",
      status: "online",
      connectedUsers: 23,
      signalStrength: 85,
      securityType: "WPA3-Enterprise",
    },
    {
      id: "2",
      name: "AP-Floor2-Conference",
      ipAddress: "192.168.1.11",
      status: "online",
      connectedUsers: 18,
      signalStrength: 92,
      securityType: "WPA3-Enterprise",
    },
    {
      id: "3",
      name: "AP-Lab-Research",
      ipAddress: "192.168.1.12",
      status: "warning",
      connectedUsers: 31,
      signalStrength: 67,
      securityType: "WPA2-Enterprise",
    },
    {
      id: "4",
      name: "AP-Cafeteria",
      ipAddress: "192.168.1.13",
      status: "online",
      connectedUsers: 45,
      signalStrength: 78,
      securityType: "WPA3-Personal",
    },
    {
      id: "5",
      name: "AP-Library",
      ipAddress: "192.168.1.14",
      status: "offline",
      connectedUsers: 0,
      signalStrength: 0,
      securityType: "WPA3-Enterprise",
    },
    {
      id: "6",
      name: "AP-Gym",
      ipAddress: "192.168.1.15",
      status: "online",
      connectedUsers: 12,
      signalStrength: 71,
      securityType: "WPA2-Personal",
    },
  ];

  // Filter access points based on search and status
  const filteredAccessPoints = mockAccessPoints.filter((ap) => {
    const matchesSearch = ap.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ap.ipAddress.includes(searchTerm);
    const matchesStatus = statusFilter === "all" || ap.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Access Point Monitoring</CardTitle>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              placeholder="Search by name or IP address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48 bg-slate-700 border-slate-600 text-white">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="all" className="text-white hover:bg-slate-600">All Status</SelectItem>
              <SelectItem value="online" className="text-white hover:bg-slate-600">Online</SelectItem>
              <SelectItem value="offline" className="text-white hover:bg-slate-600">Offline</SelectItem>
              <SelectItem value="warning" className="text-white hover:bg-slate-600">Warning</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>AP Name</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Connected Users</TableHead>
              <TableHead>Signal Strength</TableHead>
              <TableHead>Security Type</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAccessPoints.map((ap) => (
              <TableRow key={ap.id}>
                <TableCell className="font-medium">{ap.name}</TableCell>
                <TableCell>{ap.ipAddress}</TableCell>
                <TableCell>{getStatusBadge(ap.status)}</TableCell>
                <TableCell>{ap.connectedUsers}</TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${ap.signalStrength}%` }}
                      />
                    </div>
                    <span className={`text-sm font-medium ${getSignalStrengthColor(ap.signalStrength)}`}>
                      {ap.signalStrength}%
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{ap.securityType}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}