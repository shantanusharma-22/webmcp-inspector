# WebMCP Inspector

WebMCP Inspector is a Chrome DevTools extension for frontend developers building with the shadcn UI SDK and the WebMCP standard. It detects WebMCP endpoints exposed on any active tab, renders the live `snapshot`, `query`, and `act` action tree with parameter schemas, and lets builders trigger and inspect calls interactively without wiring up an agent loop or burning LLM tokens.

## Source & Inspiration

- Original problem discussion: [X post by @MoezZhioua](https://x.com/MoezZhioua/status/2129667292711792758)

## Local Setup

> Note: Built with Vite + React + TypeScript + Tailwind CSS (Manifest V3), because Chrome DevTools panels run inside an `extension://` CSP sandbox rather than a Next.js server.

```bash
git clone https://github.com/shantanusharma-22/webmcp-inspector.git
cd webmcp-inspector
npm install
npm run build
```

Load the extension in Chrome:
1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the generated `dist/` folder.
3. Open Chrome DevTools on any page and switch to the **WebMCP** tab.

## MVP Scope

### In Scope
- Automatic detection of WebMCP endpoints and declarative action bindings on the inspected tab.
- DevTools panel rendering the exposed `snapshot`, `query`, and `act` tree and JSON Schema definitions.
- Interactive parameter form runner to invoke actions directly and inspect responses, latency, and errors.
- Live call timeline with before/after snapshot inspection.

### Out of Scope (Post-MVP)
- Multi-tab agent orchestration or automated LLM test-case generation.
- Firefox / Safari extension ports.
- Cloud telemetry or team sharing of recorded traces.
