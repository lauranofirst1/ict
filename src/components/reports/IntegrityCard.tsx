import { CheckCircle2, ShieldCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Report } from "@/types/domain";

export function IntegrityCard({ report }: { report: Report }) {
  return (
    <Card className="border-beam">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-ocean" />
          기록 무결성
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 font-black text-normal">
          <CheckCircle2 className="h-5 w-5" />
          검증 완료
        </div>
        <div className="grid gap-3 text-sm">
          <Field label="Hash Chain" value="VALID" />
          <Field label="Records" value={`${report.records}`} />
          <Field label="Last Hash" value={`${report.lastHash.slice(0, 6)}...${report.lastHash.slice(-4)}`} />
        </div>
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
