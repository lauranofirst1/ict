import { useQuery } from "@tanstack/react-query";
import { Activity, AlertTriangle, Gauge, XCircle } from "lucide-react";

import { getIncidents } from "@/api/incidents";
import { getTanks } from "@/api/tanks";
import { AlertCard } from "@/components/incidents/AlertCard";
import { ErrorState } from "@/components/common/ErrorState";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { MetricCard } from "@/components/common/MetricCard";
import { PageHeader } from "@/components/common/PageHeader";
import { TankStatusCard } from "@/components/tanks/TankStatusCard";

export function DashboardPage() {
  const tanksQuery = useQuery({ queryKey: ["tanks"], queryFn: getTanks });
  const incidentsQuery = useQuery({ queryKey: ["incidents"], queryFn: getIncidents });

  if (tanksQuery.isLoading || incidentsQuery.isLoading) return <LoadingSkeleton />;
  if (tanksQuery.isError || incidentsQuery.isError) return <ErrorState />;

  const tanks = tanksQuery.data ?? [];
  const incidents = incidentsQuery.data ?? [];
  const activeIncident = incidents.find((item) => item.status === "진행 중") ?? incidents[0];

  return (
    <div className="grid gap-6">
      <PageHeader
        title="양식장 현황"
        description={
          <>
            제주 서부 · A 양식장
            <br />
            마지막 동기화 2026.08.16 00:42:15
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="운영 수조" value={8} icon={Gauge} />
        <MetricCard label="현재 경보" value={1} icon={AlertTriangle} tone="danger" />
        <MetricCard label="진행 중 사고" value={1} icon={Activity} tone="warning" />
        <MetricCard label="오늘 제어 실패" value={1} icon={XCircle} tone="danger" />
      </section>

      <section>
        <AlertCard incident={activeIncident} />
      </section>

      <section className="grid gap-4">
        <div>
          <h2 className="text-xl font-black text-primaryNavy">수조 현황</h2>
          <p className="mt-1 text-sm font-bold text-mutedText">상태는 색상, 아이콘, 상태명으로 함께 표시됩니다.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {tanks.map((tank) => (
            <TankStatusCard key={tank.id} tank={tank} />
          ))}
        </div>
      </section>
    </div>
  );
}
