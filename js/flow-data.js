// =====================================================================
// flow-data.js  –  THE CONTENT
// Change text, add cards or add workflows here. No other file needs editing.
// BOTH pages read this file: the user flow (index.html) and the
// requirements matrix (requirements-matrix.html), so they always match.
//
// Each workflow has:  code, title, cards[]
// Each card has:
//   type  : "screen" or "notification"   (decides the colour)
//   title : short name shown on the card
//   desc  : one or two sentences about what happens
//   img   : path to the screenshot (use null if you don't have one yet)
// Cards are listed in the order the user sees them.
// Popups that ask "Are you sure?" and toasts are counted as notifications.
// =====================================================================

const APP_NAME = "Sai Ram Engineering";

// The people who use the app. Today everyone at Sai Ram signs in as Admin,
// so every workflow belongs to persona 1. (Manager and user roles exist in the
// code; give a workflow   persona: 2   to move it to another persona later.)
const PERSONAS = [
  { number: 1, name: "Admin", detail: "Sai Ram Engineering team (all users today)" },
];

// Shown in the role box of the user flow tree
const USER_ROLE = "Admin";

// Shown in the header of the requirements matrix
const MATRIX_VERSION = "Version 3";
const MATRIX_DATE = "Oct 15, 2026";

const WORKFLOWS = [
  // ---------------- Workflow 1: Login – 1 screen, 1 notification ----------------
  {
    code: "WF 01",
    title: "Login",
    cards: [
      {
        type: "screen",
        title: "Sign In",
        desc: "User opens the ERP and signs in with email ID and password (checked against Auth0). The eye icon shows or hides the password.",
        img: "img/01-sign-in.png",
      },
      {
        type: "notification",
        title: "Error – “Wrong email or password.”",
        desc: "Shown in red above the form when the email or password does not match. The user stays on the sign-in page.",
        img: "img/02-sign-in-error.png",
      },
    ],
  },

  // ---------------- Workflow 2: Dashboard – 1 screen, 0 notifications ----------------
  {
    code: "WF 02",
    title: "Dashboard",
    cards: [
      {
        type: "screen",
        title: "Dashboard – Overview",
        desc: "Every role lands here after sign-in. 12 count cards open their lists, Raw Material Traceability search (material / heat code or part), Alerts (low stock, pending PO, PI, Outgoing DC, quotations), Production & Job Work donuts and Recent Activity.",
        img: "img/03-dashboard.png",
      },
    ],
  },

  // ---------------- Workflow 3: Contact Master – 4 screens, 6 notifications ----------------
  {
    code: "WF 03",
    title: "Contact Master",
    cards: [
      {
        type: "screen",
        title: "Contact Master – List",
        desc: "One list of all parties: suppliers, customers, RM purchase, service providers and sub-contractors. Search, filter, Add Contact and Export CSV; edit and delete per row.",
        img: "img/04-contact-list.png",
      },
      {
        type: "screen",
        title: "Filter by Type",
        desc: "Filter by Type, Contact Person or Email. Type options: All, Supplier, Customer, Sub-Contractor, Service Provider, RM Purchase.",
        img: "img/05-contact-filter.png",
      },
      {
        type: "screen",
        title: "Add Contact",
        desc: "Popup form: Type, Name, Contact Person, Phone, Email ID (with format rules) and GST number. The contact code is generated automatically on save.",
        img: "img/06-add-contact.png",
      },
      {
        type: "notification",
        title: "Toast – “Contact Created Successfully”",
        desc: "Green toast top right. The new contact (CUS-0022) appears at the top of the list.",
        img: "img/07-contact-created-toast.png",
      },
      {
        type: "screen",
        title: "Manage Contact – Edit",
        desc: "The pencil icon opens the same form filled in (Editing CUS-0022). Type is fixed; Save Changes turns on after a field changes.",
        img: "img/08-manage-contact.png",
      },
      {
        type: "notification",
        title: "Toast – “Contact Updated Successfully”",
        desc: "Confirms the change. Documents already raised keep the old contact details.",
        img: "img/09-contact-updated-toast.png",
      },
      {
        type: "notification",
        title: "Confirm – “Delete Abid Shaik?”",
        desc: "The bin icon asks first: the contact and its code are removed permanently. No, Keep It / Yes, Delete It.",
        img: "img/10-contact-delete-confirm.png",
      },
      {
        type: "notification",
        title: "Toast – “Contact Deleted”",
        desc: "Red toast confirms the contact has been permanently deleted and the row is gone.",
        img: "img/11-contact-deleted-toast.png",
      },
      {
        type: "notification",
        title: "Toast – “CSV Export in Progress…”",
        desc: "After Export CSV, a blue toast shows the file is being prepared.",
        img: "img/12-contact-export-progress.png",
      },
      {
        type: "notification",
        title: "Toast – “Exported Successfully”",
        desc: "Contacts CSV file downloaded.",
        img: "img/13-contact-exported-toast.png",
      },
    ],
  },

  // ---------------- Workflow 4: Purchase Order – 5 screens, 4 notifications ----------------
  {
    code: "WF 04",
    title: "Purchase Order",
    cards: [
      {
        type: "screen",
        title: "Purchase Order – List",
        desc: "POs raised to suppliers. Tiles: All, Approved, Pending, Rejected. Raw Material / Consumable switch, search, filter, New Purchase Order and Export CSV.",
        img: "img/14-po-list.png",
      },
      {
        type: "screen",
        title: "Filter by Status",
        desc: "Filter by Status (All, Approved, Pending, Rejected), Sort by or Name.",
        img: "img/15-po-filter.png",
      },
      {
        type: "screen",
        title: "New Purchase Order",
        desc: "Pick contact type and name (GST, contact and address fill in), purchase type, PO date, ref quotation no and date. Add line items, GST %, GST type, terms, attachments and notes, then Confirm & Send.",
        img: "img/16-new-po.png",
      },
      {
        type: "screen",
        title: "Purchase Order – Details",
        desc: "Saved PO: category, POD, created at, QON / QOD, supplier and address, line items, tax & totals, terms and the attached file.",
        img: "img/17-po-details.png",
      },
      {
        type: "notification",
        title: "Confirm – “Approve SRE/PO/26-27/70?”",
        desc: "Approve Purchase Order on a Pending PO asks for confirmation. The red cross next to it rejects the PO.",
        img: "img/18-po-approve-confirm.png",
      },
      {
        type: "notification",
        title: "Toast – “Purchase Order Approved”",
        desc: "Status turns Approved and an Approved At date is added. Only an approved PO can get a purchase invoice.",
        img: "img/19-po-approved-toast.png",
      },
      {
        type: "notification",
        title: "Confirm – “Reject SRE/PO/26-27/79?”",
        desc: "The other path: the red cross on a Pending PO asks to confirm the reject. No, Cancel / Yes, Reject.",
        img: "img/20-po-reject-confirm.png",
      },
      {
        type: "notification",
        title: "Toast – “Purchase Order Rejected”",
        desc: "Red toast; status turns Rejected with a Rejected At date. Only Export PDF is left on a rejected PO.",
        img: "img/21-po-rejected-toast.png",
      },
      {
        type: "screen",
        title: "Purchase Order – Print Preview",
        desc: "Export PDF opens the printable PO in the Sai Ram Engineering format. Print / Save as PDF.",
        img: "img/22-po-print-preview.png",
      },
    ],
  },

  // ---------------- Workflow 5: Purchase Invoice – 5 screens, 9 notifications ----------------
  {
    code: "WF 05",
    title: "Purchase Invoice",
    cards: [
      {
        type: "screen",
        title: "Purchase Invoice – List",
        desc: "Supplier bills against approved POs. Tiles: All, Verified, Pending, Draft, Rejected. Stock is created only after verification.",
        img: "img/23-pi-list.png",
      },
      {
        type: "screen",
        title: "Filter by Status",
        desc: "Filter by Status (All, Verified, Pending, Draft, Rejected), Sort by or Name.",
        img: "img/24-pi-filter.png",
      },
      {
        type: "screen",
        title: "Select Approved PO",
        desc: "New Purchase Invoice first lists the Approved Purchase Orders (24 here) with PO ID, supplier, type, no of materials and PO date. Raw Material / Consumable switch; the pencil icon opens the invoice form for that PO.",
        img: "img/25-pi-select-po.png",
      },
      {
        type: "screen",
        title: "New Purchase Invoice",
        desc: "Choose an approved PO; supplier and lines fill in. Enter the party invoice number, heat code and HSN per line, transport and loading charges, GST / TDS and attach the bill. Save as Draft or Create Invoice.",
        img: "img/26-new-pi.jpg",
      },
      {
        type: "notification",
        title: "Confirm – “Create Invoice SRE/PI/26-27/35?”",
        desc: "Creates the purchase invoice and submits it for approval or rejection.",
        img: "img/27-pi-create-confirm.png",
      },
      {
        type: "notification",
        title: "Toast – “Purchase Invoice Created”",
        desc: "The invoice is saved as Pending and appears in the list.",
        img: "img/28-pi-created-toast.png",
      },
      {
        type: "screen",
        title: "Purchase Invoice – Pending",
        desc: "Pending invoice with Verify Purchase Invoice, Reject and Export PDF. Shows PO no, party invoice no, line items with heat code and HSN, charges and totals.",
        img: "img/29-pi-details.png",
      },
      {
        type: "notification",
        title: "Error – “Material Selection Required”",
        desc: "Shown when Verify is clicked with no line ticked. At least one material must be selected.",
        img: "img/30-pi-material-required.png",
      },
      {
        type: "notification",
        title: "Confirm – “Verify SRE/PI/26-27/38?”",
        desc: "Shows the selected line (5 Nos · 10 Kgs) and asks for the Material Received Date. Confirms the entry matches the physical delivery.",
        img: "img/31-pi-verify-confirm.png",
      },
      {
        type: "notification",
        title: "Toast – “Purchase Invoice Approved”",
        desc: "The invoice is verified and moves to the Verified tile. Its lines now appear as stock in Inventory.",
        img: "img/32-pi-verified-toast.png",
      },
      {
        type: "notification",
        title: "Confirm – “Delete SRE/PI/26-27/38?”",
        desc: "The bin icon asks first: the invoice is removed permanently.",
        img: "img/33-pi-delete-confirm.png",
      },
      {
        type: "notification",
        title: "Toast – “Purchase Invoice Deleted”",
        desc: "Confirms the delete and the counts update.",
        img: "img/34-pi-deleted-toast.png",
      },
      {
        type: "notification",
        title: "Toast – “CSV Export in Progress…”",
        desc: "After Export CSV, the file is prepared while the list reloads.",
        img: "img/35-pi-export-progress.png",
      },
      {
        type: "notification",
        title: "Toast – “Exported Successfully”",
        desc: "Purchase Invoices CSV file downloaded.",
        img: "img/36-pi-exported-toast.png",
      },
    ],
  },

  // ---------------- Workflow 6: Inventory – 2 screens, 3 notifications ----------------
  {
    code: "WF 06",
    title: "Inventory",
    cards: [
      {
        type: "screen",
        title: "Inventory Book",
        desc: "Nothing is typed here; stock comes live from verified purchases and the cutting register. Tiles and tabs: Raw Material, Consumables, Semi Finished Goods, End Pieces, Finished Goods.",
        img: "img/37-inventory-book.png",
      },
      {
        type: "screen",
        title: "Filter – Search By",
        desc: "Search by All, Material Name, Heat Code, Supplier or Part Number.",
        img: "img/38-inventory-filter.png",
      },
      {
        type: "notification",
        title: "Popup – “Consumables Details”",
        desc: "On the Consumables tab the Action icon opens this popup: total, used and balance (41 / 24 / 17 Ltrs). Enter Quantity to Use; the balance updates. Apply to Selected records the usage.",
        img: "img/39-consumables-details.png",
      },
      {
        type: "notification",
        title: "Toast – “CSV Export in Progress…”",
        desc: "Export CSV fetches the data for the open tab.",
        img: "img/40-inventory-export-progress.png",
      },
      {
        type: "notification",
        title: "Toast – “Exported Successfully”",
        desc: "Raw_Materials CSV file downloaded.",
        img: "img/41-inventory-exported-toast.png",
      },
    ],
  },

  // ---------------- Workflow 7: Cutting – 5 screens, 4 notifications ----------------
  {
    code: "WF 07",
    title: "Cutting",
    cards: [
      {
        type: "screen",
        title: "Cutting Process – List",
        desc: "Bars sent for cutting and the pieces + end pieces produced. Tiles: Cutting Entries, Material Sent, Pieces Produced. New Cutting Entry and Export as CSV.",
        img: "img/42-cutting-list.png",
      },
      {
        type: "screen",
        title: "Filter – Contact Type",
        desc: "Filter by Contact Type (All, Suppliers, Subcontractor) or Cutting Balance.",
        img: "img/43-cutting-filter.png",
      },
      {
        type: "screen",
        title: "New Cutting Process – Select Material",
        desc: "New Cutting Entry first lists raw material available in inventory: supplier, material, heat code, date received, total and balance quantity. The scissors icon opens the cutting entry for that material.",
        img: "img/44-cutting-select-material.png",
      },
      {
        type: "screen",
        title: "New Cutting Entry",
        desc: "Raw material details fill in (supplier, material, heat code, total and balance bars). Enter selected bars, then per bar the cutting date, description, part number and actual length; cut pieces are calculated.",
        img: "img/45-new-cutting-entry.png",
      },
      {
        type: "notification",
        title: "Popup – “Edit Cutting Details”",
        desc: "The Action button in Cutting Details opens this popup for the selected bar: Equal or Variant Length, part number, description and cut length per variant. Cut pieces and end piece are calculated. Apply to Selected.",
        img: "img/46-edit-cutting-details.png",
      },
      {
        type: "notification",
        title: "Toast – “Cutting Entry Saved”",
        desc: "Cutting entry recorded for Steel 503 and inventory stock updated (pieces to Available Stock, leftovers to End Pieces).",
        img: "img/47-cutting-saved-toast.png",
      },
      {
        type: "screen",
        title: "Cutting Entry – Details",
        desc: "The eye icon opens the entry: type, name, material, heat code, received date, bars, pieces and balance, with the cutting details per bar.",
        img: "img/48-cutting-entry-details.png",
      },
      {
        type: "notification",
        title: "Toast – “CSV Export in Progress…”",
        desc: "Export as CSV prepares the cutting register file.",
        img: "img/49-cutting-export-progress.png",
      },
      {
        type: "notification",
        title: "Toast – “Exported Successfully”",
        desc: "Cutting Entries CSV file downloaded.",
        img: "img/50-cutting-exported-toast.png",
      },
    ],
  },

  // ---------------- Workflow 8: Route Card – 4 screens, 6 notifications ----------------
  {
    code: "WF 08",
    title: "Route Card",
    cards: [
      {
        type: "screen",
        title: "Route Cards – List",
        desc: "Shop-floor travellers. Tiles: All, In process, Processed. Shows route card no, material, name, part no and part name. New Route Card and Export as CSV.",
        img: "img/51-route-card-list.png",
      },
      {
        type: "screen",
        title: "Filter by Status",
        desc: "Filter by Status (All, In process, Processed), Sort by or Name.",
        img: "img/52-route-card-filter.png",
      },
      {
        type: "screen",
        title: "Select Cutting Entry",
        desc: "New Route Card first lists the cutting entries that still have pieces: material, supplier, heat code, cut bars, balance bars and no. of pieces. The eye icon opens the route card form for that entry.",
        img: "img/53-route-card-select-cutting.png",
      },
      {
        type: "screen",
        title: "New Route Card",
        desc: "Pick a cutting entry; material and heat code fill in. Choose the Part Name and the first Piece Serial Number (9 pieces numbered PC-07 to PC-15) and confirm the bars to use. Send to Route Card.",
        img: "img/54-new-route-card.png",
      },
      {
        type: "notification",
        title: "Popup – “Edit Cutting Details”",
        desc: "The Action button in the route card's Cutting Details opens the same popup to review or edit a bar (length type, part number, description, cut length). A bar is only selected once it is confirmed here.",
        img: "img/55-route-card-edit-cutting.png",
      },
      {
        type: "notification",
        title: "Confirm – “Send to Route Card”",
        desc: "Review of bars, heat code, material and total selected pieces. Warns that cutting entries are locked once the route card is generated.",
        img: "img/56-route-card-confirm.png",
      },
      {
        type: "notification",
        title: "Toast – “Route Card Created”",
        desc: "SAI-RC-031/26-27 generated. The process steps are copied from the part's template; status In Progress.",
        img: "img/57-route-card-created-toast.png",
      },
      {
        type: "notification",
        title: "Toast – “Steps Completed”",
        desc: "In-house steps are recorded with facility, operator, inspector and prod / accepted / rejected qty. At an outsourced step (Heat treatment) the card shows Send to Vendor.",
        img: "img/58-steps-completed-toast.png",
      },
      {
        type: "notification",
        title: "Toast – “CSV Export in Progress…”",
        desc: "Export as CSV prepares the route card list.",
        img: "img/59-route-card-export-progress.png",
      },
      {
        type: "notification",
        title: "Toast – “Exported Successfully”",
        desc: "Route Cards CSV file downloaded.",
        img: "img/60-route-card-exported-toast.png",
      },
    ],
  },

  // ---------------- Workflow 9: Outgoing DC (Job Work) – 6 screens, 3 notifications ----------------
  {
    code: "WF 09",
    title: "Outgoing DC (Job Work)",
    cards: [
      {
        type: "screen",
        title: "Route Card – Send to Vendor",
        desc: "The flow starts on the route card: at an outsourced step (110 grinding – Finishing) the card says the step is done by a sub-contractor and shows Send to Vendor. The earlier outsourced step (Heat treatment) shows 40 of 40 pieces returned.",
        img: "img/61-route-card-send-to-vendor.png",
      },
      {
        type: "screen",
        title: "Job Purchase Order",
        desc: "Send to Vendor opens the job PO for the step (Heat treatment – PT0987) with part, heat code and qty filled in. Pick the sub-contractor, due date, transport and rate. Confirm & Send.",
        img: "img/62-job-po.jpg",
      },
      {
        type: "screen",
        title: "Create Outgoing DC",
        desc: "The delivery challan for the same dispatch: from / to, e-way no and e-way bill value (needed above ₹50,000), transport, DC no and order no, item details and attachments. Create DC.",
        img: "img/63-create-outgoing-dc.jpg",
      },
      {
        type: "screen",
        title: "Outgoing DC – List",
        desc: "All challans sent to sub-contractors. Tiles: All, Pending, Closed. Outgoing DC / Rework DC switch and Export as CSV.",
        img: "img/64-outgoing-dc-list.png",
      },
      {
        type: "screen",
        title: "Filter by Status",
        desc: "Filter by Status (All, Draft, Pending, Closed), Sort by or Name.",
        img: "img/65-outgoing-dc-filter.png",
      },
      {
        type: "screen",
        title: "Outgoing DC – Details",
        desc: "Sent, Approved, Rejected and Rework qty, the job PO, DC number, e-way bill, line items and totals. Print DC and Download E-Way Bill.",
        img: "img/66-outgoing-dc-details.png",
      },
      {
        type: "notification",
        title: "Download – Outgoing DC",
        desc: "Print DC opens the Returnable Material – Delivery Challan (SAI DCO 033/26-27) in the Sai Ram format: To, our PO no, due date, estimated value, transport and items for jobwork and return. Print / Save as PDF.",
        img: "img/67-outgoing-dc-download.png",
      },
      {
        type: "notification",
        title: "Download – E-Way Bill",
        desc: "Download E-Way Bill opens the e-way bill PDF: bill no, generated date and valid upto, mode, distance, from / to addresses and goods details.",
        img: "img/68-outgoing-dc-eway-download.png",
      },
      {
        type: "notification",
        title: "Toast – “Exported Successfully”",
        desc: "Outgoing DC CSV file downloaded.",
        img: "img/69-outgoing-dc-exported-toast.png",
      },
    ],
  },

  // ---------------- Workflow 10: Incoming DC – 7 screens, 1 notification ----------------
  {
    code: "WF 10",
    title: "Incoming DC",
    cards: [
      {
        type: "screen",
        title: "Incoming DC – List",
        desc: "Material returned by sub-contractors. Tiles: All, Pending, Received. New Incoming DC and Export as CSV.",
        img: "img/70-incoming-dc-list.png",
      },
      {
        type: "screen",
        title: "Filter by Status",
        desc: "Filter by Status (All, Pending, Received), Sort by or Name.",
        img: "img/71-incoming-dc-filter.png",
      },
      {
        type: "screen",
        title: "Select Outgoing DC",
        desc: "New Incoming DC first lists the dispatched Outgoing DCs: DC no, sub-contractor, heat code, part, total qty, status and created at. Fully received ones show Fulfilled; the eye icon opens the incoming form for that DC.",
        img: "img/72-incoming-dc-select-outgoing.png",
      },
      {
        type: "screen",
        title: "New Incoming DC",
        desc: "Pick the Outgoing DC; sub-contractor and our DC / PO no fill in. Enter supplier DC no, e-way no, transport and split the qty into Approved, Rejected, Rework and Later. All 9 accounted for closes the Outgoing DC.",
        img: "img/73-new-incoming-dc.jpg",
      },
      {
        type: "screen",
        title: "Incoming DC – Details",
        desc: "Saved challan (never edited): outgoing DC no and date, due date, job, qty and the split – 3 approved, 1 rejected, 1 rework, 0 later.",
        img: "img/74-incoming-dc-details.png",
      },
      {
        type: "screen",
        title: "Incoming DC – Print Preview",
        desc: "Incoming Material – Delivery Challan in the Sai Ram format with approved, rejected, rework and later qty. Print / Save as PDF.",
        img: "img/75-incoming-dc-print.png",
      },
      {
        type: "screen",
        title: "Route Card – Lot Back from Vendor",
        desc: "The approved qty returns to the route card as the step's next lot: “4 of 5 back, 3 accepted”. Continue with 3 moves them to the next step; the rest of the steps are recorded the same way.",
        img: "img/76-route-card-lot-back.png",
      },
      {
        type: "notification",
        title: "Toast – “Exported Successfully”",
        desc: "Export as CSV on the route card downloads the Process Steps file; Export as PDF prints the card.",
        img: "img/77-process-steps-exported-toast.png",
      },
    ],
  },

  // ---------------- Workflow 11: Quotation – 7 screens, 3 notifications ----------------
  {
    code: "WF 11",
    title: "Quotation",
    cards: [
      {
        type: "screen",
        title: "Quotations – List",
        desc: "Price quotations to customers and their linked PO status. Tiles: All, Pending Approval, Not Linked, Processed. Add New Quotation and Download as CSV.",
        img: "img/78-quotation-list.png",
      },
      {
        type: "screen",
        title: "Filter by Status",
        desc: "Draft, Sent, PO Mismatched, On Hold, Confirmed, Rejected, Cancelled and Expired.",
        img: "img/79-quotation-filter.png",
      },
      {
        type: "screen",
        title: "New Quotation",
        desc: "Pick the customer and enquiry ref / date. Add lines (part no, part name and item description required), GST, and Profit, Packing & Forwarding, Local Transportation and Rejection %. Terms, attachments and notes. Confirm.",
        img: "img/80-new-quotation.jpg",
      },
      {
        type: "notification",
        title: "Toast – “Quotation Sent”",
        desc: "SAI-QT-053/26-27 is marked Sent. Link Customer PO is now available.",
        img: "img/81-quotation-sent-toast.png",
      },
      {
        type: "screen",
        title: "Link Customer PO",
        desc: "Enter the customer PO number, PO date, ordered quantity and PO unit price. These are compared with the quotation; a difference gives PO Mismatch.",
        img: "img/82-link-customer-po.png",
      },
      {
        type: "notification",
        title: "Toast – “Customer PO Linked”",
        desc: "GETETETE4455 linked successfully and the quotation reloads.",
        img: "img/83-customer-po-linked-toast.png",
      },
      {
        type: "notification",
        title: "Toast – “Quotation Approved”",
        desc: "Admin / Manager confirms the quotation; status Confirmed and Send to Invoice appears.",
        img: "img/84-quotation-approved-toast.png",
      },
      {
        type: "screen",
        title: "Quotation – Confirmed",
        desc: "Confirmed quotation with customer PO, line items, charges, tax & totals, terms and attachments. Send to Invoice and Download as PDF.",
        img: "img/85-quotation-details.png",
      },
      {
        type: "screen",
        title: "Attachment Preview",
        desc: "The eye icon on an attachment opens the PDF inside the app.",
        img: "img/86-quotation-attachment.png",
      },
      {
        type: "screen",
        title: "Quotation – Print Preview",
        desc: "Download as PDF opens the quotation in the Sai Ram format with commercial terms and grand total. Print / Save as PDF.",
        img: "img/87-quotation-print-preview.png",
      },
    ],
  },

  // ---------------- Workflow 12: Sales Invoice – 7 screens, 4 notifications ----------------
  {
    code: "WF 12",
    title: "Sales Invoice",
    cards: [
      {
        type: "screen",
        title: "Sales Invoices – List",
        desc: "Customer PO fulfilment, HSN, stock deduction and e-way bill dispatches. Tiles: Total Invoice, E-Way Bill Generated. Create Sales Invoice and CSV download.",
        img: "img/88-sales-list.png",
      },
      {
        type: "screen",
        title: "Generate Sales Invoice",
        desc: "Send to Invoice opens the form with customer, linked PO, lines, GST and terms filled in. Shows available finished-goods stock per part (flags “Exceeds stock”) and a stock deduction alert.",
        img: "img/89-generate-sales-invoice.png",
      },
      {
        type: "screen",
        title: "E-Way Bill Details",
        desc: "Generate opens the e-way bill popup: bill no and date, dispatch from, ship to, transporter and vehicle. Every sale needs an e-way bill.",
        img: "img/90-eway-bill-details.png",
      },
      {
        type: "screen",
        title: "E-Invoice Details",
        desc: "Ack No, Ack Date and IRN with dispatch from and ship to. Create.",
        img: "img/91-einvoice-details.png",
      },
      {
        type: "notification",
        title: "Confirm – “Confirm e-invoice creation”",
        desc: "Warns that the e-invoice can't be undone. No / Yes.",
        img: "img/92-einvoice-confirm.png",
      },
      {
        type: "screen",
        title: "Sales Invoice – Ready to Generate",
        desc: "E-way bill shows Generated with its number and View Bill; e-invoice shows the Ack No and View Invoice. The e-way bill PDF is attached. Generate Sales Invoice.",
        img: "img/93-sales-invoice-ready.jpg",
      },
      {
        type: "screen",
        title: "E-Way Bill Attachment Preview",
        desc: "The eye icon on the attached e-way bill opens the PDF inside the app to check the bill no, date and addresses before generating.",
        img: "img/94-eway-bill-preview.png",
      },
      {
        type: "notification",
        title: "Toast – “Sales Invoice Generated”",
        desc: "SAI-SI-041/26-27 is saved with e-way bill no, invoice date and customer PO. The parts are reserved from finished goods.",
        img: "img/95-sales-invoice-generated-toast.png",
      },
      {
        type: "screen",
        title: "Tax Invoice – Print Preview",
        desc: "The print icon on the invoice opens the Tax Invoice (original for recipient, e-invoice) in the Tally format with IRN, Ack No, e-way bill no, consignee, buyer and goods. Print / Save as PDF.",
        img: "img/96-tax-invoice-print.png",
      },
      {
        type: "notification",
        title: "Toast – “Exporting CSV”",
        desc: "The download button prepares the sales invoice file.",
        img: "img/97-sales-export-progress.png",
      },
      {
        type: "notification",
        title: "Toast – “Exported Successfully”",
        desc: "Sales Invoices CSV file downloaded.",
        img: "img/98-sales-exported-toast.png",
      },
    ],
  },

];
