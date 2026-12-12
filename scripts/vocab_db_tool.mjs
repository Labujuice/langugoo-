#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { validateWordRecord, TARGET_TOTAL_WORDS, TIER_TARGETS } = require('../js/vocab_db.js');
const { BUILTIN_PACKS, ALL_BUILTIN_WORDS } = require('../js/vocab_data.js');

const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const packsDir = path.join(rootDir, 'packs');

function loadExpansionPacks() {
  if (!fs.existsSync(packsDir)) return [];
  return fs
    .readdirSync(packsDir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(packsDir, f), 'utf8')));
}

function validateAll() {
  const seenIds = new Set();
  const seenWordsPerTier = new Set();
  const errors = [];

  const allPacks = [...BUILTIN_PACKS, ...loadExpansionPacks()];
  let totalChecked = 0;

  for (const pack of allPacks) {
    if (!pack.packId || !Array.isArray(pack.words)) {
      errors.push(`Invalid pack structure: ${pack.packId || 'unknown'}`);
      continue;
    }
    for (const w of pack.words) {
      totalChecked++;
      const res = validateWordRecord(w);
      if (!res.valid) {
        errors.push(`[${pack.packId}] ${w.id}: ${res.errors.join('; ')}`);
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

  if (errors.length > 0) {
    console.error('❌ Vocabulary validation FAILED:');
    for (const e of errors) console.error('  -', e);
    process.exit(1);
  }

  console.log(`✅ Validated ${totalChecked} vocabulary records across ${allPacks.length} packs (0 errors).`);
  return allPacks;
}

function generateMarkdown(allPacks) {
  const tierCounts = { 450: 0, 600: 0, 750: 0, 850: 0, 900: 0 };
  const allWords = [];
  for (const p of allPacks) {
    for (const w of p.words) {
      tierCounts[w.scoreTier] = (tierCounts[w.scoreTier] || 0) + 1;
      allWords.push({ ...w, packId: p.packId });
    }
  }

  const lines = [];
  lines.push('# Langugoo 450–850 分階核心列管單字總冊 (`vocabulary_registry.md`)');
  lines.push('');
  lines.push('> 本文件由 `scripts/vocab_db_tool.mjs` 與資料庫 `VocabDB` 自動同步生成與校驗，嚴格遵守 Master PRD v2.2 第三章四大列管規範。');
  lines.push(`> **總字庫目標**：\`${TARGET_TOTAL_WORDS} 字\`（目前資料庫首批已列管：\`${allWords.length} 字\`，內建核心 ${ALL_BUILTIN_WORDS.length} 字 ＋ 擴充包 ${allWords.length - ALL_BUILTIN_WORDS.length} 字）。`);
  lines.push('');
  lines.push('## 分階規模與進度總覽');
  lines.push('');
  lines.push('| 分數分級 | 定位 | 當前已列管數 | 最終目標數 | 狀態 |');
  lines.push('| --- | --- | ---: | ---: | --- |');
  lines.push(`| **450 分 (Tier 1)** | 兒童基礎啟航級 Starter | ${tierCounts[450]} | ${TIER_TARGETS[450]} | ✅ 預設起點（含擴充包） |`);
  lines.push(`| **600 分 (Tier 2)** | 生活應用級 Explorer | ${tierCounts[600]} | ${TIER_TARGETS[600]} | ✅ 兒童開放 |`);
  lines.push(`| **750 分 (Tier 3)** | 進階表達級 Builder | ${tierCounts[750]} | ${TIER_TARGETS[750]} | ✅ 兒童開放 |`);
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
    lines.push('| 列管編號 (`id`) | 單字 | 詞性 / 音標 | 中文釋義 | 動詞三態 (`base / past / p.p. / V-ing`) | 字義關聯插畫場景 (`illustrationSpec`) | 雙語情境例句 |');
    lines.push('| --- | --- | --- | --- | --- | --- | --- |');
    for (const w of group) {
      const formsStr = w.forms
        ? `${w.forms.base} / ${w.forms.past} / ${w.forms.pastParticiple} / ${w.forms.presentParticiple}`
        : '—';
      const sceneStr = `[${w.illustrationSpec.backdrop}] ${w.illustrationSpec.sceneDesc}`;
      const exStr = `${w.exampleEn} — ${w.exampleZh}`;
      lines.push(`| \`${w.id}\` | **${w.word}** | \`${w.pos}\` ${w.phonetic} | ${w.meaningZh} | ${formsStr} | ${sceneStr} | ${exStr} |`);
    }
    lines.push('');
  }

  const outPath = path.join(rootDir, 'vocabulary_registry.md');
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
  console.log(`📘 Generated ${outPath} (${allWords.length} words).`);
}

const args = new Set(process.argv.slice(2));
const packs = validateAll();

if (args.has('--gen-md')) {
  generateMarkdown(packs);
}
if (args.has('--stats') || (!args.has('--validate') && !args.has('--gen-md'))) {
  const counts = {};
  for (const p of packs) {
    for (const w of p.words) counts[w.scoreTier] = (counts[w.scoreTier] || 0) + 1;
  }
  console.log('📊 Tier distribution:', counts, 'Goal:', TARGET_TOTAL_WORDS);
}
