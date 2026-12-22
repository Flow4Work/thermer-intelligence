# Thermer Intelligence

A data-backed growth workspace built for the **Thermer - Product Growth Lead (Mobile App | User Research | AARRR | Experimentation)** role.

- Live demo: https://thermer-intelligence.vercel.app
- Job posting: https://thermerapp.zohorecruit.in/jobs/careers/189941000001080001

> Unofficial portfolio by Leo Park. Not affiliated with Mate Technologies or Thermer. Built from public data only; all figures are public estimates and observations collected on 2026-12-21.

## What's inside

| Section | Contents |
| --- | --- |
| Overview | Google Play and App Store ratings and installs, star distribution, 54 collected public reviews and their low-rating themes, growth opportunities |
| Creator Scout | 158 YouTube creators scored for outreach fit, based on 1,798 sampled uploads |
| Growth Research | 5 research tabs: 137 keywords, 31 community mentions, 11 partner and channel profiles, 255 sourced research rows |
| Plan | 90-day roadmap for the role in 20 tasks: user personas and research, AARRR experiments on activation, retention and revenue, experiment documentation |

Thermer is a mobile app for designing and printing receipts, labels and OCR documents on thermal printers. The competitor benchmark covers 63 app listings on Google Play and the App Store, including NokoPrint, PrinterShare, NIIMBOT, Brother iPrint&Label and Jadens Printer.

The live demo is read-only: every visitor gets a viewer session, with no sign-in and no access code. English is the default language; Korean is a toggle.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · SQLite (node:sqlite)

## Run locally

```bash
npm install
npm run dev     # http://127.0.0.1:6115
```
The database snapshot used by the demo lives in `seed/workspace.sqlite`.

## Notes on data and credentials

- No API keys or credentials live in this repository. Deployment-only settings are documented in `.env.example` and are set through the deployment platform's environment variables.
- Personal contact fields are stripped from viewer responses and from the published seed; the public demo shows aggregate and company data and public channel statistics only.
- Every metric is a public estimate (store listings, public review platforms, YouTube public stats, traffic estimates) and is labelled as such in the UI.
- AI-assisted features (Leo chat, the daily summary, review judgement) are closed to visitors on the public demo and run only where a model key is configured server side.

Rules for AI agents working in this repository: see `AGENTS.md`.
