import { NextResponse } from 'next/server';

interface TrafficDataPoint {
  time: string;
  traffic: number;
  uploads: number;
  downloads: number;
}

const mockTrafficData: TrafficDataPoint[] = [
  { time: "00:00", traffic: 120, uploads: 45, downloads: 75 },
  { time: "04:00", traffic: 80, uploads: 30, downloads: 50 },
  { time: "08:00", traffic: 280, uploads: 120, downloads: 160 },
  { time: "12:00", traffic: 450, uploads: 180, downloads: 270 },
  { time: "16:00", traffic: 380, uploads: 150, downloads: 230 },
  { time: "20:00", traffic: 320, uploads: 130, downloads: 190 },
];

export async function GET() {
  return NextResponse.json(mockTrafficData);
}