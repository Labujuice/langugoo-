#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { validateWordRecord, TARGET_TOTAL_WORDS, TIER_TARGETS } = require('../js/vocab_db.js');
const { BUILTIN_PACKS, ALL_BUILTIN_WORDS } = require('../js/vocab_data.js');

const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const packsDir = path.join(rootDir, 'packs');
const shardsDir = path.join(rootDir, 'data', 'shards');
const VALID_BACKDROPS = new Set(['meadow', 'kitchen', 'classroom', 'night', 'ocean', 'city', 'forest', 'mountain']);
const MAX_BUNDLE_BYTES = 1.5 * 1024 * 1024;

function loadJsonPacksFromDir(dirPath, { excludeFiles = new Set(), sourceLabel = 'pack' } = {}) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith('.json') && !excludeFiles.has(f))
    .sort()
    .map((f) => ({
      ...JSON.parse(fs.readFileSync(path.join(dirPath, f), 'utf8')),
      _source: sourceLabel,
      _file: f
    }));
}

function measureBundleBytes() {
  const targets = ['index.html', 'css', 'js', 'packs', 'data'];
  let totalBytes = 0;
  function walk(target) {
    if (!fs.existsSync(target)) return;
    const st = fs.statSync(target);
    if (st.isDirectory()) {
      for (const entry of fs.readdirSync(target)) walk(path.join(target, entry));
    } else {
      totalBytes += st.size;
    }
  }
  for (const t of targets) walk(path.join(rootDir, t));
  return totalBytes;
}

function validateManifest(shardPacks, errors) {
  const manifestPath = path.join(shardsDir, 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    errors.push('Missing data/shards/manifest.json');
    return;
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (!Array.isArray(manifest.shards)) {
    errors.push('data/shards/manifest.json missing shards array');
    return;
  }
  const byPackId = new Map(shardPacks.map((p) => [p.packId, p]));
  for (const entry of manifest.shards) {
    const filePath = path.join(rootDir, entry.url || '');
    if (!entry.url || !fs.existsSync(filePath)) {
      errors.push(`Manifest entry "${entry.packId}" points to missing file "${entry.url}"`);
      continue;
    }
    const loaded = byPackId.get(entry.packId);
    if (!loaded) {
      errors.push(`Manifest entry "${entry.packId}" not found among loaded shards`);
    } else if (Number(entry.wordCount) !== loaded.words.length) {
      errors.push(`Manifest wordCount mismatch for "${entry.packId}": manifest=${entry.wordCount}, actual=${loaded.words.length}`);
    }
  }
}

function validateAll() {
  const seenIds = new Set();
  const seenWordsPerTier = new Set();
  const errors = [];

  const builtinTagged = BUILTIN_PACKS.map((p) => ({ ...p, _source: 'builtin' }));
  const shardPacks = loadJsonPacksFromDir(shardsDir, { excludeFiles: new Set(['manifest.json']), sourceLabel: 'shard' });
  const expansionPacks = loadJsonPacksFromDir(packsDir, { sourceLabel: 'expansion' });

  validateManifest(shardPacks, errors);

  const allPacks = [...builtinTagged, ...shardPacks, ...expansionPacks];
  let totalChecked = 0;

  for (const pack of allPacks) {
    if (!pack.packId || !Array.isArray(pack.words)) {
      errors.push(`Invalid pack structure: ${pack.packId || pack._file || 'unknown'}`);
      continue;
    }
    for (const w of pack.words) {
      totalChecked++;
      const res = validateWordRecord(w);
      if (!res.valid) {
        errors.push(`[${pack.packId}] ${w.id}: ${res.errors.join('; ')}`);
      }
      if (!/^[a-z]+$/.test(String(w.word || ''))) {
        errors.push(`[${pack.packId}] ${w.id}: word "${w.word}" must be lowercase letters a-z only`);
      }
      if (w.illustrationSpec && !VALID_BACKDROPS.has(w.illustrationSpec.backdrop)) {
        errors.push(`[${pack.packId}] ${w.id}: unknown backdrop "${w.illustrationSpec.backdrop}"`);
      }
      if (w.pos === 'verb') {
        if (!w.forms || !w.forms.thirdPerson) {
          errors.push(`[${pack.packId}] ${w.id}: verb missing forms.thirdPerson`);
        }
        if (!Array.isArray(w.objects) || w.objects.length < 2) {
          errors.push(`[${pack.packId}] ${w.id}: verb must have objects array with >= 2 Stage 3 phrases`);
        }
      }
      if (seenIds.has(w.id)) {
        errors.push(`Duplicate id detected: ${w.id}`);
      }
      seenIds.add(w.id);

      const tierWordKey = `${w.scoreTier}:${String(w.word).toLowerCase()}`;
      if (seenWordsPerTier.has(tierWordKey)) {
        errors.push(`Duplicate word in same tier: ${tierWordKey}`);
      }
      seenWordsPerTier.add(tierWordKey);

      // Verify exampleEn contains word or one of its verb forms
      const formsToFind = [w.word];
      if (w.forms) {
        formsToFind.push(w.forms.base, w.forms.past, w.forms.pastParticiple, w.forms.presentParticiple, w.forms.thirdPerson);
      }
      const lowerEx = String(w.exampleEn || '').toLowerCase();
      const matched = formsToFind.filter(Boolean).some((f) => lowerEx.includes(String(f).toLowerCase()));
      if (!matched) {
        errors.push(`[${w.id}] exampleEn "${w.exampleEn}" does not reference word "${w.word}" or its forms`);
      }
    }
  }

  const bundleBytes = measureBundleBytes();
  if (bundleBytes >= MAX_BUNDLE_BYTES) {
    errors.push(`Runtime bundle size ${(bundleBytes / 1024).toFixed(1)} KB exceeds 1.5 MB (${(MAX_BUNDLE_BYTES / 1024).toFixed(0)} KB)`);
  }

  if (errors.length > 0) {
    console.error('❌ Vocabulary validation FAILED:');
    for (const e of errors) console.error('  -', e);
    process.exit(1);
  }

  const kb = (bundleBytes / 1024).toFixed(1);
  console.log(`✅ Validated ${totalChecked} vocabulary records across ${allPacks.length} packs (0 errors).`);
  console.log(`📦 Runtime bundle size (index.html + css + js + packs + data): ${kb} KB (< 1536.0 KB).`);
  return { allPacks, shardPacks, expansionPacks, bundleBytes };
}

function generateMarkdown({ allPacks, shardPacks, expansionPacks }) {
  const tierCounts = { 450: 0, 600: 0, 750: 0, 850: 0, 900: 0 };
  const allWords = [];
  for (const p of allPacks) {
    for (const w of p.words) {
      tierCounts[w.scoreTier] = (tierCounts[w.scoreTier] || 0) + 1;
      allWords.push({ ...w, packId: p.packId });
    }
  }

  const shardWordCount = shardPacks.reduce((acc, p) => acc + p.words.length, 0);
  const expansionWordCount = expansionPacks.reduce((acc, p) => acc + p.words.length, 0);

  const lines = [];
  lines.push('# Langugoo 450–850 分階核心列管單字總冊 (`vocabulary_registry.md`)');
  lines.push('');
  lines.push('> 本文件由 `scripts/vocab_db_tool.mjs` 與資料庫 `VocabDB` 自動同步生成與校驗，嚴格遵守 Master PRD v2.2 第三章四大列管規範。');
  lines.push(`> **總字庫目標**：\`${TARGET_TOTAL_WORDS} 字\`（目前已列管：\`${allWords.length} 字\` ＝ 內建核心 ${ALL_BUILTIN_WORDS.length} 字 ＋ 分片字庫 ${shardWordCount} 字 ＋ 擴充包 ${expansionWordCount} 字）。`);
  lines.push('');
  lines.push('## 分階規模與進度總覽');
  lines.push('');
  lines.push('| 分數分級 | 定位 | 當前已列管數 | 最終目標數 | 狀態 |');
  lines.push('| --- | --- | ---: | ---: | --- |');
  lines.push(`| **450 分 (Tier 1)** | 兒童基礎啟航級 Starter | ${tierCounts[450]} | ${TIER_TARGETS[450]} | ✅ 預設起點（含分片與擴充包） |`);
  lines.push(`| **600 分 (Tier 2)** | 生活應用級 Explorer | ${tierCounts[600]} | ${TIER_TARGETS[600]} | ✅ 60% 掌握解鎖 |`);
  lines.push(`| **750 分 (Tier 3)** | 進階表達級 Builder | ${tierCounts[750]} | ${TIER_TARGETS[750]} | ✅ 60% 掌握解鎖 |`);
  lines.push(`| **850 分 (Tier 4)** | 少年英語達人滿級 Champion | ${tierCounts[850]} | ${TIER_TARGETS[850]} | ✅ 80% 掌握頒發皇冠 |`);
  lines.push(`| **900+ 分 (Tier 5)** | 成人商務封存庫 Archive | ${tierCounts[900]} | ${TIER_TARGETS[900]} | 🔒 兒童模式預設封存 |`);
  lines.push('');

  const tierTitles = [
    [450, '450 分 — 基礎啟航級 (Starter)'],
    [600, '600 分 — 生活應用級 (Explorer)'],
    [750, '750 分 — 進階表達級 (Builder)'],
    [850, '850 分 — 少年英語達人級 (Champion)'],
    [900, '900+ 分 — 成人商務封存庫 (預設隱藏)']
  ];

  for (const [tier, title] of tierTitles) {
    const group = allWords.filter((w) => w.scoreTier === tier);
    lines.push(`## ${title}（共 ${group.length} 字）`);
    lines.push('');
    lines.push('| 列管編號 (`id`) | 單字 | 詞性 / 音標 | 中文釋義 | 動詞變化 (`base / past / p.p. / V-ing / 3rd`) | Stage 3 受詞片語 (`objects`) | 字義關聯插畫場景 (`illustrationSpec`) | 雙語情境例句 |');
    lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
    for (const w of group) {
      const formsStr = w.forms
        ? `${w.forms.base} / ${w.forms.past} / ${w.forms.pastParticiple} / ${w.forms.presentParticiple} / ${w.forms.thirdPerson}`
        : '—';
      const objStr = Array.isArray(w.objects) && w.objects.length > 0 ? w.objects.join(' · ') : '—';
      const sceneStr = `[${w.illustrationSpec.backdrop}] ${w.illustrationSpec.sceneDesc}`;
      const exStr = `${w.exampleEn} — ${w.exampleZh}`;
      lines.push(`| \`${w.id}\` | **${w.word}** | \`${w.pos}\` ${w.phonetic} | ${w.meaningZh} | ${formsStr} | ${objStr} | ${sceneStr} | ${exStr} |`);
    }
    lines.push('');
  }

  const outPath = path.join(rootDir, 'vocabulary_registry.md');
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
  console.log(`📘 Generated ${outPath} (${allWords.length} words).`);
}

const args = new Set(process.argv.slice(2));
const validated = validateAll();

if (args.has('--gen-md')) {
  generateMarkdown(validated);
}
if (args.has('--stats') || (!args.has('--validate') && !args.has('--gen-md'))) {
  const counts = {};
  const verbCounts = {};
  for (const p of validated.allPacks) {
    for (const w of p.words) {
      counts[w.scoreTier] = (counts[w.scoreTier] || 0) + 1;
      if (w.pos === 'verb') verbCounts[w.scoreTier] = (verbCounts[w.scoreTier] || 0) + 1;
    }
  }
  console.log('📊 Tier distribution:', counts, 'Verbs:', verbCounts, 'Goal:', TARGET_TOTAL_WORDS);
}
