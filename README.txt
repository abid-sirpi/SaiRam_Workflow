Sai Ram Engineering - ERP Workflow
==================================

Same format as the Canara Hydraulics workflow. Two pages, both work by double-click (offline too):
  index.html                 the user flow (tree of workflows, screens and notifications)
  requirements-matrix.html   the requirements matrix (one page)
Each page has a Download PDF button and a link to the other page.

Just double-click index.html. Everything works offline, including Download PDF.
(It also works on GitHub Pages - upload the whole folder.)

Folder layout
-------------
index.html                  the user flow page
css/style.css               all styles (colours are plain names: navy, royalblue, chocolate ...)
img/                        the screenshots used in the flow, named in step order (01 ... 98)
img/not-in-flow/            screenshots NOT in the current flow (duplicates / older versions):
                              pi-export-progress-copy, pi-exported-copy   (same toasts as steps 35-36)
                              cutting-entry-details-copy                  (same file as step 48)
                              create-outgoing-dc-draft                    (second Create DC form, a draft)
                              outgoing-dc-details-older                   (older DC detail, no e-way download)
                            To use one again: move it back to img/, add a card for it in
                            js/flow-data.js and run  node tools/make-screenshot-data.js

js/flow-data.js             THE CONTENT - edit text, add cards or workflows here
js/helpers.js               small reusable functions (safe text, counting)
js/draw-tree.js             builds the tree: app -> role -> workflows -> cards
js/zoom-controls.js         - / + / Fit / 100% buttons, Ctrl+wheel zoom
js/workflow-tabs.js         "Overview" tab and one tab per workflow
js/drag-to-move.js          click and drag the background to move around
js/image-popup.js           big screenshot popup with Previous / Next / Esc
js/pdf-images.js            gets every screenshot ready for the PDF at full size
js/download-pdf.js          saves the tree as a one-page PDF with every screenshot at full size
js/start-app.js             runs everything when the page opens

Requirements matrix page (requirements-matrix.html)
css/matrix.css              all styles of the matrix page
js/matrix-counts.js         works out screens and notifications per workflow
js/draw-matrix.js           builds the persona card and the workflow cards
js/matrix-pdf.js            "Download PDF" for the matrix
js/start-matrix.js          runs everything when the matrix page opens
(it uses the SAME js/flow-data.js as the user flow, so both pages always match)
js/screenshot-data.js       text copy of the screenshots (made by the tool below)
js/lib/                     html2canvas + jsPDF, saved locally (no internet needed)

tools/make-screenshot-data.js

Cards
-----
Blue label = screen, orange-brown label = notification.
Notifications are: toasts (success / progress / error), and the
"Are you sure?" confirm popups (approve, reject, verify, delete, create ...).
Forms that open in a popup (Add Contact, Link Customer PO, E-Way Bill details ...)
are counted as screens, because the user fills them in.

Adding or changing a screenshot
-------------------------------
1. Put the image in img/
2. Add a card for it in js/flow-data.js (copy an existing card block)
3. Run:   node tools/make-screenshot-data.js

Current workflows (in the order the business works: buy -> make -> sell)
------------------------------------------------------------------------
Workflow 1  Login                     1 screens,  1 notifications
Workflow 2  Dashboard                 1 screens,  0 notifications
Workflow 3  Contact Master            4 screens,  6 notifications
Workflow 4  Purchase Order            5 screens,  4 notifications
Workflow 5  Purchase Invoice          5 screens,  9 notifications
Workflow 6  Inventory                 2 screens,  3 notifications
Workflow 7  Cutting                   5 screens,  4 notifications
Workflow 8  Route Card                4 screens,  6 notifications
Workflow 9  Outgoing DC (Job Work)    6 screens,  3 notifications
Workflow 10 Incoming DC               7 screens,  1 notifications
Workflow 11 Quotation                 7 screens,  3 notifications
Workflow 12 Sales Invoice             7 screens,  4 notifications
Total: 12 workflows, 54 screens, 44 notifications – one persona (Admin)

Notes
-----
- Persona: everyone at Sai Ram signs in as Admin today, so there is one persona.
  Manager and user roles exist in the code (only quotation confirm / reject and
  sales-invoice cancel are limited to Admin / Manager).
- Purchase Order shows both paths: Approve (confirm + toast) and Reject (confirm + toast).
- Purchase Invoice, Cutting and Route Card each start with a "pick" list
  (approved POs / available raw material / cutting entries) before the form.
- Outsourcing loop: Route Card (Send to Vendor) -> Job PO -> Outgoing DC ->
  Incoming DC -> back on the Route Card as the next lot (step 76).
- Version and date are at the top of js/flow-data.js (MATRIX_VERSION, MATRIX_DATE).
