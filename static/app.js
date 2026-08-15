const state = {
  activeIncident: null,
};

const $ = (selector) => document.querySelector(selector);

async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
  return response.json();
}

function statusClass(valueState, status) {
  if (status !== "0x00") return "fault";
  return valueState === "high" ? "high" : "normal";
}

function render(data) {
  state.activeIncident = data.activeIncident;
  $("#incidentText").textContent = data.activeIncident || "대기 중";
  $("#queueText").textContent = `${data.offlineQueue.filter((item) => item.sync === "pending").length}건`;
  $("#reportButton").disabled = !data.activeIncident;
  $("#capXml").textContent = data.capXml || "경보를 수신하면 CAP XML이 표시됩니다.";

  const latestAlert = data.alerts[data.alerts.length - 1];
  const notification = $("#notification");
  if (latestAlert) {
    notification.classList.remove("hidden");
    $("#alertHeadline").textContent = latestAlert.headline;
    $("#alertDescription").textContent = latestAlert.description;
    $("#alertIncident").textContent = latestAlert.incidents;
  } else {
    notification.classList.add("hidden");
  }

  $("#tankGrid").innerHTML = data.tankStates
    .map((tank) => `
      <article class="tank-card ${statusClass(tank.value_state, tank.status)}">
        <div>
          <span>${tank.actuator_id}</span>
          <strong>${tank.value.toFixed(1)}°C</strong>
        </div>
        <p>${tank.value_state.toUpperCase()}</p>
        <small>Status ${tank.status} · ${tank.status_label}</small>
      </article>
    `)
    .join("");

  $("#timeline").innerHTML = data.timeline.length
    ? data.timeline.map((event) => `
        <li>
          <time>${new Date(event.time).toLocaleString("ko-KR")}</time>
          <strong>${event.title}</strong>
          <span>${event.standard}</span>
          <code>${event.hash.slice(0, 16)}</code>
        </li>
      `).join("")
    : `<li class="empty">아직 사고 기록이 없습니다.</li>`;

  const latestResult = data.results[data.results.length - 1];
  if (latestResult) {
    $("#oxygenButton").textContent = `기록됨: 실패 / ${latestResult.status_label}`;
    $("#oxygenButton").disabled = true;
  }
}

async function load() {
  render(await api("/api/state"));
}

$("#alertButton").addEventListener("click", async () => {
  render(await api("/api/alert/replay", { method: "POST" }));
});

$("#oxygenButton").addEventListener("click", async () => {
  render(await api("/api/actions/oxygen", { method: "POST" }));
});

$("#syncButton").addEventListener("click", async () => {
  render(await api("/api/sync", { method: "POST" }));
});

$("#reportButton").addEventListener("click", () => {
  if (state.activeIncident) {
    window.open(`/api/report/${encodeURIComponent(state.activeIncident)}`, "_blank");
  }
});

load();
