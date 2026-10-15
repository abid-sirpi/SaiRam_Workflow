// =====================================================================
// download-pdf.js  –  SAVES THE TREE AS A PDF, EXACTLY AS IT LOOKS ON SCREEN
//
// How it works:
//   1. html2canvas takes a picture of the tree: boxes, lines, cards and text
//      (js/lib/html2canvas.min.js). The screenshots are left out of this picture.
//   2. jsPDF puts that picture on one PDF page the same size as the tree
//      (js/lib/jspdf.umd.min.js).
//   3. Every screenshot is then placed on top, at FULL size, exactly where it
//      sits in the tree – so the screenshots are complete and sharp.
//   4. The round step numbers are put back on top of the screenshots' corners.
// Both libraries are inside the project, so no internet is needed.
// =====================================================================

const pdfButton = document.getElementById("pdfButton");

// How sharp the picture of the tree is. 2 = twice the screen resolution.
const PDF_SHARPNESS = 2;

// Biggest picture (in pixels) a browser can safely make.
// Phones and tablets have a lower limit, so they get a slightly less sharp tree picture.
const MAX_PICTURE_PIXELS = navigator.maxTouchPoints > 1 ? 16000000 : 40000000;

// Roundness of the screenshot corners: same as ".card-picture img" in css/style.css
const SCREENSHOT_CORNER = 4;

pdfButton.addEventListener("click", async () => {
  pdfButton.disabled = true;
  pdfButton.textContent = "Preparing PDF…";

  // remember where the user was, so we can put it back afterwards
  const zoomBefore = zoomLevel;
  const scrollLeftBefore = drawingArea.scrollLeft;
  const scrollTopBefore = drawingArea.scrollTop;

  try {
    if (!window.html2canvas) throw new Error("html2canvas did not load (js/lib/html2canvas.min.js)");
    if (!window.jspdf) throw new Error("jsPDF did not load (js/lib/jspdf.umd.min.js)");

    // text copies of the screenshots (big file, so it is only loaded now)
    await loadScriptOnce("js/screenshot-data.js");

    // always save the full desktop tree at 100%, even on a phone
    document.body.classList.remove("phone-layout");
    setZoom(1);
    await wait(300);

    // ---- 1. size of the tree ----
    const treeBox = tree.getBoundingClientRect();
    const width = Math.ceil(treeBox.width);
    const height = Math.ceil(treeBox.height);
    const sharpness = Math.min(PDF_SHARPNESS, Math.sqrt(MAX_PICTURE_PIXELS / (width * height)));

    // ---- 2. picture of the tree (without the screenshots) ----
    pdfButton.textContent = "Drawing the tree…";
    const treePicture = await html2canvas(tree, {
      scale: sharpness,
      backgroundColor: "ghostwhite",
      logging: false,
      width: width,
      height: height,
      onclone: hideScreenshotsInCopy,   // only changes html2canvas's copy, not the real page
    });

    // ---- 3. one PDF page, same size and shape as the tree ----
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: width > height ? "landscape" : "portrait",
      unit: "px",
      format: [width, height],
      hotfixes: ["px_scaling"],
      compress: true,
    });
    pdf.addImage(treePicture.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, width, height);

    // ---- 4. every screenshot at full size, in its exact place ----
    const screenshots = tree.querySelectorAll(".card-picture img");

    for (let i = 0; i < screenshots.length; i++) {
      pdfButton.textContent = `Adding screenshot ${i + 1} of ${screenshots.length}…`;

      const img = screenshots[i];
      const fullSize = await getFullSizeScreenshot(img.getAttribute("src"));
      if (!fullSize) continue;

      // where the screenshot sits inside the tree
      const box = img.getBoundingClientRect();
      const x = box.left - treeBox.left;
      const y = box.top - treeBox.top;

      // round the corners like on screen, then place the picture
      pdf.saveGraphicsState();
      pdf.roundedRect(x, y, box.width, box.height, SCREENSHOT_CORNER, SCREENSHOT_CORNER, null);
      pdf.clip();
      pdf.discardPath();
      pdf.addImage(fullSize, "JPEG", x, y, box.width, box.height);
      pdf.restoreGraphicsState();
    }

    // ---- 5. step-number circles back on top (the screenshots cover their corners) ----
    tree.querySelectorAll(".step-circle").forEach((circle) => {
      const box = circle.getBoundingClientRect();
      const x = box.left - treeBox.left;
      const y = box.top - treeBox.top;

      // cut the circle out of the tree picture ...
      const piece = document.createElement("canvas");
      piece.width = Math.ceil(box.width * sharpness);
      piece.height = Math.ceil(box.height * sharpness);
      piece.getContext("2d").drawImage(
        treePicture,
        x * sharpness, y * sharpness, box.width * sharpness, box.height * sharpness,
        0, 0, piece.width, piece.height
      );

      // ... and stamp it back on top, cut round
      pdf.saveGraphicsState();
      pdf.circle(x + box.width / 2, y + box.height / 2, box.width / 2, null);
      pdf.clip();
      pdf.discardPath();
      pdf.addImage(piece.toDataURL("image/png"), "PNG", x, y, box.width, box.height);
      pdf.restoreGraphicsState();
    });

    pdf.save("SaiRam_Engineering_Workflow.pdf");

  } catch (error) {
    console.error("PDF failed:", error);
    alert("Could not make the PDF: " + error.message);

  } finally {
    // put the layout, zoom and scroll back where they were
    updatePhoneLayout();
    setZoom(zoomBefore);
    drawingArea.scrollLeft = scrollLeftBefore;
    drawingArea.scrollTop = scrollTopBefore;
    pdfButton.disabled = false;
    pdfButton.textContent = "Download PDF";
  }
});
