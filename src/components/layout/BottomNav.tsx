import { NavLink } from "react-router-dom";
import { Activity, FileText, Gauge } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { to: "/dashboard", label: "현황", icon: Gauge },
  { to: "/incidents", label: "사고", icon: Activity },
  { to: "/reports", label: "리포트", icon: FileText },
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-borderLine bg-white lg:hidden">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn("flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-bold text-mutedText", isActive && "text-ocean")
            }
          >
            <Icon className="h-5 w-5" aria-hidden />
            {item.label}
          </NavLink>
        );
      })}
    </nav>
  );
}
