# Langugoo 產品路線圖與開發協作規範 (Roadmap & Governance)

## 一、三階段里程碑規劃

### Milestone 1：基礎骨架與 30% 首次上線初版（`v0.3.0-alpha` — 已完成）
- [x] `1280×720` 無捲軸自適應視窗引擎
- [x] Schema v5 永續存檔與 v1–v5 無損遷移管線、4 兒童檔案與單檔／全站備份轉移
- [x] `VocabDB`（IndexedDB + 記憶體快取）支援 7,000 字架構與密碼學級真隨機抽字
- [x] Pip 10 層 SVG 紙娃娃、7 大特徵免費捏臉與 150 金幣整容券、8 天凍結發抖搞笑動畫
- [x] Web Audio 即時合成兒童 BGM/SFX ＋ `ITTSProvider` 可抽換語音層
- [x] 起司商店、每日星星盲盒與 4 大場景貼紙畫布
- [x] 階段一（拼字 / 記憶翻牌 / 數理邏輯）、階段二（完整 SM-2 單字卡 + 850 皇冠）、階段三（現在簡單/進行式積木雛型）
- [x] 家長安全門、900+ 解鎖開關、JSON 字庫匯入器、GitHub Pages 自動部署

### Milestone 2：功能補齊與學習體驗深化（目標 65%，`v0.6.0-beta` — 🚧 進行中 / Active）
- [ ] **經濟防刷與 Duolingo 式留存閉環（Schema v6）**：
  - [ ] 每日單次獎勵上限（7 大遊戲/學習活動每日首輪領取金幣＋星星，重複遊玩轉為「自由練習 Free Practice」模式）
  - [ ] 每日任務清單（Daily Quests 3 項任務檢核）＋ 連擊 Combo XP 倍率與上升和弦音效
  - [ ] 5 題新手程度分級測驗（Placement Test）＋ 分階晉級鎖（`box >= 3` 精熟度達 60% 解鎖下一等級）
  - [ ] 階段二單字卡：主動回想檢核閘門（Active Recall Gate）＋ 同輪錯題立即回流重考（In-Session Re-queue）
- [ ] **階段一五大感官模式完整補齊與防作弊**：
  - [ ] 軌跡描寫（Canvas 筆順引導、A–Z 大小寫與 450 基礎單字描紅評分）
  - [ ] 雙人同螢幕對戰（1P vs 2P 分區搶答對戰模式，支援雙鍵盤與觸控）
  - [ ] 拼字加入干擾字母與 Phonics 慢速提示、零劇透記憶翻牌（隱藏中文）、英文數詞數理邏輯
- [ ] **階段三六大時態全解鎖與鷹架教練**：
  - [ ] 過去簡單式（Simple Past）、過去進行式（Past Continuous）、過去完成式（Past Perfect）、未來式（Simple Future）全數開放
  - [ ] 受詞/補語積木（`verb.objects` 搭配）、鎖定題目指定主詞、兩段式鷹架不爆雷文法教練、單題單次計分鎖
- [ ] **字庫資料庫分片擴容（第一階段擴容至 ~520+ 精選字，朝 1,500–2,500 字邁進）**：
  - [ ] 建立分片載入（Lazy Tier Shards `data/shards/shard_*.json` + `manifest.json`），保持總靜態包 `< 1.5 MB` 並支援背景快取入 IndexedDB
  - [ ] 豐富字義關聯插畫場景組合元件與全動詞 `objects` 句型配對
- [ ] **跨裝置行動端閱讀優化**：`<700px` 手機直式響應式單欄排版 ＋ `>=700px` 維持 `1280×720` 零捲軸縮放
- [ ] **產品經理研究迭代**：依 [PM_RESEARCH_LOG.md](docs/PM_RESEARCH_LOG.md) 週期 1 規格實作錯題溫習追蹤、Phonics 慢速切換 (`0.72x`)、每日任務引導。

### Milestone 3：7,000 字完整列管與全站畢業打磨（目標 100%，`v1.0.0`）
- [ ] **7,000 字全庫達標**：`450 (1,200)` / `600 (1,300)` / `750 (2,000)` / `850 (2,000)` + 封存 `900+ (500+)` 完整通過 4 大列管檢核
- [ ] 貼紙圖鑑擴增至 48+ 枚動態 SVG 貼紙與場景互動彩蛋
- [ ] 完整家長學習週報圖表（7 日詞彙掌握趨勢、強弱詞性與時態分析）
- [ ] 全站無障礙鍵盤導航、PWA Offline Service Worker 離線快取與效能壓測

---

## 二、協作與分支規範（依使用者指示）

1. **初版上軌道階段（Milestone 1）**：統一推送至 `main` 分支，直接透過 GitHub Actions 部署至 GitHub Pages 供檢視。
2. **後續常態開發階段（使用者確認轉入 PR Merge 模式後）**：
   - 功能開發改採 Feature Branch + Pull Request 流程。
   - **開發分工規範（使用者指定）**：
     - MR/PR Reviewer：指定使用 **NEON MEDIUM** 進行 Review。
     - 其餘開發實作：指定使用 **hydragon high** 進行開發。
   - **自動推進與產品經理研究循環（後續開啟定時任務後）**：每 2 小時推進一個增量里程碑，同步研究兒童英語學習產品（Duolingo ABC / Khan Academy Kids / Lingokids / Quizlet 等）最佳實務並記錄於 `docs/PM_RESEARCH_LOG.md`。
