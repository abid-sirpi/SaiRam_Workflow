// =====================================================================
// helpers.js  –  SMALL REUSABLE FUNCTIONS
// =====================================================================

// Makes text safe to put inside HTML (stops "<" or "&" from breaking the page)
function safeText(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// How many cards of one type ("screen" or "notification") are in one workflow
function countInWorkflow(workflow, type) {
  return workflow.cards.filter((card) => card.type === type).length;
}

// How many cards of one type are in ALL workflows
function countInAllWorkflows(type) {
  let total = 0;
  WORKFLOWS.forEach((workflow) => {
    total += countInWorkflow(workflow, type);
  });
  return total;
}

// 1 -> "1 screen", 3 -> "3 screens"
function withWord(number, word) {
  return number + " " + word + (number === 1 ? "" : "s");
}

// "screen" -> "Screen"
function capital(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// true on phones (same width as the "phones" part of css/style.css)
function isSmallScreen() {
  return window.matchMedia("(max-width: 760px)").matches;
}

// switches the stacked phone tree on or off (see "phones: the tree" in css/style.css)
function updatePhoneLayout() {
  document.body.classList.toggle("phone-layout", isSmallScreen());
}

// waits a moment (used before taking the PDF picture, so the page has finished changing)
function wait(milliseconds) {
  return new Promise((done) => setTimeout(done, milliseconds));
}
