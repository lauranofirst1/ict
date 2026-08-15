import { AlertTriangle, CheckCircle2, CircleDot, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Severity } from "@/types/domain";

const config = {
  normal: { label: "정상", icon: CheckCircle2, variant: "normal" as const },
  warning: { label: "주의", icon: AlertTriangle, variant: "warning" as const },
  danger: { label: "위험", icon: XCircle, variant: "danger" as const },
  fault: { label: "장비 이상", icon: CircleDot, variant: "warning" as const },
};

export function StatusBadge({ severity, label }: { severity: Severity; label?: string }) {
  const item = config[severity];
  const Icon = item.icon;
  return (
    <Badge variant={item.variant}>
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {label ?? item.label}
    </Badge>
  );
}
