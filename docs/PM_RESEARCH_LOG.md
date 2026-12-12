# Langugoo 產品經理研究日誌 (PM Competitive & Pedagogy Research Log)

本文件由產品經理視角持續追蹤兒童英語學習（6–12 歲）產品設計趨勢、遊戲化留存機制與教學法研究，並轉化為 Langugoo 的具體產品改進項目。

---

## 週期 0：基準研究與市場對標（v0.3.0 初版）

### 1. 同類產品做得好的地方（業界標竿分析）
| 參考產品 | 核心亮點機制 | 對 Langugoo 的啟發 |
| --- | --- | --- |
| **Duolingo / Duolingo ABC** | 連勝火焰 + 凍結護盾（Streak Freeze）、微課節奏（每輪 2–3 分鐘）、即時正向微反饋 | 已落地 8 天連勝護盾與搞笑動畫；需確保單輪抽卡維持 10 張輕量節奏，失敗不懲罰而是引導再試。 |
| **Khan Academy Kids** | 動物夥伴引導語音、情境化字義理解（圖畫即語意）、無廣告純淨安全空間 | 已導入 Pip 與 Leo/Ollie/Benny/Bella 演繹單字場景；後續可在大廳與過關頁加入動物夥伴短句鼓勵氣泡。 |
| **Lingokids** | 感官互動（描寫、配對、快節奏雙向刺激）、家長安全門與螢幕時間管理 | 階段一結合動手/聽力/數理與雙人對戰；家長後台內建乘法鎖與每日螢幕計時保護視力。 |
| **Anki / Memrise (SRS)** | 間隔重複演算法（SM-2）、結合多模態例句與發音增強長期記憶 | 階段二採用 `box 1→5`（1/2/4/7/15 天）搭配真隨機抽卡＋雙語情境例句。 |
| **多鄰國 / 積木式語法教學** | 顏色編碼詞塊（Chunking）取代死背文法術語 | 階段三用顏色區分主詞/助動詞/動詞變化/時間詞＋視覺時間軸，並讓文法教練用親切繁中解釋原因。 |

### 2. 如何改進 Langugoo（待於後續週期落地）
1. **7,000 字庫的「漸進式微包下載 + IndexedDB 索引」架構**：
   - 若一次性把 7,000 字硬寫進單一 JS 會突破 `< 1.5 MB` 限制且影響首屏開啟；最佳實務是**首頁僅載入核心起動包（~150 KB），其餘等級字庫採用分片 JSON（Shards）依兒童當前分數等級按需背景載入 IndexedDB**，離線後依然完全保存。
2. **「懂圖但不靠死背中文」的設計強化**：
   - 翻卡正面隱藏中文與拼寫（或提供開關切換「只看圖聽音」模式），強迫大腦建立「**圖像 + 聲音 ➔ 英文詞彙**」直接神經連結，翻面後才核對音標與雙語例句。
3. **錯誤即學習（Error-Friendly Coaching）**：
   - 拼字錯或時態錯時，不扣金幣、不出現刺耳紅叉，而是由貓頭鷹 Ollie（語法教練）給出具體提示並播放慢速發音。
4. **後續研究議題清單（已轉入週期 1 規格落地）**：
   - [x] 研究自然發音 Phonics（CVC / 長短母音高亮）如何融入 450 級單字卡正面視覺
   - [x] 研究「難字錯題本（Mistake Vault）」與跨階段聯動（在單字卡錯過的字自動提高在拼字/時態工坊出現率）
   - [x] 研究兒童 TTS 語速自適應（首次 0.85x 慢速清晰、慢速拆音 0.72x、複習 0.9x–1.0x 自然語速）
   - [x] 研究 7,000 字分批擴充的詞頻排序與場景元件複用標準

---

## 週期 1：專家 QA 診斷與 v0.6.0-beta 全面優化規格（Cycle 1 Optimization Spec）

> **研究日期**：2026-12-12 ｜ **目標版本**：`v0.6.0-beta`（Milestone 2 — 65%）
> **對標產品**：Lingokids、Duolingo / Duolingo ABC、26s 節奏型兒童英語互動 App

### 一、競品深入對標與關鍵差距盤點

| 對標產品 | 核心優秀機制 | v0.3.0 現況與專家 QA 痛點 | v0.6.0-beta 落地解法 |
| --- | --- | --- | --- |
| **Duolingo / Duolingo ABC** | 每日任務清單、新手分級測驗（Placement Test）、連擊 Combo XP、分階精熟門檻、主動回想檢核 | 1) 無限重玩無限領幣（可 2 分鐘刷爆商店）<br>2) `box >= 2 \|\| correctCount >= 1` 點一次就算精熟<br>3) 不翻卡就能點「我記住了」<br>4) 按「再練一下」直接跳過不再重考<br>5) 450–850 分級全開放，無引導分級 | 1) **每日單次獎勵上限 + Free Practice**<br>2) **精熟定義升級為 `box >= 3`** ＋ **60% 晉級鎖**<br>3) **Active Recall Gate 主動回想閘門**<br>4) **同輪錯題立即回流重考（In-Session Re-queue）**<br>5) **5 題新手分級測驗**＋**每日任務清單**＋**Combo XP 倍率** |
| **Lingokids** | 5 大多感官互動（描寫、配對、快節奏雙向刺激）、Phonics 自然發音慢讀、無中文劇透的音圖連結 | 1) 階段一缺少「軌跡描寫」與「雙人對戰」<br>2) 記憶翻牌文字卡直接印出中文翻譯，變成「中英配對」而非「圖英配對」<br>3) 拼字沒有干擾字母，可由左向右暴力點擊<br>4) 數學題只顯示阿拉伯數字，未訓練英文數字閱讀 | 1) 補齊 **A–Z/單字軌跡描寫** 與 **1P vs 2P 分割螢幕對戰**<br>2) **Zero-Spoiler 記憶翻牌**（翻面僅示圖或純英文＋發音，配對成功才顯示中文）<br>3) **非暴力拼字**（加入干擾字母＋可單格退回＋Phonics 慢速發音提示）<br>4) **英文數詞數理邏輯**（`"three apples + two apples = ?"`） |
| **26s 節奏兒童英語 & 文法積木** | 受限條件下的精準產出、鷹架式不爆雷教練、完整句型（主詞＋動詞＋受詞/補語） | 1) 階段三僅開放 2 種時態<br>2) 造句缺乏受詞/補語（如 `"Pip shares every day."` 語意不完整）<br>3) 學生可自行把指定主詞 `Pip` 改成 `I` 逃避三單 `-s`<br>4) Ollie 直接把正確答案印在錯誤提示裡<br>5) 連點檢查按鈕可重複領 +12 金幣 | 1) 解鎖 **全 6 大時態**<br>2) 結合資料庫 `verb.objects` 補齊 **受詞/補語積木**<br>3) **鎖定題目目標主詞**<br>4) **兩段式鷹架不爆雷教練提示**<br>5) **單題單次計分鎖 + 每日獎勵上限** |
| **跨裝置課堂與手機使用情境** | 手機直式螢幕單手可讀、桌機與平板無捲軸大舞台 | 1) `390×844` 手機螢幕等比縮放至 `0.3047x`，字體縮成 ~4px 無法閱讀 | 1) **`>=700px` 維持 1280×720 零捲軸縮放**；**`<700px` 切換原生直式響應式佈局**（字體 `>=14px`、觸控目標 `>=44px`、零水平溢出） |

---

### 二、v0.6.0-beta 核心優化功能規格書

#### 1. 防刷經濟與每日獎勵系統（Anti-Farming Daily Reward Caps）
- **核心原則**：「每天每個關卡都可以領一輪完整獎勵，領完後仍可無限暢玩練習，但不再重複發放金幣與星星。」
- **Schema v5 → v6 擴充（`js/storage.js`）**：
  - 於 `profile.economy` 新增 `dailyRewards: { date: todayStr, claimed: { stage1_spelling, stage1_memory, stage1_math, stage1_tracing, stage1_battle2p, stage2_flashcards, stage3_tenses } }`、`xp: 0`、`comboBest: 0`。
  - 跨日自動重設 `dailyRewards.claimed` 全數為 `false`。
  - 新增 `claimDailyActivityReward(profile, activityKey, coins, stars, todayStr)` 與 `isDailyRewardAvailable(profile, activityKey, todayStr)`：
    - 首次完成：標記 `claimed[activityKey] = true`，發放 `coins`、`stars`（每日上限 5 顆）、`xp += coins * 2`，回傳 `{ granted: true, coinsAwarded, starsAwarded }`。
    - 當日重複遊玩：不加金幣與星星，回傳 `{ granted: false, coinsAwarded: 0, starsAwarded: 0, alreadyClaimed: true }`。
- **UI 明確告知**：關卡卡片與結算頁清楚標示 `「🎁 今日首輪獎勵 (+15 🧀)」` 或 `「🆓 自由練習模式（今日獎勵已領取）」`，避免兒童誤以為系統故障。

#### 2. Duolingo 式留存、進階閘門與記憶強化閉環
- **Daily Quests 每日任務清單**：
  - 大廳右側/頂部提供 3 項每日任務檢核表（① 階段一任選一關遊玩、② 完成階段二 10 張單字卡、③ 階段三完成一組時態造句），即時勾選進度並搭配完成音效 (`playStarFanfare()`)。
- **Combo XP 連擊倍率**：
  - 階段一、二、三連續答對累積 `combo`，套用 `1x (1–2) → 1.5x (3–4) → 2x (5–7) → 3x (8+)` XP 倍率，搭配 `AudioSynth.playCombo(level)` 上升音階與連擊徽章動畫，並更新 `economy.comboBest`。
- **5 題新手程度分級測驗（Placement Test）**：
  - 首次捏臉建立檔案後（或於大廳觸發），可進行 5 題跨級（450 / 600 / 750 / 850）看圖聽音/詞義快速測驗。
  - 依答對表現自動將對應等級加入 `flashcardProgress.unlockedTiers` 並設定初始 `currentScoreTier`，標記 `placementCompleted = true`。
- **精熟定義重構與 60% 分階晉級鎖（Tier Progression Gate）**：
  - `isWordMastered(cardRecord)` 嚴格要求 `cardRecord.box >= 3`（經過至少兩次間隔驗證回想）；`box === 2` 僅列為「學習中（Learning）」。
  - `isTierUnlocked(profile, tier, tierMasteryMap)`：`450` 恆開放；`600` 需 `450` 精熟度 `>= 60%`（或經 Placement Test 解鎖）；`750` 需 `600 >= 60%`；`850` 需 `750 >= 60%`；`900+` 仍鎖定於家長開關 `parentSettings.tier5Unlocked === true`。
  - 850 少年英語達人畢業皇冠維持 `850` 等級 `box >= 3` 精熟率 `>= 80%`。
- **Active Recall Gate（翻卡主動回想閘門）**：
  - 單字卡正面先呈現圖畫＋英文（或純圖聽音模式），`🤔 再練一下` / `⭕ 我記住了` 按鈕在未翻面或未完成當次主動回想核對前維持鎖定／引導狀態，強制先回想再自評。
- **In-Session Re-queue（同輪錯題立即回流重考）**：
  - 標記 `🤔 再練一下` 時，SM-2 重置為 `box = 1`、寫入 `flashcardProgress.mistakeIds`，同時將該 `wordId` 重新排入當輪 `todaySession.cardIds` 尾端（單輪同字設有安全重試上限以避免死循環），確保當下學會才結算。

#### 3. 階段一：Lingokids × 26s 五大感官完整規格
- **Phonics 自然發音輔助**：整合 `TTSManager.speakPhonicsOrSlow(word)`（`0.72x` 慢速清音）與母音/音節切分提示（如 `sh-are` / `c-a-t`）。
- **① 非暴力拼字（Non-bruteforce Spelling）**：
  - 題庫字卡外額外混入 2–3 個易混淆干擾字母積木；支援點擊已填入字母格退回單一字母；答錯時給予 Phonics 慢速發音與首字母/音節線索，不直接爆雷答案。
- **② 零劇透記憶翻牌（Zero-Spoiler Memory Match）**：
  - 圖像牌僅顯示 `SceneIllustrator` 純卡通場景（無英文、無中文）；文字牌僅顯示英文單字（翻開即朗讀發音，**隱藏中文釋義**）；唯有配對成功後才於卡片顯示中文並播報鼓勵音效。
- **③ 英文數詞數理邏輯（English Number-Word Math）**：
  - 題幹使用英文數詞（如 `"three apples + four apples = ?"` 或情境句），選項提供數字／英文詞配對並朗讀英文算式，確保真正訓練英文數字閱讀與聽力。
- **④ 軌跡描寫（Letter & Word Tracing）**：
  - HTML5 `<canvas>` 支援觸控與滑鼠描紅（A–Z 大小寫筆順導引＋450 基礎單字），計算描寫路徑對準度與覆蓋率（防止點一下就過關），完成即播放發音並記錄至 `stage1Progress.tracing.completedLetters`。
- **⑤ 雙人同螢幕對戰（2P Split-Screen Battle）**：
  - 支援同螢幕 1P vs 2P（鍵盤雙區快速鍵＋觸控按鈕）5 回合搶答看圖聽音配對賽，即時結算勝負與連擊特效，寫入 `stage1Progress.battle2p`。

#### 4. 階段三：六大時態工坊與防作弊規格
- **六大時態全解鎖**：完整開放 `present_simple`、`present_continuous`、`past_simple`、`past_continuous`、`past_perfect`、`future_simple`，各有專屬時間軸視覺圖示與不規則動詞三態干擾項。
- **受詞/補語積木（Object/Complement Blocks）**：
  - 每個資料庫動詞（`pos === 'verb'`）皆配備 `objects` 陣列（2–3 組適合兒童的及物受詞或不及物介系詞補語，如 `share -> ["a piece of cheese", "some apples"]`、`sleep -> ["in a soft bed", "at night"]`），組成完整自然的 SVO/SVC 英文句子。
- **鎖定目標主詞（Locked Target Subject）**：
  - 題目產生的目標主詞固定鎖定不可切換，防止學生將三單主詞 `Pip` 偷偷切回 `I` 規避動詞變化。
- **鷹架式不爆雷文法教練（Scaffolded Grammar Coach）**：
  - 第 1 次答錯：僅提示文法概念與時間軸線索（例如：「主詞是第三人稱單數，現在簡單式動詞需要特別變化喔！」），**絕不直接印出正確拼寫**。
  - 第 2 次以上答錯：進階提示詞形規則（例如：「試試看加上 `-s / -es` 或搭配正確的過去分詞」），引導學生自己找出正確積木。
- **單題單次給獎**：每題僅可領取一次獎勵與正確計次（`questionSolved` 旗標鎖定），並整合 `stage3_tenses` 每日單輪獎勵上限。

#### 5. 跨裝置響應式規格（Mobile Portrait `<700px` + Desktop/Tablet `1280×720`）
- **`>= 700px` 視窗（桌機 / 平板橫向）**：維持 `1280×720` `#app-stage` 與 `ResizeObserver` `--app-scale` 等比縮放，保持 `scrollWidth <= innerWidth` 與 `scrollHeight <= innerHeight` 零捲軸體驗。
- **`< 700px` 視窗（手機直式）**：停用微縮縮放（`--app-scale: 1`），改採單欄垂直堆疊的行動版排版，確保內文字級 `>= 14px`、按鈕觸控區域 `>= 44×44px`、無任何水平捲軸溢出，內容於舞台內自然直向捲動閱讀。

#### 6. 7,000 字庫漸進分片架構（`data/shards/`）
- 維持 `js/vocab_data.js` 輕量快速啟動，並擴充 `data/shards/manifest.json` 與 4 個級別分片 JSON（`shard_450_daily.json`、`shard_600_life.json`、`shard_750_world.json`、`shard_850_master.json`），使 Milestone 2 總列管詞彙達 ~520+ 字（含每個動詞完整 `forms` 與 `objects`），且總靜態資源維持 `< 1.5 MB`。

