# Accessible Web Learning Platform

A multilingual quiz app for students learning web development in Tunisia and beyond. It offers HTML, CSS, JavaScript, and Laravel quizzes in English, French, and Arabic, with right-to-left layout for Arabic.

## Features

- Account registration and sign-in; progress syncs through MySQL-backed accounts.
- Multiple-choice and fill-in-the-blank questions with instant feedback and explanations.
- Beginner, intermediate, and advanced question levels.
- Learning dashboard with attempts, average score, recent activity, and reviews due.
- Spaced repetition: missed questions return for review; correct answers are scheduled at longer intervals.
- Admin dashboard with learner and topic-usage statistics, learner feedback, and tools for creating language quizzes and managing topics and questions.
- Keyboard-friendly controls, visible focus, screen-reader announcements, skip link, adjustable text size, dark theme, and reduced-motion support.
- Feedback form with a privacy notice.
- MySQL-backed sessions, parameterized database queries, password hashing, CSRF protection, security headers, and request rate limits.

## Requirements

- Node.js 20 or later
- MySQL 8.0.16 or later
- A modern browser

## Setup on Windows

### 1. Create the database

Start MySQL and open MySQL Workbench. Connect as a MySQL administrator and run [`database/schema.sql`](./database/schema.sql). This creates the `accessible_quiz` database and its tables.

In MySQL Workbench, open [`database/permissions.sql`](./database/permissions.sql), replace `REPLACE_WITH_A_UNIQUE_STRONG_PASSWORD` with a unique database password, and run it. This creates a separate app account with access only to the quiz database. The default account host is `127.0.0.1`; adjust the SQL and `DB_HOST` together if your MySQL installation uses a different host.

### 2. Configure the app

In PowerShell, from the project folder:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and set `DB_PASSWORD` to the password from the permissions script. Generate a long random session secret:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Copy the output into `SESSION_SECRET` in `.env`. Keep `.env` private; it is excluded from Git.

### 3. Install packages and load sample quizzes

```powershell
npm install
npm run seed
```

The sample data provides five questions each for HTML, CSS, JavaScript,  Laravel... with English, French, and Arabic content across the three difficulty levels. Re-running the seed command updates the built-in questions while leaving custom admin-created questions in place.

### 4. Create an administrator

Use a unique email and a unique password of at least 12 characters. In PowerShell:

```powershell
$env:ADMIN_EMAIL = Read-Host "Administrator email"
$env:ADMIN_USERNAME = "quizadmin"
$env:ADMIN_PASSWORD = Read-Host "Unique administrator password"
npm run create-admin
Remove-Item Env:ADMIN_EMAIL, Env:ADMIN_USERNAME, Env:ADMIN_PASSWORD
```

Run `npm run create-admin` again to reset that administrator password. Do not use a sample or shared password.

### 5. Start the app

```powershell
npm start
```

Open [http://localhost:3000](http://localhost:3000). Sign in with the administrator account to open the Admin area. Students can create their own accounts from the sign-in page.

## Development and tests

```powershell
npm run dev
npm test
npm audit
```

The tests cover question validation, translated seed data, answer normalization, security headers, route exposure, and CSRF enforcement. The test suite does not require a live MySQL server; the app itself does. For a full local integration check, configure MySQL, run the schema and seed steps, then test registration, quiz attempts, review scheduling, feedback, and admin editing in the browser.

## Accessibility and quality checks

The interface includes semantic headings and forms, explicit labels, keyboard-operable native controls, visible focus indicators, focus movement between quiz states, live result announcements, a skip link, increased-text controls, a dark theme, responsive layout, and reduced-motion styling.

These are implementation features, not a claim of WCAG conformance. Run Lighthouse and axe against the configured app and record the actual results before publishing a portfolio score. Manually test with keyboard-only navigation and a screen reader as well; contrast can vary with display settings and browser rendering.

## Privacy and feedback

Account data, quiz attempts, review schedules, and feedback are stored in the MySQL database. Feedback may be associated with the signed-in account; the form asks users not to submit sensitive information. Restrict database access, use HTTPS in production, and define a retention/deletion policy before inviting real users. The app does not currently provide account deletion, email verification, or password-reset flows.

Feedback collection is implemented, but no real-user study has been conducted by this project. Ask participants for consent, collect only what is needed, and summarize findings without exposing personal information.

## Deployment notes

- Set `NODE_ENV=production` and a unique `SESSION_SECRET` of at least 32 characters.
- Terminate HTTPS at the hosting platform or reverse proxy. Secure session cookies are enabled in production. If a trusted reverse proxy terminates TLS, set `TRUST_PROXY_HOPS` to the exact number of trusted proxy hops; leave it at `0` for direct local access.
- Keep MySQL and `.env` private; never connect the browser directly to MySQL.
- Configure the production database account for the narrowest permissions your deployment supports and back up the database.
- This repository does not yet include a hosted demo or screenshots. Add them after deploying and testing the production build.

## Project files

- `index.html` — accessible multilingual application screens
- `style.css` — responsive layout, themes, focus states, and motion preferences
- `script.js` — UI, localization, API calls, quiz flow, and admin tools
- `server.js` — Express API, authentication, authorization, quiz grading, feedback, and spaced repetition
- `server/` — database pool, MySQL session store, and request security helpers
- `database/schema.sql` — MySQL schema
- `database/permissions.sql` — separate local application database account
- `data/seed-data.js` and `scripts/seed.js` — translated sample topics and questions
- `scripts/create-admin.js` — secure administrator setup
- `tests/` — automated tests


