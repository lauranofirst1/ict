import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Incident } from "@/types/domain";
import { formatTime } from "@/lib/utils";

export function AlertCard({ incident }: { incident: Incident }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <Card className="border-l-4 border-l-danger border-beam">
        <CardContent className="grid gap-5 p-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="flex items-center gap-2 text-danger">
              <AlertTriangle className="h-5 w-5" aria-hidden />
              <p className="text-sm font-black">현재 경보</p>
            </div>
            <h2 className="mt-2 text-2xl font-black text-primaryNavy">고수온 위험</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <div>
                <p className="font-bold text-mutedText">수조</p>
                <p className="mt-1 font-extrabold">{incident.tankName}</p>
              </div>
              <div>
                <p className="font-bold text-mutedText">현재</p>
                <p className="mt-1 font-extrabold text-danger">{incident.temperature.toFixed(1)}℃</p>
              </div>
              <div>
                <p className="font-bold text-mutedText">기준</p>
                <p className="mt-1 font-extrabold">{incident.threshold.toFixed(1)}℃</p>
              </div>
              <div>
                <p className="font-bold text-mutedText">발생</p>
                <p className="mt-1 font-extrabold">{formatTime(incident.alertTime)}</p>
              </div>
            </div>
          </div>
          <Button asChild size="lg" variant="danger">
            <Link to={`/incidents/${incident.id}`}>대응하기</Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
