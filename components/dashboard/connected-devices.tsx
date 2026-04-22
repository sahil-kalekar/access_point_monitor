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
import { Laptop, Smartphone, Monitor, Wifi, AlertTriangle, Search } from "lucide-react";
import { useState } from "react";

interface ConnectedDevice {
  id: string;
  macAddress: string;
  ipAddress: string;
  hostname: string;
  deviceType: "laptop" | "smartphone" | "desktop" | "iot" | "unknown";
  authorized: boolean;
  connectedAP: string;
  lastSeen: string;
  signalStrength: number;
}

interface ConnectedDevicesProps {
  devices: ConnectedDevice[];
}

function getDeviceIcon(deviceType: ConnectedDevice["deviceType"]) {
  switch (deviceType) {
    case "laptop":
      return <Laptop className="h-4 w-4" />;
    case "smartphone":
      return <Smartphone className="h-4 w-4" />;
    case "desktop":
      return <Monitor className="h-4 w-4" />;
    case "iot":
      return <Wifi className="h-4 w-4" />;
    default:
      return <AlertTriangle className="h-4 w-4" />;
  }
}

function getAuthorizationBadge(authorized: boolean) {
  if (authorized) {
    return <Badge className="bg-green-600 text-white border-green-700">Authorized</Badge>;
  }
  return <Badge className="bg-red-600 text-white border-red-700 flex items-center gap-1">
    <AlertTriangle className="h-3 w-3" />
    Unauthorized
  </Badge>;
}

function getSignalStrengthColor(strength: number) {
  if (strength >= 80) return "text-green-400";
  if (strength >= 60) return "text-yellow-400";
  return "text-red-400";
}

export function ConnectedDevices({ devices }: ConnectedDevicesProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [authFilter, setAuthFilter] = useState<string>("all");
  const [deviceTypeFilter, setDeviceTypeFilter] = useState<string>("all");

  // Filter devices based on search and filters
  const filteredDevices = devices.filter((device) => {
    const matchesSearch = device.hostname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         device.macAddress.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAuth = authFilter === "all" ||
                       (authFilter === "authorized" && device.authorized) ||
                       (authFilter === "unauthorized" && !device.authorized);
    const matchesType = deviceTypeFilter === "all" || device.deviceType === deviceTypeFilter;
    return matchesSearch && matchesAuth && matchesType;
  });

  const authorizedDevices = filteredDevices.filter(d => d.authorized);
  const unauthorizedDevices = filteredDevices.filter(d => !d.authorized);

  return (
    <div className="space-y-6">
      {/* Authorized Devices */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Wifi className="h-5 w-5 text-green-400" />
            Authorized Devices ({authorizedDevices.length})
          </CardTitle>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="Search by hostname or MAC..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            <Select value={authFilter} onValueChange={setAuthFilter}>
              <SelectTrigger className="w-full sm:w-40 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Authorization" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all" className="text-white hover:bg-slate-600">All</SelectItem>
                <SelectItem value="authorized" className="text-white hover:bg-slate-600">Authorized</SelectItem>
                <SelectItem value="unauthorized" className="text-white hover:bg-slate-600">Unauthorized</SelectItem>
              </SelectContent>
            </Select>
            <Select value={deviceTypeFilter} onValueChange={setDeviceTypeFilter}>
              <SelectTrigger className="w-full sm:w-40 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Device Type" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all" className="text-white hover:bg-slate-600">All Types</SelectItem>
                <SelectItem value="laptop" className="text-white hover:bg-slate-600">Laptop</SelectItem>
                <SelectItem value="smartphone" className="text-white hover:bg-slate-600">Smartphone</SelectItem>
                <SelectItem value="desktop" className="text-white hover:bg-slate-600">Desktop</SelectItem>
                <SelectItem value="iot" className="text-white hover:bg-slate-600">IoT</SelectItem>
                <SelectItem value="unknown" className="text-white hover:bg-slate-600">Unknown</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device</TableHead>
                <TableHead>MAC Address</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Connected AP</TableHead>
                <TableHead>Signal</TableHead>
                <TableHead>Last Seen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {authorizedDevices.map((device) => (
                <TableRow key={device.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getDeviceIcon(device.deviceType)}
                      <span className="font-medium">{device.hostname}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{device.macAddress}</TableCell>
                  <TableCell className="font-mono text-sm">{device.ipAddress}</TableCell>
                  <TableCell>{device.connectedAP}</TableCell>
                  <TableCell>
                    <span className={`font-medium ${getSignalStrengthColor(device.signalStrength)}`}>
                      {device.signalStrength}%
                    </span>
                  </TableCell>
                  <TableCell className="text-slate-500">{device.lastSeen}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Unauthorized Devices */}
      {unauthorizedDevices.length > 0 && (
        <Card className="border-red-500/50 bg-red-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-400">
              <AlertTriangle className="h-5 w-5" />
              Unauthorized Devices ({unauthorizedDevices.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Device</TableHead>
                  <TableHead>MAC Address</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Connected AP</TableHead>
                  <TableHead>Signal</TableHead>
                  <TableHead>Last Seen</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {unauthorizedDevices.map((device) => (
                  <TableRow key={device.id} className="bg-red-50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getDeviceIcon(device.deviceType)}
                        <span className="font-medium">{device.hostname}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{device.macAddress}</TableCell>
                    <TableCell className="font-mono text-sm">{device.ipAddress}</TableCell>
                    <TableCell>{device.connectedAP}</TableCell>
                    <TableCell>
                      <span className={`font-medium ${getSignalStrengthColor(device.signalStrength)}`}>
                        {device.signalStrength}%
                      </span>
                    </TableCell>
                    <TableCell className="text-slate-500">{device.lastSeen}</TableCell>
                    <TableCell>{getAuthorizationBadge(device.authorized)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}