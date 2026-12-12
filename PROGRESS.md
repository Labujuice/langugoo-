# Langugoo 開發進度追蹤（Progress Tracker）

> **當前版本階段：Milestone 2 開發衝刺中（目標 65%，`v0.6.0-beta`；Milestone 1 `v0.3.0-alpha` 已完成 35%）**
> 最後更新：2026-12-12

---

## 模組完成度總覽（v0.3.0 基線 → v0.6.0 目標）

| 模組領域 | 狀態 | 完成度 | 說明 |
| --- | --- | --- | --- |
| 1280×720 無捲軸自適應視窗 (`AC-01`) & 手機直式排版 | 🚧 升級中 | 75% | 桌機/平板 (`>=700px`) 零捲軸縮放已完成；`v0.6.0` 補齊 `<700px` 手機直式響應式單欄佈局 |
| 永續存檔 Schema v5 → v6 與遷移 (`AC-02`, `AC-07`) | 🚧 升級中 | 85% | v1–v5 無損遷移已完成；`v0.6.0` 擴充 Schema v6 每日防刷獎勵、XP/Combo、`box>=3` 晉級鎖 |
| Web Audio 合成器 & `ITTSProvider` | 🚧 升級中 | 90% | 2 首八音盒 BGM + 互動 SFX 完成；`v0.6.0` 新增 `playCombo`、`playStarFanfare` 與 `0.72x` Phonics 慢讀 |
| Pip 10 層 SVG 紙娃娃與夥伴軍團 (`AC-03`) | ✅ 已完成 | 100% | 7 大特徵、首次免費＋150 金幣整容券、即時服飾穿戴、4 動物夥伴 |
| 連勝火焰與 8 天凍結搞笑動畫 (`AC-04`) | ✅ 已完成 | 100% | 火焰跳躍、護盾上限 2 個、臉色發青流鼻涕發抖解凍動畫 |
| 起司商店 & 星星貼紙盲盒/場景畫布 | ✅ 初版可用 | 70% | 商店穿戴與整容券完整可用；4 大場景畫布支援貼紙拖放放置（待擴充貼紙圖鑑數） |
| 7,000 字資料庫架構 (`VocabDB`) + 分片管線 | 🚧 擴容中 | 40% | 基礎 135+25 字與 IndexedDB 完成；`v0.6.0` 擴充 `data/shards/` 4 分片至 ~520+ 字並補齊全動詞 `objects` |
| 階段一：五大感官互動（含防作弊升級） | 🚧 開發中 | 60% | 補齊「Canvas 軌跡描寫」與「2P 雙人同螢幕對戰」，升級非暴力拼字、無劇透翻牌、英文數詞數學 |
| 階段二：黃金分階單字卡 + SM-2 (`AC-05`) | 🚧 升級中 | 80% | `v0.6.0` 導入主動回想閘門、同輪錯題回流、`box>=3` 60% 晉級鎖與 5 題新手分級測驗 |
| 階段三：六大時態積木工坊 (`AC-06`) | 🚧 開發中 | 40% | `v0.6.0` 全開 6 大時態、加入 `verb.objects` 受詞/補語積木、鎖定目標主詞與兩段式不爆雷教練 |
| 家長安全門與後台 | ✅ 已完成 | 90% | 乘法安全鎖、螢幕時間控制、備份轉移、900+ 解鎖開關、字庫匯入皆可使用 |
| GitHub Actions 自動部署 (`AC-08`) | ✅ 已完成 | 100% | 推送 `main` 自動部署至 GitHub Pages |

---

## Milestone 2 (`v0.6.0-beta`) 核心驗收清單

- [x] **PM 競品研究與 QA 規格書**：於 [docs/PM_RESEARCH_LOG.md](docs/PM_RESEARCH_LOG.md) 完成週期 1 規格（Lingokids / Duolingo / 26s 對標與全數 QA 修復設計）
- [ ] **Schema v6 與防刷經濟 (`js/storage.js`, `js/audio.js`)**：
  - [ ] `economy.dailyRewards` 7 項活動每日首輪發獎，`claimDailyActivityReward` 與 `isDailyRewardAvailable`
  - [ ] `isWordMastered` (`box >= 3`) 與 `isTierUnlocked`（60% 門檻晉級鎖）
  - [ ] `economy.xp`、`economy.comboBest`、`placementCompleted`、`unlockedTiers`、`mistakeIds`
  - [ ] `playCombo(level)`、`playStarFanfare()` 與 `speakPhonicsOrSlow(word)` (`0.72x`)
- [ ] **字庫分片與動詞受詞補齊 (`js/vocab_db.js`, `js/vocab_data.js`, `data/shards/*.json`)**：
  - [ ] 全動詞補齊 `objects` 陣列（2–3 組自然受詞/補語）並修正例句一致性
  - [ ] 新增 4 個分片（`450/600/750/850`）達 ~520+ 字，`vocab_db_tool.mjs --validate` 0 錯誤且 `< 1.5 MB`
- [ ] **Duolingo 留存機制與大廳體驗 (`js/lobby_and_parent.js`, `js/app.js`)**：
  - [ ] 大廳 Daily Quests 每日任務清單 ＋ Combo XP 連擊回饋 ＋ Free Practice 狀態顯示
  - [ ] 5 題新手程度分級測驗（Placement Test）引導
- [ ] **階段一 5 大感官模式 (`js/stage1_games.js`)**：
  - [ ] 干擾字母＋Phonics 提示非暴力拼字、零劇透記憶翻牌（無中文提示）、英文數詞數理邏輯
  - [ ] Canvas 軌跡描寫（A–Z＋基礎單字）與 1P vs 2P 雙人同螢幕對戰
- [ ] **階段二記憶強化 (`js/stage2_flashcards.js`)**：
  - [ ] 主動回想檢核閘門（Active Recall Gate）與同輪錯題立即回流重考（In-Session Re-queue）
- [ ] **階段三 6 大時態完整版 (`js/stage3_tenses.js`)**：
  - [ ] 開放全部 6 大時態、SVO/SVC 受詞/補語積木、鎖定目標主詞、不爆雷兩段式文法教練、單題單次計分鎖
- [ ] **手機直式響應式與測試 (`css/styles.css`, `tests/`)**：
  - [ ] `<700px` 手機直式清晰可讀（字體 `>=14px`、無水平溢出）且 `>=700px` 維持 `1280×720` 零捲軸縮放
  - [ ] 通過 `node tests/unit_tests.mjs`、`node scripts/vocab_db_tool.mjs --validate` 與 `python3 tests/e2e_acceptance.py`

---

## 供外部 AI / 審查者檢視的驗證入口

- 規格比對文件：`vocabulary_registry.md`、`ROADMAP.md`、`docs/PM_RESEARCH_LOG.md`
- 單元驗證：`node tests/unit_tests.mjs` & `node scripts/vocab_db_tool.mjs --validate`
- 實機瀏覽器驗收：`python3 tests/e2e_acceptance.py`
- 開發環境亦內建家長後台中的「字庫資料庫控制台」與凍結動畫測試按鈕，方便快速驗證所有邊界情境。
