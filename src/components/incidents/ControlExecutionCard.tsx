import { Zap } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Incident } from "@/types/domain";
import { formatTime } from "@/lib/utils";

export function ControlExecutionCard({ incident }: { incident: Incident }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-ocean" /> 제어 실행
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm">
        <Field label="Control ID" value={incident.controlId} />
        <Field label="StartTime" value={formatTime(incident.firstResponseTime)} />
        <Field label="ControlValue" value="+20%" />
        <p className="rounded-lg bg-slate-50 p-3 font-bold text-mutedText">명령 기록은 성공적으로 저장됨</p>
      </CardContent>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="font-bold text-mutedText">{label}</span>
      <span className="font-mono font-black text-primaryNavy">{value}</span>
    </div>
  );
}
