import { NextResponse } from 'next/server';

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

const mockAlerts: SecurityAlert[] = [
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
  {
    id: "3",
    type: "deauth_attack",
    severity: "high",
    title: "Deauthentication Attack Detected",
    description: "Deauthentication frames targeting multiple clients on AP-Floor2-Conference",
    affectedAP: "AP-Floor2-Conference",
    timestamp: "8 minutes ago",
    status: "active",
  },
  {
    id: "4",
    type: "unauthorized_device",
    severity: "medium",
    title: "Unauthorized Device Connected",
    description: "IoT device 'Suspicious-IoT' connected without authorization",
    affectedDevice: "Suspicious-IoT (ZZ:YY:XX:WW:VV:66)",
    timestamp: "12 minutes ago",
    status: "investigating",
  },
  {
    id: "5",
    type: "weak_signal",
    severity: "low",
    title: "Abnormal Signal Pattern",
    description: "Device showing unusual signal fluctuations, possible external interference",
    affectedDevice: "Suspicious-IoT (ZZ:YY:XX:WW:VV:66)",
    affectedAP: "AP-Library",
    timestamp: "15 minutes ago",
    status: "active",
  },
  {
    id: "6",
    type: "anomaly",
    severity: "medium",
    title: "Traffic Anomaly Detected",
    description: "Unusual data transfer pattern from Lab-Desktop-01 (possible data exfiltration)",
    affectedDevice: "Lab-Desktop-01 (AA:BB:CC:DD:EE:33)",
    timestamp: "18 minutes ago",
    status: "investigating",
  },
];

export async function GET() {
  return NextResponse.json(mockAlerts);
}