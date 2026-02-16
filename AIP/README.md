## Business Plan Generator

Business Plan Generator is a browser-based assistant that helps entrepreneurs capture idea details, chat through plan sections, and export a polished report. It combines a guided sidebar form, an AI-powered chatbot, and on-page report editing/export tools so users can go from idea to shareable plan in a single screen.

## Features
- **AI Chat Assistant** – Conversational helper powered by Google Gemini (`gemini-2.0-flash`) keeps replies short, section-aware, and business-focused.
- **Structured Data Capture** – Sidebar collects name, industry, stage, goals, and preferred template (Standard, Lean, Investor).
- **Dynamic Report Builder** – `BusinessReportGenerator` composes standard and industry-specific sections plus actionable tips.
- **Inline Editing & Tips** – Each report section has an edit button and the page shows industry guidance cards.
- **Export Options** – Generate an in-app report view, toggle export panel, and download a PDF (Word/Text placeholders stubbed for future work).

## Tech Stack
- **Frontend:** Vanilla HTML, CSS (glassmorphism + responsive layout), Font Awesome icons.
- **Logic:** ES Modules (`script.js`, `src/reportGenerator.js`) running in-browser.
- **AI & Utilities:** Google Gemini API, html2canvas, jsPDF for PDF export.
- **Tooling:** Node package manifest with Tailwind/PostCSS tooling available if you want to extend styling (not currently used in build).

## Project Structure
```
AIP/
├── index.html              # Main UI shell
├── styles.css              # All styling (layout, chat, report, responsiveness)
├── script.js               # Chat UI logic, AI calls, report workflow, exports
├── config.js               # Holds the Gemini API key (replace before deploy)
├── src/
│   └── reportGenerator.js  # BusinessReportGenerator class + PDF helper
├── dist/                   # (Optional) output directory for future builds
├── package.json            # Tooling metadata (Tailwind/PostCSS dev deps)
└── README.md
```

## Getting Started

1. **Pre-reqs**
   - Node.js ≥ 16 if you plan to install dev dependencies.
   - Browser with ES module support (any modern Chrome/Edge/Firefox/Safari).

2. **Install dependencies (optional)**
   ```bash
   npm install
   ```
   The current app is static and runs without bundling, but installing keeps tooling ready if you expand styling with Tailwind/PostCSS.

3. **Configure Gemini**
   - Copy `config.js` and set a **server-side protected** `GEMINI_API_KEY`.
   - For production, move the key server-side or inject at build time; never commit real secrets.

4. **Run**
   - Open `index.html` via a local web server (e.g., VS Code Live Server, `npx serve .`, or Apache/XAMPP since this repo already sits under `htdocs`).
   - Fill in the sidebar form, pick a template, and start chatting.

## Usage Flow
- Provide **Business Details** → select a **Template** → interact with the **chat assistant** to flesh out sections.
- Click **Generate Report** once at least the Executive Summary is provided; the app renders the plan inside the report page with inline editors.
- Use the **Export Options** panel to download a PDF (Word/TXT buttons currently show “coming soon” alerts).
- Toggle **Back to Chat** to continue refining content.

## Environment & Deployment Notes
- `config.js` is intentionally simple for local demos; production deployments should load secrets from environment variables or secure APIs.
- The app assumes a stable internet connection to reach Google’s Generative Language API, html2canvas CDN, and jsPDF CDN.
- Add CSP headers that allow `https://generativelanguage.googleapis.com`, `https://html2canvas.hertzen.com`, and `https://cdnjs.cloudflare.com`.

## Extending the Project
- Implement DOCX/TXT exporters inside `script.js` (`export-option` click handler).
-,Add persistence (localStorage or backend) for conversations and reports.
- Swap inline CSS for Tailwind/PostCSS pipeline defined in `package.json`.
- Integrate authentication before exposing API-backed features publicly.

## Troubleshooting
- **API errors**: the UI surfaces friendly errors if the Gemini call fails (network issues, invalid key). Check browser console for details.
- **Blank report**: ensure `Business Name`, `Industry`, `Stage`, template selection, and at least an Executive Summary exist before `Generate Report`.
- **PDF visuals**: html-based styling does not carry into jsPDF; customize `exportToPDF` to support rich formatting if needed.

## License
ISC (see `package.json`). Update as needed for your project governance.

