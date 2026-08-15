import { CheckCircle2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function StandardValidationCard({
  standard,
  name,
  children,
}: {
  standard: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm font-black text-ocean">{standard}</p>
          <CardTitle className="mt-1">{name}</CardTitle>
        </div>
        <Badge variant="normal">
          <CheckCircle2 className="h-3.5 w-3.5" />
          VALID
        </Badge>
      </CardHeader>
      <CardContent className="grid gap-2">{children}</CardContent>
    </Card>
  );
}
