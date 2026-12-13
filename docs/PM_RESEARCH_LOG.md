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

---

## 週期 2：QA 實測總結與 30 年英語教育專家評鑑升級規格（v0.7.0 Cycle 2）

> **研究日期**：2026-12-12 ｜ **目標版本**：`v0.7.0`（Milestone 2.5 — QA 修復與教育專家評鑑全面強化）
> **診斷依據**：50 項自動化／實機 QA 測試報告（通過 41、部分通過 6、未通過 3，主控台零錯誤）＆ 30 年台灣國小／兒童英語教育專家審查建議

---

### 一、CEFR / Cambridge YLE / 臺灣課綱對齊標準（P0-1）

為使家長、教師與評審能直觀理解 Langugoo `450–900+` 分級光譜的英語能力對應，正式確立以下標準並寫入 `VocabDB` (`CEFR_TIER_STANDARDS`)：

| Langugoo 分級 | 稱號 | CEFR 等級 | Cambridge YLE / 檢定對齊 | 臺灣學齡對應 | 核心教學內容與詞彙範圍 |
| --- | --- | --- | --- | --- | --- |
| **450** | Starter 基礎啟航 | `Pre-A1` | Cambridge YLE Starters | 國小 1–3 年級啟蒙 | 高頻具象名詞、基礎動作、顏色數字、現在簡單式與 40 個核心功能詞 |
| **600** | Explorer 生活應用 | `A1` | Cambridge YLE Movers | 國小 3–5 年級應用 | 校園生活、天氣交通、情緒感受、進行/過去簡單式與 +25 個進階功能詞 |
| **750** | Builder 進階表達 | `A1+ ~ A2` | Cambridge YLE Flyers | 國小高年級～國一銜接 | 探索科學、時間行程、複合句連接詞、未來/過去進行式與常見多義詞 |
| **850** | Champion 少年達人 | `A2+ ~ B1 基礎` | 國中會考 / GEPT 初級 | 國小資優～國中進階 | 因果邏輯、品格抽象詞、科學探索、過去完成式（精熟 80% 授予畢業皇冠） |
| **900+** | Business 成人商務 | `B2 ~ C1` | 成人商務進階 | 國中以上選修封存庫 | 金融法務與商務字彙（兒童模式預設封存，須經家長安全門開關解鎖） |

---

### 二、v0.6.0-beta QA 報告缺陷修復清單（BUG-01 ～ BUG-07）

| 編號 | 嚴重度 | v0.6.0-beta 問題描述 | v0.7.0 修復規格 |
| --- | --- | --- | --- |
| **BUG-01** | Minor | 新建立 0 天連勝檔案點擊頂部 `🔥` 連勝膠囊，誤觸發「斷簽了！凍結火焰護盾緊急解凍中」假動畫並宣稱保留 0 天紀錄 | 改為開啟親切的「連勝火焰與護盾說明」彈窗（`open-streak-info`），僅於真實斷簽消耗護盾或家長後台測試按鈕才觸發凍結解凍搞笑動畫。 |
| **BUG-02** | Minor | 階段二結算畫面顯示 `熟悉中 10（0%）` 易混淆精熟與學習中比例 | 透過 `getMasteryBreakdown()` 清楚拆分為 `已精熟 (box≥3): X/N (Y%)` 與 `學習中 (box=2): Z/N (W%)` 雙指標顯示。 |
| **BUG-03** | Minor | 點擊頁首暱稱下拉（如 `小奇 ▾`）無明顯檔案切換回饋 | 將 `.brand-chip` 改為正式語意 `<button type="button" data-action="open-switcher" aria-label="切換兒童檔案">`，穩定開啟檔案切換器 `_renderSwitcherModal`。 |
| **BUG-04** | Minor | 起司商店金幣不足或盲盒星星為 0 時，按鈕直接 `disabled` 導致點擊無反應 | 允許點擊並以 Toast 明確引導原因（如 `🧀 金幣還差 X 枚，先去玩遊戲或翻單字卡賺起司吧！` / `⭐ 今日星星不足...`）。 |
| **BUG-05** | Minor | 全站 21 個純圖示按鈕（`🎵`、`🎶`、`✖` 等）缺少 `aria-label` 無障礙屬性 | 為頁首、彈窗與三大學習階段所有圖示按鈕補齊語意化 `aria-label`。 |
| **BUG-06** | Info | 學習中途重新整理頁面（Refresh）會退回大廳並遺失階段一/二/三作答進度 | 以檔案 ID 為鍵值於 `sessionStorage` 即時保存當前檢視與進行中題組快照，重整後無縫恢復。 |
| **BUG-07** | Info | 階段二單字卡翻面前，背面中文釋義與例句已存在於 DOM 中 | 卡片未翻面或尚未觸發確認時，延遲／省略渲染背面答案節點，杜絕檢查 DOM 偷看答案。 |
| **UI Note** | Info | Onboarding 與家族選擇頁頁首未標示版本號 | 於 `renderHeader(null)` 同步顯示 `v0.7` 版本徽章，與登入後大廳一致。 |

---

### 三、30 年英語教育專家 P0 & P1 核心升級規格

#### 1. P0-2：67 個核心功能詞補齊與詞性體系擴充
- **教育痛點**：v0.6.0 幾乎全為實詞（名詞/動詞/形容詞/副詞），缺少代名詞、介系詞、疑問詞與連接詞，兒童無法組成真實日常英語語流。
- **v0.7.0 規格**：
  - `VALID_POS` 擴充至 9 大詞性：`['noun', 'verb', 'adj', 'adv', 'pron', 'prep', 'modal', 'det', 'conj']`，並輸出中文標籤對照 `POS_LABELS_ZH`。
  - 新增 `data/shards/shard_450_function_words.json`（42 個 450 級必備功能詞：`I/you/he/she/it/we/they/me/my/your/our/this/that`、`what/where/when/who/why/how`、`in/on/under/near/with/for/to/at`、`a/an/the/some/every`、`am/is/are/do/does/can/will`、`and/but/or` 等）。
  - 新增 `data/shards/shard_600_function_words.json`（25 個 600 級功能詞：`him/her/us/them/his/their/these/those/which/whose`、`behind/between/into/over/from/by`、`was/were/did/must/should`、`because/so/if/both`）。
  - 總列管詞彙由 520 字擴充至 **588 字**（563 內建+分片 + 25 範例擴充包），維持 100% 通過 4 大列管檢核與 `< 1.5 MB` 靜態包限制。

#### 2. P0-3：12 題同詞性自適應定級測驗（POS-Clean Adaptive Placement Test）
- **教育痛點**：v0.6.0 僅 5 題樣本過小、選項旁直接印出 `(${opt.pos})` 詞性標籤且未統一誘答選項詞性，導致兒童看 `(verb)` 即可猜中答案。
- **v0.7.0 規格**：
  - 升級為 **12 題自適應定級測驗**：依前面題組表現動態調整後續題目難度（450 → 600 → 750 → 850），涵蓋聽音辨義與詞彙理解。
  - **POS-Clean 防猜題設計**：所有題目選項強制抽選與目標字**相同詞性**的誘答字，並移除選項上的 `(pos)` 標籤洩漏。

#### 3. P0-4：時態分階漸進解鎖、錯題加權與動詞搭配詞品管
- **時態分階解鎖 (`getUnlockedTensesForProfile`)**：
  - `450 分級`：先專精 `present_simple`（現在簡單式），避免 6–8 歲初學者認知超載。
  - `600 分級`：解鎖 `present_continuous`（現在進行式）與 `past_simple`（過去簡單式）。
  - `750 分級`：解鎖 `future_simple`（未來式）與 `past_continuous`（過去進行式）。
  - `850 分級`：解鎖 `past_perfect`（過去完成式）；家長亦可於後台透過 `parentSettings.unlockAllTenses` 一鍵全開 6 大時態。
- **錯題加權與搭配詞修正**：全面審核並修正 `speak`（`["English clearly", "to my friend", "loudly in class"]`）、`listen`、`talk`、`smile` 等動詞 `objects` 自然搭配；強化 `getStage3VerbPromptData` 干擾項過濾避免與及物/不及物語意重疊；計分導入錯題權重追蹤。

#### 4. P1-1 ～ P1-4：記憶提取階梯、聽句選圖、口說跟讀與家長學習週報
- **P1-1 階段二 Box 分層主動回想檢核（Box-Tiered Retrieval Modes）**：
  - `box 1`：圖音識別選擇（Recognition）➔ `box 2`：盲聽看圖選英文單字（Blind Scene + Audio）➔ `box 3`：字母拼寫檢核（Spelling Recall）➔ `box 4+`：看中文產出英文（Production Recall）。
  - 導入**主題式新字導入**（`theme` 分組）搭配真隨機複習；`updateCardSM2` 真正落實 Ease 係數調整間隔：`Math.max(1, Math.round(base * (next.ease / 2.5)))`；為 15+ 個常見多義字（`bright`, `patient`, `play`, `fast`, `light`, `hard`, `kind`, `park`, `spring` 等）補齊 `secondaryMeaningZh`。
- **P1-2 階段一新增第 6 感官模式「句子聽力理解 (`🎧 聽句選圖 stage1_listening`)」**：
  - 訓練兒童聽懂完整英文情境短句並選出正確場景插畫；同步將每日首輪獎勵清單 (`DAILY_REWARD_KEYS`) 由 7 項擴充為 **8 項**。
- **P1-3 口說跟讀錄音比對（Speaking Shadowing）**：
  - 於 `js/audio.js` 實作 `SpeakingRecorder`（封裝 `navigator.mediaDevices.getUserMedia` + `MediaRecorder` + `URL.createObjectURL` 即時回放），讓兒童錄下自己跟讀單字／例句的聲音並與標準發音比對；無麥克風或瀏覽器不支援時安全降級回傳 `{ ok, reason }`，絕不拋出未捕捉例外。
- **P1-4 雙齡層適配與家長學習成效週報（Weekly Learning Report）**：
  - 支援 `junior`（6–8 歲低年級啟蒙）與 `senior`（9–12 歲中高年級進階）年齡層設定 (`profile.ageGroup`)。
  - 新增 `profile.analytics.dailyHistory` 記錄每日新學字數、複習次數、回想正確率、各詞性錯題分佈 (`posErrors`) 與遊戲次數；透過 `getWeeklyAnalyticsSummary()` 於家長後台呈現「📊 學習成效週報（7 日趨勢、累計精熟、正確率與最弱詞性診斷）」。

---

## 週期 3：詞彙量擴充 Batch 1（563 → 1,000 字，`v0.8.0`）

> **日期**：2026-12-12 ｜ **目標**：支撐兒童學習到國中（國中小基本字彙 + YLE + KET/會考高頻字）

- **配額**：`450 +108 / 600 +125 / 750 +120 / 850 +84`，分級現況 `280 / 270 / 240 / 194 / 16(900+)`；詞性比例約 名詞 42% / 動詞 25% / 形容詞 20% / 副詞 8% / 功能詞 5%。
- **品質機制**：先由課程設計者產出唯一詞表與量規，再分片並行施工，最後由第二位審稿者逐筆審查例句自然度、台灣用語、音標、動詞三態與搭配詞。
- **風險與決策待辦**：1) 靜態包 `< 1.5 MB` 於約 1,830 字觸頂，Batch 2 前需導入 tier-lazy 分片與分離預算；2) 分階解鎖 60% 門檻隨字數增長出現分母稀釋，需加入絕對字數上限；3) Stage 3 需持續維持有生命主詞可用之動態動詞。詳見 [docs/VOCAB_EXPANSION_PLAN.md](VOCAB_EXPANSION_PLAN.md)。
