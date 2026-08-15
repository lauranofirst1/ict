import { Link } from "react-router-dom";
import { ArrowRight, Gauge } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";

export function StartPage() {
  return (
    <main className="subtle-grid min-h-screen bg-background">
      <div className="mx-auto grid min-h-screen max-w-5xl place-items-center px-5 py-12">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="w-full rounded-xl border border-borderLine bg-white/90 p-8 shadow-control md:p-12"
        >
          <p className="text-sm font-black text-ocean">양식장 사고기록 시스템</p>
          <h1 className="mt-4 text-5xl font-black tracking-normal text-primaryNavy md:text-7xl">물증</h1>
          <p className="mt-8 max-w-2xl text-3xl font-black leading-tight text-deepNavy md:text-5xl">
            고수온 사고 대응을
            <br />
            기록으로 증명합니다.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-mutedText">
            경보부터 대응, 설비 실패, 복구까지 표준 형식으로 남기는 양식장 사고기록 시스템
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="danger">
              <Link to="/dashboard">
                사고 대응 데모 시작
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/tanks">
                <Gauge className="h-5 w-5" />
                현재 양식장 현황 보기
              </Link>
            </Button>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
