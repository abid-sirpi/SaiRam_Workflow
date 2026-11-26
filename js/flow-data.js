// =====================================================================
// flow-data.js  –  THE CONTENT (UWSN format)
// Change text, add steps or add workflows here. No other file needs editing.
// Both pages read this file: the user flow (index.html) and the
// requirements matrix (requirements-matrix.html), so they always match.
//
// WORKFLOWS[] -> one workflow lane: persona (W), number (X), title, steps[]
// steps[]     -> one SCREEN each (code W.X.Y.0, Y = position in the lane)
//   notifications[] -> what that screen shows (codes W.X.Y.1, W.X.Y.2 ...)
//                      negative: true = error / exception path (red)
// Codes and every count (WF Summary, Overall Summary) are worked out
// automatically, so inserting a step re-numbers everything after it.
// =====================================================================

const APP_NAME = "Sai Ram Engineering";
const APP_SUBTITLE = "ERP · UWSN Version 4";

const PERSONAS = [
  { number: 1, name: "Admin", detail: "Sai Ram Engineering team \u2013 everyone signs in as Admin today" },
];

const MATRIX_VERSION = "Version 4";
const MATRIX_DATE = "Nov 26, 2026";

const WORKFLOWS = [
  {
    "code": "WF 01",
    "persona": 1,
    "number": 1,
    "title": "Login",
    "steps": [
      {
        "title": "Sign In Page",
        "img": "img/1.1.1.0-sign-in.jpg",
        "caps": [
          "Admin enters the email ID and password and clicks Login.",
          "The eye icon shows or hides the password.",
          "Login checks the details with Auth0 and opens the Dashboard (WF 02)."
        ],
        "notifications": [
          {
            "title": "Error – Wrong Email or Password",
            "img": "img/1.1.1.1-wrong-login.jpg",
            "caps": [
              "Shown in red above the form when the email or password does not match.",
              "The user stays on the sign-in page."
            ],
            "negative": true
          }
        ]
      }
    ]
  },
  {
    "code": "WF 02",
    "persona": 1,
    "number": 2,
    "title": "Dashboard",
    "steps": [
      {
        "title": "Dashboard",
        "img": "img/1.2.1.0-dashboard.jpg",
        "caps": [
          "12 count cards open their lists (contacts, POs, invoices, route cards, DCs …).",
          "Raw Material Traceability searches by material, heat code or part.",
          "Alerts, Production & Job Work charts and Recent Activity sit below."
        ],
        "notifications": []
      }
    ]
  },
  {
    "code": "WF 03",
    "persona": 1,
    "number": 3,
    "title": "Contact Master",
    "steps": [
      {
        "title": "Contact Master – List",
        "img": "img/1.3.1.0-contact-list.jpg",
        "caps": [
          "One list of all parties: suppliers, customers, sub-contractors, service providers, RM purchase.",
          "Add Contact, edit and delete per row.",
          "Export CSV downloads the list."
        ],
        "notifications": [
          {
            "title": "Toast – CSV Export in Progress",
            "img": "img/1.3.1.1-contact-export-progress.jpg",
            "caps": [
              "Shown after Export CSV while the file is prepared."
            ],
            "negative": false
          },
          {
            "title": "Toast – Exported Successfully",
            "img": "img/1.3.1.2-contact-exported.jpg",
            "caps": [
              "The contacts CSV file is downloaded."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Filter by Type",
        "img": "img/1.3.2.0-contact-filter.jpg",
        "caps": [
          "Filter by Type, Contact Person or Email.",
          "Types: All, Supplier, Customer, Sub-Contractor, Service Provider, RM Purchase."
        ],
        "notifications": []
      },
      {
        "title": "Add Contact",
        "img": "img/1.3.3.0-add-contact.jpg",
        "caps": [
          "Popup form: Type, Name, Contact Person, Phone, Email and GST number.",
          "The contact code is generated automatically on save."
        ],
        "notifications": [
          {
            "title": "Toast – Contact Created Successfully",
            "img": "img/1.3.3.1-contact-created.jpg",
            "caps": [
              "The new contact (CUS-0022) appears at the top of the list."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Manage Contact – Edit",
        "img": "img/1.3.4.0-manage-contact.jpg",
        "caps": [
          "The pencil icon opens the same form filled in; Type is fixed.",
          "Save Changes turns on after a field changes."
        ],
        "notifications": [
          {
            "title": "Toast – Contact Updated Successfully",
            "img": "img/1.3.4.1-contact-updated.jpg",
            "caps": [
              "Documents already raised keep the old contact details."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Delete Contact – Confirm",
        "img": "img/1.3.5.0-contact-delete-confirm.jpg",
        "caps": [
          "The bin icon asks “Delete Abid Shaik?” before deleting.",
          "No, Keep It cancels; Yes, Delete It removes the contact and its code."
        ],
        "notifications": [
          {
            "title": "Toast – Contact Deleted",
            "img": "img/1.3.5.1-contact-deleted.jpg",
            "caps": [
              "Red toast confirms the contact is permanently deleted."
            ],
            "negative": false
          }
        ]
      }
    ]
  },
  {
    "code": "WF 04",
    "persona": 1,
    "number": 4,
    "title": "Purchase Order",
    "steps": [
      {
        "title": "Purchase Order – List",
        "img": "img/1.4.1.0-po-list.jpg",
        "caps": [
          "Tiles: All, Approved, Pending, Rejected; Raw Material / Consumable switch.",
          "New Purchase Order opens the form (1.4.3.0)."
        ],
        "notifications": []
      },
      {
        "title": "Filter by Status",
        "img": "img/1.4.2.0-po-filter.jpg",
        "caps": [
          "Filter by Status (All, Approved, Pending, Rejected), Sort by or Name."
        ],
        "notifications": []
      },
      {
        "title": "New Purchase Order",
        "img": "img/1.4.3.0-new-po.jpg",
        "caps": [
          "Pick the supplier; GST, contact and address fill in.",
          "Add line items, GST %, terms, attachments and notes.",
          "Confirm & Send saves the PO as Pending."
        ],
        "notifications": []
      },
      {
        "title": "Purchase Order – Details",
        "img": "img/1.4.4.0-po-details.jpg",
        "caps": [
          "Shows category, PO date, supplier, line items, tax & totals, terms and attachment.",
          "A Pending PO shows Approve Purchase Order and the Reject (✕) button."
        ],
        "notifications": []
      },
      {
        "title": "Approve PO – Confirm",
        "img": "img/1.4.5.0-po-approve-confirm.jpg",
        "caps": [
          "Approve Purchase Order asks “Approve SRE/PO/26-27/70?”.",
          "Only an approved PO can get a purchase invoice."
        ],
        "notifications": [
          {
            "title": "Toast – Purchase Order Approved",
            "img": "img/1.4.5.1-po-approved.jpg",
            "caps": [
              "Status turns Approved and an Approved At date is added."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Reject PO – Confirm",
        "img": "img/1.4.6.0-po-reject-confirm.jpg",
        "caps": [
          "Alternate path: the ✕ button asks “Reject SRE/PO/26-27/79?”.",
          "No, Cancel keeps it Pending; Yes, Reject marks it Rejected."
        ],
        "notifications": [
          {
            "title": "Toast – Purchase Order Rejected",
            "img": "img/1.4.6.1-po-rejected.jpg",
            "caps": [
              "Status turns Rejected with a Rejected At date.",
              "Only Export PDF is left on a rejected PO."
            ],
            "negative": true
          }
        ]
      },
      {
        "title": "Purchase Order – Print Preview",
        "img": "img/1.4.7.0-po-print.jpg",
        "caps": [
          "Export PDF opens the PO in the Sai Ram Engineering format.",
          "Print / Save as PDF."
        ],
        "notifications": []
      }
    ]
  },
  {
    "code": "WF 05",
    "persona": 1,
    "number": 5,
    "title": "Purchase Invoice",
    "steps": [
      {
        "title": "Purchase Invoice – List",
        "img": "img/1.5.1.0-pi-list.jpg",
        "caps": [
          "Tiles: All, Verified, Pending, Draft, Rejected.",
          "Stock is created only after an invoice is verified.",
          "Export CSV downloads the list."
        ],
        "notifications": [
          {
            "title": "Toast – CSV Export in Progress",
            "img": "img/1.5.1.1-pi-export-progress.jpg",
            "caps": [
              "Shown while the file is prepared."
            ],
            "negative": false
          },
          {
            "title": "Toast – Exported Successfully",
            "img": "img/1.5.1.2-pi-exported.jpg",
            "caps": [
              "The purchase invoices CSV file is downloaded."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Filter by Status",
        "img": "img/1.5.2.0-pi-filter.jpg",
        "caps": [
          "Filter by Status (All, Verified, Pending, Draft, Rejected), Sort by or Name."
        ],
        "notifications": []
      },
      {
        "title": "Select Approved Purchase Order",
        "img": "img/1.5.3.0-pi-select-po.jpg",
        "caps": [
          "New Purchase Invoice first lists the approved POs (24).",
          "The pencil icon opens the invoice form for that PO."
        ],
        "notifications": []
      },
      {
        "title": "New Purchase Invoice",
        "img": "img/1.5.4.0-new-pi.jpg",
        "caps": [
          "Supplier and lines fill in from the PO; enter the party invoice no, heat code and HSN per line.",
          "Add transport / loading charges, GST / TDS and attach the bill.",
          "Save as Draft or Create Invoice."
        ],
        "notifications": []
      },
      {
        "title": "Create Invoice – Confirm",
        "img": "img/1.5.5.0-pi-create-confirm.png",
        "caps": [
          "“Create Invoice SRE/PI/26-27/35?” submits it for approval or rejection."
        ],
        "notifications": [
          {
            "title": "Toast – Purchase Invoice Created",
            "img": "img/1.5.5.1-pi-created.png",
            "caps": [
              "The invoice is saved as Pending and appears in the list."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Purchase Invoice – Pending",
        "img": "img/1.5.6.0-pi-details.jpg",
        "caps": [
          "Shows PO no, party invoice no, line items with heat code and HSN, charges and totals.",
          "Tick the received lines, then Verify Purchase Invoice; Reject and Export PDF are also here."
        ],
        "notifications": [
          {
            "title": "Error – Material Selection Required",
            "img": "img/1.5.6.1-pi-material-required.jpg",
            "caps": [
              "Shown when Verify is clicked with no line ticked."
            ],
            "negative": true
          }
        ]
      },
      {
        "title": "Verify Invoice – Confirm",
        "img": "img/1.5.7.0-pi-verify-confirm.jpg",
        "caps": [
          "Shows the selected line (5 Nos · 10 Kgs) and asks for the Material Received Date.",
          "Confirms the entry matches the delivery."
        ],
        "notifications": [
          {
            "title": "Toast – Purchase Invoice Approved",
            "img": "img/1.5.7.1-pi-verified.jpg",
            "caps": [
              "The invoice moves to Verified and its lines become stock in Inventory."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Delete Invoice – Confirm",
        "img": "img/1.5.8.0-pi-delete-confirm.jpg",
        "caps": [
          "The bin icon asks “Delete SRE/PI/26-27/38?”; the invoice is removed permanently."
        ],
        "notifications": [
          {
            "title": "Toast – Purchase Invoice Deleted",
            "img": "img/1.5.8.1-pi-deleted.jpg",
            "caps": [
              "Confirms the delete; the tile counts update."
            ],
            "negative": false
          }
        ]
      }
    ]
  },
  {
    "code": "WF 06",
    "persona": 1,
    "number": 6,
    "title": "Inventory",
    "steps": [
      {
        "title": "Inventory Book",
        "img": "img/1.6.1.0-inventory-book.jpg",
        "caps": [
          "Stock comes live from verified purchases and cutting; nothing is typed in.",
          "Tabs: Raw Material, Consumables, Semi Finished Goods, End Pieces, Finished Goods.",
          "Export CSV downloads the open tab."
        ],
        "notifications": [
          {
            "title": "Toast – CSV Export in Progress",
            "img": "img/1.6.1.1-inventory-export-progress.jpg",
            "caps": [
              "Shown while the file is prepared."
            ],
            "negative": false
          },
          {
            "title": "Toast – Exported Successfully",
            "img": "img/1.6.1.2-inventory-exported.jpg",
            "caps": [
              "The Raw_Materials CSV file is downloaded."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Filter – Search By",
        "img": "img/1.6.2.0-inventory-filter.jpg",
        "caps": [
          "Search by All, Material Name, Heat Code, Supplier or Part Number."
        ],
        "notifications": []
      },
      {
        "title": "Consumables Details",
        "img": "img/1.6.3.0-consumables-details.jpg",
        "caps": [
          "On the Consumables tab the Action icon opens this popup: total, used and balance.",
          "Enter Quantity to Use; Apply to Selected records the usage."
        ],
        "notifications": []
      }
    ]
  },
  {
    "code": "WF 07",
    "persona": 1,
    "number": 7,
    "title": "Cutting",
    "steps": [
      {
        "title": "Cutting Process – List",
        "img": "img/1.7.1.0-cutting-list.jpg",
        "caps": [
          "Tiles: Cutting Entries, Material Sent, Pieces Produced.",
          "New Cutting Entry and Export as CSV."
        ],
        "notifications": [
          {
            "title": "Toast – CSV Export in Progress",
            "img": "img/1.7.1.1-cutting-export-progress.jpg",
            "caps": [
              "Shown while the file is prepared."
            ],
            "negative": false
          },
          {
            "title": "Toast – Exported Successfully",
            "img": "img/1.7.1.2-cutting-exported.jpg",
            "caps": [
              "The cutting entries CSV file is downloaded."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Filter – Contact Type",
        "img": "img/1.7.2.0-cutting-filter.jpg",
        "caps": [
          "Filter by Contact Type (All, Suppliers, Subcontractor) or Cutting Balance."
        ],
        "notifications": []
      },
      {
        "title": "New Cutting Process – Select Material",
        "img": "img/1.7.3.0-cutting-select-material.jpg",
        "caps": [
          "Lists raw material available in inventory with heat code, total and balance.",
          "The scissors icon opens the cutting entry for that material."
        ],
        "notifications": []
      },
      {
        "title": "New Cutting Entry",
        "img": "img/1.7.4.0-new-cutting-entry.jpg",
        "caps": [
          "Material details fill in (supplier, heat code, total and balance bars).",
          "Enter the bars to cut; per bar the date, part number and length.",
          "The Action button opens Edit Cutting Details (1.7.5.0)."
        ],
        "notifications": []
      },
      {
        "title": "Edit Cutting Details",
        "img": "img/1.7.5.0-edit-cutting-details.png",
        "caps": [
          "Popup for the selected bar: Equal or Variant Length, part number, description and cut length.",
          "Cut pieces and end piece are calculated; Apply to Selected, then save the entry."
        ],
        "notifications": [
          {
            "title": "Toast – Cutting Entry Saved",
            "img": "img/1.7.5.1-cutting-saved.png",
            "caps": [
              "Pieces go to Available Stock and leftovers to End Pieces."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Cutting Entry – Details",
        "img": "img/1.7.6.0-cutting-entry-details.jpg",
        "caps": [
          "The eye icon opens the entry: material, heat code, bars, pieces and balance.",
          "Cutting details are listed per bar."
        ],
        "notifications": []
      }
    ]
  },
  {
    "code": "WF 08",
    "persona": 1,
    "number": 8,
    "title": "Route Card",
    "steps": [
      {
        "title": "Route Cards – List",
        "img": "img/1.8.1.0-route-card-list.jpg",
        "caps": [
          "Tiles: All, In process, Processed.",
          "New Route Card and Export as CSV."
        ],
        "notifications": [
          {
            "title": "Toast – CSV Export in Progress",
            "img": "img/1.8.1.1-route-card-export-progress.jpg",
            "caps": [
              "Shown while the file is prepared."
            ],
            "negative": false
          },
          {
            "title": "Toast – Exported Successfully",
            "img": "img/1.8.1.2-route-card-exported.jpg",
            "caps": [
              "The route cards CSV file is downloaded."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Filter by Status",
        "img": "img/1.8.2.0-route-card-filter.jpg",
        "caps": [
          "Filter by Status (All, In process, Processed), Sort by or Name."
        ],
        "notifications": []
      },
      {
        "title": "Select Cutting Entry",
        "img": "img/1.8.3.0-route-card-select-cutting.jpg",
        "caps": [
          "New Route Card first lists cutting entries that still have pieces.",
          "The eye icon opens the route card form for that entry."
        ],
        "notifications": []
      },
      {
        "title": "New Route Card",
        "img": "img/1.8.4.0-new-route-card.jpg",
        "caps": [
          "Material and heat code fill in; choose the Part Name and first Piece Serial Number.",
          "The Action button in Cutting Details opens Edit Cutting Details (1.8.5.0)."
        ],
        "notifications": []
      },
      {
        "title": "Edit Cutting Details",
        "img": "img/1.8.5.0-route-card-edit-cutting.png",
        "caps": [
          "Same popup as in Cutting: review or edit a bar's length type, part number and cut length.",
          "A bar is selected only after it is confirmed here."
        ],
        "notifications": []
      },
      {
        "title": "Send to Route Card – Confirm",
        "img": "img/1.8.6.0-route-card-confirm.png",
        "caps": [
          "Reviews bars, heat code, material and total pieces.",
          "Warns that cutting entries are locked once the route card is generated."
        ],
        "notifications": [
          {
            "title": "Toast – Route Card Created",
            "img": "img/1.8.6.1-route-card-created.jpg",
            "caps": [
              "SAI-RC-031/26-27 is generated with steps copied from the part template."
            ],
            "negative": false
          },
          {
            "title": "Toast – Steps Completed",
            "img": "img/1.8.6.2-steps-completed.jpg",
            "caps": [
              "In-house steps are recorded with operator and produced / accepted / rejected qty.",
              "An outsourced step then shows Send to Vendor (WF 09)."
            ],
            "negative": false
          }
        ]
      }
    ]
  },
  {
    "code": "WF 09",
    "persona": 1,
    "number": 9,
    "title": "Outgoing DC (Job Work)",
    "steps": [
      {
        "title": "Route Card – Send to Vendor",
        "img": "img/1.9.1.0-route-card-send-to-vendor.jpg",
        "caps": [
          "At an outsourced step the route card shows Send to Vendor.",
          "Clicking it opens the job PO for that step."
        ],
        "notifications": []
      },
      {
        "title": "Job Purchase Order",
        "img": "img/1.9.2.0-job-po.jpg",
        "caps": [
          "Part, heat code and qty fill in; pick the sub-contractor, due date, transport and rate.",
          "Confirm & Send."
        ],
        "notifications": []
      },
      {
        "title": "Create Outgoing DC",
        "img": "img/1.9.3.0-create-outgoing-dc.jpg",
        "caps": [
          "From / to, e-way bill no and value (needed above ₹50,000), transport and items.",
          "Create DC saves the challan for this dispatch."
        ],
        "notifications": []
      },
      {
        "title": "Outgoing DC – List",
        "img": "img/1.9.4.0-outgoing-dc-list.jpg",
        "caps": [
          "Tiles: All, Pending, Closed; Outgoing DC / Rework DC switch.",
          "Export as CSV downloads the list."
        ],
        "notifications": [
          {
            "title": "Toast – Exported Successfully",
            "img": "img/1.9.4.1-outgoing-dc-exported.jpg",
            "caps": [
              "The outgoing DC CSV file is downloaded."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Filter by Status",
        "img": "img/1.9.5.0-outgoing-dc-filter.jpg",
        "caps": [
          "Filter by Status (All, Draft, Pending, Closed), Sort by or Name."
        ],
        "notifications": []
      },
      {
        "title": "Outgoing DC – Details",
        "img": "img/1.9.6.0-outgoing-dc-details.jpg",
        "caps": [
          "Sent, Approved, Rejected and Rework qty, job PO, DC no and e-way bill.",
          "Print DC and Download E-Way Bill."
        ],
        "notifications": []
      },
      {
        "title": "Download Outgoing DC",
        "img": "img/1.9.7.0-outgoing-dc-download.jpg",
        "caps": [
          "Print DC opens the Returnable Material – Delivery Challan (SAI DCO 033/26-27).",
          "Print / Save as PDF."
        ],
        "notifications": []
      },
      {
        "title": "Download E-Way Bill",
        "img": "img/1.9.8.0-outgoing-dc-eway.jpg",
        "caps": [
          "Download E-Way Bill opens the e-way bill PDF: bill no, validity, addresses and goods."
        ],
        "notifications": []
      }
    ]
  },
  {
    "code": "WF 10",
    "persona": 1,
    "number": 10,
    "title": "Incoming DC",
    "steps": [
      {
        "title": "Incoming DC – List",
        "img": "img/1.10.1.0-incoming-dc-list.jpg",
        "caps": [
          "Tiles: All, Pending, Received.",
          "New Incoming DC and Export as CSV."
        ],
        "notifications": []
      },
      {
        "title": "Filter by Status",
        "img": "img/1.10.2.0-incoming-dc-filter.jpg",
        "caps": [
          "Filter by Status (All, Pending, Received), Sort by or Name."
        ],
        "notifications": []
      },
      {
        "title": "Select Outgoing DC",
        "img": "img/1.10.3.0-incoming-dc-select-outgoing.jpg",
        "caps": [
          "New Incoming DC first lists dispatched outgoing DCs (Pending / Fulfilled).",
          "The eye icon opens the incoming form for that DC."
        ],
        "notifications": []
      },
      {
        "title": "New Incoming DC",
        "img": "img/1.10.4.0-new-incoming-dc.jpg",
        "caps": [
          "Sub-contractor and our DC / PO no fill in; enter supplier DC no and transport.",
          "Split the qty into Approved, Rejected, Rework and Later.",
          "When all qty is accounted for, the outgoing DC closes."
        ],
        "notifications": []
      },
      {
        "title": "Incoming DC – Details",
        "img": "img/1.10.5.0-incoming-dc-details.jpg",
        "caps": [
          "Saved challan (never edited): 3 approved, 1 rejected, 1 rework, 0 later."
        ],
        "notifications": []
      },
      {
        "title": "Incoming DC – Print Preview",
        "img": "img/1.10.6.0-incoming-dc-print.jpg",
        "caps": [
          "Incoming Material – Delivery Challan in the Sai Ram format.",
          "Print / Save as PDF."
        ],
        "notifications": []
      },
      {
        "title": "Route Card – Lot Back from Vendor",
        "img": "img/1.10.7.0-route-card-lot-back.jpg",
        "caps": [
          "The approved qty returns to the route card as the next lot (“4 of 5 back, 3 accepted”).",
          "Continue with 3 moves them to the next step."
        ],
        "notifications": [
          {
            "title": "Toast – Exported Successfully",
            "img": "img/1.10.7.1-process-steps-exported.jpg",
            "caps": [
              "Export as CSV on the route card downloads the Process Steps file."
            ],
            "negative": false
          }
        ]
      }
    ]
  },
  {
    "code": "WF 11",
    "persona": 1,
    "number": 11,
    "title": "Quotation",
    "steps": [
      {
        "title": "Quotations – List",
        "img": "img/1.11.1.0-quotation-list.jpg",
        "caps": [
          "Tiles: All, Pending Approval, Not Linked, Processed.",
          "Add New Quotation and Download as CSV."
        ],
        "notifications": []
      },
      {
        "title": "Filter by Status",
        "img": "img/1.11.2.0-quotation-filter.jpg",
        "caps": [
          "Draft, Sent, PO Mismatched, On Hold, Confirmed, Rejected, Cancelled, Expired."
        ],
        "notifications": []
      },
      {
        "title": "New Quotation",
        "img": "img/1.11.3.0-new-quotation.jpg",
        "caps": [
          "Pick the customer and enquiry ref; add lines, GST and Profit / P&F / Transport / Rejection %.",
          "Confirm sends the quotation."
        ],
        "notifications": [
          {
            "title": "Toast – Quotation Sent",
            "img": "img/1.11.3.1-quotation-sent.jpg",
            "caps": [
              "SAI-QT-053/26-27 is marked Sent; Link Customer PO is now available."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Link Customer PO",
        "img": "img/1.11.4.0-link-customer-po.jpg",
        "caps": [
          "Enter the customer PO number, date, ordered qty and unit price.",
          "A difference from the quotation gives PO Mismatch."
        ],
        "notifications": [
          {
            "title": "Toast – Customer PO Linked",
            "img": "img/1.11.4.1-customer-po-linked.jpg",
            "caps": [
              "The PO is linked and the quotation reloads."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Quotation – Confirmed",
        "img": "img/1.11.5.0-quotation-confirmed.jpg",
        "caps": [
          "Admin / Manager confirms; shows customer PO, lines, charges, terms and attachments.",
          "Send to Invoice and Download as PDF."
        ],
        "notifications": [
          {
            "title": "Toast – Quotation Approved",
            "img": "img/1.11.5.1-quotation-approved.jpg",
            "caps": [
              "Status turns Confirmed and Send to Invoice appears."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Attachment Preview",
        "img": "img/1.11.6.0-quotation-attachment.jpg",
        "caps": [
          "The eye icon on an attachment opens the PDF inside the app."
        ],
        "notifications": []
      },
      {
        "title": "Quotation – Print Preview",
        "img": "img/1.11.7.0-quotation-print.jpg",
        "caps": [
          "Download as PDF opens the quotation in the Sai Ram format.",
          "Print / Save as PDF."
        ],
        "notifications": []
      }
    ]
  },
  {
    "code": "WF 12",
    "persona": 1,
    "number": 12,
    "title": "Sales Invoice",
    "steps": [
      {
        "title": "Sales Invoices – List",
        "img": "img/1.12.1.0-sales-list.jpg",
        "caps": [
          "Tiles: Total Invoice, E-Way Bill Generated.",
          "Create Sales Invoice and CSV download."
        ],
        "notifications": [
          {
            "title": "Toast – Exporting CSV",
            "img": "img/1.12.1.1-sales-export-progress.jpg",
            "caps": [
              "Shown while the file is prepared."
            ],
            "negative": false
          },
          {
            "title": "Toast – Exported Successfully",
            "img": "img/1.12.1.2-sales-exported.jpg",
            "caps": [
              "The sales invoices CSV file is downloaded."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Generate Sales Invoice",
        "img": "img/1.12.2.0-generate-sales-invoice.jpg",
        "caps": [
          "Send to Invoice fills in customer, linked PO, lines, GST and terms.",
          "Shows available finished-goods stock per part (“Exceeds stock” flag)."
        ],
        "notifications": []
      },
      {
        "title": "E-Way Bill Details",
        "img": "img/1.12.3.0-eway-bill-details.png",
        "caps": [
          "Generate opens the popup: bill no and date, dispatch from, ship to, transporter, vehicle.",
          "Every sale needs an e-way bill."
        ],
        "notifications": []
      },
      {
        "title": "E-Invoice Details",
        "img": "img/1.12.4.0-einvoice-details.png",
        "caps": [
          "Ack No, Ack Date and IRN with dispatch from and ship to; Create."
        ],
        "notifications": []
      },
      {
        "title": "Confirm E-Invoice Creation",
        "img": "img/1.12.5.0-einvoice-confirm.png",
        "caps": [
          "Warns that the e-invoice cannot be undone; No / Yes."
        ],
        "notifications": []
      },
      {
        "title": "E-Way Bill Attachment Preview",
        "img": "img/1.12.6.0-eway-bill-preview.jpg",
        "caps": [
          "The eye icon on the attached e-way bill opens the PDF to check it."
        ],
        "notifications": []
      },
      {
        "title": "Sales Invoice – Ready to Generate",
        "img": "img/1.12.7.0-sales-invoice-ready.jpg",
        "caps": [
          "E-way bill shows Generated and e-invoice shows the Ack No.",
          "Generate Sales Invoice saves it."
        ],
        "notifications": [
          {
            "title": "Toast – Sales Invoice Generated",
            "img": "img/1.12.7.1-sales-invoice-generated.jpg",
            "caps": [
              "SAI-SI-041/26-27 is saved; the parts are reserved from finished goods."
            ],
            "negative": false
          }
        ]
      },
      {
        "title": "Tax Invoice – Print Preview",
        "img": "img/1.12.8.0-tax-invoice-print.jpg",
        "caps": [
          "The print icon opens the Tax Invoice with IRN, Ack No and e-way bill no.",
          "Print / Save as PDF."
        ],
        "notifications": []
      }
    ]
  }
];
