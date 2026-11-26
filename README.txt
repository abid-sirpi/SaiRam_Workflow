Sai Ram Engineering - UWSN Workflow (Version 4)
===============================================

User Workflow & Screen Navigation diagram, made to the UWSN guidance.
Open index.html (double-click). Download PDF saves the whole canvas as one page.

Numbering  W.X.Y.Z
  W = user persona (1 = Admin), X = workflow, Y = step, Z = 0 for a screen,
  1, 2 ... for the notifications that step shows. .0 = screen, .1/.2 = notification.
  Screenshot files in img/ are named with their code (e.g. 1.4.5.1-po-approved.png).

Counting rules used
  - Every page, form and popup / modal is a screen (.0).
  - Toasts, error messages and emails are notifications (.1, .2).
  - Errors are shown as red "Exception paths" under the step that triggers them.
  - Red outline boxes on screenshots mark the button / field the user clicks.

To change: edit js/flow-data.js (codes and all summaries update automatically),
put new images in img/, then run  node tools/make-screenshot-data.js

1.1.x.x  WF 01: Login                    Screens:  1 | Notifications:  1
1.2.x.x  WF 02: Dashboard                Screens:  1 | Notifications:  0
1.3.x.x  WF 03: Contact Master           Screens:  5 | Notifications:  5
1.4.x.x  WF 04: Purchase Order           Screens:  7 | Notifications:  2
1.5.x.x  WF 05: Purchase Invoice         Screens:  8 | Notifications:  6
1.6.x.x  WF 06: Inventory                Screens:  3 | Notifications:  2
1.7.x.x  WF 07: Cutting                  Screens:  6 | Notifications:  3
1.8.x.x  WF 08: Route Card               Screens:  6 | Notifications:  4
1.9.x.x  WF 09: Outgoing DC (Job Work)   Screens:  8 | Notifications:  1
1.10.x.x  WF 10: Incoming DC              Screens:  7 | Notifications:  1
1.11.x.x  WF 11: Quotation                Screens:  7 | Notifications:  3
1.12.x.x  WF 12: Sales Invoice            Screens:  8 | Notifications:  3
OVERALL SUMMARY  Total UPs: 1 | Total WFs: 12 | Screens: 67 | Notifications: 31
