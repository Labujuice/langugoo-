(function (global) {
  'use strict';

  /**
   * Stage 1: Basic Cognition & Sensory Interaction
   * Milestone 1 (30%): Spelling Challenge, Memory Match, Math Logic + previews for Tracing & 2P Battle.
   */
  class Stage1Controller {
    constructor(app) {
      this.app = app;
      this.mode = 'hub'; // hub | spelling | memory | math
      this.session = null;
    }

    render() {
      const profile = this.app.getActiveProfile();
      if (!profile) return '';

      if (this.mode === 'spelling') return this.renderSpelling(profile);
      if (this.mode === 'memory') return this.renderMemory(profile);
      if (this.mode === 'math') return this.renderMath(profile);
      return this.renderHub(profile);
    }

    renderHub(profile) {
      const s1 = profile.stage1Progress;
      return `
        <div class="col" style="height:100%; justify-content:space-between;">
          <div class="row-between">
            <div>
              <h2 style="margin:0; font-size:26px;">🎮 階段一：基礎認知與感官互動樂園</h2>
              <p class="muted" style="margin:4px 0 0; font-size:14px;">每次開局都會從資料庫隨機抽題，邊玩邊賺起司金幣與每日星星！</p>
            </div>
            <button class="btn btn-soft" data-action="go-lobby">🏠 回大廳</button>
          </div>

          <div class="game-grid-3" style="flex:1; align-items:stretch; padding:8px 0;">
            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#FFF7ED,#FFFFFF);">
              <div>
                <div class="row-between"><span style="font-size:38px;">🔤</span><span class="badge-tag green">已上線</span></div>
                <h3 style="margin:8px 0 4px;">聽音看圖拼字</h3>
                <p class="muted" style="font-size:13px;">聽 Pip 發音＋看卡通場景，點擊字母積木拼出正確單字！</p>
              </div>
              <div>
                <div class="muted" style="font-size:12px; margin-bottom:8px;">遊玩 ${s1.spelling.played} 次 ｜ 最高 ${s1.spelling.bestScore}/5 題</div>
                <button class="btn btn-primary" style="width:100%;" data-action="s1-start-spelling">開始拼字 (+15 🧀)</button>
              </div>
            </div>

            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#EFF6FF,#FFFFFF);">
              <div>
                <div class="row-between"><span style="font-size:38px;">🃏</span><span class="badge-tag green">已上線</span></div>
                <h3 style="margin:8px 0 4px;">卡通記憶翻牌</h3>
                <p class="muted" style="font-size:13px;">將字義關聯卡通插畫與英文單字配對，配對成功立即唸給你聽！</p>
              </div>
              <div>
                <div class="muted" style="font-size:12px; margin-bottom:8px;">遊玩 ${s1.memory.played} 次 ｜ 最佳步數 ${s1.memory.bestMoves || '—'}</div>
                <button class="btn btn-sky" style="width:100%;" data-action="s1-start-memory">開始翻牌 (+15 🧀)</button>
              </div>
            </div>

            <div class="panel-card" style="justify-content:space-between; background:linear-gradient(180deg,#ECFDF5,#FFFFFF);">
              <div>
                <div class="row-between"><span style="font-size:38px;">🔢</span><span class="badge-tag green">已上線</span></div>
                <h3 style="margin:8px 0 4px;">英語數理邏輯</h3>
                <p class="muted" style="font-size:13px;">用英文聽讀數字、圖形加減與規律推理，一次訓練英語＋腦力！</p>
              </div>
              <div>
                <div class="muted" style="font-size:12px; margin-bottom:8px;">遊玩 ${s1.math.played} 次 ｜ 最高 ${s1.math.bestScore}/5 題</div>
                <button class="btn btn-leaf" style="width:100%;" data-action="s1-start-math">開始挑戰 (+15 🧀)</button>
              </div>
            </div>
          </div>

          <div class="row-between" style="background:#FFF; border:2px dashed #CBD5E1; border-radius:18px; padding:10px 18px;">
            <div class="row">
              <span style="font-size:22px;">✍️</span>
              <div><strong>軌跡描寫 (A–Z 筆順)</strong> <span class="badge-tag gray">Milestone 2 (65%) 開發排程</span></div>
            </div>
            <div class="row">
              <span style="font-size:22px;">⚔️</span>
              <div><strong>雙人同螢幕對戰 (1P vs 2P)</strong> <span class="badge-tag gray">Milestone 2 (65%) 開發排程</span></div>
            </div>
          </div>
        </div>
      `;
    }

    startSpelling() {
      const profile = this.app.getActiveProfile();
      const pool = global.LangugooVocabDB.vocabDB.drawRandomWords({
        maxTier: profile.flashcardProgress.currentScoreTier,
        count: 5,
        tier5Unlocked: profile.parentSettings.tier5Unlocked
      }).filter((w) => w.word.length <= 10);

      const words = pool.length >= 5
        ? pool
        : global.LangugooVocabDB.vocabDB.drawRandomWords({ tier: 450, count: 5 });

      this.mode = 'spelling';
      this.session = {
        words,
        index: 0,
        score: 0,
        input: [],
        tiles: [],
        feedback: null,
        finished: false
      };
      this._prepareSpellingQuestion();
      this.app.render();
    }

    _prepareSpellingQuestion() {
      const w = this.session.words[this.session.index];
      if (!w) return;
      const letters = w.word.toLowerCase().split('').map((ch, idx) => ({
        uid: `${idx}_${ch}`,
        ch,
        used: false
      }));
      this.session.tiles = global.LangugooVocabDB.cryptoShuffle(letters);
      this.session.input = [];
      this.session.feedback = null;
      global.LangugooAudio.ttsManager.speak(w.word);
    }

    renderSpelling(profile) {
      const s = this.session;
      if (s.finished) {
        return `
          <div class="panel-card text-center" style="max-width:560px; margin:40px auto; gap:14px;">
            <div style="font-size:56px;">🎉</div>
            <h2 style="margin:0;">拼字挑戰完成！</h2>
            <p style="font-size:20px; font-weight:800;">答對 ${s.score} / ${s.words.length} 題</p>
            <div class="badge-tag green" style="font-size:16px; padding:8px 18px;">獲得 +15 🧀 起司金幣 ＆ +1 ⭐ 每日星星！</div>
            <div class="row" style="justify-content:center; margin-top:8px;">
              <button class="btn btn-primary" data-action="s1-start-spelling">🔄 再玩一輪</button>
              <button class="btn btn-soft" data-action="s1-back-hub">返回樂園</button>
            </div>
          </div>`;
      }

      const w = s.words[s.index];
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(w, profile.appearance, { width: 280, height: 176 });
      const slots = w.word.split('').map((_, idx) => {
        const picked = s.input[idx];
        return `<span style="display:inline-flex; width:44px; height:50px; align-items:center; justify-content:center; border-bottom:4px solid #F59E0B; background:#FFF; border-radius:10px; font-size:26px; font-weight:900; color:#3B2818;">${picked ? picked.ch.toUpperCase() : ''}</span>`;
      }).join('');

      const tileBtns = s.tiles.map((t) => `
        <button class="btn ${t.used ? 'btn-soft' : 'btn-sky'}" style="min-width:48px; height:48px; font-size:22px; opacity:${t.used ? 0.35 : 1};"
          ${t.used ? 'disabled' : ''} data-action="s1-pick-letter" data-uid="${t.uid}">
          ${t.ch.toUpperCase()}
        </button>`).join('');

      return `
        <div class="col" style="height:100%; justify-content:space-between;">
          <div class="row-between">
            <div class="row">
              <button class="btn btn-soft btn-sm" data-action="go-lobby">🏠 回大廳</button>
              <button class="btn btn-soft btn-sm" data-action="s1-back-hub">← 樂園</button>
              <h2 style="margin:0;">🔤 聽音看圖拼字（第 ${s.index + 1} / ${s.words.length} 題）</h2>
            </div>
            <span class="badge-tag">${w.scoreTier} 分等級 ｜ ${w.meaningZh}</span>
          </div>

          <div class="panel-card" style="flex:1; align-items:center; justify-content:space-around;">
            <div class="row" style="gap:24px;">
              <div>${sceneSvg}</div>
              <div class="col" style="align-items:flex-start;">
                <button class="btn btn-primary" data-action="s1-speak-word" data-word="${w.word}">🔊 再聽一次發音</button>
                <div class="muted" style="font-size:14px;">提示：${w.meaningZh}（${w.pos}）</div>
                <div class="row" style="gap:8px; margin-top:8px;">${slots}</div>
              </div>
            </div>

            <div class="row" style="flex-wrap:wrap; justify-content:center; gap:10px;">${tileBtns}</div>

            ${s.feedback ? `<div class="speech-bubble" style="border-color:${s.feedback.ok ? '#22C55E' : '#F43F5E'};">${s.feedback.msg}</div>` : ''}

            <div class="row">
              <button class="btn btn-soft" data-action="s1-clear-letters">🧹 清除重拼</button>
              <button class="btn btn-leaf" data-action="s1-submit-spelling">✅ 送出答案</button>
            </div>
          </div>
        </div>`;
    }

    startMemory() {
      const profile = this.app.getActiveProfile();
      const picked = global.LangugooVocabDB.vocabDB.drawRandomWords({
        maxTier: profile.flashcardProgress.currentScoreTier,
        count: 6,
        tier5Unlocked: profile.parentSettings.tier5Unlocked
      });

      const deck = [];
      picked.forEach((w) => {
        deck.push({ uid: `${w.id}_img`, pairId: w.id, kind: 'img', wordObj: w, matched: false });
        deck.push({ uid: `${w.id}_txt`, pairId: w.id, kind: 'txt', wordObj: w, matched: false });
      });

      this.mode = 'memory';
      this.session = {
        cards: global.LangugooVocabDB.cryptoShuffle(deck),
        openedUids: [],
        moves: 0,
        locked: false,
        finished: false
      };
      this.app.render();
    }

    renderMemory(profile) {
      const s = this.session;
      if (s.finished) {
        return `
          <div class="panel-card text-center" style="max-width:560px; margin:40px auto; gap:14px;">
            <div style="font-size:56px;">🏆</div>
            <h2 style="margin:0;">記憶翻牌全數配對成功！</h2>
            <p style="font-size:20px; font-weight:800;">總共翻牌 ${s.moves} 步</p>
            <div class="badge-tag green" style="font-size:16px; padding:8px 18px;">獲得 +15 🧀 起司金幣 ＆ +1 ⭐ 每日星星！</div>
            <div class="row" style="justify-content:center;">
              <button class="btn btn-sky" data-action="s1-start-memory">🔄 再玩一次</button>
              <button class="btn btn-soft" data-action="s1-back-hub">返回樂園</button>
            </div>
          </div>`;
      }

      const cardsHtml = s.cards.map((c) => {
        const isOpen = c.matched || s.openedUids.includes(c.uid);
        let content = '<span style="font-size:32px;">🧀</span>';
        if (isOpen) {
          content = c.kind === 'img'
            ? global.LangugooSceneIllustrator.renderWordScene(c.wordObj, profile.appearance, { width: 150, height: 94 })
            : `<div><div style="font-size:20px; color:#0369A1;">${c.wordObj.word}</div><div class="muted" style="font-size:12px;">${c.wordObj.meaningZh}</div></div>`;
        }
        return `<div class="mem-card ${isOpen ? 'revealed' : ''} ${c.matched ? 'matched' : ''}" data-action="s1-flip-mem" data-uid="${c.uid}">${content}</div>`;
      }).join('');

      return `
        <div class="col" style="height:100%; justify-content:space-between;">
          <div class="row-between">
            <div class="row">
              <button class="btn btn-soft btn-sm" data-action="s1-back-hub">← 樂園</button>
              <h2 style="margin:0;">🃏 卡通記憶翻牌（圖畫配英文）</h2>
            </div>
            <span class="badge-tag blue">步數：${s.moves}</span>
          </div>
          <div class="panel-card" style="flex:1; justify-content:center;">
            <div class="memory-board">${cardsHtml}</div>
          </div>
        </div>`;
    }

    startMath() {
      const items = [
        { emoji: '🍎', noun: 'apples' },
        { emoji: '🧀', noun: 'cheese slices' },
        { emoji: '⭐', noun: 'stars' },
        { emoji: '🍌', noun: 'bananas' }
      ];
      const questions = [];
      for (let i = 0; i < 5; i++) {
        const item = items[i % items.length];
        const a = 2 + Math.floor(Math.random() * 6);
        const b = 1 + Math.floor(Math.random() * 6);
        const isPlus = i % 2 === 0 || a <= b;
        const ans = isPlus ? a + b : a - b;
        const promptEn = isPlus
          ? `${a} ${item.noun} + ${b} ${item.noun} = ?`
          : `${a} ${item.noun} - ${b} ${item.noun} = ?`;
        const distractors = new Set([ans]);
        while (distractors.size < 4) {
          distractors.add(Math.max(1, ans + Math.floor(Math.random() * 7) - 3));
        }
        questions.push({
          a, b, isPlus, ans, item, promptEn,
          choices: global.LangugooVocabDB.cryptoShuffle(Array.from(distractors))
        });
      }

      this.mode = 'math';
      this.session = { questions, index: 0, score: 0, feedback: null, finished: false };
      global.LangugooAudio.ttsManager.speak(questions[0].promptEn.replace('+', 'plus').replace('-', 'minus').replace('= ?', 'equals how many?'));
      this.app.render();
    }

    renderMath() {
      const s = this.session;
      if (s.finished) {
        return `
          <div class="panel-card text-center" style="max-width:560px; margin:40px auto; gap:14px;">
            <div style="font-size:56px;">🧮</div>
            <h2 style="margin:0;">英語數理邏輯過關！</h2>
            <p style="font-size:20px; font-weight:800;">答對 ${s.score} / ${s.questions.length} 題</p>
            <div class="badge-tag green" style="font-size:16px; padding:8px 18px;">獲得 +15 🧀 起司金幣 ＆ +1 ⭐ 每日星星！</div>
            <div class="row" style="justify-content:center;">
              <button class="btn btn-leaf" data-action="s1-start-math">🔄 再挑戰</button>
              <button class="btn btn-soft" data-action="s1-back-hub">返回樂園</button>
            </div>
          </div>`;
      }

      const q = s.questions[s.index];
      const visualA = q.item.emoji.repeat(q.a);
      const visualB = q.item.emoji.repeat(q.b);
      const speechStr = q.promptEn.replace('+', 'plus').replace('-', 'minus').replace('= ?', 'equals how many?');

      return `
        <div class="col" style="height:100%; justify-content:space-between;">
          <div class="row-between">
            <div class="row">
              <button class="btn btn-soft btn-sm" data-action="s1-back-hub">← 樂園</button>
              <h2 style="margin:0;">🔢 英語數理邏輯（第 ${s.index + 1} / ${s.questions.length} 題）</h2>
            </div>
            <button class="btn btn-primary btn-sm" data-action="s1-speak-word" data-word="${speechStr}">🔊 朗讀題目</button>
          </div>

          <div class="panel-card text-center" style="flex:1; justify-content:center; gap:20px;">
            <div style="font-size:32px; letter-spacing:3px;">${visualA} <strong style="color:#0EA5E9;">${q.isPlus ? '+' : '−'}</strong> ${visualB}</div>
            <div style="font-size:28px; font-weight:900;">${q.promptEn}</div>
            <div class="row" style="justify-content:center; gap:16px;">
              ${q.choices.map((c) => `<button class="btn btn-sky btn-lg" style="min-width:96px;" data-action="s1-answer-math" data-val="${c}">${c}</button>`).join('')}
            </div>
            ${s.feedback ? `<div class="speech-bubble" style="margin:0 auto;">${s.feedback}</div>` : ''}
          </div>
        </div>`;
    }

    handleAction(action, el) {
      const profile = this.app.getActiveProfile();
      if (!profile) return false;

      if (action === 's1-back-hub') {
        this.mode = 'hub';
        this.app.render();
        return true;
      }
      if (action === 's1-start-spelling') { this.startSpelling(); return true; }
      if (action === 's1-start-memory') { this.startMemory(); return true; }
      if (action === 's1-start-math') { this.startMath(); return true; }
      if (action === 's1-speak-word') {
        global.LangugooAudio.ttsManager.speak(el.dataset.word);
        return true;
      }

      if (action === 's1-pick-letter' && this.session) {
        const uid = el.dataset.uid;
        const tile = this.session.tiles.find((t) => t.uid === uid && !t.used);
        const target = this.session.words[this.session.index];
        if (tile && this.session.input.length < target.word.length) {
          tile.used = true;
          this.session.input.push(tile);
          global.LangugooAudio.audioSynth.playClick();
          this.app.render();
        }
        return true;
      }

      if (action === 's1-clear-letters' && this.session) {
        this.session.tiles.forEach((t) => { t.used = false; });
        this.session.input = [];
        this.session.feedback = null;
        this.app.render();
        return true;
      }

      if (action === 's1-submit-spelling' && this.session) {
        const target = this.session.words[this.session.index];
        const guess = this.session.input.map((t) => t.ch).join('').toLowerCase();
        if (guess === target.word.toLowerCase()) {
          global.LangugooAudio.audioSynth.playCorrect();
          this.session.score++;
          this.session.feedback = { ok: true, msg: `🎉 答對了！就是 "${target.word}"！` };
          this.app.render();
          setTimeout(() => {
            if (!this.session) return;
            this.session.index++;
            if (this.session.index >= this.session.words.length) {
              this.session.finished = true;
              profile.stage1Progress.spelling.played++;
              profile.stage1Progress.spelling.bestScore = Math.max(profile.stage1Progress.spelling.bestScore, this.session.score);
              this.app.grantActivityReward(15, 1);
            } else {
              this._prepareSpellingQuestion();
            }
            this.app.render();
          }, 700);
        } else {
          global.LangugooAudio.audioSynth.playWrong();
          this.session.feedback = { ok: false, msg: `再聽一次提示：${target.meaningZh}（共 ${target.word.length} 個字母）` };
          global.LangugooAudio.ttsManager.speak(target.word, { rate: 0.75 });
          this.app.render();
        }
        return true;
      }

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
            global.LangugooAudio.audioSynth.playCorrect();
            global.LangugooAudio.ttsManager.speak(c1.wordObj.word);
            if (this.session.cards.every((c) => c.matched)) {
              this.session.finished = true;
              profile.stage1Progress.memory.played++;
              const prevBest = profile.stage1Progress.memory.bestMoves;
              profile.stage1Progress.memory.bestMoves = prevBest ? Math.min(prevBest, this.session.moves) : this.session.moves;
              this.app.grantActivityReward(15, 1);
            }
            this.app.render();
          } else {
            this.session.locked = true;
            setTimeout(() => {
              if (!this.session) return;
              this.session.openedUids = [];
              this.session.locked = false;
              this.app.render();
            }, 720);
          }
        }
        return true;
      }

      if (action === 's1-answer-math' && this.session) {
        const val = Number(el.dataset.val);
        const q = this.session.questions[this.session.index];
        if (val === q.ans) {
          global.LangugooAudio.audioSynth.playCorrect();
          this.session.score++;
          this.session.feedback = `🌟 太棒了！答案就是 ${q.ans}！`;
          this.app.render();
          setTimeout(() => {
            if (!this.session) return;
            this.session.index++;
            if (this.session.index >= this.session.questions.length) {
              this.session.finished = true;
              profile.stage1Progress.math.played++;
              profile.stage1Progress.math.bestScore = Math.max(profile.stage1Progress.math.bestScore, this.session.score);
              this.app.grantActivityReward(15, 1);
            } else {
              const nq = this.session.questions[this.session.index];
              this.session.feedback = null;
              global.LangugooAudio.ttsManager.speak(nq.promptEn.replace('+', 'plus').replace('-', 'minus').replace('= ?', 'equals how many?'));
            }
            this.app.render();
          }, 650);
        } else {
          global.LangugooAudio.audioSynth.playWrong();
          this.session.feedback = '差一點點！數數看畫面上的圖案再試一次～';
          this.app.render();
        }
        return true;
      }

      return false;
    }
  }

  global.LangugooStage1 = { Stage1Controller };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Stage1Controller };
  }
})(typeof window !== 'undefined' ? window : globalThis);
