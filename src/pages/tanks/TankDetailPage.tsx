import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Droplets, Gauge, Thermometer, Waves } from "lucide-react";

import { getTank } from "@/api/tanks";
import { TemperatureChart } from "@/components/charts/TemperatureChart";
import { ErrorState } from "@/components/common/ErrorState";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { MetricCard } from "@/components/common/MetricCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TankDetailPage() {
  const { tankId = "tank-a" } = useParams();
  const query = useQuery({ queryKey: ["tank", tankId], queryFn: () => getTank(tankId) });

  if (query.isLoading) return <LoadingSkeleton />;
  if (query.isError || !query.data) return <ErrorState />;

  const tank = query.data;

  return (
    <div className="grid gap-6">
      <PageHeader title={tank.name} description={<StatusBadge severity={tank.severity} label={tank.severity === "danger" ? "고수온 위험" : undefined} />} />
      <section className="grid gap-4 lg:grid-cols-[1.2fr_2fr]">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-bold text-mutedText">Current Temperature</p>
            <p className="mt-3 text-6xl font-black text-primaryNavy">{tank.temperature.toFixed(1)}℃</p>
            <p className="mt-4 text-sm font-bold text-mutedText">기준 {tank.threshold.toFixed(1)}℃ · ValueState {tank.valueState}</p>
          </CardContent>
        </Card>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="용존산소" value={`${tank.dissolvedOxygen} mg/L`} icon={Droplets} />
          <MetricCard label="염분" value={`${tank.salinity} PSU`} icon={Waves} />
          <MetricCard label="취수펌프" value={tank.pumpStatus} icon={Gauge} tone={tank.pumpStatus === "정상" ? "normal" : "warning"} />
          <MetricCard label="산소공급장치" value={tank.oxygenStatus} icon={Thermometer} />
        </div>
      </section>
      <Card>
        <CardHeader>
          <CardTitle>최근 수온 변화</CardTitle>
        </CardHeader>
        <CardContent>
          <TemperatureChart data={tank.readings} />
        </CardContent>
      </Card>
    </div>
  );
}
