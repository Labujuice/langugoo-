(function (global) {
  'use strict';

  const TENSE_DEFINITIONS = [
    {
      id: 'present_simple',
      nameZh: '現在簡單式',
      nameEn: 'Simple Present',
      unlockTier: 450,
      unlocked: true,
      timeline: '⬅️ 過去 ───【 ★ 每天習慣 / 事實 】─── 未來 ➡️',
      formula: '主詞 + V / V-s + 受詞 + 時間詞',
      subjects: [
        { text: 'I', isThirdSingular: false },
        { text: 'You', isThirdSingular: false },
        { text: 'Pip', isThirdSingular: true },
        { text: 'Bella', isThirdSingular: true },
        { text: 'They', isThirdSingular: false },
        { text: 'We', isThirdSingular: false }
      ],
      auxOptions: ['(無助動詞)', 'am', 'is', 'are', 'will'],
      timeOptions: ['every morning', 'every day', 'on Sundays']
    },
    {
      id: 'present_continuous',
      nameZh: '現在進行式',
      nameEn: 'Present Continuous',
      unlockTier: 600,
      unlocked: true,
      timeline: '⬅️ 過去 ───【 🔵 此刻正在進行 Now! 】─── 未來 ➡️',
      formula: '主詞 + am / is / are + V-ing + 受詞 + 時間詞',
      subjects: [
        { text: 'I', be: 'am' },
        { text: 'You', be: 'are' },
        { text: 'Pip', be: 'is' },
        { text: 'Benny', be: 'is' },
        { text: 'We', be: 'are' },
        { text: 'They', be: 'are' }
      ],
      auxOptions: ['(無助動詞)', 'am', 'is', 'are', 'was'],
      timeOptions: ['right now', 'at this moment', 'today']
    },
    {
      id: 'past_simple',
      nameZh: '過去簡單式',
      nameEn: 'Simple Past',
      unlockTier: 600,
      unlocked: true,
      timeline: '⬅️ 過去【 ✔ 已發生的事 】─── 現在 ─── 未來 ➡️',
      formula: '主詞 + V-ed / 過去式 + 受詞 + 時間詞',
      subjects: [
        { text: 'I' },
        { text: 'You' },
        { text: 'Pip' },
        { text: 'Bella' },
        { text: 'They' },
        { text: 'We' }
      ],
      auxOptions: ['(無助動詞)', 'was', 'were', 'had', 'will'],
      timeOptions: ['yesterday', 'last week', 'two days ago']
    },
    {
      id: 'past_continuous',
      nameZh: '過去進行式',
      nameEn: 'Past Continuous',
      unlockTier: 750,
      unlocked: true,
      timeline: '⬅️ 過去【 🟣 當時正在進行 】─── 現在 ─── 未來 ➡️',
      formula: '主詞 + was / were + V-ing + 受詞 + 時間詞',
      subjects: [
        { text: 'I', wasWere: 'was' },
        { text: 'You', wasWere: 'were' },
        { text: 'Pip', wasWere: 'was' },
        { text: 'Bella', wasWere: 'was' },
        { text: 'We', wasWere: 'were' },
        { text: 'They', wasWere: 'were' }
      ],
      auxOptions: ['(無助動詞)', 'was', 'were', 'is', 'are'],
      timeOptions: ['at 8 last night', 'when Pip arrived', 'all morning yesterday']
    },
    {
      id: 'past_perfect',
      nameZh: '過去完成式',
      nameEn: 'Past Perfect',
      unlockTier: 850,
      unlocked: true,
      timeline: '⬅️【 🟠 更早之前已完成 】── 過去 ── 現在 ── 未來 ➡️',
      formula: '主詞 + had + p.p. (過去分詞) + 受詞 + 時間詞',
      subjects: [
        { text: 'I' },
        { text: 'You' },
        { text: 'Pip' },
        { text: 'Benny' },
        { text: 'They' },
        { text: 'We' }
      ],
      auxOptions: ['(無助動詞)', 'had', 'was', 'were', 'will'],
      timeOptions: ['before dinner', 'already', "by 9 o'clock"]
    },
    {
      id: 'future_simple',
      nameZh: '未來式',
      nameEn: 'Simple Future',
      unlockTier: 750,
      unlocked: true,
      timeline: '⬅️ 過去 ─── 現在 ───【 🚀 將要發生 Future! 】➡️',
      formula: '主詞 + will + 原形動詞 + 受詞 + 時間詞',
      subjects: [
        { text: 'I' },
        { text: 'You' },
        { text: 'Pip' },
        { text: 'Bella' },
        { text: 'They' },
        { text: 'We' }
      ],
      auxOptions: ['(無助動詞)', 'will', 'is', 'was', 'had'],
      timeOptions: ['tomorrow', 'next week', 'soon']
    }
  ];

  const FALLBACK_DECOY_OBJECTS = [
    'on the distant moon',
    'a giant purple spaceship',
    'under the deep blue sea',
    'with ten singing robots'
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleList(arr) {
    if (global.LangugooVocabDB && typeof global.LangugooVocabDB.cryptoShuffle === 'function') {
      return global.LangugooVocabDB.cryptoShuffle(arr);
    }
    const copy = Array.isArray(arr) ? arr.slice() : [];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function resolveValidObjects(verbRecord, explicitValidObjects) {
    if (Array.isArray(explicitValidObjects) && explicitValidObjects.length > 0) {
      return explicitValidObjects.filter((o) => typeof o === 'string' && o.trim());
    }
    if (global.LangugooVocabDB && typeof global.LangugooVocabDB.getStage3VerbPromptData === 'function') {
      const pd = global.LangugooVocabDB.getStage3VerbPromptData(verbRecord);
      if (pd && Array.isArray(pd.validObjects) && pd.validObjects.length > 0) {
        return pd.validObjects;
      }
      if (pd && Array.isArray(pd.objects) && pd.objects.length > 0) {
        return pd.objects;
      }
    }
    if (verbRecord && Array.isArray(verbRecord.objects) && verbRecord.objects.length > 0) {
      return verbRecord.objects.filter((o) => typeof o === 'string' && o.trim());
    }
    return [];
  }

  function isSecondPlusAttempt(slot, slotMistakes, mistakeCount) {
    if (slotMistakes && typeof slotMistakes[slot] === 'number') {
      return slotMistakes[slot] >= 1;
    }
    if (typeof mistakeCount === 'number') {
      return mistakeCount >= 2;
    }
    return false;
  }

  function buildScaffoldHint({ tenseId, slot, subjectObj, verbForm, verbRecord, objectExpr, timeExpr, strong }) {
    const forms = verbRecord.forms || {};
    const subjText = subjectObj.text;

    if (slot === 'object') {
      if (!objectExpr) {
        return '貓頭鷹 Ollie 提示：句子還少了一塊！請選一個橘色的「受詞／補語」積木接在動詞後面喔！';
      }
      if (!strong) {
        return `貓頭鷹 Ollie 提示：意思好像怪怪的！「${verbRecord.word}（${verbRecord.meaningZh}）」跟「${objectExpr}」搭在一起自然嗎？想想看這個動作會搭配什麼對象喔！`;
      }
      return `貓頭鷹 Ollie 再提醒：看一看右邊的圖畫與動詞「${verbRecord.meaningZh}」，從橘色積木裡挑一個最符合生活常理的受詞／補語吧！`;
    }

    if (tenseId === 'present_simple') {
      if (slot === 'aux') {
        if (!strong) {
          return '貓頭鷹 Ollie 提示：現在簡單式的肯定句需要加助動詞嗎？檢查看看上方公式，這題不需要額外的助動詞喔！';
        }
        return '貓頭鷹 Ollie 再提醒：現在簡單式肯定句不用加 is / are / will 等助動詞，請把紫色積木選回「(無助動詞)」吧！';
      }
      if (slot === 'verb') {
        if (subjectObj.isThirdSingular) {
          if (!strong) {
            return `貓頭鷹 Ollie 提示：主詞「${subjText}」是第三人稱單數！現在簡單式表示習慣，動詞字尾要怎麼變化呢？`;
          }
          return `貓頭鷹 Ollie 再提醒：主詞是單數「${subjText}」，請從綠色積木選出字尾有 -s 或 -es 的現在式形態（不是過去式，也不是 -ing 喔）！`;
        }
        if (!strong) {
          return `貓頭鷹 Ollie 提示：主詞是「${subjText}」，在現在簡單式裡動詞應該用哪個形態？記得 I / You / 複數主詞不加 -s 喔！`;
        }
        return `貓頭鷹 Ollie 再提醒：請從綠色積木中找出最乾淨、沒有任何字尾變化的「原形動詞」來搭配「${subjText}」吧！`;
      }
    }

    if (tenseId === 'present_continuous') {
      if (slot === 'aux') {
        if (!strong) {
          return `貓頭鷹 Ollie 提示：現在進行式表示「此刻正在做」，需要搭配現在式 be 動詞 (am / is / are)！想想主詞「${subjText}」要配哪一個呢？`;
        }
        if (subjText === 'I') {
          return '貓頭鷹 Ollie 再提醒：「I」有自己專屬的現在式 be 動詞，以字母 a 開頭喔！再試一次看看！';
        }
        if (subjectObj.be === 'is') {
          return `貓頭鷹 Ollie 再提醒：「${subjText}」是一個人（單數主詞），現在進行式要配兩個字母、以 i 開頭的現在式 be 動詞喔！`;
        }
        return `貓頭鷹 Ollie 再提醒：「${subjText}」代表你或複數人，現在進行式要配三個字母、以 a 開頭的現在式 be 動詞喔！`;
      }
      if (slot === 'verb') {
        if (!strong) {
          return '貓頭鷹 Ollie 提示：現在進行式表示「此刻正在進行中」，助動詞後面的動詞要變成哪一種進行形態呢？';
        }
        return '貓頭鷹 Ollie 再提醒：表示「正在做某件事」，綠色動詞積木的字尾必須加上「-ing」喔！';
      }
    }

    if (tenseId === 'past_simple') {
      if (slot === 'aux') {
        if (!strong) {
          return '貓頭鷹 Ollie 提示：過去簡單式的肯定句直接用動詞變化表示過去，需要多加紫色助動詞嗎？';
        }
        return '貓頭鷹 Ollie 再提醒：過去簡單式肯定句不需要助動詞，請把紫色積木選回「(無助動詞)」，讓綠色動詞直接變身過去式！';
      }
      if (slot === 'verb') {
        if (!strong) {
          return `貓頭鷹 Ollie 提示：時間詞「${timeExpr}」代表過去已經發生的事！請檢查看看綠色積木要用哪一個過去形態？`;
        }
        return '貓頭鷹 Ollie 再提醒：過去式通常字尾會有 -ed，或是不規則改變的過去形態（不是原形、不是三單 -s，也不是 -ing 喔）！';
      }
    }

    if (tenseId === 'past_continuous') {
      if (slot === 'aux') {
        if (!strong) {
          return `貓頭鷹 Ollie 提示：過去進行式表示「過去某個時刻正在進行」，紫色積木要搭配過去式 be 動詞，記得看清楚主詞「${subjText}」是單數還是複數喔！`;
        }
        if (subjectObj.wasWere === 'was') {
          return `貓頭鷹 Ollie 再提醒：主詞「${subjText}」是單數（或 I），過去式 be 動詞要選 3 個字母、以 w 開頭的那個（不要選到現在式喔）！`;
        }
        return `貓頭鷹 Ollie 再提醒：主詞「${subjText}」是複數（或 You），過去式 be 動詞要選 4 個字母、以 w 開頭的那個（不要選到現在式喔）！`;
      }
      if (slot === 'verb') {
        if (!strong) {
          return '貓頭鷹 Ollie 提示：雖然發生在過去，但「當時正在進行」的動作，綠色動詞積木要用哪種進行形態呢？';
        }
        return '貓頭鷹 Ollie 再提醒：只要是進行式（過去進行式也一樣！），動詞字尾要搭配「-ing」的形態喔！';
      }
    }

    if (tenseId === 'past_perfect') {
      if (slot === 'aux') {
        if (!strong) {
          return '貓頭鷹 Ollie 提示：過去完成式表示「在過去某時間之前就已經完成」，檢查看看紫色助動詞積木要用完成式專用的哪個字！';
        }
        return '貓頭鷹 Ollie 再提醒：過去完成式不管主詞單複數，紫色積木都固定用 h 開頭的過去完成助動詞（不是現在式也不是未來式喔）！';
      }
      if (slot === 'verb') {
        if (!strong) {
          return '貓頭鷹 Ollie 提示：過去完成式要搭配「助動詞 ＋ 過去分詞 (p.p.)」，檢查看看你選的綠色動詞積木是不是選到原形或 -ing 了？';
        }
        if (verbForm === forms.past && forms.past !== forms.pastParticiple) {
          return `貓頭鷹 Ollie 再提醒：小心喔！「${verbForm}」是過去式，但過去完成式需要第三態「過去分詞 (p.p.)」，再換一個不規則第三態試試看！`;
        }
        return '貓頭鷹 Ollie 再提醒：請從綠色積木找出「過去分詞 (p.p.)」形態（常見為 -ed、-en 或不規則第三態，不是原形、-s 或 -ing 喔）！';
      }
    }

    if (tenseId === 'future_simple') {
      if (slot === 'aux') {
        if (!strong) {
          return `貓頭鷹 Ollie 提示：時間詞「${timeExpr}」代表未來將要發生的事！未來式需要哪一個表示「將會」的紫色助動詞積木呢？`;
        }
        return '貓頭鷹 Ollie 再提醒：未來式需要「將要」的助動詞，請從紫色積木裡找出 w 開頭的未來式助動詞吧！';
      }
      if (slot === 'verb') {
        if (!strong) {
          return '貓頭鷹 Ollie 提示：未來式助動詞後面很有魔法，不管主詞是誰，綠色動詞都要恢復成哪一種最原本的形態呢？';
        }
        return '貓頭鷹 Ollie 再提醒：未來助動詞後面一定要接「原形動詞 (V)」，不要加 -s、不要變過去式，也不要加 -ing 喔！';
      }
    }

    return '貓頭鷹 Ollie 提示：再檢查一次上方公式與時間軸，調整看看積木吧！';
  }

  /**
   * Deterministic Real-Time Grammar + Semantic Object Coach Evaluator
   */
  function evaluateTenseSentence({
    tenseId,
    subjectObj,
    auxWord,
    verbForm,
    verbRecord,
    objectExpr,
    validObjects,
    timeExpr,
    slotMistakes = null,
    mistakeCount = 1
  }) {
    if (!subjectObj || !verbForm || !verbRecord) {
      return {
        ok: false,
        errorSlot: 'missing',
        coachMsg: '貓頭鷹 Ollie：請先把綠色動詞積木（還有橘色受詞積木）都選好喔！'
      };
    }

    const forms = verbRecord.forms;
    if (!forms) {
      return {
        ok: false,
        errorSlot: 'missing',
        coachMsg: '貓頭鷹 Ollie：找不到這個動詞的形態資料，請換一個動詞試試看！'
      };
    }

    const tenseMeta = TENSE_DEFINITIONS.find((t) => t.id === tenseId);
    if (!tenseMeta) {
      return {
        ok: false,
        errorSlot: 'missing',
        coachMsg: '貓頭鷹 Ollie：目前不支援這個時態喔！'
      };
    }

    const checkSlot = (slot) => isSecondPlusAttempt(slot, slotMistakes, mistakeCount);
    const auxNormalized = auxWord || '(無助動詞)';

    // Step 1: Validate Auxiliary & Verb Form by Tense
    if (tenseId === 'present_simple') {
      if (auxNormalized !== '(無助動詞)') {
        return {
          ok: false,
          errorSlot: 'aux',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'aux',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('aux')
          })
        };
      }
      const expectedVerb = subjectObj.isThirdSingular ? forms.thirdPerson : forms.base;
      if (verbForm !== expectedVerb) {
        return {
          ok: false,
          errorSlot: 'verb',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'verb',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('verb')
          })
        };
      }
    } else if (tenseId === 'present_continuous') {
      const expectedBe = subjectObj.be || (subjectObj.text === 'I' ? 'am' : (['You', 'We', 'They'].includes(subjectObj.text) ? 'are' : 'is'));
      if (auxNormalized !== expectedBe) {
        return {
          ok: false,
          errorSlot: 'aux',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'aux',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('aux')
          })
        };
      }
      if (verbForm !== forms.presentParticiple) {
        return {
          ok: false,
          errorSlot: 'verb',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'verb',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('verb')
          })
        };
      }
    } else if (tenseId === 'past_simple') {
      if (auxNormalized !== '(無助動詞)') {
        return {
          ok: false,
          errorSlot: 'aux',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'aux',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('aux')
          })
        };
      }
      if (verbForm !== forms.past) {
        return {
          ok: false,
          errorSlot: 'verb',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'verb',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('verb')
          })
        };
      }
    } else if (tenseId === 'past_continuous') {
      const expectedWasWere = subjectObj.wasWere || (['You', 'We', 'They'].includes(subjectObj.text) ? 'were' : 'was');
      if (auxNormalized !== expectedWasWere) {
        return {
          ok: false,
          errorSlot: 'aux',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'aux',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('aux')
          })
        };
      }
      if (verbForm !== forms.presentParticiple) {
        return {
          ok: false,
          errorSlot: 'verb',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'verb',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('verb')
          })
        };
      }
    } else if (tenseId === 'past_perfect') {
      if (auxNormalized !== 'had') {
        return {
          ok: false,
          errorSlot: 'aux',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'aux',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('aux')
          })
        };
      }
      if (verbForm !== forms.pastParticiple) {
        return {
          ok: false,
          errorSlot: 'verb',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'verb',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('verb')
          })
        };
      }
    } else if (tenseId === 'future_simple') {
      if (auxNormalized !== 'will') {
        return {
          ok: false,
          errorSlot: 'aux',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'aux',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('aux')
          })
        };
      }
      if (verbForm !== forms.base) {
        return {
          ok: false,
          errorSlot: 'verb',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'verb',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr,
            timeExpr,
            strong: checkSlot('verb')
          })
        };
      }
    }

    // Step 2: Validate Object / Complement pairing whenever objectExpr is supplied (including empty string from UI)
    if (objectExpr !== undefined) {
      const cleanObj = typeof objectExpr === 'string' ? objectExpr.trim() : '';
      if (!cleanObj) {
        return {
          ok: false,
          errorSlot: 'object',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'object',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr: '',
            timeExpr,
            strong: checkSlot('object')
          })
        };
      }
      const allowedObjs = resolveValidObjects(verbRecord, validObjects);
      if (allowedObjs.length > 0 && !allowedObjs.includes(cleanObj)) {
        return {
          ok: false,
          errorSlot: 'object',
          coachMsg: buildScaffoldHint({
            tenseId,
            slot: 'object',
            subjectObj,
            verbForm,
            verbRecord,
            objectExpr: cleanObj,
            timeExpr,
            strong: checkSlot('object')
          })
        };
      }
    }

    // Step 3: Build final grammatical sentence
    const parts = [subjectObj.text];
    if (auxNormalized !== '(無助動詞)') parts.push(auxNormalized);
    parts.push(verbForm);
    if (typeof objectExpr === 'string' && objectExpr.trim()) {
      parts.push(objectExpr.trim());
    }
    if (timeExpr) parts.push(timeExpr);
    const sentence = `${parts.join(' ')}.`;

    return {
      ok: true,
      sentence,
      coachMsg: `🎉 太棒了！${tenseMeta.nameZh}文法與受詞搭配完全正確：「${sentence}」`
    };
  }

  class Stage3Controller {
    constructor(app) {
      this.app = app;
      this.activeTenseId = 'present_simple';
      this.currentQuestion = null;
      this.selectedSubjectIdx = 0;
      this.selectedAux = '(無助動詞)';
      this.selectedVerbForm = '';
      this.selectedObject = '';
      this.selectedTime = '';
      this.coachFeedback = null;
      this.slotMistakes = { aux: 0, verb: 0, object: 0 };
      this.mistakesOnQuestion = 0;
      this.questionSolved = false;
      this.roundProgress = 0;
      this.cleanScore = 0;
      this.roundTarget = 5;
      this.roundCompleted = false;
      this.lastRoundReward = null;
    }

    _getUnlockedTenses(profile) {
      if (global.LangugooStorage && typeof global.LangugooStorage.getUnlockedTensesForProfile === 'function') {
        const list = global.LangugooStorage.getUnlockedTensesForProfile(profile);
        if (Array.isArray(list) && list.length > 0) return list;
      }
      return ['present_simple'];
    }

    _ensureUnlockedActiveTense(profile) {
      const unlockedTenses = this._getUnlockedTenses(profile);
      if (!unlockedTenses.includes(this.activeTenseId)) {
        this.activeTenseId = unlockedTenses.includes('present_simple')
          ? 'present_simple'
          : (unlockedTenses[0] || 'present_simple');
        return false;
      }
      return true;
    }

    _getRecordingKey() {
      const q = this.currentQuestion;
      if (!q) return 's3_default';
      if (q.recordingKey) return q.recordingKey;
      const vid = q.verb && q.verb.id ? q.verb.id : 'verb';
      q.recordingKey = `s3_${q.tenseId}_${vid}_${this.roundProgress}`;
      return q.recordingKey;
    }

    _stopAudioActivity() {
      const audio = global.LangugooAudio;
      if (!audio) return;
      if (audio.speakingRecorder) {
        try {
          if (typeof audio.speakingRecorder.isRecording === 'function' && audio.speakingRecorder.isRecording()) {
            audio.speakingRecorder.stop();
          }
          if (typeof audio.speakingRecorder.stopPlayback === 'function') {
            audio.speakingRecorder.stopPlayback();
          }
        } catch (_err) {}
      }
    }

    _buildFormsList(verb) {
      const f = (verb && verb.forms) || {};
      return shuffleList(
        Array.from(new Set([
          f.base,
          f.thirdPerson,
          f.past,
          f.pastParticiple,
          f.presentParticiple
        ].filter(Boolean)))
      );
    }

    ensureQuestion() {
      const profile = this.app ? this.app.getActiveProfile() : null;
      this._ensureUnlockedActiveTense(profile);
      if (this.currentQuestion && this.currentQuestion.tenseId === this.activeTenseId) return;
      this.generateNewQuestion();
    }

    _pickObjectOptions(verb, allVerbs, tier5Unlocked) {
      let poolVerbs = Array.isArray(allVerbs) ? allVerbs : [];
      if (poolVerbs.length < 12 && global.LangugooVocabDB && global.LangugooVocabDB.vocabDB) {
        poolVerbs = global.LangugooVocabDB.vocabDB.getVerbsForTenses({
          maxTier: 850,
          tier5Unlocked: Boolean(tier5Unlocked)
        });
      }

      let promptData = null;
      if (global.LangugooVocabDB && typeof global.LangugooVocabDB.getStage3VerbPromptData === 'function') {
        promptData = global.LangugooVocabDB.getStage3VerbPromptData(verb, {
          verbPool: poolVerbs,
          tier5Unlocked: Boolean(tier5Unlocked)
        });
      } else if (
        global.LangugooVocabDB &&
        global.LangugooVocabDB.vocabDB &&
        typeof global.LangugooVocabDB.vocabDB.getStage3VerbPromptData === 'function'
      ) {
        promptData = global.LangugooVocabDB.vocabDB.getStage3VerbPromptData(verb, {
          verbPool: poolVerbs,
          tier5Unlocked: Boolean(tier5Unlocked)
        });
      }

      const validObjects = promptData && Array.isArray(promptData.validObjects) && promptData.validObjects.length > 0
        ? promptData.validObjects
        : resolveValidObjects(verb);
      const targetObject = shuffleList(validObjects)[0] || 'every day';
      const validSet = new Set(validObjects.map((o) => String(o).toLowerCase()));

      const decoys = [];
      const rawDecoys = promptData && Array.isArray(promptData.decoyObjects) ? promptData.decoyObjects : [];
      for (const phrase of rawDecoys) {
        if (decoys.length >= 3) break;
        const clean = typeof phrase === 'string' ? phrase.trim() : '';
        if (clean && !validSet.has(clean.toLowerCase()) && !decoys.includes(clean)) {
          decoys.push(clean);
        }
      }

      for (const fb of FALLBACK_DECOY_OBJECTS) {
        if (decoys.length >= 3) break;
        if (!validSet.has(fb.toLowerCase()) && !decoys.includes(fb)) {
          decoys.push(fb);
        }
      }

      return {
        validObjects,
        objectOptions: shuffleList([targetObject, ...decoys])
      };
    }

    generateNewQuestion() {
      const profile = this.app ? this.app.getActiveProfile() : null;
      this._ensureUnlockedActiveTense(profile);
      this._stopAudioActivity();

      const tense = TENSE_DEFINITIONS.find((t) => t.id === this.activeTenseId) || TENSE_DEFINITIONS[0];
      const tier5Unlocked = profile ? Boolean(profile.parentSettings && profile.parentSettings.tier5Unlocked) : false;
      const unlockedTiers = profile && profile.flashcardProgress && Array.isArray(profile.flashcardProgress.unlockedTiers)
        ? profile.flashcardProgress.unlockedTiers
        : null;
      const maxTier = profile && profile.flashcardProgress ? profile.flashcardProgress.currentScoreTier : 850;

      const verbs = global.LangugooVocabDB.vocabDB.getVerbsForTenses({
        maxTier,
        unlockedTiers,
        tier5Unlocked
      });

      const prevVerbId = this.currentQuestion && this.currentQuestion.verb ? this.currentQuestion.verb.id : null;
      const mistakeIds = new Set(
        profile && profile.flashcardProgress && Array.isArray(profile.flashcardProgress.mistakeIds)
          ? profile.flashcardProgress.mistakeIds
          : []
      );
      const mistakeVerbs = verbs.filter((v) => v && v.id !== prevVerbId && mistakeIds.has(v.id));
      let verb = null;
      if (mistakeVerbs.length > 0 && Math.random() < 0.4) {
        verb = mistakeVerbs[Math.floor(Math.random() * mistakeVerbs.length)];
      } else {
        verb = verbs.find((v) => v.id !== prevVerbId) || verbs[0] || global.LangugooVocabDB.vocabDB.getWordById('w_450_play');
      }

      const subjIdx = Math.floor(Math.random() * tense.subjects.length);
      const timeIdx = Math.floor(Math.random() * tense.timeOptions.length);

      const formsList = this._buildFormsList(verb);
      const { validObjects, objectOptions } = this._pickObjectOptions(verb, verbs, tier5Unlocked);

      this.currentQuestion = {
        tenseId: tense.id,
        tense,
        verb,
        targetSubjectIdx: subjIdx,
        targetSubject: tense.subjects[subjIdx],
        formsList,
        auxOptions: tense.auxOptions ? tense.auxOptions.slice() : ['(無助動詞)', 'is', 'are'],
        validObjects,
        objectOptions,
        recordingKey: `s3_${tense.id}_${verb.id}_${Date.now().toString(36)}`
      };

      this.selectedSubjectIdx = subjIdx;
      this.selectedAux = '(無助動詞)';
      this.selectedVerbForm = '';
      this.selectedObject = '';
      this.selectedTime = tense.timeOptions[timeIdx];
      this.coachFeedback = null;
      this.slotMistakes = { aux: 0, verb: 0, object: 0 };
      this.mistakesOnQuestion = 0;
      this.questionSolved = false;
    }

    getSessionSnapshot() {
      if (!this.currentQuestion) return null;
      return {
        activeTenseId: this.activeTenseId,
        questionVerbId: this.currentQuestion.verb ? this.currentQuestion.verb.id : null,
        targetSubjectIdx: this.currentQuestion.targetSubjectIdx,
        formsList: Array.isArray(this.currentQuestion.formsList) ? this.currentQuestion.formsList.slice() : [],
        auxOptions: Array.isArray(this.currentQuestion.auxOptions) ? this.currentQuestion.auxOptions.slice() : [],
        validObjects: Array.isArray(this.currentQuestion.validObjects) ? this.currentQuestion.validObjects.slice() : [],
        objectOptions: Array.isArray(this.currentQuestion.objectOptions) ? this.currentQuestion.objectOptions.slice() : [],
        recordingKey: this.currentQuestion.recordingKey || null,
        selectedSubjectIdx: this.selectedSubjectIdx,
        selectedAux: this.selectedAux,
        selectedVerbForm: this.selectedVerbForm,
        selectedObject: this.selectedObject,
        selectedTime: this.selectedTime,
        coachFeedback: this.coachFeedback ? { ...this.coachFeedback } : null,
        slotMistakes: {
          aux: Number(this.slotMistakes && this.slotMistakes.aux) || 0,
          verb: Number(this.slotMistakes && this.slotMistakes.verb) || 0,
          object: Number(this.slotMistakes && this.slotMistakes.object) || 0
        },
        mistakesOnQuestion: Number(this.mistakesOnQuestion) || 0,
        questionSolved: Boolean(this.questionSolved),
        roundProgress: Number(this.roundProgress) || 0,
        cleanScore: Number(this.cleanScore) || 0,
        roundTarget: Number(this.roundTarget) || 5,
        roundCompleted: Boolean(this.roundCompleted),
        lastRoundReward: this.lastRoundReward ? { ...this.lastRoundReward } : null
      };
    }

    restoreSessionSnapshot(snap) {
      if (!snap || typeof snap !== 'object') return false;
      const profile = this.app ? this.app.getActiveProfile() : null;
      const unlockedTenses = this._getUnlockedTenses(profile);
      const requestedTenseId = typeof snap.activeTenseId === 'string' ? snap.activeTenseId : 'present_simple';

      this.roundTarget = Math.max(1, Number(snap.roundTarget) || 5);
      this.roundProgress = Math.max(0, Math.min(this.roundTarget, Number(snap.roundProgress) || 0));
      this.cleanScore = Math.max(0, Math.min(this.roundProgress, Number(snap.cleanScore) || 0));
      this.roundCompleted = Boolean(snap.roundCompleted);
      this.lastRoundReward = snap.lastRoundReward && typeof snap.lastRoundReward === 'object'
        ? { ...snap.lastRoundReward }
        : null;

      if (!unlockedTenses.includes(requestedTenseId) || !TENSE_DEFINITIONS.some((t) => t.id === requestedTenseId)) {
        this.activeTenseId = unlockedTenses.includes('present_simple')
          ? 'present_simple'
          : (unlockedTenses[0] || 'present_simple');
        this.generateNewQuestion();
        return true;
      }

      const vocabDB = global.LangugooVocabDB && global.LangugooVocabDB.vocabDB;
      const verb = vocabDB && snap.questionVerbId ? vocabDB.getWordById(snap.questionVerbId) : null;
      const tense = TENSE_DEFINITIONS.find((t) => t.id === requestedTenseId);
      if (!verb || verb.pos !== 'verb' || !verb.forms || !tense) {
        this.activeTenseId = requestedTenseId;
        this.generateNewQuestion();
        return false;
      }

      const tier5Unlocked = profile ? Boolean(profile.parentSettings && profile.parentSettings.tier5Unlocked) : false;
      const subjIdx = Math.max(0, Math.min(tense.subjects.length - 1, Number(snap.targetSubjectIdx) || 0));
      const validObjects = Array.isArray(snap.validObjects) && snap.validObjects.length > 0
        ? snap.validObjects.filter((o) => typeof o === 'string' && o.trim())
        : resolveValidObjects(verb);
      const objectOptions = Array.isArray(snap.objectOptions) && snap.objectOptions.length > 0
        ? snap.objectOptions.slice()
        : this._pickObjectOptions(verb, [], tier5Unlocked).objectOptions;

      this.activeTenseId = tense.id;
      this.currentQuestion = {
        tenseId: tense.id,
        tense,
        verb,
        targetSubjectIdx: subjIdx,
        targetSubject: tense.subjects[subjIdx],
        formsList: Array.isArray(snap.formsList) && snap.formsList.length > 0
          ? snap.formsList.slice()
          : this._buildFormsList(verb),
        auxOptions: Array.isArray(snap.auxOptions) && snap.auxOptions.length > 0
          ? snap.auxOptions.slice()
          : (tense.auxOptions ? tense.auxOptions.slice() : ['(無助動詞)', 'is', 'are']),
        validObjects,
        objectOptions,
        recordingKey: snap.recordingKey || `s3_${tense.id}_${verb.id}_${Date.now().toString(36)}`
      };

      this.selectedSubjectIdx = subjIdx;
      this.selectedAux = typeof snap.selectedAux === 'string' ? snap.selectedAux : '(無助動詞)';
      this.selectedVerbForm = typeof snap.selectedVerbForm === 'string' ? snap.selectedVerbForm : '';
      this.selectedObject = typeof snap.selectedObject === 'string' ? snap.selectedObject : '';
      this.selectedTime = typeof snap.selectedTime === 'string' && snap.selectedTime
        ? snap.selectedTime
        : tense.timeOptions[0];
      this.coachFeedback = snap.coachFeedback && typeof snap.coachFeedback === 'object'
        ? { ...snap.coachFeedback }
        : null;
      this.slotMistakes = {
        aux: Number(snap.slotMistakes && snap.slotMistakes.aux) || 0,
        verb: Number(snap.slotMistakes && snap.slotMistakes.verb) || 0,
        object: Number(snap.slotMistakes && snap.slotMistakes.object) || 0
      };
      this.mistakesOnQuestion = Math.max(0, Number(snap.mistakesOnQuestion) || 0);
      this.questionSolved = Boolean(snap.questionSolved);
      return true;
    }

    _claimStage3DailyReward(profile) {
      if (this.app && typeof this.app.claimDailyActivityReward === 'function') {
        return this.app.claimDailyActivityReward('stage3_tenses', 25, 1);
      }
      if (global.LangugooStorage && typeof global.LangugooStorage.claimDailyActivityReward === 'function') {
        const res = global.LangugooStorage.claimDailyActivityReward(profile, 'stage3_tenses', 25, 1);
        if (this.app && this.app.storage && typeof this.app.storage.save === 'function') {
          this.app.storage.save();
        }
        return res;
      }
      return { granted: false, coinsAwarded: 0, starsAwarded: 0 };
    }

    render() {
      const profile = this.app.getActiveProfile();
      if (!profile) return '';
      this.ensureQuestion();

      const q = this.currentQuestion;
      const t = q.tense;
      const lockedIdx = q.targetSubjectIdx;
      const subj = t.subjects[lockedIdx];
      const unlockedTenses = this._getUnlockedTenses(profile);
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(q.verb, profile.appearance, { width: 200, height: 132 });
      const ollieSvg = global.LangugooAvatar.renderBuddySVG('ollie', 72);

      const rewardAvail = global.LangugooStorage && typeof global.LangugooStorage.isDailyRewardAvailable === 'function'
        ? global.LangugooStorage.isDailyRewardAvailable(profile, 'stage3_tenses')
        : true;

      const tenseTabs = TENSE_DEFINITIONS.map((td) => {
        const isUnlocked = unlockedTenses.includes(td.id);
        if (!isUnlocked) {
          const tierLabel = `${td.unlockTier || 600}分級解鎖`;
          return `
            <button type="button" class="btn btn-sm btn-soft"
              style="padding:5px 10px; font-size:13px; white-space:nowrap; opacity:0.62;"
              disabled
              title="${escapeHtml(td.nameZh)}（需達到 ${escapeHtml(tierLabel)}或在設定開啟全部時態）"
              aria-label="${escapeHtml(td.nameZh)} (${escapeHtml(td.nameEn)}) 尚未解鎖，需達到 ${escapeHtml(tierLabel)}"
              data-action="s3-switch-tense" data-tense="${td.id}" data-locked="true">
              ${escapeHtml(td.nameZh)} <span class="badge-tag" style="font-size:11px; padding:1px 6px; margin-left:2px;">🔒 ${escapeHtml(tierLabel)}</span>
            </button>`;
        }
        const isActive = td.id === this.activeTenseId;
        return `
          <button type="button" class="btn btn-sm ${isActive ? 'btn-sky' : 'btn-soft'}"
            style="padding:5px 10px; font-size:13px; white-space:nowrap;"
            aria-label="切換時態：${escapeHtml(td.nameZh)} (${escapeHtml(td.nameEn)})${isActive ? '，目前選中' : ''}"
            data-action="s3-switch-tense" data-tense="${td.id}">
            ${escapeHtml(td.nameZh)}
          </button>`;
      }).join('');

      const progressPct = Math.round((this.roundProgress / this.roundTarget) * 100);
      const rewardBadgeHtml = rewardAvail
        ? '<span class="badge-tag">🎁 今日完成 5 題（準確 ≥3 題）領 +25 🧀 +1 ⭐</span>'
        : '<span class="badge-tag green">✅ 今日獎勵已領取（自由練習模式）</span>';

      let roundBannerHtml = '';
      if (this.roundCompleted) {
        if (this.cleanScore < 3) {
          roundBannerHtml = `
            <div class="row-between" style="background:#FEF3C7; border:2.5px solid #F59E0B; border-radius:16px; padding:10px 14px; gap:10px; flex-wrap:wrap;">
              <div style="font-weight:900; font-size:15px; color:#92400E;">
                💪 本輪 5 題完成（準確答對 ${this.cleanScore} / ${this.roundTarget} 題）！本輪準確度不足 3/5，再挑戰一次就能拿每日獎勵！
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-action="s3-new-round" aria-label="再挑戰一輪 5 題造句">🎲 再挑戰一輪 5 題</button>
            </div>`;
        } else {
          roundBannerHtml = `
            <div class="row-between" style="background:#DCFCE7; border:2.5px solid #22C55E; border-radius:16px; padding:10px 14px; gap:10px; flex-wrap:wrap;">
              <div style="font-weight:900; font-size:15px; color:#166534;">
                🏆 太厲害了！本輪 5 句造句挑戰完成（準確答對 ${this.cleanScore} / ${this.roundTarget} 題）！
                ${this.lastRoundReward && this.lastRoundReward.granted
                  ? `獲得今日首輪獎勵 +${this.lastRoundReward.coinsAwarded} 🧀 ＋ +${this.lastRoundReward.starsAwarded} ⭐！`
                  : '（今日獎勵已領過囉，歡迎繼續免費挑戰精通六大時態！）'}
              </div>
              <button type="button" class="btn btn-leaf btn-sm" data-action="s3-new-round" aria-label="再玩一輪 5 題造句">🎲 再玩一輪 5 題</button>
            </div>`;
        }
      }

      const rec = global.LangugooAudio && global.LangugooAudio.speakingRecorder;
      const recKey = this._getRecordingKey();
      const isRecording = Boolean(rec && typeof rec.isRecording === 'function' && rec.isRecording());
      const hasRec = Boolean(rec && typeof rec.hasRecording === 'function' && rec.hasRecording(recKey));

      const hintCount = global.LangugooStorage && global.LangugooStorage.getConsumableCount
        ? global.LangugooStorage.getConsumableCount(profile, 'hint_ticket')
        : 0;
      const rerollCount = global.LangugooStorage && global.LangugooStorage.getConsumableCount
        ? global.LangugooStorage.getConsumableCount(profile, 'reroll_ticket')
        : 0;

      const actionBtnHtml = this.questionSolved
        ? `<div class="row s3-sticky-actions" style="gap:8px; flex-wrap:wrap;">
             <button type="button" class="btn btn-sky btn-sm" data-action="s3-speak-sentence" aria-label="再聽一次完整造句發音">🔊 再聽一次整句</button>
             <button type="button" class="btn ${isRecording ? 'btn-berry' : 'btn-primary'} btn-sm" data-action="s3-rec-toggle" aria-label="${isRecording ? '停止錄音並儲存跟讀' : '開始錄音跟讀這一句'}">${isRecording ? '⏹️ 停止錄音' : '🎤 跟讀這一句'}</button>
             <button type="button" class="btn btn-soft btn-sm" data-action="s3-rec-play" ${hasRec ? '' : 'disabled'} title="${hasRec ? '播放剛才錄製的跟讀聲音' : '請先按「🎤 跟讀這一句」錄音'}" aria-label="播放自己剛才的跟讀錄音">▶️ 聽自己的錄音</button>
             ${this.roundCompleted
               ? '<button type="button" class="btn btn-leaf btn-lg" data-action="s3-new-round" aria-label="開始新一輪 5 題造句挑戰">🎲 開始新一輪 5 題</button>'
               : `<button type="button" class="btn btn-leaf btn-lg" data-action="s3-next-verb" aria-label="前往下一題，目前進度 ${this.roundProgress} 之 ${this.roundTarget}">➡️ 下一題 (${this.roundProgress}/${this.roundTarget})</button>`}
           </div>`
        : `<div class="row s3-sticky-actions" style="gap:6px; flex-wrap:wrap;">
             <button type="button" class="btn btn-soft btn-sm ${hintCount > 0 ? '' : 'btn-insufficient'}" data-action="s3-use-hint" aria-label="消耗 1 張聰明提示券提示正確積木">💡 提示券 (${hintCount})</button>
             <button type="button" class="btn btn-soft btn-sm ${rerollCount > 0 ? '' : 'btn-insufficient'}" data-action="s3-use-reroll" aria-label="消耗 1 張換題魔術券換題">🔄 換題券 (${rerollCount})</button>
             <button type="button" class="btn btn-leaf btn-lg" data-action="s3-check" aria-label="讓貓頭鷹 Ollie 檢查造句是否正確">🔍 讓 Ollie 檢查造句</button>
           </div>`;

      return `
        <div class="col s3-shell" style="height:100%; justify-content:space-between; gap:8px;">
          <div class="row-between s3-header-bar" style="gap:10px; flex-wrap:wrap;">
            <div class="row" style="flex-shrink:0;">
              <button type="button" class="btn btn-soft btn-sm" style="white-space:nowrap;" data-action="go-lobby" aria-label="回到主大廳">🏠 回大廳</button>
              <h2 style="margin:0; font-size:20px; white-space:nowrap;">🧱 六大時態工坊</h2>
            </div>
            <div class="row s3-tense-tabs" style="gap:6px; flex-wrap:wrap;">${tenseTabs}</div>
          </div>

          <div class="panel-card s3-board-card" style="flex:1; justify-content:space-between; padding:14px 16px; gap:8px;">
            <div class="row-between s3-formula-bar" style="background:#EFF6FF; padding:8px 14px; border-radius:16px; flex-wrap:wrap; gap:8px;">
              <div>
                <div style="font-weight:900; font-size:16px; color:#1D4ED8;">${t.nameZh} (${t.nameEn}) — 公式：${t.formula}</div>
                <div class="s3-timeline-note" style="font-size:13px; font-weight:700; color:#0369A1; margin-top:2px;">時間軸：${t.timeline}</div>
              </div>
              <div class="row s3-meta-pills" style="flex-wrap:wrap; gap:8px;">
                <span class="badge-tag blue">本輪進度：${this.roundProgress} / ${this.roundTarget} 題 · 準確答對：${this.cleanScore} 題</span>
                ${rewardBadgeHtml}
                <span class="badge-tag green">動詞：${escapeHtml(q.verb.word)}（${escapeHtml(q.verb.meaningZh)}）</span>
                <button type="button" class="btn btn-soft btn-sm" data-action="s3-next-verb" aria-label="更換一個新的動詞題目">🎲 換題</button>
              </div>
            </div>

            <div class="progress-track" style="height:8px;">
              <div class="progress-fill" style="width:${progressPct}%;"></div>
            </div>

            ${roundBannerHtml}

            <div class="row s3-prompt-row" style="justify-content:center; gap:20px; flex-wrap:wrap;">
              <div class="s3-scene-wrap" style="flex-shrink:0;">${sceneSvg}</div>
              <div class="col" style="flex:1; min-width:260px; gap:6px;">
                <div class="row-between s3-goal-note" style="flex-wrap:wrap; gap:6px;">
                  <span class="badge-tag purple">🔒 任務目標：請幫「${escapeHtml(subj.text)}」造句！（主詞已鎖定）</span>
                  <span class="s3-formula-guide" style="font-size:12px; font-weight:800; color:#475569;">[目標主詞] ＋ [助動詞] ＋ [動詞] ＋ [受詞/補語] ＋ [時間詞]</span>
                </div>
                <div class="tense-slot-row" style="padding:10px 12px; gap:8px;">
                  <span class="block-chip subject" title="本題鎖定主詞">🔒 ${escapeHtml(subj.text)}</span>
                  ${this.selectedAux && this.selectedAux !== '(無助動詞)' ? `<span class="block-chip aux">${escapeHtml(this.selectedAux)}</span>` : ''}
                  <span class="block-chip verb">${this.selectedVerbForm ? escapeHtml(this.selectedVerbForm) : '（請選動詞積木）'}</span>
                  <span class="block-chip object" style="background:#FFEDD5; border-color:#F97316; color:#9A3412;">${this.selectedObject ? escapeHtml(this.selectedObject) : '（請選受詞／補語）'}</span>
                  <span class="block-chip time">${escapeHtml(this.selectedTime)}</span>
                </div>
              </div>
            </div>

            <div class="row-between s3-chips-row" style="gap:12px; flex-wrap:wrap;">
              <div class="row s3-subj-group" style="flex-wrap:wrap; gap:6px;">
                <span class="muted" style="font-size:13px; font-weight:800;">🔒 目標主詞：</span>
                ${t.subjects.map((s, idx) => {
                  const isTarget = idx === lockedIdx;
                  if (isTarget) {
                    return `<button type="button" class="block-chip subject selected" disabled title="本題鎖定主詞" aria-label="鎖定目標主詞：${escapeHtml(s.text)}" style="padding:7px 13px; font-size:15px; cursor:default;">🔒 ${escapeHtml(s.text)}</button>`;
                  }
                  return `<button type="button" class="block-chip subject" disabled title="本題主詞已鎖定，不可切換" aria-label="主詞 ${escapeHtml(s.text)} 已鎖定，不可切換" style="padding:7px 11px; font-size:14px; opacity:0.32; cursor:not-allowed; box-shadow:none;">${escapeHtml(s.text)}</button>`;
                }).join('')}
              </div>
              <div class="row" style="flex-wrap:wrap; gap:6px;">
                <span class="muted" style="font-size:13px; font-weight:800;">💜 助動詞：</span>
                ${q.auxOptions.map((a) => `<button type="button" class="block-chip aux ${a === this.selectedAux ? 'selected' : ''}" style="padding:7px 13px; font-size:15px;" ${this.questionSolved ? 'disabled' : ''} aria-label="選擇助動詞：${escapeHtml(a)}" data-action="s3-pick-aux" data-aux="${escapeHtml(a)}">${escapeHtml(a)}</button>`).join('')}
              </div>
            </div>

            <div class="row-between s3-chips-row" style="gap:12px; flex-wrap:wrap;">
              <div class="row" style="flex-wrap:wrap; gap:6px;">
                <span class="muted" style="font-size:13px; font-weight:800;">💚 動詞形態（${escapeHtml(q.verb.word)}）：</span>
                ${q.formsList.map((vf) => `<button type="button" class="block-chip verb ${vf === this.selectedVerbForm ? 'selected' : ''}" style="padding:7px 13px; font-size:15px;" ${this.questionSolved ? 'disabled' : ''} aria-label="選擇動詞形態：${escapeHtml(vf)}" data-action="s3-pick-verb" data-vf="${escapeHtml(vf)}">${escapeHtml(vf)}</button>`).join('')}
              </div>
            </div>

            <div class="row-between s3-chips-row s3-obj-action-row" style="gap:12px; flex-wrap:wrap;">
              <div class="row" style="flex-wrap:wrap; gap:6px; flex:1;">
                <span class="muted" style="font-size:13px; font-weight:800;">🧡 受詞／補語：</span>
                ${q.objectOptions.map((obj) => `<button type="button" class="block-chip object ${obj === this.selectedObject ? 'selected' : ''}" style="background:#FFEDD5; border-color:#F97316; color:#9A3412; padding:7px 13px; font-size:15px;" ${this.questionSolved ? 'disabled' : ''} aria-label="選擇受詞或補語：${escapeHtml(obj)}" data-action="s3-pick-obj" data-obj="${escapeHtml(obj)}">${escapeHtml(obj)}</button>`).join('')}
              </div>
              <div class="row s3-action-wrap" style="flex-shrink:0;">
                ${actionBtnHtml}
              </div>
            </div>

            <div class="row s3-ollie-bar" style="background:#FFFBEB; border:2px solid #FDE68A; border-radius:16px; padding:7px 14px;">
              <div class="s3-ollie-avatar" style="flex-shrink:0;">${ollieSvg}</div>
              <div style="font-size:14px; font-weight:800; line-height:1.4; color:${this.coachFeedback && !this.coachFeedback.ok ? '#BE123C' : '#166534'};">
                ${this.coachFeedback
                  ? escapeHtml(this.coachFeedback.coachMsg)
                  : `貓頭鷹 Ollie 教練：請幫鎖定的主詞「${escapeHtml(subj.text)}」挑對 ${t.nameZh}積木，再選好受詞「${escapeHtml(q.verb.meaningZh)}」什麼吧！`}
              </div>
            </div>
          </div>
        </div>`;
    }

    handleAction(action, el) {
      const profile = this.app.getActiveProfile();
      if (!profile) return false;
      const audio = global.LangugooAudio;

      if (action === 's3-use-hint' && this.currentQuestion && !this.questionSolved) {
        const Storage = global.LangugooStorage;
        const q = this.currentQuestion;
        const subj = q.targetSubject || q.tense.subjects[q.targetSubjectIdx];
        const f = q.verb.forms;
        let expectedAux = '(無助動詞)';
        let expectedVerb = f.base;
        if (q.tenseId === 'present_simple') {
          expectedVerb = subj.isThirdSingular ? f.thirdPerson : f.base;
        } else if (q.tenseId === 'present_continuous') {
          expectedAux = subj.be || (subj.text === 'I' ? 'am' : (['You', 'We', 'They'].includes(subj.text) ? 'are' : 'is'));
          expectedVerb = f.presentParticiple;
        } else if (q.tenseId === 'past_simple') {
          expectedVerb = f.past;
        } else if (q.tenseId === 'past_continuous') {
          expectedAux = subj.wasWere || (['You', 'We', 'They'].includes(subj.text) ? 'were' : 'was');
          expectedVerb = f.presentParticiple;
        } else if (q.tenseId === 'past_perfect') {
          expectedAux = 'had';
          expectedVerb = f.pastParticiple;
        } else if (q.tenseId === 'future_simple') {
          expectedAux = 'will';
          expectedVerb = f.base;
        }

        const validList = Array.isArray(q.validObjects) ? q.validObjects : [];
        const validSet = new Set(validList.map((v) => String(v).toLowerCase()));
        const expectedObj = validList[0] || (Array.isArray(q.objectOptions) ? q.objectOptions[0] : '');

        const needAux = this.selectedAux !== expectedAux;
        const needVerb = this.selectedVerbForm !== expectedVerb;
        const curObjValid = this.selectedObject && (validSet.size === 0 || validSet.has(String(this.selectedObject).toLowerCase()));
        const needObj = Boolean(expectedObj && !curObjValid);

        if (!needAux && !needVerb && !needObj) {
          if (this.app && typeof this.app.showToast === 'function') {
            this.app.showToast('💡 所有正確積木都已經排好囉，直接按「🔍 讓 Ollie 檢查造句」吧！');
          }
          return true;
        }

        const used = Storage && Storage.useConsumable ? Storage.useConsumable(profile, 'hint_ticket') : { ok: false };
        if (!used.ok) {
          if (audio && audio.audioSynth) audio.audioSynth.playWrong();
          if (this.app && typeof this.app.showToast === 'function') {
            this.app.showToast('💡 沒有聰明提示券了，可到起司商店用 30 金幣購買！');
          }
          return true;
        }

        if (needAux || needVerb) {
          this.selectedAux = expectedAux;
          this.selectedVerbForm = expectedVerb;
          this.coachFeedback = {
            ok: true,
            coachMsg: `💡 提示券已啟動（剩 ${used.count} 張）：Ollie 幫你排好助動詞「${expectedAux}」與動詞「${expectedVerb}」，${needObj ? '接下來選好受詞按檢查吧！' : '受詞也選好囉，快按檢查吧！'}`
          };
        } else {
          this.selectedObject = expectedObj;
          this.coachFeedback = {
            ok: true,
            coachMsg: `💡 提示券已啟動（剩 ${used.count} 張）：助動詞與動詞都對了，Ollie 幫你選好搭配受詞「${expectedObj}」，快按檢查吧！`
          };
        }
        if (audio && audio.audioSynth) audio.audioSynth.playClick();
        if (this.app && this.app.storage) this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 's3-use-reroll' && this.currentQuestion && !this.questionSolved) {
        const Storage = global.LangugooStorage;
        const used = Storage && Storage.useConsumable ? Storage.useConsumable(profile, 'reroll_ticket') : { ok: false };
        if (!used.ok) {
          if (audio && audio.audioSynth) audio.audioSynth.playWrong();
          if (this.app && typeof this.app.showToast === 'function') {
            this.app.showToast('🔄 沒有換題魔術券了，可到起司商店用 20 金幣購買！');
          }
          return true;
        }
        this.generateNewQuestion();
        if (audio && audio.audioSynth) audio.audioSynth.playClick();
        if (this.app && this.app.storage) this.app.storage.save();
        if (this.app && typeof this.app.showToast === 'function') {
          this.app.showToast(`🔄 已用換題券換一個全新動詞！（剩 ${used.count} 張）`);
        }
        this.app.render();
        return true;
      }

      if (action === 's3-switch-tense') {
        const nextTense = el && el.dataset ? el.dataset.tense : '';
        const unlockedTenses = this._getUnlockedTenses(profile);
        if (!nextTense || !TENSE_DEFINITIONS.some((t) => t.id === nextTense)) {
          return true;
        }
        if (!unlockedTenses.includes(nextTense)) {
          const meta = TENSE_DEFINITIONS.find((t) => t.id === nextTense);
          const tierReq = meta ? meta.unlockTier : 600;
          if (audio && audio.audioSynth) audio.audioSynth.playWrong();
          if (this.app && typeof this.app.showToast === 'function') {
            this.app.showToast(`🔒 「${meta ? meta.nameZh : nextTense}」需要達到 ${tierReq} 分級才會解鎖喔！`);
          }
          return true;
        }
        this._stopAudioActivity();
        this.activeTenseId = nextTense;
        if (this.roundCompleted) {
          this.roundProgress = 0;
          this.cleanScore = 0;
          this.roundCompleted = false;
          this.lastRoundReward = null;
        }
        this.generateNewQuestion();
        if (audio && audio.audioSynth) audio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-new-round') {
        this._stopAudioActivity();
        this.roundProgress = 0;
        this.cleanScore = 0;
        this.roundCompleted = false;
        this.lastRoundReward = null;
        this.generateNewQuestion();
        if (audio && audio.audioSynth) audio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-next-verb') {
        this._stopAudioActivity();
        if (this.roundCompleted) {
          this.roundProgress = 0;
          this.cleanScore = 0;
          this.roundCompleted = false;
          this.lastRoundReward = null;
        }
        this.generateNewQuestion();
        if (audio && audio.audioSynth) audio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-pick-subj') {
        // Target subject is locked per prompt to prevent subject-swapping cheat
        if (this.currentQuestion) {
          this.selectedSubjectIdx = this.currentQuestion.targetSubjectIdx;
        }
        return true;
      }
      if (action === 's3-pick-aux') {
        if (this.questionSolved) return true;
        this.selectedAux = el.dataset.aux;
        this.coachFeedback = null;
        if (audio && audio.audioSynth) audio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-pick-verb') {
        if (this.questionSolved) return true;
        this.selectedVerbForm = el.dataset.vf;
        this.coachFeedback = null;
        if (audio && audio.audioSynth) audio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-pick-obj') {
        if (this.questionSolved) return true;
        this.selectedObject = el.dataset.obj;
        this.coachFeedback = null;
        if (audio && audio.audioSynth) audio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-speak-sentence') {
        if (this.coachFeedback && this.coachFeedback.sentence && audio && audio.ttsManager) {
          audio.ttsManager.speak(this.coachFeedback.sentence);
        }
        return true;
      }
      if (action === 's3-rec-toggle') {
        if (!this.questionSolved) return true;
        const rec = audio && audio.speakingRecorder;
        if (!rec) {
          if (this.app && typeof this.app.showToast === 'function') {
            this.app.showToast('目前環境不支援錄音功能喔！');
          }
          return true;
        }
        const recKey = this._getRecordingKey();
        if (typeof rec.isRecording === 'function' && rec.isRecording()) {
          rec.stop().then((res) => {
            if (this.app && typeof this.app.showToast === 'function') {
              if (res && res.ok) {
                this.app.showToast('✅ 跟讀錄音完成！按「▶️ 聽自己的錄音」聽聽看吧！');
              } else {
                this.app.showToast('⚠️ 錄音未能儲存，請再試一次。');
              }
            }
            this.app.render();
          });
        } else {
          if (typeof rec.isSupported === 'function' && !rec.isSupported()) {
            if (this.app && typeof this.app.showToast === 'function') {
              this.app.showToast('🎤 此裝置或瀏覽器尚未開放麥克風錄音，可先使用「🔊 再聽一次整句」跟讀練習！');
            }
            return true;
          }
          rec.start(recKey).then((res) => {
            if (this.app && typeof this.app.showToast === 'function') {
              if (res && res.ok) {
                this.app.showToast('🎙️ 開始錄音！大聲念出這一句，念完再按一次停止。');
              } else {
                const reason = res && res.reason;
                const msg = reason === 'permission_denied'
                  ? '🎤 請允許瀏覽器使用麥克風權限，才能進行跟讀錄音喔！'
                  : reason === 'no_microphone'
                  ? '🎤 找不到麥克風裝置，可先點擊「🔊 再聽一次整句」練習！'
                  : '🎤 無法啟動麥克風錄音，請檢查裝置權限後再試一次。';
                this.app.showToast(msg);
              }
            }
            this.app.render();
          });
        }
        return true;
      }
      if (action === 's3-rec-play') {
        const rec = audio && audio.speakingRecorder;
        const recKey = this._getRecordingKey();
        if (!rec || (typeof rec.hasRecording === 'function' && !rec.hasRecording(recKey))) {
          if (this.app && typeof this.app.showToast === 'function') {
            this.app.showToast('請先按「🎤 跟讀這一句」錄製你的聲音喔！');
          }
          return true;
        }
        rec.play(recKey).then((res) => {
          if ((!res || !res.ok) && this.app && typeof this.app.showToast === 'function') {
            this.app.showToast('⚠️ 無法播放錄音，請再試一次。');
          }
        });
        return true;
      }
      if (action === 's3-check' && this.currentQuestion) {
        if (this.questionSolved) {
          if (this.coachFeedback && this.coachFeedback.sentence && audio && audio.ttsManager) {
            audio.ttsManager.speak(this.coachFeedback.sentence);
          }
          return true;
        }

        const q = this.currentQuestion;
        const subj = q.targetSubject || q.tense.subjects[q.targetSubjectIdx];
        const res = evaluateTenseSentence({
          tenseId: q.tenseId,
          subjectObj: subj,
          auxWord: this.selectedAux,
          verbForm: this.selectedVerbForm,
          verbRecord: q.verb,
          objectExpr: this.selectedObject,
          validObjects: q.validObjects,
          timeExpr: this.selectedTime,
          slotMistakes: this.slotMistakes,
          mistakeCount: this.mistakesOnQuestion + 1
        });
        this.coachFeedback = res;

        profile.tenseProgress = profile.tenseProgress || { unlockedTenses: [], stats: {} };
        profile.tenseProgress.stats = profile.tenseProgress.stats || {};
        const st = profile.tenseProgress.stats[q.tenseId] || (profile.tenseProgress.stats[q.tenseId] = { played: 0, correct: 0, stars: 0 });
        st.played++;

        if (res.ok) {
          this.questionSolved = true;
          st.correct++;
          if (this.mistakesOnQuestion <= 1) {
            this.cleanScore = Math.min(this.roundTarget, this.cleanScore + 1);
          }
          this.roundProgress = Math.min(this.roundTarget, this.roundProgress + 1);

          if (global.LangugooStorage && typeof global.LangugooStorage.recordAnalyticsEvent === 'function') {
            global.LangugooStorage.recordAnalyticsEvent(profile, {
              type: 'recall',
              pos: 'verb',
              wordId: q.verb.id,
              correct: this.mistakesOnQuestion === 0
            });
          }

          if (audio && audio.audioSynth) audio.audioSynth.playCorrect();
          if (audio && audio.ttsManager) audio.ttsManager.speak(res.sentence);

          if (this.roundProgress >= this.roundTarget && !this.roundCompleted) {
            this.roundCompleted = true;
            if (this.cleanScore >= 3) {
              st.stars = (st.stars || 0) + 1;
              this.lastRoundReward = this._claimStage3DailyReward(profile);
              if (this.lastRoundReward && this.lastRoundReward.granted && audio && audio.audioSynth && typeof audio.audioSynth.playStarFanfare === 'function') {
                audio.audioSynth.playStarFanfare();
              }
            } else {
              this.lastRoundReward = { granted: false, coinsAwarded: 0, starsAwarded: 0, lowAccuracy: true };
            }
          }
        } else {
          if (res.errorSlot !== 'missing') {
            this.mistakesOnQuestion += 1;
            if (
              this.mistakesOnQuestion >= 2 &&
              q && q.verb && q.verb.id &&
              profile && profile.flashcardProgress
            ) {
              if (!Array.isArray(profile.flashcardProgress.mistakeIds)) {
                profile.flashcardProgress.mistakeIds = [];
              }
              if (!profile.flashcardProgress.mistakeIds.includes(q.verb.id)) {
                profile.flashcardProgress.mistakeIds.push(q.verb.id);
              }
            }
          }
          if (res.errorSlot && Object.prototype.hasOwnProperty.call(this.slotMistakes, res.errorSlot)) {
            this.slotMistakes[res.errorSlot] += 1;
          }
          if (audio && audio.audioSynth) audio.audioSynth.playWrong();
        }

        if (this.app && this.app.storage && typeof this.app.storage.save === 'function') {
          this.app.storage.save();
        }
        this.app.render();
        return true;
      }

      return false;
    }
  }

  global.LangugooStage3 = { Stage3Controller, TENSE_DEFINITIONS, evaluateTenseSentence };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Stage3Controller, TENSE_DEFINITIONS, evaluateTenseSentence };
  }
})(typeof window !== 'undefined' ? window : globalThis);
