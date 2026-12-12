# Langugoo — Play, Collect, Master English! 🐭🧀

> **版本里程碑**：`v0.3.0-alpha`（Milestone 1 — 30% 首次上線初版）
> **目標受眾**：6–12 歲國小學童與家長
> **核心定位**：零後端純前端 SPA、離線優先（Offline-First）、1280×720 無捲軸自適應視窗、永續本地端記憶與 IndexedDB 詞彙資料庫

---

## 專案亮點架構

1. **零捲軸全螢幕縮放舞台 (`1280×720`)**：透過 `ResizeObserver` 即時計算視窗縮放比例並置中渲染，任何桌機／平板／手機螢幕皆無捲軸。
2. **永續存檔引擎 (`langugoo_persistent_data`, Schema v5)**：支援 `v1 → v5` 無損遷移管線、Deep-Merge Hydration、最多 4 個獨立兒童檔案、單檔／全站 JSON 匯出與衝突合併匯入。
3. **7,000 字目標詞彙資料庫 (`VocabDB` / IndexedDB)**：
   - 嚴格遵守 4 大列管造冊規範（`w_{tier}_{word}`、詞性與動詞四態、字義關聯插畫指令、雙語情境例句）。
   - 分階光譜：`450`（Starter）➔ `600`（Explorer）➔ `750`（Builder）➔ `850`（Champion 畢業皇冠），預設封存 `900+` 成人商務字庫。
   - **真隨機出字引擎**：所有抽卡與測驗皆使用 `crypto.getRandomValues` Fisher-Yates 洗牌演算法，絕不照固定順序出題。
   - 支援熱插拔 JSON 字庫擴充包匯入，向最終 7,000 字資料庫規模邁進。
4. **雙引擎激勵與三階段學習閉環**：
   - Pip 10 層 Z-Index 動態 SVG 紙娃娃（7 大特徵首次免費捏臉 + 150 金幣整容券 + 即時服飾穿戴）＋ 4 位動物夥伴（Leo, Ollie, Benny, Bella）。
   - 每日打卡連勝火焰 ＋ 連勝 8 天凍結護盾 ＋ 斷簽「臉色發青流鼻涕發抖」搞笑解凍動畫。
   - 雙貨幣：每日星星（0/5 貼紙盲盒與 4 大場景畫布佈置）＋ 起司金幣（商店裝扮）。
5. **零重型外部資產 & 合成音效**：全站 SVG + Unicode 向量美術 + 原生 `AudioContext` 八音盒 BGM／音效合成 + `ITTSProvider` 可抽換語音介面。

---

## 目錄結構

- `index.html` — 主應用容器與無捲軸舞台
- `css/styles.css` — 繪本童趣視覺設計系統與動畫
- `js/storage.js` — Schema v5、v1–v5 遷移、4 檔案管理、JSON 匯出匯入
- `js/audio.js` — Web Audio 合成器 + `ITTSProvider` / `WebSpeechProvider`
- `js/avatar.js` — Pip 10 層紙娃娃、夥伴軍團、8 天凍結發抖動畫
- `js/vocab_db.js` — IndexedDB (`langugoo_vocab_db`) 與真隨機抽字引擎
- `js/vocab_data.js` — 核心種子詞庫資料（含 450/600/750/850 與封存 900+）
- `js/scene_illustrator.js` — 字義直接關聯動態 SVG 卡通場景繪圖引擎
- `js/stage1_games.js` — 階段一：拼字挑戰、記憶翻牌、數理邏輯（預留描寫與雙人對戰）
- `js/stage2_flashcards.js` — 階段二：黃金分階單字卡、SM-2 記憶箱、850 達人皇冠
- `js/stage3_tenses.js` — 階段三：時態積木拼組工坊與即時文法教練
- `js/lobby_and_parent.js` — 家族切換、大廳、盲盒場景畫布、起司商店、家長安全門與字庫 DB 控制台
- `js/app.js` — 舞台縮放引擎、啟動生命週期、螢幕時間計時器
- `vocabulary_registry.md` — 完整核心列管單字總冊（由資料庫腳本同步驗證）
- `packs/` — 熱插拔 JSON 字庫擴充包範例
- `scripts/vocab_db_tool.mjs` — 字庫列管驗證與統計 CLI 工具
- `tests/` — 單元測試與 Playwright 實機 E2E 驗收測試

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
