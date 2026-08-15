import { apiGet, apiPost, delayed, DEMO_MODE } from "@/api/client";
import { incidents } from "@/mocks/incidents";
import type { ControlCommandResult, Incident } from "@/types/domain";

export function getIncidents() {
  return DEMO_MODE ? delayed(incidents) : apiGet<Incident[]>("/incidents");
}

export async function getIncident(incidentId: string) {
  if (DEMO_MODE) {
    const incident = incidents.find((item) => item.id === incidentId) ?? incidents[0];
    return delayed(incident);
  }
  return apiGet<Incident>(`/incidents/${incidentId}`);
}

export async function executeOxygenControl(incidentId: string) {
  if (DEMO_MODE) {
    const incident = incidents.find((item) => item.id === incidentId) ?? incidents[0];
    return delayed<ControlCommandResult>(
      {
        controlId: incident.controlId,
        result: "FAILED",
        statusCode: incident.statusCode,
        statusName: incident.statusName,
        startTime: incident.firstResponseTime,
        receivedAt: "2026-08-16T00:42:15+09:00",
        message: "대응 명령은 정상적으로 기록되었습니다. 설비에서 실행되지 않았습니다.",
      },
      2000,
    );
  }
  return apiPost<ControlCommandResult>(`/incidents/${incidentId}/controls/oxygen`, {
    value: 120,
  });
}
