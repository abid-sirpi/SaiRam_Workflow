// =====================================================================
// matrix-counts.js  –  WORKS OUT THE NUMBERS FOR THE REQUIREMENTS MATRIX
//
// For every workflow we list its screens, and for every screen how many
// notifications it shows. Everything comes from js/flow-data.js:
//   - a notification belongs to the screen just before it
//   - a notification that comes before the first screen belongs to the first screen
// =====================================================================

// Returns a list like:  [ { title: "Sign In", notifications: 1 }, ... ]
function screensOfWorkflow(workflow) {
  const screens = [];
  let notificationsBeforeFirstScreen = 0;

  workflow.cards.forEach((card) => {
    if (card.type === "screen") {
      screens.push({ title: card.title, notifications: 0 });

      // the first screen also gets any notifications that came before it
      if (screens.length === 1) {
        screens[0].notifications = notificationsBeforeFirstScreen;
      }
    } else if (screens.length === 0) {
      notificationsBeforeFirstScreen++;
    } else {
      screens[screens.length - 1].notifications++;
    }
  });

  return screens;
}

// Adds up the notifications of all screens in a list
function totalNotifications(screens) {
  let total = 0;
  screens.forEach((screen) => {
    total += screen.notifications;
  });
  return total;
}

// All workflows that belong to one persona (a workflow with no "persona" belongs to persona 1)
function workflowsOfPersona(personaNumber) {
  return WORKFLOWS.filter((workflow) => (workflow.persona || 1) === personaNumber);
}
