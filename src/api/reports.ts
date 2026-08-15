import { apiGet, apiPost, delayed, DEMO_MODE } from "@/api/client";
import { reports } from "@/mocks/reports";
import type { Report } from "@/types/domain";

export function getReports() {
  return DEMO_MODE ? delayed(reports) : apiGet<Report[]>("/reports");
}

export async function getReport(reportId: string) {
  if (DEMO_MODE) {
    const report = reports.find((item) => item.id === reportId) ?? reports[0];
    return delayed(report);
  }
  return apiGet<Report>(`/reports/${reportId}`);
}

export async function generateReportPdf(reportId: string) {
  if (DEMO_MODE) {
    return delayed({
      url: `/reports/${reportId}`,
      filename: `${reportId}.pdf`,
    }, 900);
  }
  return apiPost<{ url: string; filename: string }>(`/reports/${reportId}/pdf`);
}
