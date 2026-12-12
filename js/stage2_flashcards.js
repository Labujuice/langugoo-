(function (global) {
  'use strict';

  const TIER_INFO = {
    450: { name: '450 基礎啟航級', badge: 'Starter' },
    600: { name: '600 生活應用級', badge: 'Explorer' },
    750: { name: '750 進階表達級', badge: 'Builder' },
    850: { name: '850 少年英語達人', badge: 'Champion' },
    900: { name: '900+ 成人商務庫', badge: 'Business' }
  };

  function highlightWordInSentence(sentence, wordObj) {
    if (!sentence || !wordObj) return sentence || '';
    const candidates = [wordObj.word];
    if (wordObj.forms) {
      candidates.push(
        wordObj.forms.base,
        wordObj.forms.past,
        wordObj.forms.pastParticiple,
        wordObj.forms.presentParticiple,
        wordObj.forms.thirdPerson
      );
    }
    const clean = candidates
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)
      .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const re = new RegExp(`\\b(${clean.join('|')})\\b`, 'gi');
    return sentence.replace(re, '<span class="target-highlight">$1</span>');
  }

  function computeTierMastery(profile, tier) {
    const words = global.LangugooVocabDB.vocabDB.queryWords({
      tier,
      tier5Unlocked: profile.parentSettings.tier5Unlocked
    });
    if (words.length === 0) return { total: 0, mastered: 0, pct: 0 };
    let mastered = 0;
    for (const w of words) {
      const rec = profile.flashcardProgress.cards[w.id];
      if (rec && (rec.box >= 2 || rec.correctCount >= 1)) mastered++;
    }
    return {
      total: words.length,
      mastered,
      pct: Math.round((mastered / words.length) * 100)
    };
  }

  class Stage2Controller {
    constructor(app) {
      this.app = app;
      this.isFlipped = false;
      this.lastAwardMsg = '';
    }

    ensureTodaySession(profile) {
      const Storage = global.LangugooStorage;
      const VocabDB = global.LangugooVocabDB.vocabDB;
      const today = Storage.getTodayDateStr();
      const fp = profile.flashcardProgress;
      const tier = fp.currentScoreTier || 450;

      // Rebuild today's 10-card randomized session if new day, tier changed, or empty
      if (
        !fp.todaySession ||
        fp.todaySession.date !== today ||
        fp.todaySession.tier !== tier ||
        !Array.isArray(fp.todaySession.cardIds) ||
        fp.todaySession.cardIds.length === 0
      ) {
        const tierWords = VocabDB.queryWords({
          tier,
          tier5Unlocked: profile.parentSettings.tier5Unlocked
        });
        const dueIds = tierWords
          .filter((w) => {
            const rec = fp.cards[w.id];
            return rec && rec.nextReviewDate <= today;
          })
          .map((w) => w.id);

        const drawn = VocabDB.drawRandomWords({
          tier,
          count: 10,
          dueIds,
          tier5Unlocked: profile.parentSettings.tier5Unlocked
        });

        fp.todaySession = {
          date: today,
          tier,
          cardIds: drawn.map((w) => w.id),
          completedIds: [],
          rewardClaimed: false
        };
        this.app.storage.save();
      }
    }

    render() {
      const profile = this.app.getActiveProfile();
      if (!profile) return '';

      this.ensureTodaySession(profile);
      const fp = profile.flashcardProgress;
      const tier = fp.currentScoreTier;
      const tierMeta = TIER_INFO[tier] || TIER_INFO[450];
      const sess = fp.todaySession;
      const remainingIds = sess.cardIds.filter((id) => !sess.completedIds.includes(id));
      const mastery = computeTierMastery(profile, tier);
      const crown850 = computeTierMastery(profile, 850);

      const allowedTiers = [450, 600, 750, 850];
      if (profile.parentSettings.tier5Unlocked) allowedTiers.push(900);

      const tierPills = allowedTiers.map((t) => `
        <button class="btn btn-sm ${t === tier ? 'btn-primary' : 'btn-soft'}" data-action="s2-switch-tier" data-tier="${t}">
          ${t}${t === 900 ? '+' : ''} 分
        </button>`).join('');

      if (remainingIds.length === 0) {
        return `
          <div class="col" style="height:100%; justify-content:space-between;">
            <div class="row-between">
              <div class="row">
                <button class="btn btn-soft btn-sm" data-action="go-lobby">🏠 回大廳</button>
                <h2 style="margin:0;">📇 階段二：黃金分階目標單字卡</h2>
              </div>
              <div class="row">${tierPills}</div>
            </div>

            <div class="panel-card text-center" style="max-width:640px; margin:auto; gap:14px;">
              <div style="font-size:60px;">${fp.has850Crown ? '👑' : '🔥'}</div>
              <h2 style="margin:0;">今日 ${tier} 分等級 10 張單字卡完成！</h2>
              <p class="muted" style="margin:0;">${this.lastAwardMsg || '你已經完成今天的抽卡任務，SM-2 記憶箱會自動幫你安排複習時間！'}</p>
              <div class="row" style="justify-content:center; gap:12px;">
                <span class="badge-tag green">目前 ${tier} 分掌握度：${mastery.mastered}/${mastery.total} (${mastery.pct}%)</span>
                <span class="badge-tag purple">850 達人皇冠進度：${crown850.pct}% / 80%</span>
              </div>
              <div class="row" style="justify-content:center; margin-top:8px;">
                <button class="btn btn-sky" data-action="s2-redraw-bonus">🎲 再隨機抽 10 張練習</button>
                <button class="btn btn-soft" data-action="go-lobby">🏠 回大廳看火焰</button>
              </div>
            </div>
          </div>`;
      }

      const currentWord = global.LangugooVocabDB.vocabDB.getWordById(remainingIds[0]);
      if (!currentWord) return '<p>找不到單字資料</p>';
      const cardRecord = fp.cards[currentWord.id];
      const boxNum = cardRecord ? cardRecord.box : 1;
      const doneCount = sess.completedIds.length;
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(currentWord, profile.appearance, { width: 320, height: 200 });

      const verbFormsHtml = currentWord.forms
        ? `<div style="background:#EEF2FF; border-radius:12px; padding:8px 14px; font-size:13px; font-weight:700; color:#3730A3;">
             動詞四態：原形 <b>${currentWord.forms.base}</b> ｜ 過去式 <b>${currentWord.forms.past}</b> ｜ 過去分詞 <b>${currentWord.forms.pastParticiple}</b> ｜ V-ing <b>${currentWord.forms.presentParticiple}</b>
           </div>`
        : '';

      return `
        <div class="col" style="height:100%; justify-content:space-between;">
          <div class="row-between">
            <div class="row">
              <button class="btn btn-soft btn-sm" data-action="go-lobby">🏠 回大廳</button>
              <h2 style="margin:0;">📇 黃金分階單字卡 — ${tierMeta.name}</h2>
            </div>
            <div class="row">${tierPills}</div>
          </div>

          <div class="row-between" style="padding:0 12px;">
            <span class="badge-tag blue">今日進度：${doneCount} / ${sess.cardIds.length} 張（真隨機出字）</span>
            <div style="width:260px;" class="progress-track"><div class="progress-fill" style="width:${Math.round((doneCount / sess.cardIds.length) * 100)}%;"></div></div>
            <span class="badge-tag ${fp.has850Crown ? 'green' : 'purple'}">${fp.has850Crown ? '👑 850 達人皇冠已解鎖！' : `850 皇冠進度 ${crown850.pct}% / 80%`}</span>
          </div>

          <div class="flashcard-wrap" data-action="s2-flip">
            <div class="flashcard-inner ${this.isFlipped ? 'is-flipped' : ''}">
              <div class="flashcard-face front">
                <div class="row-between" style="width:100%;">
                  <span class="badge-tag">${currentWord.scoreTier} 分 · ${currentWord.pos}</span>
                  <span class="badge-tag green">SM-2 記憶箱 Box ${boxNum} / 5</span>
                </div>
                <div>${sceneSvg}</div>
                <div class="text-center">
                  <div style="font-size:40px; font-weight:900; letter-spacing:0.5px;">${currentWord.word}</div>
                  <div class="muted" style="font-size:16px;">${currentWord.phonetic}</div>
                </div>
                <div class="row">
                  <button class="btn btn-primary btn-sm" data-action="s2-speak-word" data-word="${currentWord.word}">🔊 單字發音</button>
                  <span class="muted" style="font-size:13px;">👆 點擊卡片翻面看情境例句</span>
                </div>
              </div>

              <div class="flashcard-face back">
                <div class="row-between" style="width:100%;">
                  <span class="badge-tag blue">${currentWord.word} (${currentWord.pos})</span>
                  <span class="muted" style="font-size:13px;">ID: ${currentWord.id}</span>
                </div>
                <div style="font-size:32px; font-weight:900; color:#0369A1;">${currentWord.meaningZh}</div>
                ${verbFormsHtml}
                <div style="background:#FFFBEB; border:2px solid #FDE68A; border-radius:16px; padding:12px 18px; width:100%; text-align:center;">
                  <div style="font-size:19px; font-weight:800; line-height:1.4;">${highlightWordInSentence(currentWord.exampleEn, currentWord)}</div>
                  <div class="muted" style="font-size:15px; margin-top:6px;">${currentWord.exampleZh}</div>
                </div>
                <div class="row">
                  <button class="btn btn-sky btn-sm" data-action="s2-speak-sentence" data-word="${currentWord.exampleEn.replace(/"/g, '&quot;')}">🔊 朗讀完整例句</button>
                  <button class="btn btn-soft btn-sm" data-action="s2-flip">↩️ 翻回圖畫正面</button>
                </div>
              </div>
            </div>
          </div>

          <div class="row" style="justify-content:center; gap:18px;">
            <button class="btn btn-berry btn-lg" data-action="s2-assess" data-word-id="${currentWord.id}" data-remembered="0">🤔 再練一下</button>
            <button class="btn btn-leaf btn-lg" data-action="s2-assess" data-word-id="${currentWord.id}" data-remembered="1">⭕ 我記住了</button>
          </div>
        </div>`;
    }

    handleAction(action, el) {
      const profile = this.app.getActiveProfile();
      if (!profile) return false;
      const Storage = global.LangugooStorage;
      const fp = profile.flashcardProgress;

      if (action === 's2-flip') {
        this.isFlipped = !this.isFlipped;
        global.LangugooAudio.audioSynth.playFlip();
        this.app.render();
        return true;
      }

      if (action === 's2-speak-word' || action === 's2-speak-sentence') {
        global.LangugooAudio.ttsManager.speak(el.dataset.word);
        return true;
      }

      if (action === 's2-switch-tier') {
        const newTier = Number(el.dataset.tier);
        if (newTier === 900 && !profile.parentSettings.tier5Unlocked) return true;
        fp.currentScoreTier = newTier;
        fp.todaySession.cardIds = [];
        this.isFlipped = false;
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 's2-redraw-bonus') {
        const tierWords = global.LangugooVocabDB.vocabDB.queryWords({
          tier: fp.currentScoreTier,
          tier5Unlocked: profile.parentSettings.tier5Unlocked
        });
        const unmasteredIds = tierWords
          .filter((w) => {
            const rec = fp.cards[w.id];
            return !rec || rec.box < 2;
          })
          .map((w) => w.id);
        const drawn = global.LangugooVocabDB.vocabDB.drawRandomWords({
          tier: fp.currentScoreTier,
          count: 10,
          dueIds: unmasteredIds,
          tier5Unlocked: profile.parentSettings.tier5Unlocked
        });
        fp.todaySession = {
          date: Storage.getTodayDateStr(),
          tier: fp.currentScoreTier,
          cardIds: drawn.map((w) => w.id),
          completedIds: [],
          rewardClaimed: Boolean(fp.todaySession && fp.todaySession.rewardClaimed)
        };
        this.isFlipped = false;
        this.lastAwardMsg = '';
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 's2-assess') {
        const wordId = el.dataset.wordId;
        const remembered = el.dataset.remembered === '1';
        const today = Storage.getTodayDateStr();

        fp.cards[wordId] = Storage.updateCardSM2(fp.cards[wordId], remembered, today);
        if (!fp.todaySession.completedIds.includes(wordId)) {
          fp.todaySession.completedIds.push(wordId);
        }
        this.isFlipped = false;

        if (remembered) {
          global.LangugooAudio.audioSynth.playCorrect();
        } else {
          global.LangugooAudio.audioSynth.playWrong();
        }

        // Check 850 Junior English Champion Graduation Crown (>= 80%)
        const crownCheck = computeTierMastery(profile, 850);
        if (!fp.has850Crown && crownCheck.total > 0 && crownCheck.pct >= 80) {
          fp.has850Crown = true;
          fp.crownAwardedAt = new Date().toISOString();
          profile.appearance.equipped.crown850 = true;
          global.LangugooAudio.audioSynth.playVictory();
          this.app.showToast('👑 恭喜解鎖「Langugoo 850 少年英語達人畢業皇冠」！Pip 已戴上皇冠！');
        }

        // Check completion of all 10 cards
        const remaining = fp.todaySession.cardIds.filter((id) => !fp.todaySession.completedIds.includes(id));
        if (remaining.length === 0) {
          const streakRes = Storage.recordDailyCompletion(profile, today);
          if (!fp.todaySession.rewardClaimed) {
            fp.todaySession.rewardClaimed = true;
            this.app.grantActivityReward(30, 1);
            this.lastAwardMsg = '太棒了！完成今日 10 張單字卡，獲得 +30 🧀 起司金幣 ＆ +1 ⭐ 每日星星！';
          } else {
            this.app.grantActivityReward(10, 0);
            this.lastAwardMsg = '加碼複習完成！獲得 +10 🧀 起司金幣！';
          }
          if (streakRes.awardedShield) {
            this.app.showToast('🛡️ 連續打卡滿 8 天！獲得「凍結火焰護盾」+1！');
          } else if (streakRes.incremented) {
            this.app.showToast(`🔥 連勝火焰燃燒中！已連續 ${streakRes.streak} 天！`);
          }
          global.LangugooAudio.audioSynth.playVictory();
        }

        this.app.storage.save();
        this.app.render();
        return true;
      }

      return false;
    }
  }

  global.LangugooStage2 = { Stage2Controller, highlightWordInSentence, computeTierMastery, TIER_INFO };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Stage2Controller, highlightWordInSentence, computeTierMastery, TIER_INFO };
  }
})(typeof window !== 'undefined' ? window : globalThis);
