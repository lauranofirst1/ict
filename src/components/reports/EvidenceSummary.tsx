import { CheckCircle2, XCircle } from "lucide-react";

const facts = [
  { ok: true, text: "고수온 경보 수신" },
  { ok: true, text: "경보 후 71초 이내 대응" },
  { ok: false, text: "최초 산소 공급 실패", detail: "Status 0x0A · 펌프 정지" },
  { ok: true, text: "펌프 복구" },
  { ok: true, text: "이후 산소 공급 성공" },
];

export function EvidenceSummary() {
  return (
    <div className="grid gap-3">
      {facts.map((fact) => {
        const Icon = fact.ok ? CheckCircle2 : XCircle;
        return (
          <div key={fact.text} className="flex gap-3 rounded-lg bg-slate-50 p-4">
            <Icon className={fact.ok ? "mt-0.5 h-5 w-5 text-normal" : "mt-0.5 h-5 w-5 text-danger"} aria-hidden />
            <div>
              <p className="font-extrabold text-primaryNavy">{fact.text}</p>
              {fact.detail ? <p className="mt-1 text-sm font-bold text-danger">{fact.detail}</p> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
