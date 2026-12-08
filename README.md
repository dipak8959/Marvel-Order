# Marvel Order Atlas

An interactive, beginner-friendly visual guide to the **Marvel Cinematic Universe (MCU)** movie watch order (Phases 1–6, 40 films), complete with an interactive SVG story-connection timeline map, spoiler-free explanations, local watch-progress tracking, and direct **Disney+ app** links.

## Features

- **3 Smart Watch Orders**:
  - **Starter Order (Release Order)** — Recommended for first-time viewers so twists, cameos, and post-credit scenes unfold without spoilers.
  - **Story Timeline (Chronological Order)** — Official in-universe historical sequence from World War II (*Captain America: The First Avenger*) through *The Fantastic Four: First Steps* and *Avengers: Doomsday*.
  - **Fast-Track Essentials (26 Films)** — Curated core story path to understand *Avengers: Endgame* and get ready for *Avengers: Doomsday*.
- **Interactive Vertical Scroll-Focus Timeline (Default View)**:
  - Scroll down the glowing vertical spine (or use `↑` / `↓` keys) to bring **one movie at a time into focus** while a sticky Cinema Spotlight Stage updates live with full spoiler-free details, story connections, and direct Disney+ app links.
  - **Famous YouTube Clips Theater**: Watch curated iconic scenes and official trailers for each focused movie right inline, with direct YouTube links.
- **Alternative Views**: Switch anytime between **Vertical Focus**, **All Cards** (chaptered grid), and **Story Map** (interactive horizontal SVG constellation graph).
- **Direct Disney+ App Deep Links**:
  - Every movie links directly to its official `disneyplus.com/browse/entity-...` universal link, which launches straight into the Disney+ app on iOS and Android or DisneyPlus.com on desktop.
- **Spoiler-Free Beginner Dossier & Progress Tracker**:
  - Click any film for its plot hook, why it matters, post-credit scene alert, featured heroes, and story connections.
  - Watch progress persists automatically in `localStorage` and updates your dynamic **Up Next** spotlight.

## Running Locally

No build step or dependencies required — serve the static folder with any HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser, or enable **GitHub Pages** on the `main` branch (`/` root) to host it live.