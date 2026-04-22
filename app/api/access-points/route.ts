import { NextResponse } from 'next/server';

interface AccessPoint {
  id: string;
  name: string;
  ipAddress: string;
  status: "online" | "offline" | "warning";
  connectedUsers: number;
  signalStrength: number;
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

export async function GET() {
  return NextResponse.json(mockAccessPoints);
}