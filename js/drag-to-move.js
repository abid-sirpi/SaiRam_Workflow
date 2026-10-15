// =====================================================================
// drag-to-move.js  –  CLICK AND DRAG THE BACKGROUND TO MOVE AROUND
// =====================================================================

let dragStartPoint = null;   // null = not dragging

drawingArea.addEventListener("pointerdown", (event) => {
  // only the mouse (fingers already scroll by themselves),
  // only the left button, and not when clicking on a card
  if (event.pointerType !== "mouse") return;
  if (event.button !== 0 || event.target.closest(".card")) return;

  dragStartPoint = {
    mouseX: event.clientX,
    mouseY: event.clientY,
    scrollX: drawingArea.scrollLeft,
    scrollY: drawingArea.scrollTop,
  };
  drawingArea.classList.add("dragging");
});

window.addEventListener("pointermove", (event) => {
  if (!dragStartPoint) return;
  drawingArea.scrollLeft = dragStartPoint.scrollX - (event.clientX - dragStartPoint.mouseX);
  drawingArea.scrollTop = dragStartPoint.scrollY - (event.clientY - dragStartPoint.mouseY);
});

function stopDragging() {
  dragStartPoint = null;
  drawingArea.classList.remove("dragging");
}
window.addEventListener("pointerup", stopDragging);
window.addEventListener("pointercancel", stopDragging);
