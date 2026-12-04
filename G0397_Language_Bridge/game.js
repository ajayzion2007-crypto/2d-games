/* ============================================================
   G0397 - LANGUAGE BRIDGE | English <-> Tamil Island Adventure
   ============================================================ */

(function () {
  'use strict';

  const GAME_ID = 'G0397';
  const W = 960;
  const H = 580;

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const audio = new window.GameHub.GameAudio();

  const hudLevel = document.getElementById('hudLevel');
  const hudCategory = document.getElementById('hudCategory');
  const bridgeFill = document.getElementById('bridgeFill');
  const hudHearts = document.getElementById('hudHearts');
  const hudScore = document.getElementById('hudScore');

  const quizPanel = document.getElementById('quizPanel');
  const quizDirection = document.getElementById('quizDirection');
  const quizWord = document.getElementById('quizWord');
  const quizOptions = document.getElementById('quizOptions');
  const quizFeedback = document.getElementById('quizFeedback');
  const submitAnsBtn = document.getElementById('submitAnsBtn');
  const continueBtn = document.getElementById('continueBtn');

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

  // 10 Stages with accurate English <-> Tamil vocabulary
  const STAGES = [
    {
      category: 'Greetings',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'Hello / Greetings', a: 'வணக்கம்', opts: ['வணக்கம்', 'நன்றி', 'பள்ளி', 'நீர்'] },
        { dir: 'TAMIL → ENGLISH', q: 'நன்றி', a: 'Thank you', opts: ['Thank you', 'Goodbye', 'Please', 'Sorry'] },
        { dir: 'ENGLISH → TAMIL', q: 'Friend', a: 'நண்பன்', opts: ['நண்பன்', 'வீடு', 'மரம்', 'நிலா'] }
      ]
    },
    {
      category: 'Nature',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'Water', a: 'நீர்', opts: ['நீர்', 'நெருப்பு', 'காற்று', 'மலை'] },
        { dir: 'TAMIL → ENGLISH', q: 'சூரியன்', a: 'Sun', opts: ['Sun', 'Moon', 'Star', 'Cloud'] },
        { dir: 'ENGLISH → TAMIL', q: 'Tree', a: 'மரம்', opts: ['மரம்', 'பூ', 'கடல்', 'மழை'] }
      ]
    },
    {
      category: 'Numbers',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'One', a: 'ஒன்று', opts: ['ஒன்று', 'இரண்டு', 'மூன்று', 'ஐந்து'] },
        { dir: 'TAMIL → ENGLISH', q: 'மூன்று', a: 'Three', opts: ['Three', 'Two', 'Four', 'Ten'] },
        { dir: 'ENGLISH → TAMIL', q: 'Ten', a: 'பத்து', opts: ['பத்து', 'நான்கு', 'ஏழு', 'ஒன்பது'] }
      ]
    },
    {
      category: 'Family',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'Mother', a: 'அம்மா', opts: ['அம்மா', 'அப்பா', 'அண்ணன்', 'தங்கை'] },
        { dir: 'TAMIL → ENGLISH', q: 'அப்பா', a: 'Father', opts: ['Father', 'Brother', 'Sister', 'Uncle'] },
        { dir: 'ENGLISH → TAMIL', q: 'Child', a: 'குழந்தை', opts: ['குழந்தை', 'ஆசிரியர்', 'மனிதன்', 'நண்பன்'] }
      ]
    },
    {
      category: 'Food & Drink',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'Milk', a: 'பால்', opts: ['பால்', 'சோறு', 'பழம்', 'தேன்'] },
        { dir: 'TAMIL → ENGLISH', q: 'பழம்', a: 'Fruit', opts: ['Fruit', 'Rice', 'Bread', 'Salt'] },
        { dir: 'ENGLISH → TAMIL', q: 'Food', a: 'உணவு', opts: ['உணவு', 'தண்ணீர்', 'காய்', 'இனிப்பு'] }
      ]
    },
    {
      category: 'Animals',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'Bird', a: 'பறவை', opts: ['பறவை', 'மீன்', 'நாய்', 'பூனை'] },
        { dir: 'TAMIL → ENGLISH', q: 'யானை', a: 'Elephant', opts: ['Elephant', 'Lion', 'Tiger', 'Deer'] },
        { dir: 'ENGLISH → TAMIL', q: 'Fish', a: 'மீன்', opts: ['மீன்', 'குதிரை', 'பசு', 'ஆடு'] }
      ]
    },
    {
      category: 'Colors',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'Red', a: 'சிவப்பு', opts: ['சிவப்பு', 'நீலம்', 'பச்சை', 'மஞ்சள்'] },
        { dir: 'TAMIL → ENGLISH', q: 'நீலம்', a: 'Blue', opts: ['Blue', 'Green', 'White', 'Black'] },
        { dir: 'ENGLISH → TAMIL', q: 'White', a: 'வெள்ளை', opts: ['வெள்ளை', 'கருப்பு', 'சிவப்பு', 'பச்சை'] }
      ]
    },
    {
      category: 'Actions',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'Read', a: 'படி', opts: ['படி', 'எழுது', 'ஓடு', 'வா'] },
        { dir: 'TAMIL → ENGLISH', q: 'எழுது', a: 'Write', opts: ['Write', 'Walk', 'Sleep', 'Eat'] },
        { dir: 'ENGLISH → TAMIL', q: 'Come', a: 'வா', opts: ['வா', 'போ', 'நில்', 'பார்'] }
      ]
    },
    {
      category: 'Places',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'House', a: 'வீடு', opts: ['வீடு', 'பள்ளி', 'கடை', 'கோவில்'] },
        { dir: 'TAMIL → ENGLISH', q: 'பள்ளி', a: 'School', opts: ['School', 'Market', 'Garden', 'City'] },
        { dir: 'ENGLISH → TAMIL', q: 'Bridge', a: 'பாலம்', opts: ['பாலம்', 'சாலை', 'ஆறு', 'கடல்'] }
      ]
    },
    {
      category: 'Mastery',
      questions: [
        { dir: 'ENGLISH → TAMIL', q: 'Knowledge', a: 'அறிவு', opts: ['அறிவு', 'அன்பு', 'நேரம்', 'வெற்றி'] },
        { dir: 'TAMIL → ENGLISH', q: 'வெற்றி', a: 'Victory', opts: ['Victory', 'Peace', 'Hope', 'Truth'] },
        { dir: 'ENGLISH → TAMIL', q: 'World', a: 'உலகம்', opts: ['உலகம்', 'வானம்', 'பூமி', 'நாடு'] }
      ]
    }
  ];

  const state = {
    mode: 'menu',
    stageIdx: 0,
    qIdx: 0,
    score: 0,
    hearts: 3,
    selectedOpt: null,
    answered: false,
    explorerX: 120,
    targetExplorerX: 120,
    waterPhase: 0,
    particles: []
  };

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadStage(idx, keepScore = false) {
    state.stageIdx = idx;
    state.qIdx = 0;
    if (!keepScore) state.score = 0;
    state.hearts = 3;
    state.selectedOpt = null;
    state.answered = false;
    state.explorerX = 120;
    state.targetExplorerX = 120;
    window.GameHub.GameStorage.set('lang_bridge_stage', idx);
    window.GameHub.GameStorage.recordPlayed(GAME_ID);
    window.GameHub.GameStorage.setProgress(GAME_ID, idx + 1, STAGES.length);
    renderQuestion();
    updateHUD();
  }

  function renderQuestion() {
    const stage = STAGES[state.stageIdx];
    const q = stage.questions[state.qIdx];
    state.selectedOpt = null;
    state.answered = false;

    quizDirection.textContent = q.dir;
    quizWord.textContent = q.q;
    quizFeedback.textContent = '';
    submitAnsBtn.classList.remove('hidden');
    continueBtn.classList.add('hidden');

    const shuffled = shuffle(q.opts);
    quizOptions.innerHTML = '';
    shuffled.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (state.answered || state.mode !== 'playing') return;
        document.querySelectorAll('.quiz-opt-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.selectedOpt = opt;
        audio.click();
      });
      quizOptions.appendChild(btn);
    });
  }

  function submitAnswer() {
    if (state.mode !== 'playing' || state.answered) return;
    if (!state.selectedOpt) {
      quizFeedback.textContent = 'Please select a translation option first.';
      quizFeedback.style.color = '#fbbf24';
      audio.alert();
      return;
    }

    const stage = STAGES[state.stageIdx];
    const q = stage.questions[state.qIdx];
    state.answered = true;

    const buttons = document.querySelectorAll('.quiz-opt-btn');
    buttons.forEach(b => {
      b.disabled = true;
      if (b.textContent === q.a) b.classList.add('correct');
      else if (b.textContent === state.selectedOpt) b.classList.add('wrong');
    });

    if (state.selectedOpt === q.a) {
      audio.success();
      state.score += 100;
      quizFeedback.textContent = 'Correct! Bridge plank activated.';
      quizFeedback.style.color = '#34d399';
      state.targetExplorerX = 120 + ((state.qIdx + 1) / stage.questions.length) * 680;
      submitAnsBtn.classList.add('hidden');
      continueBtn.classList.remove('hidden');
    } else {
      audio.fail();
      state.hearts -= 1;
      quizFeedback.textContent = `Incorrect! Correct translation: ${q.a}`;
      quizFeedback.style.color = '#fb7185';
      if (state.hearts <= 0) {
        setTimeout(() => triggerGameOver('Out of hearts! Review the vocabulary and try again.'), 700);
      } else {
        submitAnsBtn.classList.add('hidden');
        continueBtn.classList.remove('hidden');
      }
    }
    updateHUD();
  }

  function nextQuestionOrStage() {
    if (state.mode !== 'playing' || !state.answered) return;
    const stage = STAGES[state.stageIdx];
    state.qIdx += 1;
    if (state.qIdx >= stage.questions.length) {
      completeStage();
    } else {
      renderQuestion();
      updateHUD();
    }
  }

  function completeStage() {
    state.score += state.hearts * 50;
    window.GameHub.GameStorage.setHighScore(GAME_ID, state.score);
    audio.victory();
    state.mode = 'victory';
    quizPanel.classList.add('hidden');

    if (state.stageIdx >= STAGES.length - 1) {
      endTitle.textContent = 'GOLDEN ISLAND REACHED!';
      endMessage.textContent = 'You completed all 10 English ↔ Tamil Language Bridge stages!';
      nextLevelBtn.style.display = 'none';
    } else {
      endTitle.textContent = `STAGE ${state.stageIdx + 1} COMPLETE`;
      endMessage.textContent = `Category "${STAGES[state.stageIdx].category}" mastered!`;
      nextLevelBtn.style.display = 'inline-flex';
    }
    endScore.textContent = state.score;
    endBest.textContent = window.GameHub.GameStorage.getHighScore(GAME_ID);
    endOverlay.classList.remove('hidden');
  }

  function triggerGameOver(reason) {
    state.mode = 'gameover';
    quizPanel.classList.add('hidden');
    window.GameHub.GameStorage.setHighScore(GAME_ID, state.score);
    audio.fail();
    endTitle.textContent = 'BRIDGE COLLAPSED';
    endMessage.textContent = reason;
    nextLevelBtn.style.display = 'none';
    endScore.textContent = state.score;
    endBest.textContent = window.GameHub.GameStorage.getHighScore(GAME_ID);
    endOverlay.classList.remove('hidden');
  }

  function updateHUD() {
    const stage = STAGES[state.stageIdx];
    hudLevel.textContent = `${state.stageIdx + 1} / ${STAGES.length}`;
    hudCategory.textContent = stage.category;
    const pct = Math.round((state.qIdx / stage.questions.length) * 100);
    bridgeFill.style.width = `${pct}%`;
    hudHearts.textContent = '♥'.repeat(Math.max(0, state.hearts)) + '♡'.repeat(Math.max(0, 3 - state.hearts));
    hudScore.textContent = state.score;
  }

  function update(dt) {
    state.waterPhase += dt * 2.2;
    state.explorerX += (state.targetExplorerX - state.explorerX) * Math.min(1, dt * 6);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Tropical twilight sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#0f2942');
    sky.addColorStop(0.6, '#134e4a');
    sky.addColorStop(1, '#062c30');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // River water waves
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 445, W, 135);
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.35)';
    ctx.lineWidth = 2;
    for (let y = 465; y < 565; y += 26) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 24) {
        const wy = y + Math.sin(x * 0.03 + state.waterPhase + y) * 4;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }

    // Left & Right Islands
    ctx.fillStyle = '#065f46';
    ctx.beginPath();
    ctx.roundRect(-20, 395, 190, 90, 24);
    ctx.fill();
    ctx.fillStyle = '#10b981';
    ctx.fillRect(0, 395, 165, 12);

    ctx.fillStyle = '#065f46';
    ctx.beginPath();
    ctx.roundRect(790, 395, 190, 90, 24);
    ctx.fill();
    ctx.fillStyle = '#10b981';
    ctx.fillRect(795, 395, 165, 12);

    // Bridge Planks (3 segments per stage)
    const stage = STAGES[state.stageIdx];
    const totalPlanks = stage.questions.length;
    const startX = 175;
    const endX = 785;
    const plankW = (endX - startX) / totalPlanks - 10;

    for (let i = 0; i < totalPlanks; i++) {
      const px = startX + i * (plankW + 10);
      const built = i < state.qIdx || (i === state.qIdx && state.answered && state.targetExplorerX > 150);
      ctx.save();
      ctx.fillStyle = built ? '#f59e0b' : 'rgba(148, 163, 184, 0.2)';
      ctx.strokeStyle = built ? '#fef3c7' : 'rgba(148, 163, 184, 0.4)';
      ctx.lineWidth = 2;
      if (!built) ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.roundRect(px, 398, plankW, 16, 6);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Explorer Character
    ctx.save();
    const ex = state.explorerX;
    const ey = 368;
    ctx.fillStyle = '#00f0ff';
    ctx.beginPath();
    ctx.roundRect(ex - 14, ey, 28, 30, 8);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(ex, ey - 10, 11, 0, Math.PI * 2);
    ctx.fill();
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

  submitAnsBtn.addEventListener('click', submitAnswer);
  continueBtn.addEventListener('click', nextQuestionOrStage);

  window.addEventListener('keydown', e => {
    if (state.mode !== 'playing' || e.repeat) return;
    if (e.code === 'Enter') {
      e.preventDefault();
      if (!state.answered) submitAnswer();
    } else if (e.code === 'Space') {
      e.preventDefault();
      if (state.answered) nextQuestionOrStage();
    } else if (!state.answered && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
      const idx = parseInt(e.code.replace('Digit', ''), 10) - 1;
      const btns = document.querySelectorAll('.quiz-opt-btn');
      if (btns[idx]) btns[idx].click();
    }
  });

  const savedStage = Number(window.GameHub.GameStorage.get('lang_bridge_stage', 0)) || 0;
  const continueSavedBtn = document.getElementById('continueSavedBtn');
  if (continueSavedBtn && savedStage > 0 && savedStage < STAGES.length) {
    continueSavedBtn.textContent = `Continue Stage ${savedStage + 1}`;
    continueSavedBtn.classList.remove('hidden');
    continueSavedBtn.addEventListener('click', () => {
      audio.click();
      menuOverlay.classList.add('hidden');
      quizPanel.classList.remove('hidden');
      loadStage(savedStage, false);
      state.mode = 'playing';
    });
  }

  document.getElementById('startBtn').addEventListener('click', () => {
    audio.click();
    menuOverlay.classList.add('hidden');
    quizPanel.classList.remove('hidden');
    loadStage(0, false);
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
    quizPanel.classList.remove('hidden');
    loadStage(state.stageIdx, false);
    state.mode = 'playing';
  });

  document.getElementById('pauseRestartBtn').addEventListener('click', () => {
    audio.click();
    pauseOverlay.classList.add('hidden');
    quizPanel.classList.remove('hidden');
    loadStage(state.stageIdx, false);
    state.mode = 'playing';
  });

  document.getElementById('pauseMenuBtn').addEventListener('click', () => {
    audio.click();
    pauseOverlay.classList.add('hidden');
    quizPanel.classList.add('hidden');
    menuOverlay.classList.remove('hidden');
    state.mode = 'menu';
  });

  nextLevelBtn.addEventListener('click', () => {
    audio.click();
    endOverlay.classList.add('hidden');
    quizPanel.classList.remove('hidden');
    loadStage(state.stageIdx + 1, true);
    state.mode = 'playing';
  });

  document.getElementById('retryBtn').addEventListener('click', () => {
    audio.click();
    endOverlay.classList.add('hidden');
    quizPanel.classList.remove('hidden');
    loadStage(0, false);
    state.mode = 'playing';
  });

  window.GameHub.initStandaloneShell({
    audio,
    onPlay: () => {
      audio.click();
      menuOverlay.classList.add('hidden');
      pauseOverlay.classList.add('hidden');
      endOverlay.classList.add('hidden');
      quizPanel.classList.remove('hidden');
      loadStage(0, false);
      state.mode = 'playing';
    },
    onReturnWelcome: () => {
      pauseOverlay.classList.add('hidden');
      endOverlay.classList.add('hidden');
      quizPanel.classList.add('hidden');
      state.mode = 'menu';
    }
  });

  loadStage(0, false);
  requestAnimationFrame(loop);
})();
