(function (global) {
  'use strict';

  const TENSE_DEFINITIONS = [
    {
      id: 'present_simple',
      nameZh: '現在簡單式',
      nameEn: 'Simple Present',
      unlocked: true,
      timeline: '⬅️ 過去 ───【 ★ 每天習慣 / 事實 】─── 未來 ➡️',
      formula: '主詞 + 原形動詞 / 動詞+s (三單)',
      subjects: [
        { text: 'I', isThirdSingular: false },
        { text: 'You', isThirdSingular: false },
        { text: 'Pip', isThirdSingular: true },
        { text: 'Bella', isThirdSingular: true },
        { text: 'They', isThirdSingular: false }
      ],
      timeOptions: ['every morning', 'every day', 'on Sundays']
    },
    {
      id: 'present_continuous',
      nameZh: '現在進行式',
      nameEn: 'Present Continuous',
      unlocked: true,
      timeline: '⬅️ 過去 ───【 🔵 此刻正在進行 Now! 】─── 未來 ➡️',
      formula: '主詞 + am / is / are + V-ing',
      subjects: [
        { text: 'I', be: 'am' },
        { text: 'You', be: 'are' },
        { text: 'Pip', be: 'is' },
        { text: 'Benny', be: 'is' },
        { text: 'We', be: 'are' }
      ],
      timeOptions: ['right now', 'at this moment', 'today']
    },
    { id: 'past_simple', nameZh: '過去簡單式', nameEn: 'Simple Past', unlocked: false },
    { id: 'past_continuous', nameZh: '過去進行式', nameEn: 'Past Continuous', unlocked: false },
    { id: 'past_perfect', nameZh: '過去完成式', nameEn: 'Past Perfect', unlocked: false },
    { id: 'future_simple', nameZh: '未來式', nameEn: 'Simple Future', unlocked: false }
  ];

  /**
   * Deterministic Real-Time Grammar Coach Evaluator (exported for unit tests too!)
   */
  function evaluateTenseSentence({ tenseId, subjectObj, auxWord, verbForm, verbRecord, timeExpr }) {
    if (!subjectObj || !verbForm || !verbRecord) {
      return { ok: false, coachMsg: '貓頭鷹 Ollie：請先把藍色主詞、綠色動詞積木都選好喔！' };
    }

    const forms = verbRecord.forms;
    if (tenseId === 'present_simple') {
      if (auxWord && auxWord !== '(無助動詞)') {
        return {
          ok: false,
          coachMsg: `貓頭鷹 Ollie 提示：現在簡單式肯定句不需要加「${auxWord}」喔！請選「(無助動詞)」。`
        };
      }
      const expectedVerb = subjectObj.isThirdSingular ? forms.thirdPerson : forms.base;
      if (verbForm !== expectedVerb) {
        if (subjectObj.isThirdSingular) {
          return {
            ok: false,
            coachMsg: `貓頭鷹 Ollie 提示：主詞「${subjectObj.text}」是第三人稱單數，現在簡單式動詞要變身為「${expectedVerb}」喔！`
          };
        }
        return {
          ok: false,
          coachMsg: `貓頭鷹 Ollie 提示：主詞「${subjectObj.text}」後面在現在簡單式要直接用原形動詞「${expectedVerb}」喔！`
        };
      }
      const sentence = `${subjectObj.text} ${verbForm} ${timeExpr}.`;
      return { ok: true, sentence, coachMsg: `🎉 太棒了！現在簡單式完全正確：「${sentence}」` };
    }

    if (tenseId === 'present_continuous') {
      const expectedBe = subjectObj.be;
      if (auxWord !== expectedBe) {
        return {
          ok: false,
          coachMsg: `貓頭鷹 Ollie 提示：現在進行式必須搭配 be 動詞！主詞「${subjectObj.text}」要配「${expectedBe}」才對喔！`
        };
      }
      if (verbForm !== forms.presentParticiple) {
        return {
          ok: false,
          coachMsg: `貓頭鷹 Ollie 提示：表示「此刻正在做」，動詞必須用 V-ing 形式「${forms.presentParticiple}」喔！`
        };
      }
      const sentence = `${subjectObj.text} ${auxWord} ${verbForm} ${timeExpr}.`;
      return { ok: true, sentence, coachMsg: `🎉 完美！現在進行式拼組成功：「${sentence}」` };
    }

    return { ok: false, coachMsg: '該時態將於 Milestone 2 解鎖開放！' };
  }

  class Stage3Controller {
    constructor(app) {
      this.app = app;
      this.activeTenseId = 'present_simple';
      this.currentQuestion = null;
      this.selectedSubjectIdx = 0;
      this.selectedAux = '(無助動詞)';
      this.selectedVerbForm = '';
      this.selectedTime = '';
      this.coachFeedback = null;
    }

    ensureQuestion() {
      if (this.currentQuestion && this.currentQuestion.tenseId === this.activeTenseId) return;
      this.generateNewQuestion();
    }

    generateNewQuestion() {
      const profile = this.app.getActiveProfile();
      const tense = TENSE_DEFINITIONS.find((t) => t.id === this.activeTenseId) || TENSE_DEFINITIONS[0];
      const verbs = global.LangugooVocabDB.vocabDB.getVerbsForTenses({
        maxTier: profile ? profile.flashcardProgress.currentScoreTier : 850,
        tier5Unlocked: profile ? profile.parentSettings.tier5Unlocked : false
      });
      const verb = verbs[0] || global.LangugooVocabDB.vocabDB.getWordById('w_450_play');
      const subjIdx = Math.floor(Math.random() * tense.subjects.length);
      const timeIdx = Math.floor(Math.random() * tense.timeOptions.length);

      const formsList = global.LangugooVocabDB.cryptoShuffle(
        Array.from(new Set([
          verb.forms.base,
          verb.forms.thirdPerson,
          verb.forms.past,
          verb.forms.presentParticiple
        ]))
      );

      this.currentQuestion = {
        tenseId: tense.id,
        tense,
        verb,
        targetSubjectIdx: subjIdx,
        formsList,
        auxOptions: tense.id === 'present_continuous' ? ['am', 'is', 'are', '(無助動詞)'] : ['(無助動詞)', 'is', 'are']
      };
      this.selectedSubjectIdx = subjIdx;
      this.selectedAux = '(無助動詞)';
      this.selectedVerbForm = '';
      this.selectedTime = tense.timeOptions[timeIdx];
      this.coachFeedback = null;
    }

    render() {
      const profile = this.app.getActiveProfile();
      if (!profile) return '';
      this.ensureQuestion();

      const q = this.currentQuestion;
      const t = q.tense;
      const subj = t.subjects[this.selectedSubjectIdx];
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(q.verb, profile.appearance, { width: 220, height: 140 });
      const ollieSvg = global.LangugooAvatar.renderBuddySVG('ollie', 78);

      const tenseTabs = TENSE_DEFINITIONS.map((td) => `
        <button class="btn btn-sm ${td.id === this.activeTenseId ? 'btn-sky' : 'btn-soft'}"
          style="padding:6px 10px; font-size:13px; white-space:nowrap;"
          ${td.unlocked ? '' : 'disabled'}
          data-action="s3-switch-tense" data-tense="${td.id}">
          ${td.nameZh}${td.unlocked ? '' : ' 🔒'}
        </button>`).join('');

      return `
        <div class="col" style="height:100%; justify-content:space-between;">
          <div class="row-between" style="gap:10px;">
            <div class="row" style="flex-shrink:0;">
              <button class="btn btn-soft btn-sm" style="white-space:nowrap;" data-action="go-lobby">🏠 回大廳</button>
              <h2 style="margin:0; font-size:21px; white-space:nowrap;">🧱 六大時態工坊</h2>
            </div>
            <div class="row" style="gap:6px; flex-wrap:nowrap;">${tenseTabs}</div>
          </div>

          <div class="panel-card" style="flex:1; justify-content:space-between;">
            <div class="row-between" style="background:#EFF6FF; padding:10px 16px; border-radius:16px;">
              <div>
                <div style="font-weight:900; font-size:17px; color:#1D4ED8;">${t.nameZh} (${t.nameEn}) — 公式：${t.formula}</div>
                <div style="font-size:14px; font-weight:700; color:#0369A1; margin-top:3px;">時間軸：${t.timeline}</div>
              </div>
              <div class="row">
                <span class="badge-tag green">動詞取自資料庫：${q.verb.word}（${q.verb.meaningZh}）</span>
                <button class="btn btn-soft btn-sm" data-action="s3-next-verb">🎲 換個隨機動詞</button>
              </div>
            </div>

            <div class="row" style="justify-content:center; gap:24px;">
              <div>${sceneSvg}</div>
              <div class="col" style="flex:1;">
                <div style="font-size:14px; font-weight:800; color:#475569;">1️⃣ 藍色主詞 ＋ 2️⃣ 紫色助動詞 ＋ 3️⃣ 綠色動詞變化 ＋ 4️⃣ 金色時間詞：</div>
                <div class="tense-slot-row">
                  <span class="block-chip subject">${subj.text}</span>
                  ${this.selectedAux && this.selectedAux !== '(無助動詞)' ? `<span class="block-chip aux">${this.selectedAux}</span>` : ''}
                  <span class="block-chip verb">${this.selectedVerbForm || '（請選動詞積木）'}</span>
                  <span class="block-chip time">${this.selectedTime}</span>
                </div>
              </div>
            </div>

            <div class="row-between" style="gap:16px; flex-wrap:wrap;">
              <div class="row" style="flex-wrap:wrap;">
                <span class="muted" style="font-size:13px;">主詞：</span>
                ${t.subjects.map((s, idx) => `<button class="block-chip subject ${idx === this.selectedSubjectIdx ? 'selected' : ''}" data-action="s3-pick-subj" data-idx="${idx}">${s.text}</button>`).join('')}
              </div>
              <div class="row" style="flex-wrap:wrap;">
                <span class="muted" style="font-size:13px;">助動詞：</span>
                ${q.auxOptions.map((a) => `<button class="block-chip aux ${a === this.selectedAux ? 'selected' : ''}" data-action="s3-pick-aux" data-aux="${a}">${a}</button>`).join('')}
              </div>
            </div>

            <div class="row-between" style="gap:16px; flex-wrap:wrap;">
              <div class="row" style="flex-wrap:wrap;">
                <span class="muted" style="font-size:13px;">動詞形態（${q.verb.word}）：</span>
                ${q.formsList.map((vf) => `<button class="block-chip verb ${vf === this.selectedVerbForm ? 'selected' : ''}" data-action="s3-pick-verb" data-vf="${vf}">${vf}</button>`).join('')}
              </div>
              <div class="row">
                <button class="btn btn-leaf btn-lg" data-action="s3-check">🔍 讓 Ollie 檢查造句 (+12 🧀)</button>
              </div>
            </div>

            <div class="row" style="background:#FFFBEB; border:2px solid #FDE68A; border-radius:16px; padding:8px 14px;">
              <div>${ollieSvg}</div>
              <div style="font-size:15px; font-weight:800; color:${this.coachFeedback && !this.coachFeedback.ok ? '#BE123C' : '#166534'};">
                ${this.coachFeedback ? this.coachFeedback.coachMsg : `貓頭鷹 Ollie 教練：請幫「${subj.text}」搭配正確的 ${t.nameZh}積木吧！`}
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
        this.generateNewQuestion();
        this.app.render();
        return true;
      }
      if (action === 's3-next-verb') {
        this.generateNewQuestion();
        this.app.render();
        return true;
      }
      if (action === 's3-pick-subj') {
        this.selectedSubjectIdx = Number(el.dataset.idx);
        this.coachFeedback = null;
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-pick-aux') {
        this.selectedAux = el.dataset.aux;
        this.coachFeedback = null;
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-pick-verb') {
        this.selectedVerbForm = el.dataset.vf;
        this.coachFeedback = null;
        global.LangugooAudio.audioSynth.playClick();
        this.app.render();
        return true;
      }
      if (action === 's3-check' && this.currentQuestion) {
        const q = this.currentQuestion;
        const subj = q.tense.subjects[this.selectedSubjectIdx];
        const res = evaluateTenseSentence({
          tenseId: q.tenseId,
          subjectObj: subj,
          auxWord: this.selectedAux,
          verbForm: this.selectedVerbForm,
          verbRecord: q.verb,
          timeExpr: this.selectedTime
        });
        this.coachFeedback = res;
        const st = profile.tenseProgress.stats[q.tenseId];
        st.played++;
        if (res.ok) {
          st.correct++;
          global.LangugooAudio.audioSynth.playCorrect();
          global.LangugooAudio.ttsManager.speak(res.sentence);
          this.app.grantActivityReward(12, 1);
          setTimeout(() => {
            if (this.app.currentView === 'stage3') {
              this.generateNewQuestion();
              this.app.render();
            }
          }, 1600);
        } else {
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
