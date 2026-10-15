// =====================================================================
// make-screenshot-data.js  –  RUN THIS AFTER ADDING OR CHANGING A SCREENSHOT
//
// Why: when index.html is opened by double-click (file://), the browser
// does not let the page read image files back for the PDF. So we keep a
// text copy of every screenshot inside js/screenshot-data.js.
//
// How to run (from the project folder):
//     node tools/make-screenshot-data.js
// =====================================================================

const fs = require("fs");
const path = require("path");

const projectFolder = path.join(__dirname, "..");
const imageFolder = path.join(projectFolder, "img");
const outputFile = path.join(projectFolder, "js", "screenshot-data.js");

const fileTypes = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };

let output =
  "// screenshot-data.js – MADE AUTOMATICALLY by tools/make-screenshot-data.js. Do not edit by hand.\n" +
  "// Text copies of the screenshots, used only by the Download PDF button.\n\n" +
  "const SCREENSHOT_DATA = {\n";

const files = fs.readdirSync(imageFolder).filter((name) => fileTypes[path.extname(name).toLowerCase()]);

files.sort().forEach((name) => {
  const type = fileTypes[path.extname(name).toLowerCase()];
  const base64 = fs.readFileSync(path.join(imageFolder, name)).toString("base64");
  output += `  "img/${name}": "data:${type};base64,${base64}",\n`;
});

output += "};\n";

fs.writeFileSync(outputFile, output);
console.log("Done: " + files.length + " screenshots written to js/screenshot-data.js");
