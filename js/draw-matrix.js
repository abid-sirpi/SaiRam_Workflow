// =====================================================================
// draw-matrix.js  –  BUILDS THE REQUIREMENTS MATRIX
//
//   Personas            -> one card per persona (Sai Ram has one: UP 1 Admin)
//   Relationship Matrix -> one card per workflow:
//
//        1. Sign In                       [ 1¹ ]  <- screens, notifications
//        [ 1 · 1 ]                                <- screen 1 shows 1 notification
// =====================================================================

const personaList = document.getElementById("personaList");
const matrixGrid = document.getElementById("matrixGrid");


// ---------- one persona card ----------
function makePersonaCard(persona) {
  const workflows = workflowsOfPersona(persona.number);

  let screens = 0;
  let notifications = 0;
  workflows.forEach((workflow) => {
    screens += countInWorkflow(workflow, "screen");
    notifications += countInWorkflow(workflow, "notification");
  });

  return `
    <div class="persona-card">
      <span class="persona-icon"><i class="icon-head"></i><i class="icon-body"></i></span>
      <div>
        <b>UP ${persona.number} – User Persona ${persona.number}: ${safeText(persona.name)}</b>
        <small>${safeText(persona.detail)}</small>
        <small class="persona-counts">
          ${withWord(workflows.length, "workflow")} ·
          <span class="screen-number">${withWord(screens, "screen")}</span> ·
          <span class="notification-number">${withWord(notifications, "notification")}</span>
        </small>
      </div>
    </div>`;
}


// ---------- one small cell: "screen number · notifications on that screen" ----------
function makeCell(screen, screenNumber) {
  const hint = `Screen ${screenNumber} – ${screen.title}: ${withWord(screen.notifications, "notification")}`;
  return `
    <span class="cell" title="${safeText(hint)}">
      <b class="screen-number">${screenNumber}</b><span class="cell-dot">·</span><b class="notification-number">${screen.notifications}</b>
    </span>`;
}


// ---------- one workflow card ----------
function makeMatrixCard(workflow, index) {
  const screens = screensOfWorkflow(workflow);
  const notifications = totalNotifications(screens);
  const cells = screens.map((screen, i) => makeCell(screen, i + 1)).join("");

  return `
    <div class="matrix-card">
      <div class="matrix-card-top">
        <span class="matrix-title">WF ${String(workflow.number).padStart(2, "0")}: ${safeText(workflow.title)}</span>
        <span class="count-badge" title="${withWord(screens.length, "screen")}, ${withWord(notifications, "notification")}">
          <b class="screen-number">${screens.length}</b><sup class="notification-number">${notifications}</sup>
        </span>
      </div>
      <div class="cell-row">${cells}</div>
    </div>`;
}


// ---------- the whole sheet ----------
function drawMatrix() {
  document.getElementById("versionText").textContent = MATRIX_VERSION;
  document.getElementById("versionDate").textContent = MATRIX_DATE;

  personaList.innerHTML = PERSONAS.map(makePersonaCard).join("");
  matrixGrid.innerHTML = WORKFLOWS.map(makeMatrixCard).join("");
}
