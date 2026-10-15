// =====================================================================
// draw-tree.js  –  TURNS THE DATA INTO THE TREE
//
// The tree grows from left to right:
//
//   [Sai Ram Engineering] ─ [Admin] ─┬─ [WF 01] ─ card → card
//                                    │
//                                    ╰─ [WF 02] ─ card → card → card ...
//
//   The app and role boxes line up with the first workflow; the spine goes
//   down from there to every other workflow (works for any number of workflows).
// =====================================================================

const tree = document.getElementById("tree");

// Every card in order. The popup's Previous / Next buttons walk through this list.
const allCards = [];


// ---------- one card (a screen or a notification) ----------
function makeCard(card, cardNumber, stepNumber, listIndex) {
  const kind = card.type === "screen" ? "screen" : "notification";   // used as a CSS class

  let picture;
  if (card.img) {
    // the full screenshot; its own width/height shape decides how tall the card is
    picture = `<img src="${card.img}" alt="${safeText(card.title)}">`;
  } else {
    picture = `<div class="no-picture">No screenshot yet</div>`;
  }

  // [screenshot with the step number on its corner]
  // [coloured label: "SCREEN 2" + title]
  // description
  return `
    <div class="card ${kind}" data-index="${listIndex}" tabindex="0" role="button">
      <div class="card-picture">
        ${picture}
        <span class="step-circle">${stepNumber}</span>
      </div>
      <div class="card-label"><span>${capital(kind)} ${cardNumber}</span>${safeText(card.title)}</div>
      <div class="card-text">${safeText(card.desc)}</div>
    </div>`;
}

// the arrow between two cards
function makeArrow() {
  return `<div class="arrow"><span class="arrow-line"></span><span class="arrow-head"></span></div>`;
}


// ---------- one workflow branch: workflow box + its cards in a row ----------
function makeWorkflowBranch(workflow, workflowIndex) {
  let screenCount = 0;
  let notificationCount = 0;
  const cardParts = [];

  workflow.cards.forEach((card, position) => {
    // screens and notifications are numbered separately: Screen 1, Screen 2, Notification 1 ...
    let cardNumber;
    if (card.type === "screen") {
      screenCount++;
      cardNumber = screenCount;
    } else {
      notificationCount++;
      cardNumber = notificationCount;
    }

    allCards.push({ card, workflow, cardNumber, stepNumber: position + 1 });
    cardParts.push(makeCard(card, cardNumber, position + 1, allCards.length - 1));
  });

  return `
    <div class="branch" id="workflow-${workflowIndex}">
      <div class="workflow-holder">
        <div class="node workflow-node">
          <span class="node-code">${workflow.code}</span>
          <b>${safeText(workflow.title)}</b>
          <span class="node-counts">
            <span><i class="legend-dot screen-dot"></i>${withWord(screenCount, "screen")}</span>
            <span><i class="legend-dot notification-dot"></i>${withWord(notificationCount, "notification")}</span>
          </span>
        </div>
      </div>
      <div class="start-line"></div>
      <div class="card-row">${cardParts.join(makeArrow())}</div>
    </div>`;
}


// ---------- the whole tree ----------
function drawTree() {
  const totalScreens = countInAllWorkflows("screen");
  const totalNotifications = countInAllWorkflows("notification");

  const branchesHtml = WORKFLOWS.map(makeWorkflowBranch).join("");

  tree.innerHTML = `
    <div class="tree-holder">
      <div class="node root-node">
        <span class="node-code">APPLICATION</span>
        <b>${APP_NAME}</b>
        <div class="root-stats">
          <div><strong>${WORKFLOWS.length}</strong><span>Workflows</span></div>
          <div><strong>${totalScreens}</strong><span>Screens</span></div>
          <div><strong>${totalNotifications}</strong><span>Notifications</span></div>
        </div>
      </div>
    </div>
    <div class="stub"></div>
    <div class="tree-holder">
      <div class="node role-node">
        <span class="role-icon">AD</span>
        <span class="node-code">USER ROLE</span>
        <b>${safeText(USER_ROLE)}</b>
      </div>
    </div>
    <div class="stub"></div>
    <div class="branches">${branchesHtml}</div>`;

  document.getElementById("summary").textContent =
    `· ${withWord(WORKFLOWS.length, "workflow")} · ${withWord(totalScreens, "screen")} · ` +
    `${withWord(totalNotifications, "notification")}`;
}
