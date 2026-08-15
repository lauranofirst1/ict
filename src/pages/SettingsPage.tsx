import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/common/PageHeader";

export function SettingsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader title="설정" description="데모 모드, API 연결, 기록 큐 상태를 확인합니다." />
      <Card>
        <CardHeader>
          <CardTitle>시스템 연결</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="flex justify-between rounded-lg bg-slate-50 p-4">
            <span className="font-bold text-mutedText">API Base URL</span>
            <span className="font-mono font-black text-primaryNavy">{import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000"}</span>
          </div>
          <div className="flex justify-between rounded-lg bg-slate-50 p-4">
            <span className="font-bold text-mutedText">Demo Mode</span>
            <span className="font-mono font-black text-normal">{import.meta.env.VITE_DEMO_MODE !== "false" ? "true" : "false"}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
