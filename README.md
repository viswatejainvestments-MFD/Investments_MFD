# Yours Wealth website

React + Vite + Tailwind + Framer Motion + Lucide. Mutual Fund Distributor (MFD) site with an interactive horizon selector, basket explorer, process flow, retirement section, FAQ, enquiry form and compliance disclosures.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # test the build
```

## Structure
- `src/data.js`: all baskets, copy, FAQs and legal text (edit content here)
- `src/components/`: Explorer (horizon selector), Sections, Enquiry, Footer (legal modals)
- `src/lib/submitLead.js`: the single place to connect a CRM, database, WhatsApp Business or email service
- `public/assets/`: logos (replace `logo-full.jpeg` / `logo-mark.jpeg` with your files, ideally transparent PNG/SVG, and update the filenames in `App.jsx`, `Footer.jsx`, `index.html`)
- `tailwind.config.js`: brand colours sampled from your logo

## Connect enquiries
Copy `.env.example` to `.env`, set `VITE_LEAD_ENDPOINT` to your backend or serverless URL. Never put API keys in frontend code; keep secrets on that server. Until set, the form logs to the console and shows the confirmation.

## Before going live (compliance)
Replace every `[PLACEHOLDER]` (ARN, EUIN, entity name, address, grievance officer, contact details, commission disclosure) in `src/data.js` and `Footer.jsx`. Have all legal text reviewed by a compliance professional. Do not add return figures, past-performance claims or testimonials without checking SEBI/AMFI advertisement code rules.

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Yours Wealth website"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Deploy to GitHub Pages
```bash
npm run deploy     # builds and publishes dist/ to the gh-pages branch
```
Then in the repo: Settings → Pages → Source: "Deploy from a branch" → `gh-pages` / root. The site appears at `https://<your-username>.github.io/<repo-name>/`. For a custom domain, add it in the same settings page. Netlify or Vercel also work: build command `npm run build`, output `dist`.
