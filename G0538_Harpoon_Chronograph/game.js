/* ============================================================
   G0538 - HARPOON CHRONOGRAPH | Winch-Tether Platformer
   ============================================================ */

(function () {
  'use strict';

  const GAME_ID = 'G0538';
  const W = 960;
  const H = 580;

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const audio = new window.GameHub.GameAudio();

  const hudLevel = document.getElementById('hudLevel');
  const hudRelays = document.getElementById('hudRelays');
  const beatCursor = document.getElementById('beatCursor');
  const hudWinch = document.getElementById('hudWinch');
  const hudShadow = document.getElementById('hudShadow');
  const hudTimer = document.getElementById('hudTimer');
  const hudScore = document.getElementById('hudScore');

  const menuOverlay = document.getElementById('menuOverlay');
  const instrOverlay = document.getElementById('instrOverlay');
  const pauseOverlay = document.getElementById('pauseOverlay');
  const endOverlay = document.getElementById('endOverlay');
  const endTitle = document.getElementById('endTitle');
  const endMessage = document.getElementById('endMessage');
  const endScore = document.getElementById('endScore');
  const endBest = document.getElementById('endBest');
  const nextLevelBtn = document.getElementById('nextLevelBtn');

  window.GameHub.bindSoundButton(document.getElementById('soundBtn'), audio);

  const LEVELS = [
    {
      time: 90,
      beatFreq: 0.75,
      spawn: { x: 80, y: 420 },
      exit: { x: 870, y: 170 },
      platforms: [
        { x: 30, y: 460, w: 190, h: 22 },
        { x: 290, y: 410, w: 170, h: 22 },
        { x: 540, y: 340, w: 170, h: 22 },
        { x: 750, y: 220, w: 180, h: 22 }
      ],
      winches: [
        { x: 255, y: 240, range: 180 },
        { x: 500, y: 180, range: 180 }
      ],
      relays: [
        { x: 375, y: 380 },
        { x: 625, y: 310 }
      ]
    },
    {
      time: 100,
      beatFreq: 0.95,
      spawn: { x: 70, y: 440 },
      exit: { x: 870, y: 130 },
      platforms: [
        { x: 20, y: 480, w: 160, h: 22 },
        { x: 250, y: 440, w: 130, h: 22 },
        { x: 470, y: 360, w: 140, h: 22 },
        { x: 280, y: 240, w: 140, h: 22 },
        { x: 560, y: 200, w: 140, h: 22 },
        { x: 780, y: 180, w: 150, h: 22 }
      ],
      winches: [
        { x: 210, y: 280, range: 175 },
        { x: 430, y: 160, range: 185 },
        { x: 720, y: 95, range: 185 }
      ],
      relays: [
        { x: 540, y: 330 },
        { x: 350, y: 210 },
        { x: 630, y: 170 }
      ]
    },
    {
      time: 115,
      beatFreq: 1.15,
      spawn: { x: 70, y: 180 },
      exit: { x: 880, y: 430 },
      platforms: [
        { x: 20, y: 220, w: 140, h: 22 },
        { x: 240, y: 280, w: 130, h: 22 },
        { x: 450, y: 200, w: 130, h: 22 },
        { x: 660, y: 270, w: 130, h: 22 },
        { x: 460, y: 430, w: 160, h: 22 },
        { x: 770, y: 480, w: 160, h: 22 }
      ],
      winches: [
        { x: 200, y: 110, range: 185 },
        { x: 410, y: 80, range: 185 },
        { x: 620, y: 110, range: 185 },
        { x: 700, y: 310, range: 185 }
      ],
      relays: [
        { x: 305, y: 250 },
        { x: 515, y: 170 },
        { x: 540, y: 400 }
      ]
    }
  ];

  const state = {
    mode: 'menu',
    levelIdx: 0,
    score: 0,
    timeLeft: 90,
    elapsed: 0,
    beatPhase: 0,
    player: {
      x: 80, y: 420,
      vx: 0, vy: 0,
      w: 24, h: 32,
      onGround: false,
      attachedWinch: null,
      ropeLen: 0,
      tension: 0
    },
    winches: [],
    relays: [],
    platforms: [],
    exit: { x: 870, y: 170 },
    history: [], // { t, x, y }
    shadow: { active: false, x: 0, y: 0 },
    clouds: [],
    keys: {}
  };

  for (let i = 0; i < 14; i++) {
    state.clouds.push({
      x: Math.random() * W,
      y: 40 + Math.random() * 480,
      w: 80 + Math.random() * 110,
      spd: 12 + Math.random() * 18
    });
  }

  function loadLevel(idx, keepScore = false) {
    state.levelIdx = idx;
    if (!keepScore) state.score = 0;
    window.GameHub.GameStorage.recordPlayed(GAME_ID);
    window.GameHub.GameStorage.setProgress(GAME_ID, idx + 1, LEVELS.length);
    const cfg = LEVELS[idx];
    state.timeLeft = cfg.time;
    state.elapsed = 0;
    state.beatPhase = 0;
    state.player = {
      x: cfg.spawn.x,
      y: cfg.spawn.y,
      vx: 0,
      vy: 0,
      w: 24,
      h: 32,
      onGround: false,
      attachedWinch: null,
      ropeLen: 0,
      tension: 0
    };
    state.platforms = cfg.platforms.map(p => ({ ...p }));
    state.winches = cfg.winches.map(w => ({ ...w, cooldown: 0 }));
    state.relays = cfg.relays.map((r, i) => ({ ...r, id: i + 1, synced: false }));
    state.exit = { ...cfg.exit };
    state.history = [];
    state.shadow = { active: false, x: cfg.spawn.x, y: cfg.spawn.y };
    updateHUD();
  }

  function isBeatInSyncWindow() {
    const val = (Math.sin(state.beatPhase * Math.PI * 2) + 1) / 2; // 0..1
    return val >= 0.32 && val <= 0.68;
  }

  function toggleWinch() {
    if (state.mode !== 'playing') return;
    const p = state.player;
    if (p.attachedWinch) {
      p.attachedWinch = null;
      p.tension = 0;
      audio.click();
      return;
    }

    const px = p.x + p.w / 2;
    const py = p.y + p.h / 2;
    let best = null;
    let bestDist = Infinity;
    for (const w of state.winches) {
      if (w.cooldown > 0) continue;
      const d = Math.hypot(px - w.x, py - w.y);
      if (d <= w.range && d < bestDist) {
        bestDist = d;
        best = w;
      }
    }

    if (best) {
      p.attachedWinch = best;
      p.ropeLen = Math.max(60, Math.min(best.range, bestDist));
      p.tension = 0;
      p.onGround = false;
      audio.dash();
    }
  }

  function completeLevel() {
    state.score += Math.round(state.timeLeft * 8) + 300;
    window.GameHub.GameStorage.setHighScore(GAME_ID, state.score);
    audio.victory();
    state.mode = 'victory';

    if (state.levelIdx >= LEVELS.length - 1) {
      endTitle.textContent = 'SKY-WHALE CONQUEROR';
      endMessage.textContent = 'All cloud docks traversed and chronographs synchronized!';
      nextLevelBtn.style.display = 'none';
    } else {
      endTitle.textContent = `DOCK ${state.levelIdx + 1} CLEARED`;
      endMessage.textContent = 'Relays synchronized! Ascending to higher cloud docks.';
      nextLevelBtn.style.display = 'inline-flex';
    }
    endScore.textContent = state.score;
    endBest.textContent = window.GameHub.GameStorage.getHighScore(GAME_ID);
    endOverlay.classList.remove('hidden');
  }

  function triggerGameOver(reason) {
    state.mode = 'gameover';
    window.GameHub.GameStorage.setHighScore(GAME_ID, state.score);
    audio.fail();
    endTitle.textContent = 'CHRONOGRAPH FAILED';
    endMessage.textContent = reason;
    nextLevelBtn.style.display = 'none';
    endScore.textContent = state.score;
    endBest.textContent = window.GameHub.GameStorage.getHighScore(GAME_ID);
    endOverlay.classList.remove('hidden');
  }

  function updateHUD() {
    const synced = state.relays.filter(r => r.synced).length;
    hudLevel.textContent = `${state.levelIdx + 1} / ${LEVELS.length}`;
    hudRelays.textContent = `${synced} / ${state.relays.length}`;

    const beatPct = ((Math.sin(state.beatPhase * Math.PI * 2) + 1) / 2) * 100;
    beatCursor.style.left = `${beatPct}%`;

    const p = state.player;
    hudWinch.textContent = p.attachedWinch ? `${Math.round(p.tension)}%` : 'READY';
    hudWinch.style.color = p.tension > 75 ? '#f43f5e' : p.attachedWinch ? '#fbbf24' : '#34d399';

    const remDelay = Math.max(0, 3.0 - state.elapsed);
    hudShadow.textContent = state.shadow.active ? 'CHASING!' : `${remDelay.toFixed(1)}s`;
    hudShadow.style.color = state.shadow.active ? '#f43f5e' : '#94a3b8';

    hudTimer.textContent = window.GameHub.formatTime(state.timeLeft);
    hudScore.textContent = state.score;
  }

  function update(dt) {
    // Drift background clouds
    state.clouds.forEach(c => {
      c.x += c.spd * dt;
      if (c.x > W + 100) c.x = -c.w - 40;
    });

    if (state.mode !== 'playing') return;

    const cfg = LEVELS[state.levelIdx];
    state.timeLeft -= dt;
    state.elapsed += dt;
    state.beatPhase += cfg.beatFreq * dt;

    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      triggerGameOver('Time expired on the cloud docks.');
      return;
    }

    state.winches.forEach(w => {
      if (w.cooldown > 0) w.cooldown = Math.max(0, w.cooldown - dt);
    });

    const p = state.player;
    const moveDir = (state.keys['KeyD'] || state.keys['ArrowRight'] ? 1 : 0) -
                    (state.keys['KeyA'] || state.keys['ArrowLeft'] ? 1 : 0);

    if (p.attachedWinch) {
      // Pendulum / tether physics
      p.vx += moveDir * 420 * dt;
      p.vy += 680 * dt; // gravity
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;
      const dx = cx - p.attachedWinch.x;
      const dy = cy - p.attachedWinch.y;
      const dist = Math.hypot(dx, dy) || 1;

      if (dist > p.ropeLen) {
        const nx = dx / dist;
        const ny = dy / dist;
        p.x = p.attachedWinch.x + nx * p.ropeLen - p.w / 2;
        p.y = p.attachedWinch.y + ny * p.ropeLen - p.h / 2;
        const radialVel = p.vx * nx + p.vy * ny;
        if (radialVel > 0) {
          p.vx -= radialVel * nx;
          p.vy -= radialVel * ny;
        }
      }

      // Build cable tension; snap at 100%
      p.tension += dt * 36;
      if (p.tension >= 100) {
        p.attachedWinch.cooldown = 2.5;
        p.attachedWinch = null;
        p.tension = 0;
        audio.fail();
      }
    } else {
      // Standard platformer physics
      p.vx = moveDir * 245;
      p.vy += 980 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.x = Math.max(0, Math.min(W - p.w, p.x));
    }

    // Platform collisions (AABB)
    p.onGround = false;
    for (const plat of state.platforms) {
      if (
        p.x + p.w > plat.x &&
        p.x < plat.x + plat.w &&
        p.vy >= 0 &&
        p.y + p.h >= plat.y &&
        p.y + p.h <= plat.y + plat.h + 16
      ) {
        p.y = plat.y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    }

    // Fall off cloud docks
    if (p.y > H + 40) {
      triggerGameOver('You fell into the abyss below the sky-whale docks!');
      return;
    }

    // Record player history for 3-second delayed shadow hazard
    state.history.push({ t: state.elapsed, x: p.x, y: p.y });
    if (state.elapsed >= 3.0) {
      const targetT = state.elapsed - 3.0;
      while (state.history.length > 1 && state.history[1].t <= targetT) {
        state.history.shift();
      }
      if (state.history.length > 0) {
        state.shadow.active = true;
        state.shadow.x = state.history[0].x;
        state.shadow.y = state.history[0].y;

        // Check shadow collision
        if (Math.hypot(p.x - state.shadow.x, p.y - state.shadow.y) < 20) {
          triggerGameOver('Caught by your 3-second trailing shadow hazard!');
          return;
        }
      }
    }

    // Check exit gate
    const allSynced = state.relays.every(r => r.synced);
    if (allSynced) {
      const px = p.x + p.w / 2;
      const py = p.y + p.h / 2;
      if (Math.hypot(px - state.exit.x, py - state.exit.y) < 34) {
        completeLevel();
        return;
      }
    }

    updateHUD();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Sky-whale twilight gradient
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#1e1b4b');
    bg.addColorStop(0.55, '#312e81');
    bg.addColorStop(1, '#0f172a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Drifting clouds
    ctx.fillStyle = 'rgba(226, 232, 240, 0.1)';
    state.clouds.forEach(c => {
      ctx.beginPath();
      ctx.roundRect(c.x, c.y, c.w, 24, 12);
      ctx.fill();
    });

    // Platforms (cloud docks)
    state.platforms.forEach(plat => {
      ctx.fillStyle = '#334155';
      ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(plat.x, plat.y, plat.w, 4);
    });

    // Winch anchors
    state.winches.forEach(w => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(w.x, w.y, 12, 0, Math.PI * 2);
      ctx.fillStyle = w.cooldown > 0 ? '#64748b' : '#fbbf24';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(w.x, w.y, w.range, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.12)';
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.restore();
    });

    // Active winch cable
    const p = state.player;
    if (p.attachedWinch) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p.attachedWinch.x, p.attachedWinch.y);
      ctx.lineTo(p.x + p.w / 2, p.y + p.h / 2);
      ctx.strokeStyle = p.tension > 75 ? '#f43f5e' : '#fbbf24';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }

    // Relays
    state.relays.forEach(r => {
      ctx.save();
      if (!r.synced && isBeatInSyncWindow()) {
        ctx.beginPath();
        ctx.arc(r.x, r.y, 26, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.7)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, 18, 0, Math.PI * 2);
      ctx.fillStyle = r.synced ? 'rgba(16, 185, 129, 0.35)' : 'rgba(244, 63, 94, 0.28)';
      ctx.fill();
      ctx.strokeStyle = r.synced ? '#34d399' : isBeatInSyncWindow() ? '#00f0ff' : '#fb7185';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#fff';
      ctx.font = 'bold 10px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(r.synced ? 'SYNCED' : `R${r.id}`, r.x, r.y + 4);
      ctx.restore();
    });

    // Exit Gate
    const allSynced = state.relays.every(r => r.synced);
    ctx.save();
    ctx.beginPath();
    ctx.arc(state.exit.x, state.exit.y, 24, 0, Math.PI * 2);
    ctx.fillStyle = allSynced ? 'rgba(16, 185, 129, 0.35)' : 'rgba(100, 116, 139, 0.25)';
    ctx.fill();
    ctx.strokeStyle = allSynced ? '#34d399' : '#94a3b8';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(allSynced ? 'EXIT' : 'LOCKED', state.exit.x, state.exit.y + 4);
    ctx.restore();

    // Trailing Shadow Hazard
    if (state.shadow.active) {
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.shadowColor = '#f43f5e';
      ctx.shadowBlur = 16;
      ctx.fillRect(state.shadow.x, state.shadow.y, p.w, p.h);
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2;
      ctx.strokeRect(state.shadow.x, state.shadow.y, p.w, p.h);
      ctx.restore();
    }

    // Player
    ctx.save();
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 12;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y, p.w, p.h);
    ctx.restore();
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  canvas.addEventListener('click', e => {
    if (state.mode !== 'playing') return;
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * W;
    const my = ((e.clientY - rect.top) / rect.height) * H;
    const px = state.player.x + state.player.w / 2;
    const py = state.player.y + state.player.h / 2;

    for (const r of state.relays) {
      if (!r.synced && Math.hypot(mx - r.x, my - r.y) <= 32) {
        if (Math.hypot(px - r.x, py - r.y) > 90) {
          audio.alert();
          return;
        }
        if (isBeatInSyncWindow()) {
          r.synced = true;
          state.score += 150;
          audio.success();
        } else {
          audio.fail();
        }
        return;
      }
    }
  });

  window.addEventListener('keydown', e => {
    state.keys[e.code] = true;
    if (e.repeat) return;
    if (e.code === 'Space' && state.mode === 'playing') {
      e.preventDefault();
      if (state.player.attachedWinch) {
        state.player.attachedWinch = null;
        state.player.tension = 0;
        state.player.vy = -340;
        audio.click();
      } else if (state.player.onGround) {
        state.player.vy = -440;
        state.player.onGround = false;
        audio.click();
      }
    } else if (e.code === 'KeyE') {
      toggleWinch();
    } else if (e.code === 'KeyF' && state.mode === 'playing') {
      const px = state.player.x + state.player.w / 2;
      const py = state.player.y + state.player.h / 2;
      const nearby = state.relays.find(r => !r.synced && Math.hypot(px - r.x, py - r.y) <= 90);
      if (nearby) {
        if (isBeatInSyncWindow()) {
          nearby.synced = true;
          state.score += 150;
          audio.success();
        } else {
          audio.fail();
        }
      }
    } else if (e.code === 'KeyR' && (state.mode === 'playing' || state.mode === 'gameover')) {
      loadLevel(state.levelIdx, state.mode === 'playing');
      state.mode = 'playing';
      endOverlay.classList.add('hidden');
      pauseOverlay.classList.add('hidden');
    }
  });

  window.addEventListener('keyup', e => {
    state.keys[e.code] = false;
  });

  document.getElementById('startBtn').addEventListener('click', () => {
    audio.click();
    menuOverlay.classList.add('hidden');
    loadLevel(0, false);
    state.mode = 'playing';
  });

  document.getElementById('menuInstrBtn').addEventListener('click', () => {
    audio.click();
    instrOverlay.classList.remove('hidden');
  });

  document.getElementById('instructionsBtn').addEventListener('click', () => {
    audio.click();
    if (state.mode === 'playing') state.mode = 'paused';
    instrOverlay.classList.remove('hidden');
  });

  document.getElementById('closeInstrBtn').addEventListener('click', () => {
    audio.click();
    instrOverlay.classList.add('hidden');
    if (menuOverlay.classList.contains('hidden') && pauseOverlay.classList.contains('hidden') && endOverlay.classList.contains('hidden')) {
      state.mode = 'playing';
    }
  });

  document.getElementById('pauseBtn').addEventListener('click', () => {
    if (state.mode === 'playing') {
      audio.click();
      state.mode = 'paused';
      pauseOverlay.classList.remove('hidden');
    } else if (state.mode === 'paused') {
      audio.click();
      pauseOverlay.classList.add('hidden');
      state.mode = 'playing';
    }
  });

  document.getElementById('resumeBtn').addEventListener('click', () => {
    audio.click();
    pauseOverlay.classList.add('hidden');
    state.mode = 'playing';
  });

  document.getElementById('restartBtn').addEventListener('click', () => {
    audio.click();
    menuOverlay.classList.add('hidden');
    pauseOverlay.classList.add('hidden');
    endOverlay.classList.add('hidden');
    loadLevel(state.levelIdx, false);
    state.mode = 'playing';
  });

  document.getElementById('pauseRestartBtn').addEventListener('click', () => {
    audio.click();
    pauseOverlay.classList.add('hidden');
    loadLevel(state.levelIdx, false);
    state.mode = 'playing';
  });

  document.getElementById('pauseMenuBtn').addEventListener('click', () => {
    audio.click();
    pauseOverlay.classList.add('hidden');
    menuOverlay.classList.remove('hidden');
    state.mode = 'menu';
  });

  nextLevelBtn.addEventListener('click', () => {
    audio.click();
    endOverlay.classList.add('hidden');
    loadLevel(state.levelIdx + 1, true);
    state.mode = 'playing';
  });

  document.getElementById('retryBtn').addEventListener('click', () => {
    audio.click();
    endOverlay.classList.add('hidden');
    loadLevel(0, false);
    state.mode = 'playing';
  });

  window.GameHub.initStandaloneShell({
    audio,
    onPlay: () => {
      audio.click();
      menuOverlay.classList.add('hidden');
      pauseOverlay.classList.add('hidden');
      endOverlay.classList.add('hidden');
      loadLevel(0, false);
      state.mode = 'playing';
    },
    onReturnWelcome: () => {
      pauseOverlay.classList.add('hidden');
      endOverlay.classList.add('hidden');
      state.mode = 'menu';
    }
  });

  loadLevel(0, false);
  requestAnimationFrame(loop);
})();
