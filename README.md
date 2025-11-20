# Maersk PDF Highlighter

Modern React + Vite single-page app for reviewing the “Maersk Q2 2025 Interim Report”. The UI renders the PDF on the left and the required analysis copy on the right. Tapping `[3] Highlight PDF Line` searches the PDF text layer for `Gain on sale of non-current assets, etc` and paints every match in yellow.

## Features

- Upload any PDF locally (no backend required)
- Rendered pages with synchronized textLayers using PDF.js
- One-click highlighting that persists while scrolling
- Responsive split layout with gradient theming and smooth interactions

## Getting Started

```bash
npm install
npm run dev    # start local dev server
npm run build  # optional production build
npm run preview
```

## Usage

1. Visit the dev server URL from the console (typically http://localhost:5173).
2. Click **Upload PDF** and pick `Maersk Q2 2025 Interim Report.pdf`.
3. After the pages finish rendering, press **[3] Highlight PDF Line**. Every instance of “Gain on sale of non-current assets, etc” is wrapped in a yellow annotation overlay.

The right-hand panel contains the required analysis/finding text verbatim, so the page mirrors the handoff specification exactly. Feel free to replace the PDF with another report—the highlighting logic will still work for the configured phrase.
