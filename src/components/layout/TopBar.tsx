import { Bell, Database, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DEMO_MODE } from "@/api/client";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-borderLine bg-background/95 px-4 backdrop-blur md:px-6 lg:ml-60">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="메뉴 열기">
          <Menu className="h-5 w-5" />
        </Button>
        <div>
          <p className="text-sm font-extrabold text-primaryNavy">제주 서부 · A 양식장</p>
          <p className="text-xs font-bold text-mutedText">마지막 동기화 2026.08.16 00:42:15</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden items-center gap-2 rounded-lg border border-borderLine bg-white px-3 py-2 text-xs font-bold text-mutedText sm:flex">
          <Database className="h-4 w-4 text-normal" aria-hidden />
          {DEMO_MODE ? "Demo Mock API" : "API 연결"}
        </span>
        <Button variant="secondary" size="icon" aria-label="경보 알림">
          <Bell className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
