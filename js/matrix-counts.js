// =====================================================================
// matrix-counts.js  –  NUMBERS FOR THE REQUIREMENTS MATRIX
// For every workflow: its screens (.0 nodes) and, per screen, how many
// notifications (.1, .2 ...) it shows. Everything comes from js/flow-data.js.
// =====================================================================

function screensOfWorkflow(workflow) {
  return workflow.steps.map((step) => ({ title: step.title, notifications: step.notifications.length }));
}

function totalNotifications(screens) {
  let total = 0;
  screens.forEach((screen) => { total += screen.notifications; });
  return total;
}
