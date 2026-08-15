import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Download, ExternalLink, FileText, Loader2, ShieldCheck, Thermometer, Timer, XCircle, Zap } from "lucide-react";

import { generateReportPdf, getReport } from "@/api/reports";
import { ErrorState } from "@/components/common/ErrorState";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { MetricCard } from "@/components/common/MetricCard";
import { PageHeader } from "@/components/common/PageHeader";
import { EvidenceSummary } from "@/components/reports/EvidenceSummary";
import { IntegrityCard } from "@/components/reports/IntegrityCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ReportDetailPage() {
  const { reportId = "RPT-20260816-001" } = useParams();
  const [generated, setGenerated] = useState(false);
  const query = useQuery({ queryKey: ["report", reportId], queryFn: () => getReport(reportId) });
  const mutation = useMutation({
    mutationFn: () => generateReportPdf(reportId),
    onSuccess: () => setGenerated(true),
  });

  if (query.isLoading) return <LoadingSkeleton />;
  if (query.isError || !query.data) return <ErrorState />;

  const report = query.data;

  return (
    <div className="grid gap-6">
      <PageHeader
        title="고수온 사고 증빙 기록"
        description={
          <>
            <span className="font-mono font-black">{report.incidentId}</span>
            <br />
            2026.08.16 · 00:41 ~ 01:03
          </>
        }
        action={
          <Button asChild variant="secondary">
            <Link to={`/standards/${report.incidentId}`}>
              <ShieldCheck className="h-4 w-4" />
              표준 검증 보기
            </Link>
          </Button>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard label="최고 수온" value="29.4℃" icon={Thermometer} tone="danger" />
        <MetricCard label="경보 → 대응" value="1분 11초" icon={Timer} />
        <MetricCard label="제어 시도" value={`${report.controlAttempts}회`} icon={Zap} />
        <MetricCard label="제어 실패" value={`${report.failures}회`} icon={XCircle} tone="danger" />
        <MetricCard label="폐사율" value={`${report.mortalityRate}%`} icon={FileText} tone="warning" />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>주요 사고 사실</CardTitle>
          </CardHeader>
          <CardContent>
            <EvidenceSummary />
          </CardContent>
        </Card>
        <IntegrityCard report={report} />
      </section>

      <Card>
        <CardHeader>
          <CardTitle>PDF 증빙서류 생성</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-base leading-7 text-mutedText">PDF 생성은 서버 API가 담당하며, 프론트엔드는 요청과 완료 상태를 표시합니다.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={() => mutation.mutate()} disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              PDF 증빙서류 생성
            </Button>
            {generated ? (
              <>
                <Button variant="secondary">
                  <ExternalLink className="h-4 w-4" /> PDF 보기
                </Button>
                <Button variant="secondary">
                  <Download className="h-4 w-4" /> 다운로드
                </Button>
              </>
            ) : null}
          </div>
          {generated ? <p className="mt-4 rounded-lg bg-emerald-50 p-4 font-black text-normal">증빙서류가 생성되었습니다.</p> : null}
        </CardContent>
      </Card>
    </div>
  );
}
