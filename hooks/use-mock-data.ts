"use client";

import { useState, useEffect } from "react";

// Mock data interfaces
interface MetricData {
  accessPointsOnline: number;
  connectedDevices: number;
  unauthorizedDevices: number;
  failedLoginAttempts: number;
  securityAlerts: number;
}

interface TrafficDataPoint {
  time: string;
  traffic: number;
  uploads: number;
  downloads: number;
}

interface DeviceData {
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

interface AlertData {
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

interface ThreatData {
  id: string;
  name: string;
  threatLevel: number;
  devices: number;
  alerts: number;
  location: string;
}

// Initial mock data
const initialMetrics: MetricData = {
  accessPointsOnline: 12,
  connectedDevices: 247,
  unauthorizedDevices: 3,
  failedLoginAttempts: 8,
  securityAlerts: 2,
};

const initialTrafficData: TrafficDataPoint[] = [
  { time: "00:00", traffic: 120, uploads: 45, downloads: 75 },
  { time: "04:00", traffic: 80, uploads: 30, downloads: 50 },
  { time: "08:00", traffic: 280, uploads: 120, downloads: 160 },
  { time: "12:00", traffic: 450, uploads: 180, downloads: 270 },
  { time: "16:00", traffic: 380, uploads: 150, downloads: 230 },
  { time: "20:00", traffic: 320, uploads: 130, downloads: 190 },
];

const initialDevices: DeviceData[] = [
  {
    id: "1",
    macAddress: "AA:BB:CC:DD:EE:11",
    ipAddress: "192.168.1.101",
    hostname: "Johns-MacBook",
    deviceType: "laptop",
    authorized: true,
    connectedAP: "AP-Floor1-Main",
    lastSeen: "2 min ago",
    signalStrength: 85,
  },
  {
    id: "2",
    macAddress: "AA:BB:CC:DD:EE:22",
    ipAddress: "192.168.1.102",
    hostname: "Sarahs-iPhone",
    deviceType: "smartphone",
    authorized: true,
    connectedAP: "AP-Floor2-Conference",
    lastSeen: "1 min ago",
    signalStrength: 92,
  },
  {
    id: "3",
    macAddress: "AA:BB:CC:DD:EE:33",
    ipAddress: "192.168.1.103",
    hostname: "Lab-Desktop-01",
    deviceType: "desktop",
    authorized: true,
    connectedAP: "AP-Lab-Research",
    lastSeen: "5 min ago",
    signalStrength: 78,
  },
  {
    id: "4",
    macAddress: "FF:GG:HH:II:JJ:44",
    ipAddress: "192.168.1.104",
    hostname: "Unknown-Device",
    deviceType: "unknown",
    authorized: false,
    connectedAP: "AP-Cafeteria",
    lastSeen: "30 sec ago",
    signalStrength: 65,
  },
  {
    id: "5",
    macAddress: "AA:BB:CC:DD:EE:55",
    ipAddress: "192.168.1.105",
    hostname: "Mikes-Android",
    deviceType: "smartphone",
    authorized: true,
    connectedAP: "AP-Gym",
    lastSeen: "3 min ago",
    signalStrength: 71,
  },
  {
    id: "6",
    macAddress: "ZZ:YY:XX:WW:VV:66",
    ipAddress: "192.168.1.106",
    hostname: "Suspicious-IoT",
    deviceType: "iot",
    authorized: false,
    connectedAP: "AP-Library",
    lastSeen: "10 min ago",
    signalStrength: 45,
  },
  {
    id: "7",
    macAddress: "AA:BB:CC:DD:EE:77",
    ipAddress: "192.168.1.107",
    hostname: "Admin-Laptop",
    deviceType: "laptop",
    authorized: true,
    connectedAP: "AP-Floor1-Main",
    lastSeen: "1 min ago",
    signalStrength: 88,
  },
];

const initialAlerts: AlertData[] = [
  {
    id: "1",
    type: "rogue_ap",
    severity: "critical",
    title: "Rogue Access Point Detected",
    description: "Unauthorized AP 'EvilTwin-WiFi' detected on channel 6, SSID: FreeWiFi",
    affectedAP: "AP-Floor1-Main",
    timestamp: "2 minutes ago",
    status: "active",
  },
  {
    id: "2",
    type: "suspicious_login",
    severity: "high",
    title: "Multiple Failed Login Attempts",
    description: "8 consecutive failed login attempts from IP 192.168.1.104",
    affectedDevice: "Unknown-Device (FF:GG:HH:II:JJ:44)",
    timestamp: "5 minutes ago",
    status: "investigating",
  },
];

const initialThreatData: ThreatData[] = [
  {
    id: "1",
    name: "Main Office AP-01",
    threatLevel: 8,
    devices: 45,
    alerts: 3,
    location: "Floor 1, Conference Room"
  },
  {
    id: "2",
    name: "Warehouse AP-02",
    threatLevel: 2,
    devices: 12,
    alerts: 0,
    location: "Warehouse Section A"
  },
  {
    id: "3",
    name: "Guest Network AP-03",
    threatLevel: 6,
    devices: 28,
    alerts: 2,
    location: "Lobby Area"
  },
  {
    id: "4",
    name: "Executive AP-04",
    threatLevel: 1,
    devices: 8,
    alerts: 0,
    location: "Executive Suite"
  },
  {
    id: "5",
    name: "Cafeteria AP-05",
    threatLevel: 4,
    devices: 67,
    alerts: 1,
    location: "Cafeteria"
  },
  {
    id: "6",
    name: "Server Room AP-06",
    threatLevel: 9,
    devices: 3,
    alerts: 5,
    location: "Server Room"
  }
];

// Custom hook for mock data updates
export function useMockData() {
  const [metrics, setMetrics] = useState<MetricData>(initialMetrics);
  const [trafficData, setTrafficData] = useState<TrafficDataPoint[]>(initialTrafficData);
  const [devices, setDevices] = useState<DeviceData[]>(initialDevices);
  const [alerts, setAlerts] = useState<AlertData[]>(initialAlerts);
  const [threatData, setThreatData] = useState<ThreatData[]>(initialThreatData);

  useEffect(() => {
    const interval = setInterval(() => {
      // Update metrics with small random changes
      setMetrics(prev => ({
        accessPointsOnline: Math.max(10, Math.min(15, prev.accessPointsOnline + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0))),
        connectedDevices: Math.max(200, Math.min(300, prev.connectedDevices + Math.floor(Math.random() * 11) - 5)),
        unauthorizedDevices: Math.max(0, Math.min(10, prev.unauthorizedDevices + (Math.random() > 0.8 ? (Math.random() > 0.5 ? 1 : -1) : 0))),
        failedLoginAttempts: Math.max(0, Math.min(20, prev.failedLoginAttempts + Math.floor(Math.random() * 5) - 2)),
        securityAlerts: Math.max(0, Math.min(10, prev.securityAlerts + (Math.random() > 0.9 ? 1 : 0))),
      }));

      // Update traffic data - add new point, remove oldest
      setTrafficData(prev => {
        const newData = [...prev];
        const now = new Date();
        const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        const baseTraffic = 200 + Math.random() * 300;
        const uploads = Math.floor(baseTraffic * 0.4 + Math.random() * 50);
        const downloads = Math.floor(baseTraffic * 0.6 + Math.random() * 50);

        newData.shift(); // Remove oldest
        newData.push({
          time: timeString,
          traffic: uploads + downloads,
          uploads,
          downloads,
        });

        return newData;
      });

      // Update device signal strengths
      setDevices(prev => prev.map(device => ({
        ...device,
        signalStrength: Math.max(20, Math.min(100, device.signalStrength + Math.floor(Math.random() * 11) - 5)),
        lastSeen: Math.random() > 0.8 ? "just now" : device.lastSeen,
      })));

      // Occasionally update alerts
      if (Math.random() > 0.95) {
        setAlerts(prev => {
          const newAlerts = [...prev];
          // Resolve a random alert
          const activeAlerts = newAlerts.filter(a => a.status !== "resolved");
          if (activeAlerts.length > 0) {
            const randomIndex = Math.floor(Math.random() * activeAlerts.length);
            activeAlerts[randomIndex].status = "resolved";
          }
          return newAlerts;
        });
      }

      // Occasionally add new alerts
      if (Math.random() > 0.98) {
        const newAlert: AlertData = {
          id: Date.now().toString(),
          type: "anomaly",
          severity: "medium",
          title: "Network Anomaly Detected",
          description: "Unusual network activity detected",
          timestamp: "just now",
          status: "active",
        };
        setAlerts(prev => [newAlert, ...prev]);
      }
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return { metrics, trafficData, devices, alerts, threatData };
}