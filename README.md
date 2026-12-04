# GAMEHUB – TEAM T113 (2D Game Collection)

A complete, modular 2D web gaming hub featuring **seven independent HTML5 Canvas games** built with pure HTML5, CSS3, and Vanilla JavaScript — with zero external framework dependencies.

---

## Technologies Used

- **HTML5 & HTML5 Canvas** — 60 FPS 2D game rendering, custom geometry, particle effects, and animations.
- **CSS3** — Responsive dark gaming UI, glassmorphic HUD panels, CSS animations, and per-game visual themes.
- **Vanilla JavaScript (ES6+)** — Modular game loops (`requestAnimationFrame`), physics, AI patrols, raycast line-of-sight, and collision detection.
- **Web Audio API** — Procedural sound effects synthesizer (`shared/common.js`) with mute toggle.
- **localStorage** — Persistent high scores, sound settings, and educational stage progress.

---

## Project Folder Structure

```text
2D GAMES/
├── index.html                      # Main GAMEHUB Dashboard
├── README.md                       # Project documentation
├── .gitignore                      # Git ignore rules
├── assets/
│   ├── icons/gamehub.svg           # Custom SVG icon
│   ├── images/
│   └── sounds/
├── shared/
│   ├── common.css                  # Shared dark gaming UI & HUD styles
│   ├── common.js                   # GameStorage, GameAudio, and utility helpers
│   ├── hub.css                     # Dashboard layout & card styles
│   └── hub.js                      # Dashboard card rendering & constellation canvas
├── G1460_Isotope_Bimetallic/       # Game 1: Simulation
├── G1380_Orrery_Gyroscope/         # Game 2: Strategy
├── G0002_Color_Vault/              # Game 3: Puzzle
├── G0719_Cryo_Manometer/           # Game 4: Sports
├── G0538_Harpoon_Chronograph/      # Game 5: Platformer
├── G0397_Language_Bridge/          # Game 6: Educational
└── G0347_Patrol_Puzzle/            # Game 7: Stealth
```

---

## The Seven Games

| # | Game ID | Title | Genre | Difficulty |
|---|---------|-------|-------|------------|
| 01 | `G1460` | **Isotope Bimetallic** | Simulation | Easy |
| 02 | `G1380` | **Orrery Gyroscope** | Strategy | Medium |
| 03 | `G0002` | **Color Vault** | Puzzle | Medium |
| 04 | `G0719` | **Cryo Manometer** | Sports | Medium |
| 05 | `G0538` | **Harpoon Chronograph** | Platformer | Hard |
| 06 | `G0397` | **Language Bridge** | Educational | Easy |
| 07 | `G0347` | **Patrol Puzzle** | Stealth | Medium |

### Game Descriptions & Controls

1. **G1460 – Isotope Bimetallic (Simulation)**  
   Operate a thermal rig inside cyclotron containment rings, absorb heat/cryo energy, bend bimetallic strips to trip circuit latches at exact temperature ranges, and manage a dual-battery dash system while avoiding decaying particle trails.  
   *Controls:* `WASD / Arrow Keys` Move • `Space` High-Speed Dash • `E` Interact / Bend Strip • `R` Restart

2. **G1380 – Orrery Gyroscope (Strategy)**  
   Stabilize interconnected brass celestial platforms against cosmic jolts while timing adjustments around retrograde planetary arms so you don't wake sound-sensitive sentries patrolling the central walkway.  
   *Controls:* `Mouse Click` or `E` Select Gyroscope • `Left / Right Arrows` Adjust Arm • `Space` Stabilize

3. **G0002 – Color Vault (Puzzle)**  
   Unlock 10 neon security vaults by matching target color sequences using static and periodically shifting color keys before the countdown timer expires.  
   *Controls:* `Mouse Click` Select Keys • `Enter` Confirm Sequence • `Backspace` Undo Last Selection

4. **G0719 – Cryo Manometer (Sports)**  
   Equalize U-tube manometer columns in a frozen industrial facility, balance throughput across two competing output chutes, and clear brittle frost fractures before pressure blowouts occur.  
   *Controls:* `Mouse Click` Operate Valves / Clear Frost Cracks • `Arrow Keys` Adjust Pressure • `Space` Emergency Equalize

5. **G0538 – Harpoon Chronograph (Platformer)**  
   Traverse floating sky-whale cloud docks using winch-tether grappling (with cable tension limits), synchronize staggered relays to a master beat, and outrun a 3-second delayed trailing shadow hazard.  
   *Controls:* `A / D` Move • `Space` Jump • `E` Attach / Detach Winch • `Mouse Click` Sync Relay • `R` Restart

6. **G0397 – Language Bridge (Educational)**  
   Build floating island bridges across shimmering rivers by solving 10 stages of English-to-Tamil and Tamil-to-English vocabulary challenges.  
   *Controls:* `Mouse Click` Select Option • `Enter` Submit • `Space` Continue

7. **G0347 – Patrol Puzzle (Stealth)**  
   Infiltrate a guarded facility by pushing crates to block vision cones and alter patrol routes, flipping switches to open security doors, and triggering decoys to distract guards.  
   *Controls:* `WASD / Arrow Keys` Move • `E` Interact • `Mouse Click` Select Crate / Trigger Decoy • `R` Restart

---

## How to Run Locally

Because all games use standard HTML5, CSS3, and Vanilla JavaScript:

1. **Using Python (Recommended):**
   ```bash
   python -m http.server 5500
   ```
   Then open `http://localhost:5500/` in your browser.

2. **Using VS Code Live Server:**  
   Right-click `index.html` and select **Open with Live Server** (`http://localhost:5500/`).

2. **Using Node.js:**
   ```bash
   npx serve .
   ```

3. **Direct Open:**  
   Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox).

---

## Dashboard & Platform Features

- **Search & Multi-Filter Portal**: Search games by title, ID, genre, or description, and filter by **Genre** or **Difficulty** (`Easy`, `Medium`, `Hard`).
- **Custom SVG Game Thumbnails**: Each game card displays a bespoke vector preview of its core mechanics.
- **Progress & Recently Played**: Automatic `localStorage` tracking for high scores, stage progress bars, and a **Recently Played** quick-resume strip.
- **Unified Game Shell**: Every title includes a Main Menu, Instructions, Pause/Resume, Restart, Victory/Game-Over screens, and procedural Web Audio sound toggle.

---

## Testing & Verification

- **JavaScript Syntax Verification**: All 9 `.js` files validated with `node --check` (0 errors).
- **HTTP & Asset Integrity**: All 8 HTML pages and 20 linked CSS/JS/SVG assets verified with `200 OK` over a local Python HTTP server.
- **Automated Gameplay & DOM Simulation**: All 7 games executed in a Node.js DOM/Canvas harness testing Start, Keyboard/Mouse inputs, Animation frames, Pause/Resume, Restart, Instructions, and Sound toggle.

---

## GitHub Repository & Live Deployment

- **Project Name:** GAMEHUB – TEAM T113
- **GitHub Repository:** `https://github.com/ajayzion2007-crypto/2d-games`
- **Live Website:** `https://ajayzion2007-crypto.github.io/2d-games/`
- **Deployment Branch:** `gh-pages`
- **Deployment Method:** GitHub Pages – Deploy from a branch (`gh-pages` → `/(root)`)
- **Team:** TEAM T113

### Updating & Redeploying (`main` → `gh-pages`)

1. Make and test your changes on the `main` branch:
   ```bash
   git switch main
   git add .
   git commit -m "Describe your update"
   git push origin main
   ```
2. Sync the static deployment branch `gh-pages` from `main` and push:
   ```bash
   git switch gh-pages
   git merge main
   git push origin gh-pages
   git switch main
   ```
3. Access the published site at `https://ajayzion2007-crypto.github.io/2d-games/`.
