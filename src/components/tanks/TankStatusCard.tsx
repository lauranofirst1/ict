import { Link } from "react-router-dom";
import { Droplets, Thermometer, Waves } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { Tank } from "@/types/domain";

export function TankStatusCard({ tank }: { tank: Tank }) {
  return (
    <Link to={`/tanks/${tank.id}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean">
      <Card className="h-full transition-colors hover:border-ocean">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-mutedText">{tank.name}</p>
              <p className="mt-2 text-4xl font-black text-primaryNavy">{tank.temperature.toFixed(1)}℃</p>
            </div>
            <StatusBadge severity={tank.severity} label={tank.severity === "danger" ? "고수온 위험" : undefined} />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-slate-50 p-3">
              <p className="flex items-center gap-1 font-bold text-mutedText">
                <Droplets className="h-4 w-4" /> DO
              </p>
              <p className="mt-1 font-extrabold">{tank.dissolvedOxygen} mg/L</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <p className="flex items-center gap-1 font-bold text-mutedText">
                <Waves className="h-4 w-4" /> 취수펌프
              </p>
              <p className="mt-1 font-extrabold">{tank.pumpStatus}</p>
            </div>
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs font-bold text-mutedText">
            <Thermometer className="h-4 w-4" /> 기준 {tank.threshold.toFixed(1)}℃
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
