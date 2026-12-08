# Jeevithkumar Sundarraj — Developer & Mechatronics Portfolio

Personal portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Local Development (localhost)

> **Note:** Do not double-click `index.html` directly from inside a ZIP file (`file://`). Browsers require a local Vite server to compile React and TypeScript modules.

1. Extract the project ZIP folder completely to your computer (requires [Node.js](https://nodejs.org/) 18+).
2. Open a terminal inside the extracted project folder and run:

```bash
npm install
npm run dev
```

3. Open **http://localhost:3000** in your browser.

For a production preview build:

```bash
npm run build
npm run preview
```

## Publishing (Netlify / Vercel / Static Hosts)

- **Netlify & Vercel:** Connect the repository directly—`netlify.toml` and `vercel.json` are already configured to run `npm run build` and publish `dist/`.
- **Manual / Drag-and-Drop Upload:** Run `npm install && npm run build`, then upload the generated `dist/` folder (which contains `index.html`, `assets/`, and `portfolio-data.json`). Keep `index.html` in the project root with its exact filename so Vite and hosting providers detect it automatically.

## Dynamic Data Sources

Experience and Certifications load dynamically via `src/hooks/usePortfolioData.ts` in the following order:

1. **Google Sheets CSV (Optional):** Update `EXPERIENCE_SHEET_CSV_URL` and `CERTIFICATIONS_SHEET_CSV_URL` in `src/hooks/usePortfolioData.ts` with published Google Sheet CSV links.
2. **Automated JSON (`portfolio-data.json`):** Updated automatically when LinkedIn export CSVs (`Positions.csv`, `Certifications.csv`) are pushed to `linkedin-export/` via `.github/workflows/sync-portfolio.yml` and `sync_linkedin.py`.
3. **Local Fallback:** Embedded verified data renders immediately if remote endpoints are unconfigured or unreachable.
