# InteractUp Website Redesign

> **India's 100% free global public speaking, leadership, and live-project ecosystem — 6,000+ members across 45+ campuses.**

A dark-mode editorial redesign of **InteractUp** created by team **SuperPlugs** for the **InteractUp Nexus National Hackathon (Website Reimagination Challenge)**.

[**Live Website**](https://interactup-website.vercel.app) · [**GitHub Repository**](https://github.com/Eswar-1606/Interactup-website)

---

## ✨ Overview & Design Direction

This project reimagines the InteractUp web experience with a high-contrast dark-mode aesthetic built to serve four distinct audiences: **Students & Young Professionals**, **Colleges**, **Companies & Brands**, and **Startups & Builders**.

- **Visual System:** Pitch-black canvas (`#000000`) with dark surface layering (`#0B0B0E`), high-contrast white typography, **Electric Purple (`#8B5CF6`)** selection/interactive accents, and **Warm Solar Orange (`#F59E0B`)** primary CTAs.
- **Navigation:** Grouped top navigation paired with a dedicated **Explore / Ecosystem Drawer** for quick access to all 11 sections without cluttering the header.
- **Responsive Design:** Built mobile-first with Tailwind CSS so every gallery, card, modal, and interactive tool adapts smoothly from mobile (`~390px`) to desktop viewports.

---

## 🚀 Key Sections & Interactive Features

- **Home Lounge:** Editorial hero (*"Start to be great."*), Programs in Motion, interactive `AccordionGallery` pathway selector, Vision banner, Community Feed, and Closing Fanned Card Arc.
- **Speak Booth:** Interactive public speaking prompt generator with a built-in practice timer.
- **Streak Arena:** Challenge tracker allowing members to toggle and track completed speaking and leadership streaks.
- **Circle Matches:** Interactive matcher designed to connect peers across campuses and interests.
- **Active Chapters:** Campus chapter showcase with interactive detail modals.
- **Startup Launch:** Multi-step (3-step) pitch and startup submission workflow.
- **Immersion & Event Gallery:** Showcase sections featuring an interactive gallery lightbox.
- **Announcements, Core Committee & Mind Nutrients:** Community updates, leadership directory, and curated resources with bookmarking.
- **Impact & Brand Kit:** Platform highlights and interactive brand color swatches with one-click hex copying.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend** | React (`^19.0.1`), React DOM (`^19.0.1`), TypeScript (`^7.0.2`) |
| **Build Tool** | Vite (`^8.3.0`), `@vitejs/plugin-react` (`^6.1.1`) |
| **Styling & Icons** | Tailwind CSS (`^4.3.3`, `@tailwindcss/vite`), `lucide-react` (`^0.546.0`) |
| **Tooling & Hosting** | `esbuild` (`^0.28.2`), Git / GitHub, Vercel (CI/CD + SPA rewrites) |

*(Template dependencies such as `@google/genai`, `express`, `dotenv`, and `tsx` are present in the project scaffold; the production site deploys as a static SPA on Vercel.)*

---

## 💻 Local Development

To run this project locally:

```bash
# 1. Clone the repository
git clone https://github.com/Eswar-1606/Interactup-website.git

# 2. Navigate into the project directory
cd Interactup-website

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

### Available Scripts

- `npm run dev` — Starts the Vite development server (`--port=3000 --host=0.0.0.0`).
- `npm run build` — Builds the production bundle to `dist/`.
- `npm run preview` — Previews the production build locally.
- `npm run lint` — Runs TypeScript type-checking (`tsc --noEmit`).

---

## ☁️ Deployment Notes (Vercel)

This repository is connected to Vercel (`main` branch) for automatic deployments at [**interactup-website.vercel.app**](https://interactup-website.vercel.app):

- **SPA Routing:** A `vercel.json` file in the repository root rewrites all routes (`/(.*)`) to `/index.html` so direct refreshes on sub-routes (e.g., `/speak-booth`, `/startup-launch`) work cleanly without returning a `404`.
- **Dependency Compatibility:** `esbuild` is aligned to `^0.28.2` in `package.json` to satisfy peer dependency resolution with Vite 8 and `tsx` during `npm install`.

---

## 👥 Team

- **Team Name:** SuperPlugs
- **Repository:** [Eswar-1606/Interactup-website](https://github.com/Eswar-1606/Interactup-website)
- **Event:** InteractUp Nexus National Hackathon — Round 1 (December 2026)

*Note: Any proposed concept logo mark or illustrative placeholder visuals used during the hackathon redesign are documented in the Round 1 submission package.*
