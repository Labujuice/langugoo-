(function (global) {
  'use strict';

  class LobbyAndModalsController {
    constructor(app) {
      this.app = app;
      this.activeModal = null; // null | 'switcher' | 'shop' | 'customizer' | 'stickers' | 'parent_gate' | 'parent_dash' | 'freeze_gag' | 'import_conflict'
      this.parentTab = 'profiles'; // profiles | vocabdb | settings
      this.activeSceneId = 'kitchen';
      this.selectedStickerId = 'stk_cheese';
      this.gateChallenge = null;
      this.pendingImport = null;
      this.draftAppearance = null;
      this.draftName = '';
      this.customizerMode = 'create'; // create | makeover | wardrobe
      this.vocabSearch = '';
      this.vocabTierFilter = 'all';
      this.randomSampleResult = [];
      this.buddyList = ['leo', 'ollie', 'benny', 'bella'];
      this.buddyIdx = 0;
      this.placementSession = null;
    }

    renderOnboarding() {
      const Avatar = global.LangugooAvatar;
      if (!this.draftAppearance) {
        const def = global.LangugooStorage.createDefaultProfile();
        this.draftAppearance = def.appearance;
      }
      const pipSvg = Avatar.renderPipSVG(this.draftAppearance, { size: 200, idle: true });
      const traitRows = this._renderTraitControls(this.draftAppearance, 'onboard-trait');

      return `
        <div class="col onboarding-shell">
          <div class="row-between" style="flex-wrap:wrap;">
            <div>
              <h1 style="margin:0; font-size:26px;">🐭 歡迎來到 Langugoo！首次免費捏出你的專屬小老鼠 Pip</h1>
              <p class="muted" style="margin:4px 0 0;">Play, Collect, Master English! 首次建立檔案可免費自訂 7 大外貌特徵喔！</p>
            </div>
            <button class="btn btn-soft btn-sm" data-action="open-parent-gate">⚙️ 家長匯入舊檔</button>
          </div>

          <div class="onboarding-grid">
            <div class="panel-card pip-stage-card">
              <span class="badge-tag green">✨ 首次捏臉完全免費</span>
              <div>${pipSvg}</div>
              <div style="width:100%;">
                <label style="font-size:14px; font-weight:800; display:block; margin-bottom:6px;">幫小主人取個暱稱：</label>
                <input id="onboard-name-input" type="text" maxlength="14" value="${this.app.escapeHtml(this.draftName || '小奇')}"
                  style="width:100%; padding:10px 14px; border-radius:14px; border:2.5px solid #F59E0B; font-size:17px; font-weight:800;" />
              </div>
              <button class="btn btn-leaf btn-lg" style="width:100%;" data-action="create-first-profile">🚀 完成捏臉，進行定級測驗！</button>
            </div>

            <div class="panel-card" style="justify-content:center;">
              <h3 style="margin:0 0 12px;">🎨 自訂 7 大外貌特徵（毛色／眼睛／鼻子／鼻毛／嘴巴／臉蛋／尾巴）</h3>
              ${traitRows}
            </div>
          </div>
        </div>`;
    }

    startPlacementTest() {
      const VocabDB = global.LangugooVocabDB.vocabDB;
      const tierPlan = [450, 450, 600, 750, 850];
      const usedIds = [];
      const questions = [];

      for (const tier of tierPlan) {
        let picked = VocabDB.drawRandomWords({ tier, count: 1, excludeIds: usedIds });
        if (!picked.length) {
          picked = VocabDB.drawRandomWords({ maxTier: 850, count: 1, excludeIds: usedIds });
        }
        const target = picked[0];
        if (!target) continue;
        usedIds.push(target.id);

        const sameTierPool = VocabDB.drawRandomWords({
          tier: target.scoreTier,
          count: 10,
          excludeIds: [target.id]
        });
        const fallbackPool = VocabDB.drawRandomWords({
          maxTier: 850,
          count: 16,
          excludeIds: [target.id]
        });

        const distractors = [];
        const seenMeanings = new Set([target.meaningZh]);
        for (const cand of [...sameTierPool, ...fallbackPool]) {
          if (distractors.length >= 3) break;
          if (!cand || seenMeanings.has(cand.meaningZh)) continue;
          seenMeanings.add(cand.meaningZh);
          distractors.push(cand);
        }

        const options = global.LangugooVocabDB.cryptoShuffle([target, ...distractors]);
        questions.push({
          target,
          options,
          answeredId: null,
          isCorrect: null
        });
      }

      this.placementSession = {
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

      if (s.finished) {
        const pipSvg = Avatar.renderPipSVG(profile.appearance, { size: 150, idle: true });
        return `
          <div class="col placement-shell">
            <div class="panel-card placement-result-card">
              <div>${pipSvg}</div>
              <span class="badge-tag green" style="font-size:14px;">🎯 定級評估完成</span>
              <h2 style="margin:0; font-size:26px;">太棒了，${this.app.escapeHtml(profile.name)}！你答對了 ${s.score} / ${s.questions.length} 題</h2>
              <div class="placement-tier-banner">
                推薦起始分級：<strong>${s.recommendedTier} 分級</strong>
              </div>
              <div class="row" style="justify-content:center; flex-wrap:wrap;">
                ${s.unlockedTiers.map((t) => `<span class="badge-tag blue">🔓 ${t} 分級已解鎖</span>`).join('')}
              </div>
              <p class="muted" style="margin:0; font-size:14px;">
                分級標準：0–2 題 ➔ 450 基礎｜3 題 ➔ 600 生活｜4 題 ➔ 750 進階｜5 題 ➔ 850 達人
              </p>
              <button class="btn btn-leaf btn-lg" data-action="placement-finish">🚀 歡迎進入 Langugoo 大廳！</button>
            </div>
          </div>`;
      }

      const q = s.questions[s.index];
      const sceneSvg = global.LangugooSceneIllustrator.renderWordScene(q.target, profile.appearance, { width: 250, height: 155 });
      const dotsHtml = s.questions.map((item, idx) => {
        const cls = idx === s.index ? 'active' : item.answeredId ? (item.isCorrect ? 'ok' : 'bad') : '';
        return `<span class="placement-dot ${cls}">${idx + 1}</span>`;
      }).join('');

      const optionsHtml = q.options.map((opt) => {
        let stateCls = '';
        if (q.answeredId) {
          if (opt.id === q.target.id) stateCls = 'correct';
          else if (opt.id === q.answeredId) stateCls = 'wrong';
        }
        return `
          <button class="btn btn-soft placement-option-btn ${stateCls}" ${s.locked ? 'disabled' : ''}
            data-action="placement-answer" data-id="${opt.id}">
            <span>${this.app.escapeHtml(opt.meaningZh)}</span>
            <span class="muted placement-pos-tag">(${opt.pos})</span>
          </button>`;
      }).join('');

      return `
        <div class="col placement-shell">
          <div class="row-between" style="flex-wrap:wrap;">
            <div>
              <h2 style="margin:0; font-size:24px;">🎯 測驗定級（5 題快速評估）</h2>
              <p class="muted" style="margin:3px 0 0;">幫 ${this.app.escapeHtml(profile.name)} 配對最適合的起始等級，也可直接跳過從 450 啟航！</p>
            </div>
            <button class="btn btn-soft btn-sm" data-action="placement-skip">先從 450 啟航跳過測驗 ➔</button>
          </div>

          <div class="panel-card placement-card">
            <div class="row-between" style="width:100%; flex-wrap:wrap;">
              <div class="row placement-progress-dots">${dotsHtml}</div>
              <span class="badge-tag blue">第 ${s.index + 1} / ${s.questions.length} 題 · ${q.target.scoreTier} 分等級字彙</span>
            </div>

            <div class="placement-prompt-row">
              <div class="placement-scene-box">${sceneSvg}</div>
              <div class="col" style="align-items:center; text-align:center;">
                <div style="font-size:34px; font-weight:900; color:#3B2818;">${this.app.escapeHtml(q.target.word)}</div>
                <div class="muted" style="font-size:15px;">${this.app.escapeHtml(q.target.phonetic)}</div>
                <button class="btn btn-primary btn-sm" data-action="placement-speak" data-word="${this.app.escapeHtml(q.target.word)}">🔊 聽英語發音</button>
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
            <button class="btn btn-primary btn-sm" style="width:100%;">點我進入大廳</button>
          </div>`;
      }).join('');

      const addCard = profiles.length < 4
        ? `<div class="panel-card text-center family-card" style="width:220px; justify-content:center; align-items:center; border-style:dashed; cursor:pointer;"
             data-action="start-new-profile">
             <div style="font-size:48px;">➕</div>
             <div style="font-size:17px; font-weight:800;">新增兒童檔案</div>
             <div class="muted" style="font-size:12px;">(${profiles.length}/4 位)</div>
           </div>`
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
          <button class="btn btn-soft btn-sm" data-action="open-parent-gate">⚙️ 家長管理與檔案備份</button>
        </div>`;
    }

    renderLobby(profile) {
      const Avatar = global.LangugooAvatar;
      const Storage = global.LangugooStorage;
      Storage.ensureDailyRewards(profile);

      const buddyId = this.buddyList[this.buddyIdx % this.buddyList.length];
      const buddyNames = { leo: '貓咪 Leo', ollie: '貓頭鷹 Ollie', benny: '小熊 Benny', bella: '兔子 Bella' };
      const pipSvg = Avatar.renderPipSVG(profile.appearance, { size: 215, idle: true });
      const buddySvg = Avatar.renderBuddySVG(buddyId, 112);

      const fp = profile.flashcardProgress;
      const todayDone = (fp.todaySession && fp.todaySession.completedIds) ? fp.todaySession.completedIds.length : 0;
      const todayTotal = (fp.todaySession && fp.todaySession.cardIds && fp.todaySession.cardIds.length) || 10;
      const dbStats = global.LangugooVocabDB.vocabDB.getDatabaseStats({
        tier5Unlocked: profile.parentSettings.tier5Unlocked
      });

      const dailyQuests = [
        { key: 'stage1_spelling', label: '拚字', icon: '🔤', target: 'stage1:spelling' },
        { key: 'stage1_memory', label: '翻牌', icon: '🃏', target: 'stage1:memory' },
        { key: 'stage1_math', label: '數理', icon: '🔢', target: 'stage1:math' },
        { key: 'stage1_tracing', label: '描寫', icon: '✍️', target: 'stage1:tracing' },
        { key: 'stage1_battle2p', label: '對戰', icon: '⚔️', target: 'stage1:battle2p' },
        { key: 'stage2_flashcards', label: '單字卡', icon: '📇', target: 'stage2' },
        { key: 'stage3_tenses', label: '時態', icon: '🧱', target: 'stage3' }
      ];

      let claimedCount = 0;
      const questChipsHtml = dailyQuests.map((q) => {
        const isAvailable = Storage.isDailyRewardAvailable(profile, q.key);
        const isClaimed = !isAvailable;
        if (isClaimed) claimedCount += 1;
        return `
          <button class="quest-chip ${isClaimed ? 'claimed' : 'pending'}" data-action="lobby-go-quest" data-target="${q.target}"
            title="${isClaimed ? '今日已領獎，可繼續免費練習' : '點擊前往完成並領取今日獎勵'}">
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
              <button class="btn btn-soft btn-sm" data-action="cycle-buddy">夥伴：${buddyNames[buddyId]} 🔄</button>
            </div>

            <div class="speech-bubble">
              「${profile.streak.shields > 0 ? `🛡️ 我有 ${profile.streak.shields} 個凍結護盾保護連勝！` : 'Play, Collect, Master English! 今天想先玩哪一關？'}」
            </div>

            <div class="pip-companion-row">
              <div>${pipSvg}</div>
              <div style="margin-bottom:10px;">${buddySvg}</div>
            </div>

            <div class="row" style="width:100%; justify-content:space-between; gap:8px;">
              <button class="btn btn-soft btn-sm" style="flex:1;" data-action="open-customizer">🎭 捏臉／衣櫃</button>
              <button class="btn btn-primary btn-sm" style="flex:1;" data-action="open-shop">🧀 起司商店</button>
              <button class="btn btn-sky btn-sm" style="flex:1;" data-action="open-stickers">🎨 貼紙場景</button>
            </div>
          </div>

          <div class="stages-column">
            <div class="daily-quests-card">
              <div class="row-between" style="flex-wrap:wrap; gap:6px;">
                <div class="row" style="gap:8px; flex-wrap:wrap;">
                  <strong style="font-size:14px;">📋 今日領獎進度 (${claimedCount}/7)</strong>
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
                <div class="row" style="flex-wrap:wrap;"><span class="badge-tag">階段一 · 基礎感官樂園</span><span class="badge-tag green">5 大遊戲已開放</span></div>
                <h2 style="margin:2px 0; font-size:21px;">🎮 基礎認知與感官互動</h2>
                <p class="muted stage-portal-desc">聽音拼字、記憶翻牌、英語數理、A–Z 軌跡描寫、雙人同屏對戰</p>
              </div>
              <button class="btn btn-primary btn-lg" data-action="go-stage1">進入樂園 ➜</button>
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
              <button class="btn btn-leaf btn-lg" data-action="go-stage2">開始抽卡 ➜</button>
            </div>

            <div class="stage-portal-card stage3">
              <div class="col" style="gap:3px;">
                <div class="row" style="flex-wrap:wrap;"><span class="badge-tag blue">階段三 · 文法積木工坊</span><span class="badge-tag purple">6 大時態全解鎖</span></div>
                <h2 style="margin:2px 0; font-size:21px;">🧱 六大時態積木拼組工坊</h2>
                <p class="muted stage-portal-desc">直連 ${dbStats.byPos.verb} 個資料庫動詞三態＋受詞積木＋貓頭鷹 Ollie 引導式糾錯</p>
              </div>
              <button class="btn btn-sky btn-lg" data-action="go-stage3">拼組造句 ➜</button>
            </div>
          </div>
        </div>`;
    }

    renderActiveModal(profile) {
      if (!this.activeModal) return '';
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

    _renderFreezeGagModal(profile) {
      const svg = global.LangugooAvatar.renderPipSVG(profile.appearance, { size: 220, isFrozenGag: true });
      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:560px; border-color:#38BDF8;">
            <div class="modal-header" style="background:#E0F2FE;">
              <h3 style="margin:0;">🥶 哎呀！斷簽了！凍結火焰護盾緊急解凍中…</h3>
              <button class="btn btn-soft btn-sm" data-action="close-modal">✖</button>
            </div>
            <div class="modal-body text-center col" style="align-items:center;">
              <div>${svg}</div>
              <p style="font-size:18px; font-weight:800; color:#0369A1; margin:4px 0;">
                哈啾！Pip 昨天冷到臉色發青、流著鼻涕全身發抖，還好「🛡️ 凍結火焰護盾」幫你保住了 <strong>${profile.streak.count} 天連勝</strong>！
              </p>
              <div class="badge-tag blue">剩餘凍結護盾：${profile.streak.shields} / 2 個（每連勝 8 天再送 1 個）</div>
              <button class="btn btn-sky btn-lg" data-action="close-freeze-gag">🔥 抱抱 Pip，繼續保持連勝！</button>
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
          ${p.id === profile.id ? '' : `<button class="btn btn-primary btn-sm" data-action="switch-profile" data-id="${p.id}">切換</button>`}
        </div>`).join('');

      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:580px;">
            <div class="modal-header">
              <h3 style="margin:0;">🐭 一鍵切換小老鼠家族檔案（${profiles.length}/4）</h3>
              <button class="btn btn-soft btn-sm" data-action="close-modal">✖</button>
            </div>
            <div class="modal-body col">
              ${items}
              ${profiles.length < 4 ? `<button class="btn btn-leaf" data-action="start-new-profile">➕ 建立新兒童檔案（免費捏臉）</button>` : ''}
            </div>
          </div>
        </div>`;
    }

    _renderShopModal(profile) {
      const Avatar = global.LangugooAvatar;
      const eq = profile.appearance.equipped;
      const cards = Avatar.SHOP_CATALOG.map((item) => {
        const isConsumable = item.slot === 'consumable';
        const owned = !isConsumable && profile.inventory.ownedItems.includes(item.id);
        const equipped = !isConsumable && eq[item.slot] === item.id;
        let btnHtml = '';
        if (isConsumable) {
          btnHtml = `<button class="btn btn-primary btn-sm" data-action="buy-item" data-id="${item.id}" ${profile.economy.coins < item.price ? 'disabled' : ''}>購買 (${item.price} 🧀)</button>`;
        } else if (equipped) {
          btnHtml = `<button class="btn btn-soft btn-sm" data-action="unequip-slot" data-slot="${item.slot}">脫下裝備</button>`;
        } else if (owned) {
          btnHtml = `<button class="btn btn-leaf btn-sm" data-action="equip-item" data-id="${item.id}">立即穿戴</button>`;
        } else {
          btnHtml = `<button class="btn btn-primary btn-sm" data-action="buy-item" data-id="${item.id}" ${profile.economy.coins < item.price ? 'disabled' : ''}>購買 (${item.price} 🧀)</button>`;
        }

        return `
          <div class="panel-card" style="padding:12px; gap:6px; justify-content:space-between;">
            <div class="row-between">
              <span style="font-size:30px;">${item.emoji}</span>
              <span class="badge-tag">${isConsumable ? `持有 ${profile.inventory.makeoverTickets} 張` : owned ? '已擁有' : `${item.price} 🧀`}</span>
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
              <div class="row"><h3 style="margin:0;">🧀 起司金幣商店</h3><span class="badge-tag">餘額：${profile.economy.coins} 🧀</span></div>
              <button class="btn btn-soft btn-sm" data-action="close-modal">✖</button>
            </div>
            <div class="modal-body">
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
          return `<button class="btn btn-sm trait-opt-btn ${active ? 'btn-primary' : 'btn-soft'}" data-action="${actionName}" data-trait="${key}" data-val="${val}">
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

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <h3 style="margin:0;">🎭 Pip 10 層紙娃娃造型工坊</h3>
              <button class="btn btn-soft btn-sm" data-action="close-modal">✖</button>
            </div>
            <div class="modal-body">
              <div class="customizer-grid">
                <div class="panel-card pip-stage-card">
                  <div>${pipSvg}</div>
                  <div class="badge-tag ${canSaveTraits ? 'green' : ''}">
                    ${canEditTraitsFree ? '首次免費重塑' : hasTicket ? `整容券可用：${profile.inventory.makeoverTickets} 張` : '已使用免費捏臉（需 150 🧀 整容券）'}
                  </div>
                  ${canSaveTraits
                    ? `<button class="btn btn-leaf" style="width:100%;" data-action="save-makeover">💾 套用新造型 ${hasTicket && !canEditTraitsFree ? '(消耗 1 張券)' : ''}</button>`
                    : `<button class="btn btn-primary" style="width:100%;" data-action="buy-ticket-inline" ${profile.economy.coins < 150 ? 'disabled' : ''}>🎟️ 買整容券 (150 🧀)</button>`}
                </div>
                <div>
                  ${this._renderTraitControls(appObj, 'draft-trait')}
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }

    _renderStickersModal(profile) {
      const Avatar = global.LangugooAvatar;
      const scene = Avatar.SCENE_CANVASES.find((s) => s.id === this.activeSceneId) || Avatar.SCENE_CANVASES[0];
      const placed = profile.inventory.scenes[scene.id] || [];
      const ownedIds = profile.inventory.stickers;

      const sceneTabs = Avatar.SCENE_CANVASES.map((sc) => `
        <button class="btn btn-sm ${sc.id === scene.id ? 'btn-sky' : 'btn-soft'}" data-action="switch-scene" data-id="${sc.id}">
          ${sc.emoji} ${sc.name}
        </button>`).join('');

      const stickerPalette = Avatar.STICKER_CATALOG.map((st) => {
        const count = ownedIds.filter((id) => id === st.id).length;
        const selected = this.selectedStickerId === st.id;
        return `
          <button class="btn btn-sm ${selected ? 'btn-primary' : 'btn-soft'}" ${count === 0 ? 'disabled' : ''}
            data-action="select-sticker" data-id="${st.id}">
            ${st.emoji} ${st.name} (${count})
          </button>`;
      }).join('');

      const placedMarkup = placed.map((item) => {
        const st = Avatar.STICKER_CATALOG.find((s) => s.id === item.stickerId);
        return `<span class="placed-sticker" style="left:${item.x}%; top:${item.y}%; font-size:${Math.round(34 * (item.scale || 1))}px;"
          title="點擊移除貼紙" data-action="remove-placed-sticker" data-uid="${item.uid}">${st ? st.emoji : '⭐'}</span>`;
      }).join('');

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <div class="row">
                <h3 style="margin:0;">🎨 每日星星貼紙盲盒 ＆ 4 大場景畫布</h3>
                <span class="badge-tag blue">今日星星：${profile.economy.dailyStars} / 5 ⭐</span>
              </div>
              <button class="btn btn-soft btn-sm" data-action="close-modal">✖</button>
            </div>
            <div class="modal-body col">
              <div class="row-between">
                <div class="row">${sceneTabs}</div>
                <button class="btn btn-primary btn-sm" data-action="open-blind-box" ${profile.economy.dailyStars < 1 ? 'disabled' : ''}>
                  🎁 消耗 1 ⭐ 開貼紙盲盒
                </button>
              </div>
              <div class="scene-canvas-box" style="background:${scene.bg};" data-action="place-sticker-on-canvas">
                ${placedMarkup}
                <div style="position:absolute; bottom:8px; left:12px; background:rgba(255,255,255,0.82); padding:4px 10px; border-radius:999px; font-size:12px; font-weight:800;">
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
              <button class="btn btn-soft btn-sm" data-action="close-modal">✖</button>
            </div>
            <div class="modal-body col text-center">
              <p class="muted" style="margin:0;">為保護設定與存檔安全，請家長回答以下乘法問題：</p>
              <div style="font-size:32px; font-weight:900; color:#B45309;">${this.gateChallenge.a} × ${this.gateChallenge.b} = ?</div>
              <input id="parent-gate-input" type="number" placeholder="輸入答案"
                style="padding:10px; font-size:20px; text-align:center; border-radius:14px; border:2.5px solid #F59E0B;" />
              ${this.gateChallenge.error ? `<div style="color:#E11D48; font-weight:800;">${this.gateChallenge.error}</div>` : ''}
              <button class="btn btn-primary" data-action="verify-parent-gate">🔓 解鎖進入家長專區</button>
            </div>
          </div>
        </div>`;
    }

    _renderParentDashModal(profile) {
      const tabs = [
        ['profiles', '👨‍👩‍👧 檔案備份與轉移'],
        ['vocabdb', '📚 7,000 字資料庫控制台'],
        ['settings', '⚙️ 分級、螢幕時間與測試']
      ].map(([id, label]) => `<button class="btn btn-sm ${this.parentTab === id ? 'btn-primary' : 'btn-soft'}" data-action="parent-tab" data-tab="${id}">${label}</button>`).join('');

      let bodyHtml = '';
      if (this.parentTab === 'profiles') {
        const profiles = this.app.storage.getProfiles();
        const rows = profiles.map((p) => `
          <div class="row-between" style="padding:10px 12px; border:2px solid #E2E8F0; border-radius:14px; background:#FFF;">
            <div>
              <strong>${this.app.escapeHtml(p.name)}</strong>
              <span class="badge-tag">${p.flashcardProgress.currentScoreTier} 分</span>
              <span class="muted" style="font-size:12px;">ID: ${p.id}</span>
            </div>
            <div class="row">
              <button class="btn btn-sky btn-sm" data-action="export-single" data-id="${p.id}">📤 匯出單一檔案</button>
              ${profiles.length > 1 ? `<button class="btn btn-berry btn-sm" data-action="delete-profile" data-id="${p.id}">🗑️</button>` : ''}
            </div>
          </div>`).join('');

        bodyHtml = `
          <div class="col">
            <div class="row-between">
              <button class="btn btn-leaf" data-action="export-full">📦 匯出全站家庭完整備份 (.json)</button>
              <label class="btn btn-primary" style="cursor:pointer;">
                📥 匯入單檔或全站備份 (.json)
                <input id="import-backup-file" type="file" accept=".json" style="display:none;" data-action="import-backup-change" />
              </label>
            </div>
            <div class="col">${rows || '<p class="muted">目前尚無兒童檔案，請匯入備份或建立新檔案。</p>'}</div>
          </div>`;
      } else if (this.parentTab === 'vocabdb') {
        const VocabDB = global.LangugooVocabDB.vocabDB;
        const stats = VocabDB.getDatabaseStats({ tier5Unlocked: profile ? profile.parentSettings.tier5Unlocked : false });
        const tierFilter = this.vocabTierFilter === 'all' ? null : Number(this.vocabTierFilter);
        const list = VocabDB.queryWords({
          tier: tierFilter,
          search: this.vocabSearch,
          tier5Unlocked: profile ? profile.parentSettings.tier5Unlocked : false
        }).slice(0, 40);

        bodyHtml = `
          <div class="col">
            <div class="row-between">
              <div>
                <strong>總目標進度：${stats.totalWords} / ${stats.targetTotalWords} 字 (${stats.goalPercent}%)</strong>
                <div class="muted" style="font-size:12px;">450分:${stats.byTier[450]} ｜ 600分:${stats.byTier[600]} ｜ 750分:${stats.byTier[750]} ｜ 850分:${stats.byTier[850]} ｜ 900+封存:${stats.byTier[900]}</div>
              </div>
              <div class="row">
                <button class="btn btn-sky btn-sm" data-action="test-random-draw">🎲 隨機抽字測試</button>
                <button class="btn btn-leaf btn-sm" data-action="load-sample-pack">➕ 一鍵載入 450 自然擴充包 (+25字)</button>
                <label class="btn btn-primary btn-sm" style="cursor:pointer;">
                  📦 匯入 JSON 擴充包
                  <input id="import-pack-file" type="file" accept=".json" style="display:none;" />
                </label>
              </div>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${Math.max(2, stats.goalPercent)}%;"></div></div>
            ${this.randomSampleResult.length ? `<div class="badge-tag blue">本次隨機抽出：${this.randomSampleResult.map((w) => `${w.word}(${w.scoreTier})`).join(' · ')}</div>` : ''}
            <div class="row">
              <input id="vocab-search-input" type="text" placeholder="搜尋單字或中文釋義..." value="${this.app.escapeHtml(this.vocabSearch)}"
                style="flex:1; padding:7px 12px; border-radius:10px; border:2px solid #CBD5E1;" />
              <select id="vocab-tier-select" style="padding:7px 12px; border-radius:10px; border:2px solid #CBD5E1;">
                <option value="all" ${this.vocabTierFilter === 'all' ? 'selected' : ''}>全部兒童分級</option>
                <option value="450" ${this.vocabTierFilter === '450' ? 'selected' : ''}>450 分</option>
                <option value="600" ${this.vocabTierFilter === '600' ? 'selected' : ''}>600 分</option>
                <option value="750" ${this.vocabTierFilter === '750' ? 'selected' : ''}>750 分</option>
                <option value="850" ${this.vocabTierFilter === '850' ? 'selected' : ''}>850 分</option>
                ${profile && profile.parentSettings.tier5Unlocked ? `<option value="900" ${this.vocabTierFilter === '900' ? 'selected' : ''}>900+ 成人商務</option>` : ''}
              </select>
            </div>
            <div style="max-height:220px; overflow-y:auto; border:2px solid #E2E8F0; border-radius:14px;">
              <table class="db-table">
                <thead><tr><th>編號</th><th>單字</th><th>分級</th><th>詞性</th><th>釋義</th><th>例句</th></tr></thead>
                <tbody>
                  ${list.map((w) => `<tr><td><code>${w.id}</code></td><td><b>${w.word}</b></td><td>${w.scoreTier}</td><td>${w.pos}</td><td>${w.meaningZh}</td><td>${w.exampleEn}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>`;
      } else if (profile) {
        const st = profile.screenTime;
        const fp = profile.flashcardProgress;
        const tier5On = profile.parentSettings.tier5Unlocked;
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
                  <button class="btn btn-sm ${fp.currentScoreTier === t ? 'btn-primary' : 'btn-soft'}"
                    data-action="parent-set-tier" data-tier="${t}">${t}${t === 900 ? '+' : ''}</button>`).join('')}
                <button class="btn btn-sm ${allTiersUnlocked ? 'btn-leaf' : 'btn-sky'}" data-action="parent-unlock-all-tiers">
                  ${allTiersUnlocked ? '🔓 已解鎖全分級 (點此恢復漸進)' : '🔓 一鍵解鎖 450–850 全分級'}
                </button>
                <button class="btn btn-sm btn-soft" data-action="parent-start-placement">🎯 重測 5 題定級</button>
              </div>
            </div>

            <div class="row-between" style="padding:12px; border:2px solid #E2E8F0; border-radius:14px; flex-wrap:wrap; gap:10px;">
              <div>
                <strong>🔒 Tier 5 (900+ 成人商務字庫) 解鎖開關</strong>
                <div class="muted" style="font-size:12px;">兒童模式預設封存艱澀商業字彙；國中以上進階學習者可於此開啟。</div>
              </div>
              <button class="btn ${tier5On ? 'btn-leaf' : 'btn-soft'}" data-action="toggle-tier5">
                ${tier5On ? '✅ 已解鎖 900+' : '🔒 目前封存中 (點擊解鎖)'}
              </button>
            </div>

            <div class="row-between" style="padding:12px; border:2px solid #E2E8F0; border-radius:14px; flex-wrap:wrap; gap:10px;">
              <div>
                <strong>⏱️ 每日螢幕時間上限（今日已用 ${Math.floor(st.usedSecondsToday / 60)} 分 ${st.usedSecondsToday % 60} 秒）</strong>
                <div class="muted" style="font-size:12px;">目前上限：${st.dailyLimitMinutes} 分鐘</div>
              </div>
              <div class="row" style="flex-wrap:wrap;">
                ${[15, 30, 45, 60].map((m) => `<button class="btn btn-sm ${st.dailyLimitMinutes === m ? 'btn-primary' : 'btn-soft'}" data-action="set-screentime" data-min="${m}">${m} 分</button>`).join('')}
              </div>
            </div>

            <div class="row-between" style="padding:12px; border:2px solid #E2E8F0; border-radius:14px; flex-wrap:wrap; gap:10px;">
              <div>
                <strong>🥶 8 天連勝凍結搞笑動畫測試／預覽（AC-04）</strong>
                <div class="muted" style="font-size:12px;">檢視斷簽消耗護盾時 Pip 臉色發青、流鼻涕與發抖的解凍動畫。</div>
              </div>
              <button class="btn btn-sky" data-action="preview-freeze-gag">🎬 播放凍結搞笑動畫</button>
            </div>
          </div>`;
      }

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <div class="row"><h3 style="margin:0;">⚙️ 家長管理專區</h3>${tabs}</div>
              <button class="btn btn-soft btn-sm" data-action="close-modal">✖</button>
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
              <button class="btn btn-soft btn-sm" data-action="close-modal">✖</button>
            </div>
            <div class="modal-body col">
              <p>匯入的檔案 <strong>${this.app.escapeHtml(imp.profile.name)}</strong> 與本地既有檔案（${this.app.escapeHtml(imp.conflictProfile.name)}）擁有相同 ID。</p>
              <button class="btn btn-primary" data-action="resolve-import" data-mode="overwrite">🔄 覆蓋更新本地進度（推薦用於跨裝置同步）</button>
              <button class="btn btn-sky" data-action="resolve-import" data-mode="save_as_new">📄 另存為新獨立檔案</button>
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

      if (action === 'close-freeze-gag') {
        if (profile) {
          profile.streak.pendingFreezeGag = false;
          this.app.storage.save();
        }
        this.activeModal = null;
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
        this.app.storage.createProfile(name, this.draftAppearance || {});
        this.draftAppearance = null;
        this.draftName = '';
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
        if (q.isCorrect) {
          s.score += 1;
          Audio.audioSynth.playCorrect();
        } else {
          Audio.audioSynth.playWrong();
        }
        this.app.render();

        setTimeout(() => {
          if (!this.placementSession) return;
          if (s.index + 1 < s.questions.length) {
            s.index += 1;
            s.locked = false;
            const nextQ = s.questions[s.index];
            if (nextQ) Audio.ttsManager.speak(nextQ.target.word);
          } else {
            s.finished = true;
            s.locked = false;
            let recTier = 450;
            if (s.score === 3) recTier = 600;
            else if (s.score === 4) recTier = 750;
            else if (s.score >= 5) recTier = 850;
            const unlocked = [450, 600, 750, 850].filter((t) => t <= recTier);
            s.recommendedTier = recTier;
            s.unlockedTiers = unlocked;

            profile.flashcardProgress.currentScoreTier = recTier;
            profile.flashcardProgress.unlockedTiers = Array.from(
              new Set([...(profile.flashcardProgress.unlockedTiers || [450]), ...unlocked])
            ).sort((a, b) => a - b);
            profile.flashcardProgress.todaySession.cardIds = [];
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

      if (action === 'buy-item' && profile) {
        const item = global.LangugooAvatar.SHOP_CATALOG.find((i) => i.id === el.dataset.id);
        if (!item || profile.economy.coins < item.price) return true;
        profile.economy.coins -= item.price;
        if (item.slot === 'consumable') {
          profile.inventory.makeoverTickets += 1;
          this.app.showToast('🎟️ 購買成功！獲得「Pip 整容券」1 張！');
        } else {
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
        if (profile.economy.coins >= 150) {
          profile.economy.coins -= 150;
          profile.inventory.makeoverTickets += 1;
          Audio.audioSynth.playCoin();
          this.app.storage.save();
          this.app.showToast('🎟️ 已購買整容券！現在可以點「套用新造型」了！');
          this.app.render();
        }
        return true;
      }

      if (action === 'equip-item' && profile) {
        const item = global.LangugooAvatar.SHOP_CATALOG.find((i) => i.id === el.dataset.id);
        if (item && profile.inventory.ownedItems.includes(item.id)) {
          profile.appearance.equipped[item.slot] = item.id;
          Audio.audioSynth.playClick();
          this.app.storage.save();
          this.app.render();
        }
        return true;
      }

      if (action === 'unequip-slot' && profile) {
        profile.appearance.equipped[el.dataset.slot] = null;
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
        profile.appearance = { ...this.draftAppearance, equipped: equippedBackup };
        this.draftAppearance = null;
        this.activeModal = null;
        Audio.audioSynth.playVictory();
        this.app.storage.save();
        this.app.showToast('🎭 Pip 新造型已儲存！');
        this.app.render();
        return true;
      }

      if (action === 'switch-scene') { this.activeSceneId = el.dataset.id; this.app.render(); return true; }
      if (action === 'select-sticker') { this.selectedStickerId = el.dataset.id; this.app.render(); return true; }

      if (action === 'open-blind-box' && profile) {
        if (profile.economy.dailyStars < 1) return true;
        profile.economy.dailyStars -= 1;
        profile.economy.blindBoxesOpened += 1;
        const catalog = global.LangugooAvatar.STICKER_CATALOG;
        const picked = catalog[Math.floor(Math.random() * catalog.length)];
        profile.inventory.stickers.push(picked.id);
        this.selectedStickerId = picked.id;
        Audio.audioSynth.playVictory();
        this.app.storage.save();
        this.app.showToast(`🎁 貼紙盲盒開出：${picked.emoji} ${picked.name}！`);
        this.app.render();
        return true;
      }

      if (action === 'place-sticker-on-canvas' && profile && event) {
        if (!profile.inventory.stickers.includes(this.selectedStickerId)) return true;
        const rect = el.getBoundingClientRect();
        const x = Math.max(8, Math.min(92, ((event.clientX - rect.left) / rect.width) * 100));
        const y = Math.max(10, Math.min(90, ((event.clientY - rect.top) / rect.height) * 100));
        const list = profile.inventory.scenes[this.activeSceneId] || [];
        list.push({ uid: `st_${Date.now()}`, stickerId: this.selectedStickerId, x: Math.round(x), y: Math.round(y), scale: 1 });
        profile.inventory.scenes[this.activeSceneId] = list;
        Audio.audioSynth.playClick();
        this.app.storage.save();
        this.app.render();
        return true;
      }

      if (action === 'remove-placed-sticker' && profile) {
        const list = profile.inventory.scenes[this.activeSceneId] || [];
        profile.inventory.scenes[this.activeSceneId] = list.filter((s) => s.uid !== el.dataset.uid);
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

      if (action === 'load-sample-pack') {
        fetch('packs/pack_450_animals_nature.json')
          .then((r) => r.json())
          .then((json) => global.LangugooVocabDB.vocabDB.importWordPack(json))
          .then((res) => {
            Audio.audioSynth.playVictory();
            this.app.showToast(`📦 已匯入擴充包！新增 ${res.added} 字、更新 ${res.updated} 字。`);
            this.app.render();
          })
          .catch((err) => this.app.showToast(`❌ 匯入失敗：${err.message}`));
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
          this.app.showToast('🔒 已恢復漸進式分級解鎖（前一級掌握達 60% 解鎖）');
        } else {
          fp.unlockedTiers = [450, 600, 750, 850];
          this.app.showToast('🔓 已一鍵解鎖 450–850 全部兒童分級！');
        }
        Audio.audioSynth.playClick();
        this.app.storage.save();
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
})(typeof window !== 'undefined' ? window : globalThis);
