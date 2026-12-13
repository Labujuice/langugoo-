(function (global) {
  'use strict';

  const NUMBER_WORDS = [
    'zero', 'one', 'two', 'three', 'four',
    'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen',
    'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'
  ];

  const ALPHABET_LOWER = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const ALPHABET_UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const VALID_MODES = ['hub', 'spelling', 'memory', 'math', 'tracing', 'battle2p', 'listening'];

  /**
   * Standard English print stroke-order centerline paths (1-4 strokes per letter).
   * Coordinates [u, v]: u in [0..1] across character box;
   * v on four-line grid: 0.0=ascender, 0.5=x-height, 1.0=baseline, 1.35=descender.
   */
  const LETTER_STROKE_DEFS = {
    A: [[[0.5, 0], [0.15, 1]], [[0.5, 0], [0.85, 1]], [[0.28, 0.62], [0.72, 0.62]]],
    B: [[[0.2, 0], [0.2, 1]], [[0.2, 0], [0.72, 0.05], [0.78, 0.25], [0.68, 0.48], [0.2, 0.48]], [[0.2, 0.48], [0.75, 0.54], [0.82, 0.78], [0.72, 0.98], [0.2, 1]]],
    C: [[[0.82, 0.16], [0.58, 0.02], [0.26, 0.16], [0.16, 0.5], [0.26, 0.84], [0.58, 0.98], [0.82, 0.84]]],
    D: [[[0.2, 0], [0.2, 1]], [[0.2, 0], [0.68, 0.08], [0.84, 0.5], [0.68, 0.92], [0.2, 1]]],
    E: [[[0.22, 0], [0.22, 1]], [[0.22, 0.02], [0.8, 0.02]], [[0.22, 0.48], [0.72, 0.48]], [[0.22, 0.98], [0.82, 0.98]]],
    F: [[[0.22, 0], [0.22, 1]], [[0.22, 0.02], [0.82, 0.02]], [[0.22, 0.48], [0.72, 0.48]]],
    G: [[[0.82, 0.16], [0.56, 0.02], [0.24, 0.16], [0.16, 0.5], [0.26, 0.86], [0.58, 0.98], [0.82, 0.82], [0.82, 0.54], [0.54, 0.54]]],
    H: [[[0.2, 0], [0.2, 1]], [[0.8, 0], [0.8, 1]], [[0.2, 0.48], [0.8, 0.48]]],
    I: [[[0.5, 0.02], [0.5, 0.98]]],
    J: [[[0.68, 0], [0.68, 0.78], [0.54, 0.98], [0.28, 0.96], [0.18, 0.8]]],
    K: [[[0.22, 0], [0.22, 1]], [[0.8, 0], [0.24, 0.52]], [[0.34, 0.44], [0.82, 1]]],
    L: [[[0.24, 0], [0.24, 0.98], [0.8, 0.98]]],
    M: [[[0.16, 0], [0.16, 1]], [[0.16, 0], [0.5, 0.72]], [[0.84, 0], [0.5, 0.72]], [[0.84, 0], [0.84, 1]]],
    N: [[[0.2, 0], [0.2, 1]], [[0.2, 0], [0.8, 1]], [[0.8, 0], [0.8, 1]]],
    O: [[[0.5, 0.02], [0.2, 0.2], [0.16, 0.5], [0.2, 0.8], [0.5, 0.98], [0.8, 0.8], [0.84, 0.5], [0.8, 0.2], [0.5, 0.02]]],
    P: [[[0.22, 0], [0.22, 1]], [[0.22, 0.02], [0.72, 0.06], [0.8, 0.28], [0.7, 0.5], [0.22, 0.5]]],
    Q: [[[0.5, 0.02], [0.2, 0.2], [0.16, 0.5], [0.2, 0.8], [0.5, 0.98], [0.8, 0.8], [0.84, 0.5], [0.8, 0.2], [0.5, 0.02]], [[0.56, 0.72], [0.86, 1.06]]],
    R: [[[0.22, 0], [0.22, 1]], [[0.22, 0.02], [0.72, 0.06], [0.8, 0.28], [0.7, 0.5], [0.22, 0.5]], [[0.46, 0.5], [0.82, 1]]],
    S: [[[0.78, 0.14], [0.52, 0.02], [0.24, 0.16], [0.28, 0.42], [0.74, 0.58], [0.8, 0.84], [0.5, 0.98], [0.2, 0.86]]],
    T: [[[0.16, 0.02], [0.84, 0.02]], [[0.5, 0.02], [0.5, 1]]],
    U: [[[0.2, 0], [0.2, 0.72], [0.36, 0.96], [0.64, 0.96], [0.8, 0.72], [0.8, 0]]],
    V: [[[0.16, 0], [0.5, 1]], [[0.84, 0], [0.5, 1]]],
    W: [[[0.12, 0], [0.3, 1]], [[0.3, 1], [0.5, 0.24]], [[0.5, 0.24], [0.7, 1]], [[0.7, 1], [0.88, 0]]],
    X: [[[0.18, 0], [0.82, 1]], [[0.82, 0], [0.18, 1]]],
    Y: [[[0.18, 0], [0.5, 0.5]], [[0.82, 0], [0.5, 0.5]], [[0.5, 0.5], [0.5, 1]]],
    Z: [[[0.18, 0.02], [0.82, 0.02], [0.18, 0.98], [0.82, 0.98]]],
    a: [[[0.74, 0.6], [0.5, 0.5], [0.22, 0.62], [0.2, 0.86], [0.46, 0.98], [0.74, 0.86]], [[0.76, 0.5], [0.76, 1]]],
    b: [[[0.24, 0], [0.24, 1]], [[0.24, 0.64], [0.52, 0.5], [0.78, 0.62], [0.8, 0.86], [0.54, 0.98], [0.24, 0.86]]],
    c: [[[0.78, 0.58], [0.52, 0.5], [0.24, 0.62], [0.22, 0.88], [0.52, 0.98], [0.78, 0.9]]],
    d: [[[0.76, 0.62], [0.5, 0.5], [0.22, 0.62], [0.2, 0.86], [0.48, 0.98], [0.76, 0.86]], [[0.76, 0], [0.76, 1]]],
    e: [[[0.22, 0.74], [0.8, 0.74], [0.76, 0.56], [0.5, 0.5], [0.24, 0.62], [0.24, 0.88], [0.52, 0.98], [0.78, 0.9]]],
    f: [[[0.72, 0.08], [0.54, 0.0], [0.42, 0.14], [0.42, 1]], [[0.22, 0.5], [0.68, 0.5]]],
    g: [[[0.74, 0.6], [0.48, 0.5], [0.22, 0.62], [0.22, 0.86], [0.48, 0.98], [0.74, 0.86]], [[0.76, 0.5], [0.76, 1.18], [0.6, 1.34], [0.3, 1.3]]],
    h: [[[0.24, 0], [0.24, 1]], [[0.24, 0.64], [0.52, 0.5], [0.76, 0.64], [0.76, 1]]],
    i: [[[0.5, 0.5], [0.5, 1]], [[0.5, 0.24], [0.5, 0.28]]],
    j: [[[0.56, 0.5], [0.56, 1.18], [0.44, 1.34], [0.24, 1.3]], [[0.56, 0.24], [0.56, 0.28]]],
    k: [[[0.24, 0], [0.24, 1]], [[0.76, 0.5], [0.26, 0.76]], [[0.38, 0.7], [0.78, 1]]],
    l: [[[0.5, 0], [0.5, 1]]],
    m: [[[0.14, 0.5], [0.14, 1]], [[0.14, 0.64], [0.34, 0.5], [0.5, 0.64], [0.5, 1]], [[0.5, 0.64], [0.7, 0.5], [0.86, 0.64], [0.86, 1]]],
    n: [[[0.24, 0.5], [0.24, 1]], [[0.24, 0.64], [0.52, 0.5], [0.76, 0.64], [0.76, 1]]],
    o: [[[0.5, 0.5], [0.22, 0.62], [0.22, 0.88], [0.5, 0.98], [0.78, 0.88], [0.78, 0.62], [0.5, 0.5]]],
    p: [[[0.24, 0.5], [0.24, 1.34]], [[0.24, 0.62], [0.52, 0.5], [0.78, 0.62], [0.78, 0.88], [0.52, 0.98], [0.24, 0.88]]],
    q: [[[0.76, 0.62], [0.48, 0.5], [0.22, 0.62], [0.22, 0.88], [0.48, 0.98], [0.76, 0.88]], [[0.76, 0.5], [0.76, 1.34]]],
    r: [[[0.28, 0.5], [0.28, 1]], [[0.28, 0.64], [0.54, 0.5], [0.78, 0.56]]],
    s: [[[0.74, 0.58], [0.48, 0.5], [0.24, 0.6], [0.32, 0.74], [0.72, 0.82], [0.74, 0.94], [0.46, 0.98], [0.22, 0.92]]],
    t: [[[0.48, 0.16], [0.48, 0.92], [0.62, 0.98], [0.76, 0.94]], [[0.24, 0.5], [0.72, 0.5]]],
    u: [[[0.24, 0.5], [0.24, 0.84], [0.48, 0.98], [0.74, 0.84]], [[0.76, 0.5], [0.76, 1]]],
    v: [[[0.2, 0.5], [0.5, 1]], [[0.8, 0.5], [0.5, 1]]],
    w: [[[0.14, 0.5], [0.32, 1]], [[0.32, 1], [0.5, 0.58]], [[0.5, 0.58], [0.68, 1]], [[0.68, 1], [0.86, 0.5]]],
    x: [[[0.22, 0.5], [0.78, 1]], [[0.78, 0.5], [0.22, 1]]],
    y: [[[0.22, 0.5], [0.5, 0.98]], [[0.78, 0.5], [0.42, 1.34]]],
    z: [[[0.22, 0.52], [0.78, 0.52], [0.22, 0.98], [0.78, 0.98]]]
  };

  function toEnglishNumber(n) {
    const idx = Number(n);
    return Number.isInteger(idx) && NUMBER_WORDS[idx] !== undefined ? NUMBER_WORDS[idx] : String(n);
  }

  function shuffle(list) {
    if (global.LangugooVocabDB && typeof global.LangugooVocabDB.cryptoShuffle === 'function') {
      return global.LangugooVocabDB.cryptoShuffle(list);
    }
    const arr = Array.isArray(list) ? list.slice() : [];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getRewardBadgeHtml(profile, activityKey) {
    const available = global.LangugooStorage && typeof global.LangugooStorage.isDailyRewardAvailable === 'function'
      ? global.LangugooStorage.isDailyRewardAvailable(profile, activityKey)
      : true;
    return available
      ? '<span class="badge-tag green">今日獎勵未領 (+15 🧀)</span>'
      : '<span class="badge-tag gray">✅ 今日已領獎（自由練習無金幣）</span>';
  }

  /**
   * Stage 1: Basic Cognition & Sensory Interaction
   * All 6 Lingokids / Duolingo ABC inspired sensory modes:
   * 1. Spelling Challenge (stage1_spelling)
   * 2. Memory Match + Post-Match Recall (stage1_memory)
   * 3. Math Logic with English Number Words (stage1_math)
   * 4. Interactive Canvas Letter/Word Tracing (stage1_tracing)
   * 5. 2-Player Split-Screen Simultaneous Battle (stage1_battle2p)
   * 6. Sentence Listening -> Cartoon Scene Selection (stage1_listening)
   */
  class Stage1Controller {
    constructor(app) {
      this.app = app;
      this.mode = 'hub'; // hub | spelling | memory | math | tracing | battle2p | listening
      this.session = null;
      this._sessionToken = 0;
    }

    _ensureStage1Progress(profile) {
      if (!profile) return null;
      if (!profile.stage1Progress || typeof profile.stage1Progress !== 'object') {
        profile.stage1Progress = {};
      }
      const s1 = profile.stage1Progress;
      if (!s1.spelling) s1.spelling = { played: 0, bestScore: 0, stars: 0 };
      if (!s1.memory) s1.memory = { played: 0, bestMoves: null, stars: 0 };
      if (!s1.math) s1.math = { played: 0, bestScore: 0, stars: 0 };
      if (!s1.tracing) s1.tracing = { played: 0, completedLetters: [] };
      if (!Array.isArray(s1.tracing.completedLetters)) s1.tracing.completedLetters = [];
      if (!s1.battle2p) s1.battle2p = { played: 0, p1Wins: 0, p2Wins: 0 };
      if (!s1.listening) s1.listening = { played: 0, bestScore: 0, stars: 0 };
      return s1;
    }

    _recordGameAnalytics(profile, wordObj, correct, eventType = 'game') {
      if (!profile || !global.LangugooStorage || typeof global.LangugooStorage.recordAnalyticsEvent !== 'function') {
        return;
      }
      global.LangugooStorage.recordAnalyticsEvent(profile, {
        type: eventType,
        pos: wordObj && wordObj.pos ? wordObj.pos : undefined,
        wordId: wordObj && wordObj.id ? wordObj.id : undefined,
        correct
      });
    }

    _claimDailyReward(profile, activityKey, coins = 15, stars = 1) {
      if (this.app && typeof this.app.claimDailyActivityReward === 'function') {
        return this.app.claimDailyActivityReward(activityKey, coins, stars);
      }
      const res = global.LangugooStorage && typeof global.LangugooStorage.claimDailyActivityReward === 'function'
        ? global.LangugooStorage.claimDailyActivityReward(profile, activityKey, coins, stars)
        : { granted: false, coinsAwarded: 0, starsAwarded: 0, alreadyClaimed: false };
      if (res && res.granted) {
        if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
          global.LangugooAudio.audioSynth.playCoin();
          global.LangugooAudio.audioSynth.playStarFanfare();
        }
        if (this.app && typeof this.app.showToast === 'function') {
          this.app.showToast(`🎉 獲得今日獎勵 +${res.coinsAwarded} 🧀 +${res.starsAwarded} ⭐！`);
        }
      } else if (res && res.alreadyClaimed && this.app && typeof this.app.showToast === 'function') {
        this.app.showToast('✅ 今日此項目獎勵已領過囉，繼續開心免費練習吧！');
      }
      if (this.app && this.app.storage && typeof this.app.storage.save === 'function') {
        this.app.storage.save();
      }
      return res;
    }

    _renderNavHeader(titleHtml, rightHtml = '') {
      return `
        <div class="row-between" style="flex-wrap:wrap; gap:8px;">
          <div class="row" style="flex-wrap:wrap; gap:8px;">
            <button type="button" class="btn btn-soft btn-sm" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
            <button type="button" class="btn btn-soft btn-sm" data-action="s1-back-hub" aria-label="返回階段一遊戲樂園">← 樂園</button>
            ${titleHtml}
          </div>
          ${rightHtml}
        </div>
      `;
    }

    _renderEndRewardBlock(profile, activityKey, passed = true, passHint = '') {
      const s = this.session || {};
      const res = s.rewardResult;
      const statusBadge = getRewardBadgeHtml(profile, activityKey);
      let grantBanner = '';

      if (!passed) {
        grantBanner = `<div class="badge-tag" style="font-size:15px; padding:8px 16px;">${escapeHtml(passHint)}</div>`;
      } else if (res && res.granted) {
        grantBanner = `<div class="badge-tag green" style="font-size:16px; padding:8px 18px;">🎉 獲得今日獎勵 +${res.coinsAwarded} 🧀 起司金幣 ＆ +${res.starsAwarded} ⭐ 每日星星！</div>`;
      }

      return `
        <div class="col" style="align-items:center; gap:8px;">
          ${grantBanner}
          <div>${statusBadge}</div>
        </div>
      `;
    }

    getSessionSnapshot() {
      if (this.mode === 'hub' || !this.session) {
        return { mode: 'hub', session: null };
      }
      const cloned = JSON.parse(JSON.stringify(this.session));
      if (this.mode === 'tracing' && cloned) {
        cloned.guidePoints = [];
        cloned.guideBuiltFor = null;
        cloned.isDrawing = false;
      }
      return {
        mode: this.mode,
        session: cloned
      };
    }

    restoreSessionSnapshot(snap) {
      if (!snap || typeof snap !== 'object') return false;
      if (!VALID_MODES.includes(snap.mode)) return false;

      this._sessionToken++;
      if (snap.mode === 'hub' || !snap.session || typeof snap.session !== 'object') {
        this.mode = 'hub';
        this.session = null;
        return true;
      }

      const restored = JSON.parse(JSON.stringify(snap.session));

      if (snap.mode === 'spelling') {
        if (!Array.isArray(restored.words) || restored.words.length === 0) return false;
        if (restored.locked && !restored.finished) {
          restored.index = (Number(restored.index) || 0) + 1;
          if (restored.index >= restored.words.length) {
            restored.finished = true;
          } else {
            this.mode = 'spelling';
            this.session = restored;
            this._prepareSpellingQuestion();
            return true;
          }
        }
      } else if (snap.mode === 'memory') {
        if (!Array.isArray(restored.cards) || restored.cards.length === 0) return false;
        if (restored.locked && !restored.finished) {
          restored.openedUids = [];
          restored.locked = false;
        }
      } else if (snap.mode === 'math') {
        if (!Array.isArray(restored.questions) || restored.questions.length === 0) return false;
        if (restored.answered && !restored.finished) {
          restored.index = (Number(restored.index) || 0) + 1;
          if (restored.index >= restored.questions.length) {
            restored.finished = true;
          } else {
            restored.answered = false;
            restored.selectedVal = null;
            restored.feedback = null;
          }
        }
      } else if (snap.mode === 'tracing') {
        if (!Array.isArray(restored.items) || restored.items.length === 0) return false;
        restored.isDrawing = false;
        restored.guideBuiltFor = null;
        if (!Array.isArray(restored.userStrokes)) restored.userStrokes = [];
      } else if (snap.mode === 'battle2p') {
        if (!Array.isArray(restored.rounds) || restored.rounds.length === 0) return false;
        restored.readyCountdown = 0;
        restored.p1LockedUntil = 0;
        restored.p2LockedUntil = 0;
        if (restored.roundResolved && !restored.finished) {
          restored.index = (Number(restored.index) || 0) + 1;
          if (restored.index >= restored.rounds.length) {
            restored.finished = true;
          } else {
            restored.roundResolved = false;
            restored.roundWinnerMsg = '';
          }
        }
      } else if (snap.mode === 'listening') {
        if (!Array.isArray(restored.questions) || restored.questions.length === 0) return false;
      }

      this.mode = snap.mode;
      this.session = restored;
      return true;
    }

    render() {
      const profile = this.app.getActiveProfile();
      if (!profile) return '';

      if (this.mode === 'spelling') return this.renderSpelling(profile);
      if (this.mode === 'memory') return this.renderMemory(profile);
      if (this.mode === 'math') return this.renderMath(profile);
      if (this.mode === 'tracing') return this.renderTracing(profile);
      if (this.mode === 'battle2p') return this.renderBattle2P(profile);
      if (this.mode === 'listening') return this.renderListening(profile);
      return this.renderHub(profile);
    }

    renderHub(profile) {
      const s1 = this._ensureStage1Progress(profile) || {};
      const spellingStats = s1.spelling || { played: 0, bestScore: 0 };
      const memoryStats = s1.memory || { played: 0, bestMoves: null, stars: 0 };
      const mathStats = s1.math || { played: 0, bestScore: 0 };
      const tracingStats = s1.tracing || { played: 0, completedLetters: [] };
      const battleStats = s1.battle2p || { played: 0, p1Wins: 0, p2Wins: 0 };
      const listeningStats = s1.listening || { played: 0, bestScore: 0 };

      return `
        <div class="col" style="height:100%; justify-content:space-between; gap:10px;">
          <div class="row-between" style="flex-wrap:wrap; gap:8px;">
            <div>
              <h2 style="margin:0; font-size:23px;">🎮 階段一：基礎認知與感官互動樂園</h2>
              <p class="muted" style="margin:2px 0 0; font-size:13px;">六大感官遊戲每天每項可領一次起司獎勵，領完後仍可無限自由練習！</p>
            </div>
            <button type="button" class="btn btn-soft" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
          </div>

          <div class="stage1-hub-grid" style="flex:1; align-items:stretch; grid-template-columns: repeat(3, 1fr); gap:10px;">
            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#FFF7ED,#FFFFFF); padding:12px 14px;">
              <div>
                <div class="row-between"><span style="font-size:30px;">🔤</span>${getRewardBadgeHtml(profile, 'stage1_spelling')}</div>
                <h3 style="margin:6px 0 2px; font-size:17px;">聽音看圖拼字</h3>
                <p class="muted" style="font-size:12px; margin:0;">小寫字母＋干擾字母與慢速 Phonics 拼讀，答對 3/5 題即可領獎！</p>
              </div>
              <div>
                <div class="muted" style="font-size:12px; margin:6px 0;">遊玩 ${spellingStats.played} 次 ｜ 最高 ${spellingStats.bestScore}/5 題</div>
                <button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-action="s1-start-spelling" aria-label="開始聽音看圖拼字遊戲">開始拼字</button>
              </div>
            </div>

            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#EFF6FF,#FFFFFF); padding:12px 14px;">
              <div>
                <div class="row-between"><span style="font-size:30px;">🃏</span>${getRewardBadgeHtml(profile, 'stage1_memory')}</div>
                <h3 style="margin:6px 0 2px; font-size:17px;">卡通記憶翻牌</h3>
                <p class="muted" style="font-size:12px; margin:0;">純英文＋發音配對插畫不劇透，配對後可加碼中文語意小考驗！</p>
              </div>
              <div>
                <div class="muted" style="font-size:12px; margin:6px 0;">遊玩 ${memoryStats.played} 次 ｜ 最佳 ${memoryStats.bestMoves || '—'} 步 ${memoryStats.stars ? `(${'⭐'.repeat(memoryStats.stars)})` : ''}</div>
                <button type="button" class="btn btn-sky btn-sm" style="width:100%;" data-action="s1-start-memory" aria-label="開始卡通記憶翻牌遊戲">開始翻牌</button>
              </div>
            </div>

            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#ECFDF5,#FFFFFF); padding:12px 14px;">
              <div>
                <div class="row-between"><span style="font-size:30px;">🔢</span>${getRewardBadgeHtml(profile, 'stage1_math')}</div>
                <h3 style="margin:6px 0 2px; font-size:17px;">英語數理邏輯</h3>
                <p class="muted" style="font-size:12px; margin:0;">讀懂 zero～twenty 英文數字加減挑戰，單次作答答對 3/5 題過關！</p>
              </div>
              <div>
                <div class="muted" style="font-size:12px; margin:6px 0;">遊玩 ${mathStats.played} 次 ｜ 最高 ${mathStats.bestScore}/5 題</div>
                <button type="button" class="btn btn-leaf btn-sm" style="width:100%;" data-action="s1-start-math" aria-label="開始英語數理邏輯遊戲">開始挑戰</button>
              </div>
            </div>

            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#FAF5FF,#FFFFFF); padding:12px 14px;">
              <div>
                <div class="row-between"><span style="font-size:30px;">✍️</span>${getRewardBadgeHtml(profile, 'stage1_tracing')}</div>
                <h3 style="margin:6px 0 2px; font-size:17px;">英文字母與單字描紅練習</h3>
                <p class="muted" style="font-size:12px; margin:0;">手眼協調與筆形認識：沿虛線描紅字母與 450 單字，完成 3 字領獎！</p>
              </div>
              <div>
                <div class="muted" style="font-size:12px; margin:6px 0;">遊玩 ${tracingStats.played} 次 ｜ 已描紅 ${(tracingStats.completedLetters || []).length} 個字</div>
                <button type="button" class="btn btn-primary btn-sm" style="width:100%; background:#8B5CF6; border-color:#7C3AED;" data-action="s1-start-tracing" aria-label="開始英文字母與單字描紅練習">開始描紅</button>
              </div>
            </div>

            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#FFF1F2,#FFFFFF); padding:12px 14px;">
              <div>
                <div class="row-between"><span style="font-size:30px;">⚔️</span>${getRewardBadgeHtml(profile, 'stage1_battle2p')}</div>
                <h3 style="margin:6px 0 2px; font-size:17px;">雙人同螢幕對戰</h3>
                <p class="muted" style="font-size:12px; margin:0;">1P (1/2/3 or A/S/D) vs 2P (7/8/9 or J/K/L) 同步搶答，答錯鎖定 1.5 秒！</p>
              </div>
              <div>
                <div class="muted" style="font-size:12px; margin:6px 0;">對戰 ${battleStats.played} 場 ｜ 1P ${battleStats.p1Wins} 勝 : 2P ${battleStats.p2Wins} 勝</div>
                <button type="button" class="btn btn-berry btn-sm" style="width:100%;" data-action="s1-start-battle2p" aria-label="開始雙人同螢幕對戰">雙人開戰</button>
              </div>
            </div>

            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#F0FDFA,#FFFFFF); padding:12px 14px;">
              <div>
                <div class="row-between"><span style="font-size:30px;">🎧</span>${getRewardBadgeHtml(profile, 'stage1_listening')}</div>
                <h3 style="margin:6px 0 2px; font-size:17px;">聽句選圖挑戰</h3>
                <p class="muted" style="font-size:12px; margin:0;">先聽完整英文例句（不看文字），選出對應的卡通情境插畫，答對 3/5 題領獎！</p>
              </div>
              <div>
                <div class="muted" style="font-size:12px; margin:6px 0;">遊玩 ${listeningStats.played} 次 ｜ 最高 ${listeningStats.bestScore}/5 題</div>
                <button type="button" class="btn btn-sky btn-sm" style="width:100%; background:#0D9488; border-color:#0F766E;" data-action="s1-start-listening" aria-label="開始聽句選圖遊戲">開始聽句</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // Mode 1: Spelling Challenge (stage1_spelling)
    // =========================================================================
    startSpelling() {
      this._sessionToken++;
      const profile = this.app.getActiveProfile();
      const vocabDB = global.LangugooVocabDB.vocabDB;
      const maxTier = (profile.flashcardProgress && profile.flashcardProgress.currentScoreTier) || 450;
      const tier5Unlocked = Boolean(profile.parentSettings && profile.parentSettings.tier5Unlocked);

      let pool = vocabDB.drawRandomWords({
        maxTier,
        count: 15,
        tier5Unlocked
      }).filter((w) => /^[a-zA-Z]{2,10}$/.test(w.word));

      if (pool.length < 5) {
        const extra = vocabDB.drawRandomWords({ tier: 450, count: 15, tier5Unlocked })
          .filter((w) => /^[a-zA-Z]{2,10}$/.test(w.word) && !pool.some((p) => p.id === w.id));
        pool = pool.concat(extra);
      }
      const words = pool.slice(0, 5);

      this.mode = 'spelling';
      this.session = {
        words,
        index: 0,
        score: 0,
        mistakes: 0,
        revealed: false,
        locked: false,
        input: [],
        tiles: [],
        feedback: null,
        finished: false,
        rewardResult: null
      };
      this._prepareSpellingQuestion();
      this.app.render();
    }

    _prepareSpellingQuestion() {
      const s = this.session;
      if (!s) return;
      const w = s.words[s.index];
      if (!w) return;
      const lower = w.word.toLowerCase();
      const wordLetters = lower.split('');
      const wordSet = new Set(wordLetters);
      const decoyPool = shuffle(ALPHABET_LOWER.filter((ch) => !wordSet.has(ch)));
      const decoys = decoyPool.length >= 3
        ? decoyPool.slice(0, 3)
        : shuffle(ALPHABET_LOWER).slice(0, 3);

      const allLetters = wordLetters.concat(decoys).map((ch, idx) => ({
        uid: `${idx}_${ch}`,
        ch,
        used: false
      }));

      s.tiles = shuffle(allLetters);
      s.input = [];
      s.mistakes = 0;
      s.revealed = false;
      s.locked = false;
      s.feedback = null;
      if (global.LangugooAudio && global.LangugooAudio.ttsManager) {
        global.LangugooAudio.ttsManager.speak(w.word);
      }
    }

    renderSpelling(profile) {
      const s = this.session;
      if (!s) return this.renderHub(profile);

      if (s.finished) {
        const passed = s.score >= 3;
        return `
          <div class="col" style="height:100%; justify-content:space-between;">
            ${this._renderNavHeader('<h2 style="margin:0;">🔤 聽音看圖拼字 — 結算</h2>')}
            <div class="panel-card text-center" style="max-width:580px; width:100%; margin:auto; gap:14px;">
              <div style="font-size:56px;">${passed ? '🎉' : '💪'}</div>
              <h2 style="margin:0;">${passed ? '拼字挑戰過關！' : '差一點點就過關囉！'}</h2>
              <p style="font-size:20px; font-weight:800; margin:0;">答對 ${s.score} / ${s.words.length} 題</p>
              ${this._renderEndRewardBlock(profile, 'stage1_spelling', passed, '答對滿 3/5 題即可領取今日 +15 🧀 獎勵，再試一次吧！')}
              <div class="row" style="justify-content:center; flex-wrap:wrap; margin-top:6px;">
                <button type="button" class="btn btn-primary" data-action="s1-start-spelling" aria-label="再玩一輪聽音看圖拼字">🔄 再玩一輪</button>
                <button type="button" class="btn btn-soft" data-action="s1-back-hub" aria-label="返回階段一遊戲樂園">← 樂園</button>
                <button type="button" class="btn btn-soft" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
              </div>
            </div>
          </div>`;
      }

      const w = s.words[s.index];
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(w, profile.appearance, { width: 260, height: 164 });
      const slots = this._renderSpellingSlotsHtml(s, w);
      const tileBtns = this._renderSpellingTilesHtml(s);
      const feedbackHtml = this._renderSpellingFeedbackHtml(s);
      const remainTries = Math.max(0, 3 - s.mistakes);
      const hintCount = global.LangugooStorage && global.LangugooStorage.getConsumableCount
        ? global.LangugooStorage.getConsumableCount(profile, 'hint_ticket')
        : 0;
      const rerollCount = global.LangugooStorage && global.LangugooStorage.getConsumableCount
        ? global.LangugooStorage.getConsumableCount(profile, 'reroll_ticket')
        : 0;

      return `
        <div class="col s1-spelling-shell" style="height:100%; justify-content:space-between; gap:10px;">
          ${this._renderNavHeader(
            `<h2 style="margin:0;">🔤 聽音拼字（第 ${s.index + 1} / ${s.words.length} 題）</h2>`,
            `<div class="row" style="gap:6px;"><span class="badge-tag blue">得分 ${s.score}</span><span class="badge-tag">剩餘機會 ${remainTries}/3</span></div>`
          )}

          <div class="panel-card s1-spelling-card" style="flex:1; align-items:center; justify-content:space-around; gap:10px;">
            <div class="row s1-spelling-prompt" style="gap:20px; flex-wrap:wrap; justify-content:center;">
              <div class="s1-spelling-scene">${sceneSvg}</div>
              <div class="col s1-spelling-meta" style="align-items:flex-start; gap:8px;">
                <div class="row" style="flex-wrap:wrap; gap:8px;">
                  <button type="button" class="btn btn-primary btn-sm" data-action="s1-speak-word" data-word="${escapeHtml(w.word)}" aria-label="標準發音朗讀單字 ${escapeHtml(w.word)}">🔊 標準發音</button>
                  <button type="button" class="btn btn-sky btn-sm" data-action="s1-speak-slow" data-word="${escapeHtml(w.word)}" aria-label="Phonics 慢速拼讀單字 ${escapeHtml(w.word)}">🐢 Phonics 慢速</button>
                </div>
                <div class="muted s1-spelling-hint-text" style="font-size:14px;">提示：${escapeHtml(w.meaningZh)}（${escapeHtml(w.pos)}，${w.word.length} 個小寫字母）</div>
              </div>
            </div>

            <div id="spelling-slots" class="row" style="gap:6px; flex-wrap:wrap; justify-content:center;">${slots}</div>

            <div id="spelling-tiles" class="row s1-spelling-tiles" style="flex-wrap:wrap; justify-content:center; gap:8px;">${tileBtns}</div>

            <div id="spelling-feedback-wrap">${feedbackHtml}</div>

            <div class="row s1-sticky-actions" style="flex-wrap:wrap; justify-content:center;">
              <button type="button" class="btn btn-soft btn-sm ${hintCount > 0 ? '' : 'btn-insufficient'}" data-action="s1-use-spelling-hint" ${s.locked ? 'disabled' : ''} aria-label="消耗 1 張聰明提示券填入下一個正確字母">💡 提示 (${hintCount})</button>
              <button type="button" class="btn btn-soft btn-sm ${rerollCount > 0 ? '' : 'btn-insufficient'}" data-action="s1-use-spelling-reroll" ${s.locked ? 'disabled' : ''} aria-label="消耗 1 張換題魔術券換題">🔄 換題 (${rerollCount})</button>
              <button type="button" class="btn btn-soft" data-action="s1-clear-letters" ${s.locked ? 'disabled' : ''} aria-label="清除已選字母重拼">🧹 清除重拼</button>
              <button type="button" class="btn btn-leaf" data-action="s1-submit-spelling" ${s.locked ? 'disabled' : ''} aria-label="送出拼字答案">✅ 送出答案</button>
            </div>
          </div>
        </div>`;
    }

    _renderSpellingSlotsHtml(s, w) {
      const targetLetters = w.word.toLowerCase().split('');
      return targetLetters.map((ch, idx) => {
        const picked = s.input[idx];
        const displayCh = s.revealed ? ch : (picked ? picked.ch : '');
        const borderCol = s.revealed ? '#F43F5E' : '#F59E0B';
        const bgCol = s.revealed ? '#FFF1F2' : '#FFFFFF';
        const clickable = !s.locked && !s.revealed && picked;
        const slotAria = displayCh
          ? `第 ${idx + 1} 格已填字母 ${escapeHtml(displayCh)}${clickable ? '，點擊移除' : ''}`
          : `第 ${idx + 1} 個空白拼字格`;
        return `<button type="button" class="btn btn-soft" style="min-width:42px; height:48px; padding:0 8px; border-bottom:4px solid ${borderCol}; background:${bgCol}; border-radius:10px; font-size:24px; font-weight:900; color:#3B2818; box-shadow:none;" ${clickable ? `data-action="s1-unpick-slot" data-idx="${idx}"` : 'disabled'} aria-label="${slotAria}">${escapeHtml(displayCh)}</button>`;
      }).join('');
    }

    _renderSpellingTilesHtml(s) {
      return s.tiles.map((t) => `
        <button type="button" class="btn ${t.used ? 'btn-soft' : 'btn-sky'}" style="min-width:48px; height:48px; font-size:22px; text-transform:none; opacity:${t.used ? 0.35 : 1};"
          ${t.used || s.locked ? 'disabled' : ''} data-action="s1-pick-letter" data-uid="${escapeHtml(t.uid)}" aria-label="選擇字母 ${escapeHtml(t.ch)}">
          ${escapeHtml(t.ch)}
        </button>`).join('');
    }

    _renderSpellingFeedbackHtml(s) {
      return s.feedback
        ? `<div class="speech-bubble" style="border-color:${s.feedback.ok ? '#22C55E' : '#F43F5E'};">${escapeHtml(s.feedback.msg)}</div>`
        : '';
    }

    _updateSpellingBoardDom(options = {}) {
      if (typeof document === 'undefined' || !this.session || this.mode !== 'spelling') {
        this.app.render();
        return;
      }
      const s = this.session;
      const w = s.words[s.index];
      const slotsEl = document.getElementById('spelling-slots');
      const tilesEl = document.getElementById('spelling-tiles');
      if (!w || !slotsEl || !tilesEl) {
        this.app.render();
        return;
      }

      const active = document.activeElement;
      const focusAction = active && active.dataset ? active.dataset.action : null;
      const focusUid = active && active.dataset ? active.dataset.uid : null;
      const focusIdx = active && active.dataset ? active.dataset.idx : null;

      slotsEl.innerHTML = this._renderSpellingSlotsHtml(s, w);
      tilesEl.innerHTML = this._renderSpellingTilesHtml(s);
      const fbWrap = document.getElementById('spelling-feedback-wrap');
      if (fbWrap) fbWrap.innerHTML = this._renderSpellingFeedbackHtml(s);

      if (this.app && typeof this.app._persistSessionSnapshot === 'function') {
        this.app._persistSessionSnapshot(this.app.getActiveProfile());
      }

      if (options.restoreFocus !== false) {
        if (focusAction === 's1-pick-letter' && focusUid) {
          const sameTile = tilesEl.querySelector(`button[data-uid="${focusUid}"]:not([disabled])`);
          const nextTile = sameTile || tilesEl.querySelector('button[data-action="s1-pick-letter"]:not([disabled])');
          if (nextTile) nextTile.focus({ preventScroll: true });
        } else if (focusAction === 's1-unpick-slot' && focusIdx !== null) {
          const nextSlot = slotsEl.querySelector(`button[data-idx="${focusIdx}"]:not([disabled])`) ||
            slotsEl.querySelector('button[data-action="s1-unpick-slot"]:not([disabled])') ||
            tilesEl.querySelector('button[data-action="s1-pick-letter"]:not([disabled])');
          if (nextSlot) nextSlot.focus({ preventScroll: true });
        }
      }
    }

    _advanceSpellingAfterDelay(delayMs) {
      const token = this._sessionToken;
      const profile = this.app.getActiveProfile();
      setTimeout(() => {
        if (this._sessionToken !== token || !this.session || this.mode !== 'spelling') return;
        this.session.index++;
        if (this.session.index >= this.session.words.length) {
          this.session.finished = true;
          if (profile) {
            const s1 = this._ensureStage1Progress(profile);
            s1.spelling.played++;
            s1.spelling.bestScore = Math.max(
              s1.spelling.bestScore || 0,
              this.session.score
            );
            if (this.session.score >= 3) {
              const earnedStars = this.session.score === 5 ? 3 : this.session.score >= 4 ? 2 : 1;
              s1.spelling.stars = Math.max(s1.spelling.stars || 0, earnedStars);
              this.session.rewardResult = this._claimDailyReward(profile, 'stage1_spelling', 15, 1);
            } else {
              this.app.storage.save();
            }
          }
        } else {
          this._prepareSpellingQuestion();
        }
        this.app.render();
      }, delayMs);
    }

    // =========================================================================
    // Mode 2: Memory Match + Post-Match Mini Recall (stage1_memory)
    // =========================================================================
    startMemory() {
      this._sessionToken++;
      const profile = this.app.getActiveProfile();
      const picked = global.LangugooVocabDB.vocabDB.drawRandomWords({
        maxTier: (profile.flashcardProgress && profile.flashcardProgress.currentScoreTier) || 450,
        count: 6,
        tier5Unlocked: Boolean(profile.parentSettings && profile.parentSettings.tier5Unlocked)
      });

      const deck = [];
      picked.forEach((w) => {
        deck.push({ uid: `${w.id}_img`, pairId: w.id, kind: 'img', wordObj: w, matched: false });
        deck.push({ uid: `${w.id}_txt`, pairId: w.id, kind: 'txt', wordObj: w, matched: false });
      });

      this.mode = 'memory';
      this.session = {
        cards: shuffle(deck),
        openedUids: [],
        moves: 0,
        locked: false,
        finished: false,
        lastMatch: null,
        miniRecall: null,
        matchedWords: [],
        recallCorrectCount: 0,
        earnedStars: 0,
        rewardResult: null
      };
      this.app.render();
    }

    renderMemory(profile) {
      const s = this.session;
      if (!s) return this.renderHub(profile);

      if (s.finished) {
        const stars = s.earnedStars || (s.moves <= 10 ? 3 : s.moves <= 15 ? 2 : 1);
        const starsStr = '⭐'.repeat(stars);
        const matchedList = Array.isArray(s.matchedWords) && s.matchedWords.length > 0
          ? s.matchedWords
          : Array.from(new Map((s.cards || []).map((c) => [c.pairId, { word: c.wordObj.word, meaningZh: c.wordObj.meaningZh }])).values());
        const summaryTags = matchedList.map((m) =>
          `<span class="badge-tag blue" style="font-size:13px;">${escapeHtml(m.word)} ＝ ${escapeHtml(m.meaningZh)}</span>`
        ).join('');

        return `
          <div class="col" style="height:100%; justify-content:space-between;">
            ${this._renderNavHeader('<h2 style="margin:0;">🃏 卡通記憶翻牌 — 結算</h2>')}
            <div class="panel-card text-center" style="max-width:620px; width:100%; margin:auto; gap:12px;">
              <div style="font-size:50px;">🏆</div>
              <h2 style="margin:0;">記憶翻牌全數配對成功！</h2>
              <p style="font-size:19px; font-weight:800; margin:0;">總共翻牌 ${s.moves} 步 ｜ 星級評分：${starsStr} (${stars}⭐)</p>
              <div class="muted" style="font-size:13px;">評分標準：≤10 步 3⭐ ｜ ≤15 步 2⭐ ｜ ＞15 步 1⭐</div>
              <div class="row" style="justify-content:center; flex-wrap:wrap; gap:6px;">${summaryTags}</div>
              ${this._renderEndRewardBlock(profile, 'stage1_memory', true)}
              <div class="row" style="justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn btn-sky" data-action="s1-start-memory" aria-label="再玩一次卡通記憶翻牌">🔄 再玩一次</button>
                <button type="button" class="btn btn-soft" data-action="s1-back-hub" aria-label="返回階段一遊戲樂園">← 樂園</button>
                <button type="button" class="btn btn-soft" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
              </div>
            </div>
          </div>`;
      }

      const cardsHtml = s.cards.map((c) => {
        const isOpen = c.matched || s.openedUids.includes(c.uid);
        let content = '<span style="font-size:32px;">🧀</span>';
        if (isOpen) {
          content = c.kind === 'img'
            ? global.LangugooSceneIllustrator.renderWordScene(c.wordObj, profile.appearance, { width: 150, height: 94 })
            : `<div class="col" style="gap:4px; align-items:center;"><div style="font-size:20px; font-weight:900; color:#0369A1;">${escapeHtml(c.wordObj.word)}</div><div class="muted" style="font-size:12px;">🔊</div></div>`;
        }
        const cardAria = isOpen
          ? (c.kind === 'img' ? `已翻開圖片卡：${escapeHtml(c.wordObj.word)}` : `已翻開單字卡：${escapeHtml(c.wordObj.word)}`)
          : '翻開記憶卡牌';
        return `<button type="button" class="mem-card ${isOpen ? 'revealed' : ''} ${c.matched ? 'matched' : ''}" style="font-family:inherit; width:100%; color:inherit;" data-action="s1-flip-mem" data-uid="${escapeHtml(c.uid)}" aria-label="${cardAria}">${content}</button>`;
      }).join('');

      let bannerHtml = '';
      if (s.miniRecall) {
        const mr = s.miniRecall;
        if (!mr.answered) {
          const choiceBtns = mr.choices.map((ch, idx) => `
            <button type="button" class="btn btn-sky btn-sm" data-action="s1-mem-recall" data-idx="${idx}" aria-label="選擇中文意思：${escapeHtml(ch.meaningZh)}">
              ${escapeHtml(ch.meaningZh)}
            </button>`).join('');
          bannerHtml = `
            <div class="speech-bubble" style="margin:0 auto; max-width:660px; border-color:#22C55E; display:flex; align-items:center; justify-content:center; gap:10px; flex-wrap:wrap;">
              <span>🎉 配對成功！小考驗：剛剛的「<strong>${escapeHtml(mr.word)}</strong>」是什麼意思？</span>
              <span class="row" style="gap:6px;">${choiceBtns}</span>
            </div>`;
        } else {
          bannerHtml = `
            <div class="speech-bubble" style="margin:0 auto; max-width:620px; border-color:${mr.pickedCorrect ? '#22C55E' : '#F59E0B'};">
              ${mr.pickedCorrect ? '🌟 答對了！' : '💡 記起來囉：'}<strong>${escapeHtml(mr.word)}</strong> ＝ ${escapeHtml(mr.meaningZh)}
            </div>`;
        }
      } else if (s.lastMatch) {
        bannerHtml = `<div class="speech-bubble" style="margin:0 auto; border-color:#22C55E;">🎉 配對成功：<strong>${escapeHtml(s.lastMatch.word)}</strong> ＝ ${escapeHtml(s.lastMatch.meaningZh)}</div>`;
      }

      return `
        <div class="col" style="height:100%; justify-content:space-between; gap:10px;">
          ${this._renderNavHeader(
            '<h2 style="margin:0;">🃏 卡通記憶翻牌（圖畫配英文）</h2>',
            `<div class="row" style="gap:6px;"><span class="badge-tag blue">步數：${s.moves}</span><span class="badge-tag">配對前不劇透中文</span></div>`
          )}
          <div class="panel-card" style="flex:1; justify-content:center; gap:10px;">
            ${bannerHtml}
            <div class="memory-board">${cardsHtml}</div>
          </div>
        </div>`;
    }

    // =========================================================================
    // Mode 3: Math Logic with English Number Words 0..20 (stage1_math)
    // =========================================================================
    startMath() {
      this._sessionToken++;
      const items = [
        { emoji: '🍎', singular: 'apple', plural: 'apples' },
        { emoji: '🧀', singular: 'cheese slice', plural: 'cheese slices' },
        { emoji: '⭐', singular: 'star', plural: 'stars' },
        { emoji: '🍌', singular: 'banana', plural: 'bananas' }
      ];
      const questions = [];
      for (let i = 0; i < 5; i++) {
        const item = items[i % items.length];
        const isPlus = i % 2 === 0;
        let a = 2 + Math.floor(Math.random() * 8); // 2..9
        let b = 1 + Math.floor(Math.random() * 8); // 1..8
        if (!isPlus && a < b) {
          const tmp = a;
          a = b;
          b = tmp;
        }
        if (isPlus && a + b > 20) {
          b = Math.max(1, 20 - a);
        }
        const ans = isPlus ? a + b : a - b;
        const nounA = a === 1 ? item.singular : item.plural;
        const nounB = b === 1 ? item.singular : item.plural;
        const wordA = toEnglishNumber(a);
        const wordB = toEnglishNumber(b);
        const opSign = isPlus ? '+' : '-';
        const promptEn = `${wordA} ${nounA} ${opSign} ${wordB} ${nounB} = ?`;
        const speechStr = `${wordA} ${nounA} ${isPlus ? 'plus' : 'minus'} ${wordB} ${nounB} equals how many?`;

        const distractors = new Set([ans]);
        let guard = 0;
        while (distractors.size < 4 && guard < 40) {
          guard++;
          const delta = Math.floor(Math.random() * 7) - 3;
          const cand = Math.max(0, Math.min(20, ans + delta));
          distractors.add(cand);
        }
        while (distractors.size < 4) {
          distractors.add(Math.floor(Math.random() * 21));
        }

        questions.push({
          a,
          b,
          isPlus,
          ans,
          item,
          promptEn,
          speechStr,
          choices: shuffle(Array.from(distractors))
        });
      }

      this.mode = 'math';
      this.session = {
        questions,
        index: 0,
        score: 0,
        answered: false,
        selectedVal: null,
        feedback: null,
        finished: false,
        rewardResult: null
      };
      if (global.LangugooAudio && global.LangugooAudio.ttsManager) {
        global.LangugooAudio.ttsManager.speak(questions[0].speechStr);
      }
      this.app.render();
    }

    renderMath(profile) {
      const s = this.session;
      if (!s) return this.renderHub(profile);

      if (s.finished) {
        const passed = s.score >= 3;
        return `
          <div class="col" style="height:100%; justify-content:space-between;">
            ${this._renderNavHeader('<h2 style="margin:0;">🔢 英語數理邏輯 — 結算</h2>')}
            <div class="panel-card text-center" style="max-width:580px; width:100%; margin:auto; gap:14px;">
              <div style="font-size:56px;">${passed ? '🧮' : '💡'}</div>
              <h2 style="margin:0;">${passed ? '英語數理邏輯過關！' : '再挑戰一次拿獎勵！'}</h2>
              <p style="font-size:20px; font-weight:800; margin:0;">答對 ${s.score} / ${s.questions.length} 題</p>
              ${this._renderEndRewardBlock(profile, 'stage1_math', passed, '答對滿 3/5 題即可領取今日 +15 🧀 獎勵！')}
              <div class="row" style="justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn btn-leaf" data-action="s1-start-math" aria-label="再挑戰一次英語數理邏輯">🔄 再挑戰</button>
                <button type="button" class="btn btn-soft" data-action="s1-back-hub" aria-label="返回階段一遊戲樂園">← 樂園</button>
                <button type="button" class="btn btn-soft" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
              </div>
            </div>
          </div>`;
      }

      const q = s.questions[s.index];
      return `
        <div class="col" style="height:100%; justify-content:space-between; gap:10px;">
          ${this._renderNavHeader(
            `<h2 style="margin:0;">🔢 英語數理邏輯（第 ${s.index + 1} / ${s.questions.length} 題）</h2>`,
            `<div class="row" style="gap:8px;"><span class="badge-tag green">得分 ${s.score}</span><button type="button" class="btn btn-primary btn-sm" data-action="s1-speak-word" data-word="${escapeHtml(q.speechStr)}" aria-label="朗讀英文數學題目">🔊 朗讀題目</button></div>`
          )}

          <div class="panel-card text-center" style="flex:1; justify-content:center; gap:20px;">
            <div style="font-size:48px;">${q.item.emoji}</div>
            <div style="font-size:28px; font-weight:900; color:#1E293B;">${escapeHtml(q.promptEn)}</div>
            <div class="muted" style="font-size:14px;">每題限選 1 次：讀懂英文數字並選出正確答案！</div>
            <div class="row" style="justify-content:center; gap:14px; flex-wrap:wrap;">
              ${q.choices.map((c) => {
                let btnCls = 'btn-sky';
                if (s.answered) {
                  if (c === q.ans) btnCls = 'btn-leaf';
                  else if (c === s.selectedVal) btnCls = 'btn-berry';
                  else btnCls = 'btn-soft';
                }
                const wordNum = toEnglishNumber(c);
                return `<button type="button" class="btn ${btnCls} btn-lg" style="min-width:128px; text-transform:none;" ${s.answered ? 'disabled' : ''} data-action="s1-answer-math" data-val="${c}" aria-label="選擇答案 ${escapeHtml(wordNum)} (${c})">${escapeHtml(wordNum)}</button>`;
              }).join('')}
            </div>
            ${s.feedback ? `<div class="speech-bubble" style="margin:0 auto; border-color:${s.feedback.ok ? '#22C55E' : '#F43F5E'};">${escapeHtml(s.feedback.msg)}</div>` : ''}
          </div>
        </div>`;
    }

    // =========================================================================
    // Mode 4: Interactive Canvas Tracing (stage1_tracing)
    // =========================================================================
    startTracing() {
      this._sessionToken++;
      const vocabDB = global.LangugooVocabDB.vocabDB;
      const upperPick = shuffle(ALPHABET_UPPER)[0];
      const lowerPick = shuffle(ALPHABET_LOWER)[0];
      const shortWords = shuffle(
        vocabDB.queryWords({ tier: 450 }).filter((w) => /^[a-zA-Z]{2,4}$/.test(w.word))
      );
      const thirdItem = shortWords[0]
        ? { text: shortWords[0].word.toLowerCase(), label: `單字「${shortWords[0].word.toLowerCase()}」(${shortWords[0].meaningZh})`, speech: shortWords[0].word, wordObj: shortWords[0] }
        : { text: shuffle(ALPHABET_UPPER)[1], label: '大寫字母', speech: '' };

      const items = [
        { text: upperPick, label: `大寫字母 ${upperPick}`, speech: upperPick },
        { text: lowerPick, label: `小寫字母 ${lowerPick}`, speech: lowerPick },
        thirdItem
      ];
      if (!thirdItem.speech) thirdItem.speech = thirdItem.text;

      this.mode = 'tracing';
      this.session = {
        items,
        index: 0,
        userStrokes: [],
        guidePoints: [],
        strokeSteps: [],
        currentStrokeIdx: 0,
        guideBuiltFor: null,
        totalInkLength: 0,
        totalInkSamples: 0,
        onPathInkSamples: 0,
        isDrawing: false,
        demoState: null,
        feedback: null,
        finished: false,
        rewardResult: null
      };

      if (global.LangugooAudio && global.LangugooAudio.ttsManager) {
        global.LangugooAudio.ttsManager.speak(items[0].speech);
      }
      this.app.render();
    }

    _getTracingMetrics() {
      const s = this.session;
      if (!s || !s.guidePoints || s.guidePoints.length === 0) {
        return { pct: 0, onPathRatio: 0, totalInkLength: 0 };
      }
      const hitCount = s.guidePoints.reduce((acc, pt) => acc + (pt.hit ? 1 : 0), 0);
      const pct = Math.round((hitCount / s.guidePoints.length) * 100);
      const onPathRatio = s.totalInkSamples > 0 ? s.onPathInkSamples / s.totalInkSamples : 0;
      return { pct, onPathRatio, totalInkLength: s.totalInkLength };
    }

    _mapStrokeGridY(v, m) {
      if (v <= 0.5) {
        return m.ascenderY + (v / 0.5) * (m.xHeightY - m.ascenderY);
      }
      if (v <= 1.0) {
        return m.xHeightY + ((v - 0.5) / 0.5) * (m.baselineY - m.xHeightY);
      }
      return m.baselineY + ((v - 1.0) / 0.35) * (m.descenderY - m.baselineY);
    }

    _buildTracingStrokeSteps(ctx, text, width, height) {
      if (!ctx || !text) return [];
      const m = this._computeTracingMetrics(ctx, text, width, height);
      ctx.save();
      ctx.font = m.font;
      const totalW = ctx.measureText(text).width || m.fontSize * 0.7;
      let cursorX = (width - totalW) / 2;
      const steps = [];
      let strokeNum = 1;

      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const charW = ctx.measureText(ch).width || m.fontSize * 0.6;
        const padX = Math.max(4, charW * 0.08);
        const boxLeft = cursorX + padX;
        const boxW = Math.max(12, charW - padX * 2);
        cursorX += charW;

        const defs = LETTER_STROKE_DEFS[ch] || LETTER_STROKE_DEFS[ch.toUpperCase()];
        if (!defs) continue;

        for (const poly of defs) {
          const points = poly.map(([u, v]) => ({
            x: Math.round(boxLeft + u * boxW),
            y: Math.round(this._mapStrokeGridY(v, m))
          }));
          const svgPathD = points.map((pt, idx) => `${idx === 0 ? 'M' : 'L'}${pt.x} ${pt.y}`).join(' ');
          steps.push({
            strokeNum: strokeNum++,
            char: ch,
            points,
            start: points[0],
            end: points[points.length - 1],
            svgPathD,
            completed: false
          });
        }
      }
      ctx.restore();
      return steps;
    }

    _evaluateTracingStrokesOrder() {
      const s = this.session;
      if (!s || !Array.isArray(s.strokeSteps) || s.strokeSteps.length === 0) return;
      s.strokeSteps.forEach((st) => { st.completed = false; });
      let stepIdx = 0;
      for (const userStroke of s.userStrokes || []) {
        if (!userStroke || userStroke.length === 0 || stepIdx >= s.strokeSteps.length) continue;
        const step = s.strokeSteps[stepIdx];
        const stepSpan = Math.hypot(step.end.x - step.start.x, step.end.y - step.start.y);
        const isDot = step.points.length <= 2 && stepSpan < 14;
        const isClosedLoop = step.points.length >= 5 && stepSpan < 14;
        if (!isDot && userStroke.length < 2) continue;

        const uStart = userStroke[0];
        const uEnd = userStroke[userStroke.length - 1];
        const startDist = Math.hypot(uStart.x - step.start.x, uStart.y - step.start.y);
        const endDist = Math.hypot(uEnd.x - step.end.x, uEnd.y - step.end.y);

        let dirOk = true;
        if (isClosedLoop) {
          let maxSpan = 0;
          for (const pt of userStroke) {
            maxSpan = Math.max(maxSpan, Math.hypot(pt.x - uStart.x, pt.y - uStart.y));
          }
          const earlyPt = userStroke[Math.min(userStroke.length - 1, Math.max(1, Math.floor(userStroke.length * 0.25)))];
          const pNext = step.points[1] || step.end;
          const initDot = (earlyPt.x - uStart.x) * (pNext.x - step.start.x) + (earlyPt.y - uStart.y) * (pNext.y - step.start.y);
          dirOk = maxSpan >= 34 && initDot > 0;
        } else if (!isDot) {
          const ux = uEnd.x - uStart.x;
          const uy = uEnd.y - uStart.y;
          const sx = step.end.x - step.start.x;
          const sy = step.end.y - step.start.y;
          const dot = ux * sx + uy * sy;
          dirOk = dot > 0 || endDist < 38;
        }
        const nearMidOrAll = userStroke.some((pt) =>
          step.points.some((sp) => Math.hypot(pt.x - sp.x, pt.y - sp.y) <= 34)
        );
        if (startDist <= 46 && dirOk && nearMidOrAll) {
          step.completed = true;
          stepIdx++;
        }
      }
      s.currentStrokeIdx = stepIdx;
    }

    _startTracingDemo() {
      if (typeof window === 'undefined' || !this.session || this.mode !== 'tracing') return;
      const s = this.session;
      if (!s.strokeSteps || s.strokeSteps.length === 0) return;
      const token = this._sessionToken;
      if (s.demoTimer) {
        clearInterval(s.demoTimer);
        s.demoTimer = null;
      }
      s.demoState = { stepIdx: 0, progress: 0 };
      const tickMs = 35;
      s.demoTimer = setInterval(() => {
        if (this._sessionToken !== token || !this.session || this.mode !== 'tracing' || !this.session.demoState) {
          if (s.demoTimer) clearInterval(s.demoTimer);
          return;
        }
        const canvas = document.getElementById('tracing-canvas');
        const item = this.session.items[this.session.index];
        if (!canvas || !item) {
          clearInterval(s.demoTimer);
          s.demoTimer = null;
          this.session.demoState = null;
          return;
        }
        this.session.demoState.progress += 0.085;
        if (this.session.demoState.progress >= 1.0) {
          this.session.demoState.stepIdx += 1;
          this.session.demoState.progress = 0;
          if (this.session.demoState.stepIdx >= this.session.strokeSteps.length) {
            clearInterval(s.demoTimer);
            s.demoTimer = null;
            this.session.demoState = null;
          }
        }
        this._drawTracingCanvas(canvas, item.text);
      }, tickMs);
    }

    renderTracing(profile) {
      const s = this.session;
      if (!s) return this.renderHub(profile);

      if (s.finished) {
        const tracedList = s.items.map((it) => it.text).join(' · ');
        return `
          <div class="col" style="height:100%; justify-content:space-between;">
            ${this._renderNavHeader('<h2 style="margin:0;">✍️ 英文字母與單字描紅練習 — 結算</h2>')}
            <div class="panel-card text-center" style="max-width:580px; width:100%; margin:auto; gap:14px;">
              <div style="font-size:56px;">✍️</div>
              <h2 style="margin:0;">描紅練習大成功！</h2>
              <p style="font-size:18px; font-weight:800; margin:0;">今日完成描紅：${escapeHtml(tracedList)}</p>
              ${this._renderEndRewardBlock(profile, 'stage1_tracing', true)}
              <div class="row" style="justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" style="background:#8B5CF6; border-color:#7C3AED;" data-action="s1-start-tracing" aria-label="再練習 3 個英文字母與單字描紅">🔄 再練 3 個字</button>
                <button type="button" class="btn btn-soft" data-action="s1-back-hub" aria-label="返回階段一遊戲樂園">← 樂園</button>
                <button type="button" class="btn btn-soft" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
              </div>
            </div>
          </div>`;
      }

      const item = s.items[s.index];
      const metrics = this._getTracingMetrics();
      const totalStrokes = (s.strokeSteps && s.strokeSteps.length) || 0;
      const doneStrokes = Math.min(totalStrokes, s.currentStrokeIdx || 0);
      const strokeTagText = totalStrokes > 0 ? `筆順 ${doneStrokes}/${totalStrokes} 筆` : '筆順導引';

      return `
        <div class="col s1-tracing-shell" style="height:100%; justify-content:space-between; gap:10px;">
          ${this._renderNavHeader(
            `<h2 style="margin:0; font-size:20px;">✍️ 筆順描紅練習 · 第 ${s.index + 1}/${s.items.length} 字</h2>`,
            `<div class="row" style="gap:6px; flex-wrap:wrap;"><span class="badge-tag purple">${escapeHtml(item.label)}</span><button type="button" class="btn btn-primary btn-sm" data-action="s1-speak-word" data-word="${escapeHtml(item.speech)}" aria-label="朗讀目前描紅字 ${escapeHtml(item.speech)}">🔊 發音</button></div>`
          )}

          <div class="panel-card tracing-layout s1-tracing-card" style="flex:1; align-items:center; justify-content:space-around; gap:10px;">
            <div class="col" style="align-items:center; width:100%; gap:6px;">
              <div class="row-between" style="width:100%; max-width:560px; flex-wrap:wrap; gap:6px;">
                <span class="s1-tracing-guide-text" style="font-weight:800; font-size:14px;">從綠色數字起筆點依序沿虛線描畫「${escapeHtml(item.text)}」</span>
                <div class="row" style="gap:6px;">
                  <span id="tracing-stroke-label" class="badge-tag green">${strokeTagText}</span>
                  <span id="tracing-coverage-label" class="badge-tag blue">描寫進度：${metrics.pct}%</span>
                </div>
              </div>
              <div class="progress-track" style="max-width:560px;">
                <div id="tracing-coverage-fill" class="progress-fill" style="width:${metrics.pct}%;"></div>
              </div>
            </div>

            <div class="s1-tracing-canvas-wrap" style="background:#FFFDF7; border:3px solid #CBD5E1; border-radius:20px; padding:8px; max-width:100%; box-shadow:inset 0 2px 8px rgba(0,0,0,0.04);">
              <canvas id="tracing-canvas" width="560" height="250" aria-label="英文字母與單字描紅畫布：${escapeHtml(item.text)}" style="display:block; max-width:100%; height:auto; touch-action:none; cursor:crosshair; border-radius:14px;"></canvas>
            </div>

            <div id="tracing-feedback-wrap">${s.feedback ? `<div class="speech-bubble" style="border-color:${s.feedback.ok ? '#22C55E' : '#F43F5E'};">${escapeHtml(s.feedback.msg)}</div>` : ''}</div>

            <div class="row s1-sticky-actions" style="flex-wrap:wrap; justify-content:center;">
              <button type="button" class="btn btn-sky btn-sm" data-action="s1-tracing-demo" aria-label="播放標準筆順動畫示範">▶️ 筆順示範</button>
              <button type="button" class="btn btn-soft" data-action="s1-tracing-clear" aria-label="清除畫布重新描紅">🧹 清除重寫</button>
              <button type="button" id="tracing-complete-btn" class="btn btn-leaf" data-action="s1-tracing-submit" aria-label="完成目前字母或單字描紅">✅ 完成描紅</button>
            </div>
          </div>
        </div>`;
    }

    afterRender() {
      if (this.mode !== 'tracing' || !this.session || this.session.finished) return;
      if (typeof document === 'undefined') return;
      const canvas = document.getElementById('tracing-canvas');
      if (!canvas || typeof canvas.getContext !== 'function') return;

      const s = this.session;
      const item = s.items[s.index];
      if (!item) return;

      if (s.guideBuiltFor !== `${s.index}_${item.text}`) {
        s.guideBuiltFor = `${s.index}_${item.text}`;
        s.guidePoints = this._buildTracingGuidePoints(item.text, canvas.width, canvas.height);
        const ctx = canvas.getContext('2d');
        s.strokeSteps = this._buildTracingStrokeSteps(ctx, item.text, canvas.width, canvas.height);
        s.currentStrokeIdx = 0;
        this._recomputeTracingCoverage();
        this._evaluateTracingStrokesOrder();
        this._updateTracingDomProgress();
      }

      this._drawTracingCanvas(canvas, item.text);
      this._bindTracingPointerEvents(canvas, item.text);
    }

    _computeTracingMetrics(ctx, text, width, height) {
      const fontFamily = '"Andika", "Century Gothic", "Comic Sans MS", "Quicksand", "Nunito", Arial, "PingFang TC", sans-serif';
      const fontWeight = '800';
      const topPad = 14;
      const bottomPad = 12;
      const probeSize = 100;
      const ascSample = 'HbdflkhiQ';
      const descSample = 'gjpqy';

      const measureMaxAscent = () => {
        let maxAsc = 0;
        for (const ch of ascSample) {
          const m = ctx.measureText(ch);
          if (m.actualBoundingBoxAscent && m.actualBoundingBoxAscent > maxAsc) {
            maxAsc = m.actualBoundingBoxAscent;
          }
        }
        return maxAsc;
      };

      const measureMaxDescent = () => {
        let maxDesc = 0;
        for (const ch of descSample) {
          const m = ctx.measureText(ch);
          if (m.actualBoundingBoxDescent && m.actualBoundingBoxDescent > maxDesc) {
            maxDesc = m.actualBoundingBoxDescent;
          }
        }
        return maxDesc;
      };

      ctx.save();
      ctx.textBaseline = 'alphabetic';
      ctx.font = `${fontWeight} ${probeSize}px ${fontFamily}`;

      const probeAsc = measureMaxAscent() || probeSize * 0.76;
      const probeDesc = measureMaxDescent() || probeSize * 0.22;
      const probeTotalHeight = probeAsc + probeDesc;
      const desiredTotalHeight = Math.max(80, height - topPad - bottomPad - 24);
      let fontSize = (desiredTotalHeight / probeTotalHeight) * probeSize;

      // Fit long words comfortably within horizontal margins
      const maxTextWidth = Math.max(80, width - 64);
      const probeTextWidth = ctx.measureText(text).width || 1;
      const estimatedWidth = probeTextWidth * (fontSize / probeSize);
      if (estimatedWidth > maxTextWidth) {
        fontSize = fontSize * (maxTextWidth / estimatedWidth);
      }
      fontSize = Math.max(48, Math.round(fontSize));

      // Re-measure at final fontSize for pixel-accurate four-line grid anchors
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      const maxAscent = measureMaxAscent() || fontSize * 0.76;
      const xMetrics = ctx.measureText('x');
      const xAscent = xMetrics.actualBoundingBoxAscent || fontSize * 0.52;
      const maxDescent = measureMaxDescent() || fontSize * 0.22;

      // Vertically center the ascender..descender box inside the canvas
      const boxHeight = maxAscent + maxDescent;
      const topY = Math.max(topPad, Math.round((height - boxHeight) / 2));
      const ascenderY = topY;
      const baselineY = Math.round(ascenderY + maxAscent);
      const xHeightY = Math.round(baselineY - xAscent);
      const descenderY = Math.min(height - bottomPad, Math.round(baselineY + maxDescent));
      ctx.restore();

      return {
        font: `${fontWeight} ${fontSize}px ${fontFamily}`,
        fontSize,
        ascenderY,
        xHeightY,
        baselineY,
        descenderY
      };
    }

    _buildTracingGuidePoints(text, width, height) {
      if (typeof document === 'undefined') return [];
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');
      if (!octx) return [];

      const m = this._computeTracingMetrics(octx, text, width, height);
      octx.font = m.font;
      octx.textAlign = 'center';
      octx.textBaseline = 'alphabetic';
      octx.fillStyle = '#000000';
      octx.fillText(text, width / 2, m.baselineY);

      const img = octx.getImageData(0, 0, width, height).data;
      const pts = [];
      const step = 10;
      for (let y = 6; y < height - 6; y += step) {
        for (let x = 6; x < width - 6; x += step) {
          if (img[(y * width + x) * 4 + 3] > 80) {
            pts.push({ x, y, hit: false });
          }
        }
      }
      return pts;
    }

    _drawTracingCanvas(canvas, text) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const m = this._computeTracingMetrics(ctx, text, w, h);

      ctx.clearRect(0, 0, w, h);

      // Background writing paper
      ctx.fillStyle = '#FFFDF9';
      ctx.fillRect(0, 0, w, h);

      // Four-line three-space English handwriting guide grid (四線三格)
      ctx.save();
      const padX = 20;
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([]);
      [m.ascenderY, m.descenderY].forEach((lineY) => {
        ctx.beginPath();
        ctx.moveTo(padX, lineY + 0.5);
        ctx.lineTo(w - padX, lineY + 0.5);
        ctx.stroke();
      });

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(padX, m.xHeightY + 0.5);
      ctx.lineTo(w - padX, m.xHeightY + 0.5);
      ctx.stroke();

      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(padX, m.baselineY + 0.5);
      ctx.lineTo(w - padX, m.baselineY + 0.5);
      ctx.stroke();
      ctx.restore();

      // Dotted guide letter/word layer aligned to baseline
      ctx.save();
      ctx.font = m.font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.fillText(text, w / 2, m.baselineY);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#64748B';
      ctx.setLineDash([7, 7]);
      ctx.strokeText(text, w / 2, m.baselineY);
      ctx.restore();

      const s = this.session;
      // Stroke-order centerline overlay (completed + active stroke start dot & direction arrow)
      if (s && Array.isArray(s.strokeSteps) && s.strokeSteps.length > 0) {
        const curIdx = s.currentStrokeIdx || 0;
        ctx.save();
        for (let idx = 0; idx < s.strokeSteps.length; idx++) {
          const step = s.strokeSteps[idx];
          if (!step.points || step.points.length < 2) continue;
          if (step.completed) {
            ctx.strokeStyle = 'rgba(34, 197, 94, 0.35)';
            ctx.lineWidth = 6;
            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.moveTo(step.points[0].x, step.points[0].y);
            for (let p = 1; p < step.points.length; p++) ctx.lineTo(step.points[p].x, step.points[p].y);
            ctx.stroke();
          } else if (idx === curIdx) {
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.72)';
            ctx.lineWidth = 3;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.moveTo(step.points[0].x, step.points[0].y);
            for (let p = 1; p < step.points.length; p++) ctx.lineTo(step.points[p].x, step.points[p].y);
            ctx.stroke();

            // Direction arrowhead (for closed loops, place along initial arc so start-circle doesn't cover it)
            const isClosedLoop = Math.hypot(step.end.x - step.start.x, step.end.y - step.start.y) < 14 && step.points.length >= 3;
            const arrowTip = isClosedLoop
              ? {
                  x: step.points[0].x + (step.points[1].x - step.points[0].x) * 0.72,
                  y: step.points[0].y + (step.points[1].y - step.points[0].y) * 0.72
                }
              : step.points[step.points.length - 1];
            const arrowFrom = isClosedLoop
              ? step.points[0]
              : step.points[step.points.length - 2];
            const ang = Math.atan2(arrowTip.y - arrowFrom.y, arrowTip.x - arrowFrom.x);
            if (Math.hypot(arrowTip.x - arrowFrom.x, arrowTip.y - arrowFrom.y) > 4) {
              ctx.setLineDash([]);
              ctx.fillStyle = '#10B981';
              ctx.beginPath();
              ctx.moveTo(arrowTip.x, arrowTip.y);
              ctx.lineTo(arrowTip.x - 10 * Math.cos(ang - 0.5), arrowTip.y - 10 * Math.sin(ang - 0.5));
              ctx.lineTo(arrowTip.x - 10 * Math.cos(ang + 0.5), arrowTip.y - 10 * Math.sin(ang + 0.5));
              ctx.closePath();
              ctx.fill();
            }

            // Start-point glowing halo & stroke number
            ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
            ctx.beginPath();
            ctx.arc(step.start.x, step.start.y, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#10B981';
            ctx.beginPath();
            ctx.arc(step.start.x, step.start.y, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 11px Nunito, Arial, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(step.strokeNum), step.start.x, step.start.y + 0.5);
          }
        }
        ctx.restore();
      }

      // User ink layer
      if (s && s.userStrokes) {
        ctx.save();
        ctx.strokeStyle = '#0EA5E9';
        ctx.fillStyle = '#0EA5E9';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.setLineDash([]);

        for (const stroke of s.userStrokes) {
          if (!stroke || stroke.length === 0) continue;
          if (stroke.length === 1) {
            ctx.beginPath();
            ctx.arc(stroke[0].x, stroke[0].y, 7, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }
          ctx.beginPath();
          ctx.moveTo(stroke[0].x, stroke[0].y);
          for (let i = 1; i < stroke.length; i++) {
            ctx.lineTo(stroke[i].x, stroke[i].y);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // Animated stroke demo layer (if running)
      if (s && s.demoState && s.strokeSteps && s.strokeSteps[s.demoState.stepIdx]) {
        const dStep = s.strokeSteps[s.demoState.stepIdx];
        const pts = dStep.points;
        if (pts && pts.length >= 2) {
          const segCount = pts.length - 1;
          const totalProg = s.demoState.progress * segCount;
          const segIdx = Math.min(segCount - 1, Math.floor(totalProg));
          const segT = totalProg - segIdx;
          const cx = pts[segIdx].x + (pts[segIdx + 1].x - pts[segIdx].x) * segT;
          const cy = pts[segIdx].y + (pts[segIdx + 1].y - pts[segIdx].y) * segT;
          ctx.save();
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 8;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k <= segIdx; k++) ctx.lineTo(pts[k].x, pts[k].y);
          ctx.lineTo(cx, cy);
          ctx.stroke();
          ctx.fillStyle = '#EF4444';
          ctx.beginPath();
          ctx.arc(cx, cy, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    _recordInkSegment(p0, p1) {
      const s = this.session;
      if (!s || !s.guidePoints) return;
      const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);
      s.totalInkLength += dist;
      const steps = Math.max(1, Math.ceil(dist / 6));
      const hitSq = 26 * 26;
      const onPathSq = 36 * 36;

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const px = p0.x + (p1.x - p0.x) * t;
        const py = p0.y + (p1.y - p0.y) * t;
        let nearGuide = false;
        for (let g = 0; g < s.guidePoints.length; g++) {
          const gp = s.guidePoints[g];
          const dx = px - gp.x;
          const dy = py - gp.y;
          const d2 = dx * dx + dy * dy;
          if (d2 <= hitSq) gp.hit = true;
          if (d2 <= onPathSq) nearGuide = true;
        }
        s.totalInkSamples++;
        if (nearGuide) s.onPathInkSamples++;
      }
    }

    _recomputeTracingCoverage() {
      const s = this.session;
      if (!s || !s.guidePoints) return;
      s.guidePoints.forEach((gp) => { gp.hit = false; });
      s.totalInkLength = 0;
      s.totalInkSamples = 0;
      s.onPathInkSamples = 0;
      for (const stroke of s.userStrokes || []) {
        for (let i = 1; i < stroke.length; i++) {
          this._recordInkSegment(stroke[i - 1], stroke[i]);
        }
      }
    }

    _updateTracingDomProgress() {
      if (typeof document === 'undefined') return;
      const metrics = this._getTracingMetrics();
      const label = document.getElementById('tracing-coverage-label');
      const fill = document.getElementById('tracing-coverage-fill');
      const strokeLbl = document.getElementById('tracing-stroke-label');
      if (label) label.textContent = `描寫進度：${metrics.pct}%`;
      if (fill) fill.style.width = `${metrics.pct}%`;
      if (strokeLbl && this.session && Array.isArray(this.session.strokeSteps)) {
        const total = this.session.strokeSteps.length;
        const done = Math.min(total, this.session.currentStrokeIdx || 0);
        strokeLbl.textContent = `筆順 ${done}/${total} 筆`;
      }
    }

    _bindTracingPointerEvents(canvas, text) {
      const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / (rect.width || canvas.width);
        const scaleY = canvas.height / (rect.height || canvas.height);
        return {
          x: (e.clientX - rect.left) * scaleX,
          y: (e.clientY - rect.top) * scaleY
        };
      };

      canvas.onpointerdown = (e) => {
        if (!this.session || this.mode !== 'tracing') return;
        e.preventDefault();
        if (this.session.demoTimer) {
          clearInterval(this.session.demoTimer);
          this.session.demoTimer = null;
          this.session.demoState = null;
        }
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(e.pointerId); } catch (_err) {}
        }
        const pos = getPos(e);
        this.session.isDrawing = true;
        this.session.userStrokes.push([pos]);

        const steps = this.session.strokeSteps || [];
        const curStep = steps[this.session.currentStrokeIdx || 0];
        const fbWrap = document.getElementById('tracing-feedback-wrap');
        if (curStep && Math.hypot(pos.x - curStep.start.x, pos.y - curStep.start.y) > 48) {
          this.session.feedback = {
            ok: false,
            msg: `💡 小提示：第 ${curStep.strokeNum} 筆建議從綠色圓點 ${curStep.strokeNum} 起筆喔！`
          };
          if (fbWrap) fbWrap.innerHTML = `<div class="speech-bubble" style="border-color:#F59E0B;">${escapeHtml(this.session.feedback.msg)}</div>`;
        } else {
          this.session.feedback = null;
          if (fbWrap) fbWrap.innerHTML = '';
        }
      };

      canvas.onpointermove = (e) => {
        if (!this.session || !this.session.isDrawing || this.mode !== 'tracing') return;
        e.preventDefault();
        const stroke = this.session.userStrokes[this.session.userStrokes.length - 1];
        if (!stroke) return;
        const pos = getPos(e);
        const prev = stroke[stroke.length - 1];
        if (Math.hypot(pos.x - prev.x, pos.y - prev.y) < 2) return;
        stroke.push(pos);
        this._recordInkSegment(prev, pos);
        this._drawTracingCanvas(canvas, text);
        this._updateTracingDomProgress();
      };

      const stopDraw = () => {
        if (!this.session) return;
        this.session.isDrawing = false;
        const prevDone = this.session.currentStrokeIdx || 0;
        this._evaluateTracingStrokesOrder();
        if ((this.session.currentStrokeIdx || 0) > prevDone && global.LangugooAudio && global.LangugooAudio.audioSynth) {
          global.LangugooAudio.audioSynth.playClick();
        }
        this._drawTracingCanvas(canvas, text);
        this._updateTracingDomProgress();
      };
      canvas.onpointerup = stopDraw;
      canvas.onpointercancel = stopDraw;
    }

    // =========================================================================
    // Mode 5: 2-Player Split-Screen Simultaneous Battle (stage1_battle2p)
    // =========================================================================
    startBattle2P() {
      this._sessionToken++;
      const profile = this.app.getActiveProfile();
      const vocabDB = global.LangugooVocabDB.vocabDB;
      const maxTier = (profile.flashcardProgress && profile.flashcardProgress.currentScoreTier) || 450;
      const tier5Unlocked = Boolean(profile.parentSettings && profile.parentSettings.tier5Unlocked);

      let pool = vocabDB.drawRandomWords({ maxTier, count: 20, tier5Unlocked });
      if (pool.length < 8) {
        const extra = vocabDB.drawRandomWords({ tier: 450, count: 15, tier5Unlocked })
          .filter((w) => !pool.some((p) => p.id === w.id));
        pool = pool.concat(extra);
      }

      const targets = pool.slice(0, 5);
      const rounds = targets.map((target) => {
        const distractors = shuffle(pool.filter((w) => w.id !== target.id)).slice(0, 2);
        return {
          target,
          choices: shuffle([target, ...distractors])
        };
      });

      this.mode = 'battle2p';
      this.session = {
        rounds,
        index: 0,
        p1Score: 0,
        p2Score: 0,
        combo: 0,
        p1LockedUntil: 0,
        p2LockedUntil: 0,
        readyCountdown: 0,
        roundResolved: false,
        roundWinnerMsg: '',
        finished: false,
        rewardResult: null
      };
      if (rounds[0] && global.LangugooAudio && global.LangugooAudio.ttsManager) {
        global.LangugooAudio.ttsManager.speak(rounds[0].target.word);
      }
      this.app.render();
    }

    _startBattleCountdown() {
      const s = this.session;
      if (!s || this.mode !== 'battle2p' || s.finished || s.roundResolved) return;
      const token = ++this._sessionToken;
      s.readyCountdown = 3;
      s.p1LockedUntil = 0;
      s.p2LockedUntil = 0;
      if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
        global.LangugooAudio.audioSynth.playTone(440, 0.08, { type: 'sine', volume: 0.07 });
      }
      this.app.render();

      const step = () => {
        setTimeout(() => {
          if (this._sessionToken !== token || !this.session || this.mode !== 'battle2p' || this.session.finished) return;
          this.session.readyCountdown = Math.max(0, (this.session.readyCountdown || 0) - 1);
          if (this.session.readyCountdown > 0) {
            if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
              global.LangugooAudio.audioSynth.playTone(440, 0.08, { type: 'sine', volume: 0.07 });
            }
            this.app.render();
            step();
          } else {
            if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
              global.LangugooAudio.audioSynth.playTone(880, 0.14, { type: 'triangle', volume: 0.09 });
            }
            const r = this.session.rounds[this.session.index];
            if (r && global.LangugooAudio && global.LangugooAudio.ttsManager) {
              global.LangugooAudio.ttsManager.speak(r.target.word);
            }
            this.app.render();
          }
        }, 550);
      };
      step();
    }

    renderBattle2P(profile) {
      const s = this.session;
      if (!s) return this.renderHub(profile);

      if (s.finished) {
        const winnerBanner = s.p1Score > s.p2Score
          ? '🏆 1P 藍隊獲勝！'
          : s.p2Score > s.p1Score
            ? '🏆 2P 紅隊獲勝！'
            : '🤝 雙人平手，都是英語高手！';
        return `
          <div class="col" style="height:100%; justify-content:space-between;">
            ${this._renderNavHeader('<h2 style="margin:0;">⚔️ 雙人同螢幕對戰 — 結算</h2>')}
            <div class="panel-card text-center" style="max-width:580px; width:100%; margin:auto; gap:14px;">
              <div style="font-size:56px;">⚔️</div>
              <h2 style="margin:0;">${winnerBanner}</h2>
              <p style="font-size:22px; font-weight:900; margin:0;">1P 藍隊 ${s.p1Score} 分 ： ${s.p2Score} 分 2P 紅隊</p>
              ${this._renderEndRewardBlock(profile, 'stage1_battle2p', true)}
              <div class="row" style="justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn btn-berry" data-action="s1-start-battle2p" aria-label="再戰一場雙人對戰">🔄 再戰一場</button>
                <button type="button" class="btn btn-soft" data-action="s1-back-hub" aria-label="返回階段一遊戲樂園">← 樂園</button>
                <button type="button" class="btn btn-soft" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
              </div>
            </div>
          </div>`;
      }

      const r = s.rounds[s.index];
      const now = Date.now();
      const countdownActive = Number(s.readyCountdown) > 0;
      const p1Locked = now < s.p1LockedUntil;
      const p2Locked = now < s.p2LockedUntil;
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(r.target, profile.appearance, { width: 226, height: 142 });

      const p1Keys = ['1 / A', '2 / S', '3 / D'];
      const p2Keys = ['7 / J', '8 / K', '9 / L'];

      const renderPlayerButtons = (playerNum, keys, isLocked, btnClass) => {
        const teamLabel = playerNum === 1 ? '1P 藍隊' : '2P 紅隊';
        return r.choices.map((ch, idx) => `
          <button type="button" class="btn ${isLocked || countdownActive ? 'btn-soft' : btnClass}" style="width:100%; justify-content:space-between; text-transform:none;"
            ${isLocked || countdownActive || s.roundResolved ? 'disabled' : ''}
            data-action="s1-battle-pick" data-player="${playerNum}" data-idx="${idx}"
            aria-label="${teamLabel}選擇 ${escapeHtml(ch.word)}，快捷鍵 ${keys[idx]}">
            <span class="badge-tag gray" style="font-size:11px;">[${keys[idx]}]</span>
            <span style="font-size:18px; font-weight:900;">${escapeHtml(ch.word)}</span>
            <span style="width:28px;"></span>
          </button>`).join('');
      };

      const syncBanner = countdownActive
        ? `<div class="badge-tag" style="background:#FEF08A; color:#92400E; font-size:14px; padding:5px 12px;">⏳ 同步預備倒數：${s.readyCountdown}</div>`
        : `<div class="badge-tag green" style="font-size:14px; padding:5px 12px;">⚔️ 同步搶答！</div>`;

      return `
        <div class="col" style="height:100%; justify-content:space-between; gap:10px;">
          ${this._renderNavHeader(
            `<h2 style="margin:0;">⚔️ 雙人同螢幕搶答（第 ${s.index + 1} / ${s.rounds.length} 回合）</h2>`,
            `<div class="row" style="gap:8px;"><span class="badge-tag blue">1P: ${s.p1Score}</span><span class="badge-tag" style="background:#FFE4E6; color:#9F1239;">2P: ${s.p2Score}</span></div>`
          )}

          <div class="battle-grid" style="flex:1; align-items:stretch;">
            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#EFF6FF,#FFFFFF); border-color:#93C5FD;">
              <div class="row-between">
                <strong style="font-size:18px; color:#1D4ED8;">🔵 1P 藍隊</strong>
                <span class="badge-tag blue">得分：${s.p1Score}</span>
              </div>
              ${p1Locked ? '<div class="badge-tag" style="background:#FFE4E6; color:#BE123C; text-align:center;">🔒 答錯鎖定 1.5 秒！</div>' : '<div class="muted" style="font-size:12px;">鍵盤 1/2/3 或 A/S/D 或點擊</div>'}
              <div class="col" style="gap:10px;">
                ${renderPlayerButtons(1, p1Keys, p1Locked, 'btn-sky')}
              </div>
            </div>

            <div class="panel-card text-center" style="justify-content:space-around; align-items:center; background:linear-gradient(180deg,#FFFDF7,#FEF3C7); gap:8px;">
              ${syncBanner}
              <div>${sceneSvg}</div>
              <div class="row" style="flex-wrap:wrap; justify-content:center; gap:6px;">
                <button type="button" class="btn btn-primary btn-sm" data-action="s1-battle-sync-play" aria-label="同步播放題目單字 ${escapeHtml(r.target.word)}">🔊 同步播音</button>
                <button type="button" class="btn btn-sky btn-sm" data-action="s1-speak-slow" data-word="${escapeHtml(r.target.word)}" aria-label="慢速播放題目單字 ${escapeHtml(r.target.word)}">🐢 慢速</button>
                <button type="button" class="btn btn-soft btn-sm" data-action="s1-battle-countdown" ${s.roundResolved || countdownActive ? 'disabled' : ''} aria-label="啟動 3 2 1 同步倒數搶答">⏱️ 3-2-1 倒數</button>
              </div>
              ${s.roundWinnerMsg
                ? `<div class="speech-bubble" style="border-color:#22C55E;">${escapeHtml(s.roundWinnerMsg)}</div>`
                : '<div class="muted" style="font-size:12px;">聽聲音＋看插畫，雙方同步搶先選出正確單字！</div>'}
            </div>

            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#FFF1F2,#FFFFFF); border-color:#FDA4AF;">
              <div class="row-between">
                <strong style="font-size:18px; color:#BE123C;">🔴 2P 紅隊</strong>
                <span class="badge-tag" style="background:#FFE4E6; color:#9F1239;">得分：${s.p2Score}</span>
              </div>
              ${p2Locked ? '<div class="badge-tag" style="background:#FFE4E6; color:#BE123C; text-align:center;">🔒 答錯鎖定 1.5 秒！</div>' : '<div class="muted" style="font-size:12px;">鍵盤 7/8/9 或 J/K/L 或點擊</div>'}
              <div class="col" style="gap:10px;">
                ${renderPlayerButtons(2, p2Keys, p2Locked, 'btn-berry')}
              </div>
            </div>
          </div>
        </div>`;
    }

    _handleBattlePick(playerNum, idx) {
      const s = this.session;
      const profile = this.app.getActiveProfile();
      if (!s || !profile || s.finished || s.roundResolved || Number(s.readyCountdown) > 0) return;
      const now = Date.now();
      if (playerNum === 1 && now < s.p1LockedUntil) return;
      if (playerNum === 2 && now < s.p2LockedUntil) return;

      const r = s.rounds[s.index];
      const chosen = r && r.choices[idx];
      if (!chosen) return;

      const s1 = this._ensureStage1Progress(profile);

      if (chosen.id === r.target.id) {
        s.roundResolved = true;
        if (playerNum === 1) s.p1Score++;
        else s.p2Score++;
        s.combo++;
        if (profile.economy) {
          profile.economy.comboBest = Math.max(profile.economy.comboBest || 0, s.combo);
        }
        this._recordGameAnalytics(profile, r.target, true);
        if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
          global.LangugooAudio.audioSynth.playCombo(s.combo);
        }
        s.roundWinnerMsg = `⚡ ${playerNum}P 搶答成功！就是 "${r.target.word}"（${r.target.meaningZh}）！`;
        this.app.render();

        const token = this._sessionToken;
        setTimeout(() => {
          if (this._sessionToken !== token || !this.session || this.mode !== 'battle2p') return;
          s.index++;
          if (s.index >= s.rounds.length) {
            s.finished = true;
            s1.battle2p.played++;
            if (s.p1Score > s.p2Score) s1.battle2p.p1Wins++;
            else if (s.p2Score > s.p1Score) s1.battle2p.p2Wins++;
            if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
              global.LangugooAudio.audioSynth.playVictory();
            }
            s.rewardResult = this._claimDailyReward(profile, 'stage1_battle2p', 15, 1);
          } else {
            s.roundResolved = false;
            s.roundWinnerMsg = '';
            s.p1LockedUntil = 0;
            s.p2LockedUntil = 0;
            s.readyCountdown = 0;
            if (global.LangugooAudio && global.LangugooAudio.ttsManager) {
              global.LangugooAudio.ttsManager.speak(s.rounds[s.index].target.word);
            }
          }
          this.app.render();
        }, 1000);
      } else {
        s.combo = 0;
        if (playerNum === 1) s.p1LockedUntil = now + 1500;
        else s.p2LockedUntil = now + 1500;
        this._recordGameAnalytics(profile, r.target, false);
        if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
          global.LangugooAudio.audioSynth.playWrong();
        }
        this.app.render();

        const token = this._sessionToken;
        setTimeout(() => {
          if (this._sessionToken !== token || !this.session || this.mode !== 'battle2p' || this.session.finished) return;
          this.app.render();
        }, 1520);
      }
    }

    // =========================================================================
    // Mode 6: Sentence Listening -> Cartoon Scene Selection (stage1_listening)
    // =========================================================================
    startListening() {
      this._sessionToken++;
      const profile = this.app.getActiveProfile();
      const vocabDB = global.LangugooVocabDB.vocabDB;
      const maxTier = (profile.flashcardProgress && profile.flashcardProgress.currentScoreTier) || 450;
      const tier5Unlocked = Boolean(profile.parentSettings && profile.parentSettings.tier5Unlocked);

      let targets = vocabDB.drawRandomWords({
        maxTier,
        count: 5,
        tier5Unlocked
      }).filter((w) => w && w.exampleEn && w.exampleZh);

      if (targets.length < 5) {
        const extra = vocabDB.drawRandomWords({
          tier: 450,
          count: 10,
          excludeIds: targets.map((t) => t.id),
          tier5Unlocked
        }).filter((w) => w && w.exampleEn && w.exampleZh);
        targets = targets.concat(extra).slice(0, 5);
      }

      const questions = targets.map((target) => {
        const sameTierPool = vocabDB.queryWords({
          tier: target.scoreTier,
          tier5Unlocked
        }).filter((w) => w.id !== target.id && w.word.toLowerCase() !== target.word.toLowerCase());

        let distractors = shuffle(sameTierPool).slice(0, 3);
        if (distractors.length < 3) {
          const fallbackPool = vocabDB.queryWords({ maxTier, tier5Unlocked })
            .filter((w) => w.id !== target.id && !distractors.some((d) => d.id === w.id));
          distractors = distractors.concat(shuffle(fallbackPool)).slice(0, 3);
        }
        return {
          target,
          choices: shuffle([target, ...distractors.slice(0, 3)])
        };
      });

      this.mode = 'listening';
      this.session = {
        questions,
        index: 0,
        score: 0,
        answered: false,
        selectedId: null,
        feedback: null,
        finished: false,
        rewardResult: null
      };

      if (questions[0] && global.LangugooAudio && global.LangugooAudio.ttsManager) {
        global.LangugooAudio.ttsManager.speak(questions[0].target.exampleEn);
      }
      this.app.render();
    }

    renderListening(profile) {
      const s = this.session;
      if (!s) return this.renderHub(profile);

      if (s.finished) {
        const passed = s.score >= 3;
        return `
          <div class="col" style="height:100%; justify-content:space-between;">
            ${this._renderNavHeader('<h2 style="margin:0;">🎧 聽句選圖挑戰 — 結算</h2>')}
            <div class="panel-card text-center" style="max-width:580px; width:100%; margin:auto; gap:14px;">
              <div style="font-size:56px;">${passed ? '🎧' : '💡'}</div>
              <h2 style="margin:0;">${passed ? '聽句選圖挑戰過關！' : '差一點點就過關囉！'}</h2>
              <p style="font-size:20px; font-weight:800; margin:0;">答對 ${s.score} / ${s.questions.length} 題</p>
              ${this._renderEndRewardBlock(profile, 'stage1_listening', passed, '答對滿 3/5 題即可領取今日 +15 🧀 獎勵，再試一次吧！')}
              <div class="row" style="justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn btn-sky" style="background:#0D9488; border-color:#0F766E;" data-action="s1-start-listening" aria-label="再玩一輪聽句選圖">🔄 再玩一輪</button>
                <button type="button" class="btn btn-soft" data-action="s1-back-hub" aria-label="返回階段一遊戲樂園">← 樂園</button>
                <button type="button" class="btn btn-soft" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
              </div>
            </div>
          </div>`;
      }

      const q = s.questions[s.index];
      const sceneCardsHtml = q.choices.map((opt, idx) => {
        const isTarget = opt.id === q.target.id;
        const isSelected = opt.id === s.selectedId;
        let cardStyle = 'padding:8px; background:#FFFFFF; border:3px solid #E2E8F0; border-radius:18px; flex-direction:column; gap:4px; height:auto;';
        let statusCaption = '';

        if (s.answered) {
          if (isTarget) {
            cardStyle = 'padding:8px; background:#DCFCE7; border:3px solid #22C55E; border-radius:18px; flex-direction:column; gap:4px; height:auto;';
            statusCaption = `<div style="font-size:13px; font-weight:900; color:#166534;">✅ ${escapeHtml(opt.word)}（${escapeHtml(opt.meaningZh)}）</div>`;
          } else if (isSelected) {
            cardStyle = 'padding:8px; background:#FFE4E6; border:3px solid #F43F5E; border-radius:18px; flex-direction:column; gap:4px; height:auto;';
            statusCaption = `<div style="font-size:13px; font-weight:900; color:#9F1239;">❌ ${escapeHtml(opt.word)}（${escapeHtml(opt.meaningZh)}）</div>`;
          } else {
            cardStyle = 'padding:8px; background:#F8FAFC; border:3px solid #E2E8F0; border-radius:18px; flex-direction:column; gap:4px; height:auto; opacity:0.75;';
            statusCaption = `<div style="font-size:12px; font-weight:800; color:#475569;">${escapeHtml(opt.word)}</div>`;
          }
        }

        const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(opt, profile.appearance, { width: 220, height: 126 });
        const ariaLabel = s.answered
          ? `場景選項 ${idx + 1}：${escapeHtml(opt.word)}（${escapeHtml(opt.meaningZh)}）`
          : `選擇第 ${idx + 1} 張插畫場景`;

        return `
          <button type="button" class="btn btn-soft" style="${cardStyle}" ${s.answered ? 'disabled' : ''}
            data-action="s1-answer-listening" data-id="${escapeHtml(opt.id)}" aria-label="${ariaLabel}">
            ${sceneSvg}
            ${statusCaption}
          </button>`;
      }).join('');

      return `
        <div class="col" style="height:100%; justify-content:space-between; gap:8px;">
          ${this._renderNavHeader(
            `<h2 style="margin:0;">🎧 聽句選圖（第 ${s.index + 1} / ${s.questions.length} 題）</h2>`,
            `<div class="row" style="gap:8px;">
              <span class="badge-tag blue">得分 ${s.score}</span>
              <button type="button" class="btn btn-primary btn-sm" data-action="s1-speak-word" data-word="${escapeHtml(q.target.exampleEn)}" aria-label="重聽一次英文例句">🔊 重聽句子</button>
              <button type="button" class="btn btn-sky btn-sm" data-action="s1-speak-slow" data-word="${escapeHtml(q.target.exampleEn)}" aria-label="慢速朗讀英文例句">🐢 慢速播放</button>
            </div>`
          )}

          <div class="panel-card text-center" style="flex:1; align-items:center; justify-content:space-around; gap:8px; padding:12px 16px;">
            ${!s.answered
              ? '<div class="speech-bubble" style="max-width:640px; border-color:#0EA5E9;">👂 請仔細聽英文例句，選出最符合句意的卡通場景！（作答前不顯示文字）</div>'
              : `<div class="speech-bubble" style="max-width:740px; border-color:${s.feedback && s.feedback.ok ? '#22C55E' : '#F43F5E'};">
                  <div><strong>${escapeHtml(s.feedback ? s.feedback.msg : '')}</strong></div>
                  <div style="font-size:15px; color:#0F172A; margin-top:2px;">${escapeHtml(q.target.exampleEn)}</div>
                  <div class="muted" style="font-size:13px;">${escapeHtml(q.target.exampleZh)}</div>
                </div>`}

            <div class="placement-options-grid" style="max-width:600px; grid-template-columns: repeat(2, minmax(220px, 1fr)); gap:10px;">
              ${sceneCardsHtml}
            </div>

            ${s.answered
              ? `<button type="button" class="btn btn-leaf" data-action="s1-listening-next" aria-label="${s.index + 1 >= s.questions.length ? '查看聽句選圖結算' : '進入下一題'}">
                  ${s.index + 1 >= s.questions.length ? '查看結算 🏆' : '下一題 ➡️'}
                </button>`
              : '<div class="muted" style="font-size:12px;">每題限選 1 次，點擊插畫作答！</div>'}
          </div>
        </div>`;
    }

    _handleListeningAnswer(wordId) {
      const s = this.session;
      const profile = this.app.getActiveProfile();
      if (!s || !profile || this.mode !== 'listening' || s.answered || s.finished) return;

      const q = s.questions[s.index];
      if (!q) return;
      const chosen = q.choices.find((c) => c.id === wordId);
      if (!chosen) return;

      s.answered = true;
      s.selectedId = chosen.id;
      const isCorrect = chosen.id === q.target.id;

      this._recordGameAnalytics(profile, q.target, isCorrect, 'game');

      if (isCorrect) {
        s.score++;
        if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
          global.LangugooAudio.audioSynth.playCorrect();
        }
        s.feedback = {
          ok: true,
          msg: `🎉 答對了！就是「${q.target.word}（${q.target.meaningZh}）」`
        };
      } else {
        if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
          global.LangugooAudio.audioSynth.playWrong();
        }
        s.feedback = {
          ok: false,
          msg: `💡 已為你慢速重讀！正確場景是「${q.target.word}（${q.target.meaningZh}）」`
        };
        if (global.LangugooAudio && global.LangugooAudio.ttsManager) {
          global.LangugooAudio.ttsManager.speakPhonicsOrSlow(q.target.exampleEn);
        }
      }

      if (this.app && this.app.storage && typeof this.app.storage.save === 'function') {
        this.app.storage.save();
      }
      this.app.render();
    }

    _advanceListening() {
      const s = this.session;
      const profile = this.app.getActiveProfile();
      if (!s || !profile || this.mode !== 'listening') return;

      s.index++;
      if (s.index >= s.questions.length) {
        s.finished = true;
        const s1 = this._ensureStage1Progress(profile);
        s1.listening.played++;
        s1.listening.bestScore = Math.max(s1.listening.bestScore || 0, s.score);
        if (s.score >= 3) {
          const earnedStars = s.score === 5 ? 3 : s.score >= 4 ? 2 : 1;
          s1.listening.stars = Math.max(s1.listening.stars || 0, earnedStars);
          if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
            global.LangugooAudio.audioSynth.playVictory();
          }
          s.rewardResult = this._claimDailyReward(profile, 'stage1_listening', 15, 1);
        } else {
          this.app.storage.save();
        }
      } else {
        s.answered = false;
        s.selectedId = null;
        s.feedback = null;
        const nq = s.questions[s.index];
        if (nq && global.LangugooAudio && global.LangugooAudio.ttsManager) {
          global.LangugooAudio.ttsManager.speak(nq.target.exampleEn);
        }
      }
      this.app.render();
    }

    // =========================================================================
    // Keyboard & Action Routing
    // =========================================================================
    handleKeyDown(event) {
      if (!event || event.ctrlKey || event.metaKey || event.altKey || event.repeat) return false;
      const tag = event.target && event.target.tagName ? event.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return false;

      const key = String(event.key || '').toLowerCase();

      if (this.mode === 'battle2p' && this.session && !this.session.finished) {
        if (key === '1' || key === 'a') { event.preventDefault(); this._handleBattlePick(1, 0); return true; }
        if (key === '2' || key === 's') { event.preventDefault(); this._handleBattlePick(1, 1); return true; }
        if (key === '3' || key === 'd') { event.preventDefault(); this._handleBattlePick(1, 2); return true; }
        if (key === '7' || key === 'j') { event.preventDefault(); this._handleBattlePick(2, 0); return true; }
        if (key === '8' || key === 'k') { event.preventDefault(); this._handleBattlePick(2, 1); return true; }
        if (key === '9' || key === 'l') { event.preventDefault(); this._handleBattlePick(2, 2); return true; }
      }

      if (this.mode === 'spelling' && this.session && !this.session.finished && !this.session.locked) {
        if (/^[a-z]$/.test(key)) {
          const tile = this.session.tiles.find((t) => t.ch === key && !t.used);
          const target = this.session.words[this.session.index];
          if (tile && this.session.input.length < target.word.length) {
            event.preventDefault();
            tile.used = true;
            this.session.input.push(tile);
            if (this.session.feedback && !this.session.feedback.ok) this.session.feedback = null;
            if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
              global.LangugooAudio.audioSynth.playClick();
            }
            this._updateSpellingBoardDom({ restoreFocus: false });
            return true;
          }
        } else if (key === 'backspace' && this.session.input.length > 0) {
          event.preventDefault();
          const last = this.session.input.pop();
          if (last) last.used = false;
          if (this.session.feedback && !this.session.feedback.ok) this.session.feedback = null;
          this._updateSpellingBoardDom({ restoreFocus: false });
          return true;
        } else if (key === 'enter') {
          event.preventDefault();
          this.handleAction('s1-submit-spelling', {});
          return true;
        }
      }

      return false;
    }

    handleAction(action, el) {
      const profile = this.app.getActiveProfile();
      if (!profile) return false;

      if (action === 's1-back-hub') {
        this._sessionToken++;
        this.mode = 'hub';
        this.session = null;
        this.app.render();
        return true;
      }
      if (action === 's1-start-spelling') { this.startSpelling(); return true; }
      if (action === 's1-start-memory') { this.startMemory(); return true; }
      if (action === 's1-start-math') { this.startMath(); return true; }
      if (action === 's1-start-tracing') { this.startTracing(); return true; }
      if (action === 's1-start-battle2p') { this.startBattle2P(); return true; }
      if (action === 's1-start-listening') { this.startListening(); return true; }

      if (action === 's1-speak-word') {
        global.LangugooAudio.ttsManager.speak(el.dataset.word);
        return true;
      }
      if (action === 's1-speak-slow') {
        global.LangugooAudio.ttsManager.speakPhonicsOrSlow(el.dataset.word);
        return true;
      }

      // Spelling actions
      if (action === 's1-pick-letter' && this.session && !this.session.locked) {
        const uid = el.dataset.uid;
        const tile = this.session.tiles.find((t) => t.uid === uid && !t.used);
        const target = this.session.words[this.session.index];
        if (tile && this.session.input.length < target.word.length) {
          tile.used = true;
          this.session.input.push(tile);
          if (this.session.feedback && !this.session.feedback.ok) this.session.feedback = null;
          global.LangugooAudio.audioSynth.playClick();
          this._updateSpellingBoardDom();
        }
        return true;
      }

      if (action === 's1-unpick-slot' && this.session && !this.session.locked) {
        const idx = Number(el.dataset.idx);
        const removed = this.session.input.splice(idx, 1)[0];
        if (removed) {
          removed.used = false;
          if (this.session.feedback && !this.session.feedback.ok) this.session.feedback = null;
          global.LangugooAudio.audioSynth.playClick();
          this._updateSpellingBoardDom();
        }
        return true;
      }

      if (action === 's1-clear-letters' && this.session && !this.session.locked) {
        this.session.tiles.forEach((t) => { t.used = false; });
        this.session.input = [];
        this.session.feedback = null;
        this._updateSpellingBoardDom();
        return true;
      }

      if (action === 's1-use-spelling-hint' && this.session && !this.session.locked) {
        const Storage = global.LangugooStorage;
        const target = this.session.words[this.session.index];
        const wordLower = target.word.toLowerCase();
        // Keep only valid matching prefix, return mismatched tiles
        let prefixLen = 0;
        while (prefixLen < this.session.input.length && this.session.input[prefixLen].ch === wordLower[prefixLen]) {
          prefixLen++;
        }
        if (prefixLen >= wordLower.length) {
          this.app.showToast('💡 拼字格已經填入所有正確字母囉，直接按「✅ 送出答案」吧！');
          return true;
        }
        const neededCh = wordLower[prefixLen];
        const tile = this.session.tiles.find((t) => t.ch === neededCh && (!t.used || this.session.input.slice(prefixLen).includes(t)));
        if (!tile) {
          this.app.showToast('💡 目前找不到可用提示字母，試試清除重拼或換題吧！');
          return true;
        }
        const used = Storage && Storage.useConsumable ? Storage.useConsumable(profile, 'hint_ticket') : { ok: false };
        if (!used.ok) {
          global.LangugooAudio.audioSynth.playWrong();
          this.app.showToast('💡 沒有聰明提示券了，可到起司商店用 30 金幣購買！');
          return true;
        }
        while (this.session.input.length > prefixLen) {
          const popped = this.session.input.pop();
          if (popped) popped.used = false;
        }
        tile.used = true;
        this.session.input.push(tile);
        this.session.feedback = { ok: true, msg: `💡 提示券已填入正確字母！（剩 ${used.count} 張）` };
        global.LangugooAudio.audioSynth.playClick();
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 's1-use-spelling-reroll' && this.session && !this.session.locked) {
        const Storage = global.LangugooStorage;
        const vocabDB = global.LangugooVocabDB.vocabDB;
        const maxTier = (profile.flashcardProgress && profile.flashcardProgress.currentScoreTier) || 450;
        const tier5Unlocked = Boolean(profile.parentSettings && profile.parentSettings.tier5Unlocked);
        const curIds = this.session.words.map((w) => w.id);
        let picked = vocabDB.drawRandomWords({ maxTier, count: 15, excludeIds: curIds, tier5Unlocked })
          .filter((w) => /^[a-zA-Z]{2,10}$/.test(w.word));
        if (picked.length === 0) {
          picked = vocabDB.drawRandomWords({ tier: 450, count: 15, excludeIds: curIds, tier5Unlocked })
            .filter((w) => /^[a-zA-Z]{2,10}$/.test(w.word));
        }
        if (!picked[0]) {
          this.app.showToast('🔄 目前沒有其他可替換的單字囉！');
          return true;
        }
        const used = Storage && Storage.useConsumable ? Storage.useConsumable(profile, 'reroll_ticket') : { ok: false };
        if (!used.ok) {
          global.LangugooAudio.audioSynth.playWrong();
          this.app.showToast('🔄 沒有換題魔術券了，可到起司商店用 20 金幣購買！');
          return true;
        }
        this.session.words[this.session.index] = picked[0];
        this._prepareSpellingQuestion();
        global.LangugooAudio.audioSynth.playClick();
        this.app.storage.save();
        this.app.showToast(`🔄 已用換題券換一個新單字！（剩 ${used.count} 張）`);
        this.app.render();
        return true;
      }

      if (action === 's1-submit-spelling' && this.session && !this.session.locked) {
        const target = this.session.words[this.session.index];
        if (this.session.input.length < target.word.length) {
          this.session.feedback = { ok: false, msg: `請先放滿 ${target.word.length} 個字母積木再送出喔！` };
          this._updateSpellingBoardDom();
          return true;
        }

        const guess = this.session.input.map((t) => t.ch).join('').toLowerCase();
        if (guess === target.word.toLowerCase()) {
          global.LangugooAudio.audioSynth.playCorrect();
          this.session.score++;
          this.session.locked = true;
          this.session.feedback = { ok: true, msg: `🎉 答對了！就是 "${target.word.toLowerCase()}"！` };
          this._recordGameAnalytics(profile, target, true);
          this.app.render();
          this._advanceSpellingAfterDelay(750);
        } else {
          global.LangugooAudio.audioSynth.playWrong();
          this.session.mistakes++;
          const wordLower = target.word.toLowerCase();

          if (this.session.mistakes <= 2) {
            this.session.tiles.forEach((t) => { t.used = false; });
            this.session.input = [];
            const hintMsg = this.session.mistakes === 1
              ? `第 1 次錯誤（還有 2 次機會）：開頭字母是「${wordLower[0]}」，聽聽慢速拼讀！`
              : `第 2 次錯誤（最後 1 次機會）：開頭「${wordLower[0]}」、結尾「${wordLower[wordLower.length - 1]}」，再拼一次！`;
            this.session.feedback = { ok: false, msg: hintMsg };
            global.LangugooAudio.ttsManager.speakPhonicsOrSlow(target.word);
            this.app.render();
          } else {
            // 3rd wrong attempt: reveal answer with audio, score 0, move to next question
            this.session.revealed = true;
            this.session.locked = true;
            this.session.feedback = {
              ok: false,
              msg: `💡 本題已滿 3 次失誤，正確拼法是「${wordLower}」（${target.meaningZh}），即將進入下一題！`
            };
            this._recordGameAnalytics(profile, target, false);
            global.LangugooAudio.ttsManager.speakPhonicsOrSlow(target.word);
            this.app.render();
            this._advanceSpellingAfterDelay(1800);
          }
        }
        return true;
      }

      // Memory Match actions
      if (action === 's1-flip-mem' && this.session && !this.session.locked) {
        const uid = el.dataset.uid;
        const card = this.session.cards.find((c) => c.uid === uid);
        if (!card || card.matched || this.session.openedUids.includes(uid)) return true;

        global.LangugooAudio.audioSynth.playFlip();
        this.session.openedUids.push(uid);
        if (card.kind === 'txt') {
          global.LangugooAudio.ttsManager.speak(card.wordObj.word);
        }
        this.app.render();

        if (this.session.openedUids.length === 2) {
          this.session.moves++;
          const [u1, u2] = this.session.openedUids;
          const c1 = this.session.cards.find((c) => c.uid === u1);
          const c2 = this.session.cards.find((c) => c.uid === u2);
          if (c1.pairId === c2.pairId) {
            c1.matched = true;
            c2.matched = true;
            this.session.openedUids = [];
            this.session.lastMatch = { word: c1.wordObj.word, meaningZh: c1.wordObj.meaningZh };
            if (!Array.isArray(this.session.matchedWords)) this.session.matchedWords = [];
            if (!this.session.matchedWords.some((m) => m.word === c1.wordObj.word)) {
              this.session.matchedWords.push({ word: c1.wordObj.word, meaningZh: c1.wordObj.meaningZh });
            }

            // Build non-blocking 1-tap post-match Chinese meaning micro-check
            const distractorCard = shuffle(
              this.session.cards.filter((c) => c.pairId !== c1.pairId && c.wordObj.meaningZh !== c1.wordObj.meaningZh)
            )[0];
            if (distractorCard) {
              this.session.miniRecall = {
                wordId: c1.wordObj.id,
                pos: c1.wordObj.pos,
                word: c1.wordObj.word,
                meaningZh: c1.wordObj.meaningZh,
                choices: shuffle([
                  { meaningZh: c1.wordObj.meaningZh, isCorrect: true },
                  { meaningZh: distractorCard.wordObj.meaningZh, isCorrect: false }
                ]),
                answered: false,
                pickedCorrect: null
              };
            } else {
              this.session.miniRecall = null;
            }

            this._recordGameAnalytics(profile, c1.wordObj, true);
            global.LangugooAudio.audioSynth.playCorrect();
            global.LangugooAudio.ttsManager.speak(c1.wordObj.word);
            if (this.app && typeof this.app.showToast === 'function') {
              this.app.showToast(`🎉 配對成功：${c1.wordObj.word}！點選下方中文意思或繼續翻下一組吧！`);
            }

            if (this.session.cards.every((c) => c.matched)) {
              this.session.finished = true;
              const earnedStars = this.session.moves <= 10 ? 3 : this.session.moves <= 15 ? 2 : 1;
              this.session.earnedStars = earnedStars;
              const s1 = this._ensureStage1Progress(profile);
              s1.memory.played++;
              const prevBest = s1.memory.bestMoves;
              s1.memory.bestMoves = prevBest ? Math.min(prevBest, this.session.moves) : this.session.moves;
              s1.memory.stars = Math.max(s1.memory.stars || 0, earnedStars);
              this.session.rewardResult = this._claimDailyReward(profile, 'stage1_memory', 15, 1);
            }
            this.app.render();
          } else {
            this.session.locked = true;
            const token = this._sessionToken;
            setTimeout(() => {
              if (this._sessionToken !== token || !this.session || this.mode !== 'memory') return;
              this.session.openedUids = [];
              this.session.locked = false;
              this.app.render();
            }, 720);
          }
        }
        return true;
      }

      if (action === 's1-mem-recall' && this.session && this.mode === 'memory' && this.session.miniRecall) {
        const mr = this.session.miniRecall;
        if (mr.answered) return true;
        const idx = Number(el.dataset.idx);
        const choice = mr.choices && mr.choices[idx];
        if (!choice) return true;
        mr.answered = true;
        mr.pickedCorrect = Boolean(choice.isCorrect);
        if (mr.pickedCorrect) {
          this.session.recallCorrectCount = (this.session.recallCorrectCount || 0) + 1;
          global.LangugooAudio.audioSynth.playCorrect();
        } else {
          global.LangugooAudio.audioSynth.playWrong();
        }
        this._recordGameAnalytics(profile, { id: mr.wordId, pos: mr.pos }, mr.pickedCorrect, 'recall');
        if (this.app && this.app.storage && typeof this.app.storage.save === 'function') {
          this.app.storage.save();
        }
        this.app.render();
        return true;
      }

      // Math Logic actions (1 click per question)
      if (action === 's1-answer-math' && this.session && !this.session.answered) {
        const val = Number(el.dataset.val);
        const q = this.session.questions[this.session.index];
        this.session.answered = true;
        this.session.selectedVal = val;

        const eqStr = `${toEnglishNumber(q.a)} ${q.isPlus ? '+' : '-'} ${toEnglishNumber(q.b)} = ${toEnglishNumber(q.ans)}`;
        const isCorrect = val === q.ans;
        this._recordGameAnalytics(profile, null, isCorrect);

        if (isCorrect) {
          global.LangugooAudio.audioSynth.playCorrect();
          this.session.score++;
          this.session.feedback = { ok: true, msg: `🌟 太棒了！${eqStr}！` };
        } else {
          global.LangugooAudio.audioSynth.playWrong();
          this.session.feedback = { ok: false, msg: `💡 小教練提醒：${eqStr}（${q.a} ${q.isPlus ? '+' : '-'} ${q.b} = ${q.ans}）！` };
          global.LangugooAudio.ttsManager.speak(`${toEnglishNumber(q.a)} ${q.isPlus ? 'plus' : 'minus'} ${toEnglishNumber(q.b)} equals ${toEnglishNumber(q.ans)}`);
        }
        this.app.render();

        const token = this._sessionToken;
        const delayMs = isCorrect ? 850 : 1450;
        setTimeout(() => {
          if (this._sessionToken !== token || !this.session || this.mode !== 'math') return;
          this.session.index++;
          if (this.session.index >= this.session.questions.length) {
            this.session.finished = true;
            const s1 = this._ensureStage1Progress(profile);
            s1.math.played++;
            s1.math.bestScore = Math.max(s1.math.bestScore || 0, this.session.score);
            if (this.session.score >= 3) {
              const earnedStars = this.session.score === 5 ? 3 : this.session.score >= 4 ? 2 : 1;
              s1.math.stars = Math.max(s1.math.stars || 0, earnedStars);
              this.session.rewardResult = this._claimDailyReward(profile, 'stage1_math', 15, 1);
            } else {
              this.app.storage.save();
            }
          } else {
            const nq = this.session.questions[this.session.index];
            this.session.answered = false;
            this.session.selectedVal = null;
            this.session.feedback = null;
            global.LangugooAudio.ttsManager.speak(nq.speechStr);
          }
          this.app.render();
        }, delayMs);
        return true;
      }

      // Tracing actions
      if (action === 's1-tracing-demo' && this.session && this.mode === 'tracing') {
        this._startTracingDemo();
        return true;
      }

      if (action === 's1-tracing-clear' && this.session && this.mode === 'tracing') {
        if (this.session.demoTimer) {
          clearInterval(this.session.demoTimer);
          this.session.demoTimer = null;
          this.session.demoState = null;
        }
        this.session.userStrokes = [];
        this.session.currentStrokeIdx = 0;
        this.session.feedback = null;
        this._recomputeTracingCoverage();
        this._evaluateTracingStrokesOrder();
        this.app.render();
        return true;
      }

      if (action === 's1-tracing-submit' && this.session && this.mode === 'tracing') {
        if (this.session.demoTimer) {
          clearInterval(this.session.demoTimer);
          this.session.demoTimer = null;
          this.session.demoState = null;
        }
        const item = this.session.items[this.session.index];
        const metrics = this._getTracingMetrics();

        if (metrics.totalInkLength < 60 || metrics.pct < 45 || metrics.onPathRatio < 0.35) {
          global.LangugooAudio.audioSynth.playWrong();
          this.session.feedback = {
            ok: false,
            msg: metrics.totalInkLength < 60
              ? '請先按住拖曳沿著虛線描紅喔！（單純點擊不算完成）'
              : metrics.onPathRatio < 0.35
                ? '筆畫跑出虛線外太多囉，清除後沿著虛線慢慢描紅吧！'
                : `再沿著虛線多描幾筆喔！（目前覆蓋率 ${metrics.pct}%，需達 45%）`
          };
          this.app.render();
          return true;
        }

        global.LangugooAudio.audioSynth.playCorrect();
        const s1 = this._ensureStage1Progress(profile);
        const completed = s1.tracing.completedLetters;
        if (!completed.includes(item.text)) completed.push(item.text);
        this._recordGameAnalytics(profile, item.wordObj || null, true);

        this.session.index++;
        if (this.session.index >= this.session.items.length) {
          this.session.finished = true;
          s1.tracing.played++;
          this.session.rewardResult = this._claimDailyReward(profile, 'stage1_tracing', 15, 1);
        } else {
          this.session.userStrokes = [];
          this.session.guidePoints = [];
          this.session.strokeSteps = [];
          this.session.currentStrokeIdx = 0;
          this.session.guideBuiltFor = null;
          this.session.totalInkLength = 0;
          this.session.totalInkSamples = 0;
          this.session.onPathInkSamples = 0;
          this.session.feedback = null;
          const nextItem = this.session.items[this.session.index];
          if (nextItem) global.LangugooAudio.ttsManager.speak(nextItem.speech);
        }
        this.app.render();
        return true;
      }

      // 2P Battle actions
      if (action === 's1-battle-pick' && this.session && this.mode === 'battle2p') {
        const player = Number(el.dataset.player);
        const idx = Number(el.dataset.idx);
        this._handleBattlePick(player, idx);
        return true;
      }

      if (action === 's1-battle-sync-play' && this.session && this.mode === 'battle2p') {
        const r = this.session.rounds[this.session.index];
        if (r && global.LangugooAudio && global.LangugooAudio.ttsManager) {
          global.LangugooAudio.ttsManager.speak(r.target.word);
        }
        return true;
      }

      if (action === 's1-battle-countdown' && this.session && this.mode === 'battle2p') {
        this._startBattleCountdown();
        return true;
      }

      // Listening actions
      if (action === 's1-answer-listening' && this.session && this.mode === 'listening') {
        this._handleListeningAnswer(el.dataset.id);
        return true;
      }

      if (action === 's1-listening-next' && this.session && this.mode === 'listening') {
        this._advanceListening();
        return true;
      }

      return false;
    }
  }

  global.LangugooStage1 = { Stage1Controller, toEnglishNumber, NUMBER_WORDS, LETTER_STROKE_DEFS };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Stage1Controller, toEnglishNumber, NUMBER_WORDS, LETTER_STROKE_DEFS };
  }
})(typeof window !== 'undefined' ? window : globalThis);
