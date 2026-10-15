// =====================================================================
// zoom-controls.js  –  ZOOM IN, ZOOM OUT, FIT, 100%
// =====================================================================

const drawingArea = document.getElementById("drawingArea");
const zoomText = document.getElementById("zoomText");

let zoomLevel = 1;   // 1 = 100%

// Set the zoom (kept between 5% and 300%)
function setZoom(value) {
  zoomLevel = Math.min(3, Math.max(0.05, value));
  tree.style.zoom = zoomLevel;
  zoomText.textContent = Math.round(zoomLevel * 100) + "%";
}

// Shrink the tree until all of it fits on the screen
function fitToScreen() {
  setZoom(1);   // measure at 100% first

  // on phones the tree is stacked top-to-bottom and already fits the width
  if (isSmallScreen()) return;

  const widthFit = drawingArea.clientWidth / tree.offsetWidth;
  const heightFit = drawingArea.clientHeight / tree.offsetHeight;
  setZoom(Math.min(widthFit, heightFit, 1));

  // Browsers keep very small text from shrinking, so check again and shrink a little more if needed
  for (let i = 0; i < 5; i++) {
    const size = tree.getBoundingClientRect();
    if (size.width <= drawingArea.clientWidth && size.height <= drawingArea.clientHeight) break;
    const shrink = Math.min(drawingArea.clientWidth / size.width, drawingArea.clientHeight / size.height);
    setZoom(zoomLevel * shrink * 0.98);
  }
}

document.getElementById("zoomInButton").onclick = () => setZoom(zoomLevel * 1.25);
document.getElementById("zoomOutButton").onclick = () => setZoom(zoomLevel / 1.25);
document.getElementById("fitButton").onclick = () => fitToScreen();
document.getElementById("actualSizeButton").onclick = () => setZoom(1);

// Ctrl + mouse wheel (or touchpad pinch) zooms. Normal wheel just scrolls.
drawingArea.addEventListener("wheel", (event) => {
  if (!event.ctrlKey && !event.metaKey) return;
  event.preventDefault();
  setZoom(zoomLevel * Math.exp(-event.deltaY * 0.01));
}, { passive: false });
