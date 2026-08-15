import { AlertTriangle, CheckCircle2, RotateCcw, Thermometer, XCircle, Zap } from "lucide-react";
import { motion } from "motion/react";

import { Card, CardContent } from "@/components/ui/card";
import { formatTime } from "@/lib/utils";
import type { IncidentEvent } from "@/types/domain";

const iconByType = {
  alert: AlertTriangle,
  execution: Zap,
  failure: XCircle,
  recovery: RotateCcw,
  success: CheckCircle2,
  stable: Thermometer,
};

export function IncidentTimeline({ events, activeId = "evt-failure" }: { events: IncidentEvent[]; activeId?: string }) {
  return (
    <div className="relative grid gap-3 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-borderLine">
      {events.map((event) => {
        const Icon = iconByType[event.type];
        const active = event.id === activeId;
        return (
          <motion.div
            layout
            key={event.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative grid grid-cols-[42px_1fr] gap-3"
          >
            <div className={active ? "z-10 grid h-10 w-10 place-items-center rounded-full bg-danger text-white" : "z-10 grid h-10 w-10 place-items-center rounded-full border border-borderLine bg-white text-mutedText"}>
              <Icon className="h-5 w-5" aria-hidden />
            </div>
            <Card className={active ? "border-danger" : ""}>
              <CardContent className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <time className="font-mono text-sm font-black text-primaryNavy">{formatTime(event.time)}</time>
                  {event.meta ? <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-bold text-mutedText">{event.meta}</span> : null}
                </div>
                <p className="mt-2 font-extrabold text-primaryNavy">{event.title}</p>
                <p className="mt-1 text-sm leading-6 text-mutedText">{event.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
