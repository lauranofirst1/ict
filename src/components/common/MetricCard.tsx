import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "navy" | "danger" | "normal" | "warning";
}

const toneClass = {
  navy: "text-primaryNavy",
  danger: "text-danger",
  normal: "text-normal",
  warning: "text-warning",
};

export function MetricCard({ label, value, icon: Icon, tone = "navy" }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div>
          <p className="text-sm font-bold text-mutedText">{label}</p>
          <motion.p
            key={value}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn("mt-2 text-4xl font-black", toneClass[tone])}
          >
            {value}
          </motion.p>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-lg bg-slate-100">
          <Icon className={cn("h-5 w-5", toneClass[tone])} aria-hidden />
        </div>
      </CardContent>
    </Card>
  );
}
