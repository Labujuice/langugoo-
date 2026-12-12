(function (global) {
  'use strict';

  const TENSE_DEFINITIONS = [
    {
      id: 'present_simple',
      nameZh: '現在簡單式',
      nameEn: 'Simple Present',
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
      this.questionSolved = false;
      this.roundProgress = 0;
      this.roundTarget = 5;
      this.roundCompleted = false;
      this.lastRoundReward = null;
    }

    ensureQuestion() {
      if (this.currentQuestion && this.currentQuestion.tenseId === this.activeTenseId) return;
      this.generateNewQuestion();
    }

    _pickObjectOptions(verb, allVerbs, tier5Unlocked) {
      const validObjects = resolveValidObjects(verb);
      const targetObject = shuffleList(validObjects)[0] || 'every day';

      let poolVerbs = Array.isArray(allVerbs) ? allVerbs : [];
      if (poolVerbs.length < 6 && global.LangugooVocabDB && global.LangugooVocabDB.vocabDB) {
        poolVerbs = global.LangugooVocabDB.vocabDB.getVerbsForTenses({
          maxTier: 850,
          tier5Unlocked: Boolean(tier5Unlocked)
        });
      }

      const validSet = new Set(validObjects);
      const verbTags = new Set(Array.isArray(verb.tags) ? verb.tags : []);
      const isFoodVerb = verbTags.has('food');

      const preferredDecoys = [];
      const fallbackDecoys = [];

      for (const other of shuffleList(poolVerbs)) {
        if (!other || other.id === verb.id) continue;
        const otherObjs = resolveValidObjects(other);
        const otherTags = new Set(Array.isArray(other.tags) ? other.tags : []);
        const sharesFood = isFoodVerb && otherTags.has('food');

        for (const phrase of otherObjs) {
          if (!phrase || validSet.has(phrase)) continue;
          if (!sharesFood) {
            if (!preferredDecoys.includes(phrase)) preferredDecoys.push(phrase);
          } else if (!fallbackDecoys.includes(phrase)) {
            fallbackDecoys.push(phrase);
          }
        }
      }

      const decoys = [];
      for (const p of [...preferredDecoys, ...fallbackDecoys, ...FALLBACK_DECOY_OBJECTS]) {
        if (decoys.length >= 3) break;
        if (!validSet.has(p) && !decoys.includes(p)) {
          decoys.push(p);
        }
      }

      return {
        validObjects,
        objectOptions: shuffleList([targetObject, ...decoys])
      };
    }

    generateNewQuestion() {
      const profile = this.app.getActiveProfile();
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
      const verb = verbs.find((v) => v.id !== prevVerbId) || verbs[0] || global.LangugooVocabDB.vocabDB.getWordById('w_450_play');

      const subjIdx = Math.floor(Math.random() * tense.subjects.length);
      const timeIdx = Math.floor(Math.random() * tense.timeOptions.length);

      const formsList = shuffleList(
        Array.from(new Set([
          verb.forms.base,
          verb.forms.thirdPerson,
          verb.forms.past,
          verb.forms.pastParticiple,
          verb.forms.presentParticiple
        ].filter(Boolean)))
      );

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
        objectOptions
      };

      this.selectedSubjectIdx = subjIdx;
      this.selectedAux = '(無助動詞)';
      this.selectedVerbForm = '';
      this.selectedObject = '';
      this.selectedTime = tense.timeOptions[timeIdx];
      this.coachFeedback = null;
      this.slotMistakes = { aux: 0, verb: 0, object: 0 };
      this.questionSolved = false;
    }

    _claimStage3DailyReward(profile) {
      if (typeof this.app.claimDailyActivityReward === 'function') {
        return this.app.claimDailyActivityReward('stage3_tenses', 25, 1);
      }
      if (global.LangugooStorage && typeof global.LangugooStorage.claimDailyActivityReward === 'function') {
        const res = global.LangugooStorage.claimDailyActivityReward(profile, 'stage3_tenses', 25, 1);
        this.app.storage.save();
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
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(q.verb, profile.appearance, { width: 200, height: 132 });
      const ollieSvg = global.LangugooAvatar.renderBuddySVG('ollie', 72);

      const rewardAvail = global.LangugooStorage && typeof global.LangugooStorage.isDailyRewardAvailable === 'function'
        ? global.LangugooStorage.isDailyRewardAvailable(profile, 'stage3_tenses')
        : true;

      const tenseTabs = TENSE_DEFINITIONS.map((td) => `
        <button class="btn btn-sm ${td.id === this.activeTenseId ? 'btn-sky' : 'btn-soft'}"
          style="padding:5px 10px; font-size:13px; white-space:nowrap;"
          data-action="s3-switch-tense" data-tense="${td.id}">
          ${td.nameZh}
        </button>`).join('');

      const progressPct = Math.round((this.roundProgress / this.roundTarget) * 100);
      const rewardBadgeHtml = rewardAvail
        ? '<span class="badge-tag">🎁 今日完成 5 題領 +25 🧀 +1 ⭐</span>'
        : '<span class="badge-tag green">✅ 今日獎勵已領取（自由練習模式）</span>';

      const roundBannerHtml = this.roundCompleted
        ? `<div class="row-between" style="background:#DCFCE7; border:2.5px solid #22C55E; border-radius:16px; padding:10px 14px; gap:10px; flex-wrap:wrap;">
             <div style="font-weight:900; font-size:15px; color:#166534;">
               🏆 太厲害了！本輪 5 句造句挑戰完成！
               ${this.lastRoundReward && this.lastRoundReward.granted
                 ? `獲得今日首輪獎勵 +${this.lastRoundReward.coinsAwarded} 🧀 ＋ +${this.lastRoundReward.starsAwarded} ⭐！`
                 : '（今日獎勵已領過囉，歡迎繼續免費挑戰精通六大時態！）'}
             </div>
             <button class="btn btn-leaf btn-sm" data-action="s3-new-round">🎲 再玩一輪 5 題</button>
           </div>`
        : '';

      const actionBtnHtml = this.questionSolved
        ? `<div class="row" style="gap:8px; flex-wrap:wrap;">
             <button class="btn btn-sky btn-sm" data-action="s3-speak-sentence">🔊 再聽一次整句</button>
             ${this.roundCompleted
               ? '<button class="btn btn-leaf btn-lg" data-action="s3-new-round">🎲 開始新一輪 5 題</button>'
               : `<button class="btn btn-leaf btn-lg" data-action="s3-next-verb">➡️ 下一題 (${this.roundProgress}/${this.roundTarget})</button>`}
           </div>`
        : `<button class="btn btn-leaf btn-lg" data-action="s3-check">🔍 讓 Ollie 檢查造句</button>`;

      return `
        <div class="col" style="height:100%; justify-content:space-between; gap:8px;">
          <div class="row-between" style="gap:10px; flex-wrap:wrap;">
            <div class="row" style="flex-shrink:0;">
              <button class="btn btn-soft btn-sm" style="white-space:nowrap;" data-action="go-lobby">🏠 回大廳</button>
              <h2 style="margin:0; font-size:20px; white-space:nowrap;">🧱 六大時態工坊</h2>
            </div>
            <div class="row" style="gap:6px; flex-wrap:wrap;">${tenseTabs}</div>
          </div>

          <div class="panel-card" style="flex:1; justify-content:space-between; padding:14px 16px; gap:8px;">
            <div class="row-between" style="background:#EFF6FF; padding:8px 14px; border-radius:16px; flex-wrap:wrap; gap:8px;">
              <div>
                <div style="font-weight:900; font-size:16px; color:#1D4ED8;">${t.nameZh} (${t.nameEn}) — 公式：${t.formula}</div>
                <div style="font-size:13px; font-weight:700; color:#0369A1; margin-top:2px;">時間軸：${t.timeline}</div>
              </div>
              <div class="row" style="flex-wrap:wrap; gap:8px;">
                <span class="badge-tag blue">本輪進度：${this.roundProgress} / ${this.roundTarget}</span>
                ${rewardBadgeHtml}
                <span class="badge-tag green">動詞：${escapeHtml(q.verb.word)}（${escapeHtml(q.verb.meaningZh)}）</span>
                <button class="btn btn-soft btn-sm" data-action="s3-next-verb">🎲 換題</button>
              </div>
            </div>

            <div class="progress-track" style="height:8px;">
              <div class="progress-fill" style="width:${progressPct}%;"></div>
            </div>

            ${roundBannerHtml}

            <div class="row" style="justify-content:center; gap:20px; flex-wrap:wrap;">
              <div style="flex-shrink:0;">${sceneSvg}</div>
              <div class="col" style="flex:1; min-width:260px; gap:6px;">
                <div class="row-between" style="flex-wrap:wrap; gap:6px;">
                  <span class="badge-tag purple">🔒 任務目標：請幫「${escapeHtml(subj.text)}」造句！（主詞已鎖定）</span>
                  <span style="font-size:12px; font-weight:800; color:#475569;">[目標主詞] ＋ [助動詞] ＋ [動詞] ＋ [受詞/補語] ＋ [時間詞]</span>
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

            <div class="row-between" style="gap:12px; flex-wrap:wrap;">
              <div class="row" style="flex-wrap:wrap; gap:6px;">
                <span class="muted" style="font-size:13px; font-weight:800;">🔒 目標主詞：</span>
                ${t.subjects.map((s, idx) => {
                  const isTarget = idx === lockedIdx;
                  if (isTarget) {
                    return `<button class="block-chip subject selected" disabled title="本題鎖定主詞" style="padding:7px 13px; font-size:15px; cursor:default;">🔒 ${escapeHtml(s.text)}</button>`;
                  }
                  return `<button class="block-chip subject" disabled title="本題主詞已鎖定，不可切換" style="padding:7px 11px; font-size:14px; opacity:0.32; cursor:not-allowed; box-shadow:none;">${escapeHtml(s.text)}</button>`;
                }).join('')}
              </div>
              <div class="row" style="flex-wrap:wrap; gap:6px;">
                <span class="muted" style="font-size:13px; font-weight:800;">💜 助動詞：</span>
                ${q.auxOptions.map((a) => `<button class="block-chip aux ${a === this.selectedAux ? 'selected' : ''}" style="padding:7px 13px; font-size:15px;" ${this.questionSolved ? 'disabled' : ''} data-action="s3-pick-aux" data-aux="${escapeHtml(a)}">${escapeHtml(a)}</button>`).join('')}
              </div>
            </div>

            <div class="row-between" style="gap:12px; flex-wrap:wrap;">
              <div class="row" style="flex-wrap:wrap; gap:6px;">
                <span class="muted" style="font-size:13px; font-weight:800;">💚 動詞形態（${escapeHtml(q.verb.word)}）：</span>
                ${q.formsList.map((vf) => `<button class="block-chip verb ${vf === this.selectedVerbForm ? 'selected' : ''}" style="padding:7px 13px; font-size:15px;" ${this.questionSolved ? 'disabled' : ''} data-action="s3-pick-verb" data-vf="${escapeHtml(vf)}">${escapeHtml(vf)}</button>`).join('')}
              </div>
            </div>

            <div class="row-between" style="gap:12px; flex-wrap:wrap;">
              <div class="row" style="flex-wrap:wrap; gap:6px; flex:1;">
                <span class="muted" style="font-size:13px; font-weight:800;">🧡 受詞／補語：</span>
                ${q.objectOptions.map((obj) => `<button class="block-chip object ${obj === this.selectedObject ? 'selected' : ''}" style="background:#FFEDD5; border-color:#F97316; color:#9A3412; padding:7px 13px; font-size:15px;" ${this.questionSolved ? 'disabled' : ''} data-action="s3-pick-obj" data-obj="${escapeHtml(obj)}">${escapeHtml(obj)}</button>`).join('')}
              </div>
              <div class="row" style="flex-shrink:0;">
                ${actionBtnHtml}
              </div>
            </div>

            <div class="row" style="background:#FFFBEB; border:2px solid #FDE68A; border-radius:16px; padding:7px 14px;">
              <div style="flex-shrink:0;">${ollieSvg}</div>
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

      if (action === 's3-switch-tense') {
        this.activeTenseId = el.dataset.tense;
        if (this.roundCompleted) {
          this.roundProgress = 0;
          this.roundCompleted = false;
          this.lastRoundReward = null;
        }
        this.generateNewQuestion();
        this.app.render();
        return true;
      }
      if (action === 's3-new-round') {
        this.roundProgress = 0;
        this.roundCompleted = false;
        this.lastRoundReward = null;
        this.generateNewQuestion();
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-next-verb') {
        if (this.roundCompleted) {
          this.roundProgress = 0;
          this.roundCompleted = false;
          this.lastRoundReward = null;
        }
        this.generateNewQuestion();
        global.LangugooAudio.audioSynth.playClick();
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
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-pick-verb') {
        if (this.questionSolved) return true;
        this.selectedVerbForm = el.dataset.vf;
        this.coachFeedback = null;
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-pick-obj') {
        if (this.questionSolved) return true;
        this.selectedObject = el.dataset.obj;
        this.coachFeedback = null;
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-speak-sentence') {
        if (this.coachFeedback && this.coachFeedback.sentence) {
          global.LangugooAudio.ttsManager.speak(this.coachFeedback.sentence);
        }
        return true;
      }
      if (action === 's3-check' && this.currentQuestion) {
        if (this.questionSolved) {
          if (this.coachFeedback && this.coachFeedback.sentence) {
            global.LangugooAudio.ttsManager.speak(this.coachFeedback.sentence);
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
          slotMistakes: this.slotMistakes
        });
        this.coachFeedback = res;

        profile.tenseProgress = profile.tenseProgress || { unlockedTenses: [], stats: {} };
        profile.tenseProgress.stats = profile.tenseProgress.stats || {};
        const st = profile.tenseProgress.stats[q.tenseId] || (profile.tenseProgress.stats[q.tenseId] = { played: 0, correct: 0, stars: 0 });
        st.played++;

        if (res.ok) {
          this.questionSolved = true;
          st.correct++;
          this.roundProgress = Math.min(this.roundTarget, this.roundProgress + 1);
          global.LangugooAudio.audioSynth.playCorrect();
          global.LangugooAudio.ttsManager.speak(res.sentence);

          if (this.roundProgress >= this.roundTarget && !this.roundCompleted) {
            this.roundCompleted = true;
            st.stars = (st.stars || 0) + 1;
            this.lastRoundReward = this._claimStage3DailyReward(profile);
            if (this.lastRoundReward && this.lastRoundReward.granted && typeof global.LangugooAudio.audioSynth.playStarFanfare === 'function') {
              global.LangugooAudio.audioSynth.playStarFanfare();
            }
          }
        } else {
          if (res.errorSlot && Object.prototype.hasOwnProperty.call(this.slotMistakes, res.errorSlot)) {
            this.slotMistakes[res.errorSlot] += 1;
          }
          global.LangugooAudio.audioSynth.playWrong();
        }

        this.app.storage.save();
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
