(function (global) {
  'use strict';

  const STORAGE_KEY = 'langugoo_persistent_data';
  const CURRENT_SCHEMA_VERSION = 6;
  const MAX_PROFILES = 4;
  const SM2_BOX_INTERVALS = [1, 2, 4, 7, 15]; // boxes 1..5 in days
  const VALID_TIERS = [450, 600, 750, 850, 900];
  const LEARNING_BOX_THRESHOLD = 2;
  const MASTERY_BOX_THRESHOLD = 3;
  const TIER_UNLOCK_MASTERY_PCT = 60;
  const DAILY_REWARD_KEYS = [
    'stage1_spelling',
    'stage1_memory',
    'stage1_math',
    'stage1_tracing',
    'stage1_battle2p',
    'stage1_listening',
    'stage2_flashcards',
    'stage3_tenses'
  ];
  const CONSUMABLE_LIMITS = {
    freeze_ticket: 3,
    hint_ticket: 10,
    reroll_ticket: 10,
    blindbox_ticket: 10
  };
  const ALL_TENSES = [
    'present_simple',
    'present_continuous',
    'past_simple',
    'future_simple',
    'past_continuous',
    'past_perfect'
  ];

  function createDefaultDailyRewards(todayStr = getTodayDateStr()) {
    const claimed = {};
    for (const key of DAILY_REWARD_KEYS) {
      claimed[key] = false;
    }
    return {
      date: todayStr,
      claimed
    };
  }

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
      ageGroup: 'senior',
      createdAt: nowIso,
      lastActiveAt: nowIso,
      hasCustomizedInitial: false,
      placementCompleted: false,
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
        },
        buddyEquipped: {
          leo: null,
          ollie: null,
          benny: null,
          bella: null
        }
      },
      inventory: {
        ownedItems: [],
        makeoverTickets: 0,
        consumables: {
          freeze_ticket: 0,
          hint_ticket: 0,
          reroll_ticket: 0,
          blindbox_ticket: 0
        },
        activeSceneDecors: {
          kitchen: [],
          forest: [],
          classroom: [],
          rooftop: []
        },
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
        blindBoxesOpened: 0,
        xp: 0,
        comboBest: 0,
        dailyRewards: createDefaultDailyRewards(todayStr)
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
        unlockedTiers: [450],
        cards: {},
        mistakeIds: [],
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
        unlockedTenses: ['present_simple'],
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
        listening: { played: 0, bestScore: 0, stars: 0 },
        memory: { played: 0, bestMoves: null, stars: 0 },
        math: { played: 0, bestScore: 0, stars: 0 },
        tracing: { played: 0, completedLetters: [] },
        battle2p: { played: 0, p1Wins: 0, p2Wins: 0 }
      },
      analytics: {
        dailyHistory: {}
      },
      screenTime: {
        dailyLimitMinutes: 30,
        date: todayStr,
        usedSecondsToday: 0,
        bonusSecondsToday: 0
      },
      parentSettings: {
        tier5Unlocked: false,
        unlockAllTenses: false
      }
    };

    const merged = deepMergeDefaults(defaults, overrides);
    merged.ageGroup = merged.ageGroup === 'junior' ? 'junior' : 'senior';
    merged.tenseProgress.unlockedTenses = getUnlockedTensesForProfile(merged);
    return merged;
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

  function migrateProfileToV6(rawProfile, todayStr = getTodayDateStr()) {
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

    if (
      p.placementCompleted === undefined &&
      isPlainObject(p.flashcardProgress) &&
      typeof p.flashcardProgress.placementCompleted === 'boolean'
    ) {
      p.placementCompleted = p.flashcardProgress.placementCompleted;
    }

    const hadDailyRewards = Boolean(isPlainObject(p.economy) && isPlainObject(p.economy.dailyRewards));
    const hadUnlockedTiers = Boolean(
      isPlainObject(p.flashcardProgress) && Array.isArray(p.flashcardProgress.unlockedTiers)
    );

    const hydrated = createDefaultProfile(p, todayStr);
    hydrated.placementCompleted = Boolean(hydrated.placementCompleted);
    hydrated.flashcardProgress.currentScoreTier = normalizeTier(
      hydrated.flashcardProgress.currentScoreTier
    );

    const unlockedSet = new Set([450]);
    for (const t of hydrated.flashcardProgress.unlockedTiers || []) {
      const nt = Number(t);
      if ([450, 600, 750, 850].includes(nt)) unlockedSet.add(nt);
    }
    if (!hadUnlockedTiers && [600, 750, 850].includes(hydrated.flashcardProgress.currentScoreTier)) {
      unlockedSet.add(hydrated.flashcardProgress.currentScoreTier);
    }
    hydrated.flashcardProgress.unlockedTiers = Array.from(unlockedSet).sort((a, b) => a - b);

    hydrated.flashcardProgress.mistakeIds = Array.from(
      new Set((hydrated.flashcardProgress.mistakeIds || []).filter((id) => typeof id === 'string' && id.length > 0))
    );

    hydrated.streak.shields = Math.max(0, Math.min(2, Number(hydrated.streak.shields) || 0));
    hydrated.economy.dailyStars = Math.max(0, Math.min(5, Number(hydrated.economy.dailyStars) || 0));
    hydrated.economy.xp = Math.max(0, Number(hydrated.economy.xp) || 0);
    hydrated.economy.comboBest = Math.max(0, Number(hydrated.economy.comboBest) || 0);

    // Carry over same-day v5 stage2 claim so v5->v6 upgrade doesn't double-reward today
    if (
      !hadDailyRewards &&
      hydrated.flashcardProgress.todaySession &&
      hydrated.flashcardProgress.todaySession.date === todayStr &&
      hydrated.flashcardProgress.todaySession.rewardClaimed === true
    ) {
      hydrated.economy.dailyRewards.claimed.stage2_flashcards = true;
    }

    hydrated.ageGroup = hydrated.ageGroup === 'junior' ? 'junior' : 'senior';
    if (!isPlainObject(hydrated.parentSettings)) {
      hydrated.parentSettings = { tier5Unlocked: false, unlockAllTenses: false };
    } else {
      hydrated.parentSettings.tier5Unlocked = Boolean(hydrated.parentSettings.tier5Unlocked);
      hydrated.parentSettings.unlockAllTenses = Boolean(hydrated.parentSettings.unlockAllTenses);
    }

    ensureAnalytics(hydrated, todayStr);
    hydrated.tenseProgress.unlockedTenses = getUnlockedTensesForProfile(hydrated);

    // Reset daily stars, daily rewards, and screen time if date rolled over
    if (hydrated.economy.lastStarDate !== todayStr) {
      hydrated.economy.dailyStars = 0;
      hydrated.economy.lastStarDate = todayStr;
    }
    ensureDailyRewards(hydrated, todayStr);
    if (hydrated.screenTime.date !== todayStr) {
      hydrated.screenTime.usedSecondsToday = 0;
      hydrated.screenTime.bonusSecondsToday = 0;
      hydrated.screenTime.date = todayStr;
    }

    reconcileStickerInventory(hydrated);
    reconcileConsumablesAndDecors(hydrated);

    return hydrated;
  }

  function reconcileConsumablesAndDecors(profile) {
    if (!isPlainObject(profile)) return profile;
    if (!isPlainObject(profile.inventory)) profile.inventory = {};
    if (!isPlainObject(profile.inventory.consumables)) {
      profile.inventory.consumables = { freeze_ticket: 0, hint_ticket: 0, reroll_ticket: 0, blindbox_ticket: 0 };
    }
    for (const [key, maxCap] of Object.entries(CONSUMABLE_LIMITS)) {
      const val = Math.max(0, Math.floor(Number(profile.inventory.consumables[key]) || 0));
      profile.inventory.consumables[key] = Math.min(maxCap, val);
    }
    if (!isPlainObject(profile.inventory.activeSceneDecors)) {
      profile.inventory.activeSceneDecors = { kitchen: [], forest: [], classroom: [], rooftop: [] };
    }
    for (const sc of ['kitchen', 'forest', 'classroom', 'rooftop']) {
      if (!Array.isArray(profile.inventory.activeSceneDecors[sc])) {
        profile.inventory.activeSceneDecors[sc] = [];
      }
    }
    if (!isPlainObject(profile.appearance)) profile.appearance = {};
    if (!isPlainObject(profile.appearance.buddyEquipped)) {
      profile.appearance.buddyEquipped = { leo: null, ollie: null, benny: null, bella: null };
    }
    return profile;
  }

  function getConsumableCount(profile, key) {
    if (!profile || !profile.inventory || !isPlainObject(profile.inventory.consumables)) return 0;
    return Math.max(0, Math.floor(Number(profile.inventory.consumables[key]) || 0));
  }

  function addConsumable(profile, key, delta = 1) {
    if (!profile || !Object.prototype.hasOwnProperty.call(CONSUMABLE_LIMITS, key)) {
      return { ok: false, reason: 'unknown_consumable', count: 0, max: 0 };
    }
    reconcileConsumablesAndDecors(profile);
    const maxCap = CONSUMABLE_LIMITS[key];
    const cur = getConsumableCount(profile, key);
    if (cur >= maxCap && delta > 0) {
      return { ok: false, reason: 'at_limit', count: cur, max: maxCap };
    }
    const next = Math.max(0, Math.min(maxCap, cur + Math.floor(Number(delta) || 0)));
    profile.inventory.consumables[key] = next;
    return { ok: true, count: next, max: maxCap };
  }

  function useConsumable(profile, key) {
    if (!profile || !Object.prototype.hasOwnProperty.call(CONSUMABLE_LIMITS, key)) {
      return { ok: false, count: 0 };
    }
    reconcileConsumablesAndDecors(profile);
    const cur = getConsumableCount(profile, key);
    if (cur <= 0) return { ok: false, count: 0 };
    profile.inventory.consumables[key] = cur - 1;
    return { ok: true, count: cur - 1 };
  }

  /**
   * Shared-pool sticker inventory helpers.
   * owned[stickerId] = total copies owned (counted from inventory.stickers array for backward compatibility).
   * placed[stickerId] = total copies placed across all scenes.
   * available = owned - placed.
   */
  function getStickerOwnedMap(profile) {
    const map = {};
    const list = (profile && profile.inventory && Array.isArray(profile.inventory.stickers))
      ? profile.inventory.stickers
      : [];
    for (const id of list) {
      if (typeof id !== 'string' || !id) continue;
      map[id] = (map[id] || 0) + 1;
    }
    return map;
  }

  function getStickerPlacedMap(profile) {
    const map = {};
    const scenes = (profile && profile.inventory && isPlainObject(profile.inventory.scenes))
      ? profile.inventory.scenes
      : {};
    for (const sceneKey of Object.keys(scenes)) {
      const items = Array.isArray(scenes[sceneKey]) ? scenes[sceneKey] : [];
      for (const item of items) {
        if (!item || typeof item.stickerId !== 'string' || !item.stickerId) continue;
        map[item.stickerId] = (map[item.stickerId] || 0) + 1;
      }
    }
    return map;
  }

  function getStickerAvailability(profile, stickerId) {
    if (!stickerId) return { owned: 0, placed: 0, available: 0 };
    const ownedMap = getStickerOwnedMap(profile);
    const placedMap = getStickerPlacedMap(profile);
    const owned = ownedMap[stickerId] || 0;
    const placed = placedMap[stickerId] || 0;
    return { owned, placed, available: Math.max(0, owned - placed) };
  }

  /**
   * Grandfather migration: if legacy saves already placed more stickers than owned,
   * top up inventory.stickers so placed layouts are never stripped.
   */
  function reconcileStickerInventory(profile) {
    if (!isPlainObject(profile)) return profile;
    if (!isPlainObject(profile.inventory)) {
      profile.inventory = { ownedItems: [], makeoverTickets: 0, stickers: [], scenes: {} };
    }
    if (!Array.isArray(profile.inventory.stickers)) {
      profile.inventory.stickers = [];
    }
    if (!isPlainObject(profile.inventory.scenes)) {
      profile.inventory.scenes = { kitchen: [], forest: [], classroom: [], rooftop: [] };
    }
    const ownedMap = getStickerOwnedMap(profile);
    const placedMap = getStickerPlacedMap(profile);
    for (const [stickerId, placedCount] of Object.entries(placedMap)) {
      const ownedCount = ownedMap[stickerId] || 0;
      const deficit = placedCount - ownedCount;
      for (let i = 0; i < deficit; i++) {
        profile.inventory.stickers.push(stickerId);
      }
    }
    return profile;
  }

  function placeStickerInScene(profile, sceneId, stickerId, x, y, scale = 1) {
    const stats = getStickerAvailability(profile, stickerId);
    if (stats.owned <= 0) return { ok: false, reason: 'not_owned', ...stats };
    if (stats.available <= 0) return { ok: false, reason: 'depleted', ...stats };
    if (!Number.isFinite(Number(x)) || !Number.isFinite(Number(y))) {
      return { ok: false, reason: 'invalid_coords', ...stats };
    }
    const safeScale = Number.isFinite(Number(scale)) && Number(scale) > 0 ? Number(scale) : 1;
    if (!isPlainObject(profile.inventory.scenes)) {
      profile.inventory.scenes = { kitchen: [], forest: [], classroom: [], rooftop: [] };
    }
    const list = Array.isArray(profile.inventory.scenes[sceneId]) ? profile.inventory.scenes[sceneId] : [];
    const entry = {
      uid: `st_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      stickerId,
      x: Math.round(Math.max(8, Math.min(92, Number(x)))),
      y: Math.round(Math.max(10, Math.min(90, Number(y)))),
      scale: safeScale
    };
    list.push(entry);
    profile.inventory.scenes[sceneId] = list;
    return { ok: true, entry, ...getStickerAvailability(profile, stickerId) };
  }

  function removeStickerFromScene(profile, sceneId, uid) {
    if (!profile || !profile.inventory || !isPlainObject(profile.inventory.scenes)) return { ok: false };
    const list = Array.isArray(profile.inventory.scenes[sceneId]) ? profile.inventory.scenes[sceneId] : [];
    const target = list.find((s) => s.uid === uid);
    if (!target) return { ok: false };
    profile.inventory.scenes[sceneId] = list.filter((s) => s.uid !== uid);
    return { ok: true, removed: target, ...getStickerAvailability(profile, target.stickerId) };
  }

  /**
   * Progressive Migration Pipeline: v1 -> v2 -> v3 -> v4 -> v5 -> v6
   */
  function migrateToV6(rawData, todayStr = getTodayDateStr()) {
    if (!isPlainObject(rawData)) {
      return createDefaultRootState(todayStr);
    }

    let working = { ...rawData };
    let ver = Number(working.schemaVersion || working.version || 1);

    // Step v1 -> v2: wrap flat single-user object into profiles[]
    if (ver < 2 || (!Array.isArray(working.profiles) && (working.name || working.playerName || working.coins !== undefined || working.words))) {
      const legacyProfile = migrateProfileToV6(working, todayStr);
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

    // Step v4 -> v5 -> v6: tier normalization, dailyRewards, xp/comboBest, unlockedTiers, mistakeIds, placementCompleted
    const base = createDefaultRootState(todayStr);
    const merged = deepMergeDefaults(base, working);
    merged.schemaVersion = CURRENT_SCHEMA_VERSION;

    const rawProfiles = Array.isArray(working.profiles) ? working.profiles : [];
    merged.profiles = rawProfiles.slice(0, MAX_PROFILES).map((rp) => migrateProfileToV6(rp, todayStr));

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

  // Backwards-compatible aliases
  const migrateProfileToV5 = migrateProfileToV6;
  const migrateToV5 = migrateToV6;

  /**
   * Ensure profile.economy.dailyRewards exists and resets cleanly whenever date != todayStr.
   */
  function ensureDailyRewards(profile, todayStr = getTodayDateStr()) {
    if (!isPlainObject(profile)) return null;
    if (!isPlainObject(profile.economy)) {
      profile.economy = {
        coins: 80,
        dailyStars: 0,
        lastStarDate: todayStr,
        blindBoxesOpened: 0,
        xp: 0,
        comboBest: 0,
        dailyRewards: createDefaultDailyRewards(todayStr)
      };
    }
    if (profile.economy.lastStarDate !== todayStr) {
      profile.economy.dailyStars = 0;
      profile.economy.lastStarDate = todayStr;
    }
    if (!isPlainObject(profile.economy.dailyRewards) || profile.economy.dailyRewards.date !== todayStr) {
      profile.economy.dailyRewards = createDefaultDailyRewards(todayStr);
    } else {
      if (!isPlainObject(profile.economy.dailyRewards.claimed)) {
        profile.economy.dailyRewards.claimed = createDefaultDailyRewards(todayStr).claimed;
      } else {
        for (const key of DAILY_REWARD_KEYS) {
          if (typeof profile.economy.dailyRewards.claimed[key] !== 'boolean') {
            profile.economy.dailyRewards.claimed[key] = Boolean(profile.economy.dailyRewards.claimed[key]);
          }
        }
      }
    }
    return profile.economy.dailyRewards;
  }

  /**
   * Check whether a daily activity reward is still available for todayStr.
   */
  function isDailyRewardAvailable(profile, activityKey, todayStr = getTodayDateStr()) {
    if (!isPlainObject(profile) || !activityKey) return false;
    const dr = ensureDailyRewards(profile, todayStr);
    if (!dr || !isPlainObject(dr.claimed)) return false;
    return !Boolean(dr.claimed[activityKey]);
  }

  /**
   * Grant once-per-day activity reward (coins, dailyStars capped at 5, xp = coins * 2).
   * Subsequent plays on the same day do NOT grant coins/stars and return alreadyClaimed: true.
   */
  function claimDailyActivityReward(profile, activityKey, coins = 0, stars = 0, todayStr = getTodayDateStr()) {
    if (!isPlainObject(profile) || !activityKey) {
      return { granted: false, coinsAwarded: 0, starsAwarded: 0, alreadyClaimed: false };
    }
    const dr = ensureDailyRewards(profile, todayStr);
    if (!dr.claimed[activityKey]) {
      dr.claimed[activityKey] = true;
      const coinAmt = Math.max(0, Number(coins) || 0);
      const starAmt = Math.max(0, Number(stars) || 0);
      const xpAmt = coinAmt * 2;

      profile.economy.coins = (Number(profile.economy.coins) || 0) + coinAmt;
      profile.economy.xp = (Number(profile.economy.xp) || 0) + xpAmt;

      const prevStars = Math.max(0, Math.min(5, Number(profile.economy.dailyStars) || 0));
      const nextStars = Math.min(5, prevStars + starAmt);
      profile.economy.dailyStars = nextStars;
      profile.economy.lastStarDate = todayStr;

      return {
        granted: true,
        coinsAwarded: coinAmt,
        starsAwarded: nextStars - prevStars,
        xpAwarded: xpAmt
      };
    }

    return {
      granted: false,
      coinsAwarded: 0,
      starsAwarded: 0,
      alreadyClaimed: true
    };
  }

  /**
   * Mastery status helpers:
   * - box >= 2 => learning
   * - box >= 3 => mastered (requires repeated verified recall, NOT 1-click self-eval)
   */
  function isWordLearning(cardRecord) {
    return Boolean(cardRecord && Number(cardRecord.box) >= LEARNING_BOX_THRESHOLD);
  }

  function isWordMastered(cardRecord) {
    return Boolean(cardRecord && Number(cardRecord.box) >= MASTERY_BOX_THRESHOLD);
  }

  function getWordMasteryStatus(cardRecord) {
    if (!cardRecord) return 'new';
    const box = Number(cardRecord.box) || 0;
    if (box >= MASTERY_BOX_THRESHOLD) return 'mastered';
    if (box >= LEARNING_BOX_THRESHOLD) return 'learning';
    return 'new';
  }

  function readMasteryPct(tierMasteryMap, tierKey) {
    if (!tierMasteryMap) return 0;
    const val = tierMasteryMap[tierKey] !== undefined ? tierMasteryMap[tierKey] : tierMasteryMap[String(tierKey)];
    if (typeof val === 'number') return val;
    if (isPlainObject(val) && typeof val.pct === 'number') return val.pct;
    return 0;
  }

  /**
   * Tier Progression Gate:
   * - 450 is always unlocked.
   * - 900 requires profile.parentSettings.tier5Unlocked === true.
   * - Tiers in profile.flashcardProgress.unlockedTiers are unlocked (e.g. Placement Test or prior graduation).
   * - Otherwise 600 requires 450 mastery >= 60%; 750 requires 600 >= 60%; 850 requires 750 >= 60%.
   */
  function isTierUnlocked(profile, tier, tierMasteryMap = {}) {
    const t = Number(tier);
    if (t === 450) return true;
    if (t === 900) {
      return Boolean(profile && profile.parentSettings && profile.parentSettings.tier5Unlocked === true);
    }
    if (
      profile &&
      profile.flashcardProgress &&
      Array.isArray(profile.flashcardProgress.unlockedTiers) &&
      profile.flashcardProgress.unlockedTiers.includes(t)
    ) {
      return true;
    }
    if (t === 600) return readMasteryPct(tierMasteryMap, 450) >= TIER_UNLOCK_MASTERY_PCT;
    if (t === 750) return readMasteryPct(tierMasteryMap, 600) >= TIER_UNLOCK_MASTERY_PCT;
    if (t === 850) return readMasteryPct(tierMasteryMap, 750) >= TIER_UNLOCK_MASTERY_PCT;
    return false;
  }

  /**
   * Cleanly separate box >= 3 (mastered) and box === 2 (learning) for a tier's words.
   */
  function getMasteryBreakdown(profile, wordsInTier = []) {
    const list = Array.isArray(wordsInTier) ? wordsInTier : [];
    const total = list.length;
    const cards = (profile && profile.flashcardProgress && profile.flashcardProgress.cards) || {};
    let mastered = 0;
    let learning = 0;

    for (const item of list) {
      const id = typeof item === 'string' ? item : item && item.id;
      if (!id) continue;
      const rec = cards[id];
      const box = rec ? Number(rec.box) || 0 : 0;
      if (box >= MASTERY_BOX_THRESHOLD) {
        mastered += 1;
      } else if (box === LEARNING_BOX_THRESHOLD) {
        learning += 1;
      }
    }

    return {
      total,
      mastered,
      learning,
      masteredPct: total > 0 ? Math.round((mastered / total) * 100) : 0,
      learningPct: total > 0 ? Math.round((learning / total) * 100) : 0
    };
  }

  /**
   * Daily screen-time status. Limit = parent daily limit + any parent-granted bonus for today.
   * Pure helper (no side effects) so UI ticker, lock overlay and tests share one definition.
   */
  function getScreenTimeStatus(profile) {
    const st = (profile && profile.screenTime) || {};
    const used = Math.max(0, Math.floor(Number(st.usedSecondsToday) || 0));
    const limitMin = Number(st.dailyLimitMinutes) > 0 ? Number(st.dailyLimitMinutes) : 30;
    const bonus = Math.max(0, Math.floor(Number(st.bonusSecondsToday) || 0));
    const limitSeconds = limitMin * 60 + bonus;
    return {
      usedSeconds: used,
      limitSeconds,
      remainingSeconds: Math.max(0, limitSeconds - used),
      locked: used >= limitSeconds
    };
  }

  /**
   * Tiered tense unlocking based on highest unlocked vocabulary tier or parent override.
   */
  function getUnlockedTensesForProfile(profile) {
    if (profile && profile.parentSettings && profile.parentSettings.unlockAllTenses) {
      return ALL_TENSES.slice();
    }
    const fp = (profile && profile.flashcardProgress) || {};
    const unlockedTiers = Array.isArray(fp.unlockedTiers) && fp.unlockedTiers.length ? fp.unlockedTiers : [450];
    const currentTier = Number(fp.currentScoreTier) || 450;
    const maxTier = Math.max(450, ...unlockedTiers.map((t) => Number(t) || 450), currentTier);

    const unlocked = ['present_simple'];
    if (maxTier >= 600) {
      unlocked.push('present_continuous', 'past_simple');
    }
    if (maxTier >= 750) {
      unlocked.push('future_simple', 'past_continuous');
    }
    if (maxTier >= 850) {
      unlocked.push('past_perfect');
    }
    return unlocked;
  }

  function createEmptyDailyAnalyticsEntry() {
    return {
      newWords: 0,
      reviewed: 0,
      recallCorrect: 0,
      recallTotal: 0,
      posErrors: {},
      gamePlays: 0
    };
  }

  function ensureAnalytics(profile, todayStr = getTodayDateStr()) {
    if (!isPlainObject(profile)) return null;
    if (!isPlainObject(profile.analytics)) {
      profile.analytics = { dailyHistory: {} };
    }
    if (!isPlainObject(profile.analytics.dailyHistory)) {
      profile.analytics.dailyHistory = {};
    }
    const history = profile.analytics.dailyHistory;
    if (todayStr) {
      if (!isPlainObject(history[todayStr])) {
        history[todayStr] = createEmptyDailyAnalyticsEntry();
      } else {
        const cur = history[todayStr];
        cur.newWords = Math.max(0, Number(cur.newWords) || 0);
        cur.reviewed = Math.max(0, Number(cur.reviewed) || 0);
        cur.recallCorrect = Math.max(0, Number(cur.recallCorrect) || 0);
        cur.recallTotal = Math.max(0, Number(cur.recallTotal) || 0);
        cur.posErrors = isPlainObject(cur.posErrors) ? cur.posErrors : {};
        cur.gamePlays = Math.max(0, Number(cur.gamePlays) || 0);
      }
    }
    // Prune entries older than 90 days to keep localStorage compact
    const keys = Object.keys(history);
    if (keys.length > 90 && todayStr) {
      for (const k of keys) {
        const age = daysBetween(k, todayStr);
        if (age !== null && age > 90) {
          delete history[k];
        }
      }
    }
    return todayStr ? history[todayStr] : profile.analytics;
  }

  /**
   * Record a learning/recall/game analytics event into profile.analytics.dailyHistory[todayStr].
   */
  function recordAnalyticsEvent(profile, event = {}, todayStr = getTodayDateStr()) {
    if (!isPlainObject(profile)) return null;
    const entry = ensureAnalytics(profile, todayStr);
    if (!entry) return null;

    const { type, pos, correct } = event || {};
    const recordRecall = (isCorrect) => {
      entry.recallTotal += 1;
      if (isCorrect) {
        entry.recallCorrect += 1;
      } else if (pos && typeof pos === 'string') {
        entry.posErrors[pos] = (Number(entry.posErrors[pos]) || 0) + 1;
      }
    };

    if (type === 'new_word' || type === 'new') {
      entry.newWords += 1;
      if (typeof correct === 'boolean') recordRecall(correct);
    } else if (type === 'review' || type === 'reviewed' || type === 'flashcard') {
      entry.reviewed += 1;
      if (typeof correct === 'boolean') recordRecall(correct);
    } else if (type === 'recall' || type === 'quiz' || type === 'tense') {
      if (typeof correct === 'boolean') {
        recordRecall(correct);
      } else {
        recordRecall(Boolean(correct));
      }
    } else if (type === 'game_play' || type === 'game' || type === 'stage1' || type === 'stage3') {
      entry.gamePlays += 1;
      if (typeof correct === 'boolean') recordRecall(correct);
    } else if (typeof correct === 'boolean') {
      recordRecall(correct);
    }

    return entry;
  }

  /**
   * Summarize the last 7 days (todayStr - 6 through todayStr) for Parent Weekly Learning Report.
   */
  function getWeeklyAnalyticsSummary(profile, todayStr = getTodayDateStr()) {
    const history =
      (profile && profile.analytics && isPlainObject(profile.analytics.dailyHistory) && profile.analytics.dailyHistory) ||
      {};
    const days = [];
    let totalNew = 0;
    let totalReviewed = 0;
    let recallCorrect = 0;
    let recallTotal = 0;
    let totalGamePlays = 0;
    const posErrors = {};

    for (let offset = -6; offset <= 0; offset++) {
      const dateStr = addDays(todayStr, offset);
      const raw = isPlainObject(history[dateStr]) ? history[dateStr] : {};
      const dayPosErrors = isPlainObject(raw.posErrors) ? { ...raw.posErrors } : {};
      const dayEntry = {
        date: dateStr,
        newWords: Math.max(0, Number(raw.newWords) || 0),
        reviewed: Math.max(0, Number(raw.reviewed) || 0),
        recallCorrect: Math.max(0, Number(raw.recallCorrect) || 0),
        recallTotal: Math.max(0, Number(raw.recallTotal) || 0),
        posErrors: dayPosErrors,
        gamePlays: Math.max(0, Number(raw.gamePlays) || 0)
      };
      days.push(dayEntry);
      totalNew += dayEntry.newWords;
      totalReviewed += dayEntry.reviewed;
      recallCorrect += dayEntry.recallCorrect;
      recallTotal += dayEntry.recallTotal;
      totalGamePlays += dayEntry.gamePlays;
      for (const [posKey, count] of Object.entries(dayPosErrors)) {
        const n = Math.max(0, Number(count) || 0);
        if (n > 0) {
          posErrors[posKey] = (posErrors[posKey] || 0) + n;
        }
      }
    }

    let weakestPos = null;
    let maxErrors = 0;
    for (const [posKey, count] of Object.entries(posErrors)) {
      if (count > maxErrors) {
        maxErrors = count;
        weakestPos = posKey;
      }
    }

    const accuracyPct = recallTotal > 0 ? Math.round((recallCorrect / recallTotal) * 100) : 0;

    return {
      days,
      totalNew,
      totalReviewed,
      recallCorrect,
      recallTotal,
      accuracyPct,
      weakestPos,
      posErrors,
      totalGamePlays
    };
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

    // Missed >= 1 full day: first consume free shields (0..2), then fall back to shop freeze_ticket (0..3)
    if (profile.streak.shields > 0) {
      profile.streak.shields -= 1;
      profile.streak.pendingFreezeGag = true;
      profile.streak.lastFreezeDate = todayStr;
      profile.streak.lastFreezeSource = 'shield';
      // Bridge lastCompletedDate to yesterday so today's play continues the streak
      profile.streak.lastCompletedDate = addDays(todayStr, -1);
      return {
        event: 'shield_consumed',
        remainingShields: profile.streak.shields,
        preservedStreak: profile.streak.count
      };
    }

    if (getConsumableCount(profile, 'freeze_ticket') > 0) {
      useConsumable(profile, 'freeze_ticket');
      profile.streak.pendingFreezeGag = true;
      profile.streak.lastFreezeDate = todayStr;
      profile.streak.lastFreezeSource = 'freeze_ticket';
      profile.streak.lastCompletedDate = addDays(todayStr, -1);
      return {
        event: 'freeze_ticket_consumed',
        remainingFreezeTickets: getConsumableCount(profile, 'freeze_ticket'),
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
   * SM-2 simplified box update + real ease-adjusted interval calculation.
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
      const base = SM2_BOX_INTERVALS[next.box - 1];
      next.intervalDays = Math.max(1, Math.round(base * (next.ease / 2.5)));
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

  function resolveSafeLocalStorage() {
    try {
      const ls = global.localStorage;
      if (!ls) return createMemoryStorage();
      const probeKey = '__langugoo_ls_probe__';
      ls.setItem(probeKey, '1');
      ls.removeItem(probeKey);
      return ls;
    } catch (_err) {
      return createMemoryStorage();
    }
  }

  class StorageManager {
    constructor(backend = null) {
      this.backend = backend || resolveSafeLocalStorage();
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
        const migrated = migrateToV6(parsed, todayStr);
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
      try {
        this.backend.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (err) {
        console.warn('[StorageManager] Persist failed, falling back to memory storage:', err);
        this.backend = createMemoryStorage();
        this.backend.setItem(STORAGE_KEY, JSON.stringify(this.state));
      }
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
      ensureDailyRewards(prof, todayStr);
      ensureAnalytics(prof, todayStr);
      if (isPlainObject(prof.tenseProgress)) {
        prof.tenseProgress.unlockedTenses = getUnlockedTensesForProfile(prof);
      }
      if (prof.screenTime && prof.screenTime.date !== todayStr) {
        prof.screenTime.usedSecondsToday = 0;
        prof.screenTime.bonusSecondsToday = 0;
        prof.screenTime.date = todayStr;
      }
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
        const migratedProf = migrateProfileToV6(parsed.profile, todayStr);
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
        const migratedFull = migrateToV6(rawFull, todayStr);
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
    LEARNING_BOX_THRESHOLD,
    MASTERY_BOX_THRESHOLD,
    TIER_UNLOCK_MASTERY_PCT,
    DAILY_REWARD_KEYS,
    CONSUMABLE_LIMITS,
    ALL_TENSES,
    getTodayDateStr,
    addDays,
    daysBetween,
    deepMergeDefaults,
    createDefaultDailyRewards,
    createDefaultProfile,
    createDefaultRootState,
    migrateProfileToV5,
    migrateToV5,
    migrateProfileToV6,
    migrateToV6,
    ensureDailyRewards,
    isDailyRewardAvailable,
    claimDailyActivityReward,
    isWordLearning,
    isWordMastered,
    getWordMasteryStatus,
    isTierUnlocked,
    getMasteryBreakdown,
    getUnlockedTensesForProfile,
    getScreenTimeStatus,
    getStickerOwnedMap,
    getStickerPlacedMap,
    getStickerAvailability,
    reconcileStickerInventory,
    placeStickerInScene,
    removeStickerFromScene,
    getConsumableCount,
    addConsumable,
    useConsumable,
    ensureAnalytics,
    recordAnalyticsEvent,
    getWeeklyAnalyticsSummary,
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
