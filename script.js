/**
 * Typing Speed Test - Real-time WPM and accuracy tracking
 */

(function() {
  'use strict';

  // ==================== WORD DICTIONARY ====================
  const WORDS = [
    'the','be','to','of','and','a','in','that','have','I',
    'it','for','not','on','with','he','as','you','do','at',
    'this','but','his','by','from','they','we','say','her','she',
    'or','an','will','my','one','all','would','there','their','what',
    'so','up','out','if','about','who','get','which','go','me',
    'when','make','can','like','time','no','just','him','know','take',
    'people','into','year','your','good','some','could','them','see','other',
    'than','then','now','look','only','come','its','over','think','also',
    'back','after','use','two','how','our','work','first','well','way',
    'even','new','want','because','any','these','give','day','most','us',
    'is','are','was','were','been','has','had','having','did','does',
    'doing','said','says','saying','goes','went','going','made','make','making',
    'took','take','taking','gave','give','giving','came','come','coming',
    'got','get','getting','put','putting','set','setting','let','letting',
    'left','leaving','felt','feeling','kept','keeping','brought','bringing',
    'bought','buying','taught','teaching','caught','catching','thought',
    'thinking','fought','fighting','sought','seeking','bought','bringing'
  ];

  // ==================== STATE ====================
  const State = {
    words: [],
    currentWordIndex: 0,
    currentCharIndex: 0,
    totalTyped: 0,
    correctTyped: 0,
    incorrectTyped: 0,
    startTime: null,
    timerId: null,
    running: false,
    finished: false,
    duration: 60,
    bestScores: {},
    theme: 'light',
  };

  // ==================== DOM ELEMENTS ====================
  const $ = (id) => document.getElementById(id);
  const elements = {
    textContainer: $('text-container'),
    wpm: $('wpm'),
    accuracy: $('accuracy'),
    timer: $('timer'),
    progress: $('progress'),
    bestWpm: $('best-wpm'),
    settingsBtn: $('settings-btn'),
    themeToggle: $('theme-toggle'),
    settingsModal: $('settings-modal'),
    modalClose: $('modal-close'),
    durationSelect: $('duration-select'),
    themeSelect: $('theme-select'),
    settingsSave: $('settings-save'),
    modalBackdrop: $('settings-modal .modal-backdrop'),
  };

  // ==================== UTILITIES ====================
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function loadBestScores() {
    try {
      const saved = localStorage.getItem('typing_best_scores');
      State.bestScores = saved ? JSON.parse(saved) : {};
    } catch { State.bestScores = {}; }
    updateBestDisplay();
  }

  function saveBestScores() {
    localStorage.setItem('typing_best_scores', JSON.stringify(State.bestScores));
  }

  function updateBestDisplay() {
    const key = State.duration === 'unlimited' ? 'unlimited' : String(State.duration);
    const best = State.bestScores[key] || 0;
    elements.bestWpm.textContent = `Best: ${best} WPM`;
  }

  // ==================== TEST LOGIC ====================
  function generateWords() {
    const shuffled = [...WORDS];
    shuffle(shuffled);
    State.words = [];
    for (let i = 0; i < 200; i++) {
      State.words.push(shuffled[i % shuffled.length]);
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
        charSpan.textContent = char;
        wordSpan.appendChild(charSpan);
      });

      // Space after word (except last)
      if (wi < State.words.length - 1) {
        const spaceSpan = document.createElement('span');
        spaceSpan.className = 'char pending';
        spaceSpan.dataset.word = wi;
        spaceSpan.dataset.char = word.length;
        spaceSpan.textContent = ' ';
        wordSpan.appendChild(spaceSpan);
      }

      container.appendChild(wordSpan);
    });

    // Mark first char as current
    updateCharState(0, 0, 'current');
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
    return ' '; // space between words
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
      generateWords();
      renderText();
      State.currentWordIndex = 0;
      State.currentCharIndex = 0;
    }
  }

  function handleInput(e) {
    if (State.finished || !State.running) return;

    const char = e.data;
    if (!char && e.key !== 'Backspace' && e.key !== 'Enter') return;

    if (!State.startTime) startTimer();

    const expected = getCurrentChar();

    if (char === expected) {
      updateCharState(State.currentWordIndex, State.currentCharIndex, 'correct');
      State.correctTyped++;
      advance();
      updateCharState(State.currentWordIndex, State.currentCharIndex, 'current');
    } else if (e.key === 'Backspace') {
      // Handle backspace - move back if not at start
      if (State.totalTyped > 0) {
        State.totalTyped--;
        if (State.currentCharIndex > 0) {
          State.currentCharIndex--;
        } else if (State.currentWordIndex > 0) {
          State.currentWordIndex--;
          const prevWord = State.words[State.currentWordIndex];
          State.currentCharIndex = prevWord.length;
        }
        updateCharState(State.currentWordIndex, State.currentCharIndex, 'current');
        // Revert previous char to pending
        const prevCharIdx = State.currentCharIndex === 0 && State.currentWordIndex < State.words.length - 1
          ? State.words[State.currentWordIndex].length
          : State.currentCharIndex;
        updateCharState(State.currentWordIndex, prevCharIdx, 'pending');
      }
    } else if (char) {
      updateCharState(State.currentWordIndex, State.currentCharIndex, 'incorrect');
      State.incorrectTyped++;
      advance();
      updateCharState(State.currentWordIndex, State.currentCharIndex, 'current');
    }

    updateStats();
  }

  function startTimer() {
    State.startTime = Date.now();
    State.running = true;

    if (State.duration !== 'unlimited') {
      const totalMs = State.duration * 1000;
      State.timerId = setInterval(() => {
        const elapsed = Date.now() - State.startTime;
        const remaining = Math.max(0, totalMs - elapsed);
        const secs = Math.ceil(remaining / 1000);
        elements.timer.textContent = `${secs}s`;

        const progress = Math.min(100, (elapsed / totalMs) * 100);
        elements.progress.style.width = `${progress}%`;

        if (remaining <= 0) finishTest();
      }, 100);
    } else {
      State.timerId = setInterval(() => {
        const elapsed = Math.floor((Date.now() - State.startTime) / 1000);
        elements.timer.textContent = `${elapsed}s`;
        updateStats();
      }, 1000);
    }
  }

  function updateStats() {
    const elapsed = (Date.now() - State.startTime) / 1000 / 60; // minutes
    const wpm = elapsed > 0 ? Math.round(State.correctTyped / 5 / elapsed) : 0;
    const accuracy = State.totalTyped > 0
      ? Math.round((State.correctTyped / State.totalTyped) * 100)
      : 100;

    elements.wpm.textContent = wpm;
    elements.accuracy.textContent = `${accuracy}%`;
  }

  function finishTest() {
    clearInterval(State.timerId);
    State.running = false;
    State.finished = true;

    const elapsed = (Date.now() - State.startTime) / 1000 / 60;
    const finalWpm = elapsed > 0 ? Math.round(State.correctTyped / 5 / elapsed) : 0;
    const finalAccuracy = State.totalTyped > 0
      ? Math.round((State.correctTyped / State.totalTyped) * 100)
      : 100;

    // Save best score
    const key = State.duration === 'unlimited' ? 'unlimited' : String(State.duration);
    if (!State.bestScores[key] || finalWpm > State.bestScores[key]) {
      State.bestScores[key] = finalWpm;
      saveBestScores();
      updateBestDisplay();
    }

    elements.textContainer.setAttribute('aria-label', `Test complete. WPM: ${finalWpm}, Accuracy: ${finalAccuracy}%`);

    setTimeout(() => {
      showResults(finalWpm, finalAccuracy, elapsed * 60);
    }, 500);
  }

  function showResults(wpm, accuracy, timeSec) {
    alert(`Test Complete!\n\nWPM: ${wpm}\nAccuracy: ${accuracy}%\nTime: ${Math.round(timeSec)}s\nBest: ${State.bestScores[key] || 0} WPM`);
    resetTest();
  }

  function resetTest() {
    clearInterval(State.timerId);
    State.currentWordIndex = 0;
    State.currentCharIndex = 0;
    State.totalTyped = 0;
    State.correctTyped = 0;
    State.incorrectTyped = 0;
    State.startTime = null;
    State.running = false;
    State.finished = false;
    generateWords();
    renderText();
    elements.wpm.textContent = 0;
    elements.accuracy.textContent = '100%';
    elements.timer.textContent = State.duration === 'unlimited' ? '0s' : `${State.duration}s`;
    elements.progress.style.width = '0%';
    updateBestDisplay();
  }

  // ==================== SETTINGS ====================
  function loadSettings() {
    try {
      const saved = localStorage.getItem('typing_settings');
      const settings = saved ? JSON.parse(saved) : {};
      State.duration = settings.duration || 60;
      State.theme = settings.theme || 'light';
      elements.durationSelect.value = State.duration;
      elements.themeSelect.value = State.theme;
      applyTheme(State.theme);
    } catch {}
  }

  function saveSettings() {
    localStorage.setItem('typing_settings', JSON.stringify({
      duration: State.duration,
      theme: State.theme,
    }));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    State.theme = theme;
    const isDark = theme !== 'light';
    elements.themeToggle.querySelector('.icon-sun').classList.toggle('hidden', !isDark);
    elements.themeToggle.querySelector('.icon-moon').classList.toggle('hidden', isDark);
  }

  // ==================== EVENT LISTENERS ====================
  function setupEvents() {
    // Input handling
    elements.textContainer.addEventListener('keydown', handleInput);
    elements.textContainer.addEventListener('click', () => elements.textContainer.focus());

    // Settings
    elements.settingsBtn.addEventListener('click', () => {
      elements.settingsModal.classList.remove('hidden');
      elements.modalClose.focus();
    });

    elements.modalClose.addEventListener('click', () => elements.settingsModal.classList.add('hidden'));
    elements.modalBackdrop.addEventListener('click', () => elements.settingsModal.classList.add('hidden'));

    elements.durationSelect.addEventListener('change', (e) => {
      State.duration = e.target.value === 'unlimited' ? 'unlimited' : parseInt(e.target.value, 10);
      updateBestDisplay();
    });

    elements.themeSelect.addEventListener('change', (e) => {
      applyTheme(e.target.value);
    });

    elements.settingsSave.addEventListener('click', () => {
      saveSettings();
      elements.settingsModal.classList.add('hidden');
      resetTest();
    });

    // Theme toggle
    elements.themeToggle.addEventListener('click', () => {
      const themes = ['light', 'dark', 'hacker', 'retro', 'nightmare'];
      const idx = themes.indexOf(State.theme);
      const next = themes[(idx + 1) % themes.length];
      applyTheme(next);
      elements.themeSelect.value = next;
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !elements.settingsModal.classList.contains('hidden')) {
        elements.settingsModal.classList.add('hidden');
      }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && State.finished) {
        resetTest();
      }
    });
  }

  // ==================== INIT ====================
  function init() {
    loadBestScores();
    loadSettings();
    generateWords();
    renderText();
    updateBestDisplay();
    setupEvents();
    elements.textContainer.focus();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();