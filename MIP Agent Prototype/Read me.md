# MIP Gate Pass agent portal

Open [MIP Agent Prototype.html](../MIP%20Agent%20Prototype.html) in a browser. Choose **Sample account** to try the agent workflow. **Jump to screen** in the footer opens a sample view. Authentication, uploads, and issuance are simulated for the current session.

## Design specification

### Color and typography

The portal takes MIP blue and sky blue from the saved MIP stylesheet and uses the supplied port image and wordmark. The cargo cards use a separate palette.

| Token | Hex | Use |
| --- | --- | --- |
| Brand blue | `#1469C7` | Focus rings and active borders |
| Primary | `#0755B3` | Primary actions and active steps |
| Secondary | `#67A8DE` | Sky-blue emphasis on navy |
| Accent | `#92172A` | Destructive actions and error text |
| Navy | `#102B48` | Hero and footer |
| Surface | `#FFFFFF` | Cards, inputs and dialogs |
| Canvas | `#F3F6FA` | Page background |
| Heading text | `#111827` | Rich Charcoal headings and form labels |
| Body text | `#4B5563` | Slate Body copy, hints and metadata |
| Selected or informational background | `#E6F2FF` | Active navigation, pills and notices |
| Card border | `#D7E2EE` | Panel edges and dividers |
| Control border | `#72849A` | Input and secondary-button boundaries |
| Success | `#006648` on `#D9F8E9` | Bold check for ready, issued and completed states |
| Attention | `#814500` on `#FFF0CD` | Clock for pending, alert triangle for a correction |
| Error | `#92172A` on `#FFE6E7` | Cross for blocked, rejected or cancelled records |

Workflow cards pair a container outline with a short cargo name and a circular arrow. The entire card opens the workflow. Cards show a soft gradient on hover or keyboard focus.

| Card | Accent | Hover colors |
| --- | --- | --- |
| FCL | Garnet `#881337` | Rose `#EFD8E3` and lilac `#EBE6F7` |
| LCL | Teal `#0D6E6E` | Seafoam `#CCE9E2` and mist blue `#E1EDF7` |
| MT | Amber `#92400E` | Honey `#F7E2BE` and blush `#F2E3E1` |

Nunito Sans and Ubuntu provide the body and heading styles, with Segoe UI or system sans-serif as fallbacks. Body copy starts at 15 px and page titles scale from 26 to 35 px. Status symbols use consistent strokes and a heavier checkmark for success.

### Layout and interaction

- The dashboard pairs a photo and one application action with three status tiles. Recent applications use single tappable rows with a reference, a cargo label and a status.
- Cards use 1 px borders and two shadow levels. Raised surfaces mark the dashboard hero and hovered rows. Pressing a card or primary control scales it to 98%.
- Applications progress through Cargo, Shipment, Files and Review. Registration separates Identity and Files. Agents can go back without losing entered values. CSV upload and batch QR selection remain available.
- Primary buttons and form inputs are at least 52 px high. Secondary links and controls are at least 48 px high. Statuses pair color with icons and short labels. Dialogs support Escape, and screen navigation moves focus to the page heading.
- A progress bar indicates the active step, and a check animates on confirmation. Reduced motion disables those animations and press scaling.

### Agent sign-in

The sign-in form and port photograph sit in separate rounded panels with 1 px borders on the form, raised shadows, and a frosted caption over the photograph. The form comes first on narrow screens. MIP blue anchors the sign-in button and field icons. Amber marks requests awaiting action, coral marks field errors, and an emerald check confirms sign-in.

Email and password stay on one screen with visible labels, autocomplete, a password visibility button, and 56 px field and submit targets. If either value is missing or the email is invalid, the form identifies the issue beside the field and moves focus to the first error.

### Screen breakdown

| Screen | Components and primary task |
| --- | --- |
| Sign in | Branded sign-in form alongside the MIP port photo, with account creation and reset |
| Agent registration | Contact and identity fields, agent card and NRC uploads |
| Applications | Status counts, recent applications, new application shortcut |
| Choose workflow | Import and export cards for FCL, LCL and empty-container paths |
| Details and documents | Step indicator, manual or CSV entry, cargo-specific fields and uploads |
| Review and submit | Shipment summary, attachment states, verification guidance |
| Application tracking | Status notice, five-step timeline, shipment details and next action |
| Correct application | Correction reason, replacement upload, resubmission note and cancellation dialog |
| Request QR codes | Container controls, full-batch selection and selection count |
| Digital gate pass | Container selector, Digital CMO and Movement Order status, sample QR, print and copy |

The browser source lives in [Prototype.html](Prototype.html), [portal.css](portal.css), and [preview.js](preview.js). [The desktop screen overview](../MIP%20Agent%20Screens.png) shows the redesigned screens and guided steps.

## Workflow decisions

- The prototype covers import FCL, LCL and empty containers, plus export FCL and empty containers. The export FCL design uses the booking or Shipping Order reference alongside the main export diagram’s document checklist.
- Import FCL offers Normal FCL, Part of Container and Vehicles. All three show DO, Annex 90, Special Power of Attorney and Other. Vehicles adds two file fields labelled Vehicle document 1 and Vehicle document 2.
- MIP verification, advance, issuance and gate scans appear as status updates for the agent.
- The Digital CMO and QR flow demonstrates standard containers.

## Earlier native Figma prototype

The development importer in this folder opens the earlier ten-frame Figma prototype. In the Figma desktop app, open the draft with edit access, import `manifest.json` via **Plugins → Development → Import plugin from manifest**, and run **MIP Agent Prototype Importer**. Present the **MIP Agent Gate Pass** flow from the Sign in frame. [MIP Agent Prototype draft](https://www.figma.com/design/Y6VXCzOq9Z1QxHhdCPl0gI)
