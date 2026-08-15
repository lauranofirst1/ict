from __future__ import annotations

import hashlib
import html
import json
from dataclasses import asdict, dataclass, field
from datetime import datetime, timedelta, timezone
from typing import Any
from xml.etree import ElementTree as ET


KST = timezone(timedelta(hours=9))


STATUS_CODES = {
    "0x00": "정상",
    "0x0A": "펌프 정지",
    "0x0B": "취수구 막힘",
    "0x0C": "배관 파손",
}


VALUE_STATES = {"low", "normal", "high"}


@dataclass
class TankState:
    actuator_id: str
    value_time: str
    value: float
    value_state: str
    status: str
    unit: str = "degC"

    def validate(self) -> None:
        if self.value_state not in VALUE_STATES:
            raise ValueError("TTAK.KO-10.1569 ValueState must be low, normal, or high")
        if self.status not in STATUS_CODES:
            raise ValueError("Unknown TTAK.KO-10.1569 Status code")


@dataclass
class ControlExecution:
    control_id: str
    incident_id: str
    actuator_id: str
    control_value: str
    control_start_time: str
    control_end_time: str | None = None


@dataclass
class ControlResult:
    control_id: str
    incident_id: str
    actuator_id: str
    result: str
    status: str
    result_time: str
    reason: str

    def validate(self) -> None:
        if self.result not in {"success", "failure"}:
            raise ValueError("Control result must be success or failure")
        if self.status not in STATUS_CODES:
            raise ValueError("Unknown TTAK.KO-10.1569 Status code")


@dataclass
class CapAlert:
    identifier: str
    sender: str
    sent: str
    source: str
    event: str
    severity: str
    urgency: str
    incidents: str
    references: str
    area_code: str
    headline: str
    description: str


@dataclass
class Event:
    kind: str
    title: str
    time: str
    standard: str
    payload: dict[str, Any]
    previous_hash: str
    hash: str


@dataclass
class DemoStore:
    farm: dict[str, Any]
    tank_states: list[TankState]
    alerts: list[CapAlert] = field(default_factory=list)
    executions: list[ControlExecution] = field(default_factory=list)
    results: list[ControlResult] = field(default_factory=list)
    timeline: list[Event] = field(default_factory=list)
    offline_queue: list[dict[str, Any]] = field(default_factory=list)
    active_cap_xml: str = ""


def now_iso() -> str:
    return datetime.now(KST).replace(microsecond=0).isoformat()


def parse_cap(xml_text: str) -> CapAlert:
    root = ET.fromstring(xml_text)

    def text(path: str) -> str:
        node = root.find(path)
        return node.text.strip() if node is not None and node.text else ""

    info = root.find("info")
    area = info.find("area") if info is not None else None
    geocode = area.find("geocode") if area is not None else None

    area_code = ""
    if geocode is not None:
        value_name = geocode.findtext("valueName", "")
        if value_name == "KR.areaCode":
            area_code = geocode.findtext("value", "")

    return CapAlert(
        identifier=text("identifier"),
        sender=text("sender"),
        sent=text("sent"),
        source=text("source"),
        references=text("references"),
        incidents=text("incidents"),
        event=info.findtext("event", "") if info is not None else "",
        severity=info.findtext("severity", "") if info is not None else "",
        urgency=info.findtext("urgency", "") if info is not None else "",
        headline=info.findtext("headline", "") if info is not None else "",
        description=info.findtext("description", "") if info is not None else "",
        area_code=area_code,
    )


def build_demo_cap(sent: str) -> str:
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<alert>
  <identifier>CAP-20260816-JEJU-WTEMP-001</identifier>
  <sender>auto-sensor.jeju-west.example</sender>
  <sent>{sent}</sent>
  <status>Actual</status>
  <msgType>Alert</msgType>
  <scope>Restricted</scope>
  <source>tank-sensor-FARM-JW-017</source>
  <incidents>INC-20260816-FARM-JW-017-HIGHTEMP</incidents>
  <references>risa.jeju.example,CAP-20260815-JEJU-WTEMP-000,2026-08-15T22:10:00+09:00</references>
  <info>
    <category>Met</category>
    <event>고수온 경보</event>
    <urgency>Immediate</urgency>
    <severity>Severe</severity>
    <certainty>Observed</certainty>
    <headline>서부 수조 3번 고수온 위험</headline>
    <description>수조 수온이 29.4도로 상승해 산소 투입 대응이 필요합니다.</description>
    <eventCode><valueName>TTAK.KO-10.1569.ValueState</valueName><value>high</value></eventCode>
    <area>
      <areaDesc>제주 서부 육상 넙치 양식장</areaDesc>
      <geocode><valueName>KR.areaCode</valueName><value>5011025021</value></geocode>
    </area>
  </info>
</alert>"""


def hash_event(kind: str, payload: dict[str, Any], previous_hash: str) -> str:
    raw = json.dumps(
        {"kind": kind, "payload": payload, "previous_hash": previous_hash},
        ensure_ascii=False,
        sort_keys=True,
    )
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


class EvidenceLedger:
    def __init__(self, store: DemoStore):
        self.store = store

    def state(self) -> dict[str, Any]:
        return {
            "farm": self.store.farm,
            "tankStates": [self._tank_view(t) for t in self.store.tank_states],
            "alerts": [asdict(a) for a in self.store.alerts],
            "executions": [asdict(e) for e in self.store.executions],
            "results": [self._result_view(r) for r in self.store.results],
            "timeline": [asdict(e) for e in self.store.timeline],
            "offlineQueue": self.store.offline_queue,
            "activeIncident": self.store.alerts[-1].incidents if self.store.alerts else None,
            "capXml": self.store.active_cap_xml,
        }

    def replay_alert(self) -> dict[str, Any]:
        if self.store.alerts:
            return self.state()

        alert = parse_cap(build_demo_cap(now_iso()))
        self.store.active_cap_xml = build_demo_cap(alert.sent)
        self.store.alerts.append(alert)
        self._append_event(
            "alert",
            "CAP 고수온 경보 수신",
            alert.sent,
            "TTAK.OT-06.0055/R4",
            asdict(alert),
        )
        return self.state()

    def record_oxygen_response(self) -> dict[str, Any]:
        if not self.store.alerts:
            self.replay_alert()

        alert = self.store.alerts[-1]
        start = datetime.now(KST).replace(microsecond=0)
        end = start + timedelta(seconds=12)
        control = ControlExecution(
            control_id="CTRL-OXY-0001",
            incident_id=alert.incidents,
            actuator_id="ACT-OXYGEN-DIFFUSER-03",
            control_value="oxygen_injection:increase",
            control_start_time=start.isoformat(),
            control_end_time=end.isoformat(),
        )
        result = ControlResult(
            control_id=control.control_id,
            incident_id=alert.incidents,
            actuator_id=control.actuator_id,
            result="failure",
            status="0x0A",
            result_time=(end + timedelta(seconds=4)).isoformat(),
            reason="취수 펌프 정지로 산소 투입 명령이 수조 상태에 반영되지 않음",
        )
        result.validate()

        if not self.store.executions:
            self.store.executions.append(control)
            self.store.results.append(result)
            self.store.offline_queue.append(
                {"type": "control_result", "control_id": control.control_id, "sync": "pending"}
            )
            self._append_event(
                "control_execution",
                "알림 액션: 산소 투입 명령",
                control.control_start_time,
                "TTAK.KO-10.1569 table 5-3",
                asdict(control),
            )
            self._append_event(
                "control_result",
                "제어 결과: 실패 / 펌프 정지",
                result.result_time,
                "TTAK.KO-10.1569 table 5-4",
                asdict(result),
            )
        return self.state()

    def sync_offline_queue(self) -> dict[str, Any]:
        for item in self.store.offline_queue:
            item["sync"] = "sent"
            item["synced_at"] = now_iso()
        return self.state()

    def report_html(self, incident_id: str) -> str:
        matching_alerts = [a for a in self.store.alerts if a.incidents == incident_id]
        if not matching_alerts:
            return "<h1>사고 기록 없음</h1>"

        alert = matching_alerts[-1]
        executions = [e for e in self.store.executions if e.incident_id == incident_id]
        results = [r for r in self.store.results if r.incident_id == incident_id]
        mortality = mortality_rate(
            self.store.farm["stocked_count"], self.store.farm["shipped_count"]
        )
        failed = len([r for r in results if r.result == "failure"])
        timeline_rows = "".join(
            f"<tr><td>{html.escape(e.time)}</td><td>{html.escape(e.title)}</td>"
            f"<td>{html.escape(e.standard)}</td><td><code>{e.hash[:16]}</code></td></tr>"
            for e in self.store.timeline
        )
        status_rows = "".join(
            f"<tr><td>{html.escape(r.actuator_id)}</td><td>{html.escape(r.result)}</td>"
            f"<td>{html.escape(r.status)} {html.escape(STATUS_CODES[r.status])}</td>"
            f"<td>{html.escape(r.reason)}</td></tr>"
            for r in results
        )

        return f"""<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <title>사고 증빙 리포트 - {html.escape(incident_id)}</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body class="report-page">
  <main class="report">
    <button class="print-button" onclick="window.print()">PDF로 저장</button>
    <h1>고수온 폐사 사고 증빙 리포트</h1>
    <section>
      <h2>사고 식별</h2>
      <dl>
        <dt>incidents</dt><dd>{html.escape(alert.incidents)}</dd>
        <dt>source</dt><dd>{html.escape(alert.source)}</dd>
        <dt>geocode</dt><dd>{html.escape(alert.area_code)}</dd>
        <dt>references</dt><dd>{html.escape(alert.references)}</dd>
      </dl>
    </section>
    <section>
      <h2>핵심 수치</h2>
      <div class="metric-row">
        <div><strong>{mortality:.2f}%</strong><span>평균 폐사율, 1525-Part1 수식 6-2</span></div>
        <div><strong>{failed}</strong><span>제어 실패 건수</span></div>
        <div><strong>{len(executions)}</strong><span>대응 명령 건수</span></div>
      </div>
    </section>
    <section>
      <h2>제어 결과</h2>
      <table><thead><tr><th>구동기</th><th>결과</th><th>Status</th><th>사유</th></tr></thead><tbody>{status_rows}</tbody></table>
    </section>
    <section>
      <h2>해시 체인 타임라인</h2>
      <table><thead><tr><th>시각</th><th>기록</th><th>표준</th><th>해시</th></tr></thead><tbody>{timeline_rows}</tbody></table>
    </section>
  </main>
</body>
</html>"""

    def _append_event(
        self, kind: str, title: str, time: str, standard: str, payload: dict[str, Any]
    ) -> None:
        previous = self.store.timeline[-1].hash if self.store.timeline else "GENESIS"
        digest = hash_event(kind, payload, previous)
        self.store.timeline.append(
            Event(
                kind=kind,
                title=title,
                time=time,
                standard=standard,
                payload=payload,
                previous_hash=previous,
                hash=digest,
            )
        )

    def _tank_view(self, tank: TankState) -> dict[str, Any]:
        tank.validate()
        data = asdict(tank)
        data["status_label"] = STATUS_CODES[tank.status]
        return data

    def _result_view(self, result: ControlResult) -> dict[str, Any]:
        result.validate()
        data = asdict(result)
        data["status_label"] = STATUS_CODES[result.status]
        return data


def mortality_rate(stocked_count: int, shipped_count: int) -> float:
    if stocked_count <= 0:
        raise ValueError("stocked_count must be positive")
    if shipped_count < 0 or shipped_count > stocked_count:
        raise ValueError("shipped_count must be between 0 and stocked_count")
    return (stocked_count - shipped_count) / stocked_count * 100


def build_demo_store() -> DemoStore:
    states = [
        TankState("TANK-01-WTEMP", "2026-08-16T00:20:00+09:00", 27.8, "normal", "0x00"),
        TankState("TANK-02-WTEMP", "2026-08-16T00:20:00+09:00", 28.6, "high", "0x00"),
        TankState("TANK-03-WTEMP", "2026-08-16T00:20:00+09:00", 29.4, "high", "0x0A"),
    ]
    for state in states:
        state.validate()
    return DemoStore(
        farm={
            "name": "제주 서부 유수식 넙치 양식장",
            "area_code": "5011025021",
            "stocked_count": 120000,
            "shipped_count": 91800,
            "offline_mode": True,
        },
        tank_states=states,
    )
