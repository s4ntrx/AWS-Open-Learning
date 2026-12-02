# AWS Open Learning Academy
Free AWS education. No account, login, payment or certificates. Static site for GitHub Pages.

## Run locally
    npm install
    npm run dev

## Deploy
1. Push to a GitHub repo's `main` branch.
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes `dist`.
Uses HashRouter and `base: './'`, so refreshes and subpaths work without server config.

## Add a lesson
Add an object to `src/data/lessons.ts`; it appears in the sidebar, home page and navigation automatically.
Progress is stored in browser localStorage (device-specific) with JSON export/import.

## GitHub Pages only
No server, database or other hosting is needed. `npm run build` outputs static files to `dist`, and the included workflow publishes them to GitHub Pages. Diagrams (React Flow), search, quizzes and progress all run in the browser.

## Deploy on Vercel
1. Push the project to GitHub.
2. In Vercel choose Add New > Project, import the repository and keep the detected Vite settings (`vercel.json` sets them).
3. Click Deploy. Every push to `main` redeploys. No environment variables are needed.
The app uses HashRouter and relative asset paths, so it works on Vercel, GitHub Pages or any static host.

## Branding files
Copy the original icons from the Cybersecurity app into `public/` with these exact names: `favicon.ico`, `icon.svg`, `apple-icon.png`. The header and `index.html` already reference them.
