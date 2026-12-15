/**
 * Typing Speed Test - Real-time WPM and accuracy tracking
 * Features: Multiple modes, difficulties, charts, history, heatmaps
 */

(function() {
  'use strict';

  // ==================== WORD DICTIONARIES ====================
  const WORD_SETS = {
    easy: [
      'the','be','to','of','and','a','in','that','have','I','it','for','not','on','with','he','as','you','do','at',
      'this','but','his','by','from','they','we','say','her','she','or','an','will','my','one','all','would','there','their','what',
      'so','up','out','if','about','who','get','which','go','me','when','make','can','like','time','no','just','him','know','take',
      'people','into','year','your','good','some','could','them','see','other','than','then','now','look','only','come','its','over','think','also',
      'back','after','use','two','how','our','work','first','well','way','even','new','want','because','any','these','give','day','most','us'
    ],
    medium: [
      'important','different','following','during','without','through','another','between','something','everything',
      'everyone','anywhere','somewhere','nothing','nobody','although','because','since','until','while','before','after',
      'against','across','along','among','around','behind','below','beneath','beside','beyond','inside','outside',
      'underneath','understand','understood','university','usually','various','version','village','violence','virtual',
      'visible','vision','visitor','visual','vital','volume','volunteer','vote','voter','vulnerable','wait','wake',
      'walk','wall','wander','want','war','warm','warn','wash','waste','watch','water','wave','way','we','weak',
      'wealth','weapon','wear','weather','week','weekend','weekly','weight','welcome','well','west','western','wet',
      'what','whatever','wheel','when','whenever','where','wherever','whether','which','while','whisper','white',
      'who','whole','whom','whose','why','wide','wife','wild','will','win','wind','window','wine','wing','winner',
      'winter','wipe','wire','wisdom','wise','wish','with','within','without','woman','wonder','wood','word','work',
      'worker','world','worry','worth','would','wrap','write','writer','wrong','yard','yeah','year','yes','yet','you',
      'young','your','yourself','youth','zone','zoom'
    ],
    hard: [
      'acquiesce','benevolent','cacophony','deleterious','ephemeral','fastidious','gregarious','harbinger',
      'ineffable','juxtaposition','kaleidoscope','labyrinthine','magnanimous','nefarious','obfuscate',
      'paradigm','quintessential','recalcitrant','serendipity','ubiquitous','verbose','wistful','xenophobia',
      'yonder','zephyr','algorithm','binary','compiler','debugging','encryption','firewall','gateway',
      'hardware','iteration','javascript','kernel','latency','middleware','network','object','protocol',
      'query','recursive','syntax','token','virtualization','workflow','xml','yaml','zip','asynchronous',
      'bandwidth','cache','database','endpoint','framework','git','http','interface','json','library',
      'module','node','optimization','package','queue','repository','server','terminal','url','version',
      'websocket','xpath','yield','zipfile','authentication','authorization','boolean','constructor',
      'destructor','exception','factory','generic','hashmap','inheritance','iterator','library','mutex',
      'namespace','override','polymorphism','queue','runtime','singleton','thread','unit','virtual',
      'wrapper','xml','yield','zip','abstraction','benchmark','concurrency','deadlock','encapsulation',
      'functional','garbage','heap','immutable','jvm','lambda','memory','null','observer','pattern',
      'queue','race','stack','template','unit','vector','weak','xml','yield','zip','abstract','bridge',
      'composite','decorator','facade','flyweight','interpreter','mediator','memento','observer','proxy',
      'strategy','visitor','adapter','builder','chain','command','factory','iterator','singleton','state'
    ],
    numbers: [
      '0','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20',
      '21','22','23','24','25','26','27','28','29','30','31','32','33','34','35','36','37','38','39','40',
      '41','42','43','44','45','46','47','48','49','50','51','52','53','54','55','56','57','58','59','60',
      '61','62','63','64','65','66','67','68','69','70','71','72','73','74','75','76','77','78','79','80',
      '81','82','83','84','85','86','87','88','89','90','91','92','93','94','95','96','97','98','99','100',
      '101','102','103','104','105','106','107','108','109','110','111','112','113','114','115','116','117','118','119','120',
      '121','122','123','124','125','126','127','128','129','130','131','132','133','134','135','136','137','138','139','140',
      '141','142','143','144','145','146','147','148','149','150','151','152','153','154','155','156','157','158','159','160',
      '161','162','163','164','165','166','167','168','169','170','171','172','173','174','175','176','177','178','179','180',
      '181','182','183','184','185','186','187','188','189','190','191','192','193','194','195','196','197','198','199','200'
    ],
    symbols: [
      '!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?',
      '~','`','!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}','|','\\',';',':',"'",'"',',','.','<','>','/','?'
    ]
  };

  const WORDS_QUOTE = [
    'the quick brown fox jumps over the lazy dog',
    'programming is the art of telling another human what one wants the computer to do',
    'code is read much more often than it is written',
    'simplicity is the soul of efficiency',
    'first solve the problem then write the code',
    'any fool can write code that a computer can understand good programmers write code that humans can understand',
    'the best error message is the one that never shows up',
    'debugging is twice as hard as writing the code in the first place',
    'programs must be written for people to read and only incidentally for machines to execute',
    'always code as if the guy who ends up maintaining your code will be a violent psychopath who knows where you live'
  ];

  // ==================== STATE ====================
  const State = {
    mode: 'time',
    difficulty: 'easy',
    duration: 60,
    customDuration: 60,
    wordCount: 50,
    words: [],
    currentWordIndex: 0,
    currentCharIndex: 0,
    totalTyped: 0,
    correctTyped: 0,
    incorrectTyped: 0,
    extraTyped: 0,
    startTime: null,
    timerId: null,
    running: false,
    finished: false,
    paused: false,
    bestScores: {},
    history: [],
    theme: 'light',
    soundEnabled: true,
    wpmHistory: [],
    charAccuracy: [],
    charErrors: {},
    consistencyData: [],
    lastWpmUpdate: 0,
  };

  // ==================== DOM ELEMENTS ====================
  const $ = (id) => document.getElementById(id);
  const elements = {
    modeBtns: document.querySelectorAll('[data-mode]'),
    difficultyBtns: document.querySelectorAll('[data-difficulty]'),
    durationSelect: $('duration-select'),
    customDurationGroup: $('custom-duration-group'),
    customDurationInput: $('custom-duration'),
    wordCountSelect: $('word-count-select'),
    wpm: $('wpm'),
    rawWpm: $('raw-wpm'),
    accuracy: $('accuracy'),
    consistency: $('consistency'),
    timer: $('timer'),
    progress: $('progress'),
    progressBar: $('progress-bar'),
    bestWpm: $('best-wpm'),
    textContainer: $('text-container'),
    typingInput: $('typing-input'),
    resultsModal: $('results-modal'),
    modalClose: $('modal-close'),
    settingsBtn: $('settings-btn'),
    settingsModal: $('settings-modal'),
    settingsClose: $('settings-close'),
    themeToggle: $('theme-toggle'),
    themeSelect: $('theme-select'),
    soundToggle: $('sound-toggle'),
    settingsSave: $('settings-save'),
    modalBackdrop: document.querySelectorAll('.modal-backdrop'),
    historyBtn: $('history-btn'),
    historyModal: $('history-modal'),
    historyClose: $('history-close'),
    historyList: $('history-list'),
    helpBtn: $('help-btn'),
    helpModal: $('help-modal'),
    helpClose: $('help-close'),
    wpmChart: $('wpm-chart'),
    heatmapGrid: $('heatmap-grid'),
    toastContainer: $('toast-container'),
  };

  // ==================== UTILITIES ====================
  function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function loadData() {
    try {
      const saved = localStorage.getItem('typing_test_data');
      const data = saved ? JSON.parse(saved) : {};
      State.bestScores = data.bestScores || {};
      State.history = data.history || [];
      State.theme = data.theme || 'light';
      State.soundEnabled = data.soundEnabled !== false;
      State.mode = data.mode || 'time';
      State.difficulty = data.difficulty || 'easy';
      State.duration = data.duration || 60;
      State.customDuration = data.customDuration || 60;
      State.wordCount = data.wordCount || 50;
    } catch { }
    updateBestDisplay();
    applyTheme(State.theme);
    elements.themeSelect.value = State.theme;
    elements.soundToggle.checked = State.soundEnabled;
    syncModeUI();
    syncDifficultyUI();
    elements.durationSelect.value = State.duration === 'unlimited' ? 'unlimited' : String(State.duration);
    elements.customDurationInput.value = State.customDuration;
    elements.wordCountSelect.value = String(State.wordCount);
    toggleCustomDuration();
  }

  function saveData() {
    localStorage.setItem('typing_test_data', JSON.stringify({
      bestScores: State.bestScores,
      history: State.history.slice(-100),
      theme: State.theme,
      soundEnabled: State.soundEnabled,
      mode: State.mode,
      difficulty: State.difficulty,
      duration: State.duration,
      customDuration: State.customDuration,
      wordCount: State.wordCount,
    }));
  }

  function updateBestDisplay() {
    const key = getScoreKey();
    const best = State.bestScores[key] || 0;
    elements.bestWpm.textContent = `Best: ${best} WPM`;
  }

  function getScoreKey() {
    if (State.mode === 'words') return `words_${State.wordCount}_${State.difficulty}`;
    if (State.mode === 'zen') return `zen_${State.difficulty}`;
    return State.duration === 'unlimited' ? `unlimited_${State.difficulty}` : `${State.duration}_${State.difficulty}`;
  }

  function playSound(type) {
    if (!State.soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (type === 'correct') {
        osc.frequency.value = 800;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'incorrect') {
        osc.frequency.value = 200;
        osc.type = 'square';
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (type === 'complete') {
        osc.frequency.value = 600;
        osc.type = 'triangle';
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start();
        setTimeout(() => { osc.frequency.value = 800; }, 100);
        setTimeout(() => { osc.frequency.value = 1000; }, 200);
        osc.stop(ctx.currentTime + 0.5);
      }
    } catch { }
  }

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    elements.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'toastIn 0.3s ease-out reverse';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    State.theme = theme;
  }

  // ==================== TEST LOGIC ====================
  function generateWords() {
    let pool = [];
    if (State.difficulty === 'quote') {
      pool = [...WORDS_QUOTE];
    } else {
      pool = [...(WORD_SETS[State.difficulty] || WORD_SETS.easy)];
    }

    shuffle(pool);
    State.words = [];
    const targetCount = State.mode === 'words' ? State.wordCount : 500;
    for (let i = 0; i < targetCount; i++) {
      State.words.push(pool[i % pool.length]);
    }
  }

  function renderText() {
    const container = elements.textContainer;
    container.innerHTML = '';
    container.setAttribute('role', 'textbox');
    container.setAttribute('aria-label', 'Type the text below');

    State.words.forEach((word, wi) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'word';
      wordSpan.dataset.index = wi;

      [...word].forEach((char, ci) => {
        const charSpan = document.createElement('span');
        charSpan.className = 'char pending';
        charSpan.dataset.word = wi;
        charSpan.dataset.char = ci;
        charSpan.textContent = char === ' ' ? '\u00A0' : char;
        wordSpan.appendChild(charSpan);
      });

      // Space after word (except last)
      if (wi < State.words.length - 1) {
        const spaceSpan = document.createElement('span');
        spaceSpan.className = 'char pending';
        spaceSpan.dataset.word = wi;
        spaceSpan.dataset.char = word.length;
        spaceSpan.textContent = '\u00A0';
        wordSpan.appendChild(spaceSpan);
      }

      container.appendChild(wordSpan);
    });

    updateCharState(0, 0, 'current');
    scrollToCurrent();
  }

  function updateCharState(wordIdx, charIdx, state) {
    const selector = `.char[data-word="${wordIdx}"][data-char="${charIdx}"]`;
    const el = elements.textContainer.querySelector(selector);
    if (el) {
      el.className = `char ${state}`;
    }
  }

  function getCurrentChar() {
    const word = State.words[State.currentWordIndex];
    if (!word) return '';
    if (State.currentCharIndex < word.length) return word[State.currentCharIndex];
    return ' ';
  }

  function advance() {
    const word = State.words[State.currentWordIndex];
    if (!word) return finishTest();

    State.currentCharIndex++;
    State.totalTyped++;

    if (State.currentCharIndex > word.length) {
      State.currentWordIndex++;
      State.currentCharIndex = 0;
    }

    if (State.currentWordIndex >= State.words.length) {
      if (State.mode === 'zen') {
        generateWords();
        renderText();
        State.currentWordIndex = 0;
        State.currentCharIndex = 0;
      } else {
        finishTest();
      }
    }
  }

  function handleInput(e) {
    if (State.finished || !State.running) return;

    const char = e.data;
    const isBackspace = e.key === 'Backspace' || e.inputType === 'deleteContentBackward';

    if (!State.startTime && !isBackspace && (char || e.key === ' ')) startTimer();

    const expected = getCurrentChar();

    if (isBackspace) {
      handleBackspace();
      return;
    }

    if (char === expected || (char === ' ' && expected === ' ')) {
      updateCharState(State.currentWordIndex, State.currentCharIndex, 'correct');
      State.correctTyped++;
      advance();
      updateCharState(State.currentWordIndex, State.currentCharIndex, 'current');
      playSound('correct');
    } else if (char) {
      updateCharState(State.currentWordIndex, State.currentCharIndex, 'incorrect');
      State.incorrectTyped++;
      State.extraTyped++;
      trackError(expected, char);
      advance();
      updateCharState(State.currentWordIndex, State.currentCharIndex, 'current');
      playSound('incorrect');
    }

    updateStats();
    scrollToCurrent();
  }

  function handleBackspace() {
    if (State.totalTyped === 0) return;

    State.totalTyped--;
    State.extraTyped = Math.max(0, State.extraTyped - 1);

    if (State.currentCharIndex > 0) {
      State.currentCharIndex--;
    } else if (State.currentWordIndex > 0) {
      State.currentWordIndex--;
      const prevWord = State.words[State.currentWordIndex];
      State.currentCharIndex = prevWord.length;
    }

    // Revert the previous character
    const prevCharIdx = State.currentCharIndex;
    updateCharState(State.currentWordIndex, prevCharIdx, 'current');

    // Also revert the one before that if it was correct/incorrect
    const checkIdx = prevCharIdx - 1;
    if (checkIdx >= 0) {
      const prevEl = elements.textContainer.querySelector(`.char[data-word="${State.currentWordIndex}"][data-char="${checkIdx}"]`);
      if (prevEl && (prevEl.classList.contains('correct') || prevEl.classList.contains('incorrect'))) {
        if (prevEl.classList.contains('correct')) State.correctTyped--;
        if (prevEl.classList.contains('incorrect')) State.incorrectTyped--;
        updateCharState(State.currentWordIndex, checkIdx, 'pending');
      }
    } else if (State.currentWordIndex > 0 && State.currentCharIndex === 0) {
      // Check last char of previous word
      const prevWord = State.words[State.currentWordIndex - 1];
      const lastIdx = prevWord.length;
      const prevEl = elements.textContainer.querySelector(`.char[data-word="${State.currentWordIndex - 1}"][data-char="${lastIdx}"]`);
      if (prevEl && (prevEl.classList.contains('correct') || prevEl.classList.contains('incorrect'))) {
        if (prevEl.classList.contains('correct')) State.correctTyped--;
        if (prevEl.classList.contains('incorrect')) State.incorrectTyped--;
        updateCharState(State.currentWordIndex - 1, lastIdx, 'pending');
      }
    }

    updateStats();
    scrollToCurrent();
  }

  function trackError(expected, actual) {
    const key = `${expected}→${actual}`;
    State.charErrors[key] = (State.charErrors[key] || 0) + 1;
  }

  function startTimer() {
    State.startTime = Date.now();
    State.running = true;
    State.lastWpmUpdate = Date.now();

    if (State.mode === 'time' && State.duration !== 'unlimited') {
      const totalMs = State.duration * 1000;
      State.timerId = setInterval(() => {
        const elapsed = Date.now() - State.startTime;
        const remaining = Math.max(0, totalMs - elapsed);
        const secs = Math.ceil(remaining / 1000);
        elements.timer.textContent = `${secs}s`;

        const progress = Math.min(100, (elapsed / totalMs) * 100);
        elements.progress.style.width = `${progress}%`;
        elements.progressBar.style.width = `${progress}%`;

        if (remaining <= 0) finishTest();
      }, 100);
    } else if (State.mode === 'words') {
      State.timerId = setInterval(() => {
        const elapsed = Math.floor((Date.now() - State.startTime) / 1000);
        const mins = Math.floor(elapsed / 60);
        const secs = elapsed % 60;
        elements.timer.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        updateStats();
      }, 1000);
    } else {
      State.timerId = setInterval(() => {
        const elapsed = Math.floor((Date.now() - State.startTime) / 1000);
        const mins = Math.floor(elapsed / 60);
        const secs = elapsed % 60;
        elements.timer.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        updateStats();
      }, 1000);
    }
  }

  function updateStats() {
    const elapsed = (Date.now() - State.startTime) / 1000 / 60; // minutes
    const wpm = elapsed > 0 ? Math.round(State.correctTyped / 5 / elapsed) : 0;
    const rawWpm = elapsed > 0 ? Math.round(State.totalTyped / 5 / elapsed) : 0;
    const accuracy = State.totalTyped > 0
      ? Math.round((State.correctTyped / State.totalTyped) * 100)
      : 100;

    // Consistency: standard deviation of WPM over time
    const now = Date.now();
    if (now - State.lastWpmUpdate > 2000) {
      State.wpmHistory.push(wpm);
      State.lastWpmUpdate = now;
      if (State.wpmHistory.length > 30) State.wpmHistory.shift();
    }

    let consistency = 100;
    if (State.wpmHistory.length > 3) {
      const mean = State.wpmHistory.reduce((a, b) => a + b, 0) / State.wpmHistory.length;
      const variance = State.wpmHistory.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / State.wpmHistory.length;
      const stdDev = Math.sqrt(variance);
      consistency = Math.max(0, Math.round(100 - (stdDev / Math.max(1, mean)) * 100));
    }

    elements.wpm.textContent = wpm;
    elements.rawWpm.textContent = rawWpm;
    elements.accuracy.textContent = `${accuracy}%`;
    elements.consistency.textContent = `${consistency}%`;

    // Update colors based on performance
    elements.wpm.className = wpm > 60 ? 'stat-value accent' : wpm > 30 ? 'stat-value' : 'stat-value warning';
    elements.accuracy.className = accuracy > 95 ? 'stat-value success' : accuracy > 85 ? 'stat-value' : 'stat-value warning';
    elements.consistency.className = consistency > 80 ? 'stat-value success' : consistency > 60 ? 'stat-value' : 'stat-value warning';

    updateWpmChart();
    updateHeatmap();
  }

  function finishTest() {
    clearInterval(State.timerId);
    State.running = false;
    State.finished = true;
    playSound('complete');

    const elapsed = (Date.now() - State.startTime) / 1000 / 60;
    const finalWpm = elapsed > 0 ? Math.round(State.correctTyped / 5 / elapsed) : 0;
    const finalRawWpm = elapsed > 0 ? Math.round(State.totalTyped / 5 / elapsed) : 0;
    const finalAccuracy = State.totalTyped > 0
      ? Math.round((State.correctTyped / State.totalTyped) * 100)
      : 100;

    // Consistency calculation
    let finalConsistency = 100;
    if (State.wpmHistory.length > 3) {
      const mean = State.wpmHistory.reduce((a, b) => a + b, 0) / State.wpmHistory.length;
      const variance = State.wpmHistory.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / State.wpmHistory.length;
      const stdDev = Math.sqrt(variance);
      finalConsistency = Math.max(0, Math.round(100 - (stdDev / Math.max(1, mean)) * 100));
    }

    // Save best score
    const key = getScoreKey();
    if (!State.bestScores[key] || finalWpm > State.bestScores[key]) {
      State.bestScores[key] = finalWpm;
      showToast(`New best score: ${finalWpm} WPM!`, 'success');
    }

    // Save to history
    State.history.unshift({
      date: new Date().toISOString(),
      mode: State.mode,
      difficulty: State.difficulty,
      duration: State.duration,
      wordCount: State.wordCount,
      wpm: finalWpm,
      rawWpm: finalRawWpm,
      accuracy: finalAccuracy,
      consistency: finalConsistency,
      correct: State.correctTyped,
      incorrect: State.incorrectTyped,
      total: State.totalTyped,
      timeSec: Math.round(elapsed * 60),
    });
    if (State.history.length > 100) State.history.pop();

    saveData();
    updateBestDisplay();

    elements.textContainer.setAttribute('aria-label', `Test complete. WPM: ${finalWpm}, Accuracy: ${finalAccuracy}%`);

    setTimeout(() => {
      showResults(finalWpm, finalRawWpm, finalAccuracy, finalConsistency, Math.round(elapsed * 60));
    }, 500);
  }

  function showResults(wpm, rawWpm, accuracy, consistency, timeSec) {
    const modal = elements.resultsModal;
    modal.querySelector('.result-card .value.wpm').textContent = wpm;
    modal.querySelector('.result-card .value.accuracy').textContent = `${accuracy}%`;
    modal.querySelector('.result-card .value.consistency').textContent = `${consistency}%`;

    const breakdown = modal.querySelector('.results-breakdown');
    breakdown.innerHTML = `
      <div class="breakdown-item"><span class="breakdown-label">Raw WPM</span><span class="breakdown-value">${rawWpm}</span></div>
      <div class="breakdown-item"><span class="breakdown-label">Correct chars</span><span class="breakdown-value">${State.correctTyped}</span></div>
      <div class="breakdown-item"><span class="breakdown-label">Incorrect chars</span><span class="breakdown-value">${State.incorrectTyped}</span></div>
      <div class="breakdown-item"><span class="breakdown-label">Total keystrokes</span><span class="breakdown-value">${State.totalTyped}</span></div>
      <div class="breakdown-item"><span class="breakdown-label">Time</span><span class="breakdown-value">${timeSec}s</span></div>
      <div class="breakdown-item"><span class="breakdown-label">Mode</span><span class="breakdown-value">${State.mode === 'time' ? (State.duration === 'unlimited' ? 'Zen' : `${State.duration}s`) : State.mode === 'words' ? `${State.wordCount} words` : 'Zen'}</span></div>
      <div class="breakdown-item"><span class="breakdown-label">Difficulty</span><span class="breakdown-value">${State.difficulty.charAt(0).toUpperCase() + State.difficulty.slice(1)}</span></div>
    `;

    modal.classList.remove('hidden');
    modal.querySelector('.modal-close').focus();
  }

  function resetTest() {
    clearInterval(State.timerId);
    State.currentWordIndex = 0;
    State.currentCharIndex = 0;
    State.totalTyped = 0;
    State.correctTyped = 0;
    State.incorrectTyped = 0;
    State.extraTyped = 0;
    State.startTime = null;
    State.running = false;
    State.finished = false;
    State.wpmHistory = [];
    State.charErrors = {};
    State.lastWpmUpdate = 0;
    generateWords();
    renderText();
    elements.wpm.textContent = 0;
    elements.rawWpm.textContent = 0;
    elements.accuracy.textContent = '100%';
    elements.consistency.textContent = '100%';
    elements.wpm.className = 'stat-value';
    elements.accuracy.className = 'stat-value success';
    elements.consistency.className = 'stat-value success';
    elements.timer.textContent = getInitialTimerText();
    elements.progress.style.width = '0%';
    elements.progressBar.style.width = '0%';
    updateWpmChart();
    updateHeatmap();
    updateBestDisplay();
  }

  function getInitialTimerText() {
    if (State.mode === 'time') {
      return State.duration === 'unlimited' ? '0:00' : `${State.duration}s`;
    }
    return '0:00';
  }

  function scrollToCurrent() {
    const current = elements.textContainer.querySelector('.char.current');
    if (current) {
      current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  // ==================== CHART ====================
  let wpmChartInstance = null;

  function updateWpmChart() {
    const ctx = elements.wpmChart.getContext('2d');
    const data = State.wpmHistory.slice(-30);

    if (!wpmChartInstance) {
      wpmChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.map((_, i) => i * 2),
          datasets: [{
            label: 'WPM',
            data: data,
            borderColor: getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim(),
            backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim() + '33',
            borderWidth: 2,
            fill: true,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 4,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 200 },
          plugins: { legend: { display: false }, tooltip: { enabled: false } },
          scales: {
            x: { display: false },
            y: { display: false, min: 0, suggestedMax: Math.max(60, Math.max(...data, 0) * 1.2) }
          },
          interaction: { intersect: false, mode: 'index' }
        }
      });
    } else {
      wpmChartInstance.data.labels = data.map((_, i) => i * 2);
      wpmChartInstance.data.datasets[0].data = data;
      wpmChartInstance.data.datasets[0].borderColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim();
      wpmChartInstance.data.datasets[0].backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim() + '33';
      wpmChartInstance.update('none');
    }
  }

  function updateHeatmap() {
    const grid = elements.heatmapGrid;
    const sortedErrors = Object.entries(State.charErrors)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30);

    if (sortedErrors.length === 0) {
      grid.innerHTML = '<div class="heatmap-empty" style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 20px;">No errors yet</div>';
      return;
    }

    const maxCount = sortedErrors[0][1];
    grid.innerHTML = sortedErrors.map(([key, count]) => {
      const intensity = Math.min(1, count / maxCount);
      const [expected, actual] = key.split('→');
      return `<div class="heatmap-key" title="${expected} typed as ${actual}: ${count} times" style="opacity: ${0.3 + intensity * 0.7}">
        <span>${expected === ' ' ? '␣' : expected}→${actual === ' ' ? '␣' : actual}</span>
        <span style="font-size: 0.6rem; color: var(--text-muted);">${count}</span>
      </div>`;
    }).join('');
  }

  // ==================== SETTINGS ====================
  function syncModeUI() {
    elements.modeBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === State.mode);
      btn.setAttribute('aria-pressed', btn.dataset.mode === State.mode);
    });
    // Show/hide relevant controls
    document.getElementById('duration-group').style.display = State.mode === 'time' ? 'flex' : 'none';
    document.getElementById('word-count-group').style.display = State.mode === 'words' ? 'flex' : 'none';
  }

  function syncDifficultyUI() {
    elements.difficultyBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.difficulty === State.difficulty);
      btn.setAttribute('aria-pressed', btn.dataset.difficulty === State.difficulty);
    });
  }

  function toggleCustomDuration() {
    const show = State.mode === 'time' && elements.durationSelect.value === 'custom';
    elements.customDurationGroup.style.display = show ? 'flex' : 'none';
  }

  function openModal(modal) {
    modal.classList.remove('hidden');
    modal.querySelector('.modal-close, [data-close]').focus();
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function loadSettings() {
    elements.themeSelect.value = State.theme;
    elements.soundToggle.checked = State.soundEnabled;
  }

  function saveSettings() {
    State.theme = elements.themeSelect.value;
    State.soundEnabled = elements.soundToggle.checked;
    State.mode = document.querySelector('[data-mode].active')?.dataset.mode || 'time';
    State.difficulty = document.querySelector('[data-difficulty].active')?.dataset.difficulty || 'easy';
    State.duration = elements.durationSelect.value === 'unlimited' ? 'unlimited' :
                     elements.durationSelect.value === 'custom' ? parseInt(elements.customDurationInput.value, 10) :
                     parseInt(elements.durationSelect.value, 10);
    State.customDuration = parseInt(elements.customDurationInput.value, 10);
    State.wordCount = parseInt(elements.wordCountSelect.value, 10);

    applyTheme(State.theme);
    saveData();
    syncModeUI();
    syncDifficultyUI();
    toggleCustomDuration();
    resetTest();
    showToast('Settings saved', 'success');
  }

  // ==================== HISTORY ====================
  function renderHistory() {
    const list = elements.historyList;
    if (State.history.length === 0) {
      list.innerHTML = '<div class="history-empty">No history yet. Complete a test to see results here.</div>';
      return;
    }

    list.innerHTML = State.history.map((item, idx) => {
      const date = new Date(item.date);
      const dateStr = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      const modeStr = item.mode === 'time' ? (item.duration === 'unlimited' ? 'Zen' : `${item.duration}s`) :
                      item.mode === 'words' ? `${item.wordCount} words` : 'Zen';
      return `
        <div class="history-item">
          <div class="history-info">
            <span class="history-meta">${dateStr} • ${modeStr} • ${item.difficulty}</span>
            <span class="history-stats">
              <span class="wpm">${item.wpm} WPM</span>
              <span class="acc">${item.accuracy}% acc</span>
              <span class="cons">${item.consistency}% cons</span>
            </span>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==================== EVENT LISTENERS ====================
  function setupEvents() {
    // Input handling
    elements.textContainer.addEventListener('keydown', handleInput);
    elements.textContainer.addEventListener('input', handleInput);
    elements.textContainer.addEventListener('click', () => elements.textContainer.focus());
    elements.textContainer.addEventListener('focus', () => elements.textContainer.focus());

    // Prevent context menu on text container
    elements.textContainer.addEventListener('contextmenu', e => e.preventDefault());

    // Mode buttons
    elements.modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        State.mode = btn.dataset.mode;
        syncModeUI();
        toggleCustomDuration();
        resetTest();
      });
    });

    // Difficulty buttons
    elements.difficultyBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        State.difficulty = btn.dataset.difficulty;
        syncDifficultyUI();
        resetTest();
      });
    });

    // Duration select
    elements.durationSelect.addEventListener('change', (e) => {
      toggleCustomDuration();
      if (e.target.value !== 'custom') {
        State.duration = e.target.value === 'unlimited' ? 'unlimited' : parseInt(e.target.value, 10);
        resetTest();
      }
    });

    elements.customDurationInput.addEventListener('change', (e) => {
      const val = parseInt(e.target.value, 10);
      if (val >= 10 && val <= 600) {
        State.customDuration = val;
        State.duration = val;
        resetTest();
      }
    });

    elements.wordCountSelect.addEventListener('change', (e) => {
      State.wordCount = parseInt(e.target.value, 10);
      resetTest();
    });

    // Settings modal
    elements.settingsBtn.addEventListener('click', () => {
      loadSettings();
      openModal(elements.settingsModal);
    });
    elements.settingsClose.addEventListener('click', () => closeModal(elements.settingsModal));
    elements.modalBackdrop.forEach(bg => bg.addEventListener('click', () => {
      closeModal(elements.settingsModal);
      closeModal(elements.resultsModal);
      closeModal(elements.historyModal);
      closeModal(elements.helpModal);
    }));

    elements.themeSelect.addEventListener('change', (e) => {
      applyTheme(e.target.value);
    });

    elements.settingsSave.addEventListener('click', () => {
      saveSettings();
      closeModal(elements.settingsModal);
    });

    // Theme toggle (cycle)
    elements.themeToggle.addEventListener('click', () => {
      const themes = ['light', 'dark', 'hacker', 'retro', 'nightmare'];
      const idx = themes.indexOf(State.theme);
      const next = themes[(idx + 1) % themes.length];
      applyTheme(next);
      elements.themeSelect.value = next;
    });

    // Results modal
    elements.modalClose.addEventListener('click', () => {
      closeModal(elements.resultsModal);
      resetTest();
    });

    // History modal
    elements.historyBtn.addEventListener('click', () => {
      renderHistory();
      openModal(elements.historyModal);
    });
    elements.historyClose.addEventListener('click', () => closeModal(elements.historyModal));

    // Help modal
    elements.helpBtn.addEventListener('click', () => openModal(elements.helpModal));
    elements.helpClose.addEventListener('click', () => closeModal(elements.helpModal));

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!elements.settingsModal.classList.contains('hidden')) closeModal(elements.settingsModal);
        else if (!elements.resultsModal.classList.contains('hidden')) { closeModal(elements.resultsModal); resetTest(); }
        else if (!elements.historyModal.classList.contains('hidden')) closeModal(elements.historyModal);
        else if (!elements.helpModal.classList.contains('hidden')) closeModal(elements.helpModal);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && State.finished) {
        closeModal(elements.resultsModal);
        resetTest();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'r' && !State.running) {
        e.preventDefault();
        resetTest();
      }
    });

    // Focus typing input on any key press when not in input
    document.addEventListener('keydown', (e) => {
      const active = document.activeElement;
      const isInput = active.tagName === 'INPUT' || active.tagName === 'SELECT' || active.tagName === 'TEXTAREA' || active.isContentEditable;
      const isModalOpen = !elements.settingsModal.classList.contains('hidden') ||
                          !elements.resultsModal.classList.contains('hidden') ||
                          !elements.historyModal.classList.contains('hidden') ||
                          !elements.helpModal.classList.contains('hidden');
      if (!isInput && !isModalOpen && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        elements.textContainer.focus();
      }
    });
  }

  // ==================== INIT ====================
  function init() {
    loadData();
    generateWords();
    renderText();
    updateBestDisplay();
    setupEvents();
    elements.textContainer.focus();
  }

  // Load Chart.js dynamically
  function loadChartJS() {
    if (window.Chart) {
      init();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
    script.onload = init;
    script.onerror = () => {
      console.warn('Chart.js failed to load, continuing without charts');
      init();
    };
    document.head.appendChild(script);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadChartJS);
  } else {
    loadChartJS();
  }
})();