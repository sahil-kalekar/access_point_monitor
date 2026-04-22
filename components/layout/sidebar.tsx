import { cn } from "@/lib/utils";
import {
  Wifi,
  Users,
  Shield,
  Activity,
  AlertTriangle,
  Zap,
  BarChart3,
  PieChart as PieChartIcon,
  CheckCircle,
  XCircle,
} from "lucide-react";
import Link from "next/link";

interface SidebarProps {
  className?: string;
}

const navigationItems = [
  {
    name: "Access Point Monitoring",
    href: "#access-points",
    icon: Wifi,
  },
  {
    name: "Authorized Devices",
    href: "#authorized-devices",
    icon: CheckCircle,
  },
  {
    name: "Unauthorized Devices",
    href: "#unauthorized-devices",
    icon: XCircle,
  },
  {
    name: "Security Alerts",
    href: "#security-alerts",
    icon: AlertTriangle,
  },
  {
    name: "Threat Heatmap",
    href: "#threat-heatmap",
    icon: Zap,
  },
  {
    name: "Network Traffic (Last 24 Hours)",
    href: "#network-traffic",
    icon: Activity,
  },
  {
    name: "Devices per Access Point",
    href: "#devices-per-ap",
    icon: BarChart3,
  },
  {
    name: "Threat Distribution (Last 7 Days)",
    href: "#threat-distribution",
    icon: PieChartIcon,
  },
];

export function Sidebar({ className }: SidebarProps) {
  return (
    <div className={cn("flex h-full w-64 flex-col bg-slate-900 text-white", className)}>
      <div className="flex h-16 items-center border-b border-slate-700 px-6">
        <Shield className="mr-2 h-6 w-6 text-blue-400" />
        <span className="text-lg font-semibold">SecureAP Monitor</span>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-4">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Icon className="mr-3 h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}