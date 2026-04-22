import { NextResponse } from 'next/server';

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

const mockDevices: ConnectedDevice[] = [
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

export async function GET() {
  return NextResponse.json(mockDevices);
}