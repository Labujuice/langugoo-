(function (global) {
  'use strict';

  class LobbyAndModalsController {
    constructor(app) {
      this.app = app;
      this.activeModal = null; // null | 'switcher' | 'shop' | 'customizer' | 'stickers' | 'parent_gate' | 'parent_dash' | 'freeze_gag' | 'streak_info' | 'import_conflict'
      this.parentTab = 'report'; // report | profiles | vocabdb | settings
      this.activeSceneId = 'kitchen';
      this.selectedStickerId = 'stk_cheese';
      this.gateChallenge = null;
      this.pendingImport = null;
      this.draftAppearance = null;
      this.draftName = '';
      this.draftAgeGroup = 'senior';
      this.customizerMode = 'create'; // create | makeover | wardrobe
      this.vocabSearch = '';
      this.vocabTierFilter = 'all';
      this.randomSampleResult = [];
      this.buddyList = ['leo', 'ollie', 'benny', 'bella'];
      this.buddyIdx = 0;
      this.placementSession = null;
      this.shopCategory = 'all'; // all | consumable | wearable | buddy_scene
      this.pipWaveUntil = 0;
      this.pipGreetingText = '';
    }

    renderOnboarding() {
      const Avatar = global.LangugooAvatar;
      if (!this.draftAppearance) {
        const def = global.LangugooStorage.createDefaultProfile();
        this.draftAppearance = def.appearance;
      }
      const pipSvg = Avatar.renderPipSVG(this.draftAppearance, { size: 164, idle: true });
      const traitRows = this._renderTraitControls(this.draftAppearance, 'onboard-trait');

      return `
        <div class="col onboarding-shell">
          <div class="row-between" style="flex-wrap:wrap;">
            <div>
              <h1 style="margin:0; font-size:25px;">🐭 歡迎來到 Langugoo！首次免費捏出你的專屬小老鼠 Pip</h1>
              <p class="muted" style="margin:4px 0 0;">Play, Collect, Master English! 首次建立檔案可免費自訂 7 大外貌特徵喔！</p>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-action="open-parent-gate" aria-label="開啟家長匯入舊檔">⚙️ 家長匯入舊檔</button>
          </div>

          <div class="onboarding-grid">
            <div class="panel-card pip-stage-card" style="gap:8px; padding:14px;">
              <span class="badge-tag green">✨ 首次捏臉完全免費</span>
              <div>${pipSvg}</div>
              <div style="width:100%;">
                <label for="onboard-name-input" style="font-size:13px; font-weight:800; display:block; margin-bottom:4px;">幫小主人取個暱稱：</label>
                <input id="onboard-name-input" type="text" maxlength="14" value="${this.app.escapeHtml(this.draftName || '小奇')}"
                  style="width:100%; padding:8px 12px; border-radius:14px; border:2.5px solid #F59E0B; font-size:16px; font-weight:800;" />
              </div>
              <div style="width:100%;">
                <div style="font-size:13px; font-weight:800; margin-bottom:4px;">選擇孩子年齡模式：</div>
                <div class="row" style="gap:6px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm ${this.draftAgeGroup === 'junior' ? 'btn-primary' : 'btn-soft'}" style="flex:1; font-size:12px; padding:6px 8px;"
                    data-action="onboard-age-group" data-age="junior" aria-label="選擇 6 到 8 歲低年級模式">🧒 6–8 歲低年級（大圖少音標）</button>
                  <button type="button" class="btn btn-sm ${this.draftAgeGroup === 'senior' ? 'btn-primary' : 'btn-soft'}" style="flex:1; font-size:12px; padding:6px 8px;"
                    data-action="onboard-age-group" data-age="senior" aria-label="選擇 9 到 12 歲中高年級模式">🧑 9–12 歲中高年級（含 IPA 與進階）</button>
                </div>
              </div>
              <button type="button" class="btn btn-leaf btn-lg" style="width:100%; padding:11px 18px; font-size:17px;" data-action="create-first-profile" aria-label="完成捏臉並進行定級測驗">🚀 完成捏臉，進行定級測驗！</button>
            </div>

            <div class="panel-card" style="justify-content:center;">
              <h3 style="margin:0 0 10px;">🎨 自訂 7 大外貌特徵（毛色／眼睛／鼻子／鼻毛／嘴巴／臉蛋／尾巴）</h3>
              ${traitRows}
            </div>
          </div>
        </div>`;
    }

    _generateAdaptivePlacementQuestion(tier, usedIds = []) {
      const VocabDB = global.LangugooVocabDB.vocabDB;
      const shuffle = global.LangugooVocabDB.cryptoShuffle;
      const normalizedTier = [450, 600, 750, 850].includes(Number(tier)) ? Number(tier) : 600;

      const primaryCandidates = VocabDB.drawRandomWords({
        tier: normalizedTier,
        count: 45,
        excludeIds: usedIds
      });
      const fallbackCandidates = VocabDB.drawRandomWords({
        maxTier: 850,
        count: 45,
        excludeIds: usedIds
      });

      const adjacentTiers = [450, 600, 750, 850]
        .filter((t) => t !== normalizedTier)
        .sort((a, b) => Math.abs(a - normalizedTier) - Math.abs(b - normalizedTier));

      for (const target of [...primaryCandidates, ...fallbackCandidates]) {
        if (!target || !target.pos || !target.meaningZh) continue;

        const sameTierSamePos = VocabDB.drawRandomWords({
          tier: target.scoreTier,
          pos: target.pos,
          count: 20,
          excludeIds: [target.id]
        });

        const adjSamePos = [];
        for (const adjT of adjacentTiers) {
          adjSamePos.push(
            ...VocabDB.drawRandomWords({
              tier: adjT,
              pos: target.pos,
              count: 20,
              excludeIds: [target.id]
            })
          );
        }

        const distractors = [];
        const seenMeanings = new Set([target.meaningZh]);
        for (const cand of [...sameTierSamePos, ...adjSamePos]) {
          if (distractors.length >= 3) break;
          if (!cand || cand.id === target.id || cand.pos !== target.pos) continue;
          if (!cand.meaningZh || seenMeanings.has(cand.meaningZh)) continue;
          seenMeanings.add(cand.meaningZh);
          distractors.push(cand);
        }

        if (distractors.length === 3) {
          usedIds.push(target.id);
          return {
            target,
            tier: target.scoreTier,
            options: shuffle([target, ...distractors]),
            answeredId: null,
            isCorrect: null
          };
        }
      }
      return null;
    }

    startPlacementTest() {
      const usedIds = [];
      const firstQ = this._generateAdaptivePlacementQuestion(600, usedIds);
      const questions = firstQ ? [firstQ] : [];

      this.placementSession = {
        total: 12,
        currentTier: 600,
        usedIds,
        questions,
        index: 0,
        score: 0,
        locked: false,
        finished: questions.length === 0,
        recommendedTier: 450,
        unlockedTiers: [450]
      };

      if (questions[0] && global.LangugooAudio && global.LangugooAudio.ttsManager) {
        global.LangugooAudio.ttsManager.speak(questions[0].target.word);
      }
    }

    renderPlacementTest(profile) {
      if (!this.placementSession) {
        this.startPlacementTest();
      }
      const s = this.placementSession;
      const Avatar = global.LangugooAvatar;
      const totalQ = s.total || 12;

      if (s.finished) {
        const pipSvg = Avatar.renderPipSVG(profile.appearance, { size: 145, idle: true });
        const cefrMap = (global.LangugooVocabDB && global.LangugooVocabDB.CEFR_TIER_STANDARDS) || {};
        const cefr = cefrMap[s.recommendedTier] || null;
        return `
          <div class="col placement-shell">
            <div class="panel-card placement-result-card">
              <div>${pipSvg}</div>
              <span class="badge-tag green" style="font-size:14px;">🎯 12 題適性定級評估完成</span>
              <h2 style="margin:0; font-size:25px;">太棒了，${this.app.escapeHtml(profile.name)}！你答對了 ${s.score} / ${totalQ} 題</h2>
              <div class="placement-tier-banner">
                推薦起始分級：<strong>${s.recommendedTier} 分級</strong>
                ${cefr ? `<div style="font-size:14px; font-weight:800; margin-top:4px; color:#1E40AF;">${this.app.escapeHtml(cefr.code)} · ${this.app.escapeHtml(cefr.yle)}（${this.app.escapeHtml(cefr.grade)}）</div><div style="font-size:13px; color:#475569; margin-top:2px;">${this.app.escapeHtml(cefr.desc)}</div>` : ''}
              </div>
              <div class="row" style="justify-content:center; flex-wrap:wrap;">
                ${s.unlockedTiers.map((t) => `<span class="badge-tag blue">🔓 ${t} 分級已解鎖</span>`).join('')}
              </div>
              <p class="muted" style="margin:0; font-size:13px;">
                分級標準（12 題動態適性）：0–4 題 ➔ 450 (Pre-A1)｜5–7 題 ➔ 600 (A1)｜8–10 題 ➔ 750 (A1+~A2)｜11–12 題 ➔ 850 (A2+~B1)
              </p>
              <button type="button" class="btn btn-leaf btn-lg" data-action="placement-finish" aria-label="完成定級測驗並進入 Langugoo 大廳">🚀 歡迎進入 Langugoo 大廳！</button>
            </div>
          </div>`;
      }

      const q = s.questions[s.index];
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(q.target, profile.appearance, { width: 250, height: 155 });
      const dotsHtml = Array.from({ length: totalQ }, (_, idx) => {
        const item = s.questions[idx];
        const cls = idx === s.index ? 'active' : item && item.answeredId ? (item.isCorrect ? 'ok' : 'bad') : '';
        return `<span class="placement-dot ${cls}">${idx + 1}</span>`;
      }).join('');

      const optionsHtml = q.options.map((opt) => {
        let stateCls = '';
        if (q.answeredId) {
          if (opt.id === q.target.id) stateCls = 'correct';
          else if (opt.id === q.answeredId) stateCls = 'wrong';
        }
        return `
          <button type="button" class="btn btn-soft placement-option-btn ${stateCls}" ${s.locked ? 'disabled' : ''}
            data-action="placement-answer" data-id="${opt.id}" aria-label="選擇中文意思：${this.app.escapeHtml(opt.meaningZh)}">
            <span>${this.app.escapeHtml(opt.meaningZh)}</span>
          </button>`;
      }).join('');

      return `
        <div class="col placement-shell">
          <div class="row-between" style="flex-wrap:wrap;">
            <div>
              <h2 style="margin:0; font-size:23px;">🎯 適性定級測驗（12 題動態評估）</h2>
              <p class="muted" style="margin:3px 0 0;">會依據作答動態調整難度，幫 ${this.app.escapeHtml(profile.name)} 配對最適合的 CEFR 起始等級！</p>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-action="placement-skip" aria-label="跳過定級測驗並從 450 基礎分級開始">先從 450 啟航跳過測驗 ➔</button>
          </div>

          <div class="panel-card placement-card">
            <div class="row-between" style="width:100%; flex-wrap:wrap;">
              <div class="row placement-progress-dots" style="flex-wrap:wrap; gap:5px;">${dotsHtml}</div>
              <span class="badge-tag blue">第 ${s.index + 1} / ${totalQ} 題 · ${q.target.scoreTier} 分適性難度</span>
            </div>

            <div class="placement-prompt-row">
              <div class="placement-scene-box">${sceneSvg}</div>
              <div class="col" style="align-items:center; text-align:center;">
                <div style="font-size:34px; font-weight:900; color:#3B2818;">${this.app.escapeHtml(q.target.word)}</div>
                ${profile.ageGroup === 'junior' ? '' : `<div class="muted" style="font-size:15px;">${this.app.escapeHtml(q.target.phonetic)}</div>`}
                <button type="button" class="btn btn-primary btn-sm" data-action="placement-speak" data-word="${this.app.escapeHtml(q.target.word)}" aria-label="朗讀題目英語單字發音">🔊 聽英語發音</button>
              </div>
            </div>

            <div style="font-size:16px; font-weight:800; color:#92400E;">👇 請選出最適合的中文意思：</div>

            <div class="placement-options-grid">
              ${optionsHtml}
            </div>
          </div>
        </div>`;
    }

    renderFamilySelector() {
      const profiles = this.app.storage.getProfiles();
      const Avatar = global.LangugooAvatar;
      const cards = profiles.map((p) => {
        const pipSvg = Avatar.renderPipSVG(p.appearance, { size: 135, idle: true });
        return `
          <div class="panel-card text-center family-card" style="width:240px; gap:8px; cursor:pointer; align-items:center;"
            data-action="select-family-profile" data-id="${p.id}">
            <div>${pipSvg}</div>
            <div style="font-size:20px; font-weight:900;">${this.app.escapeHtml(p.name)}</div>
            <div class="row" style="justify-content:center; flex-wrap:wrap;">
              <span class="badge-tag green">${p.flashcardProgress.currentScoreTier} 分級</span>
              <span class="badge-tag">🔥 ${p.streak.count} 天</span>
              <span class="badge-tag">🧀 ${p.economy.coins}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" style="width:100%;" aria-label="進入 ${this.app.escapeHtml(p.name)} 的學習大廳">點我進入大廳</button>
          </div>`;
      }).join('');

      const addCard = profiles.length < 4
        ? `<button type="button" class="panel-card text-center family-card" style="width:220px; justify-content:center; align-items:center; border-style:dashed; cursor:pointer; font-family:inherit; color:inherit;"
             data-action="start-new-profile" aria-label="新增兒童檔案">
             <div style="font-size:48px;">➕</div>
             <div style="font-size:17px; font-weight:800;">新增兒童檔案</div>
             <div class="muted" style="font-size:12px;">(${profiles.length}/4 位)</div>
           </button>`
        : '';

      return `
        <div class="col family-shell" style="height:100%; justify-content:center; align-items:center; gap:24px;">
          <div class="text-center">
            <h1 style="margin:0; font-size:32px;">🐭 Langugoo 小老鼠家族選擇頁</h1>
            <p class="muted" style="margin:6px 0 0;">每個檔案擁有獨立的小老鼠造型、起司金幣、貼紙畫布與 450–850 記憶箱！</p>
          </div>
          <div class="row" style="justify-content:center; gap:18px; flex-wrap:wrap;">
            ${cards}
            ${addCard}
          </div>
          <button type="button" class="btn btn-soft btn-sm" data-action="open-parent-gate" aria-label="開啟家長管理與檔案備份專區">⚙️ 家長管理與檔案備份</button>
        </div>`;
    }

    renderLobby(profile) {
      const Avatar = global.LangugooAvatar;
      const Storage = global.LangugooStorage;
      Storage.ensureDailyRewards(profile);

      const buddyId = this.buddyList[this.buddyIdx % this.buddyList.length];
      const buddyNames = { leo: '貓咪 Leo', ollie: '貓頭鷹 Ollie', benny: '小熊 Benny', bella: '兔子 Bella' };
      const screenStatus = Storage.getScreenTimeStatus ? Storage.getScreenTimeStatus(profile) : { remainingSeconds: 999 };
      const isSleepy = screenStatus.remainingSeconds > 0 && screenStatus.remainingSeconds <= 120;
      const isWaving = Date.now() < (this.pipWaveUntil || 0);
      const pipSvg = Avatar.renderPipSVG(profile.appearance, {
        size: 215,
        idle: true,
        wave: isWaving,
        sleepy: isSleepy
      });
      const buddySvg = Avatar.renderBuddySVG(buddyId, 112, {
        buddyEquipped: profile.appearance.buddyEquipped
      });

      const speechText = isSleepy
        ? '哈欠～快到螢幕休息時間了，Pip 有點想睡覺囉 😴'
        : (isWaving && this.pipGreetingText)
        ? this.pipGreetingText
        : profile.streak.shields > 0
        ? `🛡️ 我有 ${profile.streak.shields} 個凍結護盾保護連勝！`
        : 'Play, Collect, Master English! 點點我可以打招呼喔～';

      const fp = profile.flashcardProgress;
      const todayDone = (fp.todaySession && fp.todaySession.completedIds) ? fp.todaySession.completedIds.length : 0;
      const todayTotal = (fp.todaySession && fp.todaySession.cardIds && fp.todaySession.cardIds.length) || 10;
      const dbStats = global.LangugooVocabDB.vocabDB.getDatabaseStats({
        tier5Unlocked: profile.parentSettings.tier5Unlocked
      });
      const unlockedTenses = Storage.getUnlockedTensesForProfile
        ? Storage.getUnlockedTensesForProfile(profile)
        : ['present_simple'];

      const dailyQuests = [
        { key: 'stage1_spelling', label: '拼字', icon: '🔤', target: 'stage1:spelling' },
        { key: 'stage1_memory', label: '翻牌', icon: '🃏', target: 'stage1:memory' },
        { key: 'stage1_math', label: '數理', icon: '🔢', target: 'stage1:math' },
        { key: 'stage1_tracing', label: '描紅', icon: '✍️', target: 'stage1:tracing' },
        { key: 'stage1_battle2p', label: '對戰', icon: '⚔️', target: 'stage1:battle2p' },
        { key: 'stage1_listening', label: '聽句', icon: '🎧', target: 'stage1:listening' },
        { key: 'stage2_flashcards', label: '單字卡', icon: '📇', target: 'stage2' },
        { key: 'stage3_tenses', label: '時態', icon: '🧱', target: 'stage3' }
      ];

      let claimedCount = 0;
      const questChipsHtml = dailyQuests.map((q) => {
        const isAvailable = Storage.isDailyRewardAvailable(profile, q.key);
        const isClaimed = !isAvailable;
        if (isClaimed) claimedCount += 1;
        return `
          <button type="button" class="quest-chip ${isClaimed ? 'claimed' : 'pending'}" data-action="lobby-go-quest" data-target="${q.target}"
            title="${isClaimed ? '今日已領獎，可繼續免費練習' : '點擊前往完成並領取今日獎勵'}"
            aria-label="前往每日任務：${q.label}（${isClaimed ? '今日已領獎' : '待領獎'}）">
            <span>${q.icon} ${q.label}</span>
            <span class="quest-status-badge">${isClaimed ? '✅' : '待領獎'}</span>
          </button>`;
      }).join('');

      const xp = (profile.economy && profile.economy.xp) || 0;
      const comboBest = (profile.economy && profile.economy.comboBest) || 0;
      const s2Available = Storage.isDailyRewardAvailable(profile, 'stage2_flashcards');

      return `
        <div class="lobby-grid">
          <div class="panel-card pip-stage-card">
            <div class="row-between" style="width:100%; flex-wrap:wrap;">
              <span class="badge-tag ${fp.has850Crown ? 'green' : ''}">
                ${fp.has850Crown ? '👑 850 少年英語達人' : `🐭 ${this.app.escapeHtml(profile.name)} 的小屋`}
              </span>
              <button type="button" class="btn btn-soft btn-sm" data-action="cycle-buddy" aria-label="切換陪伴學習夥伴">夥伴：${buddyNames[buddyId]} 🔄</button>
            </div>

            <div class="speech-bubble">
              「${this.app.escapeHtml(speechText)}」
            </div>

            <div class="pip-companion-row">
              <button type="button" class="pip-pet-btn" data-action="pet-pip" title="點擊和 Pip 打招呼" aria-label="點擊小老鼠 Pip 揮手打招呼">${pipSvg}</button>
              <div style="margin-bottom:10px;">${buddySvg}</div>
            </div>

            <div class="row" style="width:100%; justify-content:space-between; gap:8px;">
              <button type="button" class="btn btn-soft btn-sm" style="flex:1;" data-action="open-customizer" aria-label="開啟 Pip 捏臉與衣櫃造型工坊">🎭 捏臉／衣櫃</button>
              <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-action="open-shop" aria-label="開啟起司金幣商店">🧀 起司商店</button>
              <button type="button" class="btn btn-sky btn-sm" style="flex:1;" data-action="open-stickers" aria-label="開啟每日星星貼紙場景畫布">🎨 貼紙場景</button>
            </div>
          </div>

          <div class="stages-column">
            <div class="daily-quests-card">
              <div class="row-between" style="flex-wrap:wrap; gap:6px;">
                <div class="row" style="gap:8px; flex-wrap:wrap;">
                  <strong style="font-size:14px;">📋 今日領獎進度 (${claimedCount}/8)</strong>
                  <span class="badge-tag blue">⚡ XP ${xp}</span>
                  <span class="badge-tag purple">🔥 最高連擊 ${comboBest}</span>
                </div>
                <span class="muted quest-hint-text">每項每日限領 1 次，之後無限免費練習</span>
              </div>
              <div class="daily-quests-row">
                ${questChipsHtml}
              </div>
            </div>

            <div class="stage-portal-card stage1">
              <div class="col" style="gap:3px;">
                <div class="row" style="flex-wrap:wrap;"><span class="badge-tag">階段一 · 基礎感官樂園</span><span class="badge-tag green">6 大遊戲已開放</span></div>
                <h2 style="margin:2px 0; font-size:21px;">🎮 基礎認知與感官互動</h2>
                <p class="muted stage-portal-desc">聽音拼字、記憶翻牌、英語數理、A–Z 描紅、雙人對戰、聽句選圖</p>
              </div>
              <button type="button" class="btn btn-primary btn-lg" data-action="go-stage1" aria-label="進入階段一基礎認知與感官互動樂園">進入樂園 ➜</button>
            </div>

            <div class="stage-portal-card stage2">
              <div class="col" style="gap:3px; flex:1;">
                <div class="row" style="flex-wrap:wrap;">
                  <span class="badge-tag green">階段二 · SM-2 核心記憶</span>
                  <span class="badge-tag blue">目前 ${fp.currentScoreTier} 分級</span>
                  <span class="badge-tag ${s2Available ? '' : 'green'}">${s2Available ? '待領 +30 🧀' : '✅ 今日獎勵已領'}</span>
                </div>
                <h2 style="margin:2px 0; font-size:21px;">📇 黃金分階目標單字卡</h2>
                <p class="muted stage-portal-desc">450 ➔ 600 ➔ 750 ➔ 850 達人皇冠（今日 ${todayDone}/${todayTotal} 張 · 主動回想解鎖）</p>
                <div class="progress-track" style="max-width:340px; margin-top:2px;"><div class="progress-fill" style="width:${Math.round((todayDone / todayTotal) * 100)}%;"></div></div>
              </div>
              <button type="button" class="btn btn-leaf btn-lg" data-action="go-stage2" aria-label="進入階段二黃金分階目標單字卡">開始抽卡 ➜</button>
            </div>

            <div class="stage-portal-card stage3">
              <div class="col" style="gap:3px;">
                <div class="row" style="flex-wrap:wrap;"><span class="badge-tag blue">階段三 · 文法積木工坊</span><span class="badge-tag purple">${unlockedTenses.length}/6 時態已解鎖</span></div>
                <h2 style="margin:2px 0; font-size:21px;">🧱 六大時態積木拼組工坊</h2>
                <p class="muted stage-portal-desc">直連 ${dbStats.byPos.verb} 個資料庫動詞三態＋受詞積木＋貓頭鷹 Ollie 引導式糾錯</p>
              </div>
              <button type="button" class="btn btn-sky btn-lg" data-action="go-stage3" aria-label="進入階段三六大時態積木拼組工坊">拼組造句 ➜</button>
            </div>
          </div>
        </div>`;
    }

    renderActiveModal(profile) {
      if (!this.activeModal) return '';
      if (this.activeModal === 'streak_info') return this._renderStreakInfoModal(profile);
      if (this.activeModal === 'freeze_gag') return this._renderFreezeGagModal(profile);
      if (this.activeModal === 'switcher') return this._renderSwitcherModal(profile);
      if (this.activeModal === 'shop') return this._renderShopModal(profile);
      if (this.activeModal === 'customizer') return this._renderCustomizerModal(profile);
      if (this.activeModal === 'stickers') return this._renderStickersModal(profile);
      if (this.activeModal === 'parent_gate') return this._renderParentGateModal();
      if (this.activeModal === 'parent_dash') return this._renderParentDashModal(profile);
      if (this.activeModal === 'import_conflict') return this._renderImportConflictModal();
      return '';
    }

    _renderStreakInfoModal(profile) {
      if (!profile) return '';
      const streak = profile.streak || { count: 0, best: 0, shields: 0 };
      const count = Number(streak.count) || 0;
      const best = Number(streak.best) || 0;
      const shields = Number(streak.shields) || 0;
      const freezeTickets = global.LangugooStorage.getConsumableCount
        ? global.LangugooStorage.getConsumableCount(profile, 'freeze_ticket')
        : 0;
      const nextShieldProgress = count % 8;
      const daysToNextShield = shields >= 2 ? 0 : (8 - nextShieldProgress);
      const pipSvg = global.LangugooAvatar.renderPipSVG(profile.appearance, { size: 170, idle: true });

      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:540px; border-color:#FB923C;">
            <div class="modal-header" style="background:#FFEDD5;">
              <h3 style="margin:0;">🔥 連勝火焰與凍結護盾說明</h3>
              <button type="button" class="btn btn-soft btn-sm" data-action="close-modal" aria-label="關閉視窗">✖</button>
            </div>
            <div class="modal-body text-center col" style="align-items:center; gap:12px;">
              <div>${pipSvg}</div>
              <div class="row" style="justify-content:center; gap:10px; flex-wrap:wrap;">
                <span class="badge-tag" style="background:#FFEDD5; color:#9A3412; font-size:15px; padding:6px 14px;">🔥 目前連勝：${count} 天</span>
                <span class="badge-tag green" style="font-size:15px; padding:6px 14px;">🏆 最佳紀錄：${best} 天</span>
                <span class="badge-tag blue" style="font-size:15px; padding:6px 14px;">🛡️ 凍結護盾：${shields} / 2 個</span>
                <span class="badge-tag purple" style="font-size:15px; padding:6px 14px;">🧊 連勝急凍券：${freezeTickets} / 3 張</span>
              </div>
              <div style="background:#FFFBEB; border:2px solid #FDE68A; border-radius:16px; padding:12px 16px; width:100%; font-size:14px; line-height:1.6;">
                <div><strong>🛡️ 護盾與 🧊 連勝急凍券連動規則</strong></div>
                <div>每連續完成 <strong>8 天</strong>單字卡任務送 <strong>1 個免費護盾</strong>（上限 2 個）。商店購買的 <strong>連勝急凍券</strong>（上限 3 張）會在 <code>🛡️ 0/2</code> 護盾用盡後自動接手擋下斷簽！</div>
                <div class="muted" style="margin-top:4px; font-size:13px;">
                  ${shields >= 2
                    ? '✅ 你的凍結護盾已滿 2/2 個，忘記打卡時會自動替 Pip 擋下斷簽！'
                    : count === 0
                      ? '💡 今天完成 10 張單字卡就能點燃第 1 天連勝火焰喔！'
                      : `✨ 再連續學習 <strong>${daysToNextShield} 天</strong>就能獲得下一個免費凍結護盾！`}
                </div>
              </div>
              <button type="button" class="btn btn-primary btn-lg" data-action="close-modal" aria-label="關閉連勝與護盾說明視窗">🔥 我知道了，繼續加油！</button>
            </div>
          </div>
        </div>`;
    }

    _renderFreezeGagModal(profile) {
      const svg = global.LangugooAvatar.renderPipSVG(profile.appearance, { size: 220, isFrozenGag: true });
      const Storage = global.LangugooStorage;
      const freezeTicketCount = Storage && Storage.getConsumableCount ? Storage.getConsumableCount(profile, 'freeze_ticket') : 0;
      const usedTicket = profile.streak && profile.streak.lastFreezeSource === 'freeze_ticket';
      const titleText = usedTicket
        ? '🥶 哎呀！差點斷簽！連勝急凍券緊急解凍中…'
        : '🥶 哎呀！斷簽了！凍結火焰護盾緊急解凍中…';
      const bodyCopy = usedTicket
        ? `哈啾！Pip 昨天冷到臉色發青、全身發抖，還好「🧊 連勝急凍券」替你接力保住了 <strong>${profile.streak.count} 天連勝</strong>！`
        : `哈啾！Pip 昨天冷到臉色發青、流著鼻涕全身發抖，還好「🛡️ 凍結火焰護盾」幫你保住了 <strong>${profile.streak.count} 天連勝</strong>！`;
      const statusBadge = usedTicket
        ? `剩餘連勝急凍券：${freezeTicketCount} / 3 張 ｜ 🛡️ 護盾：${profile.streak.shields} / 2 個`
        : `剩餘凍結護盾：${profile.streak.shields} / 2 個 ｜ 🧊 急凍券：${freezeTicketCount} / 3 張`;
      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:560px; border-color:#38BDF8;">
            <div class="modal-header" style="background:#E0F2FE;">
              <h3 style="margin:0;">${titleText}</h3>
              <button type="button" class="btn btn-soft btn-sm" data-action="close-modal" aria-label="關閉視窗">✖</button>
            </div>
            <div class="modal-body text-center col" style="align-items:center;">
              <div>${svg}</div>
              <p style="font-size:18px; font-weight:800; color:#0369A1; margin:4px 0;">
                ${bodyCopy}
              </p>
              <div class="badge-tag blue">${statusBadge}</div>
              <button type="button" class="btn btn-sky btn-lg" data-action="close-freeze-gag" aria-label="確認解凍並繼續保持連勝">🔥 抱抱 Pip，繼續保持連勝！</button>
            </div>
          </div>
        </div>`;
    }

    _renderSwitcherModal(profile) {
      const profiles = this.app.storage.getProfiles();
      const Avatar = global.LangugooAvatar;
      const items = profiles.map((p) => `
        <div class="row-between" style="padding:10px 14px; border-radius:16px; border:2.5px solid ${p.id === profile.id ? '#F59E0B' : '#E2E8F0'}; background:${p.id === profile.id ? '#FFFBEB' : '#FFF'};">
          <div class="row">
            ${Avatar.renderPipSVG(p.appearance, { size: 54 })}
            <div>
              <div style="font-weight:900; font-size:17px;">${this.app.escapeHtml(p.name)} ${p.id === profile.id ? '<span class="badge-tag green">使用中</span>' : ''}</div>
              <div class="muted" style="font-size:13px;">${p.flashcardProgress.currentScoreTier} 分級 ｜ 🔥 ${p.streak.count} 天 ｜ 🧀 ${p.economy.coins}</div>
            </div>
          </div>
          ${p.id === profile.id ? '' : `<button type="button" class="btn btn-primary btn-sm" data-action="switch-profile" data-id="${p.id}" aria-label="切換至 ${this.app.escapeHtml(p.name)} 檔案">切換</button>`}
        </div>`).join('');

      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:580px;">
            <div class="modal-header">
              <h3 style="margin:0;">🐭 一鍵切換小老鼠家族檔案（${profiles.length}/4）</h3>
              <button type="button" class="btn btn-soft btn-sm" data-action="close-modal" aria-label="關閉視窗">✖</button>
            </div>
            <div class="modal-body col">
              ${items}
              ${profiles.length < 4 ? `<button type="button" class="btn btn-leaf" data-action="start-new-profile" aria-label="建立新兒童檔案">➕ 建立新兒童檔案（免費捏臉）</button>` : ''}
            </div>
          </div>
        </div>`;
    }

    _renderShopModal(profile) {
      const Avatar = global.LangugooAvatar;
      const Storage = global.LangugooStorage;
      const eq = profile.appearance.equipped || {};
      const buddyEq = profile.appearance.buddyEquipped || {};
      const activeDecors = (profile.inventory && profile.inventory.activeSceneDecors) || {};
      const coins = Number(profile.economy.coins) || 0;

      const tabs = [
        { id: 'all', label: '🌟 全部商品' },
        { id: 'consumable', label: '🎟️ 道具消耗品' },
        { id: 'wearable', label: '👑 Pip 裝扮' },
        { id: 'buddy_scene', label: '🐾 夥伴與場景' }
      ];
      const tabBtns = tabs.map((t) => `
        <button type="button" class="btn btn-sm ${this.shopCategory === t.id ? 'btn-sky' : 'btn-soft'}" data-action="shop-cat" data-cat="${t.id}" aria-label="切換商店分類：${t.label}">
          ${t.label}
        </button>`).join('');

      const filtered = Avatar.SHOP_CATALOG.filter((item) => {
        if (this.shopCategory === 'consumable') return item.slot === 'consumable';
        if (this.shopCategory === 'wearable') return ['hat', 'glasses', 'outfit', 'prop'].includes(item.slot);
        if (this.shopCategory === 'buddy_scene') return ['scene_decor', 'buddy_gear'].includes(item.slot);
        return true;
      });

      const cards = filtered.map((item) => {
        const isConsumable = item.slot === 'consumable';
        const isSceneDecor = item.slot === 'scene_decor';
        const isBuddyGear = item.slot === 'buddy_gear';
        const owned = !isConsumable && profile.inventory.ownedItems.includes(item.id);
        const equipped = isBuddyGear
          ? buddyEq[item.buddyId] === item.id
          : isSceneDecor
          ? Array.isArray(activeDecors[item.sceneId]) && activeDecors[item.sceneId].includes(item.id)
          : !isConsumable && eq[item.slot] === item.id;
        const canAfford = coins >= item.price;

        let holdCount = 0;
        let maxHold = item.maxHold || null;
        if (isConsumable) {
          holdCount = item.consumableKey
            ? Storage.getConsumableCount(profile, item.consumableKey)
            : (Number(profile.inventory.makeoverTickets) || 0);
        }
        const atLimit = Boolean(isConsumable && maxHold && holdCount >= maxHold);

        let btnHtml = '';
        if (isConsumable) {
          btnHtml = atLimit
            ? `<button type="button" class="btn btn-soft btn-sm" disabled aria-label="${this.app.escapeHtml(item.name)}已達持有上限 (${holdCount}/${maxHold})">已達上限 (${holdCount}/${maxHold})</button>`
            : `<button type="button" class="btn btn-primary btn-sm ${canAfford ? '' : 'btn-insufficient'}" data-action="buy-item" data-id="${item.id}" aria-label="購買 ${this.app.escapeHtml(item.name)}，需要 ${item.price} 起司金幣">購買 (${item.price} 🧀)</button>`;
        } else if (equipped) {
          const unequipAttrs = isBuddyGear
            ? `data-action="unequip-buddy" data-buddy="${item.buddyId}"`
            : isSceneDecor
            ? `data-action="toggle-scene-decor" data-id="${item.id}" data-scene="${item.sceneId}"`
            : `data-action="unequip-slot" data-slot="${item.slot}"`;
          btnHtml = `<button type="button" class="btn btn-soft btn-sm" ${unequipAttrs} aria-label="卸下 ${this.app.escapeHtml(item.name)}">${isSceneDecor ? '收起裝飾' : '脫下裝備'}</button>`;
        } else if (owned) {
          const equipAttrs = isSceneDecor
            ? `data-action="toggle-scene-decor" data-id="${item.id}" data-scene="${item.sceneId}"`
            : `data-action="equip-item" data-id="${item.id}"`;
          btnHtml = `<button type="button" class="btn btn-leaf btn-sm" ${equipAttrs} aria-label="套用 ${this.app.escapeHtml(item.name)}">${isSceneDecor ? '擺上場景' : '立即穿戴'}</button>`;
        } else {
          btnHtml = `<button type="button" class="btn btn-primary btn-sm ${canAfford ? '' : 'btn-insufficient'}" data-action="buy-item" data-id="${item.id}" aria-label="購買 ${this.app.escapeHtml(item.name)}，需要 ${item.price} 起司金幣">購買 (${item.price} 🧀)</button>`;
        }

        const badgeRight = isConsumable
          ? (maxHold ? `持有 ${holdCount}/${maxHold}` : `持有 ${holdCount} 張`)
          : owned
          ? (equipped ? '使用中' : '已擁有')
          : `${item.price} 🧀`;
        const tagBadge = item.seasonal
          ? '<span class="badge-tag" style="background:#FFE4E6; color:#BE123C;">限定</span>'
          : item.golden
          ? '<span class="badge-tag" style="background:#FEF3C7; color:#B45309;">純金</span>'
          : '';

        return `
          <div class="panel-card" style="padding:12px; gap:6px; justify-content:space-between;">
            <div class="row-between">
              <span style="font-size:28px;">${item.emoji}</span>
              <div class="row" style="gap:4px;">${tagBadge}<span class="badge-tag ${equipped ? 'green' : ''}">${badgeRight}</span></div>
            </div>
            <div>
              <div style="font-weight:900;">${item.name}</div>
              <div class="muted" style="font-size:12px;">${item.desc}</div>
            </div>
            ${btnHtml}
          </div>`;
      }).join('');

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <div class="row"><h3 style="margin:0;">🧀 起司金幣商店</h3><span class="badge-tag">餘額：${coins} 🧀</span></div>
              <button type="button" class="btn btn-soft btn-sm" data-action="close-modal" aria-label="關閉視窗">✖</button>
            </div>
            <div class="modal-body col" style="gap:10px;">
              <div class="row" style="flex-wrap:wrap; gap:6px;">${tabBtns}</div>
              <div class="shop-grid">${cards}</div>
            </div>
          </div>
        </div>`;
    }

    _renderTraitControls(appearance, actionName) {
      const traits = global.LangugooAvatar.TRAIT_OPTIONS;
      const labels = {
        furColor: '1. 毛色',
        eyeStyle: '2. 眼睛',
        noseStyle: '3. 鼻子',
        whiskersStyle: '4. 鼻毛/鬍鬚',
        mouthStyle: '5. 嘴巴',
        cheekStyle: '6. 臉蛋',
        tailLength: '7. 尾巴長度'
      };
      const blocks = Object.keys(labels).map((key) => {
        const opts = traits[key].map((opt) => {
          const val = opt.hex || opt.id;
          const active = appearance[key] === val;
          return `<button type="button" class="btn btn-sm trait-opt-btn ${active ? 'btn-primary' : 'btn-soft'}" data-action="${actionName}" data-trait="${key}" data-val="${val}" aria-label="選擇${labels[key]}：${opt.label}">
            ${opt.hex ? `<span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${opt.hex};border:1px solid #3B2818;"></span>` : ''}
            ${opt.label}
          </button>`;
        }).join('');
        const cls = key === 'furColor' ? 'trait-box trait-box-full' : 'trait-box';
        return `<div class="${cls}"><div style="font-weight:800; font-size:13px; margin-bottom:5px;">${labels[key]}</div><div class="row" style="flex-wrap:wrap; gap:6px;">${opts}</div></div>`;
      }).join('');
      return `<div class="traits-grid">${blocks}</div>`;
    }

    _renderCustomizerModal(profile) {
      const Avatar = global.LangugooAvatar;
      const appObj = this.draftAppearance || profile.appearance;
      const pipSvg = Avatar.renderPipSVG(appObj, { size: 190, idle: true });
      const canEditTraitsFree = !profile.hasCustomizedInitial;
      const hasTicket = profile.inventory.makeoverTickets > 0;
      const canSaveTraits = canEditTraitsFree || hasTicket;
      const canAffordTicket = (Number(profile.economy.coins) || 0) >= 150;

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <h3 style="margin:0;">🎭 Pip 10 層紙娃娃造型工坊</h3>
              <button type="button" class="btn btn-soft btn-sm" data-action="close-modal" aria-label="關閉視窗">✖</button>
            </div>
            <div class="modal-body">
              <div class="customizer-grid">
                <div class="panel-card pip-stage-card">
                  <div>${pipSvg}</div>
                  <div class="badge-tag ${canSaveTraits ? 'green' : ''}">
                    ${canEditTraitsFree ? '首次免費重塑' : hasTicket ? `整容券可用：${profile.inventory.makeoverTickets} 張` : '已使用免費捏臉（需 150 🧀 整容券）'}
                  </div>
                  ${canSaveTraits
                    ? `<button type="button" class="btn btn-leaf" style="width:100%;" data-action="save-makeover" aria-label="套用 Pip 新造型">💾 套用新造型 ${hasTicket && !canEditTraitsFree ? '(消耗 1 張券)' : ''}</button>`
                    : `<button type="button" class="btn btn-primary ${canAffordTicket ? '' : 'btn-insufficient'}" style="width:100%;" data-action="buy-ticket-inline" aria-label="購買 Pip 整容券，需要 150 起司金幣">🎟️ 買整容券 (150 🧀)</button>`}
                </div>
                <div>
                  ${this._renderTraitControls(appObj, 'draft-trait')}
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }

    _renderSceneDecorMarkup(profile, sceneId) {
      const decors = (profile && profile.inventory && profile.inventory.activeSceneDecors && profile.inventory.activeSceneDecors[sceneId]) || [];
      if (decors.length === 0) return '';
      const out = [];
      if (decors.includes('decor_kitchen_curtain')) {
        out.push('<div style="position:absolute; top:0; left:0; right:0; height:32px; background:repeating-linear-gradient(90deg, rgba(251,191,36,0.75) 0 18px, rgba(254,243,199,0.85) 18px 36px); border-bottom:3px solid #D97706; border-radius:0 0 14px 14px; pointer-events:none;"></div>');
      }
      if (decors.includes('decor_forest_campfire')) {
        out.push('<div style="position:absolute; bottom:18px; right:26px; font-size:38px; pointer-events:none;" class="flame-dance" title="森林暖心營火">🔥</div>');
      }
      if (decors.includes('decor_classroom_bunting')) {
        out.push('<div style="position:absolute; top:6px; left:18px; right:18px; text-align:center; font-size:22px; letter-spacing:8px; pointer-events:none;">🚩🎏🚩🎏🚩</div>');
      }
      if (decors.includes('decor_rooftop_telescope')) {
        out.push('<div style="position:absolute; bottom:24px; right:24px; font-size:40px; pointer-events:none;" title="屋頂星際望遠鏡">🔭</div>');
      }
      return out.join('');
    }

    _renderStickersModal(profile) {
      const Avatar = global.LangugooAvatar;
      const Storage = global.LangugooStorage;
      const scene = Avatar.SCENE_CANVASES.find((s) => s.id === this.activeSceneId) || Avatar.SCENE_CANVASES[0];
      const placed = profile.inventory.scenes[scene.id] || [];
      const hasStar = (Number(profile.economy.dailyStars) || 0) >= 1;
      const blindboxTickets = Storage.getConsumableCount ? Storage.getConsumableCount(profile, 'blindbox_ticket') : 0;

      const sceneTabs = Avatar.SCENE_CANVASES.map((sc) => `
        <button type="button" class="btn btn-sm ${sc.id === scene.id ? 'btn-sky' : 'btn-soft'}" data-action="switch-scene" data-id="${sc.id}" aria-label="切換至${sc.name}場景">
          ${sc.emoji} ${sc.name}
        </button>`).join('');

      const ownedMap = Storage.getStickerOwnedMap(profile);
      const placedMap = Storage.getStickerPlacedMap(profile);
      const stickerPalette = Avatar.STICKER_CATALOG.map((st) => {
        const owned = ownedMap[st.id] || 0;
        const placedCount = placedMap[st.id] || 0;
        const avail = Math.max(0, owned - placedCount);
        const selected = this.selectedStickerId === st.id && avail > 0;
        const depleted = owned > 0 && avail <= 0;
        const labelText = owned > 0 ? `可用 ${avail} / 共 ${owned}` : '0';
        const ariaText = owned === 0
          ? `選擇${st.name}貼紙，尚未擁有`
          : depleted
          ? `${st.name}貼紙已全部用完（可用 0 / 共 ${owned}）`
          : `選擇${st.name}貼紙，可用 ${avail} 張，共持有 ${owned} 張`;
        return `
          <button type="button" class="btn btn-sm ${selected ? 'btn-primary' : 'btn-soft'} ${avail <= 0 ? 'btn-insufficient sticker-locked' : ''}"
            data-action="select-sticker" data-id="${st.id}" aria-label="${this.app.escapeHtml(ariaText)}">
            ${st.emoji} ${st.name}（${labelText}）
          </button>`;
      }).join('');

      const placedMarkup = placed.map((item) => {
        const st = Avatar.STICKER_CATALOG.find((s) => s.id === item.stickerId);
        const stName = st ? st.name : '貼紙';
        return `<button type="button" class="placed-sticker" aria-label="移除已放置的${this.app.escapeHtml(stName)}貼紙" style="left:${item.x}%; top:${item.y}%; font-size:${Math.round(34 * (item.scale || 1))}px;"
          title="點擊移除貼紙" data-action="remove-placed-sticker" data-uid="${this.app.escapeHtml(item.uid)}">${st ? st.emoji : '⭐'}</button>`;
      }).join('');

      const openBoxBtn = hasStar
        ? `<button type="button" class="btn btn-primary btn-sm" data-action="open-blind-box" aria-label="消耗 1 顆每日星星開啟貼紙盲盒">🎁 消耗 1 ⭐ 開貼紙盲盒</button>`
        : blindboxTickets > 0
        ? `<button type="button" class="btn btn-leaf btn-sm" data-action="open-blind-box-ticket" aria-label="消耗 1 張貼紙盲盒券開啟盲盒">🎟️ 用盲盒券開貼紙（剩 ${blindboxTickets} 張）</button>`
        : `<button type="button" class="btn btn-primary btn-sm btn-insufficient" data-action="open-blind-box" aria-label="消耗 1 顆每日星星開啟貼紙盲盒">🎁 消耗 1 ⭐ 開盲盒（或去商店買盲盒券）</button>`;

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <div class="row">
                <h3 style="margin:0;">🎨 每日星星貼紙盲盒 ＆ 4 大場景畫布</h3>
                <span class="badge-tag blue">今日星星：${profile.economy.dailyStars} / 5 ⭐</span>
                ${blindboxTickets > 0 ? `<span class="badge-tag purple">🎟️ 盲盒券：${blindboxTickets} 張</span>` : ''}
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-action="close-modal" aria-label="關閉視窗">✖</button>
            </div>
            <div class="modal-body col">
              <div class="row-between" style="flex-wrap:wrap; gap:8px;">
                <div class="row" style="flex-wrap:wrap;">${sceneTabs}</div>
                ${openBoxBtn}
              </div>
              <div class="scene-canvas-box" style="background:${scene.bg};" data-action="place-sticker-on-canvas">
                ${this._renderSceneDecorMarkup(profile, scene.id)}
                ${placedMarkup}
                <div style="position:absolute; bottom:8px; left:12px; background:rgba(255,255,255,0.82); padding:4px 10px; border-radius:999px; font-size:12px; font-weight:800; pointer-events:none;">
                  👆 選好下方已擁有的貼紙後，點擊畫布即可放置（點擊已放貼紙可移除）
                </div>
              </div>
              <div class="row" style="flex-wrap:wrap; gap:6px;">${stickerPalette}</div>
            </div>
          </div>
        </div>`;
    }

    _renderParentGateModal() {
      if (!this.gateChallenge) {
        const a = 6 + Math.floor(Math.random() * 4);
        const b = 7 + Math.floor(Math.random() * 3);
        this.gateChallenge = { a, b, ans: a * b, error: '' };
      }
      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:460px;">
            <div class="modal-header">
              <h3 style="margin:0;">🔐 家長安全門 (Parent Gate)</h3>
              <button type="button" class="btn btn-soft btn-sm" data-action="close-modal" aria-label="關閉視窗">✖</button>
            </div>
            <div class="modal-body col text-center">
              <p class="muted" style="margin:0;">為保護設定與存檔安全，請家長回答以下乘法問題：</p>
              <div style="font-size:32px; font-weight:900; color:#B45309;">${this.gateChallenge.a} × ${this.gateChallenge.b} = ?</div>
              <input id="parent-gate-input" type="number" placeholder="輸入答案" aria-label="輸入家長安全門乘法答案"
                style="padding:10px; font-size:20px; text-align:center; border-radius:14px; border:2.5px solid #F59E0B;" />
              ${this.gateChallenge.error ? `<div style="color:#E11D48; font-weight:800;">${this.gateChallenge.error}</div>` : ''}
              <button type="button" class="btn btn-primary" data-action="verify-parent-gate" aria-label="驗證答案並進入家長專區">🔓 解鎖進入家長專區</button>
            </div>
          </div>
        </div>`;
    }

    _renderCefrTableHtml(currentTier = 450) {
      const cefrMap = (global.LangugooVocabDB && global.LangugooVocabDB.CEFR_TIER_STANDARDS) || {};
      const tiers = [450, 600, 750, 850, 900];
      const rows = tiers.map((t) => {
        const info = cefrMap[t];
        if (!info) return '';
        const isCurrent = Number(currentTier) === t;
        return `
          <tr style="${isCurrent ? 'background:#FEF3C7; font-weight:800;' : ''}">
            <td><strong>${t}${t === 900 ? '+' : ''}</strong> ${isCurrent ? '<span class="badge-tag green">目前</span>' : ''}</td>
            <td><span class="badge-tag blue">${this.app.escapeHtml(info.code)}</span></td>
            <td>${this.app.escapeHtml(info.yle)}</td>
            <td>${this.app.escapeHtml(info.grade)}</td>
            <td>${this.app.escapeHtml(info.desc)}</td>
          </tr>`;
      }).join('');

      return `
        <div class="cefr-table-wrap">
          <table class="db-table">
            <thead>
              <tr><th>Langugoo 分級</th><th>CEFR 等級</th><th>Cambridge YLE / 認證</th><th>台灣課綱對照</th><th>學習目標說明</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }

    _renderParentReportTab(profile) {
      const Storage = global.LangugooStorage;
      const VocabDBMod = global.LangugooVocabDB;
      const vocabDB = VocabDBMod.vocabDB;
      const posLabels = VocabDBMod.POS_LABELS_ZH || {};
      const summary = Storage.getWeeklyAnalyticsSummary(profile);

      const maxDayActivity = Math.max(
        1,
        ...summary.days.map((d) => d.newWords + d.reviewed + d.gamePlays)
      );

      const barsHtml = summary.days.map((d) => {
        const total = d.newWords + d.reviewed + d.gamePlays;
        const pct = total === 0 ? 4 : Math.max(12, Math.round((total / maxDayActivity) * 100));
        const mmdd = d.date.slice(5).replace('-', '/');
        return `
          <div class="report-bar-col" title="${d.date}：新學 ${d.newWords} 字、複習 ${d.reviewed} 次、遊戲 ${d.gamePlays} 局">
            <div class="report-bar-val">${total}</div>
            <div class="report-bar-track">
              <div class="report-bar-fill ${total > 0 ? 'active' : ''}" style="height:${pct}%;"></div>
            </div>
            <div class="report-bar-date">${mmdd}</div>
          </div>`;
      }).join('');

      const weakestLabel = summary.weakestPos
        ? `${posLabels[summary.weakestPos] || summary.weakestPos}（誤 ${summary.posErrors[summary.weakestPos]} 次）`
        : '各詞性表現均衡 👍';

      const mistakeIds = Array.isArray(profile.flashcardProgress && profile.flashcardProgress.mistakeIds)
        ? profile.flashcardProgress.mistakeIds
        : [];
      const mistakeWords = mistakeIds
        .map((id) => vocabDB.getWordById(id))
        .filter(Boolean)
        .slice(0, 8);

      const mistakeHtml = mistakeWords.length
        ? `<div class="row" style="flex-wrap:wrap; gap:8px;">
             ${mistakeWords.map((w) => `
               <span class="badge-tag" style="background:#FFE4E6; color:#9F1239; padding:5px 10px;">
                 <b>${this.app.escapeHtml(w.word)}</b> · ${this.app.escapeHtml(w.meaningZh)}
               </span>`).join('')}
           </div>`
        : '<div class="muted" style="font-size:13px;">目前錯題本沒有待加強單字，繼續保持！🌟</div>';

      return `
        <div class="col" style="gap:12px;">
          <div class="report-metrics-grid">
            <div class="report-metric-card">
              <div class="muted" style="font-size:12px; font-weight:800;">📚 本週新學字數</div>
              <div class="report-metric-num">${summary.totalNew} <span style="font-size:13px;">字</span></div>
            </div>
            <div class="report-metric-card">
              <div class="muted" style="font-size:12px; font-weight:800;">🔁 本週複習次數</div>
              <div class="report-metric-num">${summary.totalReviewed} <span style="font-size:13px;">次</span></div>
            </div>
            <div class="report-metric-card">
              <div class="muted" style="font-size:12px; font-weight:800;">🎯 回想正確率</div>
              <div class="report-metric-num">${summary.recallTotal > 0 ? `${summary.accuracyPct}%` : '—'}</div>
              <div class="muted" style="font-size:11px;">${summary.recallTotal > 0 ? `${summary.recallCorrect} / ${summary.recallTotal} 題` : '尚無回想紀錄'}</div>
            </div>
            <div class="report-metric-card">
              <div class="muted" style="font-size:12px; font-weight:800;">🧩 弱項詞性提示</div>
              <div style="font-size:15px; font-weight:900; color:#B45309; margin-top:4px;">${this.app.escapeHtml(weakestLabel)}</div>
            </div>
          </div>

          <div class="panel-card" style="padding:12px 14px; gap:8px;">
            <div class="row-between" style="flex-wrap:wrap;">
              <strong>📈 近 7 日每日練習熱度（新學＋複習＋遊戲）</strong>
              <span class="muted" style="font-size:12px;">本週累計遊戲互動 ${summary.totalGamePlays} 次</span>
            </div>
            <div class="report-bars">${barsHtml}</div>
          </div>

          <div class="panel-card" style="padding:12px 14px; gap:8px;">
            <div class="row-between" style="flex-wrap:wrap; gap:8px;">
              <strong>📌 錯題本重點單字（共 ${mistakeIds.length} 字）</strong>
              ${mistakeWords.length > 0
                ? `<button type="button" class="btn btn-primary btn-sm" data-action="prioritize-mistake-words" aria-label="將錯題單字安排進今日優先複習">📌 安排今日優先複習</button>`
                : ''}
            </div>
            ${mistakeHtml}
          </div>

          <div class="panel-card" style="padding:12px 14px; gap:8px;">
            <strong>🎓 官方 CEFR / Cambridge YLE / 台灣課綱分級對照表</strong>
            ${this._renderCefrTableHtml(profile.flashcardProgress.currentScoreTier)}
          </div>
        </div>`;
    }

    _renderParentDashModal(profile) {
      const effectiveTab = (!profile && (this.parentTab === 'report' || this.parentTab === 'settings'))
        ? 'profiles'
        : this.parentTab;

      const tabDefs = profile
        ? [
            ['report', '📊 學習成效週報'],
            ['profiles', '👨‍👩‍👧 檔案備份與轉移'],
            ['vocabdb', '📚 7,000 字資料庫控制台'],
            ['settings', '⚙️ 分級、螢幕時間與測試']
          ]
        : [
            ['profiles', '👨‍👩‍👧 檔案備份與轉移'],
            ['vocabdb', '📚 7,000 字資料庫控制台']
          ];

      const tabs = tabDefs.map(([id, label]) => `
        <button type="button" class="btn btn-sm ${effectiveTab === id ? 'btn-primary' : 'btn-soft'}" data-action="parent-tab" data-tab="${id}" aria-label="切換至${label}分頁">
          ${label}
        </button>`).join('');

      let bodyHtml = '';
      if (effectiveTab === 'report' && profile) {
        bodyHtml = this._renderParentReportTab(profile);
      } else if (effectiveTab === 'profiles') {
        const profiles = this.app.storage.getProfiles();
        const rows = profiles.map((p) => `
          <div class="row-between" style="padding:10px 12px; border:2px solid #E2E8F0; border-radius:14px; background:#FFF; flex-wrap:wrap; gap:8px;">
            <div>
              <strong>${this.app.escapeHtml(p.name)}</strong>
              <span class="badge-tag">${p.flashcardProgress.currentScoreTier} 分</span>
              <span class="badge-tag blue">${p.ageGroup === 'junior' ? '6–8 歲' : '9–12 歲'}</span>
              <span class="muted" style="font-size:12px;">ID: ${p.id}</span>
            </div>
            <div class="row">
              <button type="button" class="btn btn-sky btn-sm" data-action="export-single" data-id="${p.id}" aria-label="匯出 ${this.app.escapeHtml(p.name)} 的單一檔案">📤 匯出單一檔案</button>
              ${profiles.length > 1 ? `<button type="button" class="btn btn-berry btn-sm" data-action="delete-profile" data-id="${p.id}" aria-label="刪除 ${this.app.escapeHtml(p.name)} 檔案">🗑️</button>` : ''}
            </div>
          </div>`).join('');

        bodyHtml = `
          <div class="col">
            <div class="row-between" style="flex-wrap:wrap; gap:8px;">
              <button type="button" class="btn btn-leaf" data-action="export-full" aria-label="匯出全站家庭完整備份 JSON 檔案">📦 匯出全站家庭完整備份 (.json)</button>
              <label class="btn btn-primary" style="cursor:pointer;">
                📥 匯入單檔或全站備份 (.json)
                <input id="import-backup-file" type="file" accept=".json" style="display:none;" data-action="import-backup-change" aria-label="選擇要匯入的備份 JSON 檔案" />
              </label>
            </div>
            <div class="col">${rows || '<p class="muted">目前尚無兒童檔案，請匯入備份或建立新檔案。</p>'}</div>
          </div>`;
      } else if (effectiveTab === 'vocabdb') {
        const VocabDB = global.LangugooVocabDB.vocabDB;
        const stats = VocabDB.getDatabaseStats({ tier5Unlocked: profile ? profile.parentSettings.tier5Unlocked : false });
        const tierFilter = this.vocabTierFilter === 'all' ? null : Number(this.vocabTierFilter);
        const allMatches = VocabDB.queryWords({
          tier: tierFilter,
          search: this.vocabSearch,
          tier5Unlocked: profile ? profile.parentSettings.tier5Unlocked : false
        });
        const list = allMatches.slice(0, 40);
        const packStatuses = Array.isArray(stats.packStatuses) ? stats.packStatuses : VocabDB.getPackStatusList();
        const syncInfo = stats.lastInitSummary;
        const syncSummaryHtml = syncInfo
          ? (syncInfo.mode === 'indexeddb'
            ? `<div class="muted" style="font-size:12px;">💾 IndexedDB 依版本快取：本次跳過下載 <b>${syncInfo.skippedShards}</b> 個已離線快取分片、新下載 <b>${syncInfo.fetchedShards}</b> 個分片${syncInfo.failedShards ? `（${syncInfo.failedShards} 個失敗）` : ''}</div>`
            : `<div class="muted" style="font-size:12px;">🌐 記憶體模式：已載入 <b>${syncInfo.shardsLoaded}</b> 個預設分片</div>`)
          : '';
        const statusBadgeMap = {
          builtin: '<span class="badge-tag blue">📌 內建核心</span>',
          cached: '<span class="badge-tag green">✅ 已離線儲存（版本快取跳過下載）</span>',
          downloaded: '<span class="badge-tag green">⬇️ 已下載並離線儲存</span>',
          imported: '<span class="badge-tag blue">📥 自訂匯入（已離線儲存）</span>',
          not_downloaded: '<span class="badge-tag" style="background:#FEE2E2; color:#991B1B;">☁️ 未下載</span>',
          memory: '<span class="badge-tag">🌐 記憶體暫存</span>'
        };
        const rowHint = allMatches.length > 40
          ? `顯示前 40 筆（共 ${allMatches.length} 筆符合）`
          : `顯示全部 ${allMatches.length} 筆符合`;

        bodyHtml = `
          <div class="col">
            <div class="row-between" style="flex-wrap:wrap; gap:8px;">
              <div>
                <strong>可查詢字庫：${stats.visibleCount} 字（總收錄 ${stats.totalWords} / ${stats.targetTotalWords} 字，${stats.goalPercent}%）</strong>
                <div class="muted" style="font-size:12px;">450分:${stats.byTier[450]} ｜ 600分:${stats.byTier[600]} ｜ 750分:${stats.byTier[750]} ｜ 850分:${stats.byTier[850]} ｜ 900+封存:${stats.byTier[900]}</div>
                ${syncSummaryHtml}
              </div>
              <div class="row" style="flex-wrap:wrap;">
                <button type="button" class="btn btn-sky btn-sm" data-action="test-random-draw" aria-label="測試詞彙資料庫隨機抽字">🎲 隨機抽字測試</button>
                <button type="button" class="btn btn-leaf btn-sm" data-action="sync-vocab-shards" aria-label="檢查分片更新與快取狀態">🔄 檢查分片更新</button>
                <label class="btn btn-primary btn-sm" style="cursor:pointer;" title="僅供自訂詞庫匯入或開發測試使用">
                  📦 匯入自訂 JSON 擴充包（測試用）
                  <input id="import-pack-file" type="file" accept=".json" style="display:none;" aria-label="選擇自訂 JSON 詞彙擴充包檔案" />
                </label>
              </div>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${Math.max(2, stats.goalPercent)}%;"></div></div>
            ${this.randomSampleResult.length ? `<div class="badge-tag blue">本次隨機抽出：${this.randomSampleResult.map((w) => `${this.app.escapeHtml(w.word)}(${Number(w.scoreTier) || 0})`).join(' · ')}</div>` : ''}
            <div class="row" style="flex-wrap:wrap;">
              <input id="vocab-search-input" type="text" placeholder="搜尋單字或中文釋義..." value="${this.app.escapeHtml(this.vocabSearch)}"
                aria-label="搜尋詞彙資料庫單字或中文釋義"
                style="flex:1; padding:7px 12px; border-radius:10px; border:2px solid #CBD5E1;" />
              <select id="vocab-tier-select" aria-label="篩選詞彙分級" style="padding:7px 12px; border-radius:10px; border:2px solid #CBD5E1;">
                <option value="all" ${this.vocabTierFilter === 'all' ? 'selected' : ''}>全部兒童分級</option>
                <option value="450" ${this.vocabTierFilter === '450' ? 'selected' : ''}>450 分 (Pre-A1)</option>
                <option value="600" ${this.vocabTierFilter === '600' ? 'selected' : ''}>600 分 (A1)</option>
                <option value="750" ${this.vocabTierFilter === '750' ? 'selected' : ''}>750 分 (A1+~A2)</option>
                <option value="850" ${this.vocabTierFilter === '850' ? 'selected' : ''}>850 分 (A2+~B1)</option>
                ${profile && profile.parentSettings.tier5Unlocked ? `<option value="900" ${this.vocabTierFilter === '900' ? 'selected' : ''}>900+ 成人商務 (B2~C1)</option>` : ''}
              </select>
            </div>
            <div class="muted" style="font-size:12px;">📋 ${rowHint}</div>
            <div style="max-height:190px; overflow-y:auto; border:2px solid #E2E8F0; border-radius:14px;">
              <table class="db-table">
                <thead><tr><th>編號</th><th>單字</th><th>分級</th><th>詞性</th><th>釋義</th><th>例句</th></tr></thead>
                <tbody>
                  ${list.map((w) => `<tr><td><code>${this.app.escapeHtml(w.id)}</code></td><td><b>${this.app.escapeHtml(w.word)}</b></td><td>${Number(w.scoreTier) || 0}</td><td>${this.app.escapeHtml(w.pos)}</td><td>${this.app.escapeHtml(w.meaningZh)}</td><td>${this.app.escapeHtml(w.exampleEn)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
            <details>
              <summary style="cursor:pointer; font-weight:800; font-size:13px; color:#0F766E;">📦 已載入字庫包 / 分片狀態清單（共 ${packStatuses.length} 包）</summary>
              <div style="margin-top:8px; max-height:170px; overflow-y:auto; border:1px solid #CBD5E1; border-radius:10px;">
                <table class="db-table">
                  <thead><tr><th>識別碼 / 名稱</th><th>版本</th><th>字數</th><th>同步與快取狀態</th></tr></thead>
                  <tbody>
                    ${packStatuses.map((p) => `<tr><td><code>${this.app.escapeHtml(p.packId)}</code><div class="muted" style="font-size:11px;">${this.app.escapeHtml(p.title)}</div></td><td><code>v${this.app.escapeHtml(p.version)}</code></td><td>${p.wordCount}${p.expectedWordCount && p.expectedWordCount !== p.wordCount ? ` / ${p.expectedWordCount}` : ''}</td><td>${statusBadgeMap[p.status] || this.app.escapeHtml(p.status)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </details>
            <details>
              <summary style="cursor:pointer; font-weight:800; font-size:13px; color:#1D4ED8;">🎓 查看 CEFR / Cambridge YLE / 台灣課綱分級對照表</summary>
              <div style="margin-top:8px;">${this._renderCefrTableHtml(profile ? profile.flashcardProgress.currentScoreTier : 450)}</div>
            </details>
          </div>`;
      } else if (profile) {
        const st = profile.screenTime;
        const fp = profile.flashcardProgress;
        const tier5On = profile.parentSettings.tier5Unlocked;
        const unlockAllTenses = Boolean(profile.parentSettings.unlockAllTenses);
        const ageGroup = profile.ageGroup === 'junior' ? 'junior' : 'senior';
        const childTiers = [450, 600, 750, 850];
        const unlockedList = Array.isArray(fp.unlockedTiers) ? fp.unlockedTiers : [450];
        const allTiersUnlocked = childTiers.every((t) => unlockedList.includes(t));
        const availableTiers = tier5On ? [...childTiers, 900] : childTiers;

        bodyHtml = `
          <div class="col">
            <div class="row-between" style="padding:12px; border:2px solid #E2E8F0; border-radius:14px; flex-wrap:wrap; gap:10px;">
              <div>
                <strong>🎯 家長／測試快速分級切換與全分級解鎖</strong>
                <div class="muted" style="font-size:12px;">
                  目前分級：<strong>${fp.currentScoreTier} 分</strong> ｜ 已解鎖：${unlockedList.join(' / ')}
                </div>
              </div>
              <div class="row" style="flex-wrap:wrap; gap:6px;">
                ${availableTiers.map((t) => `
                  <button type="button" class="btn btn-sm ${fp.currentScoreTier === t ? 'btn-primary' : 'btn-soft'}"
                    data-action="parent-set-tier" data-tier="${t}" aria-label="切換至 ${t} 分級">${t}${t === 900 ? '+' : ''}</button>`).join('')}
                <button type="button" class="btn btn-sm ${allTiersUnlocked ? 'btn-leaf' : 'btn-sky'}" data-action="parent-unlock-all-tiers" aria-label="一鍵解鎖或恢復全部兒童分級">
                  ${allTiersUnlocked ? '🔓 已解鎖全分級 (點此恢復漸進)' : '🔓 一鍵解鎖 450–850 全分級'}
                </button>
                <button type="button" class="btn btn-sm btn-soft" data-action="parent-start-placement" aria-label="重新進行 12 題適性定級測驗">🎯 重測 12 題適性定級</button>
              </div>
            </div>

            <div class="row-between" style="padding:12px; border:2px solid #E2E8F0; border-radius:14px; flex-wrap:wrap; gap:10px;">
              <div>
                <strong>🧒 年齡學習模式（目前：${ageGroup === 'junior' ? '6–8 歲低年級' : '9–12 歲中高年級'}）</strong>
                <div class="muted" style="font-size:12px;">低年級隱藏複雜 IPA 音標並放大圖示；中高年級顯示完整 IPA 音標與進階提示。</div>
              </div>
              <div class="row" style="flex-wrap:wrap;">
                <button type="button" class="btn btn-sm ${ageGroup === 'junior' ? 'btn-primary' : 'btn-soft'}" data-action="set-age-group" data-age="junior" aria-label="切換為 6 到 8 歲低年級模式">🧒 6–8 歲低年級</button>
                <button type="button" class="btn btn-sm ${ageGroup === 'senior' ? 'btn-primary' : 'btn-soft'}" data-action="set-age-group" data-age="senior" aria-label="切換為 9 到 12 歲中高年級模式">🧑 9–12 歲中高年級</button>
              </div>
            </div>

            <div class="row-between" style="padding:12px; border:2px solid #E2E8F0; border-radius:14px; flex-wrap:wrap; gap:10px;">
              <div>
                <strong>🧱 開放全部六大時態（家長覆蓋）</strong>
                <div class="muted" style="font-size:12px;">預設依詞彙分級漸進解鎖時態（450→現在簡單、600→進行/過去、750→未來/過進、850→過完）；開啟可讓孩子自由練習全部 6 大時態。</div>
              </div>
              <button type="button" class="btn ${unlockAllTenses ? 'btn-leaf' : 'btn-soft'}" data-action="toggle-unlock-all-tenses" aria-label="切換開放全部六大時態家長覆蓋開關">
                ${unlockAllTenses ? '✅ 已開放全部 6 大時態' : '🔒 依分級漸進解鎖中'}
              </button>
            </div>

            <div class="row-between" style="padding:12px; border:2px solid #E2E8F0; border-radius:14px; flex-wrap:wrap; gap:10px;">
              <div>
                <strong>🔒 Tier 5 (900+ 成人商務字庫) 解鎖開關</strong>
                <div class="muted" style="font-size:12px;">兒童模式預設封存艱澀商業字彙；國中以上進階學習者可於此開啟。</div>
              </div>
              <button type="button" class="btn ${tier5On ? 'btn-leaf' : 'btn-soft'}" data-action="toggle-tier5" aria-label="切換 Tier 5 成人商務字庫解鎖開關">
                ${tier5On ? '✅ 已解鎖 900+' : '🔒 目前封存中 (點擊解鎖)'}
              </button>
            </div>

            <div class="row-between" style="padding:12px; border:2px solid #E2E8F0; border-radius:14px; flex-wrap:wrap; gap:10px;">
              <div>
                <strong>⏱️ 每日螢幕時間上限（今日已用 ${Math.floor(st.usedSecondsToday / 60)} 分 ${st.usedSecondsToday % 60} 秒）</strong>
                <div class="muted" style="font-size:12px;">目前上限：${st.dailyLimitMinutes} 分鐘</div>
              </div>
              <div class="row" style="flex-wrap:wrap;">
                ${[15, 30, 45, 60].map((m) => `<button type="button" class="btn btn-sm ${st.dailyLimitMinutes === m ? 'btn-primary' : 'btn-soft'}" data-action="set-screentime" data-min="${m}" aria-label="設定每日螢幕時間上限為 ${m} 分鐘">${m} 分</button>`).join('')}
              </div>
            </div>

            <div class="row-between" style="padding:12px; border:2px solid #E2E8F0; border-radius:14px; flex-wrap:wrap; gap:10px;">
              <div>
                <strong>🥶 8 天連勝凍結搞笑動畫測試／預覽（AC-04）</strong>
                <div class="muted" style="font-size:12px;">檢視斷簽消耗護盾時 Pip 臉色發青、流鼻涕與發抖的解凍動畫。</div>
              </div>
              <button type="button" class="btn btn-sky" data-action="preview-freeze-gag" aria-label="播放凍結火焰護盾搞笑動畫預覽">🎬 播放凍結搞笑動畫</button>
            </div>
          </div>`;
      }

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <div class="row" style="flex-wrap:wrap;"><h3 style="margin:0;">⚙️ 家長管理專區</h3>${tabs}</div>
              <button type="button" class="btn btn-soft btn-sm" data-action="close-modal" aria-label="關閉視窗">✖</button>
            </div>
            <div class="modal-body">${bodyHtml}</div>
          </div>
        </div>`;
    }

    _renderImportConflictModal() {
      const imp = this.pendingImport;
      if (!imp) return '';
      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:560px;">
            <div class="modal-header">
              <h3 style="margin:0;">📥 偵測到重複檔案衝突，請選擇匯入方式</h3>
              <button type="button" class="btn btn-soft btn-sm" data-action="close-modal" aria-label="關閉視窗">✖</button>
            </div>
            <div class="modal-body col">
              <p>匯入的檔案 <strong>${this.app.escapeHtml(imp.profile.name)}</strong> 與本地既有檔案（${this.app.escapeHtml(imp.conflictProfile.name)}）擁有相同 ID。</p>
              <button type="button" class="btn btn-primary" data-action="resolve-import" data-mode="overwrite" aria-label="覆蓋更新本地檔案進度">🔄 覆蓋更新本地進度（推薦用於跨裝置同步）</button>
              <button type="button" class="btn btn-sky" data-action="resolve-import" data-mode="save_as_new" aria-label="另存為新的獨立兒童檔案">📄 另存為新獨立檔案</button>
            </div>
          </div>
        </div>`;
    }

    handleAction(action, el, event) {
      const profile = this.app.getActiveProfile();
      const Audio = global.LangugooAudio;

      if (action === 'close-modal') {
        this.activeModal = null;
        this.draftAppearance = null;
        this.app.render();
        return true;
      }

      if (action === 'open-streak-info' && profile) {
        this.activeModal = 'streak_info';
        Audio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 'close-freeze-gag') {
        if (profile) {
          profile.streak.pendingFreezeGag = false;
          this.app.storage.save();
        }
        this.activeModal = null;
        this.app.render();
        return true;
      }

      if (action === 'onboard-age-group') {
        const nameInput = document.getElementById('onboard-name-input');
        if (nameInput) this.draftName = nameInput.value;
        this.draftAgeGroup = el.dataset.age === 'junior' ? 'junior' : 'senior';
        Audio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 'onboard-trait' || action === 'draft-trait') {
        if (!this.draftAppearance) {
          this.draftAppearance = JSON.parse(JSON.stringify((profile && profile.appearance) || global.LangugooStorage.createDefaultProfile().appearance));
        }
        this.draftAppearance[el.dataset.trait] = el.dataset.val;
        Audio.audioSynth.playClick();
        if (action === 'onboard-trait') {
          const nameInput = document.getElementById('onboard-name-input');
          if (nameInput) this.draftName = nameInput.value;
        }
        this.app.render();
        return true;
      }

      if (action === 'create-first-profile') {
        const nameInput = document.getElementById('onboard-name-input');
        const name = (nameInput && nameInput.value.trim()) || this.draftName || '小老鼠 Pip';
        const prof = this.app.storage.createProfile(name, this.draftAppearance || {});
        if (prof) {
          prof.ageGroup = this.draftAgeGroup === 'junior' ? 'junior' : 'senior';
          this.app.storage.save();
        }
        this.draftAppearance = null;
        this.draftName = '';
        this.draftAgeGroup = 'senior';
        this.startPlacementTest();
        this.app.currentView = 'placement';
        Audio.audioSynth.playVictory();
        this.app.render();
        return true;
      }

      if (action === 'placement-speak') {
        Audio.ttsManager.speak(el.dataset.word);
        return true;
      }

      if (action === 'placement-skip' && profile) {
        profile.flashcardProgress.currentScoreTier = 450;
        profile.flashcardProgress.unlockedTiers = [450];
        profile.flashcardProgress.todaySession.cardIds = [];
        profile.tenseProgress.unlockedTenses = global.LangugooStorage.getUnlockedTensesForProfile(profile);
        profile.placementCompleted = true;
        this.placementSession = null;
        this.app.storage.save();
        this.app.currentView = 'lobby';
        this.app.showToast(`🐭 歡迎 ${profile.name}！已從 450 基礎啟航級開始冒險！`);
        return true;
      }

      if (action === 'placement-answer' && profile && this.placementSession) {
        const s = this.placementSession;
        if (s.locked || s.finished) return true;
        const q = s.questions[s.index];
        if (!q) return true;

        s.locked = true;
        q.answeredId = el.dataset.id;
        q.isCorrect = q.answeredId === q.target.id;

        const TIERS = [450, 600, 750, 850];
        const curIdx = Math.max(0, TIERS.indexOf(s.currentTier || 600));
        if (q.isCorrect) {
          s.score += 1;
          s.currentTier = TIERS[Math.min(TIERS.length - 1, curIdx + 1)];
          Audio.audioSynth.playCorrect();
        } else {
          s.currentTier = TIERS[Math.max(0, curIdx - 1)];
          Audio.audioSynth.playWrong();
        }
        this.app.render();

        setTimeout(() => {
          if (!this.placementSession) return;
          const totalQ = s.total || 12;
          let nextQ = null;
          if (s.questions.length < totalQ) {
            nextQ = this._generateAdaptivePlacementQuestion(s.currentTier, s.usedIds);
          }

          if (nextQ) {
            s.questions.push(nextQ);
            s.index = s.questions.length - 1;
            s.locked = false;
            Audio.ttsManager.speak(nextQ.target.word);
          } else {
            s.finished = true;
            s.locked = false;
            let recTier = 450;
            if (s.score >= 11) recTier = 850;
            else if (s.score >= 8) recTier = 750;
            else if (s.score >= 5) recTier = 600;
            const unlocked = [450, 600, 750, 850].filter((t) => t <= recTier);
            s.recommendedTier = recTier;
            s.unlockedTiers = unlocked;

            profile.flashcardProgress.currentScoreTier = recTier;
            profile.flashcardProgress.unlockedTiers = Array.from(
              new Set([...(profile.flashcardProgress.unlockedTiers || [450]), ...unlocked])
            ).sort((a, b) => a - b);
            profile.flashcardProgress.todaySession.cardIds = [];
            profile.tenseProgress.unlockedTenses = global.LangugooStorage.getUnlockedTensesForProfile(profile);
            profile.placementCompleted = true;
            this.app.storage.save();
            Audio.audioSynth.playVictory();
          }
          this.app.render();
        }, 550);
        return true;
      }

      if (action === 'placement-finish' && profile) {
        const tier = (this.placementSession && this.placementSession.recommendedTier) || profile.flashcardProgress.currentScoreTier;
        this.placementSession = null;
        this.app.currentView = 'lobby';
        this.app.showToast(`🎉 歡迎 ${profile.name}！已定級為 ${tier} 分級，開始冒險吧！`);
        return true;
      }

      if (action === 'lobby-go-quest') {
        const target = el.dataset.target || '';
        if (target === 'stage2') {
          this.app.currentView = 'stage2';
          this.app.render();
          return true;
        }
        if (target === 'stage3') {
          this.app.currentView = 'stage3';
          this.app.render();
          return true;
        }
        if (target.startsWith('stage1:')) {
          const mode = target.split(':')[1];
          this.app.currentView = 'stage1';
          this.app.stage1.mode = 'hub';
          const handled = this.app.stage1.handleAction(`s1-start-${mode}`, el);
          if (!handled) this.app.render();
          return true;
        }
      }

      if (action === 'select-family-profile') {
        const res = this.app.storage.setActiveProfile(el.dataset.id);
        this.selectedStickerId = null;
        this.activeSceneId = 'kitchen';
        this.app.currentView = 'lobby';
        if (res && res.profile && res.profile.streak.pendingFreezeGag) {
          this.activeModal = 'freeze_gag';
          Audio.audioSynth.playFreezeShiver();
        }
        this.app.render();
        return true;
      }

      if (action === 'switch-profile') {
        const res = this.app.storage.setActiveProfile(el.dataset.id);
        this.selectedStickerId = null;
        this.activeSceneId = 'kitchen';
        this.activeModal = (res && res.profile && res.profile.streak.pendingFreezeGag) ? 'freeze_gag' : null;
        if (this.activeModal === 'freeze_gag') Audio.audioSynth.playFreezeShiver();
        this.app.currentView = 'lobby';
        this.app.render();
        return true;
      }

      if (action === 'start-new-profile') {
        this.activeModal = null;
        this.draftAppearance = global.LangugooStorage.createDefaultProfile().appearance;
        this.draftName = `小老鼠 ${this.app.storage.getProfiles().length + 1}`;
        this.draftAgeGroup = 'senior';
        this.app.currentView = 'onboarding';
        this.app.render();
        return true;
      }

      if (action === 'cycle-buddy') {
        this.buddyIdx = (this.buddyIdx + 1) % this.buddyList.length;
        Audio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 'open-switcher') { this.activeModal = 'switcher'; this.app.render(); return true; }
      if (action === 'open-shop') { this.activeModal = 'shop'; this.app.render(); return true; }
      if (action === 'open-stickers') { this.activeModal = 'stickers'; this.app.render(); return true; }
      if (action === 'open-customizer' && profile) {
        this.draftAppearance = JSON.parse(JSON.stringify(profile.appearance));
        this.activeModal = 'customizer';
        this.app.render();
        return true;
      }

      if (action === 'open-parent-gate') {
        this.gateChallenge = null;
        this.activeModal = 'parent_gate';
        this.app.render();
        return true;
      }

      if (action === 'verify-parent-gate') {
        const input = document.getElementById('parent-gate-input');
        const val = Number(input && input.value);
        if (this.gateChallenge && val === this.gateChallenge.ans) {
          Audio.audioSynth.playCorrect();
          this.activeModal = 'parent_dash';
        } else {
          Audio.audioSynth.playWrong();
          if (this.gateChallenge) this.gateChallenge.error = '算錯囉，請再試一次！';
        }
        this.app.render();
        return true;
      }

      if (action === 'parent-tab') {
        this.parentTab = el.dataset.tab;
        this.app.render();
        return true;
      }

      if (action === 'pet-pip' && profile) {
        const greetings = [
          '嗨！我是 Pip，一起來收集起司金幣吧！🧀',
          '吱吱！今天也一起練習英文單字嗎？✨',
          '拍拍我～加油，你一定可以的！💪',
          '我們去看看貼紙畫布或拼字樂園吧！🎨'
        ];
        this.pipWaveUntil = Date.now() + 2600;
        this.pipGreetingText = greetings[Math.floor(Math.random() * greetings.length)];
        Audio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 'shop-cat') {
        this.shopCategory = el.dataset.cat || 'all';
        this.app.render();
        return true;
      }

      if (action === 'buy-item' && profile) {
        const Storage = global.LangugooStorage;
        const item = global.LangugooAvatar.SHOP_CATALOG.find((i) => i.id === el.dataset.id);
        if (!item) return true;
        const coins = Number(profile.economy.coins) || 0;
        if (coins < item.price) {
          Audio.audioSynth.playWrong();
          this.app.showToast(`🧀 金幣不足！還差 ${item.price - coins} 枚，快去玩遊戲或單字卡賺起司吧！`);
          return true;
        }
        if (item.slot === 'consumable') {
          if (item.consumableKey) {
            const addRes = Storage.addConsumable(profile, item.consumableKey, 1);
            if (!addRes.ok) {
              Audio.audioSynth.playWrong();
              this.app.showToast(`⚠️ 「${item.name}」已達持有上限 (${addRes.max} 張)！`);
              return true;
            }
            profile.economy.coins = coins - item.price;
            this.app.showToast(`${item.emoji} 購買成功！獲得「${item.name}」（持有 ${addRes.count}/${addRes.max} 張）`);
          } else {
            profile.economy.coins = coins - item.price;
            profile.inventory.makeoverTickets += 1;
            this.app.showToast('🎟️ 購買成功！獲得「Pip 整容券」1 張！');
          }
        } else if (item.slot === 'buddy_gear') {
          profile.economy.coins = coins - item.price;
          if (!profile.inventory.ownedItems.includes(item.id)) profile.inventory.ownedItems.push(item.id);
          if (!profile.appearance.buddyEquipped) profile.appearance.buddyEquipped = { leo: null, ollie: null, benny: null, bella: null };
          profile.appearance.buddyEquipped[item.buddyId] = item.id;
          this.app.showToast(`🐾 已為夥伴購買並配戴「${item.name}」！`);
        } else if (item.slot === 'scene_decor') {
          profile.economy.coins = coins - item.price;
          if (!profile.inventory.ownedItems.includes(item.id)) profile.inventory.ownedItems.push(item.id);
          if (!profile.inventory.activeSceneDecors) profile.inventory.activeSceneDecors = { kitchen: [], forest: [], classroom: [], rooftop: [] };
          const arr = profile.inventory.activeSceneDecors[item.sceneId] || [];
          if (!arr.includes(item.id)) arr.push(item.id);
          profile.inventory.activeSceneDecors[item.sceneId] = arr;
          this.app.showToast(`🖼️ 已購買並擺上「${item.name}」！快去貼紙場景看看！`);
        } else {
          profile.economy.coins = coins - item.price;
          if (!profile.inventory.ownedItems.includes(item.id)) {
            profile.inventory.ownedItems.push(item.id);
          }
          profile.appearance.equipped[item.slot] = item.id;
          this.app.showToast(`✨ 已購買並穿戴「${item.name}」！`);
        }
        Audio.audioSynth.playCoin();
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 'buy-ticket-inline' && profile) {
        const coins = Number(profile.economy.coins) || 0;
        if (coins < 150) {
          Audio.audioSynth.playWrong();
          this.app.showToast(`🧀 金幣不足！還差 ${150 - coins} 枚，快去玩遊戲或單字卡賺起司吧！`);
          return true;
        }
        profile.economy.coins = coins - 150;
        profile.inventory.makeoverTickets += 1;
        Audio.audioSynth.playCoin();
        this.app.storage.save();
        this.app.showToast('🎟️ 已購買整容券！現在可以點「套用新造型」了！');
        this.app.render();
        return true;
      }

      if (action === 'equip-item' && profile) {
        const item = global.LangugooAvatar.SHOP_CATALOG.find((i) => i.id === el.dataset.id);
        if (item && profile.inventory.ownedItems.includes(item.id)) {
          if (item.slot === 'buddy_gear') {
            if (!profile.appearance.buddyEquipped) profile.appearance.buddyEquipped = { leo: null, ollie: null, benny: null, bella: null };
            profile.appearance.buddyEquipped[item.buddyId] = item.id;
          } else {
            profile.appearance.equipped[item.slot] = item.id;
          }
          Audio.audioSynth.playClick();
          this.app.storage.save();
          this.app.render();
        }
        return true;
      }

      if (action === 'unequip-slot' && profile) {
        profile.appearance.equipped[el.dataset.slot] = null;
        Audio.audioSynth.playClick();
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 'unequip-buddy' && profile) {
        if (profile.appearance.buddyEquipped) {
          profile.appearance.buddyEquipped[el.dataset.buddy] = null;
        }
        Audio.audioSynth.playClick();
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 'toggle-scene-decor' && profile) {
        const Avatar = global.LangugooAvatar;
        const scId = el.dataset.scene;
        const itemId = el.dataset.id;
        const catalogItem = Avatar.SHOP_CATALOG.find((it) => it.id === itemId && it.slot === 'scene_decor');
        const validScene = Avatar.SCENE_CANVASES.some((sc) => sc.id === scId);
        const owned = Array.isArray(profile.inventory.ownedItems) && profile.inventory.ownedItems.includes(itemId);
        if (!catalogItem || !validScene || catalogItem.sceneId !== scId || !owned) {
          this.app.showToast('請先在起司商店購買這個場景裝飾再裝備喔！');
          return true;
        }
        if (!profile.inventory.activeSceneDecors) profile.inventory.activeSceneDecors = { kitchen: [], forest: [], classroom: [], rooftop: [] };
        const arr = profile.inventory.activeSceneDecors[scId] || [];
        if (arr.includes(itemId)) {
          profile.inventory.activeSceneDecors[scId] = arr.filter((x) => x !== itemId);
        } else {
          arr.push(itemId);
          profile.inventory.activeSceneDecors[scId] = arr;
        }
        Audio.audioSynth.playClick();
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 'save-makeover' && profile && this.draftAppearance) {
        const isFree = !profile.hasCustomizedInitial;
        if (!isFree) {
          if (profile.inventory.makeoverTickets <= 0) return true;
          profile.inventory.makeoverTickets -= 1;
        }
        profile.hasCustomizedInitial = true;
        const equippedBackup = profile.appearance.equipped;
        const buddyBackup = profile.appearance.buddyEquipped || { leo: null, ollie: null, benny: null, bella: null };
        profile.appearance = { ...this.draftAppearance, equipped: equippedBackup, buddyEquipped: buddyBackup };
        this.draftAppearance = null;
        this.activeModal = null;
        Audio.audioSynth.playVictory();
        this.app.storage.save();
        this.app.showToast('🎭 Pip 新造型已儲存！');
        this.app.render();
        return true;
      }

      if (action === 'switch-scene') { this.activeSceneId = el.dataset.id; this.app.render(); return true; }
      if (action === 'select-sticker' && profile) {
        const stId = el.dataset.id;
        const stats = global.LangugooStorage.getStickerAvailability(profile, stId);
        if (stats.owned === 0) {
          const st = global.LangugooAvatar.STICKER_CATALOG.find((s) => s.id === stId);
          Audio.audioSynth.playWrong();
          this.app.showToast(`🎁 尚未擁有「${st ? st.name : '此貼紙'}」，先用每日星星開盲盒吧！`);
          return true;
        }
        if (stats.available <= 0) {
          Audio.audioSynth.playWrong();
          this.app.showToast('這張貼紙已經用完了，把其他背景的取回來，或開盲盒抽新的！');
          return true;
        }
        this.selectedStickerId = stId;
        this.app.render();
        return true;
      }

      if (action === 'open-blind-box' && profile) {
        if ((Number(profile.economy.dailyStars) || 0) < 1) {
          Audio.audioSynth.playWrong();
          this.app.showToast('⭐ 今日星星不足 1 顆，完成學習任務或到商店購買「貼紙盲盒券」吧！');
          return true;
        }
        profile.economy.dailyStars -= 1;
        profile.economy.blindBoxesOpened += 1;
        const catalog = global.LangugooAvatar.STICKER_CATALOG;
        const picked = catalog[Math.floor(Math.random() * catalog.length)];
        profile.inventory.stickers.push(picked.id);
        this.selectedStickerId = picked.id;
        Audio.audioSynth.playVictory();
        this.app.storage.save();
        this.app.showToast(`🎁 貼紙盲盒開出：${picked.emoji} ${picked.name}！`);
        return true;
      }

      if (action === 'open-blind-box-ticket' && profile) {
        const Storage = global.LangugooStorage;
        const used = Storage.useConsumable(profile, 'blindbox_ticket');
        if (!used.ok) {
          Audio.audioSynth.playWrong();
          this.app.showToast('🎟️ 沒有貼紙盲盒券了，可至起司商店用 80 金幣購買！');
          return true;
        }
        profile.economy.blindBoxesOpened += 1;
        const catalog = global.LangugooAvatar.STICKER_CATALOG;
        const picked = catalog[Math.floor(Math.random() * catalog.length)];
        profile.inventory.stickers.push(picked.id);
        this.selectedStickerId = picked.id;
        Audio.audioSynth.playVictory();
        this.app.storage.save();
        this.app.showToast(`🎟️ 用盲盒券開出：${picked.emoji} ${picked.name}！（剩 ${used.count} 張券）`);
        return true;
      }

      if (action === 'place-sticker-on-canvas' && profile && event) {
        const stats = global.LangugooStorage.getStickerAvailability(profile, this.selectedStickerId);
        if (stats.owned <= 0) {
          Audio.audioSynth.playWrong();
          this.app.showToast('🎁 請先選擇一張已擁有的貼紙，或開盲盒獲得新貼紙！');
          return true;
        }
        if (stats.available <= 0) {
          Audio.audioSynth.playWrong();
          this.app.showToast('這張貼紙已經用完了，把其他背景的取回來，或開盲盒抽新的！');
          return true;
        }
        const rect = el.getBoundingClientRect();
        if (!rect || !(rect.width > 0) || !(rect.height > 0)) {
          return true;
        }
        const x = Math.max(8, Math.min(92, ((event.clientX - rect.left) / rect.width) * 100));
        const y = Math.max(10, Math.min(90, ((event.clientY - rect.top) / rect.height) * 100));
        const res = global.LangugooStorage.placeStickerInScene(profile, this.activeSceneId, this.selectedStickerId, x, y, 1);
        if (!res.ok) {
          Audio.audioSynth.playWrong();
          this.app.showToast('這張貼紙已經用完了，把其他背景的取回來，或開盲盒抽新的！');
          return true;
        }
        if (res.available <= 0) {
          this.selectedStickerId = null;
        }
        Audio.audioSynth.playClick();
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 'remove-placed-sticker' && profile) {
        const res = global.LangugooStorage.removeStickerFromScene(profile, this.activeSceneId, el.dataset.uid);
        if (!res.ok) return true;
        if (res.removed) {
          this.selectedStickerId = res.removed.stickerId;
        }
        Audio.audioSynth.playClick();
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 'export-single') {
        const exp = this.app.storage.exportSingleProfile(el.dataset.id);
        if (exp) this.app.downloadJson(exp.filename, exp.payload);
        return true;
      }
      if (action === 'export-full') {
        const exp = this.app.storage.exportFullBackup();
        this.app.downloadJson(exp.filename, exp.payload);
        return true;
      }
      if (action === 'delete-profile') {
        this.app.storage.deleteProfile(el.dataset.id);
        this.app.render();
        return true;
      }

      if (action === 'resolve-import' && this.pendingImport) {
        const res = this.app.storage.applyImport(this.pendingImport, { mode: el.dataset.mode });
        this.pendingImport = null;
        if (res.status === 'slots_full') {
          this.app.showToast('⚠️ 最多僅支援 4 個檔案，請先刪除舊檔案或選擇覆蓋更新。');
          this.activeModal = 'parent_dash';
        } else {
          this.activeModal = null;
          this.app.currentView = 'lobby';
          this.app.showToast('✅ 檔案匯入成功！');
        }
        this.app.render();
        return true;
      }

      if (action === 'test-random-draw') {
        this.randomSampleResult = global.LangugooVocabDB.vocabDB.drawRandomWords({
          tier: profile ? profile.flashcardProgress.currentScoreTier : 450,
          count: 5,
          tier5Unlocked: profile ? profile.parentSettings.tier5Unlocked : false
        });
        Audio.audioSynth.playClick();
        this.app.render();
        return true;
      }

      if (action === 'sync-vocab-shards') {
        global.LangugooVocabDB.vocabDB.syncShards()
          .then((res) => {
            Audio.audioSynth.playClick();
            const failedText = res.failedShards > 0 ? `、${res.failedShards} 個失敗` : '';
            if (res.fetchedShards > 0) {
              this.app.showToast(`🔄 已更新 ${res.fetchedShards} 個字庫分片、跳過 ${res.skippedShards} 個已快取分片${failedText}（共 ${res.totalWords} 字）。`);
            } else if (res.failedShards > 0) {
              this.app.showToast(`⚠️ 分片檢查失敗：${res.failedShards} 個分片無法下載（已快取跳過 ${res.skippedShards} 個，共 ${res.totalWords} 字）。`);
            } else if (res.mode === 'indexeddb') {
              this.app.showToast(`✅ 全部 ${res.skippedShards} 個離線分片皆為最新版本，已跳過重複下載！`);
            } else {
              this.app.showToast(`🌐 記憶體模式已同步 ${res.shardsLoaded} 個預設分片（共 ${res.totalWords} 字）。`);
            }
          })
          .catch((err) => this.app.showToast(`❌ 檢查分片更新失敗：${err.message}`));
        return true;
      }

      if (action === 'prioritize-mistake-words' && profile) {
        const Storage = global.LangugooStorage;
        const today = Storage.getTodayDateStr();
        const fp = profile.flashcardProgress;
        const mistakeIds = Array.isArray(fp.mistakeIds) ? fp.mistakeIds.filter(Boolean) : [];
        if (mistakeIds.length === 0) {
          this.app.showToast('🌟 目前沒有錯題單字需要優先複習！');
          return true;
        }
        const priorityIds = mistakeIds.slice(0, 10);
        const existingIds = (fp.todaySession && Array.isArray(fp.todaySession.cardIds))
          ? fp.todaySession.cardIds.filter((id) => !priorityIds.includes(id))
          : [];
        const mergedIds = [...priorityIds, ...existingIds].slice(0, 10);
        fp.todaySession = {
          date: today,
          tier: fp.currentScoreTier || 450,
          cardIds: mergedIds,
          completedIds: (fp.todaySession && Array.isArray(fp.todaySession.completedIds))
            ? fp.todaySession.completedIds.filter((id) => mergedIds.includes(id) && !priorityIds.includes(id))
            : [],
          rewardClaimed: !Storage.isDailyRewardAvailable(profile, 'stage2_flashcards', today)
        };
        if (this.app.stage2) {
          this.app.stage2.isFlipped = false;
          this.app.stage2.hasFlipped = false;
          this.app.stage2.recallState = null;
          this.app.stage2.wrongReviewWordId = null;
        }
        this.activeModal = null;
        this.app.currentView = 'stage2';
        this.app.storage.save();
        Audio.audioSynth.playClick();
        this.app.showToast(`📌 已將 ${priorityIds.length} 個錯題優先排入今日單字卡複習！`);
        return true;
      }

      if (action === 'parent-set-tier' && profile) {
        const tier = Number(el.dataset.tier);
        if (tier === 900 && !profile.parentSettings.tier5Unlocked) return true;
        const fp = profile.flashcardProgress;
        fp.currentScoreTier = tier;
        const childTiers = [450, 600, 750, 850];
        const unlockedSet = new Set(Array.isArray(fp.unlockedTiers) ? fp.unlockedTiers : [450]);
        childTiers.filter((t) => t <= tier).forEach((t) => unlockedSet.add(t));
        fp.unlockedTiers = Array.from(unlockedSet).sort((a, b) => a - b);
        if (fp.todaySession) fp.todaySession.cardIds = [];
        profile.tenseProgress.unlockedTenses = global.LangugooStorage.getUnlockedTensesForProfile(profile);
        Audio.audioSynth.playClick();
        this.app.storage.save();
        this.app.showToast(`🎯 已切換至 ${tier}${tier === 900 ? '+' : ''} 分級！`);
        return true;
      }

      if (action === 'parent-unlock-all-tiers' && profile) {
        const fp = profile.flashcardProgress;
        const allChild = [450, 600, 750, 850];
        const current = Array.isArray(fp.unlockedTiers) ? fp.unlockedTiers : [450];
        const isAll = allChild.every((t) => current.includes(t));
        if (isAll) {
          fp.unlockedTiers = [450];
          if (fp.currentScoreTier > 450 && fp.currentScoreTier < 900) {
            fp.currentScoreTier = 450;
            if (fp.todaySession) fp.todaySession.cardIds = [];
          }
          profile.tenseProgress.unlockedTenses = global.LangugooStorage.getUnlockedTensesForProfile(profile);
          this.app.showToast('🔒 已恢復漸進式分級解鎖（前一級掌握達 60% 解鎖）');
        } else {
          fp.unlockedTiers = [450, 600, 750, 850];
          profile.tenseProgress.unlockedTenses = global.LangugooStorage.getUnlockedTensesForProfile(profile);
          this.app.showToast('🔓 已一鍵解鎖 450–850 全部兒童分級！');
        }
        Audio.audioSynth.playClick();
        this.app.storage.save();
        return true;
      }

      if (action === 'set-age-group' && profile) {
        profile.ageGroup = el.dataset.age === 'junior' ? 'junior' : 'senior';
        Audio.audioSynth.playClick();
        this.app.storage.save();
        this.app.showToast(
          profile.ageGroup === 'junior'
            ? '🧒 已切換為 6–8 歲低年級模式（隱藏複雜 IPA 音標）'
            : '🧑 已切換為 9–12 歲中高年級模式（顯示 IPA 與進階）'
        );
        return true;
      }

      if (action === 'toggle-unlock-all-tenses' && profile) {
        profile.parentSettings.unlockAllTenses = !profile.parentSettings.unlockAllTenses;
        profile.tenseProgress.unlockedTenses = global.LangugooStorage.getUnlockedTensesForProfile(profile);
        Audio.audioSynth.playClick();
        this.app.storage.save();
        this.app.showToast(
          profile.parentSettings.unlockAllTenses
            ? '🔓 已開放全部六大時態（家長覆蓋）！'
            : '🔒 已恢復依詞彙分級漸進解鎖時態'
        );
        return true;
      }

      if (action === 'parent-start-placement' && profile) {
        this.activeModal = null;
        this.startPlacementTest();
        this.app.currentView = 'placement';
        this.app.render();
        return true;
      }

      if (action === 'toggle-tier5' && profile) {
        profile.parentSettings.tier5Unlocked = !profile.parentSettings.tier5Unlocked;
        if (!profile.parentSettings.tier5Unlocked && profile.flashcardProgress.currentScoreTier >= 900) {
          profile.flashcardProgress.currentScoreTier = 850;
        }
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 'set-screentime' && profile) {
        profile.screenTime.dailyLimitMinutes = Number(el.dataset.min) || 30;
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 'preview-freeze-gag' && profile) {
        this.activeModal = 'freeze_gag';
        Audio.audioSynth.playFreezeShiver();
        this.app.render();
        return true;
      }

      return false;
    }
  }

  global.LangugooLobby = { LobbyAndModalsController };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LobbyAndModalsController };
  }
})(typeof window !== 'undefined' ? window : globalThis);
