import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const Storage = require('../js/storage.js');
const AudioMod = require('../js/audio.js');
const Avatar = require('../js/avatar.js');
const VocabDBMod = require('../js/vocab_db.js');
const VocabData = require('../js/vocab_data.js');
const SceneIllustrator = require('../js/scene_illustrator.js');
const Stage1 = require('../js/stage1_games.js');
const Stage2 = require('../js/stage2_flashcards.js');
const Stage3 = require('../js/stage3_tenses.js');
const LobbyMod = require('../js/lobby_and_parent.js');

// Make globals available for cross-module calls during Node testing
globalThis.LangugooStorage = Storage;
globalThis.LangugooAudio = AudioMod;
globalThis.LangugooAvatar = Avatar;
globalThis.LangugooVocabDB = VocabDBMod;
globalThis.LangugooVocabData = VocabData;
globalThis.LangugooSceneIllustrator = SceneIllustrator;
globalThis.LangugooStage1 = Stage1;
globalThis.LangugooStage2 = Stage2;
globalThis.LangugooStage3 = Stage3;
globalThis.LangugooLobby = LobbyMod;

async function runTests() {
  console.log('🧪 Running Langugoo v0.9.1 Unit Tests...');

  // 1. Schema v1 / v5 / v6 -> v0.7 Fields Migration (Zero-Data-Loss)
  const todayStr = Storage.getTodayDateStr();
  const expectedRewardKeys = [
    'stage1_spelling',
    'stage1_memory',
    'stage1_math',
    'stage1_tracing',
    'stage1_battle2p',
    'stage1_listening',
    'stage2_flashcards',
    'stage3_tenses'
  ];
  assert.deepEqual(Storage.DAILY_REWARD_KEYS, expectedRewardKeys);

  // 1a. v1 -> v6/v0.7
  const mem1 = Storage.createMemoryStorage();
  const legacyV1 = {
    playerName: '阿寶',
    coins: 320,
    streakDays: 7,
    words: { apple: 3, share: 2 }
  };
  mem1.setItem(Storage.STORAGE_KEY, JSON.stringify(legacyV1));
  const mgr1 = new Storage.StorageManager(mem1);
  const state1 = mgr1.getState();

  assert.equal(state1.schemaVersion, 6);
  assert.equal(state1.profiles.length, 1);
  const p0 = state1.profiles[0];
  assert.equal(p0.name, '阿寶');
  assert.equal(p0.ageGroup, 'senior');
  assert.equal(p0.economy.coins, 320);
  assert.equal(p0.streak.count, 7);
  assert.equal(p0.flashcardProgress.currentScoreTier, 450);
  assert.deepEqual(p0.flashcardProgress.unlockedTiers, [450]);
  assert.equal(p0.flashcardProgress.cards.w_450_apple.box, 3);
  assert.equal(p0.flashcardProgress.cards.w_450_share.box, 2);
  assert.equal(p0.parentSettings.tier5Unlocked, false);
  assert.equal(p0.parentSettings.unlockAllTenses, false);
  assert.ok(p0.analytics && typeof p0.analytics.dailyHistory === 'object');
  assert.ok(p0.analytics.dailyHistory[todayStr]);
  assert.deepEqual(Object.keys(p0.economy.dailyRewards.claimed).sort(), expectedRewardKeys.slice().sort());
  assert.equal(p0.economy.dailyRewards.claimed.stage1_listening, false);

  // 1b. v5 -> v6/v0.7
  const mem5 = Storage.createMemoryStorage();
  const legacyV5 = {
    schemaVersion: 5,
    activeProfileId: 'prof_v5_kid',
    globalSettings: { bgmEnabled: false, sfxEnabled: true, ttsRate: 0.85 },
    profiles: [
      {
        id: 'prof_v5_kid',
        name: '小奇v5',
        economy: { coins: 450, dailyStars: 3, lastStarDate: todayStr, blindBoxesOpened: 2 },
        streak: { count: 5, best: 9, lastCompletedDate: todayStr, shields: 1 },
        flashcardProgress: {
          currentScoreTier: 600,
          cards: {
            w_450_apple: { box: 4, ease: 2.6, reps: 4, intervalDays: 7, nextReviewDate: todayStr }
          },
          todaySession: {
            date: todayStr,
            tier: 600,
            cardIds: ['w_600_borrow'],
            completedIds: ['w_600_borrow'],
            rewardClaimed: true
          }
        },
        parentSettings: { tier5Unlocked: false }
      }
    ]
  };
  mem5.setItem(Storage.STORAGE_KEY, JSON.stringify(legacyV5));
  const mgr5 = new Storage.StorageManager(mem5);
  const state5 = mgr5.getState();
  assert.equal(state5.schemaVersion, 6);
  assert.equal(state5.globalSettings.bgmEnabled, false);
  assert.equal(state5.globalSettings.ttsRate, 0.85);
  const p5 = mgr5.getActiveProfile();
  assert.equal(p5.name, '小奇v5');
  assert.equal(p5.ageGroup, 'senior');
  assert.equal(p5.economy.coins, 450);
  assert.equal(p5.economy.dailyStars, 3);
  assert.equal(p5.streak.count, 5);
  assert.equal(p5.streak.shields, 1);
  assert.equal(p5.flashcardProgress.currentScoreTier, 600);
  assert.ok(p5.flashcardProgress.unlockedTiers.includes(450));
  assert.ok(p5.flashcardProgress.unlockedTiers.includes(600));
  assert.equal(p5.flashcardProgress.cards.w_450_apple.box, 4);
  assert.equal(p5.economy.dailyRewards.claimed.stage2_flashcards, true);
  assert.equal(p5.economy.dailyRewards.claimed.stage1_listening, false);
  assert.equal(p5.parentSettings.unlockAllTenses, false);
  assert.ok(p5.analytics && p5.analytics.dailyHistory[todayStr]);

  // 1c. v6 (early v0.6 without v0.7 fields) -> v0.7 fields hydrated cleanly
  const mem6 = Storage.createMemoryStorage();
  const legacyV6 = {
    schemaVersion: 6,
    activeProfileId: 'prof_v6_early',
    profiles: [
      {
        id: 'prof_v6_early',
        name: '小六',
        economy: {
          coins: 210,
          dailyStars: 2,
          lastStarDate: todayStr,
          dailyRewards: {
            date: todayStr,
            claimed: {
              stage1_spelling: true,
              stage1_memory: false,
              stage1_math: false,
              stage1_tracing: false,
              stage1_battle2p: false,
              stage2_flashcards: true,
              stage3_tenses: false
            }
          }
        },
        flashcardProgress: {
          currentScoreTier: 750,
          unlockedTiers: [450, 600, 750],
          cards: { w_450_apple: { box: 3, ease: 2.5, reps: 2, intervalDays: 4, nextReviewDate: todayStr } }
        },
        parentSettings: { tier5Unlocked: false }
      }
    ]
  };
  mem6.setItem(Storage.STORAGE_KEY, JSON.stringify(legacyV6));
  const mgr6 = new Storage.StorageManager(mem6);
  const p6 = mgr6.getActiveProfile();
  assert.equal(p6.ageGroup, 'senior');
  assert.equal(p6.parentSettings.unlockAllTenses, false);
  assert.ok(p6.analytics && typeof p6.analytics.dailyHistory === 'object');
  assert.ok(p6.analytics.dailyHistory[todayStr]);
  assert.equal(p6.economy.dailyRewards.claimed.stage1_spelling, true);
  assert.equal(p6.economy.dailyRewards.claimed.stage2_flashcards, true);
  assert.equal(p6.economy.dailyRewards.claimed.stage1_listening, false);
  assert.deepEqual(Object.keys(p6.economy.dailyRewards.claimed).sort(), expectedRewardKeys.slice().sort());
  assert.deepEqual(
    p6.tenseProgress.unlockedTenses,
    ['present_simple', 'present_continuous', 'past_simple', 'future_simple', 'past_continuous']
  );
  console.log('  ✅ 1. Schema v1/v5/v6 -> v0.7 fields migration passed');

  // 2. Anti-farming claimDailyActivityReward (8 daily keys incl. stage1_listening)
  const farmProf = Storage.createDefaultProfile({ name: 'AntiFarm', ageGroup: 'junior' }, '2026-12-12');
  assert.equal(farmProf.ageGroup, 'junior');
  const initCoins = farmProf.economy.coins; // 80
  const claim1 = Storage.claimDailyActivityReward(farmProf, 'stage1_listening', 15, 1, '2026-12-12');
  assert.equal(claim1.granted, true);
  assert.equal(claim1.coinsAwarded, 15);
  assert.equal(claim1.starsAwarded, 1);
  assert.equal(claim1.xpAwarded, 30);
  assert.equal(farmProf.economy.coins, initCoins + 15);
  assert.equal(farmProf.economy.dailyStars, 1);
  assert.equal(farmProf.economy.xp, 30);

  const claim2 = Storage.claimDailyActivityReward(farmProf, 'stage1_listening', 15, 1, '2026-12-12');
  assert.equal(claim2.granted, false);
  assert.equal(claim2.alreadyClaimed, true);
  assert.equal(claim2.coinsAwarded, 0);
  assert.equal(claim2.starsAwarded, 0);
  assert.equal(farmProf.economy.coins, initCoins + 15);

  const claimNextDay = Storage.claimDailyActivityReward(farmProf, 'stage1_listening', 15, 1, '2026-12-13');
  assert.equal(claimNextDay.granted, true);
  assert.equal(claimNextDay.coinsAwarded, 15);
  assert.equal(claimNextDay.starsAwarded, 1);
  assert.equal(farmProf.economy.coins, initCoins + 30);
  assert.equal(farmProf.economy.dailyStars, 1);
  assert.equal(farmProf.economy.xp, 60);
  console.log('  ✅ 2. Anti-farming claimDailyActivityReward (incl. stage1_listening) passed');

  // 3. Mastery Breakdown, Tier Progression Gate & Tiered Tense Unlocking (450->600->750->850 + override)
  assert.equal(Storage.isWordMastered(null), false);
  assert.equal(Storage.isWordMastered({ box: 1 }), false);
  assert.equal(Storage.isWordMastered({ box: 2 }), false);
  assert.equal(Storage.isWordLearning({ box: 2 }), true);
  assert.equal(Storage.getWordMasteryStatus({ box: 2 }), 'learning');
  assert.equal(Storage.isWordMastered({ box: 3 }), true);
  assert.equal(Storage.isWordMastered({ box: 5 }), true);
  assert.equal(Storage.getWordMasteryStatus({ box: 3 }), 'mastered');

  const breakdownProf = Storage.createDefaultProfile({}, '2026-12-12');
  breakdownProf.flashcardProgress.cards = {
    w_450_apple: { box: 1 },
    w_450_banana: { box: 2 },
    w_450_cheese: { box: 2 },
    w_450_cat: { box: 3 },
    w_450_dog: { box: 4 }
  };
  const tierSampleWords = ['w_450_apple', 'w_450_banana', 'w_450_cheese', 'w_450_cat', 'w_450_dog', 'w_450_bird'];
  const bd = Storage.getMasteryBreakdown(breakdownProf, tierSampleWords);
  assert.equal(bd.total, 6);
  assert.equal(bd.mastered, 2);
  assert.equal(bd.learning, 2);
  assert.equal(bd.masteredPct, 33);
  assert.equal(bd.learningPct, 33);

  const gateProf = Storage.createDefaultProfile({}, '2026-12-12');
  gateProf.flashcardProgress.unlockedTiers = [450];
  gateProf.flashcardProgress.currentScoreTier = 450;
  gateProf.parentSettings.tier5Unlocked = false;
  gateProf.parentSettings.unlockAllTenses = false;

  assert.deepEqual(Storage.getUnlockedTensesForProfile(gateProf), ['present_simple']);

  gateProf.flashcardProgress.unlockedTiers = [450, 600];
  gateProf.flashcardProgress.currentScoreTier = 600;
  assert.deepEqual(
    Storage.getUnlockedTensesForProfile(gateProf),
    ['present_simple', 'present_continuous', 'past_simple']
  );

  gateProf.flashcardProgress.unlockedTiers = [450, 600, 750];
  gateProf.flashcardProgress.currentScoreTier = 750;
  assert.deepEqual(
    Storage.getUnlockedTensesForProfile(gateProf),
    ['present_simple', 'present_continuous', 'past_simple', 'future_simple', 'past_continuous']
  );

  gateProf.flashcardProgress.unlockedTiers = [450, 600, 750, 850];
  gateProf.flashcardProgress.currentScoreTier = 850;
  assert.deepEqual(
    Storage.getUnlockedTensesForProfile(gateProf),
    ['present_simple', 'present_continuous', 'past_simple', 'future_simple', 'past_continuous', 'past_perfect']
  );

  // Parent override unlocks all 6 tenses even at 450
  gateProf.flashcardProgress.unlockedTiers = [450];
  gateProf.flashcardProgress.currentScoreTier = 450;
  gateProf.parentSettings.unlockAllTenses = true;
  assert.deepEqual(Storage.getUnlockedTensesForProfile(gateProf), Storage.ALL_TENSES);
  gateProf.parentSettings.unlockAllTenses = false;

  assert.equal(Storage.isTierUnlocked(gateProf, 450, {}), true);
  assert.equal(Storage.isTierUnlocked(gateProf, 600, { 450: { pct: 59 } }), false);
  assert.equal(Storage.isTierUnlocked(gateProf, 600, { 450: { pct: 60 } }), true);
  assert.equal(Storage.isTierUnlocked(gateProf, 750, { 600: { pct: 59 } }), false);
  assert.equal(Storage.isTierUnlocked(gateProf, 750, { 600: { pct: 60 } }), true);
  assert.equal(Storage.isTierUnlocked(gateProf, 850, { 750: { pct: 59 } }), false);
  assert.equal(Storage.isTierUnlocked(gateProf, 850, { 750: { pct: 60 } }), true);
  assert.equal(Storage.isTierUnlocked(gateProf, 900, { 850: { pct: 100 } }), false);
  gateProf.parentSettings.tier5Unlocked = true;
  assert.equal(Storage.isTierUnlocked(gateProf, 900, {}), true);
  gateProf.parentSettings.tier5Unlocked = false;
  console.log('  ✅ 3. Mastery breakdown, tier gates & tiered tense unlocking (+ override) passed');

  // 4. Streak 8-day Freeze Shield + Real Ease-Adjusted updateCardSM2 + Weekly Analytics Summary
  const d8 = Storage.recordDailyCompletion(p0, '2026-12-12');
  assert.equal(d8.incremented, true);
  assert.equal(d8.streak, 8);
  assert.equal(d8.awardedShield, true);
  assert.equal(p0.streak.shields, 1);

  const openRes = Storage.reconcileStreakOnOpen(p0, '2026-12-15');
  assert.equal(openRes.event, 'shield_consumed');
  assert.equal(p0.streak.shields, 0);
  assert.equal(p0.streak.count, 8);
  assert.equal(p0.streak.pendingFreezeGag, true);

  // Real ease-adjusted SM-2 intervals
  let card = Storage.updateCardSM2(null, true, '2026-12-12');
  assert.equal(card.box, 2);
  assert.equal(card.ease, 2.58);
  assert.equal(card.intervalDays, 2); // round(2 * 2.58 / 2.5) = 2
  card = Storage.updateCardSM2(card, true, '2026-12-14');
  assert.equal(card.box, 3);
  assert.equal(card.ease, 2.66);
  assert.equal(card.intervalDays, 4); // round(4 * 2.66 / 2.5) = 4
  card = Storage.updateCardSM2(card, true, '2026-12-18');
  assert.equal(card.box, 4);
  assert.equal(card.ease, 2.74);
  assert.equal(card.intervalDays, 8); // round(7 * 2.74 / 2.5) = 8 (base is 7, scaled up by ease!)

  // Compare low-ease vs high-ease interval scaling on same box transition (3 -> 4)
  const lowEaseBox4 = Storage.updateCardSM2({ box: 3, ease: 1.5, reps: 2 }, true, '2026-12-12');
  const highEaseBox4 = Storage.updateCardSM2({ box: 3, ease: 2.8, reps: 2 }, true, '2026-12-12');
  assert.equal(lowEaseBox4.box, 4);
  assert.equal(highEaseBox4.box, 4);
  assert.equal(lowEaseBox4.intervalDays, 4); // round(7 * 1.58 / 2.5) = 4
  assert.equal(highEaseBox4.intervalDays, 8); // round(7 * 2.88 / 2.5) = 8
  assert.ok(highEaseBox4.intervalDays > lowEaseBox4.intervalDays, 'Higher ease must produce longer SM-2 interval');

  const resetCard = Storage.updateCardSM2(card, false, '2026-12-26');
  assert.equal(resetCard.box, 1);
  assert.equal(resetCard.intervalDays, 1);
  assert.equal(resetCard.ease, 2.54);
  assert.equal(resetCard.nextReviewDate, '2026-12-26');

  // recordAnalyticsEvent + getWeeklyAnalyticsSummary
  const repProf = Storage.createDefaultProfile({}, '2026-12-12');
  Storage.recordAnalyticsEvent(repProf, { type: 'new_word', pos: 'noun', correct: true }, '2026-12-10');
  Storage.recordAnalyticsEvent(repProf, { type: 'review', pos: 'verb', correct: false }, '2026-12-11');
  Storage.recordAnalyticsEvent(repProf, { type: 'recall', pos: 'prep', correct: false }, '2026-12-12');
  Storage.recordAnalyticsEvent(repProf, { type: 'recall', pos: 'prep', correct: false }, '2026-12-12');
  Storage.recordAnalyticsEvent(repProf, { type: 'game_play', pos: 'adj', correct: true }, '2026-12-12');
  // Out-of-window event (> 7 days old) should NOT enter weekly summary
  Storage.recordAnalyticsEvent(repProf, { type: 'new_word', pos: 'noun', correct: true }, '2026-11-30');

  const weekly = Storage.getWeeklyAnalyticsSummary(repProf, '2026-12-12');
  assert.equal(weekly.days.length, 7);
  assert.equal(weekly.days[0].date, '2026-12-06');
  assert.equal(weekly.days[6].date, '2026-12-12');
  assert.equal(weekly.totalNew, 1);
  assert.equal(weekly.totalReviewed, 1);
  assert.equal(weekly.recallCorrect, 2);
  assert.equal(weekly.recallTotal, 5);
  assert.equal(weekly.accuracyPct, 40);
  assert.equal(weekly.weakestPos, 'prep');
  assert.equal(weekly.posErrors.prep, 2);
  assert.equal(weekly.posErrors.verb, 1);
  assert.equal(weekly.totalGamePlays, 1);
  console.log('  ✅ 4. Ease-adjusted SM-2, 8-day shield & Weekly Analytics Summary passed');

  // 5. Multi-Profile (max 4) + Single Profile Export/Import + Conflict Resolution
  const p2 = mgr1.createProfile('小美', { furColor: '#FAD2CC' });
  const exportedSingle = mgr1.exportSingleProfile(p2.id, '2026-12-12');
  assert.match(exportedSingle.filename, /^langugoo_profile_.*_20261212\.json$/);
  const inspectedConflict = mgr1.inspectImportPayload(exportedSingle.payload);
  assert.equal(inspectedConflict.kind, 'single_profile');
  assert.ok(inspectedConflict.conflictProfile);
  const addedRes = mgr1.applyImport(inspectedConflict, { mode: 'save_as_new' });
  assert.equal(addedRes.status, 'added');
  assert.equal(mgr1.getProfiles().length, 3);
  console.log('  ✅ 5. Multi-profile export/import & conflict handling passed');

  // 6. VocabDB: 1025 default words across 16 packs (5 builtin + 11 shards), 9 VALID_POS, CEFR_TIER_STANDARDS,
  //    secondaryMeaningZh, getThematicNewWords, getStage3VerbPromptData, Tier 5 sealed, 10/10 distinct draws
  const expectedPos = ['noun', 'verb', 'adj', 'adv', 'pron', 'prep', 'modal', 'det', 'conj'];
  assert.deepEqual(VocabDBMod.VALID_POS, expectedPos);
  for (const t of [450, 600, 750, 850, 900]) {
    assert.ok(VocabDBMod.CEFR_TIER_STANDARDS[t], `Missing CEFR_TIER_STANDARDS[${t}]`);
    assert.ok(VocabDBMod.CEFR_TIER_STANDARDS[t].code);
    assert.ok(VocabDBMod.CEFR_TIER_STANDARDS[t].yle);
    assert.ok(VocabDBMod.CEFR_TIER_STANDARDS[t].grade);
  }

  const db = VocabDBMod.vocabDB;
  await db.init(VocabData.BUILTIN_PACKS);

  const shardFiles = VocabDBMod.SHARD_URLS;
  assert.equal(shardFiles.length, 11);
  let shardWordCount = 0;
  const validationErrors = [];

  for (const pack of VocabData.BUILTIN_PACKS) {
    for (const w of pack.words) {
      const check = VocabDBMod.validateWordRecord(w);
      if (!check.valid) validationErrors.push({ source: pack.packId, id: w.id, errors: check.errors });
    }
  }

  for (const relPath of shardFiles) {
    const shardJson = JSON.parse(fs.readFileSync(path.join(rootDir, relPath), 'utf8'));
    shardWordCount += shardJson.words.length;
    for (const w of shardJson.words) {
      const check = VocabDBMod.validateWordRecord(w);
      if (!check.valid) validationErrors.push({ source: relPath, id: w.id, errors: check.errors });
    }
    await db.importWordPack(shardJson, { source: 'shard', url: relPath });
  }
  assert.equal(shardWordCount, 889);
  assert.equal(validationErrors.length, 0, `Validation errors found: ${JSON.stringify(validationErrors)}`);

  const baseStats = db.getDatabaseStats({ tier5Unlocked: false });
  assert.equal(baseStats.targetTotalWords, 7000);
  assert.equal(baseStats.totalWords, 1025); // 136 builtin + 889 across 11 shards
  assert.equal(baseStats.visibleCount, 1009); // 16 Tier 5 words sealed!
  assert.equal(baseStats.packs.length, 16);

  assert.equal(db.queryWords({ tier: 900, tier5Unlocked: false }).length, 0);
  assert.equal(db.queryWords({ tier: 900, tier5Unlocked: true }).length, 16);

  const fullStats = db.getDatabaseStats({ tier5Unlocked: false });
  assert.equal(fullStats.totalWords, 1025);
  assert.equal(fullStats.visibleCount, 1009);
  assert.equal(fullStats.packs.length, 16);

  // Verify all 9 POS are populated & secondaryMeaningZh exists
  for (const pos of expectedPos) {
    assert.ok(fullStats.byPos[pos] > 0, `Expected non-zero count for POS "${pos}"`);
  }
  const polyWords = db.queryWords({ tier5Unlocked: true }).filter((w) => Boolean(w.secondaryMeaningZh));
  assert.ok(polyWords.length >= 20, `Expected polysemous words with secondaryMeaningZh, got ${polyWords.length}`);

  // getThematicNewWords: dueIds first, then unseen, then known
  const foodWords = db.queryWords({ tier: 450, theme: 'food_kitchen', tier5Unlocked: false });
  assert.ok(foodWords.length >= 5, 'Expected >= 5 food_kitchen words in 450 tier');
  const duePick = foodWords[0].id;
  const knownPick = foodWords[1].id;
  const exclPick = foodWords[2].id;
  const thematicDraw = db.getThematicNewWords({
    theme: 'food_kitchen',
    tier: 450,
    count: 5,
    dueIds: [duePick],
    knownIds: [knownPick],
    excludeIds: [exclPick],
    tier5Unlocked: false
  });
  assert.equal(thematicDraw.length, 5);
  assert.equal(thematicDraw[0].id, duePick, 'getThematicNewWords must prioritize dueIds first');
  assert.ok(!thematicDraw.some((w) => w.id === exclPick), 'getThematicNewWords must respect excludeIds');
  assert.ok(
    thematicDraw.every((w) => foodWords.some((fw) => fw.id === w.id)),
    'getThematicNewWords must stay within requested theme'
  );

  // getStage3VerbPromptData: non-overlapping semantic decoys across all visible verbs
  const eatWord = db.getWordById('w_450_eat');
  const drinkWord = db.getWordById('w_450_drink');
  const drinkValidSet = new Set(drinkWord.objects.map((s) => s.toLowerCase()));
  const eatPrompt = db.getStage3VerbPromptData(eatWord, { tier5Unlocked: false });
  assert.equal(eatPrompt.objectType, 'food_drink');
  assert.ok(eatPrompt && eatPrompt.validObjects.length >= 2 && eatPrompt.decoyObjects.length === 3);
  const eatValidLower = new Set(eatPrompt.validObjects.map((s) => s.toLowerCase()));
  for (const decoy of eatPrompt.decoyObjects) {
    assert.ok(!eatValidLower.has(decoy.toLowerCase()), `Decoy "${decoy}" overlapped validObjects for eat`);
    assert.ok(!drinkValidSet.has(decoy.toLowerCase()), `food_drink verb 'eat' should not draw decoy "${decoy}" from food_drink verb 'drink'`);
  }
  const runWord = db.getWordById('w_450_run');
  const runPrompt = db.getStage3VerbPromptData(runWord, { tier5Unlocked: false });
  assert.equal(runPrompt.objectType, 'place_prep');
  assert.equal(runPrompt.decoyObjects.length, 3);

  const prepRe = /^(in|on|at|to|for|with|under|over|around|across|along|into|from|up|out|onto|through|near|beside|towards?|by|about|against|after|before)\b/i;
  const advRe = /^(happily|carefully|softly|loudly|quietly|well|fast|hard|slowly|easily|quickly|brightly|warmly|sweetly|clearly|patiently|early|late|together|alone|home|away|back|here|there|every\s+day|every\s+morning|every\s+night)\b/i;
  const visibleVerbs = db.queryWords({ pos: 'verb', tier5Unlocked: false });
  for (const v of visibleVerbs) {
    const pd = db.getStage3VerbPromptData(v, { tier5Unlocked: false });
    assert.ok(pd && pd.validObjects.length >= 2, `Verb ${v.id} must have >=2 validObjects`);
    assert.equal(pd.decoyObjects.length, 3, `Verb ${v.id} must have 3 decoyObjects`);
    const vSet = new Set(pd.validObjects.map((s) => s.toLowerCase()));
    const hasPrepOrAdv = pd.validObjects.some((s) => prepRe.test(String(s).trim()) || advRe.test(String(s).trim()));
    for (const d of pd.decoyObjects) {
      assert.ok(!vSet.has(d.toLowerCase()), `Verb ${v.id} decoy "${d}" overlapped validObjects`);
      if (pd.objectType === 'place_prep' || hasPrepOrAdv) {
        assert.ok(
          !prepRe.test(String(d).trim()) && !advRe.test(String(d).trim()),
          `Mixed/intransitive verb ${v.id} must not get prep/adverb decoy "${d}"`
        );
      }
    }
  }
  const checkedMixedIds = [
    'w_450_smile', 'w_450_talk', 'w_450_speak', 'w_450_listen',
    'w_750_travel', 'w_450_come', 'w_850_balance', 'w_850_adapt'
  ];
  for (const vid of checkedMixedIds) {
    const v = db.getWordById(vid);
    assert.ok(v, `Expected verb ${vid} in VocabDB`);
    const pd = db.getStage3VerbPromptData(v, { tier5Unlocked: false });
    assert.equal(pd.decoyObjects.length, 3, `Verb ${vid} must have 3 decoyObjects`);
    for (const d of pd.decoyObjects) {
      assert.ok(
        !prepRe.test(String(d).trim()) && !advRe.test(String(d).trim()),
        `Verb ${vid} must not receive prep/adverb decoy "${d}"`
      );
    }
  }

  // 10/10 distinct random draws
  const sequences = new Set();
  for (let i = 0; i < 10; i++) {
    const drawn = db.drawRandomWords({ tier: 450, count: 10 });
    assert.equal(drawn.length, 10);
    sequences.add(drawn.map((w) => w.id).join(','));
  }
  assert.equal(sequences.size, 10, `Expected 10/10 distinct random draws, got ${sequences.size}/10`);
  console.log(`  ✅ 6. VocabDB (1025 words, 16 packs, 11 shards, 9 POS, CEFR, polysemy, thematic, Stage3 decoys, Tier 5 sealed, ${sequences.size}/10 distinct draws) passed`);

  // 7. Stage 1 Math English Number Words toEnglishNumber(0..20)
  const expectedNumbers = [
    'zero', 'one', 'two', 'three', 'four',
    'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen',
    'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'
  ];
  for (let n = 0; n <= 20; n++) {
    assert.equal(Stage1.toEnglishNumber(n), expectedNumbers[n], `Mismatch for toEnglishNumber(${n})`);
  }
  console.log('  ✅ 7. Stage 1 toEnglishNumber(0..20) passed');

  // 8. Avatar 10-layer SVG & Direct-Meaning Scene Illustrator
  const frozenSvg = Avatar.renderPipSVG(p0.appearance, { isFrozenGag: true });
  assert.ok(frozenSvg.includes('data-layer="1-tail"'));
  assert.ok(frozenSvg.includes('data-layer="10-hat-overlay"'));
  assert.ok(frozenSvg.includes('pip-shiver'));
  assert.ok(frozenSvg.includes('#9ED8F5'));

  const shareWord = db.getWordById('w_450_share');
  const sceneSvg = SceneIllustrator.renderWordScene(shareWord, p0.appearance);
  assert.ok(sceneSvg.includes('<svg') && sceneSvg.includes('data-layer="4-head"'));
  console.log('  ✅ 8. 10-layer Pip SVG, freeze gag & scene illustrator verified');

  // 9. Stage2Controller.getRetrievalModeForBox progressive Box 1..4 modes
  assert.equal(Stage2.getRetrievalModeForBox(1, false), 'box1_meaning');
  assert.equal(Stage2.getRetrievalModeForBox(1, true), 'box2_blind_word');
  assert.equal(Stage2.getRetrievalModeForBox(2, false), 'box2_blind_word');
  assert.equal(Stage2.getRetrievalModeForBox(3, false), 'box3_tile_spell');
  assert.equal(Stage2.getRetrievalModeForBox(4, false), 'box4_produce');
  assert.equal(Stage2.getRetrievalModeForBox(5, false), 'box4_produce');

  const s2Prof = Storage.createDefaultProfile({}, '2026-12-12');
  const s2MockApp = {
    getActiveProfile: () => s2Prof,
    storage: { save: () => {} },
    render: () => {},
    showToast: () => {},
    escapeHtml: (s) => String(s || '')
  };
  const s2Ctrl = new Stage2.Stage2Controller(s2MockApp);
  const rBox1 = s2Ctrl.ensureRecallState(s2Prof, eatWord, 1);
  assert.equal(rBox1.mode, 'box1_meaning');
  assert.equal(rBox1.choices.length, 4);

  s2Ctrl.recallState = null;
  const rBox2 = s2Ctrl.ensureRecallState(s2Prof, eatWord, 2);
  assert.equal(rBox2.mode, 'box2_blind_word');
  assert.equal(rBox2.choices.length, 4);

  s2Ctrl.recallState = null;
  const rBox3 = s2Ctrl.ensureRecallState(s2Prof, eatWord, 3);
  assert.equal(rBox3.mode, 'box3_tile_spell');
  assert.equal(rBox3.tiles.length, eatWord.word.length + 3);

  s2Ctrl.recallState = null;
  const rBox4 = s2Ctrl.ensureRecallState(s2Prof, eatWord, 4);
  assert.equal(rBox4.mode, 'box4_produce');
  assert.equal(rBox4.targetWord, eatWord.word.toLowerCase());
  console.log('  ✅ 9. Stage2Controller progressive Box 1..4 retrieval modes passed');

  // 10. Stage 3 evaluateTenseSentence & Stage3Controller (all 6 tenses, collocation, locked subject, non-spoiler hints, tiered lock)
  assert.ok(eatWord && eatWord.forms && Array.isArray(eatWord.objects) && eatWord.objects.length > 0);
  const validObj = eatWord.objects[0];

  const tenseCases = [
    {
      tenseId: 'present_simple',
      subjectObj: { text: 'Pip', isThirdSingular: true },
      auxWord: '(無助動詞)',
      verbForm: eatWord.forms.thirdPerson,
      wrongVerbForm: eatWord.forms.base,
      timeExpr: 'every day',
      expectedSentence: `Pip ${eatWord.forms.thirdPerson} ${validObj} every day.`
    },
    {
      tenseId: 'present_continuous',
      subjectObj: { text: 'Pip', be: 'is' },
      auxWord: 'is',
      wrongAuxWord: 'are',
      verbForm: eatWord.forms.presentParticiple,
      wrongVerbForm: eatWord.forms.base,
      timeExpr: 'right now',
      expectedSentence: `Pip is ${eatWord.forms.presentParticiple} ${validObj} right now.`
    },
    {
      tenseId: 'past_simple',
      subjectObj: { text: 'Bella' },
      auxWord: '(無助動詞)',
      verbForm: eatWord.forms.past,
      wrongVerbForm: eatWord.forms.base,
      timeExpr: 'yesterday',
      expectedSentence: `Bella ${eatWord.forms.past} ${validObj} yesterday.`
    },
    {
      tenseId: 'past_continuous',
      subjectObj: { text: 'They', wasWere: 'were' },
      auxWord: 'were',
      wrongAuxWord: 'was',
      verbForm: eatWord.forms.presentParticiple,
      wrongVerbForm: eatWord.forms.past,
      timeExpr: 'at 8 last night',
      expectedSentence: `They were ${eatWord.forms.presentParticiple} ${validObj} at 8 last night.`
    },
    {
      tenseId: 'past_perfect',
      subjectObj: { text: 'Benny' },
      auxWord: 'had',
      wrongAuxWord: 'was',
      verbForm: eatWord.forms.pastParticiple,
      wrongVerbForm: eatWord.forms.past,
      timeExpr: 'before dinner',
      expectedSentence: `Benny had ${eatWord.forms.pastParticiple} ${validObj} before dinner.`
    },
    {
      tenseId: 'future_simple',
      subjectObj: { text: 'We' },
      auxWord: 'will',
      wrongAuxWord: 'is',
      verbForm: eatWord.forms.base,
      wrongVerbForm: eatWord.forms.past,
      timeExpr: 'tomorrow',
      expectedSentence: `We will ${eatWord.forms.base} ${validObj} tomorrow.`
    }
  ];

  for (const tc of tenseCases) {
    const good = Stage3.evaluateTenseSentence({
      tenseId: tc.tenseId,
      subjectObj: tc.subjectObj,
      auxWord: tc.auxWord,
      verbForm: tc.verbForm,
      verbRecord: eatWord,
      objectExpr: validObj,
      timeExpr: tc.timeExpr
    });
    assert.equal(good.ok, true, `Expected ${tc.tenseId} to succeed: ${good.coachMsg}`);
    assert.equal(good.sentence, tc.expectedSentence);

    const badVerb = Stage3.evaluateTenseSentence({
      tenseId: tc.tenseId,
      subjectObj: tc.subjectObj,
      auxWord: tc.auxWord,
      verbForm: tc.wrongVerbForm,
      verbRecord: eatWord,
      objectExpr: validObj,
      timeExpr: tc.timeExpr,
      slotMistakes: { aux: 0, verb: 0, object: 0 },
      mistakeCount: 1
    });
    assert.equal(badVerb.ok, false);
    assert.equal(badVerb.errorSlot, 'verb');
    assert.ok(
      !new RegExp(`\\b${tc.verbForm}\\b`, 'i').test(badVerb.coachMsg),
      `1st mistake hint for ${tc.tenseId} spoiled exact verb "${tc.verbForm}": ${badVerb.coachMsg}`
    );

    if (tc.wrongAuxWord) {
      const badAux = Stage3.evaluateTenseSentence({
        tenseId: tc.tenseId,
        subjectObj: tc.subjectObj,
        auxWord: tc.wrongAuxWord,
        verbForm: tc.verbForm,
        verbRecord: eatWord,
        objectExpr: validObj,
        timeExpr: tc.timeExpr,
        slotMistakes: { aux: 0, verb: 0, object: 0 },
        mistakeCount: 1
      });
      assert.equal(badAux.ok, false);
      assert.equal(badAux.errorSlot, 'aux');
      const hintBody = badAux.coachMsg.replace(/\(am \/ is \/ are\)/g, '');
      assert.ok(
        !new RegExp(`\\b${tc.auxWord}\\b`, 'i').test(hintBody),
        `1st mistake hint for ${tc.tenseId} spoiled exact aux "${tc.auxWord}": ${badAux.coachMsg}`
      );
    }
  }

  // Collocation / Object validation
  const missingObj = Stage3.evaluateTenseSentence({
    tenseId: 'present_simple',
    subjectObj: { text: 'Pip', isThirdSingular: true },
    auxWord: '(無助動詞)',
    verbForm: eatWord.forms.thirdPerson,
    verbRecord: eatWord,
    objectExpr: '',
    timeExpr: 'every day'
  });
  assert.equal(missingObj.ok, false);
  assert.equal(missingObj.errorSlot, 'object');

  const decoyObj = Stage3.evaluateTenseSentence({
    tenseId: 'present_simple',
    subjectObj: { text: 'Pip', isThirdSingular: true },
    auxWord: '(無助動詞)',
    verbForm: eatWord.forms.thirdPerson,
    verbRecord: eatWord,
    objectExpr: 'a giant purple spaceship',
    timeExpr: 'every day',
    slotMistakes: { aux: 0, verb: 0, object: 0 }
  });
  assert.equal(decoyObj.ok, false);
  assert.equal(decoyObj.errorSlot, 'object');
  assert.ok(!decoyObj.coachMsg.includes(validObj), 'Object hint should not spoil exact answer on 1st mistake');

  // Stage3Controller: locked subject + tiered tense lock + unlockAllTenses override
  const s3Prof = Storage.createDefaultProfile({}, '2026-12-12');
  const s3MockApp = {
    getActiveProfile: () => s3Prof,
    storage: { save: () => {} },
    render: () => {},
    showToast: () => {}
  };
  const s3Ctrl = new Stage3.Stage3Controller(s3MockApp);
  s3Ctrl.generateNewQuestion();
  const lockedIdx = s3Ctrl.currentQuestion.targetSubjectIdx;
  s3Ctrl.handleAction('s3-pick-subj', { dataset: { idx: String((lockedIdx + 1) % 6) } });
  assert.equal(s3Ctrl.selectedSubjectIdx, lockedIdx, 'Target subject must stay locked');

  s3Ctrl.handleAction('s3-switch-tense', { dataset: { tense: 'past_perfect' } });
  assert.equal(s3Ctrl.activeTenseId, 'present_simple', 'Tier 450 profile must keep past_perfect locked');

  s3Prof.parentSettings.unlockAllTenses = true;
  s3Ctrl.handleAction('s3-switch-tense', { dataset: { tense: 'past_perfect' } });
  assert.equal(s3Ctrl.activeTenseId, 'past_perfect', 'unlockAllTenses override must allow switching to past_perfect');

  // Verify stage1Progress.listening default schema
  const freshProf = Storage.createDefaultProfile({}, '2026-12-12');
  assert.deepEqual(
    freshProf.stage1Progress.listening,
    { played: 0, bestScore: 0, stars: 0 },
    'createDefaultProfile().stage1Progress.listening must be initialized'
  );

  // Verify Stage 3 mistakeIds weighting & recording (>= 2 mistakes)
  s3Ctrl.activeTenseId = 'present_simple';
  s3Prof.parentSettings.unlockAllTenses = false;
  s3Prof.flashcardProgress.mistakeIds = ['w_450_eat'];
  let pickedEat = 0;
  for (let i = 0; i < 60; i++) {
    s3Ctrl.currentQuestion = null;
    s3Ctrl.generateNewQuestion();
    if (s3Ctrl.currentQuestion && s3Ctrl.currentQuestion.verb && s3Ctrl.currentQuestion.verb.id === 'w_450_eat') {
      pickedEat++;
    }
  }
  assert.ok(pickedEat > 0, `Expected mistakeIds verb w_450_eat to be prioritized in generateNewQuestion (got ${pickedEat}/60)`);

  // Recording into mistakeIds after 2 wrong s3-check attempts
  const recProf = Storage.createDefaultProfile({}, '2026-12-12');
  const recMockApp = {
    getActiveProfile: () => recProf,
    storage: { save: () => {} },
    render: () => {},
    showToast: () => {}
  };
  const recCtrl = new Stage3.Stage3Controller(recMockApp);
  recCtrl.generateNewQuestion();
  const targetVerbId = recCtrl.currentQuestion.verb.id;
  recCtrl.selectedAux = '(無助動詞)';
  recCtrl.selectedVerbForm = '__wrong__';
  recCtrl.selectedObject = recCtrl.currentQuestion.validObjects[0];
  recCtrl.handleAction('s3-check', {});
  assert.equal(recCtrl.mistakesOnQuestion, 1);
  assert.ok(!recProf.flashcardProgress.mistakeIds.includes(targetVerbId), 'Should not add to mistakeIds on 1st mistake');
  recCtrl.handleAction('s3-check', {});
  assert.equal(recCtrl.mistakesOnQuestion, 2);
  assert.ok(recProf.flashcardProgress.mistakeIds.includes(targetVerbId), 'Should add verb to mistakeIds when mistakesOnQuestion >= 2');
  console.log('  ✅ 10. Stage 3 all 6 tenses, collocation, locked subject, tiered lock, mistakeIds & non-spoiler hints passed');

  // 11. SpeakingRecorder safe fallback in Node
  const rec = new AudioMod.SpeakingRecorder();
  assert.equal(rec.isSupported(), false);
  assert.equal(rec.isRecording(), false);
  assert.equal(rec.hasRecording('s2_w_450_eat'), false);
  const startRes = await rec.start('s2_w_450_eat');
  assert.equal(startRes.ok, false);
  assert.equal(startRes.reason, 'unsupported');
  const stopRes = await rec.stop();
  assert.equal(stopRes.ok, false);
  assert.equal(stopRes.reason, 'not_recording');
  const playRes = await rec.play('s2_w_450_eat');
  assert.equal(playRes.ok, false);
  assert.equal(playRes.reason, 'no_recording');
  rec.stopPlayback();
  assert.equal(rec.clearRecording('s2_w_450_eat'), false);
  console.log('  ✅ 11. SpeakingRecorder safe fallback in Node passed');

  // 12. Static Bundle Size Check (< 1.5 MB including data/shards)
  const runtimeDirs = ['index.html', 'css', 'js', 'packs', 'data'];
  let totalBytes = 0;
  function walk(target) {
    const st = fs.statSync(target);
    if (st.isDirectory()) {
      for (const entry of fs.readdirSync(target)) walk(path.join(target, entry));
    } else {
      totalBytes += st.size;
    }
  }
  for (const item of runtimeDirs) walk(path.join(rootDir, item));
  const kb = (totalBytes / 1024).toFixed(1);
  assert.ok(totalBytes < 1.5 * 1024 * 1024, `Runtime size ${totalBytes} exceeds 1.5 MB`);
  console.log(`  ✅ 12. Runtime bundle size check passed: ${kb} KB (< 1536 KB)`);

  // 13. Screen-time status helper (daily limit + parent-granted bonus)
  {
    const p = Storage.createDefaultProfile({ name: 'TimeKid' });
    p.screenTime.dailyLimitMinutes = 15;
    p.screenTime.usedSecondsToday = 899;
    let st = Storage.getScreenTimeStatus(p);
    assert.equal(st.locked, false);
    assert.equal(st.remainingSeconds, 1);
    p.screenTime.usedSecondsToday = 900;
    st = Storage.getScreenTimeStatus(p);
    assert.equal(st.locked, true);
    assert.equal(st.limitSeconds, 900);
    p.screenTime.bonusSecondsToday = 15 * 60;
    st = Storage.getScreenTimeStatus(p);
    assert.equal(st.locked, false);
    assert.equal(st.limitSeconds, 1800);
    assert.equal(st.remainingSeconds, 900);
    assert.equal(p.screenTime.bonusSecondsToday, 900);
    const fresh = Storage.createDefaultProfile({ name: 'Fresh' });
    assert.equal(fresh.screenTime.bonusSecondsToday, 0);
    console.log('  ✅ 13. Screen-time status / bonus helper passed');
  }

  // 14. Sticker shared-pool inventory (owned, cross-scene placed, depleted lock, refund, grandfather migration)
  {
    const p = Storage.createDefaultProfile({ name: 'StickerKid' });
    p.inventory.stickers = ['stk_cheese'];
    let av = Storage.getStickerAvailability(p, 'stk_cheese');
    assert.equal(av.owned, 1);
    assert.equal(av.placed, 0);
    assert.equal(av.available, 1);

    const place1 = Storage.placeStickerInScene(p, 'kitchen', 'stk_cheese', 30, 40, 1);
    assert.equal(place1.ok, true);
    assert.equal(place1.available, 0);

    // Attempting to place again in another scene must fail (shared pool)
    const place2 = Storage.placeStickerInScene(p, 'forest', 'stk_cheese', 50, 50, 1);
    assert.equal(place2.ok, false);
    assert.equal(place2.reason, 'depleted');
    assert.equal(p.inventory.scenes.forest.length, 0);

    // Removing from kitchen refunds +1 to shared pool
    const rem = Storage.removeStickerFromScene(p, 'kitchen', place1.entry.uid);
    assert.equal(rem.ok, true);
    assert.equal(rem.available, 1);

    // Now placing in forest succeeds
    const place3 = Storage.placeStickerInScene(p, 'forest', 'stk_cheese', 50, 50, 1);
    assert.equal(place3.ok, true);
    assert.equal(place3.available, 0);

    // not_owned and invalid_coords (NaN) guards
    const notOwned = Storage.placeStickerInScene(p, 'kitchen', 'stk_rocket', 30, 40, 1);
    assert.equal(notOwned.ok, false);
    assert.equal(notOwned.reason, 'not_owned');
    const rem2 = Storage.removeStickerFromScene(p, 'forest', place3.entry.uid);
    assert.equal(rem2.ok, true);
    const badCoord = Storage.placeStickerInScene(p, 'kitchen', 'stk_cheese', NaN, 40, 1);
    assert.equal(badCoord.ok, false);
    assert.equal(badCoord.reason, 'invalid_coords');

    // Multi-profile isolation
    const pOther = Storage.createDefaultProfile({ name: 'OtherKid' });
    assert.equal(Storage.getStickerAvailability(pOther, 'stk_cheese').owned, 0);
    assert.equal(Storage.getStickerAvailability(p, 'stk_cheese').available, 1);

    // Grandfather migration: legacy save with more placed than owned tops up owned
    const legacy = {
      name: 'LegacyStickerKid',
      inventory: {
        stickers: ['stk_cheese'],
        scenes: {
          kitchen: [
            { uid: 'u1', stickerId: 'stk_cheese', x: 20, y: 20, scale: 1 },
            { uid: 'u2', stickerId: 'stk_cheese', x: 40, y: 20, scale: 1 }
          ],
          forest: [
            { uid: 'u3', stickerId: 'stk_cheese', x: 50, y: 50, scale: 1 }
          ],
          classroom: [],
          rooftop: []
        }
      }
    };
    const migrated = Storage.migrateProfileToV6(legacy);
    const migAv = Storage.getStickerAvailability(migrated, 'stk_cheese');
    assert.equal(migAv.owned, 3);
    assert.equal(migAv.placed, 3);
    assert.equal(migAv.available, 0);
    console.log('  ✅ 14. Sticker shared-pool inventory, guards, isolation & grandfather migration passed');
  }

  // 15. Pip & Buddy SVG layered animation hooks (idle, celebrate, frozen, happy eyes, buddy-idle)
  {
    const svg = Avatar.renderPipSVG({}, { idle: true });
    assert.ok(svg.includes('class="pip-layer-tail"'), 'Missing pip-layer-tail');
    assert.ok(svg.includes('class="pip-layer-body"'), 'Missing pip-layer-body');
    assert.ok(svg.includes('class="pip-layer-outfit"'), 'Missing pip-layer-outfit');
    assert.ok(svg.includes('class="pip-layer-head"'), 'Missing pip-layer-head');
    assert.ok(svg.includes('pip-layer-eyes'), 'Missing pip-layer-eyes');

    const happySvg = Avatar.renderPipSVG({ eyeStyle: 'happy' }, { idle: true });
    assert.ok(happySvg.includes('pip-eyes-happy'), 'Missing pip-eyes-happy class');

    const celSvg = Avatar.renderPipSVG({}, { celebrate: true });
    assert.ok(celSvg.includes('pip-celebrate'), 'Missing pip-celebrate class');

    const frozenSvg = Avatar.renderPipSVG({}, { isFrozenGag: true, idle: true });
    assert.ok(frozenSvg.includes('pip-shiver'), 'Frozen should use pip-shiver');
    assert.ok(frozenSvg.includes('pip-eyes-frozen'), 'Frozen should tag eyes as frozen');

    const staticSvg = Avatar.renderPipSVG({}, { idle: false });
    assert.ok(!staticSvg.includes('pip-idle'), 'Static Pip should not have pip-idle');

    for (const buddy of ['leo', 'ollie', 'benny', 'bella']) {
      const bSvg = Avatar.renderBuddySVG(buddy, 90);
      assert.ok(bSvg.includes('class="buddy-idle"'), `Buddy ${buddy} missing buddy-idle`);
    }
    console.log('  ✅ 15. Pip & Buddy SVG layered animation hooks passed');
  }

  // 16. P1-2 Zero dashed-box placeholder across ALL 1,025 words
  {
    const allWords = VocabDBMod.vocabDB.queryWords({ tier5Unlocked: true });
    assert.ok(allWords.length >= 1025, `Expected >= 1025 words, got ${allWords.length}`);
    for (const w of allWords) {
      const svg = SceneIllustrator.renderWordScene(w, {}, { width: 300, height: 190 });
      assert.ok(svg.includes('<svg'), `Missing SVG for ${w.id}`);
      assert.ok(!svg.includes('stroke-dasharray="6 4"'), `Legacy dashed-box placeholder found on ${w.id}`);
    }
    console.log(`  ✅ 16. Zero dashed-box placeholder verified across all ${allWords.length} words`);
  }

  // 17. P1-3 Shop consumables, limits, freeze_ticket streak fallback & buddy gear
  {
    const p = Storage.createDefaultProfile({ name: 'ShopKid' });
    for (let i = 0; i < 3; i++) {
      const r = Storage.addConsumable(p, 'freeze_ticket', 1);
      assert.equal(r.ok, true);
    }
    const over = Storage.addConsumable(p, 'freeze_ticket', 1);
    assert.equal(over.ok, false);
    assert.equal(over.reason, 'at_limit');
    assert.equal(Storage.getConsumableCount(p, 'freeze_ticket'), 3);

    // Freeze ticket fallback when shields === 0
    p.streak.count = 5;
    p.streak.shields = 0;
    p.streak.lastCompletedDate = '2026-12-10';
    const recRes = Storage.reconcileStreakOnOpen(p, '2026-12-13');
    assert.equal(recRes.event, 'freeze_ticket_consumed');
    assert.equal(p.streak.count, 5);
    assert.equal(p.streak.pendingFreezeGag, true);
    assert.equal(Storage.getConsumableCount(p, 'freeze_ticket'), 2);

    // Buddy gear rendering
    const leoGearSvg = Avatar.renderBuddySVG('leo', 100, { buddyEquipped: { leo: 'buddy_leo_scarf' } });
    assert.ok(leoGearSvg.includes('#EF4444'), 'Leo scarf should render when equipped');
    assert.ok(leoGearSvg.includes('class="buddy-eyes"'), 'Buddy should include buddy-eyes class');
    console.log('  ✅ 17. Shop consumables, freeze_ticket streak fallback & buddy gear passed');
  }

  // 18. P2-1 Full Pip animation states (ear-l/r, wave, thinking, sleepy, celebrate sparkles)
  {
    const waveSvg = Avatar.renderPipSVG({}, { idle: true, wave: true });
    assert.ok(waveSvg.includes('pip-wave'), 'Missing pip-wave');
    assert.ok(waveSvg.includes('pip-layer-ear-l') && waveSvg.includes('pip-layer-ear-r'), 'Missing ear twitch layers');
    assert.ok(waveSvg.includes('pip-layer-paw-r'), 'Missing paw wave layer');

    const thinkSvg = Avatar.renderPipSVG({}, { thinking: true });
    assert.ok(thinkSvg.includes('pip-thinking') && thinkSvg.includes('pip-thinking-bubble'), 'Missing thinking bubble');

    const sleepySvg = Avatar.renderPipSVG({}, { sleepy: true });
    assert.ok(sleepySvg.includes('pip-sleepy') && sleepySvg.includes('pip-zzz-float'), 'Missing sleepy Zzz');

    const celSvg = Avatar.renderPipSVG({}, { celebrate: true });
    assert.ok(celSvg.includes('pip-sparkle-burst'), 'Missing celebrate sparkle burst');
    console.log('  ✅ 18. Full Pip mood & layered animation hooks passed');
  }

  // 19. P2-2 All 52 letters (A-Z, a-z) stroke-order centerline paths
  {
    const defs = Stage1.LETTER_STROKE_DEFS;
    assert.ok(defs, 'Missing LETTER_STROKE_DEFS');
    const allLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
    for (const ch of allLetters) {
      const strokes = defs[ch];
      assert.ok(Array.isArray(strokes) && strokes.length >= 1 && strokes.length <= 4, `Invalid strokes for ${ch}`);
      for (const poly of strokes) {
        assert.ok(Array.isArray(poly) && poly.length >= 2, `Stroke polyline too short for ${ch}`);
      }
    }
    console.log('  ✅ 19. All 52 letters (A-Z, a-z) stroke-order paths verified');
  }

  // 20. PR #5 review fixes (crown850 vs hat_gold_crown, SceneIllustrator buddyEquipped & XML escape, lastFreezeSource)
  {
    const bothHatSvg = Avatar.renderPipSVG({ equipped: { crown850: true, hat: 'hat_beret' } }, {});
    assert.ok(bothHatSvg.includes('#E11D48'), 'Shop hat beret must render even when crown850 is unlocked');
    assert.ok(bothHatSvg.includes('👑'), 'Unlocked crown850 should still show mini crown crest beside shop hat');

    const goldCrownSvg = Avatar.renderPipSVG({ equipped: { hat: 'hat_gold_crown' } }, {});
    assert.ok(goldCrownSvg.includes('#FDE047') && goldCrownSvg.includes('#E11D48'), 'hat_gold_crown should have distinct explorer gold crown artwork');

    const sceneWithBuddy = SceneIllustrator.renderWordScene(
      {
        id: 'test_esc',
        word: 'run',
        pos: 'verb',
        illustrationSpec: {
          backdrop: 'meadow',
          buddy: 'leo',
          emoji: '<script>x</script>',
          sceneDesc: '" onmouseover="alert(1)'
        }
      },
      { buddyEquipped: { leo: 'buddy_leo_scarf' } }
    );
    assert.ok(!sceneWithBuddy.includes('<script>'), 'Scene SVG must XML-escape emoji content');
    assert.ok(!sceneWithBuddy.includes('" onmouseover="alert(1)"'), 'Scene SVG must escape aria-label quotes');
    assert.ok(sceneWithBuddy.includes('#EF4444'), 'Scene buddy should forward buddyEquipped gear');

    const p2 = Storage.createDefaultProfile({ name: 'FreezeSourceKid' });
    Storage.addConsumable(p2, 'freeze_ticket', 1);
    p2.streak.count = 3;
    p2.streak.shields = 0;
    p2.streak.lastCompletedDate = '2026-12-10';
    Storage.reconcileStreakOnOpen(p2, '2026-12-13');
    assert.equal(p2.streak.lastFreezeSource, 'freeze_ticket');
    console.log('  ✅ 20. PR #5 review fixes (crown850/shop hat, buddyEquipped/XML escape, freeze source) passed');
  }

  // 21. VocabDatabase IDB version-based cache skipping, getPackStatusList() states & shard update sync
  {
    const createMockIndexedDB = () => {
      const stores = { words: new Map(), packs: new Map(), meta: new Map() };
      const dbObj = {
        objectStoreNames: { contains: (name) => Object.prototype.hasOwnProperty.call(stores, name) },
        createObjectStore: (name) => {
          if (!stores[name]) stores[name] = new Map();
          return { createIndex() {} };
        },
        transaction() {
          const tx = { oncomplete: null, onerror: null, error: null };
          let pending = 0;
          const done = () => {
            queueMicrotask(() => {
              if (pending === 0 && typeof tx.oncomplete === 'function') tx.oncomplete();
            });
          };
          return {
            set oncomplete(fn) { tx.oncomplete = fn; done(); },
            get oncomplete() { return tx.oncomplete; },
            set onerror(fn) { tx.onerror = fn; },
            get onerror() { return tx.onerror; },
            objectStore(name) {
              const map = stores[name];
              const keyField = name === 'words' ? 'id' : (name === 'packs' ? 'packId' : 'key');
              return {
                getAll() {
                  const req = { result: Array.from(map.values()).map((v) => ({ ...v })), onsuccess: null, onerror: null };
                  pending++;
                  queueMicrotask(() => {
                    pending--;
                    if (typeof req.onsuccess === 'function') req.onsuccess();
                    done();
                  });
                  return req;
                },
                put(val) { map.set(val[keyField], { ...val }); },
                delete(key) { map.delete(key); }
              };
            }
          };
        }
      };
      return {
        stores,
        open() {
          const req = { result: dbObj, onupgradeneeded: null, onsuccess: null, onerror: null, onblocked: null };
          queueMicrotask(() => {
            if (typeof req.onupgradeneeded === 'function') req.onupgradeneeded({ target: { result: dbObj } });
            if (typeof req.onsuccess === 'function') req.onsuccess();
          });
          return req;
        }
      };
    };

    const s1Path = 'data/shards/shard_450_animals_nature.json';
    const s2Path = 'data/shards/shard_450_function_words.json';
    const shard1Json = JSON.parse(fs.readFileSync(path.join(rootDir, s1Path), 'utf8'));
    const shard2Json = JSON.parse(fs.readFileSync(path.join(rootDir, s2Path), 'utf8'));
    let shard1Version = '1.0.0';
    let failShard2 = false;
    const fetchLog = [];

    const mockFetch = async (url) => {
      const base = String(url).split('?')[0];
      fetchLog.push(url);
      if (base === 'data/shards/manifest.json') {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            manifestVersion: '1.0',
            shards: [
              { packId: shard1Json.packId, title: shard1Json.title, tier: shard1Json.tier, version: shard1Version, wordCount: shard1Json.words.length, url: s1Path },
              { packId: shard2Json.packId, title: shard2Json.title, tier: shard2Json.tier, version: shard2Json.version, wordCount: shard2Json.words.length, url: s2Path }
            ]
          })
        };
      }
      if (base === s1Path) {
        return { ok: true, status: 200, json: async () => ({ ...shard1Json, version: shard1Version }) };
      }
      if (base === s2Path) {
        if (failShard2) return { ok: false, status: 500, json: async () => ({}) };
        return { ok: true, status: 200, json: async () => shard2Json };
      }
      return { ok: false, status: 404, json: async () => ({}) };
    };

    const mockIDB = createMockIndexedDB();
    // Seed legacy pack_450_animals_nature_v1 to verify cleanup once shard_450_animals_nature_v1 exists
    mockIDB.stores.packs.set('pack_450_animals_nature_v1', { packId: 'pack_450_animals_nature_v1', version: '1.0.0', source: 'imported', wordCount: 25 });

    const db1 = new VocabDBMod.VocabDatabase();
    const res1 = await db1.init(VocabData.BUILTIN_PACKS, [s1Path, s2Path], {
      indexedDB: mockIDB,
      fetchImpl: mockFetch,
      manifestUrl: 'data/shards/manifest.json'
    });
    assert.equal(res1.mode, 'indexeddb');
    assert.equal(res1.fetchedShards, 2);
    assert.equal(res1.skippedShards, 0);
    assert.equal(res1.totalWords, 136 + shard1Json.words.length + shard2Json.words.length);
    assert.ok(!mockIDB.stores.packs.has('pack_450_animals_nature_v1'), 'Legacy sample pack metadata should be cleaned once migrated');

    const statuses1 = db1.getPackStatusList();
    assert.equal(statuses1.find((p) => p.packId === shard1Json.packId).status, 'downloaded');
    assert.equal(statuses1.find((p) => p.source === 'builtin').status, 'builtin');

    // Second boot with unchanged manifest versions must skip all shard fetches
    fetchLog.length = 0;
    const db2 = new VocabDBMod.VocabDatabase();
    const res2 = await db2.init(VocabData.BUILTIN_PACKS, [s1Path, s2Path], {
      indexedDB: mockIDB,
      fetchImpl: mockFetch,
      manifestUrl: 'data/shards/manifest.json'
    });
    assert.equal(res2.fetchedShards, 0);
    assert.equal(res2.skippedShards, 2);
    assert.deepEqual(fetchLog, ['data/shards/manifest.json'], 'Reload with matching IDB version must only fetch manifest.json');
    const statuses2 = db2.getPackStatusList();
    assert.equal(statuses2.find((p) => p.packId === shard1Json.packId).status, 'cached');
    assert.equal(statuses2.find((p) => p.packId === shard2Json.packId).status, 'cached');

    // Manual sync with bumped version on shard 1 only re-fetches shard 1
    fetchLog.length = 0;
    shard1Version = '1.0.1';
    const resSync = await db2.syncShards();
    assert.equal(resSync.fetchedShards, 1);
    assert.equal(resSync.skippedShards, 1);
    assert.equal(fetchLog.filter((u) => !u.startsWith('data/shards/manifest.json')).length, 1);
    const statusesAfterBump = db2.getPackStatusList();
    assert.equal(statusesAfterBump.find((p) => p.packId === shard1Json.packId).status, 'downloaded');
    assert.equal(statusesAfterBump.find((p) => p.packId === shard2Json.packId).status, 'cached');

    // Fresh DB with failing shard 2 download must mark shard 2 as not_downloaded
    shard1Version = '1.0.0';
    failShard2 = true;
    const freshIDB = createMockIndexedDB();
    const db3 = new VocabDBMod.VocabDatabase();
    const res3 = await db3.init(VocabData.BUILTIN_PACKS, [s1Path, s2Path], {
      indexedDB: freshIDB,
      fetchImpl: mockFetch,
      manifestUrl: 'data/shards/manifest.json'
    });
    assert.equal(res3.fetchedShards, 1);
    assert.equal(res3.failedShards, 1);
    assert.equal(db3.getPackStatusList().find((p) => p.packId === shard2Json.packId).status, 'not_downloaded');
    console.log('  ✅ 21. VocabDB IndexedDB version-cache skip, incremental update & not_downloaded status passed');
  }

  // 22. LobbyAndModalsController toggle-scene-decor hotfix regression
  {
    const decorProfile = Storage.createDefaultProfile({ name: 'DecorKid' });
    const toasts = [];
    let renderCount = 0;
    let saveCount = 0;
    const fakeApp = {
      getActiveProfile: () => decorProfile,
      storage: { save: () => { saveCount++; } },
      render: () => { renderCount++; },
      showToast: (msg) => { toasts.push(msg); },
      escapeHtml: (s) => String(s || '')
    };
    const lobby = new LobbyMod.LobbyAndModalsController(fakeApp);

    // Unowned item guard should toast cleanly without ReferenceError
    const handledUnowned = lobby.handleAction('toggle-scene-decor', {
      dataset: { id: 'decor_kitchen_curtain', scene: 'kitchen' }
    });
    assert.equal(handledUnowned, true);
    assert.equal(toasts.length, 1);
    assert.equal(decorProfile.inventory.activeSceneDecors.kitchen.length, 0);

    // Owned item toggles on then off cleanly using SCENE_CANVASES lookup
    decorProfile.inventory.ownedItems.push('decor_kitchen_curtain');
    lobby.handleAction('toggle-scene-decor', {
      dataset: { id: 'decor_kitchen_curtain', scene: 'kitchen' }
    });
    assert.deepEqual(decorProfile.inventory.activeSceneDecors.kitchen, ['decor_kitchen_curtain']);
    lobby.handleAction('toggle-scene-decor', {
      dataset: { id: 'decor_kitchen_curtain', scene: 'kitchen' }
    });
    assert.deepEqual(decorProfile.inventory.activeSceneDecors.kitchen, []);
    assert.equal(saveCount, 2);
    assert.equal(renderCount, 2);

    // Scene mismatch guard
    lobby.handleAction('toggle-scene-decor', {
      dataset: { id: 'decor_kitchen_curtain', scene: 'forest' }
    });
    assert.equal(toasts.length, 2);
    console.log('  ✅ 22. Lobby toggle-scene-decor hotfix (owned toggle on/off & guards) passed');
  }

  // 23. PR #6 review fixes: VocabDatabase offline->online sync cleanup, v0.9.0 IDB url backfill, subset urls & memory pruning
  {
    const createSimpleIDB = () => {
      const stores = { words: new Map(), packs: new Map(), meta: new Map() };
      const dbObj = {
        objectStoreNames: { contains: (name) => Object.prototype.hasOwnProperty.call(stores, name) },
        createObjectStore: (name) => { if (!stores[name]) stores[name] = new Map(); return { createIndex() {} }; },
        transaction() {
          const tx = { oncomplete: null, onerror: null, error: null };
          let pending = 0;
          const done = () => queueMicrotask(() => { if (pending === 0 && typeof tx.oncomplete === 'function') tx.oncomplete(); });
          return {
            set oncomplete(fn) { tx.oncomplete = fn; done(); },
            get oncomplete() { return tx.oncomplete; },
            set onerror(fn) { tx.onerror = fn; },
            get onerror() { return tx.onerror; },
            objectStore(name) {
              const map = stores[name];
              const keyField = name === 'words' ? 'id' : (name === 'packs' ? 'packId' : 'key');
              return {
                getAll() {
                  const req = { result: Array.from(map.values()).map((v) => ({ ...v })), onsuccess: null, onerror: null };
                  pending++;
                  queueMicrotask(() => { pending--; if (typeof req.onsuccess === 'function') req.onsuccess(); done(); });
                  return req;
                },
                put(val) { map.set(val[keyField], { ...val }); },
                delete(key) { map.delete(key); }
              };
            }
          };
        }
      };
      return {
        stores,
        open() {
          const req = { result: dbObj, onupgradeneeded: null, onsuccess: null, onerror: null, onblocked: null };
          queueMicrotask(() => {
            if (typeof req.onupgradeneeded === 'function') req.onupgradeneeded({ target: { result: dbObj } });
            if (typeof req.onsuccess === 'function') req.onsuccess();
          });
          return req;
        }
      };
    };

    const s1Path = 'data/shards/shard_450_animals_nature.json';
    const s2Path = 'data/shards/shard_450_function_words.json';
    const shard1Json = JSON.parse(fs.readFileSync(path.join(rootDir, s1Path), 'utf8'));
    const shard2Json = JSON.parse(fs.readFileSync(path.join(rootDir, s2Path), 'utf8'));
    let offline = true;
    let shard1Version = '1.0.0';
    let dropLastWordFromShard1 = false;
    const subsetFetchLog = [];

    const mockFetch = async (url) => {
      const base = String(url).split('?')[0];
      subsetFetchLog.push(base);
      if (offline) return { ok: false, status: 503, json: async () => ({}) };
      if (base === 'data/shards/manifest.json') {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            manifestVersion: '1.0',
            shards: [
              { packId: shard1Json.packId, title: shard1Json.title, tier: shard1Json.tier, version: shard1Version, wordCount: dropLastWordFromShard1 ? shard1Json.words.length - 1 : shard1Json.words.length, url: s1Path },
              { packId: shard2Json.packId, title: shard2Json.title, tier: shard2Json.tier, version: shard2Json.version, wordCount: shard2Json.words.length, url: s2Path }
            ]
          })
        };
      }
      if (base === s1Path) {
        const words = dropLastWordFromShard1 ? shard1Json.words.slice(0, -1) : shard1Json.words;
        return { ok: true, status: 200, json: async () => ({ ...shard1Json, version: shard1Version, words }) };
      }
      if (base === s2Path) {
        return { ok: true, status: 200, json: async () => shard2Json };
      }
      return { ok: false, status: 404, json: async () => ({}) };
    };

    // 23a. Offline boot followed by online syncShards must clean stale URL-keyed not_downloaded entries
    const idbOff = createSimpleIDB();
    const dbOff = new VocabDBMod.VocabDatabase();
    const resOff = await dbOff.init(VocabData.BUILTIN_PACKS, [s1Path, s2Path], {
      indexedDB: idbOff,
      fetchImpl: mockFetch,
      manifestUrl: 'data/shards/manifest.json'
    });
    assert.equal(resOff.failedShards, 2);
    offline = false;
    const resRecovered = await dbOff.syncShards();
    assert.equal(resRecovered.fetchedShards, 2);
    assert.equal(resRecovered.failedShards, 0);
    const listRecovered = dbOff.getPackStatusList();
    assert.equal(listRecovered.length, 5 + 2, 'Stale URL-keyed entries must be cleared after online sync');
    assert.ok(!listRecovered.some((p) => p.packId.endsWith('.json') || p.status === 'not_downloaded'));

    // 23b. v0.9.0 legacy IDB (without url) must backfill url online and remain cache-hit offline
    const legacyIDB = createSimpleIDB();
    for (const j of [shard1Json, shard2Json]) {
      legacyIDB.stores.packs.set(j.packId, {
        packId: j.packId,
        title: j.title,
        tier: j.tier,
        version: j.version || '1.0.0',
        source: 'shard',
        wordCount: j.words.length,
        installedAt: '2026-12-12T00:00:00Z'
      });
      for (const w of j.words) legacyIDB.stores.words.set(w.id, { ...w, packId: j.packId });
    }
    const dbUpgrade = new VocabDBMod.VocabDatabase();
    const resUpg = await dbUpgrade.init(VocabData.BUILTIN_PACKS, [s1Path, s2Path], {
      indexedDB: legacyIDB,
      fetchImpl: mockFetch,
      manifestUrl: 'data/shards/manifest.json'
    });
    assert.equal(resUpg.skippedShards, 2);
    assert.equal(legacyIDB.stores.packs.get(shard1Json.packId).url, s1Path, 'url must be backfilled in IDB');
    offline = true;
    const dbOfflineReload = new VocabDBMod.VocabDatabase();
    const resOfflineReload = await dbOfflineReload.init(VocabData.BUILTIN_PACKS, [s1Path, s2Path], {
      indexedDB: legacyIDB,
      fetchImpl: mockFetch,
      manifestUrl: 'data/shards/manifest.json'
    });
    assert.equal(resOfflineReload.skippedShards, 2);
    assert.equal(resOfflineReload.failedShards, 0);
    assert.equal(dbOfflineReload.getPackStatusList().length, 7);

    // 23c. Passing custom subset shardUrls without manifestUrl must not fetch manifest.json
    offline = false;
    subsetFetchLog.length = 0;
    const dbSubset = new VocabDBMod.VocabDatabase();
    await dbSubset.init(VocabData.BUILTIN_PACKS, [s1Path], { fetchImpl: mockFetch });
    assert.deepEqual(subsetFetchLog, [s1Path]);

    // 23d. Memory-mode syncShards must prune deleted words when shard version bumps
    const dbMem = new VocabDBMod.VocabDatabase();
    const resMem1 = await dbMem.init(VocabData.BUILTIN_PACKS, [s1Path, s2Path], {
      fetchImpl: mockFetch,
      manifestUrl: 'data/shards/manifest.json'
    });
    const removedWordId = shard1Json.words[shard1Json.words.length - 1].id;
    assert.ok(dbMem.getWordById(removedWordId));
    shard1Version = '1.0.1';
    dropLastWordFromShard1 = true;
    const resMem2 = await dbMem.syncShards();
    assert.equal(resMem2.totalWords, resMem1.totalWords - 1);
    assert.equal(dbMem.getWordById(removedWordId), null);
    console.log('  ✅ 23. PR #6 review fixes (syncShards cleanup, v0.9.0 url backfill, subset urls & memory pruning) passed');
  }

  // 24. PR #6 review fixes: sync-vocab-shards failure toast & vocabdb HTML escaping
  {
    const prevVocabDB = globalThis.LangugooVocabDB.vocabDB;
    try {
      const toasts = [];
      const escapeHtml = (s) => String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
      const fakeProfile = Storage.createDefaultProfile({ name: 'EscapeKid' });
      const fakeApp = {
        getActiveProfile: () => fakeProfile,
        storage: { save() {} },
        render() {},
        showToast: (msg) => { toasts.push(msg); },
        escapeHtml
      };
      const lobby = new LobbyMod.LobbyAndModalsController(fakeApp);

      // Failed sync in IDB mode must not show green "all up to date" toast
      globalThis.LangugooVocabDB.vocabDB = {
        syncShards: async () => ({ mode: 'indexeddb', totalWords: 136, shardsLoaded: 0, fetchedShards: 0, skippedShards: 0, failedShards: 11 })
      };
      lobby.handleAction('sync-vocab-shards', { dataset: {} });
      await new Promise((r) => setTimeout(r, 15));
      assert.equal(toasts.length, 1);
      assert.ok(toasts[0].includes('11 個分片無法下載') && !toasts[0].includes('皆為最新版本'), `Unexpected toast: ${toasts[0]}`);

      // Partial success + failure toast must surface failed count
      globalThis.LangugooVocabDB.vocabDB = {
        syncShards: async () => ({ mode: 'indexeddb', totalWords: 900, shardsLoaded: 10, fetchedShards: 2, skippedShards: 8, failedShards: 1 })
      };
      lobby.handleAction('sync-vocab-shards', { dataset: {} });
      await new Promise((r) => setTimeout(r, 15));
      assert.ok(toasts[1].includes('1 個失敗'), `Unexpected partial-failure toast: ${toasts[1]}`);

      // Custom imported word HTML payload must be escaped in vocabdb table & randomSampleResult
      const xssDb = new VocabDBMod.VocabDatabase();
      await xssDb.init(VocabData.BUILTIN_PACKS);
      await xssDb.importWordPack({
        packId: 'xss_test_pack',
        title: '<script>bad</script>',
        tier: 450,
        version: '1.0.0',
        words: [{
          id: 'w_450_<img src=x>',
          word: '<b>owl</b>',
          phonetic: '/aʊl/',
          pos: 'noun',
          scoreTier: 450,
          meaningZh: '<svg onload=alert(1)>',
          exampleEn: 'An <script>owl</script> flies.',
          exampleZh: '貓頭鷹飛翔。',
          illustrationSpec: { backdrop: 'forest', emoji: '🦉', sceneDesc: 'owl' }
        }]
      });
      globalThis.LangugooVocabDB.vocabDB = xssDb;
      lobby.activeModal = 'parent_dash';
      lobby.parentTab = 'vocabdb';
      lobby.vocabSearch = 'owl';
      lobby.randomSampleResult = [xssDb.getWordById('w_450_<img src=x>')];
      const modalHtml = lobby.renderActiveModal(fakeProfile);
      assert.ok(!modalHtml.includes('<svg onload=alert(1)>'), 'Unescaped meaningZh XSS detected');
      assert.ok(!modalHtml.includes('<script>owl</script>'), 'Unescaped exampleEn XSS detected');
      assert.ok(!modalHtml.includes('<b>owl</b>'), 'Unescaped word HTML detected');
      assert.ok(modalHtml.includes('&lt;svg onload=alert(1)&gt;'));
      console.log('  ✅ 24. PR #6 review fixes (sync-vocab-shards failure toast & vocabdb HTML escaping) passed');
    } finally {
      globalThis.LangugooVocabDB.vocabDB = prevVocabDB;
    }
  }

  console.log('\n🎉 All v0.9.1 unit tests passed!');
}

runTests().catch((err) => {
  console.error('❌ Unit test failure:', err);
  process.exit(1);
});
