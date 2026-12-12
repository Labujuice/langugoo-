(function (global) {
  'use strict';

  const TIER_INFO = {
    450: { name: '450 基礎啟航級', badge: 'Starter' },
    600: { name: '600 生活應用級', badge: 'Explorer' },
    750: { name: '750 進階表達級', badge: 'Builder' },
    850: { name: '850 少年英語達人', badge: 'Champion' },
    900: { name: '900+ 成人商務庫', badge: 'Business' }
  };

  const PREV_TIER_MAP = {
    600: 450,
    750: 600,
    850: 750
  };

  const NEXT_TIER_MAP = {
    450: 600,
    600: 750,
    750: 850
  };

  function shuffleArray(list) {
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

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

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
    const Storage = global.LangugooStorage;
    const words = global.LangugooVocabDB.vocabDB.queryWords({
      tier,
      tier5Unlocked: Boolean(profile && profile.parentSettings && profile.parentSettings.tier5Unlocked)
    });
    if (words.length === 0) return { total: 0, mastered: 0, learning: 0, pct: 0 };

    let mastered = 0;
    let learning = 0;
    for (const w of words) {
      const rec = profile.flashcardProgress && profile.flashcardProgress.cards
        ? profile.flashcardProgress.cards[w.id]
        : null;
      if (Storage && typeof Storage.isWordMastered === 'function') {
        if (Storage.isWordMastered(rec)) {
          mastered++;
        } else if (typeof Storage.isWordLearning === 'function' && Storage.isWordLearning(rec)) {
          learning++;
        }
      } else if (rec && Number(rec.box) >= 3) {
        mastered++;
      } else if (rec && Number(rec.box) >= 2) {
        learning++;
      }
    }

    return {
      total: words.length,
      mastered,
      learning,
      pct: Math.round((mastered / words.length) * 100)
    };
  }

  function buildAllTierMasteryMap(profile) {
    return {
      450: computeTierMastery(profile, 450),
      600: computeTierMastery(profile, 600),
      750: computeTierMastery(profile, 750),
      850: computeTierMastery(profile, 850)
    };
  }

  class Stage2Controller {
    constructor(app) {
      this.app = app;
      this.isFlipped = false;
      this.hasFlipped = false;
      this.blindMode = false;
      this.combo = 0;
      this.recallState = null; // { wordId, blindMode, choices, answered, correct, selectedIdx }
      this.wrongReviewWordId = null;
      this.lastAwardMsg = '';
    }

    ensureTodaySession(profile) {
      const Storage = global.LangugooStorage;
      const VocabDB = global.LangugooVocabDB.vocabDB;
      const today = Storage.getTodayDateStr();
      const fp = profile.flashcardProgress;
      const tier = fp.currentScoreTier || 450;

      if (!Array.isArray(fp.mistakeIds)) fp.mistakeIds = [];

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
        const mistakeSet = new Set(fp.mistakeIds);
        const dueIds = tierWords
          .filter((w) => {
            const rec = fp.cards[w.id];
            return mistakeSet.has(w.id) || (rec && rec.nextReviewDate <= today);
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
          rewardClaimed: !Storage.isDailyRewardAvailable(profile, 'stage2_flashcards', today)
        };
        this.isFlipped = false;
        this.hasFlipped = false;
        this.recallState = null;
        this.wrongReviewWordId = null;
        this.app.storage.save();
      }
    }

    ensureRecallState(profile, currentWord) {
      if (
        this.recallState &&
        this.recallState.wordId === currentWord.id &&
        (this.recallState.answered || this.recallState.blindMode === this.blindMode)
      ) {
        return this.recallState;
      }

      const VocabDB = global.LangugooVocabDB.vocabDB;
      const tier5Unlocked = Boolean(profile && profile.parentSettings && profile.parentSettings.tier5Unlocked);
      const sameTierWords = VocabDB.queryWords({
        tier: currentWord.scoreTier,
        tier5Unlocked
      });
      const fallbackPool = VocabDB.queryWords({ tier5Unlocked });

      const getLabel = (w) => (this.blindMode ? w.word : w.meaningZh);
      const targetLabel = getLabel(currentWord);

      const seenLabels = new Set([targetLabel]);
      const samePosCandidates = [];
      const otherCandidates = [];

      for (const w of shuffleArray(sameTierWords)) {
        if (w.id === currentWord.id) continue;
        const lbl = getLabel(w);
        if (!lbl || seenLabels.has(lbl)) continue;
        seenLabels.add(lbl);
        if (w.pos === currentWord.pos) samePosCandidates.push(w);
        else otherCandidates.push(w);
      }

      let distractors = [...samePosCandidates, ...otherCandidates].slice(0, 3);
      if (distractors.length < 3) {
        for (const w of shuffleArray(fallbackPool)) {
          if (w.id === currentWord.id) continue;
          const lbl = getLabel(w);
          if (!lbl || seenLabels.has(lbl)) continue;
          seenLabels.add(lbl);
          distractors.push(w);
          if (distractors.length >= 3) break;
        }
      }

      const choices = shuffleArray([
        { wordId: currentWord.id, label: targetLabel, isCorrect: true },
        ...distractors.map((d) => ({ wordId: d.id, label: getLabel(d), isCorrect: false }))
      ]);

      this.recallState = {
        wordId: currentWord.id,
        blindMode: this.blindMode,
        choices,
        answered: false,
        correct: false,
        selectedIdx: -1
      };
      return this.recallState;
    }

    _moveCardToQueueEnd(fp, wordId) {
      if (!fp.todaySession || !Array.isArray(fp.todaySession.cardIds)) return;
      const idx = fp.todaySession.cardIds.indexOf(wordId);
      if (idx !== -1 && fp.todaySession.cardIds.length > 1) {
        fp.todaySession.cardIds.splice(idx, 1);
        fp.todaySession.cardIds.push(wordId);
      }
    }

    _markNeedsPractice(profile, wordId, today) {
      const Storage = global.LangugooStorage;
      const fp = profile.flashcardProgress;
      fp.cards[wordId] = Storage.updateCardSM2(fp.cards[wordId], false, today);
      if (!Array.isArray(fp.mistakeIds)) fp.mistakeIds = [];
      if (!fp.mistakeIds.includes(wordId)) {
        fp.mistakeIds.push(wordId);
      }
      this._moveCardToQueueEnd(fp, wordId);
      this.combo = 0;
    }

    _checkTierAndCrownUnlocks(profile, activeTier) {
      const masteryMap = buildAllTierMasteryMap(profile);
      const fp = profile.flashcardProgress;
      if (!Array.isArray(fp.unlockedTiers)) fp.unlockedTiers = [450];

      const nextTier = NEXT_TIER_MAP[activeTier];
      if (
        nextTier &&
        masteryMap[activeTier] &&
        masteryMap[activeTier].pct >= global.LangugooStorage.TIER_UNLOCK_MASTERY_PCT &&
        !fp.unlockedTiers.includes(nextTier)
      ) {
        fp.unlockedTiers.push(nextTier);
        fp.unlockedTiers.sort((a, b) => a - b);
        global.LangugooAudio.audioSynth.playStarFanfare();
        this.app.showToast(`🎉 太棒了！${activeTier} 分掌握達 60%，已解鎖 ${nextTier} 分字庫！`);
      }

      const crownCheck = masteryMap[850];
      if (!fp.has850Crown && crownCheck && crownCheck.total > 0 && crownCheck.pct >= 80) {
        fp.has850Crown = true;
        fp.crownAwardedAt = new Date().toISOString();
        profile.appearance.equipped.crown850 = true;
        global.LangugooAudio.audioSynth.playVictory();
        this.app.showToast('👑 恭喜解鎖「Langugoo 850 少年英語達人畢業皇冠」！Pip 已戴上皇冠！');
      }
    }

    _renderTierPills(profile, activeTier, masteryMap) {
      const Storage = global.LangugooStorage;
      const allowedTiers = [450, 600, 750, 850];
      if (profile.parentSettings && profile.parentSettings.tier5Unlocked) allowedTiers.push(900);

      return allowedTiers.map((t) => {
        const unlocked = Storage.isTierUnlocked(profile, t, masteryMap);
        const prevTier = PREV_TIER_MAP[t];
        const prevPct = prevTier && masteryMap[prevTier] ? masteryMap[prevTier].pct : 0;
        const tooltip = unlocked
          ? (TIER_INFO[t] ? TIER_INFO[t].name : `${t} 分`)
          : `需前一級掌握達 60%（目前 ${prevPct}%）`;
        const cls = t === activeTier ? 'btn-primary' : 'btn-soft';
        const lockStyle = unlocked ? '' : 'opacity:0.65; background:#F1F5F9; color:#64748B; border-color:#CBD5E1;';
        return `
          <button class="btn btn-sm ${cls}"
            data-action="s2-switch-tier"
            data-tier="${t}"
            data-locked="${unlocked ? '0' : '1'}"
            title="${escapeAttr(tooltip)}"
            style="${lockStyle}">
            ${unlocked ? '' : '🔒 '}${t}${t === 900 ? '+' : ''} 分
          </button>`;
      }).join('');
    }

    render() {
      const profile = this.app.getActiveProfile();
      if (!profile) return '';

      this.ensureTodaySession(profile);
      const Storage = global.LangugooStorage;
      const today = Storage.getTodayDateStr();
      const fp = profile.flashcardProgress;
      const tier = fp.currentScoreTier || 450;
      const tierMeta = TIER_INFO[tier] || TIER_INFO[450];
      const sess = fp.todaySession;

      const masteryMap = buildAllTierMasteryMap(profile);
      const mastery = masteryMap[tier] || computeTierMastery(profile, tier);
      const crown850 = masteryMap[850];
      const tierPills = this._renderTierPills(profile, tier, masteryMap);
      const rewardAvailable = Storage.isDailyRewardAvailable(profile, 'stage2_flashcards', today);

      const remainingIds = sess.cardIds.filter((id) => !sess.completedIds.includes(id));

      if (this.wrongReviewWordId && !remainingIds.includes(this.wrongReviewWordId)) {
        this.wrongReviewWordId = null;
      }

      if (remainingIds.length === 0) {
        const statusMsg = rewardAvailable
          ? (this.lastAwardMsg || '你已經完成今天的抽卡任務，SM-2 記憶箱會自動幫你安排複習時間！')
          : '✅ 今日獎勵已領取，自由複習模式（可衝掌握度、不重複給金幣）';
        return `
          <div class="col" style="height:100%; justify-content:space-between;">
            <div class="row-between" style="flex-wrap:wrap;">
              <div class="row">
                <button class="btn btn-soft btn-sm" data-action="go-lobby">🏠 回大廳</button>
                <h2 style="margin:0;">📇 階段二：黃金分階目標單字卡</h2>
              </div>
              <div class="row" style="flex-wrap:wrap;">${tierPills}</div>
            </div>

            <div class="panel-card text-center" style="max-width:680px; margin:auto; gap:14px;">
              <div style="font-size:60px;">${fp.has850Crown ? '👑' : '🔥'}</div>
              <h2 style="margin:0;">今日 ${tier} 分等級 10 張單字卡完成！</h2>
              <p class="muted" style="margin:0; font-weight:700;">${statusMsg}</p>
              <div class="row" style="justify-content:center; gap:10px; flex-wrap:wrap;">
                <span class="badge-tag green">${tier} 分：已掌握 ${mastery.mastered} (box≥3) · 熟悉中 ${mastery.learning}（${mastery.pct}%）</span>
                <span class="badge-tag purple">850 達人皇冠進度：${crown850.pct}% / 80%</span>
                <span class="badge-tag blue">🔥 最高連擊 Combo ×${profile.economy.comboBest || this.combo}</span>
              </div>
              <div class="row" style="justify-content:center; margin-top:8px; flex-wrap:wrap;">
                <button class="btn btn-sky" data-action="s2-redraw-bonus">🎲 再隨機抽 10 張練習</button>
                <button class="btn btn-soft" data-action="go-lobby">🏠 回大廳看火焰</button>
              </div>
            </div>
          </div>`;
      }

      const activeWordId = this.wrongReviewWordId || remainingIds[0];
      const currentWord = global.LangugooVocabDB.vocabDB.getWordById(activeWordId);
      if (!currentWord) return '<p>找不到單字資料</p>';

      const cardRecord = fp.cards[currentWord.id];
      const boxNum = cardRecord ? cardRecord.box : 1;
      const doneCount = sess.completedIds.length;
      const recall = this.ensureRecallState(profile, currentWord);
      const isWrongReview = this.wrongReviewWordId === currentWord.id;
      const canAssess = recall.answered && this.hasFlipped;

      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(currentWord, profile.appearance, { width: 230, height: 132 });

      const verbFormsHtml = currentWord.forms
        ? `<div style="background:#EEF2FF; border-radius:12px; padding:6px 12px; font-size:12px; font-weight:700; color:#3730A3;">
             動詞四態：原形 <b>${currentWord.forms.base}</b> ｜ 過去式 <b>${currentWord.forms.past}</b> ｜ 過去分詞 <b>${currentWord.forms.pastParticiple}</b> ｜ V-ing <b>${currentWord.forms.presentParticiple}</b>
           </div>`
        : '';

      const recallChoicesHtml = recall.choices.map((ch, idx) => {
        let style = 'background:#FFFFFF; border:2px solid #CBD5E1; color:#1E293B; padding:7px 10px; font-size:14px; font-weight:800; border-radius:12px; cursor:pointer; width:100%; min-height:36px;';
        if (recall.answered) {
          if (ch.isCorrect) {
            style = 'background:#DCFCE7; border:2.5px solid #22C55E; color:#166534; padding:7px 10px; font-size:14px; font-weight:900; border-radius:12px; width:100%; min-height:36px;';
          } else if (idx === recall.selectedIdx) {
            style = 'background:#FFE4E6; border:2.5px solid #F43F5E; color:#9F1239; padding:7px 10px; font-size:14px; font-weight:800; border-radius:12px; width:100%; min-height:36px;';
          } else {
            style = 'background:#F8FAFC; border:2px solid #E2E8F0; color:#94A3B8; padding:7px 10px; font-size:14px; font-weight:700; border-radius:12px; width:100%; min-height:36px;';
          }
        }
        return `
          <button type="button"
            data-action="s2-recall-answer"
            data-word-id="${currentWord.id}"
            data-idx="${idx}"
            ${recall.answered ? 'disabled' : ''}
            style="${style}">
            ${this.app.escapeHtml(ch.label)}
          </button>`;
      }).join('');

      const frontWordHtml = this.blindMode
        ? `<div class="text-center">
             <div style="font-size:24px; font-weight:900; color:#0369A1; letter-spacing:2px;">🙈 盲聽猜字模式 (${currentWord.word.length} 字母)</div>
             <div class="muted" style="font-size:13px;">點擊 🔊 或 🐢 聽發音、看圖畫選出正確英文！</div>
           </div>`
        : `<div class="text-center">
             <div style="font-size:32px; font-weight:900; letter-spacing:0.5px; line-height:1.1;">${currentWord.word}</div>
             <div class="muted" style="font-size:14px;">${currentWord.phonetic}</div>
           </div>`;

      const backBannerHtml = isWrongReview
        ? `<div style="background:#FFE4E6; border:2px solid #FB7185; color:#9F1239; border-radius:12px; padding:6px 12px; font-size:13px; font-weight:800; width:100%; text-align:center;">
             ❌ 回想答錯囉！已標記「再練一下」並排到最後再複習，先看看正確例句吧！
           </div>`
        : (recall.answered && recall.correct
          ? `<div style="background:#DCFCE7; border:2px solid #4ADE80; color:#166534; border-radius:12px; padding:5px 12px; font-size:13px; font-weight:800; width:100%; text-align:center;">
               ✅ 回想答對！連擊 Combo ×${this.combo} — 請確認例句後完成下方評估
             </div>`
          : '');

      const assessRowHtml = isWrongReview
        ? `<div class="col" style="align-items:center; gap:4px;">
             <div class="muted" style="font-size:12px; font-weight:700;">這張單字已排到本輪最後再練習，看完例句即可換下一張！</div>
             <div class="row" style="justify-content:center; gap:16px; flex-wrap:wrap;">
               <button class="btn btn-berry btn-lg" data-action="s2-continue-after-wrong">🤔 再練一下（排到最後 · 繼續）</button>
               <button class="btn btn-leaf btn-lg" data-action="s2-assess" data-word-id="${currentWord.id}" data-remembered="1" disabled>⭕ 我記住了</button>
             </div>
           </div>`
        : `<div class="col" style="align-items:center; gap:4px;">
             ${canAssess ? '' : '<div class="muted" style="font-size:12px; font-weight:800; color:#B45309;">🔒 先完成上方回想測驗並翻面確認後才可評估</div>'}
             <div class="row" style="justify-content:center; gap:16px; flex-wrap:wrap;">
               <button class="btn btn-berry btn-lg" data-action="s2-assess" data-word-id="${currentWord.id}" data-remembered="0" ${canAssess ? '' : 'disabled'}>🤔 再練一下</button>
               <button class="btn btn-leaf btn-lg" data-action="s2-assess" data-word-id="${currentWord.id}" data-remembered="1" ${canAssess ? '' : 'disabled'}>⭕ 我記住了</button>
             </div>
           </div>`;

      return `
        <div class="col" style="height:100%; justify-content:space-between; gap:6px;">
          <div class="row-between" style="flex-wrap:wrap;">
            <div class="row">
              <button class="btn btn-soft btn-sm" data-action="go-lobby">🏠 回大廳</button>
              <h2 style="margin:0; font-size:20px;">📇 黃金分階單字卡 — ${tierMeta.name}</h2>
            </div>
            <div class="row" style="flex-wrap:wrap;">${tierPills}</div>
          </div>

          <div class="row-between" style="padding:0 6px; flex-wrap:wrap; gap:6px;">
            <div class="row" style="flex-wrap:wrap; gap:6px;">
              <span class="badge-tag blue">進度：${doneCount} / ${sess.cardIds.length} 張</span>
              <div style="width:140px;" class="progress-track"><div class="progress-fill" style="width:${Math.round((doneCount / sess.cardIds.length) * 100)}%;"></div></div>
              <span class="badge-tag green">已掌握 ${mastery.mastered} (box≥3) · 熟悉中 ${mastery.learning} (${mastery.pct}%)</span>
            </div>
            <div class="row" style="flex-wrap:wrap; gap:6px;">
              <span class="badge-tag ${this.combo >= 2 ? 'green' : 'gray'}">🔥 Combo ×${this.combo}</span>
              ${!rewardAvailable ? '<span class="badge-tag" style="background:#DCFCE7; color:#166534;">✅ 今日獎勵已領取，自由複習模式（可衝掌握度、不重複給金幣）</span>' : '<span class="badge-tag">🎁 完成今日 10 張領 +30 🧀 +1 ⭐</span>'}
              <span class="badge-tag ${fp.has850Crown ? 'green' : 'purple'}">${fp.has850Crown ? '👑 850 皇冠已解鎖' : `850 皇冠 ${crown850.pct}%/80%`}</span>
            </div>
          </div>

          <div class="flashcard-wrap" data-action="s2-flip">
            <div class="flashcard-inner ${this.isFlipped ? 'is-flipped' : ''}">
              <div class="flashcard-face front" style="padding:12px 20px; justify-content:space-between;">
                <div class="row-between" style="width:100%; gap:6px;">
                  <span class="badge-tag">${currentWord.scoreTier} 分 · ${currentWord.pos}</span>
                  <button type="button" class="btn btn-sm ${this.blindMode ? 'btn-sky' : 'btn-soft'}" data-action="s2-toggle-blind" style="font-size:12px; padding:4px 10px;">
                    ${this.blindMode ? '👁️ 盲聽圖猜字：開' : '👁️ 盲聽圖猜字模式'}
                  </button>
                  <span class="badge-tag green">Box ${boxNum} / 5</span>
                </div>

                <div>${sceneSvg}</div>

                ${frontWordHtml}

                <div class="row" style="justify-content:center; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-primary btn-sm" data-action="s2-speak-word" data-word="${escapeAttr(currentWord.word)}">🔊 正常發音</button>
                  <button type="button" class="btn btn-sky btn-sm" data-action="s2-speak-slow" data-word="${escapeAttr(currentWord.word)}">🐢 慢速拚讀 0.72x</button>
                </div>

                <div style="width:100%; background:#F8FAFC; border:2px solid #E2E8F0; border-radius:14px; padding:8px 10px;">
                  <div style="font-size:12px; font-weight:800; color:#475569; margin-bottom:5px; text-align:center;">
                    🧠 1-Tap 回想測驗：${this.blindMode ? '請依圖片與發音選出正確英文單字' : '請選出這個單字的正確中文意思'}
                  </div>
                  <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">
                    ${recallChoicesHtml}
                  </div>
                </div>
              </div>

              <div class="flashcard-face back" style="padding:14px 22px; justify-content:space-between;">
                <div class="row-between" style="width:100%;">
                  <span class="badge-tag blue">${currentWord.word} ${currentWord.phonetic} (${currentWord.pos})</span>
                  <span class="muted" style="font-size:13px; font-weight:800;">#${doneCount + 1} · ${currentWord.scoreTier} 黃金字庫</span>
                </div>
                ${backBannerHtml}
                <div style="font-size:30px; font-weight:900; color:#0369A1;">${currentWord.meaningZh}</div>
                ${verbFormsHtml}
                <div style="background:#FFFBEB; border:2px solid #FDE68A; border-radius:16px; padding:10px 16px; width:100%; text-align:center;">
                  <div style="font-size:18px; font-weight:800; line-height:1.4;">${highlightWordInSentence(currentWord.exampleEn, currentWord)}</div>
                  <div class="muted" style="font-size:14px; margin-top:4px;">${currentWord.exampleZh}</div>
                </div>
                <div class="row" style="flex-wrap:wrap; justify-content:center;">
                  <button type="button" class="btn btn-sky btn-sm" data-action="s2-speak-sentence" data-word="${escapeAttr(currentWord.exampleEn)}">🔊 朗讀完整例句</button>
                  <button type="button" class="btn btn-soft btn-sm" data-action="s2-speak-slow" data-word="${escapeAttr(currentWord.word)}">🐢 慢速單字</button>
                  <button type="button" class="btn btn-soft btn-sm" data-action="s2-flip">↩️ 翻回圖畫正面</button>
                </div>
              </div>
            </div>
          </div>

          ${assessRowHtml}
        </div>`;
    }

    handleAction(action, el) {
      const profile = this.app.getActiveProfile();
      if (!profile) return false;
      const Storage = global.LangugooStorage;
      const fp = profile.flashcardProgress;
      const today = Storage.getTodayDateStr();

      if (action === 's2-flip') {
        if (!this.recallState || !this.recallState.answered) {
          global.LangugooAudio.audioSynth.playClick();
          this.app.showToast('🧠 請先完成卡片上的回想測驗，就會自動翻面確認喔！');
          return true;
        }
        this.isFlipped = !this.isFlipped;
        if (this.isFlipped) this.hasFlipped = true;
        global.LangugooAudio.audioSynth.playFlip();
        this.app.render();
        return true;
      }

      if (action === 's2-toggle-blind') {
        this.blindMode = !this.blindMode;
        if (this.recallState && !this.recallState.answered) {
          this.recallState = null;
        }
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 's2-speak-word' || action === 's2-speak-sentence') {
        global.LangugooAudio.ttsManager.speak(el.dataset.word);
        return true;
      }

      if (action === 's2-speak-slow') {
        global.LangugooAudio.ttsManager.speakPhonicsOrSlow(el.dataset.word);
        return true;
      }

      if (action === 's2-recall-answer') {
        const wordId = el.dataset.wordId;
        const idx = Number(el.dataset.idx);
        const currentWord = global.LangugooVocabDB.vocabDB.getWordById(wordId);
        if (!currentWord) return true;

        const recall = this.ensureRecallState(profile, currentWord);
        if (recall.answered) return true;

        const chosen = recall.choices[idx];
        recall.answered = true;
        recall.selectedIdx = idx;

        if (chosen && chosen.isCorrect) {
          recall.correct = true;
          this.combo += 1;
          profile.economy.comboBest = Math.max(Number(profile.economy.comboBest) || 0, this.combo);
          global.LangugooAudio.audioSynth.playCombo(this.combo);
          this.isFlipped = true;
          this.hasFlipped = true;
        } else {
          recall.correct = false;
          global.LangugooAudio.audioSynth.playWrong();
          this._markNeedsPractice(profile, wordId, today);
          this.wrongReviewWordId = wordId;
          this.isFlipped = true;
          this.hasFlipped = true;
          global.LangugooAudio.ttsManager.speak(currentWord.word);
        }

        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 's2-continue-after-wrong') {
        this.wrongReviewWordId = null;
        this.isFlipped = false;
        this.hasFlipped = false;
        this.recallState = null;
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 's2-switch-tier') {
        const newTier = Number(el.dataset.tier);
        const masteryMap = buildAllTierMasteryMap(profile);
        if (!Storage.isTierUnlocked(profile, newTier, masteryMap)) {
          const prevTier = PREV_TIER_MAP[newTier];
          const prevPct = prevTier && masteryMap[prevTier] ? masteryMap[prevTier].pct : 0;
          global.LangugooAudio.audioSynth.playWrong();
          this.app.showToast(`🔒 ${newTier} 分級尚未解鎖！需前一級 (${prevTier} 分) 掌握達 60%（目前 ${prevPct}%）`);
          return true;
        }
        fp.currentScoreTier = newTier;
        if (fp.todaySession) fp.todaySession.cardIds = [];
        this.isFlipped = false;
        this.hasFlipped = false;
        this.recallState = null;
        this.wrongReviewWordId = null;
        this.combo = 0;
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
          .filter((w) => !Storage.isWordMastered(fp.cards[w.id]))
          .map((w) => w.id);
        const drawn = global.LangugooVocabDB.vocabDB.drawRandomWords({
          tier: fp.currentScoreTier,
          count: 10,
          dueIds: unmasteredIds,
          tier5Unlocked: profile.parentSettings.tier5Unlocked
        });
        fp.todaySession = {
          date: today,
          tier: fp.currentScoreTier,
          cardIds: drawn.map((w) => w.id),
          completedIds: [],
          rewardClaimed: !Storage.isDailyRewardAvailable(profile, 'stage2_flashcards', today)
        };
        this.isFlipped = false;
        this.hasFlipped = false;
        this.recallState = null;
        this.wrongReviewWordId = null;
        this.lastAwardMsg = '';
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 's2-assess') {
        const wordId = el.dataset.wordId;
        const remembered = el.dataset.remembered === '1';

        if (!this.recallState || this.recallState.wordId !== wordId || !this.recallState.answered || !this.hasFlipped) {
          this.app.showToast('🔒 先完成上方回想測驗並翻面確認後才可評估');
          return true;
        }
        if (this.wrongReviewWordId === wordId && remembered) {
          return true;
        }

        if (remembered) {
          fp.cards[wordId] = Storage.updateCardSM2(fp.cards[wordId], true, today);
          if (!fp.todaySession.completedIds.includes(wordId)) {
            fp.todaySession.completedIds.push(wordId);
          }
          if (Array.isArray(fp.mistakeIds) && Storage.isWordMastered(fp.cards[wordId])) {
            fp.mistakeIds = fp.mistakeIds.filter((id) => id !== wordId);
          }
          global.LangugooAudio.audioSynth.playCorrect();
        } else {
          this._markNeedsPractice(profile, wordId, today);
          global.LangugooAudio.audioSynth.playWrong();
        }

        this.isFlipped = false;
        this.hasFlipped = false;
        this.recallState = null;
        this.wrongReviewWordId = null;

        this._checkTierAndCrownUnlocks(profile, fp.currentScoreTier || 450);

        const remaining = fp.todaySession.cardIds.filter((id) => !fp.todaySession.completedIds.includes(id));
        if (remaining.length === 0) {
          const streakRes = Storage.recordDailyCompletion(profile, today);
          const claimRes = typeof this.app.claimDailyActivityReward === 'function'
            ? this.app.claimDailyActivityReward('stage2_flashcards', 30, 1)
            : Storage.claimDailyActivityReward(profile, 'stage2_flashcards', 30, 1, today);
          fp.todaySession.rewardClaimed = true;

          if (claimRes && claimRes.granted) {
            this.lastAwardMsg = '太棒了！完成今日 10 張單字卡，獲得 +30 🧀 起司金幣 ＆ +1 ⭐ 每日星星！';
          } else {
            this.lastAwardMsg = '✅ 今日獎勵已領取，自由複習模式（可衝掌握度、不重複給金幣）';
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
