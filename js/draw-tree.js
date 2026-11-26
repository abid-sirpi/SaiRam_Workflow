// =====================================================================
// draw-tree.js  –  TURNS THE DATA INTO THE UWSN TREE
//
// Follows the UWSN guidance (four tiers, left to right):
//
//   Tier 1  [Application]        Tier 2  [UP 1]   Tier 3  [WF 01]   Tier 4  screen → screen → … ┄ [WF Summary]
//           [Overall Summary]                                               ┊
//                                                                           notifications of that step
//
// Every node gets a code W.X.Y.Z:
//   W = user persona, X = workflow, Y = step (screen), Z = 0 for the screen,
//   1, 2 … for each notification that step shows.
//   .0 nodes are counted as screens, .1 / .2 … as notifications.
// =====================================================================

const tree = document.getElementById("tree");

// Every node in order (screens and their notifications). The popup walks through this list.
const allCards = [];

function pad2(number) {
  return String(number).padStart(2, "0");
}

// numbered caption list under a card
function makeCaptions(lines) {
  return `<ol class="captions">${lines.map((line) => `<li>${safeText(line)}</li>`).join("")}</ol>`;
}

// the screenshot (or a placeholder) inside its frame, with a small tag on the corner
function makePicture(node, tagText) {
  const picture = node.img
    ? `<img src="${node.img}" alt="${safeText(node.title)}">`
    : `<div class="no-picture">No screenshot yet</div>`;
  return `
    <div class="card-picture">
      ${picture}
      <span class="node-tag stamp">${tagText}</span>
    </div>`;
}

// ---------- one screen card (.0) ----------
function makeScreenCard(step, code, listIndex) {
  return `
    <div class="card screen" data-index="${listIndex}" tabindex="0" role="button">
      ${makePicture(step, "SCREEN")}
      <div class="card-label">${code} – ${safeText(step.title)}</div>
      ${makeCaptions(step.caps)}
    </div>`;
}

// ---------- one notification card (.1, .2 …) ----------
function makeNotificationCard(note, code, listIndex) {
  const kind = note.negative ? "negative" : "positive";
  const tag = note.negative ? "NOTIFICATION · NEGATIVE PATH" : "NOTIFICATION";
  return `
    <div class="card notification ${kind}" data-index="${listIndex}" tabindex="0" role="button">
      ${makePicture(note, tag)}
      <div class="card-label">${code} – ${safeText(note.title)}</div>
      ${makeCaptions(note.caps)}
    </div>`;
}

// the arrow between two screens
function makeArrow() {
  return `<div class="arrow"><span class="arrow-line"></span><span class="arrow-head"></span></div>`;
}


// ---------- one step: the screen and, under it, the notifications it shows ----------
function makeStep(workflow, step, stepNumber) {
  const prefix = `${workflow.persona}.${workflow.number}.${stepNumber}`;
  const screenCode = `${prefix}.0`;

  allCards.push({ node: step, workflow, code: screenCode, type: "screen" });
  const screenHtml = makeScreenCard(step, screenCode, allCards.length - 1);

  // notifications are numbered .1, .2 … in the order they appear
  const positive = [];
  const negative = [];
  step.notifications.forEach((note, i) => {
    const code = `${prefix}.${i + 1}`;
    allCards.push({ node: note, workflow, code, type: note.negative ? "negative" : "notification" });
    const html = makeNotificationCard(note, code, allCards.length - 1);
    (note.negative ? negative : positive).push(html);
  });

  function group(cards, kind, heading) {
    if (!cards.length) return "";
    return `
      <div class="notif-group ${kind}">
        <div class="notif-head">${heading} at step ${prefix} · ${withWord(cards.length, "notification")}</div>
        ${cards.join("")}
      </div>`;
  }

  return `
    <div class="step">
      ${screenHtml}
      ${group(positive, "positive", "Notifications")}
      ${group(negative, "negative", "Exception paths")}
    </div>`;
}


// ---------- one workflow lane: workflow box + its steps + WF Summary ----------
function makeWorkflowBranch(workflow, workflowIndex) {
  const steps = workflow.steps.map((step, i) => makeStep(workflow, step, i + 1));
  const screens = countInWorkflow(workflow, "screen");
  const notifications = countInWorkflow(workflow, "notification");

  return `
    <div class="branch" id="workflow-${workflowIndex}">
      <div class="workflow-holder">
        <div class="node workflow-node">
          <span class="node-code">${workflow.persona}.${workflow.number}.x.x</span>
          <b>WF ${pad2(workflow.number)}: ${safeText(workflow.title)}</b>
          <span class="node-counts">
            <span><i class="legend-dot screen-dot"></i>${withWord(screens, "screen")}</span>
            <span><i class="legend-dot notification-dot"></i>${withWord(notifications, "notification")}</span>
          </span>
        </div>
      </div>
      <div class="start-line"></div>
      <div class="card-row">
        ${steps.join(makeArrow())}
        <div class="summary-line"></div>
        <div class="wf-summary">
          <span class="wf-summary-title">WF ${pad2(workflow.number)} Summary</span>
          <span class="wf-summary-counts">Screens: ${screens}<i></i>Notifications: ${notifications}</span>
        </div>
      </div>
    </div>`;
}


// ---------- the whole tree ----------
function drawTree() {
  const totalScreens = countInAllWorkflows("screen");
  const totalNotifications = countInAllWorkflows("notification");

  const personasHtml = PERSONAS.map((persona) => {
    const workflows = workflowsOfPersona(persona.number);
    let screens = 0;
    let notifications = 0;
    workflows.forEach((w) => {
      screens += countInWorkflow(w, "screen");
      notifications += countInWorkflow(w, "notification");
    });
    const rows = WORKFLOWS
      .map((w, index) => (w.persona === persona.number ? makeWorkflowBranch(w, index) : ""))
      .join("");
    return `
      <div class="persona-row">
        <div class="tree-holder">
          <div class="node role-node">
            <span class="role-icon">UP ${persona.number}</span>
            <span class="node-code">USER PERSONA ${persona.number}</span>
            <b>User Persona ${persona.number} – ${safeText(persona.name)}</b>
            <span class="role-detail">${safeText(persona.detail)}</span>
            <span class="role-detail">${withWord(workflows.length, "workflow")} · ${withWord(screens, "screen")} · ${withWord(notifications, "notification")}</span>
          </div>
        </div>
        <div class="stub"></div>
        <div class="branches">${rows}</div>
      </div>`;
  }).join("");

  tree.innerHTML = `
    <div class="tree-holder">
      <div class="root-wrap">
        <div class="node root-node">
          <span class="node-code">APPLICATION</span>
          <b>${safeText(APP_NAME)}</b>
          <span class="root-subtitle">${safeText(APP_SUBTITLE)}</span>
        </div>
        <div class="overall-summary">
          <span class="overall-title">OVERALL SUMMARY</span>
          <div><span>Total UPs</span><b>${PERSONAS.length}</b></div>
          <div><span>Total WFs</span><b>${WORKFLOWS.length}</b></div>
          <div><span>Total Screens</span><b>${totalScreens}</b></div>
          <div><span>Total Notifications</span><b>${totalNotifications}</b></div>
        </div>
      </div>
    </div>
    <div class="stub"></div>
    <div class="personas">${personasHtml}</div>`;

  document.getElementById("summary").textContent =
    `· ${withWord(PERSONAS.length, "user persona")} · ${withWord(WORKFLOWS.length, "workflow")} · ` +
    `${withWord(totalScreens, "screen")} · ${withWord(totalNotifications, "notification")}`;
}
