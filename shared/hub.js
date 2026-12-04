/* ============================================================
   GAMEHUB - TEAM T113 | Dashboard Logic & Background Canvas
   ============================================================ */

(function () {
  'use strict';

  const GAMES = [
    {
      num: '01',
      id: 'G1460',
      title: 'ISOTOPE BIMETALLIC',
      genre: 'Simulation',
      difficulty: 'Easy',
      totalLevels: 5,
      description: 'Operate half-life bimetallic thermal rigs across cyclotron containment rings, trip circuit latches at exact heat thresholds, and manage dual batteries.',
      path: 'G1460_Isotope_Bimetallic/index.html',
      accent: 'linear-gradient(135deg, #06b6d4, #2563eb)',
      glow: '#00f0ff',
      thumb: `<svg viewBox="0 0 280 110"><circle cx="140" cy="55" r="42" fill="none" stroke="#00f0ff" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 5"/><circle cx="140" cy="55" r="24" fill="none" stroke="#3b82f6" stroke-width="2"/><circle cx="140" cy="55" r="9" fill="#f59e0b"/><circle cx="98" cy="55" r="6" fill="#10b981"/><circle cx="182" cy="55" r="6" fill="#f43f5e"/></svg>`
    },
    {
      num: '02',
      id: 'G1380',
      title: 'ORRERY GYROSCOPE',
      genre: 'Strategy',
      difficulty: 'Medium',
      totalLevels: 4,
      description: 'Stabilize rotating brass celestial platforms against external jolts while timing adjustments around retrograde planetary arms and sound-sensitive sentries.',
      path: 'G1380_Orrery_Gyroscope/index.html',
      accent: 'linear-gradient(135deg, #f59e0b, #b45309)',
      glow: '#fbbf24',
      thumb: `<svg viewBox="0 0 280 110"><circle cx="140" cy="55" r="38" fill="none" stroke="#fbbf24" stroke-opacity="0.4" stroke-width="2"/><line x1="140" y1="55" x2="182" y2="26" stroke="#f43f5e" stroke-width="2.5"/><circle cx="182" cy="26" r="5" fill="#f43f5e"/><circle cx="140" cy="55" r="10" fill="#f59e0b"/><rect x="78" y="51" width="32" height="7" rx="3" fill="#34d399" transform="rotate(-12 94 55)"/></svg>`
    },
    {
      num: '03',
      id: 'G0002',
      title: 'COLOR VAULT',
      genre: 'Puzzle',
      difficulty: 'Medium',
      totalLevels: 10,
      description: 'Crack futuristic vault locks by matching target sequences using shifting, color-changing keys before the security countdown expires.',
      path: 'G0002_Color_Vault/index.html',
      accent: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
      glow: '#f472b6',
      thumb: `<svg viewBox="0 0 280 110"><rect x="75" y="18" width="130" height="74" rx="10" fill="none" stroke="#ec4899" stroke-width="2"/><circle cx="102" cy="55" r="12" fill="#00f0ff"/><circle cx="140" cy="55" r="12" fill="#ec4899"/><circle cx="178" cy="55" r="12" fill="#f59e0b"/></svg>`
    },
    {
      num: '04',
      id: 'G0719',
      title: 'CRYO MANOMETER',
      genre: 'Sports',
      difficulty: 'Medium',
      totalLevels: 4,
      description: 'Equalize U-tube manometer columns in a frozen industrial vault, balance two competing output chutes, and prevent pressure blowouts.',
      path: 'G0719_Cryo_Manometer/index.html',
      accent: 'linear-gradient(135deg, #38bdf8, #0284c7)',
      glow: '#38bdf8',
      thumb: `<svg viewBox="0 0 280 110"><path d="M90 22 V82 H190 V22" fill="none" stroke="#bae6fd" stroke-opacity="0.4" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 44 V82 H190 V44" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="140" cy="40" r="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/></svg>`
    },
    {
      num: '05',
      id: 'G0538',
      title: 'HARPOON CHRONOGRAPH',
      genre: 'Platformer',
      difficulty: 'Hard',
      totalLevels: 3,
      description: 'Traverse sky-whale cloud docks with winch-tether grappling, synchronize staggered relays to a master beat, and outrun a 3-second shadow hazard.',
      path: 'G0538_Harpoon_Chronograph/index.html',
      accent: 'linear-gradient(135deg, #f43f5e, #9333ea)',
      glow: '#fb7185',
      thumb: `<svg viewBox="0 0 280 110"><rect x="40" y="76" width="60" height="8" rx="3" fill="#f43f5e"/><rect x="175" y="56" width="65" height="8" rx="3" fill="#f43f5e"/><circle cx="140" cy="24" r="6" fill="#fbbf24"/><line x1="140" y1="24" x2="108" y2="58" stroke="#fbbf24" stroke-width="2"/><rect x="100" y="52" width="14" height="18" rx="3" fill="#00f0ff"/></svg>`
    },
    {
      num: '06',
      id: 'G0397',
      title: 'LANGUAGE BRIDGE',
      genre: 'Educational',
      difficulty: 'Easy',
      totalLevels: 10,
      description: 'Build floating island bridges across shimmering rivers by solving English-to-Tamil and Tamil-to-English vocabulary challenges.',
      path: 'G0397_Language_Bridge/index.html',
      accent: 'linear-gradient(135deg, #10b981, #059669)',
      glow: '#34d399',
      thumb: `<svg viewBox="0 0 280 110"><rect x="20" y="65" width="55" height="28" rx="8" fill="#10b981"/><rect x="205" y="65" width="55" height="28" rx="8" fill="#10b981"/><rect x="85" y="68" width="32" height="8" rx="3" fill="#f59e0b"/><rect x="124" y="68" width="32" height="8" rx="3" fill="#f59e0b"/><rect x="163" y="68" width="32" height="8" rx="3" fill="rgba(148,163,184,0.35)"/><text x="140" y="42" text-anchor="middle" fill="#34d399" font-size="14" font-weight="bold">EN ↔ தமிழ்</text></svg>`
    },
    {
      num: '07',
      id: 'G0347',
      title: 'PATROL PUZZLE',
      genre: 'Stealth',
      difficulty: 'Medium',
      totalLevels: 4,
      description: 'Infiltrate a guarded facility by pushing crates, flipping door switches, and triggering distractions to reroute security patrol cones.',
      path: 'G0347_Patrol_Puzzle/index.html',
      accent: 'linear-gradient(135deg, #6366f1, #1e1b4b)',
      glow: '#818cf8',
      thumb: `<svg viewBox="0 0 280 110"><path d="M165 55 L220 26 A60 60 0 0 1 220 84 Z" fill="rgba(244,63,94,0.3)"/><circle cx="165" cy="55" r="8" fill="#f43f5e"/><rect x="112" y="42" width="22" height="22" rx="3" fill="#b45309" stroke="#fcd34d" stroke-width="1.5"/><circle cx="72" cy="55" r="8" fill="#00f0ff"/></svg>`
    }
  ];

  const gridEl = document.getElementById('gamesGrid');
  const recentSection = document.getElementById('recentSection');
  const recentGrid = document.getElementById('recentGrid');
  const filterBtns = document.querySelectorAll('.filter-pill');
  const searchInput = document.getElementById('gameSearchInput');
  const genreSelect = document.getElementById('genreFilter');

  let activeDifficulty = 'All';
  let activeGenre = 'All';
  let searchQuery = '';

  function renderRecent() {
    if (!recentSection || !recentGrid || !window.GameHub) return;
    const recentIds = window.GameHub.GameStorage.getRecentlyPlayed();
    if (!recentIds || recentIds.length === 0) {
      recentSection.style.display = 'none';
      return;
    }

    recentSection.style.display = 'block';
    recentGrid.innerHTML = '';
    recentIds.forEach(id => {
      const game = GAMES.find(g => g.id === id);
      if (!game) return;
      const card = document.createElement('div');
      card.className = 'recent-card';
      card.innerHTML = `
        <div>
          <div class="recent-card-title">${game.title}</div>
          <div class="recent-card-meta">${game.id} • ${game.genre}</div>
        </div>
        <a href="${game.path}" class="gh-btn gh-btn-sm gh-btn-primary">Resume</a>
      `;
      recentGrid.appendChild(card);
    });
  }

  function renderGames() {
    if (!gridEl) return;
    gridEl.innerHTML = '';

    const filtered = GAMES.filter(g => {
      const matchDiff = activeDifficulty === 'All' || g.difficulty === activeDifficulty;
      const matchGenre = activeGenre === 'All' || g.genre === activeGenre;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch = !q ||
        g.title.toLowerCase().includes(q) ||
        g.id.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q);
      return matchDiff && matchGenre && matchSearch;
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = `<div class="info-panel" style="grid-column:1/-1;text-align:center;"><h4>No matching games found</h4><p>Try clearing your search or filter selection.</p></div>`;
      return;
    }

    filtered.forEach(game => {
      const hs = window.GameHub ? window.GameHub.GameStorage.getHighScore(game.id) : 0;
      const prog = window.GameHub ? window.GameHub.GameStorage.getProgress(game.id) : { current: 0, total: game.totalLevels };
      const total = prog.total || game.totalLevels;
      const cur = Math.min(total, prog.current || 0);
      const pct = Math.round((cur / total) * 100);
      const diffClass = `meta-diff-${game.difficulty.toLowerCase()}`;

      const card = document.createElement('article');
      card.className = 'game-card';
      card.style.setProperty('--card-accent', game.accent);
      card.style.setProperty('--card-glow', game.glow);

      card.innerHTML = `
        <div>
          <div class="card-top">
            <span class="card-number">GAME ${game.num}</span>
            <span class="card-id">${game.id}</span>
          </div>
          <div class="card-thumb" aria-hidden="true">${game.thumb}</div>
          <h4 class="card-title">${game.title}</h4>
          <div class="card-meta">
            <span class="meta-tag">${game.genre}</span>
            <span class="meta-tag ${diffClass}">${game.difficulty}</span>
          </div>
          <p class="card-desc">${game.description}</p>
        </div>
        <div>
          <div class="card-progress">
            <span>Progress: ${cur} / ${total} Stages</span>
            <div class="card-progress-bar"><div class="card-progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="card-footer">
            <div class="card-highscore">Best: <strong>${hs}</strong></div>
            <a href="${game.path}" class="play-btn">PLAY NOW</a>
          </div>
        </div>
      `;
      gridEl.appendChild(card);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDifficulty = btn.dataset.filter || 'All';
      renderGames();
    });
  });

  if (genreSelect) {
    genreSelect.addEventListener('change', () => {
      activeGenre = genreSelect.value;
      renderGames();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      renderGames();
    });
  }

  renderRecent();
  renderGames();

  /* ---------- Animated Particle Constellation Background ---------- */
  const canvas = document.getElementById('hubBgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function initParticles() {
    const count = Math.min(70, Math.floor((width * height) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 1,
      hue: Math.random() > 0.5 ? '0, 240, 255' : '168, 85, 247'
    }));
  }

  function animateBg() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, 0.75)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(99, 179, 237, ${(1 - dist / 130) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateBg);
  }

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  resize();
  initParticles();
  animateBg();
})();
