# Langugoo 開發進度追蹤（Progress Tracker）

> **當前版本階段：`v0.9.1` 熱修復與字庫分片／快取一致性升級（修正 `toggle-scene-decor` Crash、25 字動物自然包併入預設分片開機達 1,025 字、IndexedDB 依版本快取跳過下載＋字庫包狀態清單；承 `v0.9.0` 與 `v0.8.2`）**
> 最後更新：2026-12-13

---

## 模組完成度總覽（v0.9.1 進行中）

| 模組領域 | 狀態 | 完成度 | 說明 |
| --- | --- | --- | --- |
| 1280×720 無捲軸自適應視窗 (`AC-01`) & 手機直式排版 | ✅ 已完成 | 98% | `>=700px` 零捲軸縮放＋`<700px` `390×660`／`360×640` 一屏零捲動重構完成 |
| 永續存檔 Schema v6 與分析引擎 (`AC-02`, `AC-07`) | ✅ 已完成 | 95% | 維持相容 `CURRENT_SCHEMA_VERSION = 6`；含 8 項每日獎勵、年齡層 (`junior`/`senior`)、7 日週報、真實 Ease 調整 SM-2 與 `sessionStorage` 續玩 |
| Web Audio 合成器、`ITTSProvider` 與口說跟讀 | ✅ 已完成 | 95% | 2 首八音盒 BGM + SFX + `0.72x` Phonics + `SpeakingRecorder` (`MediaRecorder` 跟讀錄音與回放) |
| Pip 10 層 SVG 紙娃娃與夥伴軍團 (`AC-03`) | ✅ 已完成 | 100% | `v0.9.0` 補齊 Pip / 夥伴全套分層互動動畫、7 大特徵、即時服飾穿戴、4 動物夥伴 |
| 連勝火焰與 8 天凍結搞笑動畫 (`AC-04`) | ✅ 已完成 | 98% | 修復 BUG-01：0 天連勝點擊 🔥 改顯示說明彈窗，僅真實斷簽護盾消耗或後台測試觸發凍結動畫 |
| 起司商店 & 星星貼紙盲盒/場景畫布 | ✅ 已完成 | 90% | `v0.9.0` 新增商店消耗品與金幣水槽；`v0.9.1` 修復場景裝飾切換 (`toggle-scene-decor`) Crash |
| 7,000 字資料庫 (`VocabDB`) + CEFR 對齊 + 版本快取 | 🚧 擴容中 | 15% (1,025 / 7,000) | `v0.9.1` 將 25 字動物自然包併入預設第 11 分片，開機一致達 **1,025 字**（136 內建 + 889 分片；兒童可見 1,009 字）；分級 `450: 305` / `600: 270` / `750: 240` / `850: 194` / `900+: 16`；IndexedDB 依 `manifest.json` 版本快取跳過下載＋字庫包狀態清單；見 [docs/VOCAB_EXPANSION_PLAN.md](docs/VOCAB_EXPANSION_PLAN.md) |
| 階段一：六大感官互動樂園（新增聽句選圖與 52 字母筆順） | ✅ 已完成 | 94% | 拼字／記憶翻牌／英文數理／Canvas 描寫（`v0.9.0` 52 字母筆順路徑）／2P 對戰／`🎧 聽句選圖` 完成 |
| 階段二：黃金分階單字卡 + Box 分層提取 (`AC-05`) | ✅ 已完成 | 92% | 主動回想、`box 1→4+` 四階提取、主題式新字導入、隱藏未翻面答案（BUG-07）、時態同步與 `v0.9.0` 全覆蓋插畫模板 |
| 階段三：六大時態積木工坊 (`AC-06`) | ✅ 已完成 | 88% | 6 大時態＋SVO/SVC 受詞積木＋鎖定主詞＋分階漸進解鎖＋錯題加權與干擾項過濾 |
| 12 題自適應定級、家長安全門與學習週報 | ✅ 已完成 | 94% | 12 題 POS-Clean 定級、「📊 學習成效週報」、一鍵全開時態、`v0.9.1` 字庫包與快取狀態面板 |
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
  - [x] BUG-01 (🔥 連勝說明)、BUG-03 (頁首檔案切換按鈕)、BUG-04 (不足金幣/星星提示)、BUG-05 (21 個 `aria-label`)、BUG-06 (`sessionStorage` 重整續玩恢復)、`?v=0.7.0` 快取更新
- [x] **全站驗證**：通過 `node tests/unit_tests.mjs`、`node scripts/vocab_db_tool.mjs --validate --gen-md --stats` 與 `python3 tests/e2e_acceptance.py`

---

## 供外部 AI / 審查者檢視的驗證入口

- 規格比對文件：`vocabulary_registry.md`、`ROADMAP.md`、`docs/PM_RESEARCH_LOG.md`
- 單元驗證：`node tests/unit_tests.mjs` & `node scripts/vocab_db_tool.mjs --validate`
- 實機瀏覽器驗收：`python3 tests/e2e_acceptance.py`
- 開發環境亦內建家長後台中的「字庫資料庫控制台」、「學習成效週報」與凍結動畫測試按鈕，方便快速驗證所有邊界情境。

---

## Milestone 3 Batch 1 (`v0.8.0` ～ `v0.9.1`) 推進紀錄

### `v0.8.0` Batch 1 詞彙擴充（563 → 1,000 字）
- [x] **規劃**：[docs/VOCAB_EXPANSION_PLAN.md](docs/VOCAB_EXPANSION_PLAN.md)（437 字精選詞表、品質量規、每批變更盤點清單、擴展性風險備忘、後續路線圖）
- [x] **新增 4 分片**：`shard_450_home_school` (108) / `shard_600_community` (125) / `shard_750_explorer` (120) / `shard_850_junior_high` (84)，已註冊 `manifest.json` 與 `SHARD_URLS`
- [x] **測試與驗收**：`node scripts/vocab_db_tool.mjs --validate` (1025 筆 / 16 packs / 0 錯誤)、`node tests/unit_tests.mjs`、`python3 tests/e2e_acceptance.py`

### `v0.8.2` & `v0.9.0` 體驗與美術深化重構
- [x] **`v0.8.2` QA P0 修復**：補強跨瀏覽器互動與詞彙控制台細節修復
- [x] **`v0.9.0` 體驗深化**：手機 `390×660`／`360×640` 一屏零捲動重構、消滅佔位符主題場景模板 (`js/scene_illustrator.js`)、商店消耗品與長期金幣水槽、Pip/夥伴全套分層動畫 (`js/avatar.js`)、52 字母筆順路徑系統 (`js/stage1_games.js`)

### `v0.9.1` 熱修復、預設字庫統一 (1,025 字) 與 IndexedDB 版本快取
- [x] **Hotfix (`toggle-scene-decor`)**：修正 [`js/lobby_and_parent.js`](js/lobby_and_parent.js) 遺漏 `global.LangugooAvatar` 宣告及誤用 `Avatar.STICKER_SCENES`（應為 `SCENE_CANVASES`）導致的 `ReferenceError`，並為 `unequip-slot` 補齊點擊音效
- [x] **方案 A：25 字動物自然包納為預設第 11 分片**：將原 `packs/pack_450_animals_nature.json` 轉為 [`data/shards/shard_450_animals_nature.json`](data/shards/shard_450_animals_nature.json)（`shard_450_animals_nature_v1`），開機固定一致載入 **1,025 / 7,000 字**（136 內建 + 889 分片；兒童可見 1,009 字）；`packs/` 與檔案匯入改專供自訂詞庫與測試用途
- [x] **IndexedDB 依版本快取跳過下載 + 控制台狀態清單**：`VocabDatabase` 啟動及手動同步時比對 `manifest.json` 版本與實際快取字數，未變更分片直接跳過 HTTP `fetch()` 與重複寫入；控制台新增「已載入字庫包 / 分片狀態清單」、表格顯示筆數提示與「🔄 檢查分片更新」
- [x] **打包預算提醒（Batch 2 前置）**：目前完整靜態包約 `~1,200 KB / 1,536 KB`（約剩 `335 KB` 空間、約 550 字餘裕，預計總字數達 **~1,580–1,600 字**時即會觸頂 `1.5 MB` 檢核腳本門檻），後續 Batch 2 擴充前須依 [docs/VOCAB_EXPANSION_PLAN.md](docs/VOCAB_EXPANSION_PLAN.md) 分離 core/lazy 打包預算並評估 tier-lazy 延遲載入
- [x] **全站驗證**：通過 `node scripts/vocab_db_tool.mjs --validate --gen-md --stats`、`node tests/unit_tests.mjs` 與 `python3 tests/e2e_acceptance.py`
