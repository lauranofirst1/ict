export type ValueState = "LOW" | "NORMAL" | "HIGH";
export type Severity = "normal" | "warning" | "danger" | "fault";
export type IncidentStatus = "진행 중" | "종료";
export type ControlResult = "PENDING" | "SUCCESS" | "FAILED";

export interface Tank {
  id: string;
  name: string;
  temperature: number;
  threshold: number;
  dissolvedOxygen: number;
  salinity: number;
  valueState: ValueState;
  pumpStatus: "정상" | "펌프 정지" | "점검 필요";
  oxygenStatus: "대기" | "실행 중" | "성공" | "실패";
  lastMeasured: string;
  severity: Severity;
  readings: TemperaturePoint[];
}

export interface TemperaturePoint {
  time: string;
  temperature: number;
  marker?: "경보" | "대응" | "실패" | "복구" | "안정화";
}

export interface IncidentEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  type: "alert" | "execution" | "failure" | "recovery" | "success" | "stable";
  meta?: string;
}

export interface Incident {
  id: string;
  event: "WATER_TEMP_HIGH";
  type: "고수온";
  tankId: string;
  tankName: string;
  temperature: number;
  threshold: number;
  alertTime: string;
  firstResponseTime: string;
  responseSeconds: number;
  status: IncidentStatus;
  controlFailures: number;
  highestTemperature: number;
  statusCode: string;
  statusName: string;
  controlId: string;
  source: string;
  areaCode: string;
  recoveryTime: string;
  successTime: string;
  stabilizedTime: string;
  events: IncidentEvent[];
  readings: TemperaturePoint[];
}

export interface Report {
  id: string;
  incidentId: string;
  incidentType: string;
  period: string;
  responseTime: string;
  controlAttempts: number;
  failures: number;
  mortalityRate: number;
  createdAt: string;
  validationStatus: "검증 완료" | "검증 대기";
  lastHash: string;
  records: number;
}

export interface ControlCommandResult {
  controlId: string;
  result: ControlResult;
  statusCode: string;
  statusName: string;
  startTime: string;
  receivedAt: string;
  message: string;
}
