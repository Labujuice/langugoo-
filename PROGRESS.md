# Langugoo 開發進度追蹤（Progress Tracker）

> **當前版本階段：`v0.8.0` Milestone 3 Batch 1 詞彙擴充（1,000 / 7,000 字）已完成（Milestone 2 `v0.6.0-beta` 65% 已完成；Milestone 2.5 `v0.7.0` ✅ 已完成 78%）**
> 最後更新：2026-12-12

---

## 模組完成度總覽（v0.7.0 已完成）

| 模組領域 | 狀態 | 完成度 | 說明 |
| --- | --- | --- | --- |
| 1280×720 無捲軸自適應視窗 (`AC-01`) & 手機直式排版 | ✅ 已完成 | 95% | `>=700px` 零捲軸縮放＋`<700px` 手機直式排版完成；`v0.7.0` 補齊 21 個圖示按鈕 `aria-label` 與頁首版號顯示 |
| 永續存檔 Schema v6 與分析引擎 (`AC-02`, `AC-07`) | ✅ 已完成 | 95% | 維持相容 `CURRENT_SCHEMA_VERSION = 6`；`v0.7.0` 新增 8 項每日獎勵（含 `stage1Progress.listening` 預設值）、年齡層 (`junior`/`senior`)、7 日學習週報分析、真實 Ease 調整 SM-2 與 `sessionStorage` 斷線續玩 |
| Web Audio 合成器、`ITTSProvider` 與口說跟讀 | ✅ 已完成 | 95% | 2 首八音盒 BGM + SFX + `0.72x` Phonics 完成；`v0.7.0` 新增 `SpeakingRecorder` (`MediaRecorder` 跟讀錄音與回放) |
| Pip 10 層 SVG 紙娃娃與夥伴軍團 (`AC-03`) | ✅ 已完成 | 100% | 7 大特徵、首次免費＋150 金幣整容券、即時服飾穿戴、4 動物夥伴 |
| 連勝火焰與 8 天凍結搞笑動畫 (`AC-04`) | ✅ 已完成 | 98% | 修復 BUG-01：0 天連勝點擊 🔥 改顯示說明彈窗，僅真實斷簽護盾消耗或後台測試觸發凍結動畫 |
| 起司商店 & 星星貼紙盲盒/場景畫布 | ✅ 已完成 | 80% | 修復 BUG-04：金幣或星星不足時點擊給予明確 Toast 引導 |
| 7,000 字資料庫 (`VocabDB`) + CEFR 對齊 + 功能詞分片 | 🚧 擴容中 | 14% (1,000 / 7,000) | `v0.8.0` Batch 1：由 563 字擴充至 **1,000 字**（136 內建 + 864 分片；加範例包 1,025 字；+437 字、新增 4 分片）；分級 `450: 280` / `600: 270` / `750: 240` / `850: 194` / `900+: 16`；含 **67 核心功能詞**、9 大詞性、`CEFR_TIER_STANDARDS`、170 多義字 `secondaryMeaningZh`；下一步見 [docs/VOCAB_EXPANSION_PLAN.md](docs/VOCAB_EXPANSION_PLAN.md) |
| 階段一：六大感官互動樂園（新增聽句選圖） | ✅ 已完成 | 90% | 拼字／記憶翻牌／英文數詞數理／Canvas 描寫／2P 對戰完成；`v0.7.0` 新增第 6 模式「`🎧 聽句選圖` (`stage1_listening`)」 |
| 階段二：黃金分階單字卡 + Box 分層提取 (`AC-05`) | ✅ 已完成 | 90% | 主動回想＋同輪重考完成；`v0.7.0` 升級 `box 1→4+` 四階提取模式、主題式新字導入、隱藏未翻面 DOM 答案（BUG-07）、清晰精熟拆分（BUG-02）與解鎖時同步時態狀態 |
| 階段三：六大時態積木工坊 (`AC-06`) | ✅ 已完成 | 85% | 6 大時態＋SVO/SVC 受詞積木＋鎖定主詞＋不爆雷教練完成；`v0.7.0` 導入依分級漸進解鎖時態（`getUnlockedTensesForProfile`）、錯題加權與混合/不及物動詞干擾項過濾 |
| 12 題自適應定級、家長安全門與學習週報 | ✅ 已完成 | 92% | `v0.7.0` 升級 12 題 POS-Clean 自適應定級測驗、修復頁首切換器（BUG-03）、新增「📊 家長學習成效週報」與一鍵全開時態 |
| GitHub Actions 自動部署 (`AC-08`) | ✅ 已完成 | 100% | 推送 `main` 自動驗證字庫、單元測試並部署至 GitHub Pages |

---

## CEFR / Cambridge YLE / 臺灣課綱分級對照表（`v0.7.0` 確立）

| Langugoo 分級 | CEFR | Cambridge YLE / 檢定 | 臺灣學齡對應 |
| --- | --- | --- | --- |
| **450** (Starter) | `Pre-A1` | Cambridge YLE Starters | 國小 1–3 年級啟蒙 |
| **600** (Explorer) | `A1` | Cambridge YLE Movers | 國小 3–5 年級應用 |
| **750** (Builder) | `A1+ ~ A2` | Cambridge YLE Flyers | 國小高年級～國一銜接 |
| **850** (Champion) | `A2+ ~ B1 基礎` | 國中會考 / GEPT 初級 | 國小資優～國中進階 |
| **900+** (Business) | `B2 ~ C1` | 成人商務進階（預設封存） | 國中以上選修封存庫 |

---

## Milestone 2 (`v0.6.0-beta`) 已完成驗收清單

- [x] **PM 競品研究與 QA 規格書**：[docs/PM_RESEARCH_LOG.md](docs/PM_RESEARCH_LOG.md) 週期 1 落地
- [x] **Schema v6 與防刷經濟 (`js/storage.js`, `js/audio.js`)**：每日單輪領獎、XP/Combo、`box>=3` 60% 晉級鎖、`playCombo` / `playStarFanfare` / `0.72x` Phonics
- [x] **字庫分片與動詞受詞補齊 (`js/vocab_db.js`, `data/shards/*.json`)**：520 字、`verb.objects` 搭配、`vocab_db_tool.mjs --validate` 0 錯誤
- [x] **Duolingo 留存機制與大廳體驗**：Daily Quests、5 題初版定級測驗、Combo XP
- [x] **階段一 5 大感官模式、階段二主動回想、階段三 6 大時態原型與手機直式響應式 (`<700px`)**
- [x] **驗證通過**：`node tests/unit_tests.mjs` (10/10)、`node scripts/vocab_db_tool.mjs --validate` (0 errors)、`python3 tests/e2e_acceptance.py` & NEON MEDIUM MR Review `APPROVE`

---

## Milestone 2.5 (`v0.7.0`) QA 修復與教育專家升級驗收清單

- [x] **PM 週期 2 研究與規格書**：完成 [docs/PM_RESEARCH_LOG.md](docs/PM_RESEARCH_LOG.md) 週期 2（CEFR/YLE 對照表、BUG-01..07、專家 P0/P1 規格）
- [x] **核心存檔、7 日分析與錄音引擎 (`js/storage.js`, `js/audio.js`)**：
  - [x] 相容 Schema v6 擴充：`DAILY_REWARD_KEYS` 增至 8 項（含 `stage1_listening`）、`ageGroup` (`junior`/`senior`)、`parentSettings.unlockAllTenses`、`analytics.dailyHistory`、`getWeeklyAnalyticsSummary`、`getUnlockedTensesForProfile`、`getMasteryBreakdown`
  - [x] `updateCardSM2` 實作真實 Ease 調整間隔：`Math.max(1, Math.round(base * (next.ease / 2.5)))`
  - [x] `SpeakingRecorder` (`MediaRecorder` 跟讀錄音＋播放，無麥克風環境安全回傳 `{ ok, reason }`)
- [x] **字庫 CEFR 標準、67 功能詞與動詞搭配詞審核 (`js/vocab_db.js`, `data/shards/*.json`)**：
  - [x] `CEFR_TIER_STANDARDS`、9 大詞性 (`VALID_POS` + `POS_LABELS_ZH`)、`secondaryMeaningZh` (51 多義字)
  - [x] `shard_450_function_words.json` (42 字) + `shard_600_function_words.json` (25 字)，總計 **588 字**（563 內建+分片 + 25 範例擴充包）且 `< 1.5 MB`
  - [x] 全動詞 `objects` 搭配詞（修正 `speak`, `listen`, `talk`, `smile` 等）與 Stage 3 干擾項過濾（混合/不及物動詞排除介系詞與副詞干擾項）
- [x] **階段一／二／三專家級教學深化 (`js/stage1_games.js`, `js/stage2_flashcards.js`, `js/stage3_tenses.js`)**：
  - [x] 階段一第 6 模式「句子聽力理解 (`🎧 聽句選圖`)」
  - [x] 階段二 Box 分層回想（認義 ➔ 盲聽 ➔ 拼寫 ➔ 中翻英）、主題式新字導入、Speaking Shadowing 按鈕、BUG-02 清晰精熟拆分、BUG-07 翻面前不渲染背面答案
  - [x] 階段三依等級分階解鎖時態（`450/600/750/850`＋家長全開開關）與錯題加權（`mistakeIds` 優先抽題 + 單題錯 `>=2` 次寫入）
- [x] **12 題 POS-Clean 自適應定級、家長週報與 BUG-01..06 修復 (`js/lobby_and_parent.js`, `js/app.js`, `css/styles.css`, `index.html`)**：
  - [x] 12 題同詞性自適應定級（無 `(pos)` 標籤洩漏）
  - [x] 家長「📊 學習成效週報」、`junior`/`senior` 年齡切換、時態全開開關
  - [x] BUG-01 (🔥 連勝說明)、BUG-03 (頁首檔案切換按鈕)、BUG-04 (不足金幣/星星提示)、BUG-05 (21 個 `aria-label`)、BUG-06 (`sessionStorage` 重整續玩)、`?v=0.7.0` 快取更新
- [x] **全站驗證**：通過 `node tests/unit_tests.mjs`、`node scripts/vocab_db_tool.mjs --validate --gen-md --stats` 與 `python3 tests/e2e_acceptance.py`

---

## 供外部 AI / 審查者檢視的驗證入口

- 規格比對文件：`vocabulary_registry.md`、`ROADMAP.md`、`docs/PM_RESEARCH_LOG.md`
- 單元驗證：`node tests/unit_tests.mjs` & `node scripts/vocab_db_tool.mjs --validate`
- 實機瀏覽器驗收：`python3 tests/e2e_acceptance.py`
- 開發環境亦內建家長後台中的「字庫資料庫控制台」、「學習成效週報」與凍結動畫測試按鈕，方便快速驗證所有邊界情境。

---

## Milestone 3 Batch 1（`v0.8.0`）詞彙擴充驗收清單（563 → 1,000 字）

- [x] **規劃**：[docs/VOCAB_EXPANSION_PLAN.md](docs/VOCAB_EXPANSION_PLAN.md)（437 字精選詞表、品質量規、每批變更盤點清單、擴展性風險備忘、後續 6 批路線圖）
- [x] **新增 4 分片**：`shard_450_home_school` (108) / `shard_600_community` (125) / `shard_750_explorer` (120) / `shard_850_junior_high` (84)，已註冊 `manifest.json` 與 `SHARD_URLS`
- [x] **版本與快取**：`index.html` `?v=0.8.0`、`js/app.js` 版本徽章 `v0.8`
- [x] **測試斷言更新**：`tests/unit_tests.mjs`、`tests/e2e_acceptance.py`（`1000 / 7000`、`1025 / 7000`）
- [x] **驗證**：`node scripts/vocab_db_tool.mjs --validate` (1025 筆 / 16 packs / 0 錯誤 / 1072 KB)、`node tests/unit_tests.mjs`、`python3 tests/e2e_acceptance.py`
- [ ] **下一批前置**：依規劃書 §6 評估 tier-lazy 分片載入與分離 core/lazy 打包預算（現況約 1,830 字即觸及 1.5 MB 上限）、補上階段二分階解鎖「分母稀釋」的絕對字數上限
