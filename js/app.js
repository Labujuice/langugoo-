(function (global) {
  'use strict';

  class LangugooApp {
    constructor() {
      this.storage = new global.LangugooStorage.StorageManager();
      this.stage1 = new global.LangugooStage1.Stage1Controller(this);
      this.stage2 = new global.LangugooStage2.Stage2Controller(this);
      this.stage3 = new global.LangugooStage3.Stage3Controller(this);
      this.lobby = new global.LangugooLobby.LobbyAndModalsController(this);
      this.currentView = 'lobby'; // onboarding | placement | family | lobby | stage1 | stage2 | stage3
      this.toastMessage = '';
      this.toastTimer = null;
      this.screenTimer = null;
      this.screenLockGate = null;
      this.screenLockSuspended = false;
      this._screenLockShown = false;
    }

    async boot() {
      try {
        this.setupViewportScaler();
        this.bindGlobalEvents();

        const settings = this.storage.getState().globalSettings;
        global.LangugooAudio.audioSynth.setBgmEnabled(settings.bgmEnabled);
        global.LangugooAudio.audioSynth.setSfxEnabled(settings.sfxEnabled);
        global.LangugooAudio.ttsManager.setRate(settings.ttsRate);

        const shardUrls = (global.LangugooVocabDB && global.LangugooVocabDB.SHARD_URLS) || [];
        const manifestUrl = (global.LangugooVocabDB && global.LangugooVocabDB.MANIFEST_URL) || 'data/shards/manifest.json';
        await global.LangugooVocabDB.vocabDB.init(global.LangugooVocabData.BUILTIN_PACKS, shardUrls, { manifestUrl });

        const profiles = this.storage.getProfiles();
        if (profiles.length === 0) {
          this.currentView = 'onboarding';
        } else if (profiles.length >= 2) {
          const activeProf = this.storage.getActiveProfile();
          if (activeProf && this._hasSessionSnapshot(activeProf.id)) {
            const res = this.storage.setActiveProfile(activeProf.id);
            this.currentView = 'lobby';
            this._restoreSessionSnapshot(activeProf.id);
            if (res && res.profile && res.profile.streak.pendingFreezeGag) {
              this.lobby.activeModal = 'freeze_gag';
            }
          } else {
            this.currentView = 'family';
          }
        } else {
          const res = this.storage.setActiveProfile(profiles[0].id);
          this.currentView = 'lobby';
          this._restoreSessionSnapshot(profiles[0].id);
          if (res && res.profile && res.profile.streak.pendingFreezeGag) {
            this.lobby.activeModal = 'freeze_gag';
          }
        }

        this.startScreenTimeTicker();
        this.render();
      } catch (err) {
        console.error('[LangugooApp] Boot error:', err);
        const stage = typeof document !== 'undefined' ? document.getElementById('app-stage') : null;
        if (stage) {
          stage.innerHTML = `<div style="margin:auto; padding:24px; text-align:center; max-width:480px;">
            <div style="font-size:48px;">🐭⚠️</div>
            <h2 style="margin:8px 0;">喚醒 Pip 時發生問題</h2>
            <p class="muted" style="word-break:break-word;">${this.escapeHtml(err && err.message ? err.message : String(err))}</p>
          </div>`;
        }
      }
    }

    _getSessionKey(profileId) {
      return `langugoo_session_${profileId}`;
    }

    _hasSessionSnapshot(profileId) {
      if (!profileId) return false;
      try {
        if (typeof sessionStorage === 'undefined' || !sessionStorage) return false;
        const raw = sessionStorage.getItem(this._getSessionKey(profileId));
        if (!raw) return false;
        const snap = JSON.parse(raw);
        return Boolean(snap && ['lobby', 'stage1', 'stage2', 'stage3'].includes(snap.view));
      } catch (_err) {
        return false;
      }
    }

    _persistSessionSnapshot(profile) {
      if (!profile) return;
      try {
        if (typeof sessionStorage === 'undefined' || !sessionStorage) return;
        if (['stage1', 'stage2', 'stage3', 'lobby'].includes(this.currentView)) {
          const payload = {
            view: this.currentView,
            savedAt: Date.now(),
            stage1: this.currentView === 'stage1' && this.stage1 && typeof this.stage1.getSessionSnapshot === 'function'
              ? this.stage1.getSessionSnapshot()
              : null,
            stage3: this.currentView === 'stage3' && this.stage3 && typeof this.stage3.getSessionSnapshot === 'function'
              ? this.stage3.getSessionSnapshot()
              : null
          };
          sessionStorage.setItem(this._getSessionKey(profile.id), JSON.stringify(payload));
        } else if (this.currentView === 'family') {
          sessionStorage.removeItem(this._getSessionKey(profile.id));
        }
      } catch (_err) {}
    }

    _restoreSessionSnapshot(profileId) {
      if (!profileId) return false;
      try {
        if (typeof sessionStorage === 'undefined' || !sessionStorage) return false;
        const raw = sessionStorage.getItem(this._getSessionKey(profileId));
        if (!raw) return false;
        const snap = JSON.parse(raw);
        if (!snap || !['lobby', 'stage1', 'stage2', 'stage3'].includes(snap.view)) return false;
        this.currentView = snap.view;
        if (snap.view === 'stage1' && snap.stage1 && this.stage1 && typeof this.stage1.restoreSessionSnapshot === 'function') {
          this.stage1.restoreSessionSnapshot(snap.stage1);
        }
        if (snap.view === 'stage3' && snap.stage3 && this.stage3 && typeof this.stage3.restoreSessionSnapshot === 'function') {
          this.stage3.restoreSessionSnapshot(snap.stage3);
        }
        return true;
      } catch (_err) {
        return false;
      }
    }

    setupViewportScaler() {
      const updateScale = () => {
        const w = global.innerWidth || 1280;
        const h = global.innerHeight || 720;
        const isMobilePortrait = w < 700 && h > w;
        const stage = document.getElementById('app-stage');
        if (stage) {
          stage.classList.toggle('mobile-portrait', isMobilePortrait);
        }
        if (isMobilePortrait) {
          document.documentElement.style.setProperty('--app-scale', '1');
        } else {
          const scale = Math.min(w / 1280, h / 720);
          document.documentElement.style.setProperty('--app-scale', scale.toFixed(4));
        }
      };
      this._updateViewportScale = updateScale;
      updateScale();
      global.addEventListener('resize', updateScale);
      global.addEventListener('orientationchange', updateScale);
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(updateScale);
        ro.observe(document.documentElement);
      }
    }

    _isTimedView() {
      return this.currentView !== 'onboarding' && this.currentView !== 'family';
    }

    _formatScreenTimeText(profile) {
      const status = global.LangugooStorage.getScreenTimeStatus(profile);
      const mins = String(Math.floor(status.usedSeconds / 60)).padStart(2, '0');
      const secs = String(status.usedSeconds % 60).padStart(2, '0');
      const limitMins = Math.floor(status.limitSeconds / 60);
      const limitSecs = String(status.limitSeconds % 60).padStart(2, '0');
      return `⏱️ 今日螢幕時間 ${mins}:${secs} / ${limitMins}:${limitSecs}`;
    }

    /**
     * Accumulate screen time using real elapsed wall-clock time (not "+1 per interval"),
     * pause while the tab is hidden, and stop counting once the daily limit is reached.
     */
    startScreenTimeTicker() {
      if (this.screenTimer) clearInterval(this.screenTimer);
      this._lastTickAt = Date.now();
      this._tickRemainderMs = 0;

      if (!this._visibilityBound && typeof document !== 'undefined') {
        this._visibilityBound = true;
        document.addEventListener('visibilitychange', () => {
          // Reset the reference point either way so hidden time is never counted.
          this._lastTickAt = Date.now();
          if (document.hidden) this.storage.save();
        });
        global.addEventListener('pagehide', () => this.storage.save());
      }

      this.screenTimer = setInterval(() => this._screenTimeTick(), 1000);
    }

    _screenTimeTick() {
      const now = Date.now();
      // Cap a single step so a suspended/sleeping device can't dump a huge delta into the counter.
      const elapsed = Math.min(Math.max(0, now - (this._lastTickAt || now)), 5000);
      this._lastTickAt = now;
      if (typeof document !== 'undefined' && document.hidden) return;

      const profile = this.getActiveProfile();
      if (!profile || !this._isTimedView()) return;

      const Storage = global.LangugooStorage;
      const today = Storage.getTodayDateStr();
      if (profile.screenTime.date !== today) {
        profile.screenTime.date = today;
        profile.screenTime.usedSecondsToday = 0;
        profile.screenTime.bonusSecondsToday = 0;
        this._tickRemainderMs = 0;
      }

      if (Storage.getScreenTimeStatus(profile).locked) {
        // Already locked: never accumulate beyond the limit. Make sure the overlay is up.
        if (!this._screenLockShown && !this.screenLockSuspended) this.render();
        return;
      }

      this._tickRemainderMs += elapsed;
      const wholeSeconds = Math.floor(this._tickRemainderMs / 1000);
      if (wholeSeconds <= 0) return;
      this._tickRemainderMs -= wholeSeconds * 1000;

      const before = Storage.getScreenTimeStatus(profile);
      const add = Math.min(wholeSeconds, before.remainingSeconds);
      profile.screenTime.usedSecondsToday = before.usedSeconds + add;

      const after = Storage.getScreenTimeStatus(profile);
      if (after.locked) {
        this.storage.save();
        this.render();
        return;
      }
      if (before.remainingSeconds > 120 && after.remainingSeconds <= 120 && this.currentView === 'lobby' && !(this.lobby && this.lobby.activeModal)) {
        this.storage.save();
        this.render();
        return;
      }
      if (profile.screenTime.usedSecondsToday % 15 === 0) {
        this.storage.save();
      }
      const timerEl = document.getElementById('footer-screen-timer');
      if (timerEl) timerEl.textContent = this._formatScreenTimeText(profile);
    }

    _isScreenLocked(profile) {
      if (!profile || !this._isTimedView()) return false;
      if (this.screenLockSuspended && this.lobby && this.lobby.activeModal === 'parent_dash') return false;
      this.screenLockSuspended = false;
      return global.LangugooStorage.getScreenTimeStatus(profile).locked;
    }

    _renderScreenLockOverlay() {
      if (!this.screenLockGate) {
        const a = 6 + Math.floor(Math.random() * 4);
        const b = 7 + Math.floor(Math.random() * 3);
        this.screenLockGate = { a, b, ans: a * b, error: '', verified: false };
      }
      const g = this.screenLockGate;
      const body = g.verified
        ? `
            <p class="muted" style="margin:0;">家長已驗證，請選擇：</p>
            <button type="button" class="btn btn-primary" data-action="screenlock-extend" data-min="15" aria-label="今日延長 15 分鐘">➕ 今日延長 15 分鐘</button>
            <button type="button" class="btn btn-soft" data-action="screenlock-open-dash" aria-label="進入家長專區調整每日上限">⚙️ 進入家長專區（調整每日上限）</button>`
        : `
            <p class="muted" style="margin:0;">家長可回答乘法問題來延長時間或調整上限：</p>
            <div style="font-size:30px; font-weight:900; color:#B45309;">${g.a} × ${g.b} = ?</div>
            <input id="screenlock-input" type="number" placeholder="輸入答案" aria-label="輸入家長乘法答案以解除鎖定"
              style="padding:10px; font-size:20px; text-align:center; border-radius:14px; border:2.5px solid #F59E0B;" />
            ${g.error ? `<div style="color:#E11D48; font-weight:800;">${this.escapeHtml(g.error)}</div>` : ''}
            <button type="button" class="btn btn-primary" data-action="screenlock-verify" aria-label="驗證家長答案">🔓 家長解鎖</button>`;
      return `
        <div class="modal-backdrop screen-lock-overlay" role="dialog" aria-modal="true" aria-label="今日螢幕時間已用完" style="z-index:100; background:rgba(15,23,42,0.88);">
          <div class="modal-card" style="max-width:480px;">
            <div class="modal-header"><h3 style="margin:0;">🌙 今天玩夠囉！</h3></div>
            <div class="modal-body col text-center">
              <div style="font-size:56px;">😴🐭</div>
              <p style="margin:0; font-weight:800;">今日螢幕時間已用完，Pip 要休息囉，明天再一起學英文吧！</p>
              ${body}
            </div>
          </div>
        </div>`;
    }

    _handleScreenLockAction(action, el) {
      const profile = this.getActiveProfile();
      if (action === 'screenlock-verify') {
        const input = document.getElementById('screenlock-input');
        const val = Number(input && input.value);
        const g = this.screenLockGate;
        if (g && input && input.value !== '' && val === g.ans) {
          global.LangugooAudio.audioSynth.playCorrect();
          g.verified = true;
        } else {
          global.LangugooAudio.audioSynth.playWrong();
          if (g) g.error = '算錯囉，請再試一次！';
        }
        this.render();
        return true;
      }
      if (action === 'screenlock-extend' && profile && this.screenLockGate && this.screenLockGate.verified) {
        const mins = Number(el && el.dataset.min) || 15;
        profile.screenTime.bonusSecondsToday = (Number(profile.screenTime.bonusSecondsToday) || 0) + mins * 60;
        this.screenLockGate = null;
        this._lastTickAt = Date.now();
        this.storage.save();
        this.showToast(`⏱️ 已延長 ${mins} 分鐘，祝學習愉快！`);
        return true;
      }
      if (action === 'screenlock-open-dash' && this.screenLockGate && this.screenLockGate.verified) {
        this.screenLockGate = null;
        this.screenLockSuspended = true;
        this.lobby.activeModal = 'parent_dash';
        this.render();
        return true;
      }
      return false;
    }

    bindGlobalEvents() {
      const root = document.getElementById('app-stage');
      if (!root) return;

      // Unlock Web Audio context on first user click
      const unlockAudio = () => {
        const s = this.storage.getState().globalSettings;
        global.LangugooAudio.audioSynth.ensureContext();
        if (s.bgmEnabled && !global.LangugooAudio.audioSynth.bgmTimer) {
          global.LangugooAudio.audioSynth.startBgm();
        }
        document.removeEventListener('pointerdown', unlockAudio);
      };
      document.addEventListener('pointerdown', unlockAudio);

      document.addEventListener('keydown', (event) => {
        if (this._screenLockShown) {
          if (event.key === 'Enter' && this.screenLockGate && !this.screenLockGate.verified) {
            this._handleScreenLockAction('screenlock-verify', null);
          }
          return;
        }
        if (this.lobby && this.lobby.activeModal === 'parent_gate' && event.key === 'Enter') {
          this.lobby.handleAction('verify-parent-gate', null, event);
          return;
        }
        if (this.lobby && this.lobby.activeModal) return;
        if (this.currentView === 'stage1' && this.stage1 && typeof this.stage1.handleKeyDown === 'function') {
          this.stage1.handleKeyDown(event);
        }
      });

      root.addEventListener('click', (event) => {
        const actionEl = event.target.closest('[data-action]');
        if (!actionEl) return;
        const action = actionEl.dataset.action;

        if (action.startsWith('screenlock-') && this._handleScreenLockAction(action, actionEl)) return;
        // While the daily limit lock is up, ignore every other action behind the overlay.
        if (this._screenLockShown) return;

        // Avoid flipping flashcard when clicking inner Speak button
        if (action === 's2-speak-word' || action === 's2-speak-sentence') {
          event.stopPropagation();
        }

        if (action === 'go-lobby') { this.currentView = 'lobby'; this.render(); return; }
        if (action === 'go-stage1') { this.stage1.mode = 'hub'; this.currentView = 'stage1'; this.render(); return; }
        if (action === 'go-stage2') { this.currentView = 'stage2'; this.render(); return; }
        if (action === 'go-stage3') { this.currentView = 'stage3'; this.render(); return; }

        if (action === 'toggle-bgm') {
          const gs = this.storage.getState().globalSettings;
          gs.bgmEnabled = !gs.bgmEnabled;
          global.LangugooAudio.audioSynth.setBgmEnabled(gs.bgmEnabled);
          this.storage.save();
          this.render();
          return;
        }
        if (action === 'switch-bgm-track') {
          const t = global.LangugooAudio.audioSynth.switchTrack();
          this.showToast(`🎵 切換背景旋律：${t.name}`);
          this.render();
          return;
        }

        if (this.lobby.handleAction(action, actionEl, event)) return;
        if (this.stage1.handleAction(action, actionEl, event)) return;
        if (this.stage2.handleAction(action, actionEl, event)) return;
        if (this.stage3.handleAction(action, actionEl, event)) return;
      });

      root.addEventListener('input', (event) => {
        if (event.target.id === 'vocab-search-input') {
          this.lobby.vocabSearch = event.target.value;
          this.render();
          const el = document.getElementById('vocab-search-input');
          if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
        }
        if (event.target.id === 'onboard-name-input') {
          this.lobby.draftName = event.target.value;
        }
      });

      root.addEventListener('change', (event) => {
        if (event.target.id === 'vocab-tier-select') {
          this.lobby.vocabTierFilter = event.target.value;
          this.render();
        }
        if (event.target.id === 'import-backup-file' && event.target.files[0]) {
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const inspected = this.storage.inspectImportPayload(reader.result);
              if (inspected.kind === 'single_profile' && inspected.conflictProfile) {
                this.lobby.pendingImport = inspected;
                this.lobby.activeModal = 'import_conflict';
              } else {
                const res = this.storage.applyImport(inspected);
                if (res.status === 'slots_full') {
                  this.showToast('⚠️ 最多僅支援 4 個兒童檔案');
                } else {
                  this.lobby.activeModal = null;
                  this.currentView = 'lobby';
                  this.showToast('✅ 備份檔匯入完成！');
                }
              }
              this.render();
            } catch (err) {
              this.showToast(`❌ 匯入失敗：${err.message}`);
            }
          };
          reader.readAsText(event.target.files[0]);
        }
        if (event.target.id === 'import-pack-file' && event.target.files[0]) {
          const reader = new FileReader();
          reader.onload = async () => {
            try {
              const res = await global.LangugooVocabDB.vocabDB.importWordPack(reader.result);
              global.LangugooAudio.audioSynth.playVictory();
              this.showToast(`📦 字庫包匯入成功！新增 ${res.added} 字、更新 ${res.updated} 字。`);
              this.render();
            } catch (err) {
              this.showToast(`❌ 字庫格式錯誤：${err.message}`);
            }
          };
          reader.readAsText(event.target.files[0]);
        }
      });
    }

    getActiveProfile() {
      return this.storage.getActiveProfile();
    }

    claimDailyActivityReward(activityKey, coins = 0, stars = 0) {
      const p = this.getActiveProfile();
      if (!p) return { granted: false, coinsAwarded: 0, starsAwarded: 0, alreadyClaimed: false };
      const res = global.LangugooStorage.claimDailyActivityReward(p, activityKey, coins, stars);
      this.storage.save();
      if (res.granted) {
        if (global.LangugooAudio && global.LangugooAudio.audioSynth) {
          global.LangugooAudio.audioSynth.playCoin();
          if (res.starsAwarded > 0 && typeof global.LangugooAudio.audioSynth.playStarFanfare === 'function') {
            global.LangugooAudio.audioSynth.playStarFanfare();
          }
        }
        const starText = res.starsAwarded > 0 ? ` +${res.starsAwarded} ⭐` : '（今日星星已滿 5/5）';
        this.showToast(`🎉 獲得今日獎勵 +${res.coinsAwarded} 🧀${starText}！`);
      } else if (res.alreadyClaimed) {
        this.showToast('✅ 今日此項目獎勵已領過囉，繼續開心免費練習吧！');
      }
      return res;
    }

    grantActivityReward(coins = 0, stars = 0, activityKey = null) {
      if (activityKey) {
        return this.claimDailyActivityReward(activityKey, coins, stars);
      }
      const p = this.getActiveProfile();
      if (!p) return null;
      const today = global.LangugooStorage.getTodayDateStr();
      if (p.economy.lastStarDate !== today) {
        p.economy.dailyStars = 0;
        p.economy.lastStarDate = today;
      }
      p.economy.coins += coins;
      p.economy.xp = (Number(p.economy.xp) || 0) + Math.max(0, Number(coins) || 0) * 2;
      p.economy.dailyStars = Math.min(5, p.economy.dailyStars + stars);
      this.storage.save();
      return { granted: true, coinsAwarded: coins, starsAwarded: stars };
    }

    showToast(msg) {
      this.toastMessage = msg;
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.toastMessage = '';
        this.render();
      }, 3400);
      this.render();
    }

    downloadJson(filename, dataObj) {
      const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      this.showToast(`📥 已下載 ${filename}`);
    }

    escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    renderHeader(profile) {
      const gs = this.storage.getState().globalSettings;
      if (!profile) {
        return `
          <header class="top-bar">
            <div class="row">
              <strong style="font-size:22px;">🐭 Langugoo</strong>
              <span class="badge-tag blue">v0.9.1</span>
              <span class="badge-tag brand-tagline">Play, Collect, Master English!</span>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-action="toggle-bgm" aria-label="開啟或靜音背景音樂">${gs.bgmEnabled ? '🎵 BGM 開' : '🔇 BGM 關'}</button>
          </header>`;
      }

      const miniPip = global.LangugooAvatar.renderPipSVG(profile.appearance, { size: 40 });
      return `
        <header class="top-bar">
          <button type="button" class="brand-chip" data-action="open-switcher" title="點擊切換兒童檔案" aria-label="切換兒童檔案或新增檔案">
            <div class="brand-chip-avatar">${miniPip}</div>
            <div>
              <div style="font-weight:900; font-size:15px;">${this.escapeHtml(profile.name)} ▾</div>
              <div class="brand-version-sub" style="font-size:11px; color:#785D46;">Langugoo v0.9.1</div>
            </div>
          </button>

          <div class="top-bar-right row" style="gap:8px; align-items:center;">
            <div class="hud-pills">
              <button type="button" class="hud-pill tier" data-action="go-stage2" aria-label="前往目前詞彙分級單字卡">${profile.flashcardProgress.currentScoreTier} 分級</button>
              <button type="button" class="hud-pill streak" data-action="open-streak-info" title="連勝與凍結護盾" aria-label="查看連勝紀錄與凍結護盾">
                <span class="flame-dance">🔥</span>${profile.streak.count}天 ｜ 🛡️${profile.streak.shields}/2
              </button>
              <button type="button" class="hud-pill stars" data-action="open-stickers" aria-label="開啟每日星星貼紙盲盒">⭐${profile.economy.dailyStars}/5</button>
              <button type="button" class="hud-pill coins" data-action="open-shop" aria-label="開啟起司金幣商店">🧀${profile.economy.coins}</button>
            </div>
            <div class="top-bar-actions row" style="gap:6px; align-items:center;">
              <button type="button" class="btn btn-soft btn-sm" data-action="toggle-bgm" aria-label="開啟或靜音背景音樂">${gs.bgmEnabled ? '🎵' : '🔇'}</button>
              <button type="button" class="btn btn-soft btn-sm" data-action="switch-bgm-track" title="切換旋律" aria-label="切換背景音樂曲目">🎶</button>
              <button type="button" class="btn btn-soft btn-sm" data-action="open-parent-gate" aria-label="開啟家長專區">⚙️ 家長</button>
            </div>
          </div>
        </header>`;
    }

    render() {
      const stage = document.getElementById('app-stage');
      if (!stage) return;
      if (this._updateViewportScale) this._updateViewportScale();

      const profile = this.getActiveProfile();
      this._persistSessionSnapshot(profile);

      let mainHtml = '';
      let activeController = this.lobby;
      if (this.currentView === 'onboarding' || (!profile && this.storage.getProfiles().length === 0)) {
        mainHtml = this.lobby.renderOnboarding();
        activeController = this.lobby;
      } else if (this.currentView === 'placement' && profile) {
        mainHtml = this.lobby.renderPlacementTest(profile);
        activeController = this.lobby;
      } else if (this.currentView === 'family' || !profile) {
        mainHtml = this.lobby.renderFamilySelector();
        activeController = this.lobby;
      } else if (this.currentView === 'stage1') {
        mainHtml = this.stage1.render();
        activeController = this.stage1;
      } else if (this.currentView === 'stage2') {
        mainHtml = this.stage2.render();
        activeController = this.stage2;
      } else if (this.currentView === 'stage3') {
        mainHtml = this.stage3.render();
        activeController = this.stage3;
      } else {
        mainHtml = this.lobby.renderLobby(profile);
        activeController = this.lobby;
      }

      const dbStats = global.LangugooVocabDB.vocabDB.getDatabaseStats({
        tier5Unlocked: profile ? profile.parentSettings.tier5Unlocked : false
      });
      const screenText = profile
        ? this._formatScreenTimeText(profile)
        : '⏱️ 等待建立小老鼠檔案';
      const screenLocked = this._isScreenLocked(profile);
      if (screenLocked && !this._screenLockShown) {
        global.LangugooAudio.audioSynth.stopBgm();
        if (global.speechSynthesis) global.speechSynthesis.cancel();
      } else if (!screenLocked && this._screenLockShown) {
        const gs = this.storage.getState().globalSettings;
        if (gs.bgmEnabled && !global.LangugooAudio.audioSynth.bgmTimer) {
          global.LangugooAudio.audioSynth.setBgmEnabled(true);
        }
      }
      this._screenLockShown = screenLocked;
      if (!screenLocked) this.screenLockGate = null;

      const pid = profile ? profile.id : 'none';
      let viewKey = `${pid}:${this.currentView}`;
      if (this.currentView === 'stage1') {
        const s1s = this.stage1.session;
        const qIdx = s1s && typeof s1s.index === 'number' ? s1s.index : 'na';
        const fin = s1s && s1s.finished ? 'fin' : 'play';
        viewKey += `:${this.stage1.mode}:${this.stage1._sessionToken || 0}:${fin}:${qIdx}`;
      }
      const prevMain = stage.querySelector('.stage-main');
      const preserveScrollTop = (prevMain && this._lastRenderedViewKey === viewKey) ? prevMain.scrollTop : 0;
      this._lastRenderedViewKey = viewKey;

      const footerVocabText = dbStats.visibleCount === dbStats.totalWords
        ? `📚 詞彙資料庫：${dbStats.visibleCount} / ${dbStats.targetTotalWords} 字（真隨機出字引擎 · Schema v6）`
        : `📚 詞彙資料庫：${dbStats.visibleCount} 字可查詢（含封存共 ${dbStats.totalWords} / ${dbStats.targetTotalWords} 字 · Schema v6）`;

      stage.innerHTML = `
        ${this.renderHeader(profile)}
        <main class="stage-main">${mainHtml}</main>
        <footer class="stage-footer">
          <span id="footer-screen-timer">${screenText}</span>
          <span class="footer-db-summary">${footerVocabText}</span>
        </footer>
        ${this.lobby.renderActiveModal(profile)}
        ${screenLocked ? this._renderScreenLockOverlay() : ''}
        ${this.toastMessage ? `<div class="toast-banner">${this.escapeHtml(this.toastMessage)}</div>` : ''}
      `;

      if (preserveScrollTop > 0) {
        const nextMain = stage.querySelector('.stage-main');
        if (nextMain) nextMain.scrollTop = preserveScrollTop;
      }

      if (activeController && typeof activeController.afterRender === 'function') {
        activeController.afterRender();
      }
    }
  }

  global.LangugooAppInstance = new LangugooApp();
  if (typeof document !== 'undefined') {
    const startApp = () => {
      if (global.LangugooAppInstance && !global.LangugooAppInstance._bootStarted) {
        global.LangugooAppInstance._bootStarted = true;
        global.LangugooAppInstance.boot();
      }
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startApp);
    } else {
      startApp();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
