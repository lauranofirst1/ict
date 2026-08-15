import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowDown } from "lucide-react";

import { getIncident } from "@/api/incidents";
import { ChainVisualization } from "@/components/standards/ChainVisualization";
import { ErrorState } from "@/components/common/ErrorState";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { PageHeader } from "@/components/common/PageHeader";
import { ControlExecutionCard } from "@/components/incidents/ControlExecutionCard";
import { ControlResultCard } from "@/components/incidents/ControlResultCard";
import { StandardField } from "@/components/standards/StandardField";
import { StandardValidationCard } from "@/components/standards/StandardValidationCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StandardsPage() {
  const { incidentId = "INC-20260816-001" } = useParams();
  const query = useQuery({ queryKey: ["incident", incidentId], queryFn: () => getIncident(incidentId) });

  if (query.isLoading) return <LoadingSkeleton />;
  if (query.isError || !query.data) return <ErrorState />;
  const incident = query.data;

  return (
    <div className="grid gap-6">
      <PageHeader
        title="표준 적용 검증"
        description={
          <>
            물증이 사고 데이터를 어떤 표준 구조로 기록했는지 확인합니다.
            <br />
            선택 사고: <span className="font-mono font-black text-primaryNavy">{incident.id}</span>
          </>
        }
      />

      <StandardValidationCard standard="TTAK.OT-06.0055/R4" name="공통경보프로토콜 프로파일">
        <StandardField label="identifier" value="CAP-20260816-001" />
        <StandardField label="eventCode" value={incident.event} />
        <StandardField label="incidents" value={incident.id} />
        <StandardField label="references" value="CAP-20260815-000" />
        <StandardField label="source" value={incident.source} />
        <StandardField label="geocode" value={incident.areaCode} />
      </StandardValidationCard>

      <section className="grid gap-4 lg:grid-cols-[1fr_64px_1fr] lg:items-center">
        <ControlExecutionCard incident={incident} />
        <div className="grid place-items-center">
          <ArrowDown className="h-8 w-8 text-ocean" />
        </div>
        <ControlResultCard incident={incident} />
      </section>

      <Card>
        <CardHeader>
          <CardTitle>사고 Chain 시각화</CardTitle>
        </CardHeader>
        <CardContent>
          <ChainVisualization />
        </CardContent>
      </Card>
    </div>
  );
}
