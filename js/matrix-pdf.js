// =====================================================================
// matrix-pdf.js  –  SAVES THE REQUIREMENTS MATRIX AS A PDF
//
// 1. html2canvas takes a sharp picture of the sheet  (js/lib/html2canvas.min.js)
// 2. jsPDF puts it on one PDF page the same size as the sheet  (js/lib/jspdf.umd.min.js)
// The PDF always shows the full desktop sheet, even when saved on a phone.
// =====================================================================

const pdfButton = document.getElementById("pdfButton");
const sheet = document.getElementById("sheet");

// How sharp the picture is. 3 = three times the screen resolution (crisp text when zooming in).
const MATRIX_SHARPNESS = 3;

pdfButton.addEventListener("click", async () => {
  pdfButton.disabled = true;
  pdfButton.textContent = "Preparing PDF…";

  try {
    if (!window.html2canvas) throw new Error("html2canvas did not load (js/lib/html2canvas.min.js)");
    if (!window.jspdf) throw new Error("jsPDF did not load (js/lib/jspdf.umd.min.js)");

    // always the full desktop sheet, at the same width every time (see .pdf-capture in css/matrix.css)
    document.body.classList.remove("phone-layout");
    document.body.classList.add("pdf-capture");
    if (document.fonts) await document.fonts.ready;
    await wait(200);

    // size of the sheet
    const box = sheet.getBoundingClientRect();
    const width = Math.ceil(box.width);
    const height = Math.ceil(box.height);

    // picture of the sheet
    const picture = await html2canvas(sheet, {
      scale: MATRIX_SHARPNESS,
      backgroundColor: "white",
      logging: false,
      width: width,
      height: height,
    });

    // one PDF page, same size and shape as the sheet
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: width > height ? "landscape" : "portrait",
      unit: "px",
      format: [width, height],
      hotfixes: ["px_scaling"],
      compress: true,
    });
    pdf.addImage(picture.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, width, height);
    pdf.save("SaiRam_UWSN_Requirements_Matrix_Version4.pdf");

  } catch (error) {
    console.error("PDF failed:", error);
    alert("Could not make the PDF: " + error.message);

  } finally {
    // back to the normal page
    document.body.classList.remove("pdf-capture");
    updatePhoneLayout();
    pdfButton.disabled = false;
    pdfButton.textContent = "Download PDF";
  }
});
