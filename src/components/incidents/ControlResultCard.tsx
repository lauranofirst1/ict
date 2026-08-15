import { XCircle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Incident } from "@/types/domain";

export function ControlResultCard({ incident }: { incident: Incident }) {
  return (
    <Card className="border-danger">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-danger">
          <XCircle className="h-5 w-5" /> 제어 결과
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm">
        <Field label="Control ID" value={incident.controlId} />
        <Field label="Result" value="FAILED" danger />
        <Field label="Status" value={incident.statusCode} danger />
        <Field label="StatusName" value={incident.statusName} danger />
        <p className="rounded-lg bg-red-50 p-3 font-bold text-danger">설비에서 실행되지 않았으며 사고 증빙으로 저장됨</p>
      </CardContent>
    </Card>
  );
}

function Field({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="font-bold text-mutedText">{label}</span>
      <span className={danger ? "font-mono font-black text-danger" : "font-mono font-black text-primaryNavy"}>{value}</span>
    </div>
  );
}
