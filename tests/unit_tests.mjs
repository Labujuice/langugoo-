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
const Stage3 = require('../js/stage3_tenses.js');

// Make globals available for cross-module calls during Node testing
globalThis.LangugooStorage = Storage;
globalThis.LangugooAvatar = Avatar;
globalThis.LangugooVocabDB = VocabDBMod;
globalThis.LangugooVocabData = VocabData;
globalThis.LangugooSceneIllustrator = SceneIllustrator;

async function runTests() {
  console.log('🧪 Running Langugoo Unit Tests...');

  // 1. Schema v1 -> v5 Migration & Zero Data Loss (AC-07)
  const mem = Storage.createMemoryStorage();
  const legacyV1 = {
    playerName: '阿寶',
    coins: 320,
    streakDays: 7,
    words: { apple: 3, share: 2 }
  };
  mem.setItem(Storage.STORAGE_KEY, JSON.stringify(legacyV1));
  const mgr = new Storage.StorageManager(mem);
  const state = mgr.getState();

  assert.equal(state.schemaVersion, 5);
  assert.equal(state.profiles.length, 1);
  const p0 = state.profiles[0];
  assert.equal(p0.name, '阿寶');
  assert.equal(p0.economy.coins, 320);
  assert.equal(p0.streak.count, 7);
  assert.equal(p0.flashcardProgress.currentScoreTier, 450);
  assert.equal(p0.flashcardProgress.cards.w_450_apple.box, 3);
  assert.equal(p0.parentSettings.tier5Unlocked, false);
  console.log('  ✅ 1. Schema v1 -> v5 zero-data-loss migration passed');

  // 2. Streak 8-day Freeze Shield + Missed Day Freeze Gag
  const d8 = Storage.recordDailyCompletion(p0, '2026-12-12');
  assert.equal(d8.incremented, true);
  assert.equal(d8.streak, 8);
  assert.equal(d8.awardedShield, true);
  assert.equal(p0.streak.shields, 1);

  // Simulate skipping 2 days -> shield consumed, streak preserved, pendingFreezeGag armed
  const openRes = Storage.reconcileStreakOnOpen(p0, '2026-12-15');
  assert.equal(openRes.event, 'shield_consumed');
  assert.equal(p0.streak.shields, 0);
  assert.equal(p0.streak.count, 8);
  assert.equal(p0.streak.pendingFreezeGag, true);
  console.log('  ✅ 2. 8-day freeze shield & missed-day preservation passed');

  // 3. SM-2 Box Intervals (1, 2, 4, 7, 15)
  let card = Storage.updateCardSM2(null, true, '2026-12-12');
  assert.equal(card.box, 2);
  assert.equal(card.intervalDays, 2);
  card = Storage.updateCardSM2(card, true, '2026-12-14');
  assert.equal(card.box, 3);
  assert.equal(card.intervalDays, 4);
  card = Storage.updateCardSM2(card, false, '2026-12-18');
  assert.equal(card.box, 1);
  assert.equal(card.intervalDays, 1);
  console.log('  ✅ 3. SM-2 interval progression passed');

  // 4. Multi-Profile (max 4) + Single Profile Export/Import + Conflict Resolution
  const p2 = mgr.createProfile('小美', { furColor: '#FAD2CC' });
  const exportedSingle = mgr.exportSingleProfile(p2.id, '2026-12-12');
  assert.match(exportedSingle.filename, /^langugoo_profile_.*_20261212\.json$/);

  const inspectedConflict = mgr.inspectImportPayload(exportedSingle.payload);
  assert.equal(inspectedConflict.kind, 'single_profile');
  assert.ok(inspectedConflict.conflictProfile);

  // Save as new creates a 3rd profile
  const addedRes = mgr.applyImport(inspectedConflict, { mode: 'save_as_new' });
  assert.equal(addedRes.status, 'added');
  assert.equal(mgr.getProfiles().length, 3);
  console.log('  ✅ 4. Multi-profile export/import & conflict handling passed');

  // 5. VocabDB (7000 goal), Tier 5 Sealing & Unbiased Random Draw
  const db = new VocabDBMod.VocabDatabase();
  await db.init(VocabData.BUILTIN_PACKS);
  const stats = db.getDatabaseStats({ tier5Unlocked: false });
  assert.equal(stats.targetTotalWords, 7000);
  assert.equal(stats.totalWords, 135);
  assert.equal(stats.visibleCount, 120); // 15 Tier 5 words sealed!

  const sealedQuery = db.queryWords({ tier: 900, tier5Unlocked: false });
  assert.equal(sealedQuery.length, 0);
  const unlockedQuery = db.queryWords({ tier: 900, tier5Unlocked: true });
  assert.equal(unlockedQuery.length, 15);

  // Import sample JSON expansion pack (+25 words)
  const samplePack = JSON.parse(fs.readFileSync(path.join(rootDir, 'packs/pack_450_animals_nature.json'), 'utf8'));
  const impRes = await db.importWordPack(samplePack);
  assert.equal(impRes.added, 25);
  assert.equal(db.getDatabaseStats().totalWords, 160);

  // Randomness check: 10 draws of 10 cards should NOT all yield the identical sequence
  const sequences = new Set();
  for (let i = 0; i < 10; i++) {
    const drawn = db.drawRandomWords({ tier: 450, count: 10 });
    assert.equal(drawn.length, 10);
    sequences.add(drawn.map((w) => w.id).join(','));
  }
  assert.ok(sequences.size > 1, 'Expected randomized draws to vary across invocations');
  console.log(`  ✅ 5. VocabDB sealing, pack import & random draw verified (${sequences.size}/10 distinct sequences)`);

  // 6. Avatar 10-layer SVG & Direct-Meaning Scene Illustrator
  const frozenSvg = Avatar.renderPipSVG(p0.appearance, { isFrozenGag: true });
  assert.ok(frozenSvg.includes('data-layer="1-tail"'));
  assert.ok(frozenSvg.includes('data-layer="10-hat-overlay"'));
  assert.ok(frozenSvg.includes('pip-shiver'));
  assert.ok(frozenSvg.includes('#9ED8F5'));

  const shareWord = db.getWordById('w_450_share');
  const sceneSvg = SceneIllustrator.renderWordScene(shareWord, p0.appearance);
  assert.ok(sceneSvg.includes('<svg') && sceneSvg.includes('data-layer="4-head"'));
  console.log('  ✅ 6. 10-layer Pip SVG, freeze gag & scene illustrator verified');

  // 7. Stage 3 Real-Time Grammar Coach
  const shareVerb = db.getWordById('w_450_share');
  const badPresent = Stage3.evaluateTenseSentence({
    tenseId: 'present_simple',
    subjectObj: { text: 'Pip', isThirdSingular: true },
    auxWord: '(無助動詞)',
    verbForm: 'share',
    verbRecord: shareVerb,
    timeExpr: 'every day'
  });
  assert.equal(badPresent.ok, false);
  assert.ok(badPresent.coachMsg.includes('shares'));

  const goodPresent = Stage3.evaluateTenseSentence({
    tenseId: 'present_simple',
    subjectObj: { text: 'Pip', isThirdSingular: true },
    auxWord: '(無助動詞)',
    verbForm: 'shares',
    verbRecord: shareVerb,
    timeExpr: 'every day'
  });
  assert.equal(goodPresent.ok, true);
  assert.equal(goodPresent.sentence, 'Pip shares every day.');

  const goodCont = Stage3.evaluateTenseSentence({
    tenseId: 'present_continuous',
    subjectObj: { text: 'Pip', be: 'is' },
    auxWord: 'is',
    verbForm: 'sharing',
    verbRecord: shareVerb,
    timeExpr: 'right now'
  });
  assert.equal(goodCont.ok, true);
  console.log('  ✅ 7. Stage 3 Grammar Coach validation verified');

  // 8. Static Bundle Size Check (< 1.5 MB)
  const runtimeDirs = ['index.html', 'css', 'js', 'packs'];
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
  console.log(`  ✅ 8. Runtime bundle size check passed: ${kb} KB (< 1536 KB)`);

  console.log('\n🎉 All unit tests passed!');
}

runTests().catch((err) => {
  console.error('❌ Unit test failure:', err);
  process.exit(1);
});
