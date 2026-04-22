const oneLinerEl = document.getElementById("oneLiner");
const techFlowEl = document.getElementById("techFlow");
const runDemoBtn = document.getElementById("runDemoBtn");
const steps = Array.from(document.querySelectorAll(".sim-step"));
const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const panels = Array.from(document.querySelectorAll(".tab-panel"));
const lifecycleBtn = document.getElementById("runApiLifecycleBtn");
const securityMode = document.getElementById("securityMode");
const lifecycleStages = [
  document.getElementById("stageCreate"),
  document.getElementById("stageSecure"),
  document.getElementById("stageMonitor"),
];
const logList = document.getElementById("monitorLog");
const kpiApis = document.getElementById("kpiApis");
const kpiAuth = document.getElementById("kpiAuth");
const kpiLatency = document.getElementById("kpiLatency");
const kpiErrors = document.getElementById("kpiErrors");

async function loadPitch() {
  try {
    const response = await fetch("/api/pitch");
    const data = await response.json();

    oneLinerEl.textContent = data.one_liner;
    techFlowEl.textContent = data.flow;
  } catch (error) {
    oneLinerEl.textContent =
      "Jitterbit connects systems, automates workflows, and exposes integrations as APIs.";
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function switchTab(targetId) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === targetId);
  });

  panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === targetId);
  });
}

function appendLog(message) {
  const row = document.createElement("li");
  const time = new Date().toLocaleTimeString([], { hour12: false });
  row.innerHTML = `<span>${time}</span><span>${message}</span>`;
  logList.prepend(row);

  while (logList.children.length > 6) {
    logList.removeChild(logList.lastChild);
  }
}

async function runWorkflowDemo() {
  runDemoBtn.disabled = true;
  runDemoBtn.textContent = "Running...";

  for (const step of steps) {
    steps.forEach((item) => item.classList.remove("active"));
    step.classList.add("active");
    await sleep(900);
  }

  await sleep(350);
  steps.forEach((item) => item.classList.remove("active"));
  runDemoBtn.disabled = false;
  runDemoBtn.textContent = "Run Demo Flow";
}

async function runApiLifecycleDemo() {
  lifecycleBtn.disabled = true;
  lifecycleBtn.textContent = "Running...";
  lifecycleStages.forEach((stage) => stage.classList.remove("active"));

  appendLog("Create step started: generating API from iPaaS integration.");
  lifecycleStages[0].classList.add("active");
  await sleep(900);

  const selectedSecurity = securityMode.value;
  appendLog(`Secure step applied policy: ${selectedSecurity}.`);
  lifecycleStages[1].classList.add("active");
  await sleep(900);

  appendLog("Monitor step enabled with live traffic analytics and alerts.");
  lifecycleStages[2].classList.add("active");

  kpiApis.textContent = "13";
  kpiAuth.textContent = "99.1%";
  kpiLatency.textContent = "132 ms";
  kpiErrors.textContent = "0.14%";

  await sleep(600);
  lifecycleBtn.disabled = false;
  lifecycleBtn.textContent = "Run Lifecycle Demo";
}

runDemoBtn.addEventListener("click", runWorkflowDemo);
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});
lifecycleBtn.addEventListener("click", runApiLifecycleDemo);
loadPitch();
