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
    }

    async boot() {
      this.setupViewportScaler();
      this.bindGlobalEvents();

      const settings = this.storage.getState().globalSettings;
      global.LangugooAudio.audioSynth.setBgmEnabled(settings.bgmEnabled);
      global.LangugooAudio.audioSynth.setSfxEnabled(settings.sfxEnabled);
      global.LangugooAudio.ttsManager.setRate(settings.ttsRate);

      const shardUrls = (global.LangugooVocabDB && global.LangugooVocabDB.SHARD_URLS) || [];
      await global.LangugooVocabDB.vocabDB.init(global.LangugooVocabData.BUILTIN_PACKS, shardUrls);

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
    }

    _getSessionKey(profileId) {
      return `langugoo_session_${profileId}`;
    }

    _hasSessionSnapshot(profileId) {
      if (!profileId || typeof sessionStorage === 'undefined') return false;
      try {
        const raw = sessionStorage.getItem(this._getSessionKey(profileId));
        if (!raw) return false;
        const snap = JSON.parse(raw);
        return Boolean(snap && ['lobby', 'stage1', 'stage2', 'stage3'].includes(snap.view));
      } catch (_err) {
        return false;
      }
    }

    _persistSessionSnapshot(profile) {
      if (!profile || typeof sessionStorage === 'undefined') return;
      try {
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
      if (!profileId || typeof sessionStorage === 'undefined') return false;
      try {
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

    startScreenTimeTicker() {
      if (this.screenTimer) clearInterval(this.screenTimer);
      this.screenTimer = setInterval(() => {
        const profile = this.getActiveProfile();
        if (!profile || this.currentView === 'onboarding' || this.currentView === 'family') return;
        const today = global.LangugooStorage.getTodayDateStr();
        if (profile.screenTime.date !== today) {
          profile.screenTime.date = today;
          profile.screenTime.usedSecondsToday = 0;
        }
        profile.screenTime.usedSecondsToday += 1;
        if (profile.screenTime.usedSecondsToday % 15 === 0) {
          this.storage.save();
        }
        const timerEl = document.getElementById('footer-screen-timer');
        if (timerEl) {
          const mins = String(Math.floor(profile.screenTime.usedSecondsToday / 60)).padStart(2, '0');
          const secs = String(profile.screenTime.usedSecondsToday % 60).padStart(2, '0');
          timerEl.textContent = `⏱️ 今日螢幕時間 ${mins}:${secs} / ${profile.screenTime.dailyLimitMinutes}:00`;
        }
      }, 1000);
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
              <span class="badge-tag blue">v0.8</span>
              <span class="badge-tag">Play, Collect, Master English!</span>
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
              <div style="font-size:11px; color:#785D46;">Langugoo v0.8</div>
            </div>
          </button>

          <div class="hud-pills">
            <button type="button" class="hud-pill tier" data-action="go-stage2" aria-label="前往目前詞彙分級單字卡">${profile.flashcardProgress.currentScoreTier} 分級</button>
            <button type="button" class="hud-pill streak" data-action="open-streak-info" title="連勝與凍結護盾" aria-label="查看連勝紀錄與凍結護盾">
              <span class="flame-dance">🔥</span> ${profile.streak.count} 天 ｜ 🛡️ ${profile.streak.shields}/2
            </button>
            <button type="button" class="hud-pill stars" data-action="open-stickers" aria-label="開啟每日星星貼紙盲盒">⭐ ${profile.economy.dailyStars}/5</button>
            <button type="button" class="hud-pill coins" data-action="open-shop" aria-label="開啟起司金幣商店">🧀 ${profile.economy.coins}</button>
            <button type="button" class="btn btn-soft btn-sm" data-action="toggle-bgm" aria-label="開啟或靜音背景音樂">${gs.bgmEnabled ? '🎵' : '🔇'}</button>
            <button type="button" class="btn btn-soft btn-sm" data-action="switch-bgm-track" title="切換旋律" aria-label="切換背景音樂曲目">🎶</button>
            <button type="button" class="btn btn-soft btn-sm" data-action="open-parent-gate" aria-label="開啟家長專區">⚙️ 家長</button>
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
        ? `⏱️ 今日螢幕時間 ${String(Math.floor(profile.screenTime.usedSecondsToday / 60)).padStart(2, '0')}:${String(profile.screenTime.usedSecondsToday % 60).padStart(2, '0')} / ${profile.screenTime.dailyLimitMinutes}:00`
        : '⏱️ 等待建立小老鼠檔案';

      stage.innerHTML = `
        ${this.renderHeader(profile)}
        <main class="stage-main">${mainHtml}</main>
        <footer class="stage-footer">
          <span id="footer-screen-timer">${screenText}</span>
          <span>📚 詞彙資料庫：${dbStats.totalWords} / ${dbStats.targetTotalWords} 字（真隨機出字引擎 · Schema v6）</span>
        </footer>
        ${this.lobby.renderActiveModal(profile)}
        ${this.toastMessage ? `<div class="toast-banner">${this.escapeHtml(this.toastMessage)}</div>` : ''}
      `;

      if (activeController && typeof activeController.afterRender === 'function') {
        activeController.afterRender();
      }
    }
  }

  global.LangugooAppInstance = new LangugooApp();
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      global.LangugooAppInstance.boot();
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
