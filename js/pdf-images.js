// =====================================================================
// pdf-images.js  –  GETS THE SCREENSHOTS READY FOR THE PDF
//
// In the PDF every screenshot is added at FULL SIZE (not as a small
// thumbnail), so it stays sharp when you zoom into the PDF.
//
// Why js/screenshot-data.js is needed:
//   When index.html is opened by double-click (file://), the browser does not
//   allow the page to read image files back. js/screenshot-data.js holds a
//   text copy of every screenshot, which the browser always allows.
//   (If a screenshot has no text copy, the normal file is used – that works
//    on GitHub Pages or any web server.)
// =====================================================================

// Adds a <script> tag and waits until it has loaded. Resolves true / false.
function loadScriptOnce(src) {
  return new Promise((done) => {
    if (document.querySelector(`script[src="${src}"]`)) return done(true);
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => done(true);
    script.onerror = () => done(false);
    document.head.appendChild(script);
  });
}

// "img/01-sign-in.png" -> the text copy of that picture (or the same path if there is none)
function pictureSource(imagePath) {
  if (typeof SCREENSHOT_DATA !== "undefined" && SCREENSHOT_DATA[imagePath]) {
    return SCREENSHOT_DATA[imagePath];
  }
  return imagePath;
}

// Loads one picture. Resolves with the <img> element, or null if it fails.
function loadPicture(src) {
  return new Promise((done) => {
    const picture = new Image();
    picture.onload = () => done(picture);
    picture.onerror = () => done(null);
    picture.src = src;
  });
}

// Returns one screenshot as a full-size JPEG (text form) for the PDF,
// or null if the browser does not allow it to be read.
async function getFullSizeScreenshot(imagePath) {
  const picture = await loadPicture(pictureSource(imagePath));
  if (!picture) return null;

  // draw it on a canvas at its real size and save it as JPEG (smaller PDF than PNG)
  const canvas = document.createElement("canvas");
  canvas.width = picture.naturalWidth;
  canvas.height = picture.naturalHeight;

  const pen = canvas.getContext("2d");
  pen.fillStyle = "white";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(picture, 0, 0);

  try {
    return canvas.toDataURL("image/jpeg", 0.92);
  } catch (error) {
    console.warn("Could not read " + imagePath + " for the PDF. Run tools/make-screenshot-data.js", error);
    return null;
  }
}

// Works on the COPY of the page that html2canvas makes (not the real page).
// Hides the screenshots there, because they are added to the PDF separately at full size.
function hideScreenshotsInCopy(copyOfPage) {
  copyOfPage.querySelectorAll(".card-picture img").forEach((img) => {
    img.style.visibility = "hidden";
  });

  // On a very big tree html2canvas draws a stray grey copy of each soft shadow
  // somewhere else on the picture. So in the PDF copy the boxes get no shadow
  // (a slightly darker border instead). The page on screen is not changed.
  copyOfPage.querySelectorAll(".root-node, .role-node, .workflow-node, .card").forEach((box) => {
    box.style.boxShadow = "none";
  });
  copyOfPage.querySelectorAll(".role-node, .workflow-node").forEach((box) => {
    box.style.borderColor = "silver";
    box.style.borderLeftColor = box.classList.contains("workflow-node") ? "darkslateblue" : "silver";
  });
}
