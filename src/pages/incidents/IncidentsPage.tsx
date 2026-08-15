import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getIncidents } from "@/api/incidents";
import { ErrorState } from "@/components/common/ErrorState";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { PageHeader } from "@/components/common/PageHeader";
import { IncidentCard } from "@/components/incidents/IncidentCard";
import { SegmentedTabs } from "@/components/ui/tabs";

const filters = ["전체", "진행 중", "종료", "제어 실패 포함"];

export function IncidentsPage() {
  const [filter, setFilter] = useState("전체");
  const query = useQuery({ queryKey: ["incidents"], queryFn: getIncidents });
  const incidents = useMemo(() => {
    const items = query.data ?? [];
    if (filter === "전체") return items;
    if (filter === "제어 실패 포함") return items.filter((item) => item.controlFailures > 0);
    return items.filter((item) => item.status === filter);
  }, [filter, query.data]);

  if (query.isLoading) return <LoadingSkeleton />;
  if (query.isError) return <ErrorState />;

  return (
    <div className="grid gap-6">
      <PageHeader title="사고 기록" description="경보, 대응 명령, 실행 결과, 복구와 피해 결과를 사고 단위로 조회합니다." />
      <SegmentedTabs value={filter} onValueChange={setFilter} items={filters} />
      <section className="grid gap-3">
        {incidents.map((incident) => (
          <IncidentCard key={incident.id} incident={incident} />
        ))}
      </section>
    </div>
  );
}
