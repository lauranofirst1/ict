import { ArrowDown } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const nodes = [
  ["CAP 경보", "WATER_TEMP_HIGH"],
  ["Incident", "INC-20260816-001"],
  ["Control Execution", "CTL-000291"],
  ["Control Result", "FAILED"],
  ["Status", "0x0A 펌프 정지"],
  ["Recovery", "Pump Restarted"],
  ["Evidence Report", "RPT-20260816-001"],
];

export function ChainVisualization() {
  return (
    <div className="grid gap-2">
      {nodes.map(([title, value], index) => (
        <div key={title} className="grid place-items-center gap-2">
          <Card className="w-full max-w-md">
            <CardContent className="p-4 text-center">
              <p className="text-sm font-bold text-mutedText">{title}</p>
              <p className="mt-1 font-mono text-lg font-black text-primaryNavy">{value}</p>
            </CardContent>
          </Card>
          {index < nodes.length - 1 ? <ArrowDown className="h-5 w-5 text-ocean" aria-hidden /> : null}
        </div>
      ))}
    </div>
  );
}
