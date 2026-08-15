import { CheckCircle2 } from "lucide-react";

export function StandardField({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-slate-50 px-3 py-2">
      <span className="flex items-center gap-2 text-sm font-bold text-mutedText">
        <CheckCircle2 className="h-4 w-4 text-normal" aria-hidden />
        {label}
      </span>
      {value ? <span className="font-mono text-sm font-black text-primaryNavy">{value}</span> : null}
    </div>
  );
}
