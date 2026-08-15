import { AlertTriangle } from "lucide-react";

export function ErrorState({ message = "데이터를 불러오지 못했습니다." }: { message?: string }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-borderLine bg-white p-8 text-center">
      <AlertTriangle className="h-8 w-8 text-warning" aria-hidden />
      <p className="font-bold text-primaryNavy">{message}</p>
    </div>
  );
}
