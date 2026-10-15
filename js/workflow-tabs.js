// =====================================================================
// workflow-tabs.js  –  TABS UNDER THE TOP BAR
// "Overview" fits the whole tree. Each other tab jumps to one workflow.
// =====================================================================

function makeWorkflowTabs() {
  const holder = document.getElementById("workflowTabs");
  const tabs = [];

  // Underline the clicked tab, remove it from the rest
  function highlight(clickedTab) {
    tabs.forEach((tab) => tab.classList.toggle("active", tab === clickedTab));
  }

  // "Overview" tab
  const overview = document.createElement("button");
  overview.className = "tab";
  overview.textContent = "Overview";
  overview.onclick = () => {
    fitToScreen();
    highlight(overview);
  };
  holder.appendChild(overview);
  tabs.push(overview);

  // One tab per workflow
  WORKFLOWS.forEach((workflow, index) => {
    const tab = document.createElement("button");
    tab.className = "tab";
    tab.innerHTML = `<span class="tab-code">${workflow.code}</span>${safeText(workflow.title)}`;
    tab.onclick = () => {
      goToWorkflow(index);
      highlight(tab);
    };
    holder.appendChild(tab);
    tabs.push(tab);
  });

  highlight(overview);
}

// Zoom in to a readable size and scroll so that workflow is at the top left
function goToWorkflow(index) {
  setZoom(isSmallScreen() ? 1 : 0.75);
  document.getElementById("workflow-" + index).scrollIntoView({
    behavior: "smooth",
    block: "start",
    inline: "start",
  });
}
