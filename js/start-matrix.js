// =====================================================================
// start-matrix.js  –  RUNS WHEN THE REQUIREMENTS MATRIX PAGE OPENS
// =====================================================================

updatePhoneLayout();   // 1. one-column sheet on phones   (helpers.js)
drawMatrix();          // 2. build the persona and workflow cards   (draw-matrix.js)

// when the window changes size: phone or desktop sheet
window.addEventListener("resize", updatePhoneLayout);
