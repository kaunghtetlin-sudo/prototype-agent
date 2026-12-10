# MIP Gate Pass agent prototype

Open **MIP Agent Prototype.html** to try the ten desktop screens. Use **Jump to screen** to inspect an individual view. Start on **Sign in** to follow the agent journey, or start on **Applications** to try a correction, batch QR issuance, or gate tracking.

## Open in Figma Design

1. Open the [MIP Agent Prototype draft](https://www.figma.com/design/Y6VXCzOq9Z1QxHhdCPl0gI) in the Figma desktop app with edit access.
2. On the canvas, open **Plugins → Development → Import plugin from manifest** and select the **manifest.json** in this folder.
3. Run **MIP Agent Prototype Importer** from **Plugins → Development**. Present the **MIP Agent Gate Pass** flow from the Sign in frame.

The importer builds ten top-level frames on a page named **Agent prototype**. Each frame contains editable Figma layers. The logo comes from the supplied login image. The browser preview supports typing and local file selection. The Figma prototype uses sample values and linked UI states.

[Figma’s instructions for importing a development plugin](https://help.figma.com/hc/en-us/articles/38457121114263-Create-a-Figma-Design-plugin-with-the-Figma-MCP-server-and-agentic-tools)

## Workflow decisions

- The prototype covers import FCL, LCL and empty containers, plus export FCL and empty containers. The export FCL design uses the booking or Shipping Order reference alongside the main export diagram’s document checklist.
- Import FCL offers Normal FCL, Part of Container and Vehicles. All three show DO, Annex 90, Special Power of Attorney and Other. Vehicles adds two separate file fields, labelled Vehicle document 1 and Vehicle document 2 for this prototype.
- MIP verification, advance, issuance and gate scans appear as status updates for the agent.
- The Digital CMO and QR flow demonstrates standard containers.
- Sign-in, approval, pass issuance, and gate activity use sample data.
