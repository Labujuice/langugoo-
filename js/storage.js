(function (global) {
  'use strict';

  const STORAGE_KEY = 'langugoo_persistent_data';
  const CURRENT_SCHEMA_VERSION = 5;
  const MAX_PROFILES = 4;
  const SM2_BOX_INTERVALS = [1, 2, 4, 7, 15]; // boxes 1..5 in days
  const VALID_TIERS = [450, 600, 750, 850, 900];

  function getTodayDateStr(now = new Date()) {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(dateStr, deltaDays) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
    return dt.toISOString().slice(0, 10);
  }

  function daysBetween(olderDateStr, newerDateStr) {
    if (!olderDateStr || !newerDateStr) return null;
    const [y1, m1, d1] = olderDateStr.split('-').map(Number);
    const [y2, m2, d2] = newerDateStr.split('-').map(Number);
    const t1 = Date.UTC(y1, m1 - 1, d1);
    const t2 = Date.UTC(y2, m2 - 1, d2);
    return Math.round((t2 - t1) / 86400000);
  }

  function generateId(prefix = 'prof') {
    const rand = Math.random().toString(36).slice(2, 8);
    return `${prefix}_${Date.now().toString(36)}_${rand}`;
  }

  function isPlainObject(val) {
    return val !== null && typeof val === 'object' && !Array.isArray(val);
  }

  /**
   * Deep-merge defaults into existing state without dropping legacy keys or overwriting saved progress.
   */
  function deepMergeDefaults(defaults, existing) {
    if (!isPlainObject(defaults)) {
      return existing !== undefined ? existing : defaults;
    }
    const base = isPlainObject(existing) ? existing : {};
    const out = { ...base };
    for (const key of Object.keys(defaults)) {
      const defVal = defaults[key];
      const curVal = base[key];
      if (curVal === undefined || curVal === null) {
        out[key] = Array.isArray(defVal)
          ? defVal.slice()
          : isPlainObject(defVal)
          ? deepMergeDefaults(defVal, {})
          : defVal;
      } else if (isPlainObject(defVal) && isPlainObject(curVal)) {
        out[key] = deepMergeDefaults(defVal, curVal);
      } else if (Array.isArray(defVal) && !Array.isArray(curVal)) {
        out[key] = defVal.slice();
      } else {
        out[key] = curVal;
      }
    }
    return out;
  }

  function createDefaultProfile(overrides = {}, todayStr = getTodayDateStr()) {
    const nowIso = new Date().toISOString();
    const defaults = {
      id: generateId('prof'),
      name: '小老鼠 Pip',
      createdAt: nowIso,
      lastActiveAt: nowIso,
      hasCustomizedInitial: false,
      appearance: {
        furColor: '#F4C98A',
        eyeStyle: 'sparkle',
        noseStyle: 'pink_round',
        whiskersStyle: 'classic',
        mouthStyle: 'smile',
        cheekStyle: 'rosy',
        tailLength: 'medium',
        equipped: {
          hat: null,
          glasses: null,
          outfit: null,
          prop: null,
          crown850: false
        }
      },
      inventory: {
        ownedItems: [],
        makeoverTickets: 0,
        stickers: [],
        scenes: {
          kitchen: [],
          forest: [],
          classroom: [],
          rooftop: []
        }
      },
      economy: {
        coins: 80,
        dailyStars: 0,
        lastStarDate: todayStr,
        blindBoxesOpened: 0
      },
      streak: {
        count: 0,
        best: 0,
        lastCompletedDate: null,
        shields: 0,
        pendingFreezeGag: false,
        lastFreezeDate: null
      },
      flashcardProgress: {
        currentScoreTier: 450,
        cards: {},
        todaySession: {
          date: todayStr,
          tier: 450,
          cardIds: [],
          completedIds: [],
          rewardClaimed: false
        },
        has850Crown: false,
        crownAwardedAt: null
      },
      tenseProgress: {
        unlockedTenses: ['present_simple', 'present_continuous'],
        stats: {
          present_simple: { played: 0, correct: 0, stars: 0 },
          present_continuous: { played: 0, correct: 0, stars: 0 },
          past_simple: { played: 0, correct: 0, stars: 0 },
          past_continuous: { played: 0, correct: 0, stars: 0 },
          past_perfect: { played: 0, correct: 0, stars: 0 },
          future_simple: { played: 0, correct: 0, stars: 0 }
        }
      },
      stage1Progress: {
        spelling: { played: 0, bestScore: 0, stars: 0 },
        memory: { played: 0, bestMoves: null, stars: 0 },
        math: { played: 0, bestScore: 0, stars: 0 },
        tracing: { played: 0, completedLetters: [] },
        battle2p: { played: 0, p1Wins: 0, p2Wins: 0 }
      },
      screenTime: {
        dailyLimitMinutes: 30,
        date: todayStr,
        usedSecondsToday: 0
      },
      parentSettings: {
        tier5Unlocked: false
      }
    };

    return deepMergeDefaults(defaults, overrides);
  }

  function createDefaultRootState(todayStr = getTodayDateStr()) {
    return {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      activeProfileId: null,
      globalSettings: {
        bgmEnabled: true,
        bgmTrack: 0,
        sfxEnabled: true,
        ttsRate: 0.9,
        ttsVoiceURI: ''
      },
      profiles: [],
      updatedAt: new Date().toISOString()
    };
  }

  function normalizeTier(tier) {
    const n = Number(tier);
    if (VALID_TIERS.includes(n)) return n;
    if (n > 0 && n < 525) return 450;
    if (n >= 525 && n < 675) return 600;
    if (n >= 675 && n < 800) return 750;
    if (n >= 800 && n < 890) return 850;
    if (n >= 890) return 900;
    return 450;
  }

  function migrateProfileToV5(rawProfile, todayStr = getTodayDateStr()) {
    if (!isPlainObject(rawProfile)) return createDefaultProfile({}, todayStr);

    const p = { ...rawProfile };

    // Legacy v1 flat fields support
    if (p.playerName && !p.name) p.name = p.playerName;
    if (typeof p.coins === 'number') {
      p.economy = p.economy || {};
      if (p.economy.coins === undefined) p.economy.coins = p.coins;
      delete p.coins;
    }
    if (typeof p.streakDays === 'number') {
      p.streak = p.streak || {};
      if (p.streak.count === undefined) p.streak.count = p.streakDays;
      delete p.streakDays;
    }
    if (isPlainObject(p.words) && (!p.flashcardProgress || !p.flashcardProgress.cards)) {
      p.flashcardProgress = p.flashcardProgress || {};
      p.flashcardProgress.cards = {};
      for (const [wordKey, boxVal] of Object.entries(p.words)) {
        const boxNum = Math.max(1, Math.min(5, Number(boxVal) || 1));
        const wid = wordKey.startsWith('w_') ? wordKey : `w_450_${wordKey.toLowerCase()}`;
        p.flashcardProgress.cards[wid] = {
          box: boxNum,
          ease: 2.5,
          reps: boxNum,
          intervalDays: SM2_BOX_INTERVALS[boxNum - 1],
          nextReviewDate: todayStr,
          lastReviewedAt: null,
          correctCount: boxNum,
          wrongCount: 0
        };
      }
      delete p.words;
    }

    const hydrated = createDefaultProfile(p, todayStr);
    hydrated.flashcardProgress.currentScoreTier = normalizeTier(
      hydrated.flashcardProgress.currentScoreTier
    );
    hydrated.streak.shields = Math.max(0, Math.min(2, Number(hydrated.streak.shields) || 0));
    hydrated.economy.dailyStars = Math.max(0, Math.min(5, Number(hydrated.economy.dailyStars) || 0));

    // Reset daily stars if date rolled over
    if (hydrated.economy.lastStarDate !== todayStr) {
      hydrated.economy.dailyStars = 0;
      hydrated.economy.lastStarDate = todayStr;
    }
    if (hydrated.screenTime.date !== todayStr) {
      hydrated.screenTime.usedSecondsToday = 0;
      hydrated.screenTime.date = todayStr;
    }

    return hydrated;
  }

  /**
   * Progressive Migration Pipeline: v1 -> v2 -> v3 -> v4 -> v5
   */
  function migrateToV5(rawData, todayStr = getTodayDateStr()) {
    if (!isPlainObject(rawData)) {
      return createDefaultRootState(todayStr);
    }

    let working = { ...rawData };
    let ver = Number(working.schemaVersion || working.version || 1);

    // Step v1 -> v2: wrap flat single-user object into profiles[]
    if (ver < 2 || (!Array.isArray(working.profiles) && (working.name || working.playerName || working.coins !== undefined || working.words))) {
      const legacyProfile = migrateProfileToV5(working, todayStr);
      working = {
        schemaVersion: 2,
        activeProfileId: legacyProfile.id,
        profiles: [legacyProfile]
      };
      ver = 2;
    }

    // Step v2 -> v3: globalSettings + scenes/shields
    if (ver < 3) {
      working.globalSettings = working.globalSettings || {};
      working.schemaVersion = 3;
      ver = 3;
    }

    // Step v3 -> v4: stage1/tenseProgress/screenTime
    if (ver < 4) {
      working.schemaVersion = 4;
      ver = 4;
    }

    // Step v4 -> v5: 450-850 tier normalization, 850 crown, tier5 lock, makeoverTickets
    const base = createDefaultRootState(todayStr);
    const merged = deepMergeDefaults(base, working);
    merged.schemaVersion = CURRENT_SCHEMA_VERSION;

    const rawProfiles = Array.isArray(working.profiles) ? working.profiles : [];
    merged.profiles = rawProfiles.slice(0, MAX_PROFILES).map((rp) => migrateProfileToV5(rp, todayStr));

    if (merged.profiles.length > 0) {
      const hasActive = merged.profiles.some((p) => p.id === merged.activeProfileId);
      if (!hasActive) {
        merged.activeProfileId = merged.profiles[0].id;
      }
    } else {
      merged.activeProfileId = null;
    }

    merged.updatedAt = new Date().toISOString();
    return merged;
  }

  /**
   * Reconcile streak when opening a child's profile on a given day.
   * Consumes freeze shield on missed day(s) and arms the shivering gag animation.
   */
  function reconcileStreakOnOpen(profile, todayStr = getTodayDateStr()) {
    if (!profile || !profile.streak) return { event: 'none' };
    const last = profile.streak.lastCompletedDate;
    if (!last || profile.streak.count <= 0) {
      return { event: 'none' };
    }
    const diff = daysBetween(last, todayStr);
    if (diff === null || diff <= 1) {
      return { event: 'intact', streak: profile.streak.count };
    }

    // Missed >= 1 full day
    if (profile.streak.shields > 0) {
      profile.streak.shields -= 1;
      profile.streak.pendingFreezeGag = true;
      profile.streak.lastFreezeDate = todayStr;
      // Bridge lastCompletedDate to yesterday so today's play continues the streak
      profile.streak.lastCompletedDate = addDays(todayStr, -1);
      return {
        event: 'shield_consumed',
        remainingShields: profile.streak.shields,
        preservedStreak: profile.streak.count
      };
    }

    const lostStreak = profile.streak.count;
    profile.streak.count = 0;
    return {
      event: 'streak_lost',
      lostStreak
    };
  }

  /**
   * Record daily completion (e.g., finishing 10 flashcards or daily milestone).
   * Awards +1 Freeze Shield every 8 consecutive days (max 2).
   */
  function recordDailyCompletion(profile, todayStr = getTodayDateStr()) {
    if (!profile || !profile.streak) return { incremented: false, awardedShield: false };
    if (profile.streak.lastCompletedDate === todayStr) {
      return { incremented: false, awardedShield: false, streak: profile.streak.count };
    }
    profile.streak.count += 1;
    profile.streak.best = Math.max(profile.streak.best, profile.streak.count);
    profile.streak.lastCompletedDate = todayStr;

    let awardedShield = false;
    if (profile.streak.count > 0 && profile.streak.count % 8 === 0 && profile.streak.shields < 2) {
      profile.streak.shields += 1;
      awardedShield = true;
    }

    return {
      incremented: true,
      awardedShield,
      streak: profile.streak.count,
      shields: profile.streak.shields
    };
  }

  /**
   * SM-2 simplified box update + interval calculation.
   */
  function updateCardSM2(cardRecord, remembered, todayStr = getTodayDateStr()) {
    const prev = cardRecord || {
      box: 1,
      ease: 2.5,
      reps: 0,
      intervalDays: 1,
      nextReviewDate: todayStr,
      lastReviewedAt: null,
      correctCount: 0,
      wrongCount: 0
    };

    const next = { ...prev, lastReviewedAt: new Date().toISOString() };
    if (remembered) {
      next.box = Math.min(5, (Number(prev.box) || 1) + 1);
      next.reps = (Number(prev.reps) || 0) + 1;
      next.correctCount = (Number(prev.correctCount) || 0) + 1;
      next.ease = Math.min(3.0, Number((Number(prev.ease || 2.5) + 0.08).toFixed(2)));
      next.intervalDays = SM2_BOX_INTERVALS[next.box - 1];
      next.nextReviewDate = addDays(todayStr, next.intervalDays);
    } else {
      next.box = 1;
      next.reps = 0;
      next.wrongCount = (Number(prev.wrongCount) || 0) + 1;
      next.ease = Math.max(1.3, Number((Number(prev.ease || 2.5) - 0.2).toFixed(2)));
      next.intervalDays = 1;
      next.nextReviewDate = todayStr; // keep due for immediate reinforcement
    }
    return next;
  }

  class StorageManager {
    constructor(backend = null) {
      this.backend = backend || (typeof global.localStorage !== 'undefined' ? global.localStorage : createMemoryStorage());
      this.state = this.load();
    }

    load(todayStr = getTodayDateStr()) {
      try {
        const rawStr = this.backend.getItem(STORAGE_KEY);
        if (!rawStr) {
          const initial = createDefaultRootState(todayStr);
          this.state = initial;
          return initial;
        }
        const parsed = JSON.parse(rawStr);
        const migrated = migrateToV5(parsed, todayStr);
        this.state = migrated;
        this.save();
        return migrated;
      } catch (err) {
        console.warn('[StorageManager] Corrupt JSON encountered; preserving backup key if any.', err);
        const initial = createDefaultRootState(todayStr);
        this.state = initial;
        return initial;
      }
    }

    save() {
      this.state.schemaVersion = CURRENT_SCHEMA_VERSION;
      this.state.updatedAt = new Date().toISOString();
      this.backend.setItem(STORAGE_KEY, JSON.stringify(this.state));
      return this.state;
    }

    getState() {
      return this.state;
    }

    getProfiles() {
      return this.state.profiles;
    }

    getActiveProfile() {
      if (!this.state.activeProfileId) return null;
      return this.state.profiles.find((p) => p.id === this.state.activeProfileId) || null;
    }

    setActiveProfile(profileId, todayStr = getTodayDateStr()) {
      const prof = this.state.profiles.find((p) => p.id === profileId);
      if (!prof) return null;
      this.state.activeProfileId = prof.id;
      prof.lastActiveAt = new Date().toISOString();
      const streakStatus = reconcileStreakOnOpen(prof, todayStr);
      this.save();
      return { profile: prof, streakStatus };
    }

    createProfile(name, appearanceOverrides = {}) {
      if (this.state.profiles.length >= MAX_PROFILES) {
        throw new Error(`最多只能建立 ${MAX_PROFILES} 個獨立檔案`);
      }
      const cleanName = String(name || '').trim().slice(0, 16) || `小老鼠 ${this.state.profiles.length + 1}`;
      const prof = createDefaultProfile({
        name: cleanName,
        hasCustomizedInitial: true,
        appearance: appearanceOverrides
      });
      this.state.profiles.push(prof);
      this.state.activeProfileId = prof.id;
      this.save();
      return prof;
    }

    deleteProfile(profileId) {
      const idx = this.state.profiles.findIndex((p) => p.id === profileId);
      if (idx === -1) return false;
      this.state.profiles.splice(idx, 1);
      if (this.state.activeProfileId === profileId) {
        this.state.activeProfileId = this.state.profiles[0] ? this.state.profiles[0].id : null;
      }
      this.save();
      return true;
    }

    exportSingleProfile(profileId, todayStr = getTodayDateStr()) {
      const prof = this.state.profiles.find((p) => p.id === profileId);
      if (!prof) return null;
      const safeName = (prof.name || 'pip').replace(/[^\p{L}\p{N}_-]+/gu, '_');
      const compactDate = todayStr.replace(/-/g, '');
      return {
        filename: `langugoo_profile_${safeName}_${compactDate}.json`,
        payload: {
          app: 'langugoo',
          exportType: 'single_profile',
          schemaVersion: CURRENT_SCHEMA_VERSION,
          exportedAt: new Date().toISOString(),
          profile: JSON.parse(JSON.stringify(prof))
        }
      };
    }

    exportFullBackup(todayStr = getTodayDateStr()) {
      const compactDate = todayStr.replace(/-/g, '');
      return {
        filename: `langugoo_full_backup_${compactDate}.json`,
        payload: {
          app: 'langugoo',
          exportType: 'full_backup',
          schemaVersion: CURRENT_SCHEMA_VERSION,
          exportedAt: new Date().toISOString(),
          data: JSON.parse(JSON.stringify(this.state))
        }
      };
    }

    inspectImportPayload(rawJson, todayStr = getTodayDateStr()) {
      const parsed = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
      if (!isPlainObject(parsed)) {
        throw new Error('無效的 JSON 備份檔案格式');
      }

      if (parsed.exportType === 'single_profile' && isPlainObject(parsed.profile)) {
        const migratedProf = migrateProfileToV5(parsed.profile, todayStr);
        const existing = this.state.profiles.find((p) => p.id === migratedProf.id);
        return {
          kind: 'single_profile',
          profile: migratedProf,
          conflictProfile: existing || null,
          slotsRemaining: MAX_PROFILES - this.state.profiles.length
        };
      }

      const rawFull = parsed.exportType === 'full_backup' && isPlainObject(parsed.data) ? parsed.data : parsed;
      if (Array.isArray(rawFull.profiles) || rawFull.schemaVersion || rawFull.version || rawFull.playerName) {
        const migratedFull = migrateToV5(rawFull, todayStr);
        const conflicts = migratedFull.profiles.filter((mp) =>
          this.state.profiles.some((ep) => ep.id === mp.id)
        );
        return {
          kind: 'full_backup',
          data: migratedFull,
          conflicts,
          incomingCount: migratedFull.profiles.length
        };
      }

      throw new Error('無法辨識的 Langugoo 備份格式');
    }

    applyImport(inspected, options = {}) {
      if (!inspected) throw new Error('Missing inspected payload');

      if (inspected.kind === 'single_profile') {
        const mode = options.mode || (inspected.conflictProfile ? 'overwrite' : 'save_as_new');
        const incoming = JSON.parse(JSON.stringify(inspected.profile));

        if (mode === 'overwrite') {
          const targetId = options.replaceProfileId || incoming.id;
          const idx = this.state.profiles.findIndex((p) => p.id === targetId);
          if (idx !== -1) {
            this.state.profiles[idx] = incoming;
            this.state.activeProfileId = incoming.id;
            this.save();
            return { status: 'overwritten', profile: incoming };
          }
        }

        if (this.state.profiles.length >= MAX_PROFILES) {
          return { status: 'slots_full', maxProfiles: MAX_PROFILES };
        }

        if (this.state.profiles.some((p) => p.id === incoming.id)) {
          incoming.id = generateId('prof');
          incoming.name = `${incoming.name} (匯入)`.slice(0, 16);
        }
        this.state.profiles.push(incoming);
        this.state.activeProfileId = incoming.id;
        this.save();
        return { status: 'added', profile: incoming };
      }

      if (inspected.kind === 'full_backup') {
        const mode = options.mode || 'replace_all';
        if (mode === 'replace_all') {
          this.state = inspected.data;
          this.save();
          return { status: 'replaced_all', count: this.state.profiles.length };
        }

        // Merge profiles keeping existing non-conflicting ones up to MAX_PROFILES
        let importedCount = 0;
        for (const inc of inspected.data.profiles) {
          const idx = this.state.profiles.findIndex((p) => p.id === inc.id);
          if (idx !== -1 && mode === 'overwrite_matching') {
            this.state.profiles[idx] = inc;
            importedCount++;
          } else if (this.state.profiles.length < MAX_PROFILES) {
            const copy = { ...inc };
            if (idx !== -1) copy.id = generateId('prof');
            this.state.profiles.push(copy);
            importedCount++;
          }
        }
        if (!this.state.activeProfileId && this.state.profiles[0]) {
          this.state.activeProfileId = this.state.profiles[0].id;
        }
        this.save();
        return { status: 'merged', count: importedCount };
      }

      throw new Error('Unknown import kind');
    }
  }

  function createMemoryStorage() {
    const map = new Map();
    return {
      getItem: (k) => (map.has(k) ? map.get(k) : null),
      setItem: (k, v) => map.set(k, String(v)),
      removeItem: (k) => map.delete(k)
    };
  }

  const exported = {
    STORAGE_KEY,
    CURRENT_SCHEMA_VERSION,
    MAX_PROFILES,
    SM2_BOX_INTERVALS,
    VALID_TIERS,
    getTodayDateStr,
    addDays,
    daysBetween,
    deepMergeDefaults,
    createDefaultProfile,
    createDefaultRootState,
    migrateProfileToV5,
    migrateToV5,
    reconcileStreakOnOpen,
    recordDailyCompletion,
    updateCardSM2,
    StorageManager,
    createMemoryStorage
  };

  global.LangugooStorage = exported;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
