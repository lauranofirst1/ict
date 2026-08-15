import type { Report } from "@/types/domain";

export const reports: Report[] = [
  {
    id: "RPT-20260816-001",
    incidentId: "INC-20260816-001",
    incidentType: "고수온",
    period: "2026.08.16 00:41 ~ 01:03",
    responseTime: "1분 11초",
    controlAttempts: 2,
    failures: 1,
    mortalityRate: 8.7,
    createdAt: "2026-08-16T01:12:30+09:00",
    validationStatus: "검증 완료",
    records: 14,
    lastHash: "8de4b1a75ff98301e29ac",
  },
  {
    id: "RPT-20260810-003",
    incidentId: "INC-20260810-003",
    incidentType: "고수온",
    period: "2026.08.10 14:12 ~ 15:03",
    responseTime: "2분 00초",
    controlAttempts: 1,
    failures: 0,
    mortalityRate: 2.1,
    createdAt: "2026-08-10T15:18:20+09:00",
    validationStatus: "검증 완료",
    records: 9,
    lastHash: "41fc9e72bd811f7732ab",
  },
];
