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

  const ALPHABET_LOWER = 'abcdefghijklmnopqrstuvwxyz'.split('');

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

    if (Storage && typeof Storage.getMasteryBreakdown === 'function') {
      const bd = Storage.getMasteryBreakdown(profile, words);
      return {
        total: bd.total,
        mastered: bd.mastered,
        learning: bd.learning,
        pct: bd.masteredPct,
        learningPct: bd.learningPct
      };
    }

    if (words.length === 0) return { total: 0, mastered: 0, learning: 0, pct: 0, learningPct: 0 };

    let mastered = 0;
    let learning = 0;
    for (const w of words) {
      const rec = profile && profile.flashcardProgress && profile.flashcardProgress.cards
        ? profile.flashcardProgress.cards[w.id]
        : null;
      const box = rec ? Number(rec.box) || 0 : 0;
      if (box >= 3) {
        mastered++;
      } else if (box === 2) {
        learning++;
      }
    }

    return {
      total: words.length,
      mastered,
      learning,
      pct: Math.round((mastered / words.length) * 100),
      learningPct: Math.round((learning / words.length) * 100)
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

  function getRetrievalModeForBox(boxNum, manualBlind = false) {
    const box = Math.max(1, Number(boxNum) || 1);
    if (box === 1) {
      return manualBlind ? 'box2_blind_word' : 'box1_meaning';
    }
    if (box === 2) return 'box2_blind_word';
    if (box === 3) return 'box3_tile_spell';
    return 'box4_produce';
  }

  class Stage2Controller {
    constructor(app) {
      this.app = app;
      this.isFlipped = false;
      this.hasFlipped = false;
      this.blindMode = false;
      this.combo = 0;
      this.recallState = null;
      this.wrongReviewWordId = null;
      this.lastAwardMsg = '';
    }

    _stopRecorderAudio() {
      const recorder = global.LangugooAudio && global.LangugooAudio.speakingRecorder;
      if (!recorder) return;
      if (typeof recorder.stopPlayback === 'function') {
        recorder.stopPlayback();
      }
      if (typeof recorder.isRecording === 'function' && recorder.isRecording() && typeof recorder.stop === 'function') {
        recorder.stop().catch(() => {});
      }
    }

    _resolveThemeInfo(themeId) {
      const groups = (global.LangugooVocabDB && global.LangugooVocabDB.THEME_GROUPS) || {};
      if (themeId && groups[themeId]) {
        return {
          id: themeId,
          titleZh: groups[themeId].titleZh,
          icon: groups[themeId].icon || '📚',
          label: `${groups[themeId].icon || '📚'} ${groups[themeId].titleZh}`
        };
      }
      return null;
    }

    _pickSessionCards(profile, tier, today, opts = {}) {
      const Storage = global.LangugooStorage;
      const VocabDBMod = global.LangugooVocabDB;
      const VocabDB = VocabDBMod.vocabDB;
      const fp = profile.flashcardProgress;
      const cards = fp.cards || {};
      const tier5Unlocked = Boolean(profile.parentSettings && profile.parentSettings.tier5Unlocked);

      const tierWords = VocabDB.queryWords({ tier, tier5Unlocked });
      const mistakeSet = new Set(Array.isArray(fp.mistakeIds) ? fp.mistakeIds : []);

      // 1. Due review cards (mistakeIds or nextReviewDate <= today), randomly shuffled first
      const dueWords = tierWords.filter((w) => {
        const rec = cards[w.id];
        if (opts.bonusMode) {
          return mistakeSet.has(w.id) || (rec && !Storage.isWordMastered(rec) && rec.nextReviewDate <= today);
        }
        return mistakeSet.has(w.id) || (rec && rec.nextReviewDate <= today);
      });
      const reviewPicked = shuffleArray(dueWords).slice(0, 10);
      const pickedIds = new Set(reviewPicked.map((w) => w.id));
      const neededNew = Math.max(0, 10 - reviewPicked.length);

      let newPicked = [];
      let chosenThemeId = null;

      // 2. Fill remaining slots with coherent thematic unit words
      if (neededNew > 0) {
        const remainingPool = tierWords.filter((w) => !pickedIds.has(w.id));
        const themeStats = new Map();
        const resolveTheme = typeof VocabDBMod.resolveWordTheme === 'function'
          ? VocabDBMod.resolveWordTheme
          : () => 'daily_life';

        for (const w of remainingPool) {
          const tid = resolveTheme(w);
          if (!themeStats.has(tid)) {
            themeStats.set(tid, { id: tid, unseenCount: 0, unmasteredCount: 0, totalCount: 0 });
          }
          const st = themeStats.get(tid);
          st.totalCount += 1;
          if (!cards[w.id]) st.unseenCount += 1;
          if (!Storage.isWordMastered(cards[w.id])) st.unmasteredCount += 1;
        }

        const statsList = Array.from(themeStats.values());
        let candidates = statsList.filter((st) => st.unseenCount >= neededNew);
        if (candidates.length === 0) {
          candidates = statsList.filter((st) => st.unseenCount > 0);
          if (candidates.length > 0) {
            const maxUnseen = Math.max(...candidates.map((c) => c.unseenCount));
            candidates = candidates.filter((c) => c.unseenCount === maxUnseen);
          }
        }
        if (candidates.length === 0) {
          candidates = statsList.filter((st) => st.unmasteredCount > 0);
        }
        if (candidates.length === 0) {
          candidates = statsList;
        }

        if (candidates.length > 0) {
          chosenThemeId = shuffleArray(candidates)[0].id;
          const knownIds = Object.keys(cards);
          const excludeList = Array.from(pickedIds);

          if (typeof VocabDB.getThematicNewWords === 'function') {
            newPicked = VocabDB.getThematicNewWords({
              theme: chosenThemeId,
              tier,
              count: neededNew,
              excludeIds: excludeList,
              knownIds,
              tier5Unlocked
            });
          } else {
            newPicked = VocabDB.drawRandomWords({
              tier,
              theme: chosenThemeId,
              count: neededNew,
              excludeIds: excludeList,
              tier5Unlocked
            });
          }

          for (const w of newPicked) pickedIds.add(w.id);

          // Top up if the chosen theme had fewer than neededNew remaining words
          if (newPicked.length < neededNew) {
            const stillNeeded = neededNew - newPicked.length;
            const extra = typeof VocabDB.getThematicNewWords === 'function'
              ? VocabDB.getThematicNewWords({
                  tier,
                  count: stillNeeded,
                  excludeIds: Array.from(pickedIds),
                  knownIds,
                  tier5Unlocked
                })
              : VocabDB.drawRandomWords({
                  tier,
                  count: stillNeeded,
                  excludeIds: Array.from(pickedIds),
                  tier5Unlocked
                });
            newPicked = newPicked.concat(extra);
          }
        }
      }

      const combined = reviewPicked.concat(newPicked);
      const newWordIds = combined.filter((w) => !cards[w.id]).map((w) => w.id);
      const themeMeta = this._resolveThemeInfo(chosenThemeId);
      const themeLabel = themeMeta
        ? themeMeta.label
        : (reviewPicked.length > 0 && newPicked.length === 0 ? '🔀 綜合智慧複習' : '📚 核心詞彙探索');

      return {
        cardIds: combined.map((w) => w.id),
        newWordIds,
        themeId: chosenThemeId,
        themeLabel
      };
    }

    ensureTodaySession(profile) {
      const Storage = global.LangugooStorage;
      const today = Storage.getTodayDateStr();
      const fp = profile.flashcardProgress;
      const tier = fp.currentScoreTier || 450;

      if (!Array.isArray(fp.mistakeIds)) fp.mistakeIds = [];

      // Rebuild today's 10-card session if new day, tier changed, or empty
      if (
        !fp.todaySession ||
        fp.todaySession.date !== today ||
        fp.todaySession.tier !== tier ||
        !Array.isArray(fp.todaySession.cardIds) ||
        fp.todaySession.cardIds.length === 0
      ) {
        const picked = this._pickSessionCards(profile, tier, today, { bonusMode: false });
        fp.todaySession = {
          date: today,
          tier,
          cardIds: picked.cardIds,
          completedIds: [],
          newWordIds: picked.newWordIds,
          themeId: picked.themeId,
          themeLabel: picked.themeLabel,
          rewardClaimed: !Storage.isDailyRewardAvailable(profile, 'stage2_flashcards', today)
        };
        this.isFlipped = false;
        this.hasFlipped = false;
        this.recallState = null;
        this.wrongReviewWordId = null;
        this.app.storage.save();
      }
    }

    ensureRecallState(profile, currentWord, boxNum = 1) {
      const mode = getRetrievalModeForBox(boxNum, this.blindMode);
      if (
        this.recallState &&
        this.recallState.wordId === currentWord.id &&
        (this.recallState.answered || this.recallState.mode === mode)
      ) {
        return this.recallState;
      }

      if (mode === 'box3_tile_spell') {
        const lower = String(currentWord.word || '').trim().toLowerCase();
        const wordLetters = lower.split('');
        const wordSet = new Set(wordLetters);
        const decoyPool = shuffleArray(ALPHABET_LOWER.filter((ch) => !wordSet.has(ch)));
        const decoys = decoyPool.length >= 3
          ? decoyPool.slice(0, 3)
          : shuffleArray(ALPHABET_LOWER).slice(0, 3);
        const tiles = shuffleArray(
          wordLetters.concat(decoys).map((ch, idx) => ({
            uid: `${idx}_${ch}`,
            ch,
            used: false
          }))
        );
        this.recallState = {
          wordId: currentWord.id,
          mode,
          blindMode: true,
          tiles,
          tileInput: [],
          targetWord: lower,
          answered: false,
          correct: false
        };
        return this.recallState;
      }

      if (mode === 'box4_produce') {
        this.recallState = {
          wordId: currentWord.id,
          mode,
          blindMode: true,
          typedText: '',
          targetWord: String(currentWord.word || '').trim().toLowerCase(),
          answered: false,
          correct: false
        };
        return this.recallState;
      }

      // box1_meaning or box2_blind_word (4-choice same-POS distractors, no POS labels)
      const isBlind = mode === 'box2_blind_word';
      const VocabDB = global.LangugooVocabDB.vocabDB;
      const tier5Unlocked = Boolean(profile && profile.parentSettings && profile.parentSettings.tier5Unlocked);
      const sameTierWords = VocabDB.queryWords({
        tier: currentWord.scoreTier,
        tier5Unlocked
      });
      const fallbackPool = VocabDB.queryWords({ tier5Unlocked });

      const getLabel = (w) => (isBlind ? w.word : w.meaningZh);
      const targetLabel = getLabel(currentWord);

      const seenLabels = new Set([targetLabel]);
      const samePosCandidates = [];
      const otherCandidates = [];
      const samePosCountInTier = sameTierWords.filter((w) => w.pos === currentWord.pos).length;

      for (const w of shuffleArray(sameTierWords)) {
        if (w.id === currentWord.id) continue;
        const lbl = getLabel(w);
        if (!lbl || seenLabels.has(lbl)) continue;
        seenLabels.add(lbl);
        if (w.pos === currentWord.pos) samePosCandidates.push(w);
        else otherCandidates.push(w);
      }

      let distractors = samePosCountInTier >= 4 && samePosCandidates.length >= 3
        ? samePosCandidates.slice(0, 3)
        : [...samePosCandidates, ...otherCandidates].slice(0, 3);

      if (distractors.length < 3) {
        const globalSamePos = [];
        const globalOther = [];
        for (const w of shuffleArray(fallbackPool)) {
          if (w.id === currentWord.id) continue;
          const lbl = getLabel(w);
          if (!lbl || seenLabels.has(lbl)) continue;
          seenLabels.add(lbl);
          if (w.pos === currentWord.pos) globalSamePos.push(w);
          else globalOther.push(w);
        }
        distractors = distractors.concat([...globalSamePos, ...globalOther]).slice(0, 3);
      }

      const choices = shuffleArray([
        { wordId: currentWord.id, label: targetLabel, isCorrect: true },
        ...distractors.map((d) => ({ wordId: d.id, label: getLabel(d), isCorrect: false }))
      ]);

      this.recallState = {
        wordId: currentWord.id,
        mode,
        blindMode: isBlind,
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

    _finishRecall(profile, currentWord, isCorrect, today) {
      const Storage = global.LangugooStorage;
      const recall = this.recallState;
      if (!recall) return;

      recall.answered = true;
      recall.correct = Boolean(isCorrect);

      if (Storage && typeof Storage.recordAnalyticsEvent === 'function') {
        Storage.recordAnalyticsEvent(profile, {
          type: 'recall',
          pos: currentWord.pos,
          wordId: currentWord.id,
          correct: Boolean(isCorrect)
        }, today);
      }

      if (isCorrect) {
        this.combo += 1;
        profile.economy.comboBest = Math.max(Number(profile.economy.comboBest) || 0, this.combo);
        global.LangugooAudio.audioSynth.playCombo(this.combo);
        this.isFlipped = true;
        this.hasFlipped = true;
      } else {
        global.LangugooAudio.audioSynth.playWrong();
        this._markNeedsPractice(profile, currentWord.id, today);
        this.wrongReviewWordId = currentWord.id;
        this.isFlipped = true;
        this.hasFlipped = true;
        global.LangugooAudio.ttsManager.speak(currentWord.word);
      }

      this.app.storage.save();
      this.app.render();
    }

    _submitProduceRecall() {
      const profile = this.app.getActiveProfile();
      if (!profile) return;
      const recall = this.recallState;
      if (!recall || recall.mode !== 'box4_produce' || recall.answered) return;

      const inputEl = typeof document !== 'undefined' ? document.getElementById('s2-produce-input') : null;
      const rawVal = inputEl ? inputEl.value : (recall.typedText || '');
      recall.typedText = rawVal;
      const cleaned = String(rawVal || '').trim().toLowerCase();

      if (!cleaned) {
        global.LangugooAudio.audioSynth.playClick();
        this.app.showToast('✍️ 請先輸入英文單字再送出答案喔！');
        const elAfter = typeof document !== 'undefined' ? document.getElementById('s2-produce-input') : null;
        if (elAfter) elAfter.focus();
        return;
      }

      const currentWord = global.LangugooVocabDB.vocabDB.getWordById(recall.wordId);
      if (!currentWord) return;
      const today = global.LangugooStorage.getTodayDateStr();
      const isCorrect = cleaned === String(currentWord.word || '').trim().toLowerCase();
      this._finishRecall(profile, currentWord, isCorrect, today);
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
        if (profile.tenseProgress && global.LangugooStorage && typeof global.LangugooStorage.getUnlockedTensesForProfile === 'function') {
          profile.tenseProgress.unlockedTenses = global.LangugooStorage.getUnlockedTensesForProfile(profile);
        }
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
        const ariaLabel = unlocked
          ? `切換至 ${t}${t === 900 ? '+' : ''} 分詞彙字庫`
          : `${t} 分級尚未解鎖，${tooltip}`;
        const cls = t === activeTier ? 'btn-primary' : 'btn-soft';
        const lockStyle = unlocked ? '' : 'opacity:0.65; background:#F1F5F9; color:#64748B; border-color:#CBD5E1;';
        return `
          <button type="button" class="btn btn-sm ${cls}"
            data-action="s2-switch-tier"
            data-tier="${t}"
            data-locked="${unlocked ? '0' : '1'}"
            aria-label="${escapeAttr(ariaLabel)}"
            title="${escapeAttr(tooltip)}"
            style="${lockStyle}">
            ${unlocked ? '' : '🔒 '}${t}${t === 900 ? '+' : ''} 分
          </button>`;
      }).join('');
    }

    _renderMasteryPills(mastery) {
      return `
        <span class="badge-tag green">✅ 已精熟 (box≥3)：${mastery.mastered}/${mastery.total} 字 (${mastery.pct}%)</span>
        <span class="badge-tag blue">🌱 學習中 (box=2)：${mastery.learning} 字 (${mastery.learningPct}%)</span>
      `;
    }

    _renderFrontRecallPanel(profile, currentWord, boxNum, recall) {
      const mode = recall.mode;

      if (mode === 'box1_meaning' || mode === 'box2_blind_word') {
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
              data-word-id="${escapeAttr(currentWord.id)}"
              data-idx="${idx}"
              aria-label="選擇答案：${escapeAttr(ch.label)}"
              ${recall.answered ? 'disabled' : ''}
              style="${style}">
              ${this.app.escapeHtml(ch.label)}
            </button>`;
        }).join('');

        const promptTitle = mode === 'box2_blind_word'
          ? '🧠 盲聽看圖選字：請依圖畫與發音選出正確英文單字'
          : '🧠 1-Tap 回想測驗：請選出這個單字的正確中文意思';

        return `
          <div class="s2-no-flip" style="width:100%; background:#F8FAFC; border:2px solid #E2E8F0; border-radius:14px; padding:8px 10px;">
            <div style="font-size:12px; font-weight:800; color:#475569; margin-bottom:5px; text-align:center;">
              ${promptTitle}
            </div>
            <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">
              ${recallChoicesHtml}
            </div>
          </div>`;
      }

      if (mode === 'box3_tile_spell') {
        const targetLen = (recall.targetWord || currentWord.word || '').length;
        const slots = [];
        for (let i = 0; i < targetLen; i++) {
          const placed = recall.tileInput[i];
          if (placed) {
            slots.push(`
              <button type="button"
                data-action="s2-tile-remove"
                data-pos="${i}"
                aria-label="移除第 ${i + 1} 格字母 ${escapeAttr(placed.ch)}"
                ${recall.answered ? 'disabled' : ''}
                style="min-width:30px; height:32px; padding:0 6px; border-radius:8px; border:2px solid #0284C7; background:#E0F2FE; color:#0369A1; font-weight:900; font-size:16px; cursor:pointer;">
                ${this.app.escapeHtml(placed.ch)}
              </button>`);
          } else {
            slots.push(`
              <span style="display:inline-flex; align-items:center; justify-content:center; min-width:28px; height:32px; border-radius:8px; border:2px dashed #CBD5E1; background:#FFFFFF; color:#94A3B8; font-weight:900; font-size:15px;">_</span>`);
          }
        }

        const tilesHtml = recall.tiles.map((tile, tIdx) => `
          <button type="button"
            class="btn btn-sm ${tile.used ? 'btn-soft' : 'btn-sky'}"
            data-action="s2-tile-pick"
            data-tile-idx="${tIdx}"
            aria-label="選擇字母 ${escapeAttr(tile.ch)}"
            ${tile.used || recall.answered ? 'disabled' : ''}
            style="min-width:34px; height:32px; padding:2px 8px; font-size:15px; font-weight:900; ${tile.used ? 'opacity:0.35;' : ''}">
            ${this.app.escapeHtml(tile.ch)}
          </button>`).join('');

        return `
          <div class="s2-no-flip" style="width:100%; background:#F8FAFC; border:2px solid #E2E8F0; border-radius:14px; padding:8px 10px; display:flex; flex-direction:column; gap:6px;">
            <div class="row-between" style="flex-wrap:wrap; gap:6px; justify-content:center;">
              <span style="font-size:12px; font-weight:800; color:#475569;">🧩 Box 3 聽音拼字檢索 · 中文提示：</span>
              <span style="font-size:15px; font-weight:900; color:#0369A1;">${this.app.escapeHtml(currentWord.meaningZh)}</span>
            </div>
            <div class="row" style="justify-content:center; gap:5px; flex-wrap:wrap;">
              ${slots.join('')}
            </div>
            <div class="row" style="justify-content:center; gap:5px; flex-wrap:wrap;">
              ${tilesHtml}
            </div>
            <div class="row" style="justify-content:center; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-soft btn-sm" data-action="s2-tile-backspace" aria-label="退回一個字母" ${recall.answered || recall.tileInput.length === 0 ? 'disabled' : ''}>⌫ 退一格</button>
              <button type="button" class="btn btn-soft btn-sm" data-action="s2-tile-clear" aria-label="清除全部字母" ${recall.answered || recall.tileInput.length === 0 ? 'disabled' : ''}>🧹 清除</button>
              <button type="button" class="btn btn-primary btn-sm" data-action="s2-tile-submit" aria-label="送出拼字答案" ${recall.answered ? 'disabled' : ''}>✅ 送出拼字</button>
            </div>
          </div>`;
      }

      // box4_produce: Chinese meaning ONLY + text input (no letter bank!)
      return `
        <div class="s2-no-flip" style="width:100%; background:#F8FAFC; border:2px solid #E2E8F0; border-radius:14px; padding:10px 12px; display:flex; flex-direction:column; gap:8px; align-items:center;">
          <div style="font-size:12px; font-weight:800; color:#475569; text-align:center;">
            ✍️ Box ${boxNum} 中翻英獨立拼寫：請根據圖畫與中文意思直接輸入英文單字
          </div>
          <div style="font-size:24px; font-weight:900; color:#0369A1; line-height:1.15;">
            ${this.app.escapeHtml(currentWord.meaningZh)}
          </div>
          <div class="row" style="width:100%; max-width:420px; justify-content:center; gap:8px;">
            <input id="s2-produce-input"
              type="text"
              autocomplete="off"
              autocapitalize="none"
              spellcheck="false"
              data-action="s2-produce-input"
              aria-label="請輸入英文單字"
              placeholder="輸入英文單字後按 Enter..."
              value="${escapeAttr(recall.typedText || '')}"
              ${recall.answered ? 'disabled' : ''}
              style="flex:1; min-width:160px; padding:8px 12px; border-radius:12px; border:2.5px solid #93C5FD; font-size:16px; font-weight:800; color:#1E293B; outline:none;" />
            <button type="button"
              class="btn btn-primary btn-sm"
              data-action="s2-produce-submit"
              aria-label="送出英文拼寫答案"
              ${recall.answered ? 'disabled' : ''}>
              ✅ 送出
            </button>
          </div>
        </div>`;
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
      const isJunior = profile.ageGroup === 'junior';

      const masteryMap = buildAllTierMasteryMap(profile);
      const mastery = masteryMap[tier] || computeTierMastery(profile, tier);
      const crown850 = masteryMap[850];
      const tierPills = this._renderTierPills(profile, tier, masteryMap);
      const rewardAvailable = Storage.isDailyRewardAvailable(profile, 'stage2_flashcards', today);
      const masteryPillsHtml = this._renderMasteryPills(mastery);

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
                <button type="button" class="btn btn-soft btn-sm" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
                <h2 style="margin:0;">📇 階段二：黃金分階目標單字卡</h2>
              </div>
              <div class="row" style="flex-wrap:wrap;">${tierPills}</div>
            </div>

            <div class="panel-card text-center" style="max-width:720px; margin:auto; gap:14px;">
              <div style="font-size:60px;">${fp.has850Crown ? '👑' : '🔥'}</div>
              <h2 style="margin:0;">今日 ${tier} 分等級 10 張單字卡完成！</h2>
              <p class="muted" style="margin:0; font-weight:700;">${statusMsg}</p>
              <div class="row" style="justify-content:center; gap:10px; flex-wrap:wrap;">
                ${masteryPillsHtml}
                <span class="badge-tag purple">850 達人皇冠進度：${crown850.pct}% / 80%</span>
                <span class="badge-tag blue">🔥 最高連擊 Combo ×${profile.economy.comboBest || this.combo}</span>
              </div>
              <div class="row" style="justify-content:center; margin-top:8px; flex-wrap:wrap;">
                <button type="button" class="btn btn-sky" data-action="s2-redraw-bonus" aria-label="再隨機抽 10 張單字卡練習">🎲 再隨機抽 10 張練習</button>
                <button type="button" class="btn btn-soft" data-action="go-lobby" aria-label="返回主大廳查看火焰連勝">🏠 回大廳看火焰</button>
              </div>
            </div>
          </div>`;
      }

      const activeWordId = this.wrongReviewWordId || remainingIds[0];
      const currentWord = global.LangugooVocabDB.vocabDB.getWordById(activeWordId);
      if (!currentWord) return '<p>找不到單字資料</p>';

      const cardRecord = fp.cards[currentWord.id];
      const boxNum = Math.max(1, Number(cardRecord ? cardRecord.box : 1) || 1);
      const doneCount = sess.completedIds.length;
      const recall = this.ensureRecallState(profile, currentWord, boxNum);
      const mode = recall.mode;
      const isWrongReview = this.wrongReviewWordId === currentWord.id;
      const canAssess = recall.answered && this.hasFlipped;

      const sceneSize = mode === 'box3_tile_spell'
        ? { width: 196, height: 108 }
        : { width: 224, height: 124 };
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(currentWord, profile.appearance, sceneSize);

      const themeMeta = this._resolveThemeInfo(sess.themeId);
      const themeLabel = sess.themeLabel || (themeMeta ? themeMeta.label : '📚 核心詞彙探索');

      // Front word/audio display by box level & age mode
      let frontWordHtml = '';
      if (mode === 'box1_meaning') {
        frontWordHtml = `
          <div class="text-center">
            <div style="font-size:32px; font-weight:900; letter-spacing:0.5px; line-height:1.1;">${this.app.escapeHtml(currentWord.word)}</div>
            ${isJunior ? '' : `<div class="muted" style="font-size:14px;">${this.app.escapeHtml(currentWord.phonetic)}</div>`}
          </div>`;
      } else if (mode === 'box2_blind_word') {
        frontWordHtml = `
          <div class="text-center">
            <div style="font-size:21px; font-weight:900; color:#0369A1; letter-spacing:1px;">🙈 盲聽看圖選字 (${currentWord.word.length} 字母)</div>
            <div class="muted" style="font-size:13px;">點擊 🔊 或 🐢 聽發音、看圖畫選出正確英文！</div>
          </div>`;
      } else if (mode === 'box3_tile_spell') {
        frontWordHtml = '';
      } else {
        frontWordHtml = '';
      }

      const showFrontAudio = mode !== 'box4_produce';
      const frontAudioHtml = showFrontAudio
        ? `<div class="row s2-no-flip" style="justify-content:center; gap:8px; flex-wrap:wrap;">
             <button type="button" class="btn btn-primary btn-sm" data-action="s2-speak-word" data-word="${escapeAttr(currentWord.word)}" aria-label="播放單字正常速度發音">🔊 正常發音</button>
             <button type="button" class="btn btn-sky btn-sm" data-action="s2-speak-slow" data-word="${escapeAttr(currentWord.word)}" aria-label="以 0.72 倍慢速播放單字發音">🐢 慢速拚讀 0.72x</button>
           </div>`
        : '';

      const rerollCount = global.LangugooStorage && global.LangugooStorage.getConsumableCount
        ? global.LangugooStorage.getConsumableCount(profile, 'reroll_ticket')
        : 0;
      const rerollBtnHtml = !isWrongReview && (!recall || !recall.answered)
        ? `<button type="button" class="btn btn-sm ${rerollCount > 0 ? 'btn-soft' : 'btn-soft btn-insufficient'}" data-action="s2-use-reroll" aria-label="使用換題魔術券換一張單字卡" style="font-size:12px; padding:4px 9px;">🔄 換題券 (${rerollCount})</button>`
        : '';

      const frontModeControlHtml = boxNum === 1
        ? `<div class="row" style="gap:4px;">
             <button type="button"
               class="btn btn-sm ${this.blindMode ? 'btn-sky' : 'btn-soft'}"
               data-action="s2-toggle-blind"
               aria-label="${this.blindMode ? '關閉盲聽圖猜字模式' : '開啟盲聽圖猜字模式'}"
               style="font-size:12px; padding:4px 10px;">
               ${this.blindMode ? '👁️ 盲聽圖猜字：開' : '👁️ 盲聽圖猜字模式'}
             </button>
             ${rerollBtnHtml}
           </div>`
        : `<div class="row" style="gap:4px;">
             <span class="badge-tag blue">${
               boxNum === 2 ? '🎧 盲聽選字關卡' : (boxNum === 3 ? '🧩 聽音拼字關卡' : '✍️ 獨立拼寫關卡')
             }</span>
             ${rerollBtnHtml}
           </div>`;

      const recallPanelHtml = this._renderFrontRecallPanel(profile, currentWord, boxNum, recall);

      // BUG-07: Zero answer spoiler in unflipped DOM
      let backFaceHtml = '';
      if (!this.hasFlipped) {
        backFaceHtml = `
          <div class="flashcard-face back" style="padding:14px 22px; justify-content:center; align-items:center; gap:8px;">
            <div style="font-size:36px;">🔒</div>
            <div class="muted" style="font-size:16px; font-weight:800; text-align:center;">請先完成正面檢索並翻面查看</div>
          </div>`;
      } else {
        const verbFormsHtml = currentWord.forms
          ? `<div style="background:#EEF2FF; border-radius:12px; padding:6px 12px; font-size:12px; font-weight:700; color:#3730A3;">
               動詞四態：原形 <b>${this.app.escapeHtml(currentWord.forms.base)}</b> ｜ 過去式 <b>${this.app.escapeHtml(currentWord.forms.past)}</b> ｜ 過去分詞 <b>${this.app.escapeHtml(currentWord.forms.pastParticiple)}</b> ｜ V-ing <b>${this.app.escapeHtml(currentWord.forms.presentParticiple)}</b>
             </div>`
          : '';

        const miniReactionPip = isWrongReview
          ? global.LangugooAvatar.renderPipSVG(profile.appearance, { size: 42, thinking: true })
          : (recall.answered && recall.correct)
          ? global.LangugooAvatar.renderPipSVG(profile.appearance, { size: 42, celebrate: true })
          : '';

        const backBannerHtml = isWrongReview
          ? `<div class="row" style="background:#FFE4E6; border:2px solid #FB7185; color:#9F1239; border-radius:12px; padding:4px 10px; font-size:13px; font-weight:800; width:100%; justify-content:center;">
               ${miniReactionPip}<span>❌ 回想答錯囉！已標記「再練一下」並排到最後再複習，先看看正確例句吧！</span>
             </div>`
          : (recall.answered && recall.correct
            ? `<div class="row" style="background:#DCFCE7; border:2px solid #4ADE80; color:#166534; border-radius:12px; padding:4px 10px; font-size:13px; font-weight:800; width:100%; justify-content:center;">
                 ${miniReactionPip}<span>✅ 回想答對！連擊 Combo ×${this.combo} — 請確認例句後完成下方評估</span>
               </div>`
            : '');

        const secondaryMeaningHtml = currentWord.secondaryMeaningZh
          ? `<div style="background:#F1F5F9; border-radius:10px; padding:4px 12px; font-size:13px; font-weight:700; color:#475569;">
               💡 其他常見意思：${this.app.escapeHtml(currentWord.secondaryMeaningZh)}
             </div>`
          : '';

        const backHeaderWord = isJunior
          ? `${this.app.escapeHtml(currentWord.word)} (${this.app.escapeHtml(currentWord.pos)})`
          : `${this.app.escapeHtml(currentWord.word)} ${this.app.escapeHtml(currentWord.phonetic)} (${this.app.escapeHtml(currentWord.pos)})`;

        const recorder = global.LangugooAudio && global.LangugooAudio.speakingRecorder;
        const recKey = `s2_${currentWord.id}`;
        const isRec = Boolean(recorder && typeof recorder.isRecording === 'function' && recorder.isRecording());
        const hasRec = Boolean(recorder && typeof recorder.hasRecording === 'function' && recorder.hasRecording(recKey));

        backFaceHtml = `
          <div class="flashcard-face back" style="padding:14px 22px; justify-content:space-between;">
            <div class="row-between" style="width:100%;">
              <span class="badge-tag blue">${backHeaderWord}</span>
              <span class="muted" style="font-size:13px; font-weight:800;">#${doneCount + 1} · ${currentWord.scoreTier} 黃金字庫</span>
            </div>
            ${backBannerHtml}
            <div style="font-size:28px; font-weight:900; color:#0369A1;">${this.app.escapeHtml(currentWord.meaningZh)}</div>
            ${secondaryMeaningHtml}
            ${verbFormsHtml}
            <div style="background:#FFFBEB; border:2px solid #FDE68A; border-radius:16px; padding:10px 16px; width:100%; text-align:center;">
              <div style="font-size:17px; font-weight:800; line-height:1.4;">${highlightWordInSentence(currentWord.exampleEn, currentWord)}</div>
              <div class="muted" style="font-size:14px; margin-top:4px;">${this.app.escapeHtml(currentWord.exampleZh)}</div>
            </div>
            <div class="row s2-no-flip" style="flex-wrap:wrap; justify-content:center; gap:6px;">
              <button type="button" class="btn btn-sky btn-sm" data-action="s2-speak-sentence" data-word="${escapeAttr(currentWord.exampleEn)}" aria-label="朗讀完整英文例句">🔊 朗讀完整例句</button>
              <button type="button" class="btn btn-sm ${isRec ? 'btn-berry' : 'btn-primary'}" data-action="s2-rec-toggle" data-word-id="${escapeAttr(currentWord.id)}" aria-label="${isRec ? '停止跟讀錄音' : '開始跟讀錄音'}">${isRec ? '⏹️ 停止錄音' : '🎤 跟讀錄音'}</button>
              <button type="button" class="btn btn-soft btn-sm" data-action="s2-rec-play" data-word-id="${escapeAttr(currentWord.id)}" aria-label="播放自己的跟讀錄音" style="${hasRec ? '' : 'opacity:0.72;'}">▶️ 聽自己的聲音</button>
              <button type="button" class="btn btn-soft btn-sm" data-action="s2-speak-slow" data-word="${escapeAttr(currentWord.word)}" aria-label="慢速播放單字發音">🐢 慢速單字</button>
              <button type="button" class="btn btn-soft btn-sm" data-action="s2-flip" aria-label="翻回單字卡正面">↩️ 翻回圖畫正面</button>
            </div>
          </div>`;
      }

      const assessRowHtml = isWrongReview
        ? `<div class="col" style="align-items:center; gap:2px;">
             <div class="muted" style="font-size:12px; font-weight:700;">這張單字已排到本輪最後再練習，看完例句即可換下一張！</div>
             <div class="row" style="justify-content:center; gap:16px; flex-wrap:wrap;">
               <button type="button" class="btn btn-berry btn-lg" data-action="s2-continue-after-wrong" aria-label="將此單字排到最後再練並繼續下一張">🤔 再練一下（排到最後 · 繼續）</button>
               <button type="button" class="btn btn-leaf btn-lg" data-action="s2-assess" data-word-id="${escapeAttr(currentWord.id)}" data-remembered="1" aria-label="本題剛答錯，請先再練一下" disabled>⭕ 我記住了</button>
             </div>
           </div>`
        : `<div class="col" style="align-items:center; gap:2px;">
             ${canAssess ? '' : '<div class="muted" style="font-size:12px; font-weight:800; color:#B45309;">🔒 先完成上方回想測驗並翻面確認後才可評估</div>'}
             <div class="row" style="justify-content:center; gap:16px; flex-wrap:wrap;">
               <button type="button" class="btn btn-berry btn-lg" data-action="s2-assess" data-word-id="${escapeAttr(currentWord.id)}" data-remembered="0" aria-label="標記為需要再練一下" ${canAssess ? '' : 'disabled'}>🤔 再練一下</button>
               <button type="button" class="btn btn-leaf btn-lg" data-action="s2-assess" data-word-id="${escapeAttr(currentWord.id)}" data-remembered="1" aria-label="標記為我記住了並進入下一張" ${canAssess ? '' : 'disabled'}>⭕ 我記住了</button>
             </div>
           </div>`;

      return `
        <div class="col" style="height:100%; justify-content:space-between; gap:6px;">
          <div class="row-between" style="flex-wrap:wrap;">
            <div class="row">
              <button type="button" class="btn btn-soft btn-sm" data-action="go-lobby" aria-label="返回主大廳">🏠 回大廳</button>
              <h2 style="margin:0; font-size:20px;">📇 黃金分階單字卡 — ${tierMeta.name}</h2>
            </div>
            <div class="row" style="flex-wrap:wrap;">${tierPills}</div>
          </div>

          <div class="row-between" style="padding:0 4px; flex-wrap:wrap; gap:4px;">
            <div class="row" style="flex-wrap:wrap; gap:6px;">
              <span class="badge-tag blue">進度：${doneCount} / ${sess.cardIds.length} 張</span>
              <div style="width:84px;" class="progress-track"><div class="progress-fill" style="width:${Math.round((doneCount / sess.cardIds.length) * 100)}%;"></div></div>
              ${masteryPillsHtml}
            </div>
            <div class="row" style="flex-wrap:wrap; gap:6px;">
              <span class="badge-tag purple">單元主題：${this.app.escapeHtml(themeLabel)}</span>
              <span class="badge-tag ${this.combo >= 2 ? 'green' : 'gray'}">🔥 Combo ×${this.combo}</span>
              ${!rewardAvailable ? '<span class="badge-tag green">✅ 今日獎勵已領取</span>' : '<span class="badge-tag">🎁 +30 🧀 +1 ⭐</span>'}
              <span class="badge-tag ${fp.has850Crown ? 'green' : 'purple'}">${fp.has850Crown ? '👑 850 皇冠已解鎖' : `👑 ${crown850.pct}%/80%`}</span>
            </div>
          </div>

          <div class="flashcard-wrap" data-action="s2-flip">
            <div class="flashcard-inner ${this.isFlipped ? 'is-flipped' : ''}">
              <div class="flashcard-face front" style="padding:10px 20px; justify-content:space-between;">
                <div class="row-between" style="width:100%; gap:6px;">
                  <span class="badge-tag">${currentWord.scoreTier} 分 · ${this.app.escapeHtml(currentWord.pos)}</span>
                  ${frontModeControlHtml}
                  <span class="badge-tag green">Box ${boxNum} / 5</span>
                </div>

                <div>${sceneSvg}</div>

                ${frontWordHtml}

                ${frontAudioHtml}

                ${recallPanelHtml}
              </div>

              ${backFaceHtml}
            </div>
          </div>

          ${assessRowHtml}
        </div>`;
    }

    afterRender() {
      if (typeof document === 'undefined') return;
      const inputEl = document.getElementById('s2-produce-input');
      if (inputEl) {
        inputEl.addEventListener('input', () => {
          if (this.recallState && this.recallState.mode === 'box4_produce') {
            this.recallState.typedText = inputEl.value;
          }
        });
        inputEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            e.stopPropagation();
            this._submitProduceRecall();
          }
        });
      }
    }

    handleKeyDown(event) {
      if (!event || !this.recallState || this.recallState.mode !== 'box4_produce' || this.recallState.answered) {
        return false;
      }
      if (event.key === 'Enter' && event.target && event.target.id === 's2-produce-input') {
        event.preventDefault();
        this._submitProduceRecall();
        return true;
      }
      return false;
    }

    handleAction(action, el, event) {
      const profile = this.app.getActiveProfile();
      if (!profile) return false;
      const Storage = global.LangugooStorage;
      const fp = profile.flashcardProgress;
      const today = Storage.getTodayDateStr();

      if (action === 's2-produce-input') {
        return true;
      }

      if (action === 's2-flip') {
        if (event && event.target && typeof event.target.closest === 'function') {
          if (event.target.closest('input, textarea, select, .s2-no-flip')) {
            return true;
          }
        }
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

      if (action === 's2-use-reroll') {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        const sess = fp.todaySession;
        if (!sess || !Array.isArray(sess.cardIds)) return true;
        const doneSet = new Set(sess.completedIds || []);
        const curIdx = sess.cardIds.findIndex((id) => !doneSet.has(id));
        if (curIdx < 0) return true;

        const VocabDB = global.LangugooVocabDB.vocabDB;
        const tier5Unlocked = Boolean(profile.parentSettings && profile.parentSettings.tier5Unlocked);
        const candidates = VocabDB.drawRandomWords({
          tier: fp.currentScoreTier || 450,
          count: 1,
          excludeIds: sess.cardIds,
          tier5Unlocked
        });
        if (!candidates || candidates.length === 0) {
          this.app.showToast('目前這個分級沒有其他可替換的新單字囉！');
          return true;
        }
        const used = Storage.useConsumable ? Storage.useConsumable(profile, 'reroll_ticket') : { ok: false };
        if (!used.ok) {
          global.LangugooAudio.audioSynth.playWrong();
          this.app.showToast('🔄 沒有換題魔術券了，可到起司商店用 20 金幣購買！');
          return true;
        }
        const oldId = sess.cardIds[curIdx];
        const nextId = candidates[0].id;
        sess.cardIds[curIdx] = nextId;
        if (!Array.isArray(sess.newWordIds)) sess.newWordIds = [];
        sess.newWordIds = sess.newWordIds.filter((id) => id !== oldId);
        if (!fp.cards[nextId] && !sess.newWordIds.includes(nextId)) {
          sess.newWordIds.push(nextId);
        }
        this.isFlipped = false;
        this.hasFlipped = false;
        this.recallState = null;
        global.LangugooAudio.audioSynth.playClick();
        this.app.storage.save();
        this.app.showToast(`🔄 已使用換題券！換成「${candidates[0].word}」（剩 ${used.count} 張）`);
        this.app.render();
        return true;
      }

      if (action === 's2-speak-word' || action === 's2-speak-sentence') {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        global.LangugooAudio.ttsManager.speak(el.dataset.word);
        return true;
      }

      if (action === 's2-speak-slow') {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        global.LangugooAudio.ttsManager.speakPhonicsOrSlow(el.dataset.word);
        return true;
      }

      if (action === 's2-rec-toggle') {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        const wordId = el.dataset.wordId;
        const recKey = `s2_${wordId}`;
        const recorder = global.LangugooAudio && global.LangugooAudio.speakingRecorder;
        if (!recorder) {
          this.app.showToast('🎤 目前裝置不支援跟讀錄音功能喔！');
          return true;
        }
        if (typeof recorder.isRecording === 'function' && recorder.isRecording()) {
          recorder.stop().then((res) => {
            if (res && res.ok) {
              this.app.showToast('🎉 跟讀錄音完成！快按「▶️ 聽自己的聲音」聽聽看！');
            } else {
              this.app.showToast('🎤 錄音未儲存，請再試一次喔！');
            }
            this.app.render();
          });
          return true;
        }
        if (typeof recorder.isSupported === 'function' && !recorder.isSupported()) {
          this.app.showToast('🎤 此瀏覽器或裝置不支援麥克風錄音，請先跟著 🔊 大聲朗讀！');
          return true;
        }
        recorder.start(recKey).then((res) => {
          if (res && res.ok) {
            this.app.showToast('🎙️ 正在錄音中…唸完後再按「⏹️ 停止錄音」');
          } else {
            const reason = res && res.reason;
            if (reason === 'permission_denied') {
              this.app.showToast('🎤 麥克風權限未開啟，請在瀏覽器允許麥克風後再試！');
            } else if (reason === 'no_microphone') {
              this.app.showToast('🎤 找不到麥克風裝置，請先接上耳麥或跟著 🔊 朗讀！');
            } else if (reason === 'device_busy') {
              this.app.showToast('🎤 麥克風正被其他程式使用中，請稍後再試！');
            } else {
              this.app.showToast('🎤 目前無法啟動錄音功能，請先跟著 🔊 大聲朗讀！');
            }
          }
          this.app.render();
        });
        return true;
      }

      if (action === 's2-rec-play') {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        const wordId = el.dataset.wordId;
        const recKey = `s2_${wordId}`;
        const recorder = global.LangugooAudio && global.LangugooAudio.speakingRecorder;
        if (!recorder || typeof recorder.hasRecording !== 'function' || !recorder.hasRecording(recKey)) {
          this.app.showToast('🎤 請先按「🎤 跟讀錄音」錄下你的聲音喔！');
          return true;
        }
        recorder.play(recKey).then((res) => {
          if (!res || !res.ok) {
            this.app.showToast('🔇 播放錄音失敗，請再錄一次試試看！');
          }
        });
        return true;
      }

      if (action === 's2-recall-answer') {
        const wordId = el.dataset.wordId;
        const idx = Number(el.dataset.idx);
        const currentWord = global.LangugooVocabDB.vocabDB.getWordById(wordId);
        if (!currentWord) return true;

        const cardRecord = fp.cards[currentWord.id];
        const boxNum = Math.max(1, Number(cardRecord ? cardRecord.box : 1) || 1);
        const recall = this.ensureRecallState(profile, currentWord, boxNum);
        if (recall.answered || !Array.isArray(recall.choices)) return true;

        const chosen = recall.choices[idx];
        recall.selectedIdx = idx;
        this._finishRecall(profile, currentWord, Boolean(chosen && chosen.isCorrect), today);
        return true;
      }

      if (action === 's2-tile-pick') {
        const recall = this.recallState;
        if (!recall || recall.mode !== 'box3_tile_spell' || recall.answered) return true;
        const tIdx = Number(el.dataset.tileIdx);
        const tile = recall.tiles[tIdx];
        if (!tile || tile.used) return true;
        if (recall.tileInput.length >= (recall.targetWord || '').length) {
          this.app.showToast('🧩 格子已經填滿囉，請按「✅ 送出拼字」或點字母取消！');
          return true;
        }
        tile.used = true;
        recall.tileInput.push({ tileIdx: tIdx, ch: tile.ch });
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 's2-tile-remove') {
        const recall = this.recallState;
        if (!recall || recall.mode !== 'box3_tile_spell' || recall.answered) return true;
        const pos = Number(el.dataset.pos);
        const item = recall.tileInput[pos];
        if (!item) return true;
        if (recall.tiles[item.tileIdx]) {
          recall.tiles[item.tileIdx].used = false;
        }
        recall.tileInput.splice(pos, 1);
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 's2-tile-backspace') {
        const recall = this.recallState;
        if (!recall || recall.mode !== 'box3_tile_spell' || recall.answered || recall.tileInput.length === 0) return true;
        const last = recall.tileInput.pop();
        if (last && recall.tiles[last.tileIdx]) {
          recall.tiles[last.tileIdx].used = false;
        }
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 's2-tile-clear') {
        const recall = this.recallState;
        if (!recall || recall.mode !== 'box3_tile_spell' || recall.answered) return true;
        for (const t of recall.tiles) t.used = false;
        recall.tileInput = [];
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 's2-tile-submit') {
        const recall = this.recallState;
        if (!recall || recall.mode !== 'box3_tile_spell' || recall.answered) return true;
        const target = String(recall.targetWord || '').toLowerCase();
        if (recall.tileInput.length < target.length) {
          global.LangugooAudio.audioSynth.playClick();
          this.app.showToast(`🧩 請再選 ${target.length - recall.tileInput.length} 個字母把單字拼完整喔！`);
          return true;
        }
        const currentWord = global.LangugooVocabDB.vocabDB.getWordById(recall.wordId);
        if (!currentWord) return true;
        const guessed = recall.tileInput.map((item) => item.ch).join('').toLowerCase();
        this._finishRecall(profile, currentWord, guessed === target, today);
        return true;
      }

      if (action === 's2-produce-submit') {
        this._submitProduceRecall();
        return true;
      }

      if (action === 's2-continue-after-wrong') {
        this._stopRecorderAudio();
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
        this._stopRecorderAudio();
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
        this._stopRecorderAudio();
        const tier = fp.currentScoreTier || 450;
        const picked = this._pickSessionCards(profile, tier, today, { bonusMode: true });
        fp.todaySession = {
          date: today,
          tier,
          cardIds: picked.cardIds,
          completedIds: [],
          newWordIds: picked.newWordIds,
          themeId: picked.themeId,
          themeLabel: picked.themeLabel,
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

        this._stopRecorderAudio();

        if (remembered) {
          const wasNew = Array.isArray(fp.todaySession.newWordIds)
            ? fp.todaySession.newWordIds.includes(wordId)
            : !fp.cards[wordId];
          const alreadyDone = fp.todaySession.completedIds.includes(wordId);

          fp.cards[wordId] = Storage.updateCardSM2(fp.cards[wordId], true, today);
          if (!alreadyDone) {
            fp.todaySession.completedIds.push(wordId);
            if (Storage && typeof Storage.recordAnalyticsEvent === 'function') {
              const wordObj = global.LangugooVocabDB.vocabDB.getWordById(wordId);
              Storage.recordAnalyticsEvent(profile, {
                type: wasNew ? 'new_word' : 'review',
                pos: wordObj ? wordObj.pos : undefined,
                wordId
              }, today);
            }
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

  const exported = {
    Stage2Controller,
    highlightWordInSentence,
    computeTierMastery,
    getRetrievalModeForBox,
    TIER_INFO
  };

  global.LangugooStage2 = exported;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
