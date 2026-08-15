import { Link, NavLink } from "react-router-dom";
import { Activity, ClipboardCheck, FileText, Gauge, Settings, ShieldCheck, Waves } from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { to: "/dashboard", label: "대시보드", icon: Gauge },
  { to: "/tanks", label: "수조 현황", icon: Waves },
  { to: "/incidents", label: "사고 기록", icon: Activity },
  { to: "/reports", label: "증빙 리포트", icon: FileText },
  { to: "/standards", label: "표준 검증", icon: ClipboardCheck },
];

export function AppSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-60 border-r border-[#12324b] bg-deepNavy text-white lg:flex lg:flex-col">
      <Link to="/" className="flex h-20 items-center gap-3 px-6">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-ocean">
          <ShieldCheck className="h-5 w-5" aria-hidden />
        </div>
        <div>
          <p className="text-xl font-black">물증</p>
          <p className="text-xs font-bold text-slate-300">Evidence Recorder</p>
        </div>
      </Link>

      <nav className="grid gap-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-bold text-slate-300 transition-colors hover:bg-white/8 hover:text-white",
                  isActive && "bg-white text-deepNavy hover:bg-white hover:text-deepNavy",
                )
              }
            >
              <Icon className="h-4 w-4" aria-hidden />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto grid gap-3 p-4">
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <p className="text-xs font-bold text-slate-300">시스템 상태</p>
          <div className="mt-2 flex items-center gap-2 text-sm font-bold">
            <span className="h-2.5 w-2.5 rounded-full bg-normal" />
            기록 큐 정상
          </div>
        </div>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            cn(
              "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-bold text-slate-300 hover:bg-white/8 hover:text-white",
              isActive && "bg-white text-deepNavy",
            )
          }
        >
          <Settings className="h-4 w-4" aria-hidden />
          설정
        </NavLink>
      </div>
    </aside>
  );
}
