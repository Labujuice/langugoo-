# Langugoo 詞彙庫擴充規劃書（563 → 1,000 → 7,000 字）

> **文件版本**：`v1.0`（分支 `feat/vocab-1000` 設計規格）  
> **角色視角**：Curriculum Architect（臺灣國小＋國中 30 年英語教學與課綱對齊經驗）  
> **本階段目標**：將執行期詞彙總數（Footer 顯示值）由 **`563 / 7000`** 精準擴充至 **`1000 / 7000`**（新增 **+437 字**，分置於 4 份新分片 JSON；選用範例包 `packs/pack_450_animals_nature.json` 25 字另計，不重複詞目，載入後總列管達 **1,025 字**）。  
> **長期願景**：以 6 個後續增量批次穩定擴充至 **7,000 字**，完整銜接臺灣 **教育部（MOE）十二年國教國中小基本字彙（國小 300 核心＋國中 1,200 基本字彙＋高中銜接延伸）**、**Cambridge YLE（Starters / Movers / Flyers）**、**KET（A2 Key）**、**國中教育會考**與 **GEPT 初級**。

---

## 一、本階段分級擴充總覽（563 → 1,000 字）

### 1.1 各分級目標與課綱對齊

| Langugoo 分級 | CEFR / 檢定對標 | 臺灣學齡對應 | 現行執行期字數 | 本次新增分片檔案 | 本次新增 | 擴充後執行期總數 | 最終 7,000 目標 |
| :--- | :--- | :--- | ---: | :--- | ---: | ---: | ---: |
| **450 Starter** | Pre-A1 / YLE Starters | 國小 1–3 年級 | 172 | `data/shards/shard_450_home_school.json` | **+108** | **280** | 1,200 |
| **600 Explorer** | A1 / YLE Movers | 國小 3–5 年級 | 145 | `data/shards/shard_600_community.json` | **+125** | **270** | 1,300 |
| **750 Builder** | A1+~A2 / YLE Flyers & KET | 國小高年級～國一 | 120 | `data/shards/shard_750_explorer.json` | **+120** | **240** | 2,000 |
| **850 Champion** | A2+~B1 / 國中會考・GEPT 初級 | 國小資優～國三會考 | 110 | `data/shards/shard_850_junior_high.json` | **+84** | **194** | 2,000 |
| **900+ Archive** | B2~C1 / 成人商務封存庫 | 預設兒童模式封存 | 16 | *（本次不變）* | +0 | **16** | 500 |
| **執行期合計** | — | — | **563** | **4 份新分片（共 10 分片）** | **+437** | **1,000** | **7,000** |

> **備註**：`packs/pack_450_animals_nature.json`（25 字，屬 450 級）為家長後台可一鍵匯入之選用擴充包。本規劃已將該 25 字納入全庫去重名單，確保新 437 字與內建 `js/vocab_data.js`（136 字）、既有 6 分片（427 字）及範例擴充包（25 字）**零重複**。

### 1.2 本次新增 437 字之詞性配比與 Stage 2 POS-Clean 保障

為對齊課程目標（`noun ~42% / verb ~25% / adj ~20% / adv ~8% / function words ~5%`），並同步滿足 Stage 2 單字卡同詞性干擾項門檻（`js/stage2_flashcards.js:403` 要求 `samePosCountInTier >= 4`），本規劃特別將：
- **450 級**新增 1 個 `conj`（`than`），讓 450 級 `conj` 由 3 字升至 **4 字**，達成 450 級全部 9 大詞性皆 `>= 4`；
- **600 級**新增 2 個 `det`、2 個 `conj`，讓 600 級 `det` 與 `conj` 均由 3 字升至 **5 字**，達成 600 級全部 9 大詞性皆 `>= 5`；
- **750 級**（原 0 個功能詞）採群聚配置 **4 `prep` + 4 `conj`**，確保新引入之每種詞性皆 `>= 4`；
- **850 級**（原 0 個功能詞）採群聚配置 **4 `prep`**，確保新引入之 `prep` 達 `>= 4`，避免 Stage 2 退回跨詞性干擾項。

| 新分片檔案 | 總字數 | `noun` | `verb` | `adj` | `adv` | 功能詞 (`prep`/`conj`/`det`/`modal`) | 多義詞數 | 擴充後該級所有已出現詞性最小字數 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `shard_450_home_school.json` | **108** | 46 (42.6%) | 27 (25.0%) | 22 (20.4%) | 8 (7.4%) | 5 (4.6%：`prep` 2, `det` 2, `conj` 1) | 37 | **4** (`conj`: 3→4) ✅ |
| `shard_600_community.json` | **125** | 53 (42.4%) | 31 (24.8%) | 25 (20.0%) | 10 (8.0%) | 6 (4.8%：`det` 2, `conj` 2, `prep` 1, `modal` 1) | 34 | **5** (`det`/`conj`: 3→5) ✅ |
| `shard_750_explorer.json` | **120** | 50 (41.7%) | 30 (25.0%) | 24 (20.0%) | 8 (6.7%) | 8 (6.7%：`prep` 4, `conj` 4) | 31 | **4** (`prep`/`conj`: 0→4) ✅ |
| `shard_850_junior_high.json` | **84** | 35 (41.7%) | 21 (25.0%) | 17 (20.2%) | 7 (8.3%) | 4 (4.8%：`prep` 4) | 17 | **4** (`prep`: 0→4) ✅ |
| **合計** | **437** | **184 (42.1%)** | **109 (24.9%)** | **88 (20.1%)** | **33 (7.6%)** | **23 (5.3%)** | **119** | **全分級 100% POS-Clean ✅** |

---

## 二、四份新分片完整 437 字詞彙清單（Per-Tier Exact Lemma Lists）

> **欄位說明**：
> - `word`：嚴格小寫英文字母 `/^[a-z]+$/`，無連字號、撇號、空格或專有名詞；ID 統一為 `w_<tier>_<word>`。
> - `pos`：限定於 9 大合法詞性（`noun, verb, adj, adv, pron, prep, modal, det, conj`）。
> - `theme`：語意主題標籤；撰寫 JSON 的 `tags` 時請依「第三章 3.5 節」搭配 `THEME_GROUPS` 主標籤。
> - `secondaryMeaningZh`：凡標註內容者，實作時**必須**填入 `secondaryMeaningZh` 欄位；標記 `—` 者可省略。

### 2.1 `data/shards/shard_450_home_school.json`（`packId: "shard_450_home_school_v1"`，共 108 字）

> **教學定位**：MOE 國小 1–3 年級核心 ＋ Cambridge YLE Starters。全數為高具象度、可直接以卡通場景與 Emoji 視覺呈現的家庭、身體、校園、食物、衣著、動物與日常動作字；所有字長均 `≤ 7` 字母，完美相容 Stage 1 拼字與低年級描寫。

| # | word | pos | theme | secondaryMeaningZh（多義補充） |
| ---: | :--- | :--- | :--- | :--- |
| 1 | `mother` | noun | family | — |
| 2 | `father` | noun | family | — |
| 3 | `sister` | noun | family | — |
| 4 | `brother` | noun | family | — |
| 5 | `grandma` | noun | family | — |
| 6 | `grandpa` | noun | family | — |
| 7 | `teacher` | noun | school | — |
| 8 | `student` | noun | school | — |
| 9 | `arm` | noun | body | — |
| 10 | `leg` | noun | body | — |
| 11 | `hair` | noun | body | — |
| 12 | `tooth` | noun | body | — |
| 13 | `finger` | noun | body | — |
| 14 | `neck` | noun | body | — |
| 15 | `orange` | noun | food | （形容詞）橘色的 |
| 16 | `grape` | noun | food | — |
| 17 | `pear` | noun | food | — |
| 18 | `soup` | noun | food | — |
| 19 | `candy` | noun | food | — |
| 20 | `tea` | noun | food | — |
| 21 | `desk` | noun | home | — |
| 22 | `sofa` | noun | home | — |
| 23 | `lamp` | noun | home | — |
| 24 | `bowl` | noun | home | — |
| 25 | `plate` | noun | home | — |
| 26 | `fork` | noun | home | — |
| 27 | `box` | noun | home | （動詞）裝箱；拳擊 |
| 28 | `eraser` | noun | school | — |
| 29 | `ruler` | noun | school | （名詞）統治者 |
| 30 | `crayon` | noun | school | — |
| 31 | `bell` | noun | school | — |
| 32 | `class` | noun | school | （名詞）班級；等級 |
| 33 | `sock` | noun | clothes | — |
| 34 | `dress` | noun | clothes | （動詞）穿衣；打扮 |
| 35 | `skirt` | noun | clothes | — |
| 36 | `cap` | noun | clothes | （名詞）瓶蓋；上限 |
| 37 | `cow` | noun | animal | — |
| 38 | `pig` | noun | animal | — |
| 39 | `sheep` | noun | animal | — |
| 40 | `horse` | noun | animal | — |
| 41 | `monkey` | noun | animal | — |
| 42 | `lion` | noun | animal | — |
| 43 | `farm` | noun | nature | — |
| 44 | `zoo` | noun | animal | — |
| 45 | `doll` | noun | toy | — |
| 46 | `key` | noun | home | （名詞）琴鍵；關鍵 |
| 47 | `buy` | verb | shopping | — |
| 48 | `call` | verb | social | （名詞）通話；稱呼 |
| 49 | `cry` | verb | feeling | （動詞）大喊 |
| 50 | `cut` | verb | daily | （名詞）傷口；剪裁 |
| 51 | `drop` | verb | daily | （名詞）水滴；下降 |
| 52 | `fall` | verb | daily | （名詞）秋天；跌落 |
| 53 | `feel` | verb | feeling | （動詞）觸摸起來 |
| 54 | `get` | verb | daily | （動詞）變得；到達 |
| 55 | `hold` | verb | daily | （動詞）舉辦；容納 |
| 56 | `hop` | verb | sport | — |
| 57 | `hug` | verb | family | （名詞）擁抱 |
| 58 | `kick` | verb | sport | — |
| 59 | `meet` | verb | social | （動詞）集合；滿足 |
| 60 | `move` | verb | daily | （動詞）搬家；感動 |
| 61 | `pass` | verb | sport | （動詞）經過；及格 |
| 62 | `pull` | verb | daily | — |
| 63 | `push` | verb | daily | — |
| 64 | `ride` | verb | transport | （名詞）騎乘；遊樂設施 |
| 65 | `ring` | verb | daily | （名詞）戒指；圓環 |
| 66 | `say` | verb | language | — |
| 67 | `sell` | verb | shopping | — |
| 68 | `shake` | verb | daily | （動詞）握手；發抖 |
| 69 | `shout` | verb | social | — |
| 70 | `tell` | verb | language | （動詞）分辨；講故事 |
| 71 | `throw` | verb | sport | — |
| 72 | `touch` | verb | body | （動詞）感動 |
| 73 | `watch` | verb | daily | （名詞）手錶 |
| 74 | `angry` | adj | feeling | — |
| 75 | `brown` | adj | color | — |
| 76 | `dirty` | adj | daily | — |
| 77 | `easy` | adj | school | — |
| 78 | `fine` | adj | weather | （名詞）罰款；（形容詞）細緻的 |
| 79 | `free` | adj | daily | （形容詞）有空的；自由的 |
| 80 | `glad` | adj | feeling | — |
| 81 | `gray` | adj | color | — |
| 82 | `great` | adj | quality | （形容詞）偉大的；巨大的 |
| 83 | `high` | adj | size | — |
| 84 | `late` | adj | time | — |
| 85 | `light` | adj | quality | （名詞）光線；（動詞）點亮 |
| 86 | `little` | adj | size | （限定詞）少許的 |
| 87 | `low` | adj | size | — |
| 88 | `purple` | adj | color | — |
| 89 | `sad` | adj | feeling | — |
| 90 | `sick` | adj | health | — |
| 91 | `slow` | adj | manner | — |
| 92 | `strong` | adj | health | （形容詞）堅固的；濃烈的 |
| 93 | `thick` | adj | size | — |
| 94 | `wet` | adj | weather | — |
| 95 | `young` | adj | people | — |
| 96 | `also` | adv | manner | — |
| 97 | `away` | adv | place | — |
| 98 | `back` | adv | place | （名詞）背部；後面 |
| 99 | `down` | adv | place | — |
| 100 | `just` | adv | time | （副詞）只是；剛好 |
| 101 | `then` | adv | time | （副詞）那時候 |
| 102 | `too` | adv | degree | （副詞）太；過度 |
| 103 | `up` | adv | place | — |
| 104 | `after` | prep | function | （連接詞）在……之後 |
| 105 | `before` | prep | function | （連接詞）在……之前 |
| 106 | `many` | det | function | — |
| 107 | `other` | det | function | — |
| 108 | `than` | conj | function | — |

---

### 2.2 `data/shards/shard_600_community.json`（`packId: "shard_600_community_v1"`，共 125 字）

> **教學定位**：MOE 國小 3–5 年級核心 ＋ Cambridge YLE Movers。聚焦社區場所、交通移動、飲食烹調、完整時間曆法（`morning`–`year`、`yesterday`/`tomorrow`）、天氣形容詞、運動興趣與家務動詞；所有字長均 `≤ 10` 字母，全數相容 Stage 1 拼字。

| # | word | pos | theme | secondaryMeaningZh（多義補充） |
| ---: | :--- | :--- | :--- | :--- |
| 1 | `bank` | noun | city | （名詞）河岸 |
| 2 | `cafe` | noun | city | — |
| 3 | `cinema` | noun | city | — |
| 4 | `hospital` | noun | city | — |
| 5 | `hotel` | noun | city | — |
| 6 | `mall` | noun | city | — |
| 7 | `office` | noun | city | — |
| 8 | `playground` | noun | place | — |
| 9 | `pool` | noun | sport | （名詞）水窪 |
| 10 | `restaurant` | noun | city | — |
| 11 | `shop` | noun | shopping | （動詞）購物 |
| 12 | `map` | noun | travel | — |
| 13 | `road` | noun | transport | — |
| 14 | `subway` | noun | transport | — |
| 15 | `taxi` | noun | transport | — |
| 16 | `truck` | noun | transport | — |
| 17 | `butter` | noun | food | — |
| 18 | `lemon` | noun | food | — |
| 19 | `mango` | noun | food | — |
| 20 | `noodle` | noun | food | — |
| 21 | `salad` | noun | food | — |
| 22 | `snack` | noun | food | — |
| 23 | `sugar` | noun | food | — |
| 24 | `morning` | noun | time | — |
| 25 | `afternoon` | noun | time | — |
| 26 | `evening` | noun | time | — |
| 27 | `night` | noun | time | — |
| 28 | `week` | noun | time | — |
| 29 | `month` | noun | time | — |
| 30 | `year` | noun | time | — |
| 31 | `baseball` | noun | sport | — |
| 32 | `basketball` | noun | sport | — |
| 33 | `drum` | noun | music | — |
| 34 | `game` | noun | hobby | （名詞）比賽 |
| 35 | `movie` | noun | hobby | — |
| 36 | `music` | noun | music | — |
| 37 | `song` | noun | music | — |
| 38 | `bottle` | noun | home | — |
| 39 | `glove` | noun | clothes | — |
| 40 | `phone` | noun | tech | （動詞）打電話 |
| 41 | `picture` | noun | art | （名詞）照片 |
| 42 | `scarf` | noun | clothes | — |
| 43 | `towel` | noun | home | — |
| 44 | `dolphin` | noun | animal | — |
| 45 | `elephant` | noun | animal | — |
| 46 | `leaf` | noun | nature | — |
| 47 | `panda` | noun | animal | — |
| 48 | `rock` | noun | nature | （名詞）搖滾樂；（動詞）搖晃 |
| 49 | `aunt` | noun | family | — |
| 50 | `uncle` | noun | family | — |
| 51 | `cousin` | noun | family | — |
| 52 | `nurse` | noun | health | — |
| 53 | `stomach` | noun | body | — |
| 54 | `ask` | verb | school | （動詞）請求 |
| 55 | `begin` | verb | time | — |
| 56 | `break` | verb | daily | （名詞）休息時間 |
| 57 | `change` | verb | daily | （名詞）零錢；變化 |
| 58 | `chase` | verb | sport | — |
| 59 | `chat` | verb | social | — |
| 60 | `copy` | verb | school | （名詞）影本；複製品 |
| 61 | `cover` | verb | daily | （名詞）封面；蓋子 |
| 62 | `cross` | verb | city | （名詞）十字；（形容詞）生氣的 |
| 63 | `dig` | verb | nature | — |
| 64 | `drive` | verb | transport | （名詞）車程 |
| 65 | `enter` | verb | place | — |
| 66 | `fill` | verb | daily | — |
| 67 | `fix` | verb | home | — |
| 68 | `fold` | verb | home | — |
| 69 | `hide` | verb | hobby | — |
| 70 | `hit` | verb | sport | （名詞）熱門歌曲 |
| 71 | `hurry` | verb | time | — |
| 72 | `knock` | verb | home | — |
| 73 | `leave` | verb | travel | （動詞）留下；忘記帶 |
| 74 | `lend` | verb | social | — |
| 75 | `lift` | verb | sport | （名詞）電梯；搭便車 |
| 76 | `lose` | verb | sport | （動詞）輸掉比賽 |
| 77 | `mix` | verb | food | — |
| 78 | `pay` | verb | shopping | （名詞）薪水 |
| 79 | `point` | verb | school | （名詞）重點；分數 |
| 80 | `pour` | verb | food | — |
| 81 | `rest` | verb | health | （名詞）其餘部分 |
| 82 | `sweep` | verb | home | — |
| 83 | `tie` | verb | clothes | （名詞）領帶；平手 |
| 84 | `turn` | verb | city | （名詞）輪流；轉彎 |
| 85 | `afraid` | adj | feeling | — |
| 86 | `bored` | adj | feeling | — |
| 87 | `cloudy` | adj | weather | — |
| 88 | `deep` | adj | nature | — |
| 89 | `expensive` | adj | shopping | — |
| 90 | `fair` | adj | character | （名詞）園遊會；市集 |
| 91 | `favorite` | adj | feeling | — |
| 92 | `funny` | adj | feeling | （形容詞）古怪的 |
| 93 | `huge` | adj | size | — |
| 94 | `left` | adj | place | （形容詞）剩下的 |
| 95 | `messy` | adj | home | — |
| 96 | `neat` | adj | home | — |
| 97 | `pretty` | adj | quality | （副詞）相當；頗 |
| 98 | `rainy` | adj | weather | — |
| 99 | `ready` | adj | school | — |
| 100 | `right` | adj | place | （形容詞）正確的；（名詞）權利 |
| 101 | `salty` | adj | food | — |
| 102 | `scared` | adj | feeling | — |
| 103 | `shy` | adj | character | — |
| 104 | `sleepy` | adj | health | — |
| 105 | `smart` | adj | school | — |
| 106 | `sunny` | adj | weather | — |
| 107 | `thirsty` | adj | health | — |
| 108 | `tiny` | adj | size | — |
| 109 | `windy` | adj | weather | — |
| 110 | `almost` | adv | degree | — |
| 111 | `inside` | adv | place | （介系詞）在……裡面 |
| 112 | `maybe` | adv | thinking | — |
| 113 | `outside` | adv | place | （介系詞）在……外面 |
| 114 | `really` | adv | degree | — |
| 115 | `sometimes` | adv | time | — |
| 116 | `still` | adv | time | （形容詞）靜止的 |
| 117 | `tomorrow` | adv | time | — |
| 118 | `usually` | adv | time | — |
| 119 | `yesterday` | adv | time | — |
| 120 | `another` | det | function | — |
| 121 | `each` | det | function | — |
| 122 | `until` | conj | function | （介系詞）直到 |
| 123 | `while` | conj | function | （連接詞）然而；（名詞）一會兒 |
| 124 | `across` | prep | function | — |
| 125 | `could` | modal | function | （助動詞）過去式能夠；禮貌請求 |

---

### 2.3 `data/shards/shard_750_explorer.json`（`packId: "shard_750_explorer_v1"`，共 120 字）

> **教學定位**：MOE 國小高年級～國一銜接 ＋ Cambridge YLE Flyers / KET (A2 Key)。涵蓋職業、學科藝文、資訊科技裝置、身體健康症狀、自然地理與高頻複合句功能詞（4 `prep` + 4 `conj`）；所有字長均 `≤ 10` 字母。

| # | word | pos | theme | secondaryMeaningZh（多義補充） |
| ---: | :--- | :--- | :--- | :--- |
| 1 | `actor` | noun | art | — |
| 2 | `chef` | noun | food | — |
| 3 | `coach` | noun | sport | （名詞）長途巴士；（動詞）指導 |
| 4 | `guest` | noun | social | — |
| 5 | `guide` | noun | travel | （名詞）指南；（動詞）引導 |
| 6 | `scientist` | noun | science | — |
| 7 | `band` | noun | music | （名詞）髮帶；條帶 |
| 8 | `club` | noun | hobby | — |
| 9 | `contest` | noun | achievement | — |
| 10 | `exam` | noun | school | — |
| 11 | `grade` | noun | school | （名詞）成績；等級 |
| 12 | `history` | noun | school | — |
| 13 | `poem` | noun | art | — |
| 14 | `stage` | noun | art | （名詞）階段 |
| 15 | `alarm` | noun | safety | （名詞）鬧鐘 |
| 16 | `computer` | noun | tech | — |
| 17 | `email` | noun | tech | — |
| 18 | `engine` | noun | tech | — |
| 19 | `internet` | noun | tech | — |
| 20 | `keyboard` | noun | tech | — |
| 21 | `robot` | noun | tech | — |
| 22 | `screen` | noun | tech | — |
| 23 | `brain` | noun | body | — |
| 24 | `fever` | noun | health | — |
| 25 | `headache` | noun | health | — |
| 26 | `heart` | noun | body | （名詞）核心；心意 |
| 27 | `medicine` | noun | health | — |
| 28 | `cave` | noun | geography | — |
| 29 | `coast` | noun | geography | — |
| 30 | `earth` | noun | nature | （名詞）泥土 |
| 31 | `field` | noun | nature | （名詞）領域；運動場 |
| 32 | `flood` | noun | weather | — |
| 33 | `hill` | noun | geography | — |
| 34 | `jungle` | noun | nature | — |
| 35 | `seed` | noun | nature | — |
| 36 | `thunder` | noun | weather | — |
| 37 | `accident` | noun | safety | — |
| 38 | `advice` | noun | social | — |
| 39 | `chore` | noun | home | — |
| 40 | `diary` | noun | school | — |
| 41 | `dream` | noun | thinking | （名詞）夢想；（動詞）作夢 |
| 42 | `habit` | noun | daily | — |
| 43 | `hour` | noun | time | — |
| 44 | `menu` | noun | food | — |
| 45 | `minute` | noun | time | — |
| 46 | `mistake` | noun | school | — |
| 47 | `note` | noun | school | （名詞）音符；紙鈔 |
| 48 | `passport` | noun | travel | — |
| 49 | `recipe` | noun | food | — |
| 50 | `rule` | noun | school | （動詞）統治 |
| 51 | `act` | verb | art | （動詞）行動；表現 |
| 52 | `add` | verb | math | （動詞）補充說 |
| 53 | `allow` | verb | social | — |
| 54 | `record` | verb | tech | （名詞）紀錄；唱片 |
| 55 | `repeat` | verb | language | — |
| 56 | `charge` | verb | tech | （動詞）收費；（名詞）費用 |
| 57 | `complain` | verb | social | — |
| 58 | `control` | verb | tech | （名詞）控制權 |
| 59 | `correct` | verb | school | （形容詞）正確的 |
| 60 | `earn` | verb | shopping | （動詞）贏得（信任） |
| 61 | `exercise` | verb | health | （名詞）運動；練習題 |
| 62 | `review` | verb | school | （名詞）評論；複習 |
| 63 | `float` | verb | science | — |
| 64 | `suggest` | verb | social | — |
| 65 | `freeze` | verb | science | — |
| 66 | `greet` | verb | social | — |
| 67 | `hang` | verb | home | — |
| 68 | `introduce` | verb | social | — |
| 69 | `match` | verb | sport | （名詞）比賽；火柴 |
| 70 | `melt` | verb | science | — |
| 71 | `miss` | verb | feeling | （動詞）錯過 |
| 72 | `offer` | verb | social | （名詞）提議 |
| 73 | `perform` | verb | art | （動詞）執行；表現 |
| 74 | `press` | verb | tech | （名詞）新聞界 |
| 75 | `pretend` | verb | hobby | — |
| 76 | `raise` | verb | social | （動詞）飼養；籌募 |
| 77 | `receive` | verb | social | — |
| 78 | `relax` | verb | health | — |
| 79 | `remind` | verb | thinking | — |
| 80 | `rescue` | verb | safety | — |
| 81 | `able` | adj | character | — |
| 82 | `alive` | adj | nature | — |
| 83 | `bitter` | adj | food | （形容詞）刺骨的；痛苦的 |
| 84 | `boring` | adj | feeling | — |
| 85 | `common` | adj | thinking | （形容詞）共同的 |
| 86 | `convenient` | adj | city | — |
| 87 | `difficult` | adj | school | — |
| 88 | `digital` | adj | tech | — |
| 89 | `electric` | adj | tech | — |
| 90 | `excellent` | adj | achievement | — |
| 91 | `foreign` | adj | culture | — |
| 92 | `giant` | adj | size | （名詞）巨人 |
| 93 | `golden` | adj | color | — |
| 94 | `narrow` | adj | size | — |
| 95 | `nervous` | adj | feeling | — |
| 96 | `ordinary` | adj | daily | — |
| 97 | `perfect` | adj | achievement | — |
| 98 | `possible` | adj | thinking | — |
| 99 | `precious` | adj | quality | — |
| 100 | `silent` | adj | sound | — |
| 101 | `simple` | adj | school | — |
| 102 | `strange` | adj | feeling | — |
| 103 | `useful` | adj | tech | — |
| 104 | `wild` | adj | nature | — |
| 105 | `abroad` | adv | travel | — |
| 106 | `ahead` | adv | place | — |
| 107 | `easily` | adv | manner | — |
| 108 | `everywhere` | adv | place | — |
| 109 | `instead` | adv | thinking | — |
| 110 | `perhaps` | adv | thinking | — |
| 111 | `quite` | adv | degree | — |
| 112 | `seldom` | adv | time | — |
| 113 | `during` | prep | function | — |
| 114 | `through` | prep | function | — |
| 115 | `toward` | prep | function | — |
| 116 | `without` | prep | function | — |
| 117 | `although` | conj | function | — |
| 118 | `since` | conj | function | （介系詞）自從 |
| 119 | `unless` | conj | function | — |
| 120 | `whether` | conj | function | — |

---

### 2.4 `data/shards/shard_850_junior_high.json`（`packId: "shard_850_junior_high_v1"`，共 84 字）

> **教學定位**：MOE 國中 1,200 核心進階字彙 ＋ 國中會考高頻閱讀／克漏字詞彙 ＋ GEPT 初級。重點補強環境永續、科學理化、公民社會文化、身心健康、學術邏輯推理動詞與高頻轉折副詞／介系詞（4 `prep`）。

| # | word | pos | theme | secondaryMeaningZh（多義補充） |
| ---: | :--- | :--- | :--- | :--- |
| 1 | `carbon` | noun | environment | — |
| 2 | `cell` | noun | science | （名詞）電池；小室 |
| 3 | `data` | noun | tech | — |
| 4 | `electricity` | noun | science | — |
| 5 | `fuel` | noun | environment | — |
| 6 | `material` | noun | science | （名詞）資料；素材 |
| 7 | `oxygen` | noun | science | — |
| 8 | `pollution` | noun | environment | — |
| 9 | `temperature` | noun | science | — |
| 10 | `audience` | noun | culture | — |
| 11 | `benefit` | noun | society | （動詞）受益 |
| 12 | `citizen` | noun | society | — |
| 13 | `culture` | noun | culture | — |
| 14 | `debate` | noun | society | （動詞）辯論 |
| 15 | `economy` | noun | society | — |
| 16 | `freedom` | noun | society | — |
| 17 | `government` | noun | society | — |
| 18 | `tradition` | noun | culture | — |
| 19 | `diet` | noun | health | — |
| 20 | `disease` | noun | health | — |
| 21 | `safety` | noun | safety | — |
| 22 | `stress` | noun | health | （動詞）強調 |
| 23 | `ability` | noun | achievement | — |
| 24 | `advantage` | noun | thinking | — |
| 25 | `attitude` | noun | character | — |
| 26 | `behavior` | noun | character | — |
| 27 | `conclusion` | noun | thinking | — |
| 28 | `degree` | noun | science | （名詞）學位；程度 |
| 29 | `effort` | noun | achievement | — |
| 30 | `factor` | noun | thinking | — |
| 31 | `influence` | noun | society | （動詞）影響 |
| 32 | `issue` | noun | society | （動詞）發行；（名詞）期號 |
| 33 | `purpose` | noun | thinking | — |
| 34 | `resource` | noun | environment | — |
| 35 | `value` | noun | character | （動詞）重視 |
| 36 | `recommend` | verb | social | — |
| 37 | `summarize` | verb | language | — |
| 38 | `apply` | verb | school | （動詞）應用；塗抹 |
| 39 | `argue` | verb | social | — |
| 40 | `attend` | verb | school | — |
| 41 | `avoid` | verb | safety | — |
| 42 | `combine` | verb | science | — |
| 43 | `confirm` | verb | thinking | — |
| 44 | `consider` | verb | thinking | — |
| 45 | `convince` | verb | social | — |
| 46 | `maintain` | verb | daily | — |
| 47 | `depend` | verb | social | — |
| 48 | `express` | verb | language | （形容詞）特快的 |
| 49 | `identify` | verb | science | — |
| 50 | `increase` | verb | math | （名詞）增長 |
| 51 | `manage` | verb | achievement | （動詞）設法做到 |
| 52 | `preserve` | verb | environment | — |
| 53 | `prevent` | verb | safety | — |
| 54 | `promote` | verb | society | （動詞）升遷；促銷 |
| 55 | `provide` | verb | social | — |
| 56 | `reduce` | verb | environment | — |
| 57 | `available` | adj | daily | — |
| 58 | `aware` | adj | thinking | — |
| 59 | `complex` | adj | science | — |
| 60 | `cultural` | adj | culture | — |
| 61 | `current` | adj | time | （名詞）水流；電流 |
| 62 | `diverse` | adj | culture | — |
| 63 | `effective` | adj | achievement | — |
| 64 | `equal` | adj | society | — |
| 65 | `global` | adj | environment | — |
| 66 | `local` | adj | city | — |
| 67 | `mental` | adj | health | — |
| 68 | `natural` | adj | nature | — |
| 69 | `necessary` | adj | thinking | — |
| 70 | `positive` | adj | character | （形容詞）正數的；陽性的 |
| 71 | `public` | adj | society | — |
| 72 | `serious` | adj | character | （形容詞）嚴重的 |
| 73 | `valuable` | adj | quality | — |
| 74 | `especially` | adv | degree | — |
| 75 | `eventually` | adv | time | — |
| 76 | `gradually` | adv | manner | — |
| 77 | `however` | adv | thinking | — |
| 78 | `immediately` | adv | time | — |
| 79 | `recently` | adv | time | — |
| 80 | `therefore` | adv | thinking | — |
| 81 | `beyond` | prep | function | — |
| 82 | `despite` | prep | function | — |
| 83 | `throughout` | prep | function | — |
| 84 | `within` | prep | function | — |

---

## 三、詞條建置品質量規（30 年英語教師品管標準）

所有 Builder 在撰寫 4 份新分片 JSON 時，除必須 100% 通過 `node scripts/vocab_db_tool.mjs --validate` 自動檢查外，皆須遵守下列教學品質規範：

### 3.1 單字結構與硬性格式（對齊 `js/vocab_db.js` 與 `scripts/vocab_db_tool.mjs`）
- `id`：精準符合 `w_<scoreTier>_<word>`（例：`w_450_mother`、`w_850_pollution`）。
- `word`：嚴格小寫英文字母 `/^[a-z]+$/`，全庫唯一。
- `scoreTier`：數字 `450` / `600` / `750` / `850`，須與所屬分片 `tier` 一致。
- `pos`：限 9 種合法代碼（`noun, verb, adj, adv, pron, prep, modal, det, conj`）。
- `forms`：非動詞填 `null`；動詞必填完整五態物件 `{ base, past, pastParticiple, presentParticiple, thirdPerson }`（特別注意不規則變化如 `buy/bought/bought`、`cut/cut/cut`、`fall/fell/fallen`、`feel/felt/felt`、`get/got/gotten` 或 `got`、`hold/held/held`、`meet/met/met`、`ride/rode/ridden`、`ring/rang/rung`、`say/said/said`、`sell/sold/sold`、`shake/shook/shaken`、`tell/told/told`、`throw/threw/thrown`、`begin/began/begun`、`break/broke/broken`、`dig/dug/dug`、`drive/drove/driven`、`hide/hid/hidden`、`hit/hit/hit`、`leave/left/left`、`lend/lent/lent`、`lose/lost/lost`、`pay/paid/paid`、`sweep/swept/swept`、`freeze/froze/frozen`、`hang/hung/hung`；以及雙寫子音 `hop → hopped / hopping`、`hug → hugged / hugging`、`chat → chatted / chatting`、`tie → tied / tying`、`refer` 類與去 e 加 ing `write/ride/move/change/combine/reduce/promote/provide/summarize`）。

### 3.2 分級例句控管（`exampleEn` 與 `exampleZh`）

| 分級 | `exampleEn` 字數上限 | 允許句型與時態 | 詞彙難度控管 |
| :--- | :---: | :--- | :--- |
| **450 Starter** | **≤ 8 字** | 現在簡單式（SV / SVO / SVC），肯定句為主 | 僅使用高頻國小基礎字與角色名（Pip / Bella / Benny / Leo / Ollie / Mom / Dad） |
| **600 Explorer** | **≤ 10 字** | 現在簡單、現在進行、過去簡單、`can/could` | 貼近校園、社區、天氣、家庭日常情境，避免生僻成語 |
| **750 Builder** | **≤ 12 字** | 六大時態、簡單副詞子句（`when/because/although/unless`） | 可納入科技、健康、自然科學與旅遊體驗，語氣活潑自然 |
| **850 Champion** | **≤ 14 字** | 完整複合句、過去完成式、介系詞片語、被動語態皆可 | 對應國中會考閱讀句構，語意具思考深度但仍適合 10–15 歲閱讀 |

- **全詞匹配規則**：`exampleEn` **必須**以完整單字邊界（`\b...\b`，不區分大小寫）包含 `word` 或動詞五態之一（名詞複數如 `grapes` 若不含原形 `grape` 會導致 `vocab_db_tool.mjs:155` 驗證失敗！因此名詞請務必在 `exampleEn` 中使用單數原形，例 `"Pip eats a sweet purple grape."` 而非 `"grapes"`）。
- **臺灣繁體中文在地用語規範（`exampleZh` / `meaningZh`）**：
  - 嚴格採用臺灣國小／國中課本常用詞彙，**禁用中國大陸用語**。
  - 常見避雷對照：用「**軟體 / 程式 / 資訊 / 網路 / 影片 / 捷運 / 計程車 / 腳踏車 / 垃圾 / 品質 / 螢幕 / 滑鼠 / 雷射 / 番茄 / 馬鈴薯 / 鳳梨 / 柳橙 / 奶油 / 冰淇淋 / 聯絡 / 週末 / 老師**」，禁用「软件、信息、视频、地铁（`subway` 譯「地下鐵；捷運」）、出租车、自行车、质量、屏幕、鼠标、激光、西红柿、土豆、菠萝、黄油、联系」。
  - 中文翻譯須自然流暢、無翻譯腔，人名 `Pip / Bella / Benny / Leo / Ollie` 保持英文拼法（對齊既有分片風格）。

### 3.3 音標規範（`phonetic`）
- 統一採用既有分片之美式 IPA（斜線包圍、重音符號 `ˈ`、次重音 `ˌ`、音節點 `.`），例：`/ˈmʌð.ər/`、`/ˈkæn.di/`、`/ˌel.əˈfənt/`、`/pəˈluː.ʃən/`。
- 須確認常見易錯音標：`stomach /ˈstʌm.ək/`、`recipe /ˈres.ə.pi/`、`island /ˈaɪ.lənd/`、`chores/chore /tʃɔːr/`、`debut` 無、 `cough` 無、`height` 無、`though/although /ɔːlˈðoʊ/`、`throughout /θruːˈaʊt/`、`minute /ˈmɪn.ɪt/`（時間「分鐘」）。

### 3.4 釋義唯一性與多義詞（`meaningZh` 與 `secondaryMeaningZh`）
- `meaningZh` 須簡潔明確（建議 2–8 字，最常用義項置於第一），且**同分級＋同詞性內不可與既有單字或同批次其他單字完全撞義**（因 Stage 2 與定級測驗會以 `meaningZh` 精確字串去重，若兩詞同義會造成干擾項混淆，例如 `small`「小的」vs `little`「小巧的；年幼的」、`glad`「高興的」vs `happy`「快樂的」、`scared`「害怕的」vs `afraid`「恐懼的；擔心的」、`sick`「生病的」不可與其他詞重複）。
- 凡第二章表列有 `secondaryMeaningZh` 者，必須依既有格式撰寫（詞性不同時以全形括號標註詞性，例：`（名詞）手錶`、`（動詞）購物`、`（形容詞）正確的；（名詞）權利`）。

### 3.5 主題標籤規範（`tags` 與 `THEME_GROUPS` 對應）
`js/vocab_db.js:58-91` 透過 `THEME_GROUPS` 比對 `tags` 決定 Stage 2 主題單元分類。**請特別注意**：`body`、`environment`、`society` 三個標籤目前尚未列於 `THEME_GROUPS` 中，若單獨使用會落回預設 `daily_life`！因此建置時請遵守雙標籤原則：
- `body` → 搭配 `["body", "health"]` 或 `["body", "people"]`
- `environment` → 搭配 `["environment", "nature"]`（或 `["environment", "science"]`）
- `society` → 搭配 `["society", "social"]`（或 `["society", "culture"]`）
- `function` 詞彙 → 必含 `"function"` 及細類標籤（`"preposition"` / `"conjunction"` / `"determiner"` / `"auxiliary"`）
- 每字建議提供 **2 個精準英文小寫標籤**（最多 3 個）。

### 3.6 插畫規格規範（`illustrationSpec`）
- `backdrop`：**嚴格限用 8 種合法值**：`meadow`, `kitchen`, `classroom`, `night`, `ocean`, `city`, `forest`, `mountain`。
- `buddy`：**嚴格限用 5 種合法值**：`"leo"`, `"ollie"`, `"benny"`, `"bella"`, `null`（各分片內建議 5 者均勻分配約各 20%，維持角色出場平衡）。
- `emoji` + `subEmoji`：主 Emoji 須直接表徵字義（如 `tooth` 用 `🦷` + `🪥`、`subway` 用 `🚇` + `🏙️`、`pollution` 用 `🏭` + `💨`），避免不同單字在同分級共用完全相同的 `emoji + subEmoji + backdrop` 組合（確保 Stage 1 聽句選圖與記憶翻牌具備清晰視覺區辨度）。
- `sceneDesc`：繁體中文 10–24 字生動場景描述，供 `aria-label` 無障礙朗讀與總冊列管使用；**禁止在 `sceneDesc` 中直接洩漏目標英文單字**（可含夥伴英文名如 Pip / Bella）。

### 3.7 動詞 Stage 3 搭配詞嚴格檢核（`objects` 與 `objectType`）
此為最具技術風險的品管重點！Stage 3 (`js/stage3_tenses.js:13-115`) 會將每個動詞隨機搭配 **6 個有生命主詞（`I / You / Pip / Bella / Benny / We / They`）** 與 **6 大時態（含 `present_continuous` 與 `past_continuous`）** 及固定時間詞（`every morning`, `right now`, `yesterday`, `at 8 last night`, `before dinner`, `tomorrow`）：
1. **數量要求**：每個動詞**必須提供 3 個自然、具體且各不相同的 `objects` 片語**（驗證器下限為 2，本品質標準要求 ≥ 3）。
2. **六大時態＋有生命主詞通順測試**：寫完每個 `objects` 後，務必在心中朗讀：
   - `"Pip <V-s> <obj> every morning."`
   - `"Pip is <V-ing> <obj> right now."`
   - `"Pip <V-ed> <obj> yesterday."`
   - `"Pip had <p.p.> <obj> before dinner."`
   - 必須全部語法正確、語意自然！例如 `feel` 須用觸覺具體受詞（`"the soft blanket"`, `"the cool wind"`, `"the warm teacup"`），而非抽象狀態；`ring` 用及物受詞（`"the golden school bell"`, `"the shiny bike bell"`, `"the front doorbell"`）；`miss` 用可搭配動態情境之受詞（`"the early morning bus"`, `"the final train"`, `"the easy basketball shot"`）。
3. **干擾項分類器避雷規則（對齊 `js/vocab_db.js:173-268`）**：
   - **及物動詞**：3 個 `objects` **全部**必須為名詞片語（NP，如 `"a sweet yellow pear"`, `"the wooden desk"`, `"a blue jacket"`），**絕不可混入介系詞片語或副詞**。
   - **不及物／介系詞動詞**（如 `cry`, `fall`, `hop`, `chat`, `hurry`, `knock`, `rest`, `float`, `complain`, `relax`, `argue`, `depend`）：3 個 `objects` **全部**必須以 `INTRANSITIVE_PREP_RE` 內的介系詞開頭（`in, on, at, to, for, with, under, over, around, across, along, into, from, up, out, onto, through, near, beside, toward, towards, by, about, against, after, before`），使 `inferVerbObjectType()` 精準判定為 `place_prep`，並獲得 3 個具體 NP 干擾項。
   - **禁止使用 `ADVERB_ONLY_RE` 以外的副詞片語作為 `objects`**（例如不可寫 `"gently"`, `"politely"`, `"safely"`, `"smoothly"`），否則干擾項過濾器無法辨識其為副詞，將導致同語意衝突或誤當干擾項。
   - **禁止使用 `GENERIC_PHRASE_RE` 籠統片語**（如 `"at home"`, `"in class"`, `"every day"`, `"with happy friends"`）。
   - **強制壓測驗收**：新分片完成後，必須執行 20× 全動詞 `getStage3VerbPromptData()` 壓力測試（詳見既有 `tests/unit_tests.mjs` 套件 6），確認 **0 筆干擾項語法衝突**。

### 3.8 兒童友善與文化安全
- 嚴禁暴力、血腥、歧視、身材羞辱（本清單已刻意排除 `fat`、`kill`、`gun`、`die`、`stupid`、`ugly` 等詞）或過度負面恐懼情境；如 `accident` / `disease` / `flood` / `stress` 之例句應採預防、安全宣導、正向求助與科學理解視角（例：`disease` → `"Washing hands helps people stay safe from disease."`）。

---

## 四、每批次字庫上線變更盤點清單（Per-Batch Change-Surface Checklist）

每次新增字庫批次（包含本次 `563 → 1,000` 及未來 `1,000 → 7,000` 各批次），必須同步檢查並更新以下**全部 12 類檔案**（下列行號為現行 `feat/vocab-1000` 分支實測精確位置）：

### 4.1 資料層與清單註冊（Core Data & Registry）
1. **新增分片 JSON 檔**：`data/shards/shard_<tier>_<topic>.json`
   - 本批次新增 4 檔：`shard_450_home_school.json` (108)、`shard_600_community.json` (125)、`shard_750_explorer.json` (120)、`shard_850_junior_high.json` (84)。
2. **`data/shards/manifest.json`**（現行 L4 `updatedAt`、L5–L54 `shards` 陣列，共 6 筆）：
   - 更新 `updatedAt` 日期。
   - 依序追加 4 筆新分片物件（`packId`, `title`, `tier`, `version`, `wordCount`, `url`）；注意 `wordCount` 須與各檔 `words.length` 完全一致（由 `scripts/vocab_db_tool.mjs:76-78` 強制驗證）。
3. **`js/vocab_db.js`**（現行 L70–L77 `SHARD_URLS`）：
   - 於 `SHARD_URLS` 陣列追加 4 筆新分片相對路徑（`scripts/vocab_db_tool.mjs:81-90` 強制驗證 `SHARD_URLS` 與 `data/shards/*.json` 一致）。
   - *(註：`TARGET_TOTAL_WORDS = 7000` 在 L6 維持不變；`app.js:441` 與 `lobby_and_parent.js:903` 均動態讀取 `dbStats.totalWords`，**無需**手動改寫 Footer 字數！)*
4. **`vocabulary_registry.md`**（全庫自動生成總冊）：
   - 執行 `node scripts/vocab_db_tool.mjs --validate --gen-md --stats` 重新生成，確認總列管字數由 `588` 更新為 **`1025`**（136 內建 + 864 分片 + 25 擴充包）、0 錯誤、bundle `< 1536.0 KB`。

### 4.2 測試套件硬編碼斷言（Unit & E2E Tests）
5. **`tests/unit_tests.mjs`**（現行硬編碼處）：
   - **L31 / L821**：測試標題版本字串（如升版至 `v0.8` 時同步更新）。
   - **L363**（註解）& **L514**（console log）：`588` → `1025`、`12 packs` → `16 packs`、`6 shards` → `10 shards`。
   - **L378**：`assert.equal(shardFiles.length, 6);` → 改為 **`10`**。
   - **L398**：`assert.equal(shardWordCount, 427);` → 改為 **`864`**（427 + 437）。
   - **L402**：`assert.equal(baseStats.totalWords, 563);` → 改為 **`1000`**（136 builtin + 864 shards）。
   - **L403**：`assert.equal(baseStats.visibleCount, 547);` → 改為 **`984`**（1000 − 16 Tier 5 封存）。
   - **L419**：`assert.equal(fullStats.totalWords, 588);` → 改為 **`1025`**（1000 + 25 範例包）。
   - **L420**：`assert.equal(fullStats.visibleCount, 572);` → 改為 **`1009`**（1025 − 16 Tier 5）。
   - **L421**：`assert.equal(fullStats.packs.length, 12);` → 改為 **`16`**（5 builtin + 10 shards + 1 sample pack）。
   - **L818**：靜態包體上限斷言 `totalBytes < 1.5 * 1024 * 1024`（本批預估 ~1,044 KB，仍通過；下一批需先重構預算策略）。
6. **`tests/e2e_acceptance.py`**（現行硬編碼處）：
   - **L199–L200**：`563 / 7000` → **`1000 / 7000`**（等待 10 shards + 5 builtin packs 載入完成）。
   - **L204 / L267 / L291 / L668**：若本批次同時推進版本徽章（例如 `v0.7` → `v0.8`），須同步更新版號斷言；若維持 `v0.7` 則不動。
   - **L263 / L268 / L291**：Footer 驗證 `563 / 7000` → **`1000 / 7000`**。
   - **L631 / L647 / L650 / L661**：家長 VocabDB 分頁匯入前斷言 `563 / 7000` → **`1000 / 7000`**。
   - **L652–L653 / L661**：匯入 25 字範例包後斷言 `588 / 7000` → **`1025 / 7000`**。

### 4.3 快取破除、版號徽章與部署流程（Cache-Busting & CI/CD）
7. **`index.html`**（**L9–L20**，共 12 行 `?v=0.7.0`）：
   - 只要修改 `js/vocab_db.js`（新增 `SHARD_URLS`）或升版，**務必**同步遞增全部 12 支靜態資源查詢參數（如 `?v=0.7.0` → `?v=0.8.0`），避免 GitHub Pages 瀏覽器快取舊版 `SHARD_URLS` 導致新分片未載入！
   - *(補充建議：未來可在 `VocabDB._fetchShardPacks()` 為 manifest/shard URL 加上版本查詢參數，避免瀏覽器快取舊分片 JSON。)*
8. **`js/app.js`**（**L364** Onboarding 頁首徽章 `v0.7`、**L378** 登入後頁首 `Langugoo v0.7`）：
   - 若本批次升版為 `v0.8.0`（建議對應 Milestone 3 Phase 1），須同步更新 L364 與 L378 為 `v0.8`（並同步 `tests/e2e_acceptance.py` L204/L267）。
9. **`.github/workflows/deploy.yml`**（現行 L33–L44）：
   - L35–L36 自動執行 `node scripts/vocab_db_tool.mjs --validate` 與 `node tests/unit_tests.mjs`；L43 已用 `cp -r data _site/` 整包複製 `data/shards/`，**無需修改部署腳本結構**，但 PR 合併前必須確認該 workflow 兩項驗證全綠。

### 4.4 產品與專案文件同步（Docs）
10. **`README.md`**：L3（版本里程碑）、L29（現行 `6 個模組化 JSON 分片... 588 字（563 內建+分片 + 25 範例擴充包）` → 更新為 10 分片、1,025 字 [1,000 內建+分片 + 25 範例擴充包]）。
11. **`ROADMAP.md`**：L53–L54（Milestone 3 進度紀錄，標註 Phase 1 達標 1,000 / 7,000 字）。
12. **`PROGRESS.md`** & **`docs/PM_RESEARCH_LOG.md`**：
    - `PROGRESS.md`：L3、L8、L18（現行 `588 字（563 內建+分片 + 25 範例擴充包）` 與完成度百分比）、新增 Milestone 3 Batch 1 驗收勾選紀錄。
    - `docs/PM_RESEARCH_LOG.md`：新增擴充週期紀要，記錄本次 1,000 字達標與下一階段架構演進決策。

---

## 五、遊戲邏輯與分級機制風險稽核報告（+437 字影響評估）

經逐一檢視 [`js/stage1_games.js`](file:///home/antigravity/Labujuice/langugoo-/js/stage1_games.js)、[`js/stage2_flashcards.js`](file:///home/antigravity/Labujuice/langugoo-/js/stage2_flashcards.js)、[`js/stage3_tenses.js`](file:///home/antigravity/Labujuice/langugoo-/js/stage3_tenses.js)、[`js/lobby_and_parent.js`](file:///home/antigravity/Labujuice/langugoo-/js/lobby_and_parent.js) 與 [`js/storage.js`](file:///home/antigravity/Labujuice/langugoo-/js/storage.js)，本次擴充 **不會造成任何程式當機或抽池枯竭**，但盤點出以下 **5 項具體風險與設計因應**：

### 風險 1（中～高｜產品體驗）：分階 60% 解鎖與 850 皇冠 80% 門檻「分母稀釋效應」
- **程式碼位置**：[`js/stage2_flashcards.js:68-109, 543`](file:///home/antigravity/Labujuice/langugoo-/js/stage2_flashcards.js#L68-L109)、[`js/storage.js:11, 528-546`](file:///home/antigravity/Labujuice/langugoo-/js/storage.js#L528-L546)。
- **機制與影響**：`computeTierMastery()` 以「該級已精熟 (`box >= 3`) 字數 ÷ 該級當前總字數」計算百分比。
  - **1,000 字階段影響**：
    - 450 解鎖 600：`ceil(0.6 × 172) = 104` 字 ➔ 升至 **`168` 字**（每日 10 張新卡需多約 1.5–2 週）。
    - 600 解鎖 750：`87` 字 ➔ **`162` 字**。
    - 750 解鎖 850：`72` 字 ➔ **`144` 字**。
    - 850 畢業皇冠（80%）：`88` 字 ➔ **`156` 字**。
  - **已解鎖者保護**：`isTierUnlocked()` 優先檢查 `profile.flashcardProgress.unlockedTiers.includes(t)`，且 `has850Crown` 一旦為 `true` 不會被收回，故**既有已晉級／已獲皇冠的學童不會喪失權限**；但正在 450 衝刺（例：95/172 = 55%）的學童更新後進度條會驟降為 95/280 = 34%，心理挫折感較明顯。
  - **7,000 字長期風險**：當 450 達 1,200 字時，60% 相當於 720 字（每日 10 字需超過 3 個月才能解鎖 600 級），850 達 2,000 字時 80% 相當於 1,600 字，將嚴重拖慢晉級節奏。
- **建議**（後續迭代考量）：於 Batch 2（2,000 字）前將晉級條件調整為「達 60% **或**該級精熟滿 120 字（850 皇冠為達 80% 或精熟滿 160 字）」，並在單一分級內切分「單元勳章（Unit Milestones）」。

### 風險 2（中｜測驗品質）：Stage 2 Box 1/2 同詞性干擾項門檻 `samePosCountInTier >= 4`
- **程式碼位置**：[`js/stage2_flashcards.js:392-405`](file:///home/antigravity/Labujuice/langugoo-/js/stage2_flashcards.js#L392-L405) vs [`js/lobby_and_parent.js:96-125`](file:///home/antigravity/Labujuice/langugoo-/js/lobby_and_parent.js#L96-L125)。
- **機制與影響**：定級測驗在同級同詞性不足 3 個干擾項時，會自動跨相鄰分級尋找同詞性字；但 **Stage 2 單字卡**僅檢查同分級 `samePosCountInTier >= 4`，若某詞性在該分級 `< 4` 字，會立刻退回 `otherCandidates` 混入**跨詞性**干擾項（削弱 POS-Clean 效度）。
- **本規劃已主動緩解**：如第 1.2 節所示，本批次精心配置使 **450（9 詞性全 ≥ 4）、600（9 詞性全 ≥ 5）、750（6 詞性全 ≥ 4）、850（5 詞性全 ≥ 4）** 皆滿足門檻；未來擴充亦須遵循「任一分級若新引入某詞性，單次至少放入 4 字」原則，或將 `stage2_flashcards.js:403` 改為先查相鄰分級同詞性再退回跨詞性。

### 風險 3（中｜文法正確性）：Stage 3 六大時態「有生命主詞」與「狀態動詞未過濾」
- **程式碼位置**：[`js/stage3_tenses.js:13-115, 759-783`](file:///home/antigravity/Labujuice/langugoo-/js/stage3_tenses.js#L13-L115)、[`js/vocab_db.js:173-268`](file:///home/antigravity/Labujuice/langugoo-/js/vocab_db.js#L173-L268)。
- **機制與影響**：
  1. Stage 3 所有題目皆固定由 `I / You / Pip / Bella / Benny / We / They` 擔任主詞，並會隨機進入 `present_continuous` 與 `past_continuous`，系統目前**尚未**過濾不適合進行式的狀態動詞（如既有字庫之 `want`, `need`, `like`, `love`, `believe` 已可能造出 `"Pip is wanting..."`）。
  2. `ADVERB_ONLY_RE`（`vocab_db.js:174`）僅涵蓋 29 個特定副詞，若新動詞 `objects` 使用其外之副詞片語會漏判。
- **本規劃已主動緩解**：本次新增 109 個動詞均已逐一篩選為**可由有生命主詞執行且六大時態通順之動態動詞**（已於設計階段汰換 `absorb`, `affect`, `burn`, `cancel`, `fail`, `forgive` 等易生語意違和之詞）；並建議工程團隊後續為 `stage3_tenses.js` 新增可選欄位 `stative: true` 排除進行式抽題。

### 風險 4（低｜Stage 1 篩選邊界）：字長上限與圖片辨識度
- **程式碼位置**：[`js/stage1_games.js:365`](file:///home/antigravity/Labujuice/langugoo-/js/stage1_games.js#L365)（拼字篩選 `/^[a-zA-Z]{2,10}$/`）、[`js/stage1_games.js:784`](file:///home/antigravity/Labujuice/langugoo-/js/stage1_games.js#L784)（描寫篩選 450 級 `/^[a-zA-Z]{2,4}$/`）、[`js/stage1_games.js:1361-1393`](file:///home/antigravity/Labujuice/langugoo-/js/stage1_games.js#L1361-L1393)（聽句選圖）。
- **分析**：
  - 本批次 450、600、750 三級共 353 字中 **0 字超過 10 字母**，100% 可進入 Stage 1 拼字；850 級僅 3 字超過 10 字母（`electricity`, `temperature`, `immediately`），會被安全過濾，避免 1280×720 字母塊溢出。
  - 450 級新增大量 2–4 字母具體字（`arm, leg, box, cap, cow, pig, zoo, key, buy, cry, cut, get, hop, hug, say, sad, low, wet, hot` 等），反而大幅豐富 Stage 1 描寫題庫。
  - 聽句選圖與記憶翻牌抽取 `maxTier` 全部詞性（含功能詞），因此 450/600 新增的功能詞與副詞須特別用心設計高辨識度的 `emoji + subEmoji + backdrop` 組合（例如 `before` 用 `⏮️ + ⏰`、`after` 用 `⏭️ + ⏰`、`across` 用 `🌉 + 🚶`）。

### 風險 5（低｜歷史資料微瑕備註）：既有字庫跨層重複字 `clean`
- 經腳本掃描全庫，既有資料中 `clean` 同時存在於 `shard_600_life.json`（`w_600_clean`, `verb`）與 `packs/pack_450_animals_nature.json`（`w_450_clean`, `adj`）。因 `vocab_db_tool.mjs:141` 僅檢查同分級不重複（`seenWordsPerTier`），該重複未觸發錯誤，但後續整理範例包時可考慮替換，本批 437 字已確認與其零重疊。

---

## 六、擴展性風險備忘錄（Scalability Risk Memo：1,000 → 7,000 字）

> **僅提供架構分析與建議，本次不實作任何程式碼改動。**

### 6.1 實測位元組密度與打包大小推估

實測現行執行期靜態包（`index.html + css + js + packs + data`）組成：
- **非分片固定基底**：`index.html` (1.5 KB) + `css/` (22.4 KB) + `js/` (491.4 KB，含 `vocab_data.js` 57.6 KB / 136 字) + `packs/` (13.8 KB / 25 字) + `manifest.json` (1.5 KB) = **530.7 KB**。
- **現行 6 分片實測（427 字）**：
  - Pretty-printed JSON：259,372 Bytes = **253.3 KB**，平均 **`607.4 Bytes / 字`**（450 級 566.2 B/字 ～ 850 級 651.7 B/字）。
  - Minified JSON（`JSON.stringify` 無縮排）：209,406 Bytes = **204.5 KB**，平均 **`490.4 Bytes / 字`**（立即節省 **19.3%**）。

| 規模階段 | 執行期字數（內建 136＋分片） | Pretty JSON 總包體 | Minified JSON 總包體 | 相對 `1.5 MB` (1,536 KB) 狀態 |
| :--- | ---: | ---: | ---: | :--- |
| **現行 `v0.7.0`** | 563 字（427 分片） | **783.9 KB** (51.0%) | 735.1 KB (47.9%) | ✅ 安全（餘裕 752 KB） |
| **本批次 `feat/vocab-1000`** | **1,000 字**（864 分片） | **~1,044 KB** (68.0%) | ~946 KB (61.6%) | ✅ 安全（餘裕 ~492 KB） |
| **現行上限臨界點** | **~1,830 字**（Pretty）／ **~2,235 字**（Min） | **1,536 KB** (100%) | 1,536 KB (100%) | ⚠️ **下一批（2,000 字）將直接爆限！** |
| **最終目標 Milestone 3** | **7,000 字**（6,864 分片） | **~4.50 MB** (300%) | **~3.74 MB** (249%) | ❌ 遠超單一 1.5 MB 靜態包限制 |

### 6.2 除檔案大小外的執行期啟動瓶頸
檢查 [`js/vocab_db.js:323-369, 412-454`](file:///home/antigravity/Labujuice/langugoo-/js/vocab_db.js#L323-L369) 發現兩項隱藏瓶頸：
1. **啟動期全量下載**：`app.js:27` 每次開頁皆以 `Promise.allSettled` 同時 `fetch` 全部 `SHARD_URLS`。10 分片（~525 KB）尚可接受，但 7,000 字將拆為 ~35–50 支分片、~4.2 MB 未壓縮 JSON，初次載入行動網路體驗將明顯卡頓。
2. **每次開頁無條件重寫全庫 IndexedDB**：`_syncFromAndToIDB()` 未比對分片 `version` 或 hash，每次重整都對全部單字執行 `wordStore.put(rec)`；在 7,000 字規模下，單一 readwrite transaction 寫入 7,000 筆物件將造成行動端啟動延遲數百毫秒至數秒。

### 6.3 具體架構演進建議（建議於 Batch 2 `1,000 → 2,000` 前實施）
1. **依已解鎖分級按需載入（On-Demand / Tier-Lazy Shards）**：
   - 啟動期僅載入 `builtin`（136 字）＋ `450` 分片 ＋ 當前兒童檔案已解鎖分級（`profile.flashcardProgress.unlockedTiers`）之分片；
   - 當兒童進入定級測驗、達成 60% 晉級解鎖，或家長於後台手動解鎖高分級時，才背景 `fetch` 對應分級分片（並保留 `manifest.json` 記錄全庫總字數與各級字數，讓 Footer 與進度條無需載入全部分片也能準確顯示 `X / 7000`）。
2. **分層打包預算治理（Split Bundle Budget）**：
   - 修改 `scripts/vocab_db_tool.mjs` 與 `tests/unit_tests.mjs` Test #12 的驗證規則：
     - **核心首屏啟動包（`index.html + css + js + 450 core shards`）**：嚴格維持 **`< 1.5 MB`**（保障低階平板與行動網路秒開）。
     - **按需擴充分片（`data/shards/lazy/` 或 `tier >= 600` 分片）**：移出核心 1.5 MB 總和預算，改為驗證「**單一分片 `<= 120 KB`**（壓縮後 `< 35 KB`）」與總計合理上限（如 `< 5 MB`）。
3. **精簡分片序列化格式（`schemaVersion: 2`）＋ IndexedDB 版本跳過快取**：
   - 生產分片採 Minified JSON（立即 `-19%`），並於儲存格式省略為 `null` 之選填欄位（如非動詞不存 `"forms": null`、無夥伴不存 `"buddy": null`）或採用短鍵名／陣列列式格式（由 `VocabDB._ingestPackInMemory` 統一 hydrate 為標準物件），可將單字磁碟體積降至 **~300–350 B/字**（7,000 字總磁碟約 2.3 MB，GitHub Pages Gzip 傳輸僅 ~0.65 MB）。
   - 於 `packs` IndexedDB store 比對 `manifest.json` 的 `version`/`sha256`：若分片版本未變且該分片字數完整，啟動時直接跳過 `fetch` 與 IDB `put()`，啟動時間可壓低至 `< 50 ms`。

---

## 七、1,000 → 7,000 字後續分批擴充路線圖（直達 Milestone 3）

對齊 [`js/vocab_db.js:7-13`](file:///home/antigravity/Labujuice/langugoo-/js/vocab_db.js#L7-L13) 與 [`ROADMAP.md:54`](file:///home/antigravity/Labujuice/langugoo-/ROADMAP.md#L54) 之 Milestone 3 最終目標（`450: 1,200` / `600: 1,300` / `750: 2,000` / `850: 2,000` / `900+: 500` ＝ **7,000 字**），建議分為 **6 個可獨立驗收之增量批次**推進：

| 批次 | 預估目標版本 | 450 新增 (累計) | 600 新增 (累計) | 750 新增 (累計) | 850 新增 (累計) | 900+ 新增 (累計) | 本批新增 | 累計總字數 | 課程重點與必要工程前置 |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **現況基準** | `v0.7.0` | 172 | 145 | 120 | 110 | 16 | — | **563** | 6 分片 + 67 功能詞 + CEFR 對齊完成 |
| **Batch 1（本規劃）** | `v0.8.0` | +108 (**280**) | +125 (**270**) | +120 (**240**) | +84 (**194**) | +0 (**16**) | **+437** | **1,000** | 補足 MOE 國小 300 核心＋國一／會考高頻主幹；現行 `< 1.5 MB` 預算內直接上線 |
| **Batch 2** | `v0.8.5` | +220 (**500**) | +230 (**500**) | +310 (**550**) | +240 (**434**) | +0 (**16**) | **+1,000** | **2,000** | **【工程前置】**落地按需分片載入、分層預算、IDB 版本快取與晉級字數上限；**完整涵蓋 MOE 國中小 1,200 基本字彙＋YLE 全三級** |
| **Batch 3** | `v0.9.0` | +250 (**750**) | +250 (**750**) | +350 (**900**) | +266 (**700**) | +84 (**100**) | **+1,200** | **3,200** | 全面覆蓋 **Cambridge A2 Key (KET)＋國中會考 2,000 進階閱讀字彙**；新增 `stative` 動詞過濾與國中主題單元 |
| **Batch 4** | `v0.9.3` | +250 (**1,000**) | +250 (**1,000**) | +350 (**1,250**) | +350 (**1,050**) | +100 (**200**) | **+1,300** | **4,500** | 拓展 **GEPT 初級完整字表＋跨學科 STEM / 公民素養閱讀詞彙**；啟用 900+ 成人選修商務基礎 |
| **Batch 5** | `v0.9.6` | +200 (**1,200** ✅) | +300 (**1,300** ✅) | +400 (**1,650**) | +450 (**1,500**) | +150 (**350**) | **+1,500** | **6,000** | **450 / 600 兩級達標畢業！** 750 / 850 涵蓋 **B1 Preliminary (PET)＋高中基礎 2,500 字銜接** |
| **Batch 6（終局）** | **`v1.0.0`** | +0 (**1,200** ✅) | +0 (**1,300** ✅) | +350 (**2,000** ✅) | +500 (**2,000** ✅) | +150 (**500** ✅) | **+1,000** | **7,000** 🎉 | **全五級 7,000 字滿貫達標！** 完成 GEPT 中級銜接、高中核心延伸、500 字商務封存庫與 PWA 全離線快取 |

> **分片切分建議（Batch 2 起）**：每支新分片維持 **100–150 字**（Minified 約 50–75 KB），依「分級 × 主題領域」命名（例如 `shard_450_food_kitchen_2.json`、`shard_750_stem_nature.json`、`shard_850_civics_reading.json`），既利於多人協作平行審查，也確保按需下載與 IndexedDB 增量更新維持輕量迅速。
