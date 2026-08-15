import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowDown, FileText, Loader2, ShieldCheck, XCircle, Zap } from "lucide-react";
import { motion } from "motion/react";

import { executeOxygenControl, getIncident } from "@/api/incidents";
import { TemperatureChart } from "@/components/charts/TemperatureChart";
import { ErrorState } from "@/components/common/ErrorState";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { MetricCard } from "@/components/common/MetricCard";
import { PageHeader } from "@/components/common/PageHeader";
import { ControlExecutionCard } from "@/components/incidents/ControlExecutionCard";
import { ControlResultCard } from "@/components/incidents/ControlResultCard";
import { IncidentTimeline } from "@/components/incidents/IncidentTimeline";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { formatDate, formatTime } from "@/lib/utils";

export function IncidentDetailPage() {
  const { incidentId = "INC-20260816-001" } = useParams();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [resultVisible, setResultVisible] = useState(false);
  const query = useQuery({ queryKey: ["incident", incidentId], queryFn: () => getIncident(incidentId) });
  const mutation = useMutation({
    mutationFn: () => executeOxygenControl(incidentId),
    onSuccess: () => {
      setDialogOpen(false);
      setResultVisible(true);
      window.setTimeout(() => document.getElementById("control-result")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    },
  });

  if (query.isLoading) return <LoadingSkeleton />;
  if (query.isError || !query.data) return <ErrorState />;

  const incident = query.data;

  return (
    <div className="grid gap-6">
      <section className="rounded-xl border border-[#143854] bg-deepNavy p-6 text-white shadow-control">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-sm font-black text-sky-200">{incident.id}</p>
            <h1 className="mt-3 text-4xl font-black tracking-normal md:text-5xl">고수온 사고</h1>
            <p className="mt-3 text-lg font-bold text-slate-200">{incident.tankName}</p>
            <p className="mt-6 text-sm font-bold text-slate-300">
              {formatDate(incident.alertTime)} · {formatTime(incident.alertTime)} 발생
            </p>
            <span className="mt-4 inline-flex rounded-md bg-red-500/15 px-3 py-1.5 text-sm font-black text-red-100 ring-1 ring-red-300/30">
              진행 중
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <HeroKpi label="최고 수온" value={`${incident.highestTemperature.toFixed(1)}℃`} />
            <HeroKpi label="첫 대응" value="1분 11초" />
            <HeroKpi label="제어 실패" value={`${incident.controlFailures}회`} danger />
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>경보 정보</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <Field label="eventCode" value={incident.event} />
            <Field label="incidents" value={incident.id} />
            <Field label="source" value={incident.source} />
            <Field label="sent" value="2026-08-16 00:41:02" />
            <Field label="areaCode" value={incident.areaCode} />
            <details className="rounded-lg border border-borderLine p-3">
              <summary className="cursor-pointer font-bold text-ocean">표준 필드 전체 보기</summary>
              <pre className="mt-3 overflow-auto rounded-lg bg-slate-950 p-3 text-xs leading-6 text-slate-100">{JSON.stringify(incident, null, 2)}</pre>
            </details>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-danger">
          <CardHeader>
            <CardTitle>권장 대응</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base leading-7 text-mutedText">현재 수온이 고수온 기준을 초과했습니다. 산소 공급량을 증가시키세요.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm font-bold text-mutedText">현재 산소 공급</p>
                <p className="mt-1 text-3xl font-black">100%</p>
              </div>
              <div className="rounded-lg bg-red-50 p-4">
                <p className="text-sm font-bold text-danger">권장 설정</p>
                <p className="mt-1 text-3xl font-black text-danger">120%</p>
              </div>
            </div>
            <Button className="mt-5 w-full" size="lg" variant="danger" onClick={() => setDialogOpen(true)}>
              <Zap className="h-5 w-5" />
              산소 공급 +20% 실행
            </Button>
          </CardContent>
        </Card>
      </section>

      {resultVisible || mutation.data ? (
        <motion.section id="control-result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: "easeOut" }}>
          <Card className="border-danger bg-red-50/60">
            <CardContent className="p-6">
              <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-danger text-white">
                  <XCircle className="h-11 w-11" aria-hidden />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-danger">제어 실행 실패</h2>
                  <p className="mt-3 text-xl font-black leading-8 text-primaryNavy">
                    대응 명령은 정상적으로 기록되었습니다.
                    <br />
                    설비에서 실행되지 않았습니다.
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <Field label="제어 시작" value={formatTime(incident.firstResponseTime)} />
                    <Field label="결과 수신" value="00:42:15" />
                    <Field label="Control ID" value={incident.controlId} />
                    <Field label="Result" value="FAILED" danger />
                    <Field label="Status" value={incident.statusCode} danger />
                    <Field label="상태" value={incident.statusName} danger />
                  </div>
                  <p className="mt-6 rounded-lg border border-red-200 bg-white p-4 text-base font-black text-danger">
                    이 실패 기록은 사고 {incident.id}에 증빙 자료로 저장되었습니다.
                  </p>
                  <Button className="mt-4" variant="secondary" onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })}>
                    사고 타임라인에서 확인
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.section>
      ) : null}

      <section className="grid gap-4 lg:grid-cols-2">
        <ControlExecutionCard incident={incident} />
        <div className="hidden place-items-center lg:grid">
          <ArrowDown className="h-8 w-8 text-ocean" />
        </div>
        <ControlResultCard incident={incident} />
      </section>

      <section id="timeline" className="grid gap-4 xl:grid-cols-[1fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>사고 Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <IncidentTimeline events={incident.events} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>사고 그래프</CardTitle>
          </CardHeader>
          <CardContent>
            <TemperatureChart data={incident.readings} />
          </CardContent>
        </Card>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="최고 수온" value={`${incident.highestTemperature.toFixed(1)}℃`} icon={XCircle} tone="danger" />
        <MetricCard label="경보 → 대응" value="1분 11초" icon={Zap} />
        <MetricCard label="제어 실패" value="1회" icon={XCircle} tone="danger" />
        <MetricCard label="증빙 리포트" value="준비됨" icon={FileText} tone="normal" />
      </div>

      <div className="sticky bottom-20 z-20 lg:hidden">
        <Button className="w-full shadow-control" size="lg" variant="danger" onClick={() => setDialogOpen(true)}>
          산소 공급 +20% 실행
        </Button>
      </div>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="산소 공급 실행"
        description="이 작업은 사고 기록에 저장됩니다."
        footer={
          <>
            <Button variant="secondary" onClick={() => setDialogOpen(false)} disabled={mutation.isPending}>
              취소
            </Button>
            <Button variant="danger" onClick={() => mutation.mutate()} disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              실행
            </Button>
          </>
        }
      >
        {mutation.isPending ? (
          <div className="grid place-items-center gap-4 py-8 text-center">
            <Loader2 className="h-10 w-10 animate-spin text-ocean" />
            <p className="font-black text-primaryNavy">제어 명령을 전송하고 있습니다</p>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div className="h-full bg-ocean" initial={{ width: "8%" }} animate={{ width: "100%" }} transition={{ duration: 2, ease: "easeOut" }} />
            </div>
          </div>
        ) : (
          <div className="grid gap-3">
            <Field label="대상" value={incident.tankName} />
            <Field label="구동기" value="OxygenActuator-A" />
            <Field label="현재" value="100%" />
            <Field label="변경" value="120%" danger />
          </div>
        )}
      </Dialog>
    </div>
  );
}

function HeroKpi({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/8 p-4">
      <p className="text-sm font-bold text-slate-300">{label}</p>
      <p className={danger ? "mt-1 text-3xl font-black text-red-100" : "mt-1 text-3xl font-black text-white"}>{value}</p>
    </div>
  );
}

function Field({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-white p-3 ring-1 ring-borderLine">
      <span className="text-sm font-bold text-mutedText">{label}</span>
      <span className={danger ? "font-mono text-sm font-black text-danger" : "font-mono text-sm font-black text-primaryNavy"}>{value}</span>
    </div>
  );
}
