# Langugoo — Play, Collect, Master English! 🐭🧀

> **版本里程碑**：`v0.9.1`（修正 `toggle-scene-decor` Crash、將 25 字動物自然包併入預設分片開機達一致 1,025 字、實作 IndexedDB 依版本快取跳過下載與字庫包/分片狀態清單；承 `v0.9.0` 手機 `390×660`／`360×640` 一屏零捲動重構、消滅佔位符主題場景模板、商店消耗品與長期金幣水槽、Pip/夥伴全套分層動畫、52 字母筆順路徑系統，及 `v0.8.2` QA P0 修復）
> **目標受眾**：6–12 歲國小學童與家長（支援 `junior` 6–8 歲 ／ `senior` 9–12 歲雙齡層模式）
> **核心定位**：零後端純前端 SPA、離線優先（Offline-First）、桌機 1280×720 無捲軸自適應舞台 ＋ `<700px` 手機直式排版、永續本地端記憶與 IndexedDB 詞彙資料庫

---

## CEFR / Cambridge YLE / 臺灣課綱分級對照表

| Langugoo 分級 | 稱號 | CEFR 等級 | Cambridge YLE / 檢定對齊 | 臺灣學齡對應 | 詞彙與文法核心重點 |
| --- | --- | --- | --- | --- | --- |
| **450** | Starter | `Pre-A1` | Cambridge YLE Starters | 國小 1–3 年級啟蒙 | 高頻具象名詞、基礎動作、顏色數字、現在簡單式與 42 核心功能詞 |
| **600** | Explorer | `A1` | Cambridge YLE Movers | 國小 3–5 年級應用 | 校園生活、天氣交通、情緒感受、現在進行/過去簡單式與 +25 功能詞 |
| **750** | Builder | `A1+ ~ A2` | Cambridge YLE Flyers | 國小高年級～國一銜接 | 探索科學、時間行程、複合句連接詞、未來/過去進行式與常見多義詞 |
| **850** | Champion | `A2+ ~ B1 基礎` | 國中會考 / GEPT 初級 | 國小資優～國中進階 | 因果邏輯、品格抽象詞、科學探索、過去完成式（精熟 80% 授予畢業皇冠） |
| **900+** | Business | `B2 ~ C1` | 成人商務進階 | 國中以上選修封存庫 | 金融法務與商務字彙（兒童模式預設封存，須經家長安全門解鎖） |

---

## 專案亮點架構

1. **跨裝置自適應舞台 (`1280×720` + `<700px` 手機直式)**：桌機／平板透過 `ResizeObserver` 維持 `1280×720` 零捲軸等比縮放；手機直式（`<700px`）自動切換單欄可讀排版（字體 `>=15px`、觸控目標 `>=44px`、零水平溢出）。
2. **永續存檔與學習分析引擎 (`langugoo_persistent_data`, Schema v6 相容擴充)**：
   - 支援 `v1 → v6` 無損遷移管線、Deep-Merge Hydration、最多 4 個獨立兒童檔案、單檔／全站 JSON 匯出匯入與 `sessionStorage` 學習中途重整續玩恢復。
   - **防刷經濟與 8 項每日任務**：每項學習活動每日首輪可領取金幣＋星星（之後轉為自由練習不重複發幣），搭配 Combo XP 連擊倍率與家長學習成效週報（7 日學習趨勢、正確率與最弱詞性診斷）。
3. **7,000 字目標詞彙資料庫 (`VocabDB` / IndexedDB + `data/shards/`)**：
   - 嚴格遵守 4 大列管造冊規範（`w_{tier}_{word}`、9 大詞性與動詞四態＋自然 `objects` 搭配詞、字義關聯插畫指令、雙語情境例句與多義字 `secondaryMeaningZh`）。
   - 內建核心種子詞庫（5 包 136 字）＋ 11 個模組化 JSON 分片（889 字，含 **67 個核心功能詞 `42 + 25`**、居家校園／社區生活／探索表達／國中銜接與 450 動物自然分片），開機一致載入 **1,025 / 7,000 字**（兒童可見 1,009 字 + 900+ 封存 16 字），並透過 `manifest.json` 版本校驗讓 IndexedDB 快取命中時自動跳過重複下載，總靜態包維持 `< 1.5 MB`。
   - **真隨機出字引擎**：所有抽卡與測驗皆使用 `crypto.getRandomValues` 無偏差 Fisher-Yates 洗牌演算法。
4. **適性定級與三階段閉環教學**：
   - **12 題 POS-Clean 自適應定級測驗**：同詞性誘答選項、無詞性標籤洩漏，精準配對起始級別。
   - **階段一（六大感官樂園）**：聽音拼字（含干擾字母與 Phonics `0.72x` 慢速）、零劇透記憶翻牌、英文數詞數理邏輯、Canvas 軌跡描寫（含 52 字母筆順系統）、1P vs 2P 雙人對戰、句子聽力理解（`🎧 聽句選圖`）。
   - **階段二（黃金單字卡 × Box 分層提取）**：`box 1` 認義 ➔ `box 2` 盲聽圖選字 ➔ `box 3` 拼寫 ➔ `box 4+` 中翻英產出、真實 Ease 調整 SM-2 間隔、同輪錯題立即回流、主題式新字導入與 850 達人皇冠。
   - **階段三（六大時態積木工坊）**：依分級漸進解鎖時態（亦支援家長一鍵全開）、鎖定目標主詞、SVO/SVC 受詞補語積木與兩段式不爆雷文法教練。
5. **零重型外部資產、合成音效與口說跟讀 (`SpeakingRecorder`)**：全站 SVG 向量美術 + 原生 `AudioContext` 八音盒 BGM／音效合成 + `ITTSProvider` 語音介面 + `MediaRecorder` 口說跟讀錄音與即時回放。

---

## 目錄結構

- `index.html` — 主應用容器與無捲軸舞台（`?v=0.9.1`）
- `css/styles.css` — 繪本童趣視覺設計系統、動畫與手機直式響應式樣式
- `js/storage.js` — Schema v6 相容遷移、8 項每日獎勵、7 日學習週報分析、真實 Ease 調整 SM-2、分階時態鎖與備份轉移
- `js/audio.js` — Web Audio 合成器、`ITTSProvider` / `WebSpeechProvider` (`0.72x` Phonics) 與 `SpeakingRecorder` 跟讀錄音
- `js/avatar.js` — Pip 10 層紙娃娃、夥伴軍團、8 天凍結發抖與分層互動動畫
- `js/vocab_db.js` — IndexedDB (`langugoo_vocab_db`) 依 `manifest.json` 版本快取跳過下載、CEFR 分級標準、9 大詞性驗證、分片狀態追蹤與真隨機抽字引擎
- `js/vocab_data.js` — 核心種子詞庫資料（含 450/600/750/850、封存 900+、多義詞與全動詞 `objects`）
- `data/shards/` — 11 個模組化分片 JSON（`shard_450_animals_nature`、`daily`, `life`, `world`, `master`, `450_function_words`, `600_function_words`, `daily_home_school`, `life_community`, `world_exploration`, `master_bridge` + `manifest.json`）
- `js/scene_illustrator.js` — 字義直接關聯動態 SVG 卡通場景繪圖引擎
- `js/stage1_games.js` — 階段一：拼字、記憶翻牌、英文數理邏輯、軌跡描寫（52 字母筆順）、雙人對戰、句子聽力理解
- `js/stage2_flashcards.js` — 階段二：黃金分階單字卡、Box 1–4+ 分層回想、SM-2 記憶箱、跟讀錄音、850 達人皇冠
- `js/stage3_tenses.js` — 階段三：分階六大時態積木拼組工坊、受詞搭配與不爆雷文法教練
- `js/lobby_and_parent.js` — 家族切換、12 題自適應定級、大廳每日任務、商店消耗品與盲盒、貼紙場景裝飾、家長安全門、週報分析與字庫控制台
- `js/app.js` — 舞台縮放引擎、`sessionStorage` 重整續玩恢復、啟動生命週期與螢幕時間計時器
- `vocabulary_registry.md` — 完整核心列管單字總冊（含 CEFR 對照表，由資料庫腳本同步驗證）
- `packs/` — 保留供自訂詞庫匯入或測試使用之擴充包目錄
- `scripts/vocab_db_tool.mjs` — 字庫列管驗證、統計與總冊生成 CLI 工具
- `tests/` — Node 單元測試與 Playwright 實機 E2E 驗收測試

---

## 本地執行與測試

```bash
# 靜態預覽（任選靜態伺服器）
python3 -m http.server 4173

# 驗證字庫規範與單元測試
node scripts/vocab_db_tool.mjs --validate
node tests/unit_tests.mjs

# 執行 Playwright E2E 全站驗收
python3 tests/e2e_acceptance.py
```

詳細進度與後續路線圖請參閱 [PROGRESS.md](PROGRESS.md)、[ROADMAP.md](ROADMAP.md) 與 [產品經理研究筆記](docs/PM_RESEARCH_LOG.md)。
