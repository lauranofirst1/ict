import { Outlet } from "react-router-dom";

import { AppSidebar } from "@/components/layout/AppSidebar";
import { BottomNav } from "@/components/layout/BottomNav";
import { TopBar } from "@/components/layout/TopBar";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <TopBar />
      <main className="px-4 py-6 pb-24 md:px-6 lg:ml-60 lg:pb-8">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
