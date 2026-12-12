import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const Storage = require('../js/storage.js');
const Avatar = require('../js/avatar.js');
const VocabDBMod = require('../js/vocab_db.js');
const VocabData = require('../js/vocab_data.js');
const SceneIllustrator = require('../js/scene_illustrator.js');
const Stage1 = require('../js/stage1_games.js');
const Stage3 = require('../js/stage3_tenses.js');

// Make globals available for cross-module calls during Node testing
globalThis.LangugooStorage = Storage;
globalThis.LangugooAvatar = Avatar;
globalThis.LangugooVocabDB = VocabDBMod;
globalThis.LangugooVocabData = VocabData;
globalThis.LangugooSceneIllustrator = SceneIllustrator;
globalThis.LangugooStage1 = Stage1;
globalThis.LangugooStage3 = Stage3;

async function runTests() {
  console.log('🧪 Running Langugoo v0.6 Unit Tests...');

  // 1. Schema v1 -> v6 & v5 -> v6 Zero-Data-Loss Migration (AC-07)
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
  assert.equal(p0.economy.coins, 320);
  assert.equal(p0.streak.count, 7);
  assert.equal(p0.flashcardProgress.currentScoreTier, 450);
  assert.deepEqual(p0.flashcardProgress.unlockedTiers, [450]);
  assert.equal(p0.flashcardProgress.cards.w_450_apple.box, 3);
  assert.equal(p0.flashcardProgress.cards.w_450_share.box, 2);
  assert.equal(p0.parentSettings.tier5Unlocked, false);
  assert.ok(p0.economy.dailyRewards && p0.economy.dailyRewards.claimed);

  // v5 -> v6 migration preserves coins, cards, tier, and same-day rewardClaimed flag
  const todayStr = Storage.getTodayDateStr();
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
  assert.equal(p5.economy.coins, 450);
  assert.equal(p5.economy.dailyStars, 3);
  assert.equal(p5.streak.count, 5);
  assert.equal(p5.streak.shields, 1);
  assert.equal(p5.flashcardProgress.currentScoreTier, 600);
  assert.ok(p5.flashcardProgress.unlockedTiers.includes(450));
  assert.ok(p5.flashcardProgress.unlockedTiers.includes(600));
  assert.equal(p5.flashcardProgress.cards.w_450_apple.box, 4);
  assert.equal(p5.economy.dailyRewards.claimed.stage2_flashcards, true);
  console.log('  ✅ 1. Schema v1 -> v6 & v5 -> v6 zero-data-loss migration passed');

  // 2. Anti-farming claimDailyActivityReward (same-day cap + next-day reset)
  const farmProf = Storage.createDefaultProfile({ name: 'AntiFarm' }, '2026-12-12');
  const initCoins = farmProf.economy.coins; // 80
  const claim1 = Storage.claimDailyActivityReward(farmProf, 'stage1_spelling', 15, 1, '2026-12-12');
  assert.equal(claim1.granted, true);
  assert.equal(claim1.coinsAwarded, 15);
  assert.equal(claim1.starsAwarded, 1);
  assert.equal(claim1.xpAwarded, 30);
  assert.equal(farmProf.economy.coins, initCoins + 15);
  assert.equal(farmProf.economy.dailyStars, 1);
  assert.equal(farmProf.economy.xp, 30);

  const claim2 = Storage.claimDailyActivityReward(farmProf, 'stage1_spelling', 15, 1, '2026-12-12');
  assert.equal(claim2.granted, false);
  assert.equal(claim2.alreadyClaimed, true);
  assert.equal(claim2.coinsAwarded, 0);
  assert.equal(claim2.starsAwarded, 0);
  assert.equal(farmProf.economy.coins, initCoins + 15);
  assert.equal(farmProf.economy.dailyStars, 1);
  assert.equal(farmProf.economy.xp, 30);

  // Next day resets and grants again
  const claimNextDay = Storage.claimDailyActivityReward(farmProf, 'stage1_spelling', 15, 1, '2026-12-13');
  assert.equal(claimNextDay.granted, true);
  assert.equal(claimNextDay.coinsAwarded, 15);
  assert.equal(claimNextDay.starsAwarded, 1);
  assert.equal(farmProf.economy.coins, initCoins + 30);
  assert.equal(farmProf.economy.dailyStars, 1); // reset dailyStars on new day before granting +1
  assert.equal(farmProf.economy.xp, 60);
  console.log('  ✅ 2. Anti-farming claimDailyActivityReward (same-day block + next-day reset) passed');

  // 3. Redefined Mastery (box=2 false, box>=3 true) & Tier Progression Gate
  assert.equal(Storage.isWordMastered(null), false);
  assert.equal(Storage.isWordMastered({ box: 1 }), false);
  assert.equal(Storage.isWordMastered({ box: 2 }), false);
  assert.equal(Storage.isWordLearning({ box: 2 }), true);
  assert.equal(Storage.getWordMasteryStatus({ box: 2 }), 'learning');
  assert.equal(Storage.isWordMastered({ box: 3 }), true);
  assert.equal(Storage.isWordMastered({ box: 5 }), true);
  assert.equal(Storage.getWordMasteryStatus({ box: 3 }), 'mastered');

  const gateProf = Storage.createDefaultProfile({}, '2026-12-12');
  gateProf.flashcardProgress.unlockedTiers = [450];
  gateProf.parentSettings.tier5Unlocked = false;
  assert.equal(Storage.isTierUnlocked(gateProf, 450, {}), true);
  assert.equal(Storage.isTierUnlocked(gateProf, 600, { 450: { pct: 59 } }), false);
  assert.equal(Storage.isTierUnlocked(gateProf, 600, { 450: { pct: 60 } }), true);
  assert.equal(Storage.isTierUnlocked(gateProf, 750, { 450: { pct: 100 }, 600: { pct: 59 } }), false);
  assert.equal(Storage.isTierUnlocked(gateProf, 750, { 600: { pct: 60 } }), true);
  assert.equal(Storage.isTierUnlocked(gateProf, 850, { 750: { pct: 59 } }), false);
  assert.equal(Storage.isTierUnlocked(gateProf, 850, { 750: { pct: 60 } }), true);
  assert.equal(Storage.isTierUnlocked(gateProf, 900, { 850: { pct: 100 } }), false);

  gateProf.flashcardProgress.unlockedTiers = [450, 600];
  assert.equal(Storage.isTierUnlocked(gateProf, 600, { 450: { pct: 0 } }), true);
  gateProf.parentSettings.tier5Unlocked = true;
  assert.equal(Storage.isTierUnlocked(gateProf, 900, {}), true);
  console.log('  ✅ 3. Redefined mastery (box>=3) & Tier Progression Gate passed');

  // 4. Streak 8-day Freeze Shield + Missed Day Freeze Gag & SM-2 intervals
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

  let card = Storage.updateCardSM2(null, true, '2026-12-12');
  assert.equal(card.box, 2);
  assert.equal(card.intervalDays, 2);
  card = Storage.updateCardSM2(card, true, '2026-12-14');
  assert.equal(card.box, 3);
  assert.equal(card.intervalDays, 4);
  card = Storage.updateCardSM2(card, false, '2026-12-18');
  assert.equal(card.box, 1);
  assert.equal(card.intervalDays, 1);
  console.log('  ✅ 4. 8-day freeze shield & SM-2 progression passed');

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

  // 6. VocabDB Builtin + Shards + Sample Pack = 520 words, 0 validation errors, Tier 5 sealed, random draw
  const db = VocabDBMod.vocabDB;
  await db.init(VocabData.BUILTIN_PACKS);

  const shardFiles = VocabDBMod.SHARD_URLS;
  assert.equal(shardFiles.length, 4);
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
    await db.importWordPack(shardJson);
  }
  assert.equal(shardWordCount, 360);

  const baseStats = db.getDatabaseStats({ tier5Unlocked: false });
  assert.equal(baseStats.targetTotalWords, 7000);
  assert.equal(baseStats.totalWords, 495); // 135 builtin + 360 shards
  assert.equal(baseStats.visibleCount, 480); // 15 Tier 5 words sealed!

  assert.equal(db.queryWords({ tier: 900, tier5Unlocked: false }).length, 0);
  assert.equal(db.queryWords({ tier: 900, tier5Unlocked: true }).length, 15);

  const samplePack = JSON.parse(fs.readFileSync(path.join(rootDir, 'packs/pack_450_animals_nature.json'), 'utf8'));
  for (const w of samplePack.words) {
    const check = VocabDBMod.validateWordRecord(w);
    if (!check.valid) validationErrors.push({ source: 'sample_pack', id: w.id, errors: check.errors });
  }
  assert.equal(validationErrors.length, 0, `Validation errors found: ${JSON.stringify(validationErrors)}`);

  const impRes = await db.importWordPack(samplePack);
  assert.equal(impRes.added, 25);
  assert.equal(db.getDatabaseStats({ tier5Unlocked: false }).totalWords, 520);
  assert.equal(db.getDatabaseStats({ tier5Unlocked: false }).visibleCount, 505);

  const sequences = new Set();
  for (let i = 0; i < 10; i++) {
    const drawn = db.drawRandomWords({ tier: 450, count: 10 });
    assert.equal(drawn.length, 10);
    sequences.add(drawn.map((w) => w.id).join(','));
  }
  assert.ok(sequences.size > 1, 'Expected randomized draws to vary across invocations');
  console.log(`  ✅ 6. VocabDB shards + builtin + sample pack (520 words, 0 errors, Tier 5 sealed, ${sequences.size}/10 distinct draws) passed`);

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

  // 9. Stage 3 evaluateTenseSentence: all 6 tenses, object pairing, locked subject, scaffolded non-spoiler hints
  const eatVerb = db.getWordById('w_450_eat');
  assert.ok(eatVerb && eatVerb.forms && Array.isArray(eatVerb.objects) && eatVerb.objects.length > 0);
  const validObj = eatVerb.objects[0];

  const tenseCases = [
    {
      tenseId: 'present_simple',
      subjectObj: { text: 'Pip', isThirdSingular: true },
      auxWord: '(無助動詞)',
      verbForm: eatVerb.forms.thirdPerson,
      wrongVerbForm: eatVerb.forms.base,
      timeExpr: 'every day',
      expectedSentence: `Pip ${eatVerb.forms.thirdPerson} ${validObj} every day.`
    },
    {
      tenseId: 'present_continuous',
      subjectObj: { text: 'Pip', be: 'is' },
      auxWord: 'is',
      wrongAuxWord: 'are',
      verbForm: eatVerb.forms.presentParticiple,
      wrongVerbForm: eatVerb.forms.base,
      timeExpr: 'right now',
      expectedSentence: `Pip is ${eatVerb.forms.presentParticiple} ${validObj} right now.`
    },
    {
      tenseId: 'past_simple',
      subjectObj: { text: 'Bella' },
      auxWord: '(無助動詞)',
      verbForm: eatVerb.forms.past,
      wrongVerbForm: eatVerb.forms.base,
      timeExpr: 'yesterday',
      expectedSentence: `Bella ${eatVerb.forms.past} ${validObj} yesterday.`
    },
    {
      tenseId: 'past_continuous',
      subjectObj: { text: 'They', wasWere: 'were' },
      auxWord: 'were',
      wrongAuxWord: 'was',
      verbForm: eatVerb.forms.presentParticiple,
      wrongVerbForm: eatVerb.forms.past,
      timeExpr: 'at 8 last night',
      expectedSentence: `They were ${eatVerb.forms.presentParticiple} ${validObj} at 8 last night.`
    },
    {
      tenseId: 'past_perfect',
      subjectObj: { text: 'Benny' },
      auxWord: 'had',
      wrongAuxWord: 'was',
      verbForm: eatVerb.forms.pastParticiple,
      wrongVerbForm: eatVerb.forms.past,
      timeExpr: 'before dinner',
      expectedSentence: `Benny had ${eatVerb.forms.pastParticiple} ${validObj} before dinner.`
    },
    {
      tenseId: 'future_simple',
      subjectObj: { text: 'We' },
      auxWord: 'will',
      wrongAuxWord: 'is',
      verbForm: eatVerb.forms.base,
      wrongVerbForm: eatVerb.forms.past,
      timeExpr: 'tomorrow',
      expectedSentence: `We will ${eatVerb.forms.base} ${validObj} tomorrow.`
    }
  ];

  for (const tc of tenseCases) {
    // Correct sentence passes
    const good = Stage3.evaluateTenseSentence({
      tenseId: tc.tenseId,
      subjectObj: tc.subjectObj,
      auxWord: tc.auxWord,
      verbForm: tc.verbForm,
      verbRecord: eatVerb,
      objectExpr: validObj,
      timeExpr: tc.timeExpr
    });
    assert.equal(good.ok, true, `Expected ${tc.tenseId} to succeed: ${good.coachMsg}`);
    assert.equal(good.sentence, tc.expectedSentence);

    // 1st verb mistake returns scaffolded hint WITHOUT spoiling exact answer word
    const badVerb = Stage3.evaluateTenseSentence({
      tenseId: tc.tenseId,
      subjectObj: tc.subjectObj,
      auxWord: tc.auxWord,
      verbForm: tc.wrongVerbForm,
      verbRecord: eatVerb,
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

    // 1st aux mistake (when applicable) does NOT spoil exact aux word
    if (tc.wrongAuxWord) {
      const badAux = Stage3.evaluateTenseSentence({
        tenseId: tc.tenseId,
        subjectObj: tc.subjectObj,
        auxWord: tc.wrongAuxWord,
        verbForm: tc.verbForm,
        verbRecord: eatVerb,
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

  // Object pairing validation
  const missingObj = Stage3.evaluateTenseSentence({
    tenseId: 'present_simple',
    subjectObj: { text: 'Pip', isThirdSingular: true },
    auxWord: '(無助動詞)',
    verbForm: eatVerb.forms.thirdPerson,
    verbRecord: eatVerb,
    objectExpr: '',
    timeExpr: 'every day'
  });
  assert.equal(missingObj.ok, false);
  assert.equal(missingObj.errorSlot, 'object');

  const decoyObj = Stage3.evaluateTenseSentence({
    tenseId: 'present_simple',
    subjectObj: { text: 'Pip', isThirdSingular: true },
    auxWord: '(無助動詞)',
    verbForm: eatVerb.forms.thirdPerson,
    verbRecord: eatVerb,
    objectExpr: 'a giant purple spaceship',
    timeExpr: 'every day',
    slotMistakes: { aux: 0, verb: 0, object: 0 }
  });
  assert.equal(decoyObj.ok, false);
  assert.equal(decoyObj.errorSlot, 'object');
  assert.ok(!decoyObj.coachMsg.includes(validObj), 'Object hint should not spoil exact answer on 1st mistake');

  // Locked subject validation in Stage3Controller (s3-pick-subj cannot change targetSubjectIdx)
  const mockApp = {
    getActiveProfile: () => gateProf,
    storage: { save: () => {} },
    render: () => {}
  };
  const s3Ctrl = new Stage3.Stage3Controller(mockApp);
  s3Ctrl.generateNewQuestion();
  const lockedIdx = s3Ctrl.currentQuestion.targetSubjectIdx;
  s3Ctrl.handleAction('s3-pick-subj', { dataset: { idx: String((lockedIdx + 1) % 6) } });
  assert.equal(s3Ctrl.selectedSubjectIdx, lockedIdx, 'Target subject must stay locked');
  console.log('  ✅ 9. Stage 3 all 6 tenses, object pairing, locked subject & non-spoiler hints passed');

  // 10. Static Bundle Size Check (< 1.5 MB including data/shards)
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
  console.log(`  ✅ 10. Runtime bundle size check passed: ${kb} KB (< 1536 KB)`);

  console.log('\n🎉 All v0.6 unit tests passed!');
}

runTests().catch((err) => {
  console.error('❌ Unit test failure:', err);
  process.exit(1);
});
