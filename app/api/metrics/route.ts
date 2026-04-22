import { NextResponse } from 'next/server';

interface MetricData {
  accessPointsOnline: number;
  connectedDevices: number;
  unauthorizedDevices: number;
  failedLoginAttempts: number;
  securityAlerts: number;
}

const mockMetrics: MetricData = {
  accessPointsOnline: 12,
  connectedDevices: 247,
  unauthorizedDevices: 3,
  failedLoginAttempts: 8,
  securityAlerts: 2,
};

export async function GET() {
  return NextResponse.json(mockMetrics);
}