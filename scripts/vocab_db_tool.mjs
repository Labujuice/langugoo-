#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  validateWordRecord,
  TARGET_TOTAL_WORDS,
  TIER_TARGETS,
  CEFR_TIER_STANDARDS,
  VALID_POS,
  POS_LABELS_ZH,
  SHARD_URLS
} = require('../js/vocab_db.js');
const { BUILTIN_PACKS, ALL_BUILTIN_WORDS } = require('../js/vocab_data.js');

const Avatar = require('../js/avatar.js');
const SceneIllustrator = require('../js/scene_illustrator.js');
globalThis.LangugooAvatar = Avatar;
globalThis.LangugooSceneIllustrator = SceneIllustrator;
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
  const manifestUrls = new Set();
  for (const entry of manifest.shards) {
    const filePath = path.join(rootDir, entry.url || '');
    if (!entry.url || !fs.existsSync(filePath)) {
      errors.push(`Manifest entry "${entry.packId}" points to missing file "${entry.url}"`);
      continue;
    }
    manifestUrls.add(entry.url);
    const loaded = byPackId.get(entry.packId);
    if (!loaded) {
      errors.push(`Manifest entry "${entry.packId}" not found among loaded shards`);
    } else if (Number(entry.wordCount) !== loaded.words.length) {
      errors.push(`Manifest wordCount mismatch for "${entry.packId}": manifest=${entry.wordCount}, actual=${loaded.words.length}`);
    }
  }

  const shardUrlSet = new Set(SHARD_URLS);
  for (const sp of shardPacks) {
    const rel = `data/shards/${sp._file}`;
    if (!manifestUrls.has(rel)) {
      errors.push(`Shard "${rel}" is missing from data/shards/manifest.json`);
    }
    if (!shardUrlSet.has(rel)) {
      errors.push(`Shard "${rel}" is missing from SHARD_URLS in js/vocab_db.js`);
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
      if (!VALID_POS.includes(w.pos)) {
        errors.push(`[${pack.packId}] ${w.id}: invalid pos "${w.pos}" (allowed: ${VALID_POS.join(', ')})`);
      }
      const isAllowedWordChars = /^[a-z]+$/.test(String(w.word || '')) || (w.word === 'I' && w.pos === 'pron');
      if (!isAllowedWordChars) {
        errors.push(`[${pack.packId}] ${w.id}: word "${w.word}" must be lowercase letters a-z only (except pronoun "I")`);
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
      const matched = formsToFind.filter(Boolean).some((f) => {
        const escaped = String(f).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').toLowerCase();
        return new RegExp(`\\b${escaped}\\b`, 'i').test(lowerEx);
      });
      if (!matched) {
        errors.push(`[${w.id}] exampleEn "${w.exampleEn}" does not reference word "${w.word}" or its forms as a whole word`);
      }

      const sceneSvg = SceneIllustrator.renderWordScene(w, {}, { width: 300, height: 190 });
      if (!sceneSvg || !sceneSvg.includes('<svg') || sceneSvg.includes('stroke-dasharray="6 4"')) {
        errors.push(`[${w.id}] rendered scene contains legacy dashed-box placeholder or invalid SVG`);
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
  const posCounts = {};
  for (const p of VALID_POS) posCounts[p] = 0;
  const allWords = [];
  for (const p of allPacks) {
    for (const w of p.words) {
      tierCounts[w.scoreTier] = (tierCounts[w.scoreTier] || 0) + 1;
      posCounts[w.pos] = (posCounts[w.pos] || 0) + 1;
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
  lines.push('## CEFR / Cambridge YLE / 課綱對齊標準表');
  lines.push('');
  lines.push('| Langugoo 分級 | CEFR 等級 | 劍橋兒童 / 台灣英語檢定對標 | 適齡與課綱階段 | 教學核心重點 | 當前字數 / 目標數 |');
  lines.push('| --- | --- | --- | --- | --- | ---: |');
  for (const tier of [450, 600, 750, 850, 900]) {
    const std = CEFR_TIER_STANDARDS[tier] || {};
    const tierLabel = tier === 900 ? '**900+ 分 (Archive)**' : `**${tier} 分**`;
    lines.push(`| ${tierLabel} | \`${std.code || ''}\` | ${std.yle || ''} | ${std.grade || ''} | ${std.desc || ''} | ${tierCounts[tier]} / ${TIER_TARGETS[tier]} |`);
  }
  lines.push('');
  lines.push('## 詞性分布統計（POS Coverage）');
  lines.push('');
  lines.push('| 詞性代碼 | 中文詞性 | 已列管字數 |');
  lines.push('| --- | --- | ---: |');
  for (const pos of VALID_POS) {
    lines.push(`| \`${pos}\` | ${POS_LABELS_ZH[pos] || pos} | ${posCounts[pos] || 0} |`);
  }
  lines.push('');
  lines.push('## 分階規模與進度總覽');
  lines.push('');
  lines.push('| 分數分級 | 定位 | 當前已列管數 | 最終目標數 | 狀態 |');
  lines.push('| --- | --- | ---: | ---: | --- |');
  lines.push(`| **450 分 (Tier 1)** | 兒童基礎啟航級 Starter | ${tierCounts[450]} | ${TIER_TARGETS[450]} | ✅ 預設起點（含核心功能詞與動物自然包） |`);
  lines.push(`| **600 分 (Tier 2)** | 生活應用級 Explorer | ${tierCounts[600]} | ${TIER_TARGETS[600]} | ✅ 60% 掌握解鎖（含進階功能詞分片） |`);
  lines.push(`| **750 分 (Tier 3)** | 進階表達級 Builder | ${tierCounts[750]} | ${TIER_TARGETS[750]} | ✅ 60% 掌握解鎖 |`);
  lines.push(`| **850 分 (Tier 4)** | 少年英語達人滿級 Champion | ${tierCounts[850]} | ${TIER_TARGETS[850]} | ✅ 80% 掌握頒發皇冠 |`);
  lines.push(`| **900+ 分 (Tier 5)** | 成人商務封存庫 Archive | ${tierCounts[900]} | ${TIER_TARGETS[900]} | 🔒 兒童模式預設封存 |`);
  lines.push('');

  const tierTitles = [
    [450, '450 分 — 基礎啟航級 (Starter / Pre-A1)'],
    [600, '600 分 — 生活應用級 (Explorer / A1)'],
    [750, '750 分 — 進階表達級 (Builder / A1+~A2)'],
    [850, '850 分 — 少年英語達人級 (Champion / A2+~B1 基礎)'],
    [900, '900+ 分 — 成人商務封存庫 (B2~C1 預設隱藏)']
  ];

  for (const [tier, title] of tierTitles) {
    const group = allWords.filter((w) => w.scoreTier === tier);
    lines.push(`## ${title}（共 ${group.length} 字）`);
    lines.push('');
    lines.push('| 列管編號 (`id`) | 單字 | 詞性 / 音標 | 中文釋義（含多義補充） | 動詞變化 (`base / past / p.p. / V-ing / 3rd`) | Stage 3 受詞片語 (`objects`) | 字義關聯插畫場景 (`illustrationSpec`) | 雙語情境例句 |');
    lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
    for (const w of group) {
      const formsStr = w.forms
        ? `${w.forms.base} / ${w.forms.past} / ${w.forms.pastParticiple} / ${w.forms.presentParticiple} / ${w.forms.thirdPerson}`
        : '—';
      const objStr = Array.isArray(w.objects) && w.objects.length > 0 ? w.objects.join(' · ') : '—';
      const sceneStr = `[${w.illustrationSpec.backdrop}] ${w.illustrationSpec.sceneDesc}`;
      const exStr = `${w.exampleEn} — ${w.exampleZh}`;
      const posZh = POS_LABELS_ZH[w.pos] ? `${POS_LABELS_ZH[w.pos]} ` : '';
      const meaningCell = w.secondaryMeaningZh
        ? `${w.meaningZh}<br><small>另義：${w.secondaryMeaningZh}</small>`
        : w.meaningZh;
      lines.push(`| \`${w.id}\` | **${w.word}** | \`${w.pos}\` (${posZh.trim()}) ${w.phonetic} | ${meaningCell} | ${formsStr} | ${objStr} | ${sceneStr} | ${exStr} |`);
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
  const posCounts = {};
  let polysemyCount = 0;
  for (const p of validated.allPacks) {
    for (const w of p.words) {
      counts[w.scoreTier] = (counts[w.scoreTier] || 0) + 1;
      posCounts[w.pos] = (posCounts[w.pos] || 0) + 1;
      if (w.pos === 'verb') verbCounts[w.scoreTier] = (verbCounts[w.scoreTier] || 0) + 1;
      if (w.secondaryMeaningZh) polysemyCount++;
    }
  }
  console.log('📊 Tier distribution:', counts, 'Verbs:', verbCounts, 'POS:', posCounts, 'Polysemous:', polysemyCount, 'Goal:', TARGET_TOTAL_WORDS);
}
