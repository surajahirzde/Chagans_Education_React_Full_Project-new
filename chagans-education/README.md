# Chagan's Education — full-stack education discovery platform

An original, responsive React website with a separate Node.js backend, persistent local data, student dashboard and admin management. It implements the public route families found in the reference education directory, using **original UI and fictional catalogue data**, not copied proprietary code or assets.

## Start in VS Code — easiest way

1. Extract the complete ZIP. Open the **chagans-education** folder in VS Code (the folder containing this README and package.json).
2. Install Node.js 20 or newer (Node 22 LTS recommended; Windows/macOS/Linux).
3. In VS Code open Terminal > New Terminal. Type the following command:
   
   ```sh
   npm install
   ```

4. Once installation finishes, start the website:

   ```sh
   npm start
   ```
5. Open **http://localhost:3000**. Leave the terminal running. Stop it with Ctrl+C.

Windows alternative: double-click **start.bat** from the extracted project folder. It checks Node.js, installs dependencies if needed and starts the website.

## Development with live React updates

After installing dependencies, run:

```sh
npm run dev
```

Open http://localhost:5173 — the React development server proxies backend APIs to http://localhost:3000. Restart development after changing server code or catalogue data. Only run one startup mode at a time.

## Project folders

```
chagans-education/
├── client/                  React frontend
│   ├── src/
│   │   ├── pages/           Page groups, separate React components
│   │   │   ├── Home.jsx
│   │   │   ├── Discovery.jsx   colleges, cities, courses, exams, profiles
│   │   │   ├── Admissions.jsx  advisor, applications, auth, tracking
│   │   │   ├── Support.jsx     blogs, videos, learning, scholarship, help
│   │   │   └── Portal.jsx      student and admin dashboards
│   │   ├── components/      Header, footer, common cards/forms
│   │   ├── utils/           Routes, API calls, shared state
│   │   ├── App.jsx          Page-switching logic
│   │   ├── styles.css       Responsive design; colours defined at top
│   │   ├── entry-client.jsx React browser entry
│   │   └── entry-server.jsx Server-rendered SEO entry
│   ├── public/assets/       Local generated imagery, icons, silent videos
│   ├── dist/                Compiled browser build
│   ├── dist-server/         Compiled server-rendering build
│   ├── index.html
│   └── package.json
├── server/                  Node.js backend
│   ├── index.js             HTTP server, SSR, assets, XML sitemap, brochure
│   ├── routes/api.js        All JSON endpoints, validation and roles
│   ├── lib/store.js         Local storage, password hashing, sessions
│   ├── lib/catalog.js       Catalogue and filtering
│   ├── data/catalog.json    Edit colleges, courses, cities and content here
│   ├── data/store.json      Created automatically on first run (not bundled)
│   ├── tests/project.test.js
│   └── package.json
├── docs/                    Route inventory, testing and integration notes
├── scripts/dev.cjs          Launches client + API together
├── package.json             Workspace startup commands
├── package-lock.json        Locked dependencies
└── start.bat                Windows convenience launcher
```

## Customize without touching the backend

| What to change | Where |
|---|---|
| Logo and navigation | client/src/components/Layout.jsx |
| Homepage | client/src/pages/Home.jsx |
| Design colours, layouts, responsive breakpoints | client/src/styles.css |
| Brand name | client/src/utils/routes.js (brand) plus Layout/Auth and server strings |
| Dummy contact email/phone | client/src/components/Layout.jsx and client/src/pages/Support.jsx |
| Colleges, annual fees, courses, exams, cities, articles | server/data/catalog.json |
| Add a route | client/src/utils/routes.js + client/src/App.jsx |
| Application/business logic | server/routes/api.js |

For catalogue edits, each college has an ID, name, city, state, rating, type, mode, gallery and a list of programme IDs with fees/seats. Keep IDs unique and reference only valid course IDs. JSON does not support comments. Restart server after editing catalogue source. Admin edits persist in store.json and override base records. Back up store.json before changing or resetting it.

## Local demo accounts

Student: create an account from /register using **test-only** details.

Admin (first-run development default):

- URL: http://localhost:3000/login
- Email: admin@chagans-education.example
- Password: ChagansDemo2026!

The roles are enforced in the API, not merely hidden in the interface. Admin can view requests and update their status, create or edit course and college records. Login as admin routes to the admin dashboard. Use environment variables **ADMIN_EMAIL**, **ADMIN_PASSWORD** before the first startup to choose your own credentials. Do not publish the default demo credentials on the internet.

## Check quality

```sh
npm run check
```

This rebuilds the client and server rendering bundle and runs automated API and route tests against an isolated temporary database. Tests do not modify your own local data.

## What is and is not connected

- 63 fictional college records, 63 illustrative degree programmes, 29 Indian cities, 24 course categories; all can be edited.
- Original college profile, multiple page routes, filters, compare, saved colleges, local applications, scholarships, enquiries, account and role-based admin work.
- Server-rendered HTML, route-specific titles/descriptions/canonicals, sitemap.xml, robots.txt and correct 404 responses. Public URLs use readable slugs.
- Local data persistence in JSON (single Node process; not intended for concurrent production servers or PM2 cluster). This is deliberate to keep development simple.
- Direct admission creates only a simulated receipt; no real payment provider is connected.
- No real emails, SMS, OTP, password-reset emails, live chat, third-party AI model, verified college database, real admissions or actual certificates. The advisor is a transparent rule-based matcher.
- No publicly hosted URL is set up. For production set PUBLIC_URL, HOST, PORT, ADMIN_EMAIL, ADMIN_PASSWORD and NODE_ENV appropriately; use HTTPS, a managed database, secure account recovery, moderation, consent/privacy, accessibility audit, automated backup and monitoring. Configure production infrastructure separately. Current HTTP defaults are for local development.
- All contact details and awards/college values are dummy. Do not use real personal information for testing.
- The exact private/reference source code, private routes and full live database were not available. This package provides equivalent public route families with original design/content and implemented demo functionality. See docs/ROUTE-INVENTORY.md.

