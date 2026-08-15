import { Link } from "react-router-dom";
import { ArrowRight, XCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { Incident } from "@/types/domain";
import { formatTime } from "@/lib/utils";

export function IncidentCard({ incident }: { incident: Incident }) {
  return (
    <Link to={`/incidents/${incident.id}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean">
      <Card className="transition-colors hover:border-ocean">
        <CardContent className="grid gap-4 p-5 md:grid-cols-[1.2fr_repeat(5,auto)] md:items-center">
          <div>
            <p className="font-mono text-sm font-black text-primaryNavy">{incident.id}</p>
            <p className="mt-1 text-sm font-bold text-mutedText">{incident.type} · {incident.tankName}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-mutedText">발생</p>
            <p className="font-extrabold">{formatTime(incident.alertTime).slice(0, 5)}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-mutedText">첫 대응</p>
            <p className="font-extrabold">{formatTime(incident.firstResponseTime).slice(0, 5)}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-mutedText">대응시간</p>
            <p className="font-extrabold">1분 11초</p>
          </div>
          <div>
            <p className="text-xs font-bold text-mutedText">제어 실패</p>
            <p className="flex items-center gap-1 font-extrabold text-danger">
              <XCircle className="h-4 w-4" /> {incident.controlFailures}건
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <StatusBadge severity={incident.status === "진행 중" ? "danger" : "normal"} label={incident.status} />
            <ArrowRight className="h-5 w-5 text-mutedText" aria-hidden />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
