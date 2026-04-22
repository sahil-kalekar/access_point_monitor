import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ThreatData {
  id: string;
  name: string;
  threatLevel: number; // 1-10 scale
  devices: number;
  alerts: number;
  location: string;
}

interface ThreatHeatmapProps {
  data: ThreatData[];
}

export function ThreatHeatmap({ data }: ThreatHeatmapProps) {
  const getThreatColor = (level: number) => {
    if (level <= 3) return "bg-green-500";
    if (level <= 6) return "bg-yellow-500";
    if (level <= 8) return "bg-orange-500";
    return "bg-red-500";
  };

  const getThreatLabel = (level: number) => {
    if (level <= 3) return "Low";
    if (level <= 6) return "Medium";
    if (level <= 8) return "High";
    return "Critical";
  };

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          Threat Heatmap
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-lg border border-slate-600 bg-slate-700/50 hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-white font-medium">{item.name}</h4>
                <Badge
                  variant="secondary"
                  className={`${getThreatColor(item.threatLevel)} text-white`}
                >
                  {getThreatLabel(item.threatLevel)}
                </Badge>
              </div>
              <div className="space-y-1 text-sm text-slate-300">
                <div className="flex justify-between">
                  <span>Devices:</span>
                  <span>{item.devices}</span>
                </div>
                <div className="flex justify-between">
                  <span>Active Alerts:</span>
                  <span className="text-red-400">{item.alerts}</span>
                </div>
                <div className="flex justify-between">
                  <span>Location:</span>
                  <span>{item.location}</span>
                </div>
              </div>
              <div className="mt-3">
                <div className="w-full bg-slate-600 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${getThreatColor(item.threatLevel)}`}
                    style={{ width: `${(item.threatLevel / 10) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>Threat Level</span>
                  <span>{item.threatLevel}/10</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>Low (1-3)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span>Medium (4-6)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-orange-500 rounded"></div>
            <span>High (7-8)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span>Critical (9-10)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}