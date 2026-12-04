# TEAM T113 – Independent 2D Web Games

Seven independent, playable HTML5 Canvas 2D web games built with pure HTML5, CSS3, and Vanilla JavaScript. Each game is deployed as its own standalone website with a dedicated welcome page, instructions, and gameplay environment.

---

## Live Individual Game URLs (GitHub Pages)

| # | Game ID | Game Name | Genre | Difficulty | Live Deployment URL |
|---|---------|-----------|-------|------------|---------------------|
| 01 | `G1460` | **Isotope Bimetallic** | Simulation | Easy | [Play Isotope Bimetallic](https://ajayzion2007-crypto.github.io/2d-games/G1460_Isotope_Bimetallic/) |
| 02 | `G1380` | **Orrery Gyroscope** | Strategy | Medium | [Play Orrery Gyroscope](https://ajayzion2007-crypto.github.io/2d-games/G1380_Orrery_Gyroscope/) |
| 03 | `G0002` | **Color Vault** | Puzzle | Medium | [Play Color Vault](https://ajayzion2007-crypto.github.io/2d-games/G0002_Color_Vault/) |
| 04 | `G0719` | **Cryo Manometer** | Sports | Medium | [Play Cryo Manometer](https://ajayzion2007-crypto.github.io/2d-games/G0719_Cryo_Manometer/) |
| 05 | `G0538` | **Harpoon Chronograph** | Platformer | Hard | [Play Harpoon Chronograph](https://ajayzion2007-crypto.github.io/2d-games/G0538_Harpoon_Chronograph/) |
| 06 | `G0397` | **Language Bridge** | Educational | Easy | [Play Language Bridge](https://ajayzion2007-crypto.github.io/2d-games/G0397_Language_Bridge/) |
| 07 | `G0347` | **Patrol Puzzle** | Stealth | Medium | [Play Patrol Puzzle](https://ajayzion2007-crypto.github.io/2d-games/G0347_Patrol_Puzzle/) |

---

## Technology Stack

- **HTML5 & HTML5 Canvas** — 60 FPS 2D rendering, custom vector artwork, particle effects, and animations.
- **CSS3** — Seven distinct per-game visual themes, responsive layouts, and glassmorphic HUDs.
- **Vanilla JavaScript (ES6+)** — `requestAnimationFrame` game loops, physics, raycasting, and collision detection.
- **Web Audio API** — Procedural sound effects synthesizer (`shared/common.js`).
- **localStorage** — Persistent high scores, sound settings, and educational stage progress.

---

## Game Descriptions & Controls

1. **G1460 – Isotope Bimetallic** — *Simulation (Easy)*  
   Operate a thermal rig inside cyclotron containment rings, bend bimetallic strips to trip circuit latches at exact temperature ranges, and manage a dual-battery dash system while avoiding decaying particle trails.  
   *Controls:* `WASD / Arrows` Move • `Space` Dash • `E` Bend Strip • `R` Restart

2. **G1380 – Orrery Gyroscope** — *Strategy (Medium)*  
   Stabilize rotating brass celestial platforms against cosmic jolts while timing adjustments around retrograde planetary arms and sound-sensitive sentries.  
   *Controls:* `Mouse Click / E / 1-4` Select Gyroscope • `Left / Right Arrows` Adjust Arm • `Space` Stabilize

3. **G0002 – Color Vault** — *Puzzle (Medium)*  
   Crack 10 neon security vaults by matching target color sequences using static and periodically shifting color keys before time expires.  
   *Controls:* `Mouse Click / 1-8` Select Key • `Enter` Confirm • `Backspace` Undo

4. **G0719 – Cryo Manometer** — *Sports (Medium)*  
   Equalize U-tube manometer columns in a frozen facility, balance competing output chutes, and clear brittle frost fractures before blowouts occur.  
   *Controls:* `Mouse Click` Operate Valves / Repair Ice Cracks • `Arrow Keys` Adjust Pressure • `Space` Emergency Equalize

5. **G0538 – Harpoon Chronograph** — *Platformer (Hard)*  
   Traverse sky-whale cloud docks using winch-tether grappling, synchronize relays to a master beat, and outrun a 3-second delayed trailing shadow hazard.  
   *Controls:* `A / D` Move • `Space` Jump / Winch Boost • `E` Winch • `Click / F` Sync Relay • `R` Restart

6. **G0397 – Language Bridge** — *Educational (Easy)*  
   Build floating island bridges across shimmering rivers by solving 10 stages of English-to-Tamil and Tamil-to-English vocabulary challenges.  
   *Controls:* `Mouse Click / 1-4` Select Option • `Enter` Submit • `Space` Continue

7. **G0347 – Patrol Puzzle** — *Stealth (Medium)*  
   Infiltrate a guarded facility by pushing crates to block raycasted vision cones and alter patrol routes, flipping switches to open doors, and triggering decoys.  
   *Controls:* `WASD / Arrows` Move • `E` Interact • `Mouse Click` Select Crate / Trigger Decoy • `R` Restart

---

## Local Execution

```bash
python -m http.server 5500
```

Then open any individual game URL directly, for example:
- `http://localhost:5500/G1460_Isotope_Bimetallic/`
- `http://localhost:5500/G0397_Language_Bridge/`

---

## GitHub Repository & Deployment

- **Repository:** `https://github.com/ajayzion2007-crypto/2d-games`
- **Development Branch:** `main`
- **Deployment Branch:** `gh-pages` (`Deploy from a branch → gh-pages → /(root)`)
