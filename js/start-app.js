// =====================================================================
// start-app.js  –  RUNS WHEN THE PAGE OPENS
// =====================================================================

updatePhoneLayout();   // 0. stacked tree on phones           (helpers.js)
drawTree();            // 1. draw the tree and cards          (draw-tree.js)
makeWorkflowTabs();    // 2. make the tabs under the top bar   (workflow-tabs.js)
fitToScreen();         // 3. show the whole tree on screen     (zoom-controls.js)

// Fit again, but only while the "Overview" tab is selected
function fitAgainIfOverview() {
  const overviewTab = document.querySelector(".tab");
  if (overviewTab && overviewTab.classList.contains("active")) fitToScreen();
  else if (isSmallScreen()) setZoom(1);   // phones always use 100% (stacked tree)
}

// the font and the screenshots change the size of the cards, so fit again once they have loaded
if (document.fonts) document.fonts.ready.then(fitAgainIfOverview);
window.addEventListener("load", fitAgainIfOverview);

// when the window changes size: phone or desktop tree, then fit again
window.addEventListener("resize", () => {
  updatePhoneLayout();
  fitAgainIfOverview();
});
