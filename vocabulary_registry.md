# Langugoo 450–850 分階核心列管單字總冊 (`vocabulary_registry.md`)

> 本文件由 `scripts/vocab_db_tool.mjs` 與資料庫 `VocabDB` 自動同步生成與校驗，嚴格遵守 Master PRD v2.2 第三章四大列管規範。
> **總字庫目標**：`7000 字`（目前已列管：`1025 字` ＝ 內建核心 136 字 ＋ 分片字庫 864 字 ＋ 擴充包 25 字）。

## CEFR / Cambridge YLE / 課綱對齊標準表

| Langugoo 分級 | CEFR 等級 | 劍橋兒童 / 台灣英語檢定對標 | 適齡與課綱階段 | 教學核心重點 | 當前字數 / 目標數 |
| --- | --- | --- | --- | --- | ---: |
| **450 分** | `Pre-A1` | Cambridge YLE Starters | 國小 1–3 年級啟蒙 | 高頻具象名詞、基礎動作、顏色數字與核心功能詞 | 305 / 1200 |
| **600 分** | `A1` | Cambridge YLE Movers | 國小 3–5 年級應用 | 校園生活、天氣交通、情緒感受與連接/介系詞 | 270 / 1300 |
| **750 分** | `A1+ ~ A2` | Cambridge YLE Flyers | 國小高年級～國一銜接 | 探索科學、時間行程、複合句連接詞與多義詞 | 240 / 2000 |
| **850 分** | `A2+ ~ B1 基礎` | 國中會考 / GEPT 初級 | 國小資優～國中進階 | 因果邏輯、品格抽象詞、科學探索與過去完成式 | 194 / 2000 |
| **900+ 分 (Archive)** | `B2 ~ C1` | 成人商務進階 | 國中以上選修封存庫 | 金融法務與商務字彙（兒童模式預設封存） | 16 / 500 |

## 詞性分布統計（POS Coverage）

| 詞性代碼 | 中文詞性 | 已列管字數 |
| --- | --- | ---: |
| `noun` | 名詞 | 417 |
| `verb` | 動詞 | 263 |
| `adj` | 形容詞 | 188 |
| `adv` | 副詞 | 71 |
| `pron` | 代名詞 | 20 |
| `prep` | 介系詞 | 25 |
| `modal` | 情態/助動詞 | 13 |
| `det` | 冠詞/限定詞 | 15 |
| `conj` | 連接詞 | 13 |

## 分階規模與進度總覽

| 分數分級 | 定位 | 當前已列管數 | 最終目標數 | 狀態 |
| --- | --- | ---: | ---: | --- |
| **450 分 (Tier 1)** | 兒童基礎啟航級 Starter | 305 | 1200 | ✅ 預設起點（含核心功能詞與動物自然包） |
| **600 分 (Tier 2)** | 生活應用級 Explorer | 270 | 1300 | ✅ 60% 掌握解鎖（含進階功能詞分片） |
| **750 分 (Tier 3)** | 進階表達級 Builder | 240 | 2000 | ✅ 60% 掌握解鎖 |
| **850 分 (Tier 4)** | 少年英語達人滿級 Champion | 194 | 2000 | ✅ 80% 掌握頒發皇冠 |
| **900+ 分 (Tier 5)** | 成人商務封存庫 Archive | 16 | 500 | 🔒 兒童模式預設封存 |

## 450 分 — 基礎啟航級 (Starter / Pre-A1)（共 305 字）

| 列管編號 (`id`) | 單字 | 詞性 / 音標 | 中文釋義（含多義補充） | 動詞變化 (`base / past / p.p. / V-ing / 3rd`) | Stage 3 受詞片語 (`objects`) | 字義關聯插畫場景 (`illustrationSpec`) | 雙語情境例句 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `w_450_apple` | **apple** | `noun` (名詞) /ˈæp.əl/ | 蘋果 | — | — | [meadow] Pip 與 Bella 在草地一起看紅蘋果 | Pip gives Bella a sweet red apple. — Pip 送給 Bella 一顆香甜的紅蘋果。 |
| `w_450_banana` | **banana** | `noun` (名詞) /bəˈnæn.ə/ | 香蕉 | — | — | [kitchen] Pip 與 Benny 在廚房分享黃色香蕉 | Benny peels a yellow banana for lunch. — Benny 午餐時剝了一根黃色香蕉。 |
| `w_450_cheese` | **cheese** | `noun` (名詞) /tʃiːz/ | 起司 | — | — | [kitchen] Pip 開心地抱著金黃色起司 | Pip loves eating golden cheese every morning. — Pip 每天早上都喜歡吃金黃色的起司。 |
| `w_450_cat` | **cat** | `noun` (名詞) /kæt/ | 貓咪 | — | — | [meadow] 貓咪 Leo 在草地上揮手 | Our orange cat Leo chases a butterfly. — 我們的橘色貓咪 Leo 追著蝴蝶跑。 |
| `w_450_dog` | **dog** | `noun` (名詞) /dɔːɡ/ | 小狗 | — | — | [meadow] 草地上開心地搖尾巴的小狗 | The friendly dog wags its tail happily. — 友善的小狗開心地搖著尾巴。 |
| `w_450_bird` | **bird** | `noun` (名詞) /bɜːrd/ | 小鳥 | — | — | [forest] 小鳥在森林樹梢唱歌 | A little blue bird sings in the tall tree. — 一隻藍色小鳥在高高的樹上唱歌。 |
| `w_450_fish` | **fish** | `noun` (名詞) /fɪʃ/ | 魚 | — | — | [ocean] 藍色海裡吹泡泡的小魚 | The orange fish swims in the clear water. — 橘色的小魚在清澈的水裡游泳。 |
| `w_450_sun` | **sun** | `noun` (名詞) /sʌn/ | 太陽 | — | — | [meadow] 溫暖的太陽照耀著向日葵草地 | The bright sun shines in the blue sky. — 明亮的太陽在藍藍的天空中閃耀。 |
| `w_450_moon` | **moon** | `noun` (名詞) /muːn/ | 月亮 | — | — | [night] Pip 與 Ollie 在星空下看彎彎的月亮 | We see a glowing yellow moon at night. — 我們在夜晚看到一輪發光的黃月亮。 |
| `w_450_water` | **water** | `noun` (名詞) /ˈwɔː.tər/ | 水 | — | — | [kitchen] Pip 倒了一杯清涼的水 | Please drink plenty of fresh water after running. — 跑完步後請多喝新鮮的水。 |
| `w_450_book` | **book** | `noun` (名詞) /bʊk/ | 書本 | — | — | [classroom] Pip 與 Ollie 一起翻開圖畫書 | Amy reads a colorful picture book in class. — Amy 在教室裡讀一本彩色圖畫書。 |
| `w_450_school` | **school** | `noun` (名詞) /skuːl/ | 學校 | — | — | [classroom] Pip 與 Leo 揹書包去學校上學 | Tom walks to school with his friend Leo. — Tom 和好朋友 Leo 一起走路上學。 |
| `w_450_friend` | **friend** | `noun` (名詞) /frend/ | 朋友 | — | — | [meadow] Pip 與兔子 Bella 手牽手成為好朋友 | Bella is my best friend in Langugoo town. — Bella 是我在 Langugoo 小鎮最好的朋友。 |
| `w_450_family` | **family** | `noun` (名詞) /ˈfæm.əl.i/ | 家人 | — | — | [kitchen] 溫馨的家裡大家團聚在一起 | My family eats dinner together every evening. — 我的家人每天晚上一起吃晚餐。 |
| `w_450_happy` | **happy** | `adj` (形容詞) /ˈhæp.i/ | 開心的 | — | — | [meadow] Pip 與 Leo 開懷大笑跳躍 | Sam feels very happy on his birthday! — Sam 在生日這天感到非常開心！ |
| `w_450_big` | **big** | `adj` (形容詞) /bɪɡ/ | 大的 | — | — | [meadow] 大大的大象和小小的 Pip 形成對比 | A big gentle elephant stands beside tiny Pip. — 一隻大大的溫馴大象站在小小的 Pip 旁邊。 |
| `w_450_small` | **small** | `adj` (形容詞) /smɔːl/ | 小的 | — | — | [meadow] 小巧可愛的草莓在 Pip 手裡 | My little sister holds a small strawberry carefully. — 我的小妹妹小心地拿著一顆小草莓。 |
| `w_450_red` | **red** | `adj` (形容詞) /red/ | 紅色的 | — | — | [meadow] 天空中飄著紅色氣球 | Bella holds a bright red balloon. — Bella 拿著一顆鮮豔的紅色氣球。 |
| `w_450_blue` | **blue** | `adj` (形容詞) /bluː/ | 藍色的 | — | — | [ocean] 藍色的海浪與藍色帽子 | He wears his favorite blue baseball cap. — 他戴著他最喜歡的藍色棒球帽。 |
| `w_450_share` | **share** | `verb` (動詞) /ʃer/ | 分享 | share / shared / shared / sharing / shares | a piece of cheese · some fresh apples · colorful toys | [kitchen] Pip 把起司切一半分享給 Benny | Pip and Benny share a yummy piece of cheese. — Pip 和 Benny 一起分享美味的起司。 |
| `w_450_run` | **run** | `verb` (動詞) /rʌn/ | 跑步 | run / ran / run / running / runs | across the green park · around the playground · along the sunny path | [meadow] Pip 在草地上迎風奔跑 | Two friends run across the green park. — 兩個好朋友在綠色公園裡跑步。 |
| `w_450_jump` | **jump** | `verb` (動詞) /dʒʌmp/ | 跳躍 | jump / jumped / jumped / jumping / jumps | over the small puddle · onto the soft mat · into the pile of leaves | [meadow] Pip 學兔子 Bella 向上跳高高 | Bella and Pip jump over the tiny puddle. — Bella 和 Pip 一起跳過小水窪。 |
| `w_450_eat` | **eat** | `verb` (動詞) /iːt/ | 吃 | eat / ate / eaten / eating / eats | warm cheese pizza · fresh fruit salad · sweet red apples | [kitchen] Pip 與 Benny 在餐桌大口吃披薩 | We eat warm cheese pizza in the kitchen. — 我們在廚房吃熱呼呼的起司披薩。 |
| `w_450_drink` | **drink** | `verb` (動詞) /drɪŋk/ | 喝 | drink / drank / drunk / drinking / drinks | a glass of cold milk · fresh apple juice · plenty of clean water | [kitchen] Pip 拿著吸管喝新鮮牛奶 | She drinks a glass of cold milk before bed. — 她睡前會喝一杯冰牛奶。 |
| `w_450_sleep` | **sleep** | `verb` (動詞) /sliːp/ | 睡覺 | sleep / slept / slept / sleeping / sleeps | in a soft bed · under a warm blanket · on a cozy pillow | [night] 月亮出來了，Pip 蓋上棉被睡覺 | The tired kitten sleeps under a soft blanket. — 累壞的小貓在柔軟的毯子下睡覺。 |
| `w_450_read` | **read** | `verb` (動詞) /riːd/ | 閱讀 | read / read / read / reading / reads | a picture book · three short stories · a funny comic | [classroom] Ollie 戴眼鏡陪 Pip 閱讀故事書 | Our teacher reads three short English stories today. — 我們的老師今天讀了三篇簡短的英文故事。 |
| `w_450_write` | **write** | `verb` (動詞) /raɪt/ | 寫字 | write / wrote / written / writing / writes | three new words · a short thank-you note · a neat story | [classroom] Pip 握著鉛筆在筆記本寫下字母 | I write my name neatly in my notebook. — 我整齊地在筆記本上寫下我的名字。 |
| `w_450_play` | **play** | `verb` (動詞) /pleɪ/ | 玩耍<br><small>另義：彈奏（樂器）；戲劇</small> | play / played / played / playing / plays | soccer with friends · a fun board game · music on the drum | [meadow] Pip 和 Leo 在公園踢足球玩耍 | Children play soccer together after school. — 小朋友放學後一起踢足球玩耍。 |
| `w_450_smile` | **smile** | `verb` (動詞) /smaɪl/ | 微笑 | smile / smiled / smiled / smiling / smiles | at the camera · at my friend · happily | [meadow] Pip 對著相機露出甜甜的微笑 | Bella smiles warmly when she sees her friends. — Bella 看到朋友時露出溫暖的微笑。 |
| `w_450_walk` | **walk** | `verb` (動詞) /wɔːk/ | 走路 | walk / walked / walked / walking / walks | along the forest path · to school with friends · around the quiet pond | [forest] Pip 與 Benny 在森林步道散步 | They walk slowly along the sunny forest path. — 他們沿著陽光灑落的森林小徑慢慢散步。 |
| `w_450_bread` | **bread** | `noun` (名詞) /bred/ | 麵包 | — | — | [kitchen] 桌上剛烤好的香噴噴吐司麵包 | Pip puts butter on warm bread for breakfast. — Pip 早餐在熱呼呼的麵包上塗奶油。 |
| `w_450_milk` | **milk** | `noun` (名詞) /mɪlk/ | 牛奶 | — | — | [kitchen] 一杯香濃白牛奶配餅乾 | Leo drinks fresh milk with his morning cookies. — Leo 早上配著餅乾喝新鮮牛奶。 |
| `w_450_egg` | **egg** | `noun` (名詞) /eɡ/ | 雞蛋 | — | — | [kitchen] 籃子裡圓滾滾的白色雞蛋 | Mom cooks a sunny egg in the frying pan. — 媽媽在平底鍋裡煎了一顆太陽蛋。 |
| `w_450_cake` | **cake** | `noun` (名詞) /keɪk/ | 蛋糕 | — | — | [kitchen] 插著蠟燭的草莓奶油蛋糕 | Bella shares a sweet birthday cake with Pip. — Bella 和 Pip 一起分享甜甜的生日蛋糕。 |
| `w_450_rice` | **rice** | `noun` (名詞) /raɪs/ | 米飯 | — | — | [kitchen] 冒著熱氣的白米飯碗 | We eat a warm bowl of rice at dinner. — 我們晚餐吃一碗熱騰騰的白米飯。 |
| `w_450_juice` | **juice** | `noun` (名詞) /dʒuːs/ | 果汁 | — | — | [kitchen] 用吸管喝冰涼的橘子果汁 | This cold orange juice tastes very fresh. — 這杯冰柳橙汁喝起來非常新鮮。 |
| `w_450_cup` | **cup** | `noun` (名詞) /kʌp/ | 杯子 | — | — | [kitchen] 印有小星星圖案的陶瓷杯 | Pip holds a yellow cup with both paws. — Pip 用雙爪捧著一個黃色杯子。 |
| `w_450_spoon` | **spoon** | `noun` (名詞) /spuːn/ | 湯匙 | — | — | [kitchen] 放在玉米濃湯碗旁的銀色湯匙 | Use a clean spoon to eat your warm soup. — 用乾淨的湯匙喝你的熱湯。 |
| `w_450_table` | **table** | `noun` (名詞) /ˈteɪ.bəl/ | 桌子 | — | — | [kitchen] 擺滿水果點心的木頭餐桌 | Fresh apples sit on the round wooden table. — 新鮮蘋果擺在圓圓的木頭桌子上。 |
| `w_450_chair` | **chair** | `noun` (名詞) /tʃer/ | 椅子 | — | — | [classroom] 教室書桌前的可愛小椅子 | Please push your chair under the desk nicely. — 請把你的椅子好好推回書桌底下。 |
| `w_450_bed` | **bed** | `noun` (名詞) /bed/ | 床 | — | — | [night] 鋪著雲朵棉被的舒適小床 | Pip goes to bed at nine o'clock every night. — Pip 每天晚上九點準時上床睡覺。 |
| `w_450_door` | **door** | `noun` (名詞) /dɔːr/ | 門 | — | — | [city] 漆成亮黃色的木頭大門 | Benny knocks politely on the wooden front door. — Benny 有禮貌地輕敲木頭前門。 |
| `w_450_window` | **window** | `noun` (名詞) /ˈwɪn.doʊ/ | 窗戶 | — | — | [meadow] 陽光從敞開的窗戶照進房間 | Look out the window at the sunny garden! — 往窗外看看那座陽光普照的花園！ |
| `w_450_house` | **house** | `noun` (名詞) /haʊs/ | 房子 | — | — | [meadow] 紅色屋頂與煙囪的溫馨小屋 | Pip lives in a cozy house near the park. — Pip 住在公園旁邊一間溫馨的房子裡。 |
| `w_450_room` | **room** | `noun` (名詞) /ruːm/ | 房間 | — | — | [kitchen] 擺滿玩具與故事書的整潔房間 | Leo keeps his room tidy and bright. — Leo 把他的房間整理得整潔又明亮。 |
| `w_450_bag` | **bag** | `noun` (名詞) /bæɡ/ | 袋子；書包 | — | — | [classroom] 裝著課本和蘋果的手提袋 | Bella puts her crayons inside her blue bag. — Bella 把她的蠟筆放進藍色袋子裡。 |
| `w_450_pen` | **pen** | `noun` (名詞) /pen/ | 原子筆；鋼筆 | — | — | [classroom] 桌上的藍色原子筆與筆記紙 | Ollie writes notes with a blue ink pen. — Ollie 用藍墨水筆寫筆記。 |
| `w_450_pencil` | **pencil** | `noun` (名詞) /ˈpen.səl/ | 鉛筆 | — | — | [classroom] 削得尖尖的黃色木頭鉛筆 | Draw a neat circle with your yellow pencil. — 用你的黃色鉛筆畫一個整齊的圓形。 |
| `w_450_paper` | **paper** | `noun` (名詞) /ˈpeɪ.pər/ | 紙張 | — | — | [classroom] 桌上一疊潔白平坦的圖畫紙 | Fold the colored paper to make a small boat. — 把色紙摺起來做成一艘小船。 |
| `w_450_clock` | **clock** | `noun` (名詞) /klɑːk/ | 時鐘 | — | — | [classroom] 掛在教室牆上的大圓時鐘 | The classroom clock shows eight thirty now. — 教室的時鐘現在顯示八點半。 |
| `w_450_hat` | **hat** | `noun` (名詞) /hæt/ | 帽子 | — | — | [meadow] 戴上遮陽草帽去草地野餐 | Grace wears a cute straw hat in the sunshine. — Grace 在陽光下戴著一頂可愛草帽。 |
| `w_450_shoe` | **shoe** | `noun` (名詞) /ʃuː/ | 鞋子 | — | — | [meadow] 綁好鞋帶準備跑步的運動鞋 | Tie each running shoe before the race starts. — 比賽開始前把每隻運動鞋綁好鞋帶。 |
| `w_450_coat` | **coat** | `noun` (名詞) /koʊt/ | 外套；大衣<br><small>另義：（名詞）動物毛皮；（動詞）塗上一層</small> | — | — | [mountain] 下雪天穿上的保暖厚外套 | Put on your warm coat before going outside. — 出門前先穿上你溫暖的外套。 |
| `w_450_shirt` | **shirt** | `noun` (名詞) /ʃɜːrt/ | 襯衫；上衣 | — | — | [city] 疊得整齊的條紋藍上衣 | Leo wears a clean white shirt to school. — Leo 穿著乾淨的白色襯衫去上學。 |
| `w_450_ball` | **ball** | `noun` (名詞) /bɔːl/ | 球 | — | — | [meadow] 草地上彈跳的彩色皮球 | Kick the round ball across the green field. — 把圓球踢過綠色的草地。 |
| `w_450_kite` | **kite** | `noun` (名詞) /kaɪt/ | 風箏 | — | — | [meadow] 乘著微風飄揚的長尾巴風箏 | Noah holds the string of a red paper kite. — Noah 牽著一個紅色紙風箏的線。 |
| `w_450_toy` | **toy** | `noun` (名詞) /tɔɪ/ | 玩具 | — | — | [kitchen] 玩具箱裡的小熊玩偶與積木 | Put every toy back into the wooden box. — 把每一個玩具放回木頭箱子裡。 |
| `w_450_bus` | **bus** | `noun` (名詞) /bʌs/ | 公車；巴士 | — | — | [city] 載小朋友去學校的黃色校車 | The yellow school bus stops at the corner. — 黃色校車停在街角。 |
| `w_450_car` | **car** | `noun` (名詞) /kɑːr/ | 汽車 | — | — | [city] 行駛在陽光街道上的紅色小汽車 | Dad drives a blue car down the quiet street. — 爸爸開著藍色汽車經過安靜的街道。 |
| `w_450_bike` | **bike** | `noun` (名詞) /baɪk/ | 腳踏車 | — | — | [meadow] 鈴鐺響叮噹的兩輪腳踏車 | Max rides his small bike around the park. — Max 騎著他的小腳踏車繞公園一圈。 |
| `w_450_boat` | **boat** | `noun` (名詞) /boʊt/ | 小船 | — | — | [ocean] 在平靜藍色湖面滑行的小木船 | Benny rows a wooden boat across the lake. — Benny 划著木頭小船渡過湖面。 |
| `w_450_ship` | **ship** | `noun` (名詞) /ʃɪp/ | 大船；輪船 | — | — | [ocean] 乘風破浪航向大海的白色大船 | A giant white ship sails across the deep sea. — 一艘巨大的白色輪船航行在大海上。 |
| `w_450_park` | **park** | `noun` (名詞) /pɑːrk/ | 公園<br><small>另義：（動詞）停車</small> | — | — | [meadow] 有溜滑梯與大樹的快樂公園 | Friends meet at the sunny park after lunch. — 朋友們午餐後在陽光公園見面。 |
| `w_450_garden` | **garden** | `noun` (名詞) /ˈɡɑːr.dən/ | 花園；菜園 | — | — | [meadow] 種滿鬱金香與小番茄的美麗花園 | Bella waters bright tulips in her garden. — Bella 在她的花園裡幫鮮豔的鬱金香澆水。 |
| `w_450_hand` | **hand** | `noun` (名詞) /hænd/ | 手 | — | — | [classroom] 熱情舉手打招呼的小手掌 | Raise your hand when you know the answer. — 當你知道答案時請舉手。 |
| `w_450_foot` | **foot** | `noun` (名詞) /fʊt/ | 腳 | — | — | [meadow] 踩在軟綿綿草地上的可愛小腳丫 | Pip taps one foot to the happy music. — Pip 隨著快樂的音樂輕輕踏著腳。 |
| `w_450_eye` | **eye** | `noun` (名詞) /aɪ/ | 眼睛 | — | — | [meadow] 閃閃發亮仔細觀察世界的大眼睛 | Ollie winks one big eye with a smile. — Ollie 微笑著眨了眨一隻大眼睛。 |
| `w_450_ear` | **ear** | `noun` (名詞) /ɪr/ | 耳朵 | — | — | [meadow] 豎起長長耳朵仔細聽聲音的 Bella | Bella lifts each long ear to hear the bird. — Bella 豎起長耳朵聽小鳥唱歌。 |
| `w_450_nose` | **nose** | `noun` (名詞) /noʊz/ | 鼻子 | — | — | [meadow] 用粉紅小鼻子聞花朵香味 | Pip wiggles his little pink nose near cheese. — Pip 靠近起司時會動動他的粉紅小鼻子。 |
| `w_450_mouth` | **mouth** | `noun` (名詞) /maʊθ/ | 嘴巴 | — | — | [kitchen] 張開嘴巴準備吃甜美草莓 | Open your mouth wide at the friendly dentist. — 在親切的牙醫那裡把嘴巴張大大。 |
| `w_450_face` | **face** | `noun` (名詞) /feɪs/ | 臉龐 | — | — | [kitchen] 早上洗完臉清爽亮晶晶的笑臉 | Wash your face with cool water every morning. — 每天早上用清涼的水洗臉。 |
| `w_450_head` | **head** | `noun` (名詞) /hed/ | 頭 | — | — | [meadow] 戴著棒球帽點頭說好的小頭 | Pip nods his head to say yes. — Pip 點點頭表示同意。 |
| `w_450_boy` | **boy** | `noun` (名詞) /bɔɪ/ | 男孩 | — | — | [classroom] 揹書包開朗揮手的小男孩 | The cheerful boy waves to his teacher. — 這位開朗的小男孩向老師揮手。 |
| `w_450_girl` | **girl** | `noun` (名詞) /ɡɜːrl/ | 女孩 | — | — | [meadow] 拿著彩色畫筆微笑的小女孩 | The little girl paints a sunny rainbow. — 小女孩畫了一道陽光彩虹。 |
| `w_450_baby` | **baby** | `noun` (名詞) /ˈbeɪ.bi/ | 嬰兒；小寶寶 | — | — | [kitchen] 在搖籃裡咯咯笑的可愛小寶寶 | The cute baby giggles at the red rattle. — 可愛的小寶寶看著紅色搖鈴咯咯笑。 |
| `w_450_open` | **open** | `verb` (動詞) /ˈoʊ.pən/ | 打開 | open / opened / opened / opening / opens | the picture book · the wooden door · a gift box | [classroom] 打開魔法故事書準備閱讀 | Pip opens the colorful storybook on his desk. — Pip 打開書桌上的彩色故事書。 |
| `w_450_close` | **close** | `verb` (動詞) /kloʊz/ | 關上<br><small>另義：（形容詞）親近的；接近的</small> | close / closed / closed / closing / closes | the classroom window · the heavy door · the wooden box | [kitchen] 輕輕關上木門與窗戶 | Please close the window when the wind blows. — 起風時請把窗戶關起來。 |
| `w_450_sit` | **sit** | `verb` (動詞) /sɪt/ | 坐下 | sit / sat / sat / sitting / sits | on the soft mat · on a wooden chair · under the green tree | [classroom] 端正坐在小椅子上專心聽課 | Students sit quietly on the soft reading mat. — 學生們安靜地坐在柔軟的閱讀墊上。 |
| `w_450_stand` | **stand** | `verb` (動詞) /stænd/ | 站立 | stand / stood / stood / standing / stands | in a neat line · near the front door · beside best friends | [classroom] 挺直身體排成整齊的隊伍 | We stand in a neat line before lunch. — 午餐前我們站成一排整齊的隊伍。 |
| `w_450_look` | **look** | `verb` (動詞) /lʊk/ | 看 | look / looked / looked / looking / looks | at the bright rainbow · at the picture book · out the window | [meadow] 抬頭專注看著天空美麗彩虹 | Look at the bright rainbow above the hill! — 看看山丘上方那道明亮的彩虹！ |
| `w_450_listen` | **listen** | `verb` (動詞) /ˈlɪs.ən/ | 聆聽 | listen / listened / listened / listening / listens | to the music · to the teacher · carefully | [classroom] 專心聆聽音樂與故事 | Emma listens carefully to the cheerful English song. — Emma 專心聆聽這首輕快的英文歌。 |
| `w_450_talk` | **talk** | `verb` (動詞) /tɔːk/ | 說話；聊天 | talk / talked / talked / talking / talks | with my friend · about the story · softly | [meadow] Pip 與 Bella 在草地開心聊天 | Friends talk happily together during snack time. — 朋友們在點心時間開心地聊天。 |
| `w_450_speak` | **speak** | `verb` (動詞) /spiːk/ | 說；講 | speak / spoke / spoken / speaking / speaks | English clearly · to my friend · loudly in class | [classroom] 拿著麥克風清楚說出英文單字 | Lucy speaks clear English words with Ollie. — Lucy 和 Ollie 一起說出清晰的英文單字。 |
| `w_450_love` | **love** | `verb` (動詞) /lʌv/ | 喜愛；愛 | love / loved / loved / loving / loves | sweet red apples · my dear family · bedtime storybooks | [meadow] 冒出粉紅愛心的溫暖擁抱 | We love reading bedtime stories with our family. — 我們喜歡和家人一起讀睡前故事。 |
| `w_450_like` | **like** | `verb` (動詞) /laɪk/ | 喜歡 | like / liked / liked / liking / likes | sweet strawberries · playing soccer · sunny spring days | [kitchen] 比出大拇指表示超喜歡這份點心 | Benny likes sweet red strawberries very much. — Benny 非常喜歡香甜的紅草莓。 |
| `w_450_want` | **want** | `verb` (動詞) /wɑːnt/ | 想要 | want / wanted / wanted / wanting / wants | a warm cheese sandwich · a new picture book · a blue balloon | [kitchen] 眼睛閃閃發光看著想吃的杯子蛋糕 | Sam wants a yummy cheese sandwich for lunch. — Sam 午餐想要吃一份美味的起司三明治。 |
| `w_450_need` | **need** | `verb` (動詞) /niːd/ | 需要 | need / needed / needed / needing / needs | fresh clean water · a yellow umbrella · a sharp pencil | [meadow] 下雨天出門需要一把黃雨傘 | You need a yellow umbrella in the heavy rain. — 在大雨中你需要一把黃色雨傘。 |
| `w_450_give` | **give** | `verb` (動詞) /ɡɪv/ | 給予 | give / gave / given / giving / gives | a gift to my friend · a warm hug to Mom · fresh apples to Benny | [meadow] 雙手遞上小禮物送給好朋友 | Leo gives Bella a bright pink flower. — Leo 送給 Bella 一朵鮮豔的粉紅花。 |
| `w_450_take` | **take** | `verb` (動詞) /teɪk/ | 拿；帶走 | take / took / taken / taking / takes | a small water bottle · a colorful notebook · one sweet cookie | [classroom] 出門前拿好水壺放進書包 | Remember to take your water bottle to class. — 記得把你的水壺帶去教室。 |
| `w_450_make` | **make** | `verb` (動詞) /meɪk/ | 製作；做 | make / made / made / making / makes | a paper airplane · sweet fruit salad · a birthday card | [classroom] 用色紙和剪刀做一張手工卡片 | Bella makes a colorful birthday card for Leo. — Bella 做了一張彩色生日卡片給 Leo。 |
| `w_450_come` | **come** | `verb` (動詞) /kʌm/ | 來 | come / came / come / coming / comes | to the sunny park · home safely · into the classroom | [meadow] 揮手邀請朋友一起來公園玩 | Please come to our picnic on Sunday! — 星期天請來參加我們的野餐吧！ |
| `w_450_go` | **go** | `verb` (動詞) /ɡoʊ/ | 去；走 | go / went / gone / going / goes | to the school library · on a nature walk · to the green park | [city] 揹著背包踏出門準備出發去學校 | Two sisters go to the library together. — 兩姊妹一起去圖書館。 |
| `w_450_see` | **see** | `verb` (動詞) /siː/ | 看見 | see / saw / seen / seeing / sees | a bright yellow moon · two cute ducks · colorful butterflies | [night] 抬頭仰望夜空看見閃亮星星 | We see bright silver stars in the night sky. — 我們在夜空中看見閃亮的銀色星星。 |
| `w_450_hear` | **hear** | `verb` (動詞) /hɪr/ | 聽見 | hear / heard / heard / hearing / hears | a happy bird song · the gentle rain · the school bell | [forest] 在森林裡聽見小鳥清脆的叫聲 | Can you hear the little bird singing outside? — 你聽得見外面小鳥在唱歌嗎？ |
| `w_450_stop` | **stop** | `verb` (動詞) /stɑːp/ | 停止 | stop / stopped / stopped / stopping / stops | at the red light · near the big tree · to look both ways | [city] 紅燈亮起乖乖停在斑馬線前 | Cars stop safely at the bright red light. — 汽車在亮起紅燈時安全停下來。 |
| `w_450_start` | **start** | `verb` (動詞) /stɑːrt/ | 開始 | start / started / started / starting / starts | the spelling game · the art project · morning class on time | [classroom] 揮下起跑旗準備開始新遊戲 | Let's start our fun English game right now! — 我們現在就開始好玩的英文遊戲吧！ |
| `w_450_wait` | **wait** | `verb` (動詞) /weɪt/ | 等待 | wait / waited / waited / waiting / waits | at the bus stop · for best friends · patiently in line | [city] 在公車站牌下有耐心地排隊等候 | Benny waits patiently at the school bus stop. — Benny 有耐心地在校車站等待。 |
| `w_450_find` | **find** | `verb` (動詞) /faɪnd/ | 找到 | find / found / found / finding / finds | a shiny gold coin · the missing pencil · a pretty sea shell | [ocean] 在沙灘上驚喜找到閃亮貝殼 | Bella finds a pretty pink shell on the beach. — Bella 在沙灘上找到一個漂亮的粉紅貝殼。 |
| `w_450_keep` | **keep** | `verb` (動詞) /kiːp/ | 保持；保存 | keep / kept / kept / keeping / keeps | the classroom tidy · my desk neat · shiny stickers safe | [classroom] 把心愛的貼紙好好收在寶盒裡 | Amy keeps her gold stickers in a safe box. — Amy 把她的金色貼紙好好保存在盒子裡。 |
| `w_450_put` | **put** | `verb` (動詞) /pʊt/ | 放；擺放 | put / put / put / putting / puts | books on the shelf · toys in the basket · a warm hat on | [classroom] 把讀完的故事書放回書架上 | Put your picture books back on the shelf. — 把你的圖畫書放回書架上。 |
| `w_450_show` | **show** | `verb` (動詞) /ʃoʊ/ | 展示；給看<br><small>另義：（名詞）表演；節目</small> | show / showed / shown / showing / shows | a colorful drawing · the new toy car · a friendly smile | [classroom] 開心地向全班展示自己的畫作 | Leo shows his rainbow painting to the class. — Leo 向全班展示他的彩虹畫作。 |
| `w_450_clap` | **clap** | `verb` (動詞) /klæp/ | 拍手 | clap / clapped / clapped / clapping / claps | my hands happily · to the happy beat · for my friends | [classroom] 大家一起開心拍手歡呼 | Everyone claps happily after the puppet show. — 木偶劇結束後大家都開心地拍手。 |
| `w_450_good` | **good** | `adj` (形容詞) /ɡʊd/ | 好的；棒的 | — | — | [classroom] 考卷拿到大金星的優異表現 | Pip did a very good job on his spelling quiz! — Pip 在拼字小考表現得非常棒！ |
| `w_450_bad` | **bad** | `adj` (形容詞) /bæd/ | 壞的；糟糕的 | — | — | [city] 突然下大雨打亂野餐的糟糕天氣 | That bad storm kept us inside all afternoon. — 那場糟糕的暴風雨讓我們整個下午都待在室內。 |
| `w_450_new` | **new** | `adj` (形容詞) /nuː/ | 新的 | — | — | [classroom] 亮晶晶的全新彩色背包 | Bella has a shiny new backpack for school. — Bella 有一個閃亮的新書包去上學。 |
| `w_450_old` | **old** | `adj` (形容詞) /oʊld/ | 老的；舊的 | — | — | [forest] 森林裡長滿青苔的古老大樹 | Ollie lives in an old oak tree in the woods. — Ollie 住在樹林裡一棵老橡樹上。 |
| `w_450_hot` | **hot** | `adj` (形容詞) /hɑːt/ | 熱的；炎熱的 | — | — | [kitchen] 剛端上桌冒出白煙的熱湯 | Wait a minute before drinking the hot soup. — 喝熱湯之前先等一下喔。 |
| `w_450_cold` | **cold** | `adj` (形容詞) /koʊld/ | 冷的；冰涼的 | — | — | [mountain] 雪花飄落讓人直打哆嗦的寒冷冬天 | Wear gloves when the winter wind feels cold. — 冬天風覺得冷的時候要戴上手套。 |
| `w_450_tall` | **tall** | `adj` (形容詞) /tɔːl/ | 高的 | — | — | [meadow] 脖子長長、站得比樹還高的長頸鹿 | A tall giraffe eats leaves from the high branch. — 高高的長頸鹿吃著高枝上的樹葉。 |
| `w_450_short` | **short** | `adj` (形容詞) /ʃɔːrt/ | 短的；矮的 | — | — | [classroom] 畫了好多次變短短的小鉛筆 | Pip reads a short story before taking a nap. — Pip 午睡前讀一篇短短的故事。 |
| `w_450_long` | **long** | `adj` (形容詞) /lɔːŋ/ | 長的 | — | — | [meadow] 一條色彩繽紛的長圍巾 | Benny knits a long striped scarf for winter. — Benny 為冬天織了一條長長的條紋圍巾。 |
| `w_450_round` | **round** | `adj` (形容詞) /raʊnd/ | 圓的 | — | — | [night] 像大盤子一樣又大又圓的滿月 | The full moon looks big and round tonight. — 今晚的滿月看起來又大又圓。 |
| `w_450_soft` | **soft** | `adj` (形容詞) /sɔːft/ | 柔軟的 | — | — | [night] 像雲朵一樣柔軟蓬鬆的枕頭 | Leo rests his head on a soft white pillow. — Leo 把頭靠在柔軟的白色枕頭上。 |
| `w_450_hard` | **hard** | `adj` (形容詞) /hɑːrd/ | 堅硬的；困難的<br><small>另義：（副詞）努力地；用力地</small> | — | — | [mountain] 山坡上一塊堅硬的大石頭 | A turtle wears a hard shell on its back. — 烏龜背上背著一個堅硬的殼。 |
| `w_450_loud` | **loud** | `adj` (形容詞) /laʊd/ | 大聲的 | — | — | [meadow] 咚咚咚敲出響亮鼓聲的大鼓 | The big drum makes a loud boom in the parade. — 大鼓在遊行中發出響亮的咚咚聲。 |
| `w_450_kind` | **kind** | `adj` (形容詞) /kaɪnd/ | 親切的；善良的<br><small>另義：（名詞）種類</small> | — | — | [meadow] 善良地把雨傘分給淋雨的小鳥 | Benny is always kind to little forest animals. — Benny 對森林裡的小動物總是很親切。 |
| `w_450_nice` | **nice** | `adj` (形容詞) /naɪs/ | 美好的；友善的 | — | — | [meadow] 微風徐徐令人心情愉快的晴朗天氣 | What a nice sunny morning for a picnic! — 多麼適合野餐的美好晴朗早晨啊！ |
| `w_450_fun` | **fun** | `adj` (形容詞) /fʌn/ | 有趣的；好玩的 | — | — | [meadow] 彩色氣球與旋轉木馬的好玩遊樂園 | Playing word games with friends is super fun! — 和朋友一起玩單字遊戲超級好玩！ |
| `w_450_green` | **green** | `adj` (形容詞) /ɡriːn/ | 綠色的 | — | — | [forest] 森林裡一片翠綠的幸運草地 | Three green leaves grow on the tiny sprout. — 小嫩芽上長出三片綠色的葉子。 |
| `w_450_pink` | **pink** | `adj` (形容詞) /pɪŋk/ | 粉紅色的 | — | — | [meadow] 春天盛開的粉紅色櫻花花瓣 | Bella wears a pretty pink ribbon on her ear. — Bella 在耳朵上戴著一條漂亮的粉紅緞帶。 |
| `w_450_white` | **white** | `adj` (形容詞) /waɪt/ | 白色的 | — | — | [meadow] 藍天上純淨潔白的雲朵與小羊 | Fluffy white clouds float slowly in the sky. — 蓬鬆的白雲在天空中慢慢飄動。 |
| `w_450_black` | **black** | `adj` (形容詞) /blæk/ | 黑色的 | — | — | [night] 閃亮夜空與魔術師的黑禮帽 | The little puppy has one black spot on its ear. — 這隻小狗耳朵上有一塊黑色斑點。 |
| `w_450_now` | **now** | `adv` (副詞) /naʊ/ | 現在 | — | — | [classroom] 指針正指著此刻現在的鐘面 | It is time to eat lunch right now. — 現在正是吃午餐的時候了。 |
| `w_450_today` | **today** | `adv` (副詞) /təˈdeɪ/ | 今天 | — | — | [meadow] 日曆上圈出太陽閃耀的今天 | We have a fun music class today! — 我們今天有一堂好玩的音樂課！ |
| `w_450_here` | **here** | `adv` (副詞) /hɪr/ | 在這裡 | — | — | [meadow] Bella 指著身旁的草地說就在這裡 | Come sit right here beside me on the grass. — 來坐在我旁邊這裡的草地上吧。 |
| `w_450_there` | **there** | `adv` (副詞) /ðer/ | 在那裡 | — | — | [forest] 指著遠方樹梢上那隻藍小鳥 | Look over there near the tall pine tree! — 看那邊靠近高大松樹的地方！ |
| `w_450_well` | **well** | `adv` (副詞) /wel/ | 很好地；熟練地<br><small>另義：（名詞）水井；（形容詞）健康的</small> | — | — | [classroom] 彈吉他彈得非常棒拿到好評 | Leo plays his new guitar very well. — Leo 的新吉他彈得非常好。 |
| `w_450_very` | **very** | `adv` (副詞) /ˈver.i/ | 非常 | — | — | [meadow] 豎起大拇指表示超級無敵滿意 | This golden cheese tastes very delicious! — 這塊金黃色起司吃起來非常美味！ |
| `w_450_soon` | **soon** | `adv` (副詞) /suːn/ | 很快地；不久 | — | — | [kitchen] 烤箱計時器叮咚響餅乾很快烤好 | Our warm cookies will be ready very soon. — 我們熱呼呼的餅乾很快就要烤好了。 |
| `w_450_again` | **again** | `adv` (副詞) /əˈɡen/ | 再一次 | — | — | [meadow] 好玩到想再玩一次的循環箭頭 | That story was great, please read it again! — 那個故事太棒了，請再讀一次吧！ |
| `w_450_i` | **I** | `pron` (代名詞) /aɪ/ | 我（主格） | — | — | [meadow] Pip 舉起小手指向自己微笑介紹：我叫 Pip | I like eating sweet apples with my friends. — 我喜歡和朋友一起吃香甜的蘋果。 |
| `w_450_you` | **you** | `pron` (代名詞) /juː/ | 你；你們 | — | — | [classroom] Pip 微笑伸手指向對面的你打招呼 | You draw very colorful rainbows in art class! — 你在美勞課畫出非常繽紛的彩虹！ |
| `w_450_he` | **he** | `pron` (代名詞) /hiː/ | 他（主格） | — | — | [meadow] 指向正在草地上快樂踢足球的男孩 Leo | Leo loves soccer, and he runs very fast. — Leo 喜歡踢足球，而且他跑得非常快。 |
| `w_450_she` | **she** | `pron` (代名詞) /ʃiː/ | 她（主格） | — | — | [meadow] 指向正在花園裡開心澆花的女孩 Bella | Bella has a garden, and she waters flowers daily. — Bella 有一座花園，而且她每天都會澆花。 |
| `w_450_it` | **it** | `pron` (代名詞) /ɪt/ | 它；牠 | — | — | [kitchen] 指著桌上一塊香噴噴的金黃起司說：它真美味 | Look at this golden cheese; it smells wonderful! — 看看這塊金黃起司；它聞起來真香！ |
| `w_450_we` | **we** | `pron` (代名詞) /wiː/ | 我們（主格） | — | — | [meadow] Pip、Bella 與 Benny 肩並肩圈在一起代表我們 | We read fun English storybooks together every morning. — 我們每天早上一起讀好玩的英文故事書。 |
| `w_450_they` | **they** | `pron` (代名詞) /ðeɪ/ | 他們；牠們 | — | — | [ocean] 遠遠指著池塘裡排隊游泳的三隻小鴨：牠們 | Three yellow ducks swim together, and they look happy. — 三隻小黃鴨一起游泳，牠們看起來好開心。 |
| `w_450_me` | **me** | `pron` (代名詞) /miː/ | 我（受格） | — | — | [kitchen] Benny 把一顆紅蘋果遞給張開雙手接住的我 | Please pass the red pencil to me. — 請把那枝紅色鉛筆遞給我。 |
| `w_450_my` | **my** | `det` (冠詞/限定詞) /maɪ/ | 我的 | — | — | [classroom] 小老鼠雙手抱緊寫著自己名字的專屬書包：我的 | I put my blue notebook inside the yellow bag. — 我把我的藍色筆記本放進黃色書包裡。 |
| `w_450_your` | **your** | `det` (冠詞/限定詞) /jʊr/ | 你的；你們的 | — | — | [meadow] 把掉在地上的藍帽子拿起來遞還給：你的帽子 | Remember to wear your warm coat today! — 今天記得穿上你的溫暖外套喔！ |
| `w_450_our` | **our** | `det` (冠詞/限定詞) /ˈaʊ.ər/ | 我們的 | — | — | [classroom] 全班同學一起指著共同佈置的教室：我們的教室 | Our classroom looks very bright and tidy. — 我們的教室看起來非常明亮又整潔。 |
| `w_450_this` | **this** | `pron` (代名詞) /ðɪs/ | 這；這個（近處）<br><small>另義：這（限定詞，接單數名詞）</small> | — | — | [kitchen] 小手點點面前盤子裡近在眼前的紅草莓：這個 | This sweet strawberry in my hand is super fresh! — 我手裡的這顆甜草莓超級新鮮！ |
| `w_450_that` | **that** | `pron` (代名詞) /ðæt/ | 那；那個（遠處）<br><small>另義：那（限定詞，接單數名詞）</small> | — | — | [night] 伸長手臂指著遠遠掛在夜空中的明亮星星：那個 | Look up at that bright yellow moon in the sky! — 抬頭看天空中那輪明亮的黃月亮！ |
| `w_450_what` | **what** | `pron` (代名詞) /wʌt/ | 什麼 | — | — | [classroom] 好奇看著打上蝴蝶結的神祕禮物盒：裡面是什麼？ | What is inside that colorful birthday box? — 那個彩色生日盒子裡面是什麼？ |
| `w_450_where` | **where** | `adv` (副詞) /wer/ | 在哪裡 | — | — | [meadow] 展開地圖問號閃爍尋找寶藏地點：在哪裡？ | Where did my cute orange cat hide its ball? — 我的可愛橘貓把它的球藏在哪裡呢？ |
| `w_450_when` | **when** | `adv` (副詞) /wen/ | 什麼時候<br><small>另義：當……的時候（連接詞）</small> | — | — | [classroom] 圓圓大時鐘旁飄著問號氣泡：什麼時候開始？ | When does our morning music class start today? — 今天早上的音樂課什麼時候開始？ |
| `w_450_who` | **who** | `pron` (代名詞) /huː/ | 誰 | — | — | [city] 門外傳來敲門聲，Bella 好奇問：是誰在敲門？ | Who is knocking politely on the classroom door? — 是誰正在有禮貌地敲教室的門？ |
| `w_450_why` | **why** | `adv` (副詞) /waɪ/ | 為什麼 | — | — | [forest] 看著雨後彩虹托著下巴思考原因：為什麼會出現彩虹？ | Why do colorful rainbows appear after summer rain? — 為什麼夏天雨後會出現彩色彩虹？ |
| `w_450_how` | **how** | `adv` (副詞) /haʊ/ | 如何；怎樣<br><small>另義：多麼（接形容詞/副詞，如 how tall）</small> | — | — | [kitchen] 看著步驟圖解動腦思索方法：要怎麼做呢？ | How do birds fly high above green trees? — 小鳥是如何飛到綠樹高處上空的？ |
| `w_450_in` | **in** | `prep` (介系詞) /ɪn/ | 在……裡面 | — | — | [kitchen] 橘貓 Leo 整個身體乖乖窩進紙箱裡面：in the box | The playful kitten hides in a big paper box. — 愛玩的小貓躲在一個大紙箱裡面。 |
| `w_450_on` | **on** | `prep` (介系詞) /ɑːn/ | 在……上面（接觸表面） | — | — | [kitchen] 亮紅色的蘋果穩穩放在木頭桌面上：on the table | Two fresh red apples sit on the round table. — 兩顆新鮮的紅蘋果放在圓桌上面。 |
| `w_450_under` | **under** | `prep` (介系詞) /ˈʌn.dər/ | 在……下面 | — | — | [meadow] 小熊 Benny 舒服地坐在大樹樹蔭下面休息：under the tree | A little brown bear sleeps under the tall tree. — 一隻棕色小熊在大樹下面睡覺。 |
| `w_450_near` | **near** | `prep` (介系詞) /nɪr/ | 在……附近 | — | — | [meadow] 溫馨小屋就蓋在綠意盎然的公園旁邊附近 | My grandma lives in a cozy house near the park. — 我奶奶住在公園附近一間溫馨的房子裡。 |
| `w_450_with` | **with** | `prep` (介系詞) /wɪð/ | 和……一起；用（工具） | — | — | [meadow] Pip 與好朋友 Bella 手牽手走在一起：with a friend | I like walking to school with my best friend. — 我喜歡和最好的朋友一起走路上學。 |
| `w_450_for` | **for** | `prep` (介系詞) /fɔːr/ | 為了；給<br><small>另義：持續（一段時間）；代表</small> | — | — | [kitchen] 蛋糕上插著愛心卡片寫著「給親愛的朋友」 | Mom baked a sweet banana cake for my birthday. — 媽媽為我的生日烤了一個香甜的香蕉蛋糕。 |
| `w_450_to` | **to** | `prep` (介系詞) /tuː/ | 朝向；去；給<br><small>另義：（不定詞標記，接原形動詞）</small> | — | — | [city] 指標箭頭一路指向前方的快樂學校：walk to school | Tom rides a yellow bus to school every morning. — Tom 每天早上搭黃色校車去學校。 |
| `w_450_at` | **at** | `prep` (介系詞) /æt/ | 在（特定地點／時刻） | — | — | [city] 圖釘精準定點在公車站牌與八點鐘位置 | We meet at the sunny bus stop at eight. — 我們八點鐘在陽光公車站會合。 |
| `w_450_a` | **a** | `det` (冠詞/限定詞) /ə/ | 一個（接子音開頭名詞） | — | — | [meadow] 草地上出現一隻可愛的小狗（dog 是子音開頭配 a） | A cute puppy wags its short tail happily. — 一隻可愛的小狗開心地搖著短尾巴。 |
| `w_450_an` | **an** | `det` (冠詞/限定詞) /æn/ | 一個（接母音開頭名詞） | — | — | [kitchen] 一顆又紅又大的蘋果（apple 是母音開頭要配 an） | Mia eats an orange and an apple after lunch. — Mia 午餐後吃了一顆柳橙和一顆蘋果。 |
| `w_450_the` | **the** | `det` (冠詞/限定詞) /ðə/ | 這；那（特定指定對象） | — | — | [night] 聚光燈照著獨一無二的太陽與指定那輪明月 | The bright sun warms the green meadow every day. — 明亮的太陽每天溫暖著這片綠色草地。 |
| `w_450_some` | **some** | `det` (冠詞/限定詞) /sʌm/ | 一些 | — | — | [kitchen] 點心盤上放著幾顆葡萄和一些切好的起司塊 | Would you like some fresh milk and warm bread? — 你想要喝一些新鮮牛奶和吃熱麵包嗎？ |
| `w_450_every` | **every** | `det` (冠詞/限定詞) /ˈev.ri/ | 每一個 | — | — | [classroom] 一整排學生桌上每一張都貼上金星星：每一個人 | Every student in class gets a shiny gold star! — 班上的每一位學生都拿到一顆閃亮金星星！ |
| `w_450_am` | **am** | `modal` (情態/助動詞) /æm/ | 是（專用主詞 I） | — | — | [meadow] 寫著 I 與 am 的兩塊拼圖完美卡在一起微笑 | I am very happy to play with you today! — 我今天非常開心能和你一起玩！ |
| `w_450_is` | **is** | `modal` (情態/助動詞) /ɪz/ | 是（單數現在式） | — | — | [classroom] 單數主詞（he/she/it）牽起 is 的積木連線 | Ollie is a wise owl who loves good books. — Ollie 是一隻喜歡好書的聰明貓頭鷹。 |
| `w_450_are` | **are** | `modal` (情態/助動詞) /ɑːr/ | 是（你／複數現在式） | — | — | [meadow] 兩位好朋友 we / they 一起亮出 are 的團隊積木 | We are good friends in sunny Langugoo town. — 我們在陽光普照的 Langugoo 小鎮是好朋友。 |
| `w_450_do` | **do** | `modal` (情態/助動詞) /duː/ | 做；助動詞（I/you/複數） | — | — | [classroom] 舉手提問與動手完成的雙功能小引擎 | Do you like sweet bananas or red apples? — 你喜歡甜香蕉還是紅蘋果呢？ |
| `w_450_does` | **does** | `modal` (情態/助動詞) /dʌz/ | 做；助動詞（第三人稱單數） | — | — | [kitchen] 幫單數主詞 he / she / Benny 提出疑問的小幫手 | Does Benny eat warm bread every morning? — Benny 每天早上都吃熱麵包嗎？ |
| `w_450_can` | **can** | `modal` (情態/助動詞) /kæn/ | 能夠；可以<br><small>另義：（名詞）罐頭；鋁罐</small> | — | — | [meadow] 兔子 Bella 充滿自信跳過高欄杆：I can jump! | A little green frog can jump very high! — 一隻綠色小青蛙能夠跳得非常高！ |
| `w_450_will` | **will** | `modal` (情態/助動詞) /wɪl/ | 將會；將要<br><small>另義：（名詞）意志；決心</small> | — | — | [night] 指向明日日曆與未來火箭：我們將會出發！ | Our class will visit the sunny park tomorrow. — 我們班明天將會去參觀陽光公園。 |
| `w_450_and` | **and** | `conj` (連接詞) /ænd/ | 和；而且 | — | — | [kitchen] 把紅蘋果與黃香蕉用金色扣環連在一起 | Sam has a red hat and a blue bag. — Sam 有一頂紅帽子和一個藍書包。 |
| `w_450_but` | **but** | `conj` (連接詞) /bʌt/ | 但是；可是 | — | — | [meadow] 烏龜雖小但很勇敢，轉折箭頭呈現對比 | The turtle is small, but it swims very well. — 這隻烏龜很小，但是牠游泳游得非常好。 |
| `w_450_or` | **or** | `conj` (連接詞) /ɔːr/ | 或者；還是 | — | — | [kitchen] 岔路兩邊分別放著牛奶和果汁讓大家二選一 | Would you like cold milk or orange juice? — 你想要冰牛奶還是柳橙汁呢？ |
| `w_450_mother` | **mother** | `noun` (名詞) /ˈmʌð.ər/ | 媽媽；母親 | — | — | [kitchen] 溫柔微笑的媽媽在廚房準備點心 | My mother makes warm soup for lunch. — 我媽媽午餐煮了熱騰騰的湯。 |
| `w_450_father` | **father** | `noun` (名詞) /ˈfɑː.ðər/ | 爸爸；父親 | — | — | [meadow] 爸爸陪著孩子在草地上開心玩球 | My father reads stories with me every night. — 我爸爸每天晚上都陪我一起讀故事書。 |
| `w_450_sister` | **sister** | `noun` (名詞) /ˈsɪs.tər/ | 姊姊；妹妹 | — | — | [classroom] 戴著可愛髮夾的姊妹一起畫圖 | Bella helps her little sister draw stars. — Bella 幫她的小妹妹一起畫星星。 |
| `w_450_brother` | **brother** | `noun` (名詞) /ˈbrʌð.ər/ | 哥哥；弟弟 | — | — | [city] 兄弟倆在公園旁的道路騎腳踏車 | Leo plays catch with his older brother. — Leo 和他的哥哥一起玩接球。 |
| `w_450_grandma` | **grandma** | `noun` (名詞) /ˈɡræn.mɑː/ | 奶奶；外婆 | — | — | [kitchen] 和藹的奶奶端出剛烤好的香脆餅乾 | Pip gives Grandma a sweet birthday hug. — Pip 給奶奶一個甜甜的生日擁抱。 |
| `w_450_grandpa` | **grandpa** | `noun` (名詞) /ˈɡræn.pɑː/ | 爺爺；外公 | — | — | [meadow] 戴著眼鏡的爺爺在花園裡照顧向日葵 | Grandpa waters the tall flowers every morning. — 爺爺每天早上都會幫高高的花澆水。 |
| `w_450_teacher` | **teacher** | `noun` (名詞) /ˈtiː.tʃər/ | 老師；教師 | — | — | [classroom] 親切的老師站在黑板前面快樂教課 | Our teacher smiles at the whole class. — 我們的老師對著全班同學微笑。 |
| `w_450_student` | **student** | `noun` (名詞) /ˈstuː.dənt/ | 學生 | — | — | [classroom] 揹著書包的學生在教室裡認真舉手 | Every student listens to the morning story. — 每位學生都專心聽早上的故事。 |
| `w_450_arm` | **arm** | `noun` (名詞) /ɑːrm/ | 手臂 | — | — | [meadow] Benny 開心舉起自己的手臂做伸展運動 | Benny lifts his strong arm up high. — Benny 把他結實的手臂高高舉起來。 |
| `w_450_leg` | **leg** | `noun` (名詞) /leɡ/ | 腿；小腿 | — | — | [meadow] 穿上運動鞋在草地上邁開雙腿跑步 | Pip stands on one leg like a bird. — Pip 像小鳥一樣用單腳站著。 |
| `w_450_hair` | **hair** | `noun` (名詞) /her/ | 頭髮；毛髮 | — | — | [city] 用小梳子整理整齊柔順的頭髮 | Bella brushes her long brown hair nicely. — Bella 把她長長的棕色頭髮梳得很整齊。 |
| `w_450_tooth` | **tooth** | `noun` (名詞) /tuːθ/ | 牙齒 | — | — | [kitchen] 亮晶晶的白色牙齒旁邊放著牙刷 | Pip has a loose baby tooth today. — Pip 今天有一顆搖晃的乳牙。 |
| `w_450_finger` | **finger** | `noun` (名詞) /ˈfɪŋ.ɡər/ | 手指 | — | — | [classroom] 伸出手指開心數著數字一二三 | Ollie points one finger at the picture. — Ollie 伸出一根手指指著這張圖畫。 |
| `w_450_neck` | **neck** | `noun` (名詞) /nek/ | 脖子；頸部 | — | — | [forest] 圍著溫暖圍巾並伸長脖子看樹葉 | The giraffe has a very long neck. — 長頸鹿有一條非常長的脖子。 |
| `w_450_orange` | **orange** | `noun` (名詞) /ˈɔːr.ɪndʒ/ | 柳橙；橘子<br><small>另義：（形容詞）橘色的</small> | — | — | [kitchen] 桌上擺著一顆多汁飽滿的柳橙 | Pip peels a juicy orange for lunch. — Pip 午餐剝了一顆多汁的柳橙。 |
| `w_450_grape` | **grape** | `noun` (名詞) /ɡreɪp/ | 葡萄 | — | — | [meadow] 一串紫紅色的圓潤香甜葡萄 | Pip eats a sweet purple grape after lunch. — Pip 午餐後吃一顆甜甜的紫葡萄。 |
| `w_450_pear` | **pear** | `noun` (名詞) /per/ | 梨子；西洋梨 | — | — | [kitchen] 綠色葉子襯托著一顆清甜的水梨 | Mom cuts a fresh green pear for me. — 媽媽為我切一顆新鮮的綠梨子。 |
| `w_450_soup` | **soup** | `noun` (名詞) /suːp/ | 湯；濃湯 | — | — | [kitchen] 冒著白色熱氣的香濃蔬菜玉米湯 | We eat hot corn soup at dinner. — 我們晚餐喝熱呼呼的玉米濃湯。 |
| `w_450_candy` | **candy** | `noun` (名詞) /ˈkæn.di/ | 糖果 | — | — | [city] 五彩繽紛的閃亮包裝水果糖果 | Bella shares one sweet candy with Pip. — Bella 和 Pip 分享一顆甜甜的糖果。 |
| `w_450_tea` | **tea** | `noun` (名詞) /tiː/ | 茶；茶水 | — | — | [kitchen] 溫熱茶杯散發淡淡清香與白煙 | Grandpa drinks warm green tea with honey. — 爺爺喝加了蜂蜜的溫熱綠茶。 |
| `w_450_desk` | **desk** | `noun` (名詞) /desk/ | 書桌；課桌 | — | — | [classroom] 放著鉛筆盒與課本的整齊木書桌 | Leo keeps his wooden desk very neat. — Leo 把他的木頭書桌保持得很整潔。 |
| `w_450_sofa` | **sofa** | `noun` (名詞) /ˈsoʊ.fə/ | 沙發 | — | — | [night] 客廳裡放著抱枕的軟綿綿長沙發 | The sleepy cat rests on the sofa. — 想睡覺的小貓正在沙發上休息。 |
| `w_450_lamp` | **lamp** | `noun` (名詞) /læmp/ | 檯燈；燈具 | — | — | [night] 夜晚書桌上散發溫暖黃光的小檯燈 | Turn on the bright lamp to read. — 打開明亮的檯燈來看書吧。 |
| `w_450_bowl` | **bowl** | `noun` (名詞) /boʊl/ | 碗 | — | — | [kitchen] 裝滿白飯和熱湯的圓圓陶瓷碗 | Pip eats fresh fruit from a bowl. — Pip 從碗裡吃著新鮮水果。 |
| `w_450_plate` | **plate** | `noun` (名詞) /pleɪt/ | 盤子 | — | — | [kitchen] 擺著一塊草莓蛋糕的乾淨白盤子 | Put the warm pancake on the plate. — 把熱騰騰的鬆餅放到盤子上。 |
| `w_450_fork` | **fork** | `noun` (名詞) /fɔːrk/ | 叉子 | — | — | [kitchen] 放在沙拉旁邊閃閃發亮的銀叉子 | Leo eats sweet cake with a fork. — Leo 用叉子吃甜甜的蛋糕。 |
| `w_450_box` | **box** | `noun` (名詞) /bɑːks/ | 盒子；箱子<br><small>另義：（動詞）裝箱；拳擊</small> | — | — | [city] 綁著可愛緞帶的棕色紙箱子 | A cute puppy hides inside the box. — 一隻可愛的小狗躲在箱子裡面。 |
| `w_450_eraser` | **eraser** | `noun` (名詞) /ɪˈreɪ.sər/ | 橡皮擦 | — | — | [classroom] 躺在筆記本旁邊的白白粉粉橡皮擦 | I lend my pink eraser to Leo. — 我把我的粉紅色橡皮擦借給 Leo。 |
| `w_450_ruler` | **ruler** | `noun` (名詞) /ˈruː.lər/ | 尺；直尺<br><small>另義：（名詞）統治者</small> | — | — | [classroom] 畫在白紙上量長度的黃色直尺 | Pip draws straight lines with a ruler. — Pip 用直尺畫出筆直的線條。 |
| `w_450_crayon` | **crayon** | `noun` (名詞) /ˈkreɪ.ɑːn/ | 蠟筆 | — | — | [classroom] 一排用來畫彩色彩虹的紅藍黃蠟筆 | Bella colors a flower with her crayon. — Bella 用她的蠟筆幫花朵塗上顏色。 |
| `w_450_bell` | **bell** | `noun` (名詞) /bel/ | 鈴；鐘 | — | — | [classroom] 叮噹作響的金黃色校園上下課鐘聲 | The school bell rings at eight every morning. — 學校的鐘聲每天早上八點準時響起。 |
| `w_450_class` | **class** | `noun` (名詞) /klæs/ | 課程；課堂<br><small>另義：（名詞）班級；等級</small> | — | — | [classroom] 同學們圍坐一起快樂上英語課 | Our English class starts after morning snack. — 我們的英文課在早點心之後開始。 |
| `w_450_sock` | **sock** | `noun` (名詞) /sɑːk/ | 襪子 | — | — | [night] 印有條紋圖案的柔軟保暖小襪子 | Pip finds a sock under the bed. — Pip 在床底下找到一隻襪子。 |
| `w_450_dress` | **dress** | `noun` (名詞) /dres/ | 洋裝；連身裙<br><small>另義：（動詞）穿衣；打扮</small> | — | — | [meadow] 隨風輕輕飄揚的粉紅碎花小洋裝 | Bella wears a pretty yellow dress on Sundays. — Bella 星期天都會穿漂亮的黃色洋裝。 |
| `w_450_skirt` | **skirt** | `noun` (名詞) /skɜːrt/ | 裙子 | — | — | [city] 可愛的紅色百褶裙搭配白色襯衫 | Her red skirt spins around very nicely. — 她的紅色裙子轉起來非常好看。 |
| `w_450_cap` | **cap** | `noun` (名詞) /kæp/ | 鴨舌帽；棒球帽<br><small>另義：（名詞）瓶蓋；上限</small> | — | — | [meadow] 大太陽底下遮陽用的藍色棒球帽 | Leo puts on his favorite blue cap. — Leo 戴上他最喜歡的藍色棒球帽。 |
| `w_450_cow` | **cow** | `noun` (名詞) /kaʊ/ | 乳牛；母牛 | — | — | [meadow] 黑白花紋的乳牛在綠油油草地吃草 | A cow eats grass on the farm. — 一隻乳牛在農場裡吃青草。 |
| `w_450_pig` | **pig** | `noun` (名詞) /pɪɡ/ | 豬 | — | — | [meadow] 圓滾滾的粉紅小豬開心地搖著尾巴 | The little pink pig loves playing outside. — 這隻粉紅色小豬喜歡在外面玩耍。 |
| `w_450_sheep` | **sheep** | `noun` (名詞) /ʃiːp/ | 綿羊 | — | — | [mountain] 像白雲一樣毛茸茸的可愛山坡綿羊 | One fluffy white sheep jumps over the fence. — 一隻毛茸茸的白綿羊跳過了柵欄。 |
| `w_450_horse` | **horse** | `noun` (名詞) /hɔːrs/ | 馬 | — | — | [meadow] 棕色的俊馬在遼闊的草原奔跑 | The brown horse runs across the field. — 那匹棕色的馬跑過寬闊的田野。 |
| `w_450_monkey` | **monkey** | `noun` (名詞) /ˈmʌŋ.ki/ | 猴子 | — | — | [forest] 調皮的小猴子掛在樹枝上吃著香蕉 | A funny monkey climbs the tall tree. — 一隻逗趣的猴子爬上了高高的大樹。 |
| `w_450_lion` | **lion** | `noun` (名詞) /ˈlaɪ.ən/ | 獅子 | — | — | [mountain] 威風凜凜的金色大獅子坐在陽光下 | The big lion sleeps under a tree. — 那隻大獅子在大樹底下安心睡覺。 |
| `w_450_farm` | **farm** | `noun` (名詞) /fɑːrm/ | 農場 | — | — | [meadow] 有著紅色穀倉和綠色田野的快樂農場 | We visit a sunny farm every summer. — 我們每年夏天都會去陽光普照的農場。 |
| `w_450_zoo` | **zoo** | `noun` (名詞) /zuː/ | 動物園 | — | — | [forest] 有大象、長頸鹿與許多動物的熱鬧動物園 | Children see cute pandas at the zoo. — 小朋友們在動物園看見可愛的貓熊。 |
| `w_450_doll` | **doll** | `noun` (名詞) /dɑːl/ | 洋娃娃；玩偶 | — | — | [night] 穿著可愛藍色裙子的微笑布娃娃 | She hugs her soft little doll tightly. — 她緊緊抱著她柔軟的小洋娃娃。 |
| `w_450_key` | **key** | `noun` (名詞) /kiː/ | 鑰匙<br><small>另義：（名詞）琴鍵；關鍵</small> | — | — | [city] 能打開木頭大門的閃亮金色鑰匙 | Dad opens the door with a key. — 爸爸用一把鑰匙把門打開。 |
| `w_450_buy` | **buy** | `verb` (動詞) /baɪ/ | 購買；買 | buy / bought / bought / buying / buys | a red apple · a new pencil box · two fresh oranges | [city] 推著購物車在商店裡挑選新鮮水果 | Mom buys sweet bananas at the store. — 媽媽在商店買了甜甜的香蕉。 |
| `w_450_call` | **call** | `verb` (動詞) /kɔːl/ | 打電話；呼喚<br><small>另義：（名詞）通話；稱呼</small> | call / called / called / calling / calls | the kind grandma · the smiling teacher · a good friend | [city] 拿著電話開心打給奶奶問好 | Pip calls Grandma after school every day. — Pip 每天放學後都會打電話給奶奶。 |
| `w_450_cry` | **cry** | `verb` (動詞) /kraɪ/ | 哭泣；流淚<br><small>另義：（動詞）大喊</small> | cry / cried / cried / crying / cries | in the soft bed · beside the window · near the front door | [night] 掉下兩滴小眼淚等待爸爸媽媽安慰 | The little baby cries for warm milk. — 小寶寶哭著想要喝溫熱的牛奶。 |
| `w_450_cut` | **cut** | `verb` (動詞) /kʌt/ | 剪；切<br><small>另義：（名詞）傷口；剪裁</small> | cut / cut / cut / cutting / cuts | the pink paper · a sweet red apple · the yellow ribbon | [classroom] 拿著安全剪刀細心剪下彩色色紙 | Bella cuts pink paper into little hearts. — Bella 把粉紅色色紙剪成小愛心。 |
| `w_450_drop` | **drop** | `verb` (動詞) /drɑːp/ | 掉落；放下<br><small>另義：（名詞）水滴；下降</small> | drop / dropped / dropped / dropping / drops | the yellow crayon · a shiny coin · the small rubber ball | [classroom] 手裡的蠟筆不小心輕輕掉到地上 | Benny drops his blue pencil by mistake. — Benny 不小心把他的藍鉛筆掉在地上了。 |
| `w_450_fall` | **fall** | `verb` (動詞) /fɔːl/ | 跌倒；落下<br><small>另義：（名詞）秋天；跌落</small> | fall / fell / fallen / falling / falls | on the soft grass · into the pile of leaves · near the playground slide | [forest] 秋天的橘紅楓葉一片片飄落草地 | Orange leaves fall gently from the tree. — 橘色的樹葉從大樹上輕輕飄落。 |
| `w_450_feel` | **feel** | `verb` (動詞) /fiːl/ | 感覺；觸摸<br><small>另義：（動詞）觸摸起來</small> | feel / felt / felt / feeling / feels | the soft blanket · the cool wind · the warm teacup | [meadow] 張開雙手感受微風輕輕吹過臉龐 | We feel the cool wind outside today. — 我們今天在外面感覺到涼涼的微風。 |
| `w_450_get` | **get** | `verb` (動詞) /ɡet/ | 得到；拿取<br><small>另義：（動詞）變得；到達</small> | get / got / gotten / getting / gets | a shiny gold star · a glass of water · a fun picture book | [classroom] 開心地從老師手中接到閃亮金星貼紙 | Leo gets a star from his teacher. — Leo 從他的老師那裡得到一顆星星。 |
| `w_450_hold` | **hold** | `verb` (動詞) /hoʊld/ | 握住；拿著<br><small>另義：（動詞）舉辦；容納</small> | hold / held / held / holding / holds | a warm teacup · the colorful umbrella · a little storybook | [meadow] 雙手穩穩握住一顆漂浮的紅氣球 | Benny holds a red balloon very carefully. — Benny 非常小心地握著一顆紅氣球。 |
| `w_450_hop` | **hop** | `verb` (動詞) /hɑːp/ | 單腳跳；蹦跳 | hop / hopped / hopped / hopping / hops | on the green grass · across the stepping stones · around the sunny yard | [meadow] 小白兔開心地在草地上一下一下蹦跳 | The happy bunny hops across the grass. — 快樂的小兔子在草地上蹦蹦跳跳。 |
| `w_450_hug` | **hug** | `verb` (動詞) /hʌɡ/ | 擁抱；抱緊<br><small>另義：（名詞）擁抱</small> | hug / hugged / hugged / hugging / hugs | the soft teddy bear · the smiling grandma · a cute fluffy puppy | [night] 張開雙臂給毛茸茸玩具熊一個大擁抱 | Bella hugs her soft teddy bear warmly. — Bella 溫暖地抱住她軟綿綿的泰迪熊。 |
| `w_450_kick` | **kick** | `verb` (動詞) /kɪk/ | 踢 | kick / kicked / kicked / kicking / kicks | the black soccer ball · the bright beach ball · a small plastic ball | [meadow] 在綠油油的球場上用力踢出足球 | Leo kicks the ball into the goal. — Leo 把足球踢進了球門裡。 |
| `w_450_meet` | **meet** | `verb` (動詞) /miːt/ | 遇見；見面<br><small>另義：（動詞）集合；滿足</small> | meet / met / met / meeting / meets | a new classmate · the friendly librarian · the smiling teacher | [city] 兩個好朋友微笑揮手在街道相遇 | We meet friends at the sunny park. — 我們在陽光普照的公園和朋友見面。 |
| `w_450_move` | **move** | `verb` (動詞) /muːv/ | 移動；搬動<br><small>另義：（動詞）搬家；感動</small> | move / moved / moved / moving / moves | the wooden chair · a small cardboard box · the heavy flower pot | [classroom] 把裝滿書本的箱子從左邊移到右邊 | Pip moves a chair near the desk. — Pip 把小椅子移到書桌旁邊。 |
| `w_450_pass` | **pass** | `verb` (動詞) /pæs/ | 傳遞；傳球<br><small>另義：（動詞）經過；及格</small> | pass / passed / passed / passing / passes | the orange basketball · the blue crayon box · a clean white plate | [meadow] 在操場上把籃球準確傳給隊友 | Leo passes the ball to his teammate. — Leo 把球傳給他的隊友。 |
| `w_450_pull` | **pull** | `verb` (動詞) /pʊl/ | 拉；拖 | pull / pulled / pulled / pulling / pulls | the red toy wagon · the wooden drawer · the heavy suitcase | [meadow] 握著繩子開心地拉著裝滿玩具的小車 | Benny pulls his red toy wagon uphill. — Benny 把他的紅色玩具拉車往坡上拉。 |
| `w_450_push` | **push** | `verb` (動詞) /pʊʃ/ | 推；按 | push / pushed / pushed / pushing / pushes | the big wooden door · the playground swing · the yellow shopping cart | [city] 在超市裡雙手推著裝滿蔬果的推車 | Dad pushes the shopping cart very slowly. — 爸爸非常緩慢地推著購物推車。 |
| `w_450_ride` | **ride** | `verb` (動詞) /raɪd/ | 騎；搭乘<br><small>另義：（名詞）騎乘；遊樂設施</small> | ride / rode / ridden / riding / rides | a bright blue bike · the gentle brown horse · the morning school bus | [city] 戴著安全帽開心地騎著腳踏車前進 | Leo rides his bike in the park. — Leo 在公園裡騎他的腳踏車。 |
| `w_450_ring` | **ring** | `verb` (動詞) /rɪŋ/ | 響起；按鈴<br><small>另義：（名詞）戒指；圓環</small> | ring / rang / rung / ringing / rings | the golden school bell · the shiny bike bell · the front doorbell | [classroom] 輕輕按響櫃台上清脆響亮的小銅鈴 | Pip rings the shiny little bike bell. — Pip 按響了閃亮的小腳踏車鈴鐺。 |
| `w_450_say` | **say** | `verb` (動詞) /seɪ/ | 說出；講出 | say / said / said / saying / says | a polite thank you · the cheerful morning greeting · a funny magic word | [classroom] 對話框裡飄出親切微笑的問候語 | We always say hello to our teacher. — 我們總是會向老師說哈囉。 |
| `w_450_sell` | **sell** | `verb` (動詞) /sel/ | 販賣；出售 | sell / sold / sold / selling / sells | fresh sweet oranges · cups of cold lemonade · colorful handmade cards | [city] 小店舖裡整齊擺放著待售的新鮮水果 | That friendly shop sells fresh red apples. — 那間親切的商店販賣新鮮紅蘋果。 |
| `w_450_shake` | **shake** | `verb` (動詞) /ʃeɪk/ | 搖晃；搖動<br><small>另義：（動詞）握手；發抖</small> | shake / shook / shaken / shaking / shakes | the juice bottle · the colorful rattle toy · the cold milk carton | [kitchen] 飲用前先把果汁紙盒輕輕搖一搖 | Pip shakes the juice bottle before drinking. — Pip 在喝之前會先搖一搖果汁瓶。 |
| `w_450_shout` | **shout** | `verb` (動詞) /ʃaʊt/ | 大喊；呼喊 | shout / shouted / shouted / shouting / shouts | on the sunny playground · across the green field · toward the smiling team | [meadow] 拿著加油大聲公在操場上開心呼喊 | The children shout happily during the game. — 孩子們在比賽期間開心地大聲喊叫。 |
| `w_450_tell` | **tell** | `verb` (動詞) /tel/ | 告訴；敘述<br><small>另義：（動詞）分辨；講故事</small> | tell / told / told / telling / tells | a funny bedtime story · the exciting park news · a cute animal joke | [night] 貓頭鷹坐在樹枝上生動地講床邊故事 | Ollie tells a fun story every night. — Ollie 每天晚上都會說一個好玩的故事。 |
| `w_450_throw` | **throw** | `verb` (動詞) /θroʊ/ | 丟；投擲 | throw / threw / thrown / throwing / throws | the soft yellow ball · a white paper plane · the blue plastic ring | [meadow] 在草地上把紙飛機和軟球高高丟出去 | Pip throws the soft ball to Leo. — Pip 把軟球丟給 Leo。 |
| `w_450_touch` | **touch** | `verb` (動詞) /tʌtʃ/ | 觸碰；摸<br><small>另義：（動詞）感動</small> | touch / touched / touched / touching / touches | the soft rabbit ears · the smooth wooden table · a cool green leaf | [forest] 伸出手指輕輕摸著翠綠色的樹葉 | Bella touches the soft flower petal gently. — Bella 輕輕地觸碰柔軟的花瓣。 |
| `w_450_watch` | **watch** | `verb` (動詞) /wɑːtʃ/ | 觀看；注視<br><small>另義：（名詞）手錶</small> | watch / watched / watched / watching / watches | the cute cartoon movie · the bright night stars · the little swimming fish | [ocean] 睜大眼睛專心看著在水裡游動的小魚 | We watch the colorful fish swim around. — 我們看著五彩繽紛的魚兒游來游去。 |
| `w_450_angry` | **angry** | `adj` (形容詞) /ˈæŋ.ɡri/ | 生氣的；憤怒的 | — | — | [city] 皺著眉頭鼓起臉頰表現有點生氣 | Take a deep breath if you feel angry. — 覺得生氣的時候先做個深呼吸。 |
| `w_450_brown` | **brown** | `adj` (形容詞) /braʊn/ | 棕色的；咖啡色的 | — | — | [forest] 森林裡一隻毛茸茸的棕色泰迪小熊 | Benny carries a warm brown teddy bear. — Benny 抱著一隻溫暖的棕色泰迪熊。 |
| `w_450_dirty` | **dirty** | `adj` (形容詞) /ˈdɜːr.ti/ | 髒的；弄髒的 | — | — | [meadow] 踩到泥巴變得髒髒的小運動鞋需要清洗 | Wash your dirty shoes after the game. — 比賽結束後把你髒掉的鞋子洗乾淨。 |
| `w_450_easy` | **easy** | `adj` (形容詞) /ˈiː.zi/ | 容易的；簡單的 | — | — | [classroom] 很快寫完簡單的數學加法題露出微笑 | This fun math game is very easy. — 這個好玩的數學遊戲非常容易。 |
| `w_450_fine` | **fine** | `adj` (形容詞) /faɪn/ | 晴朗的；良好的<br><small>另義：（名詞）罰款；（形容詞）細緻的</small> | — | — | [meadow] 藍天白雲的好天氣令人心情很棒 | It is a fine sunny day today. — 今天是一個晴朗的好天氣。 |
| `w_450_free` | **free** | `adj` (形容詞) /friː/ | 免費的<br><small>另義：（形容詞）有空的；自由的</small> | — | — | [city] 活動現場發送免費的可愛彩色貼紙 | We get a free sticker at school. — 我們在學校可以得到一張免費貼紙。 |
| `w_450_glad` | **glad** | `adj` (形容詞) /ɡlæd/ | 高興的；欣喜的 | — | — | [meadow] 見到好朋友而開心地張開雙手微笑 | I am so glad to see you. — 我好高興見到你。 |
| `w_450_gray` | **gray** | `adj` (形容詞) /ɡreɪ/ | 灰色的 | — | — | [mountain] 灰色的雲朵輕輕飄在灰色石頭上方 | A cute gray mouse likes yellow cheese. — 一隻可愛的灰色小老鼠喜歡黃起司。 |
| `w_450_great` | **great** | `adj` (形容詞) /ɡreɪt/ | 很棒的；絕佳的<br><small>另義：（形容詞）偉大的；巨大的</small> | — | — | [classroom] 比出大大的讚並閃耀著金色小星星 | You did a great job on your art! — 你的美勞作品做得非常棒！ |
| `w_450_high` | **high** | `adj` (形容詞) /haɪ/ | 高處的；高聳的 | — | — | [mountain] 白雲環繞的高聳山峰與飛翔的小鳥 | We climb up a high green hill. — 我們爬上一座高高的綠山丘。 |
| `w_450_late` | **late** | `adj` (形容詞) /leɪt/ | 遲到的；晚的 | — | — | [city] 看著手上的鬧鐘快步小跑怕上學遲到 | Hurry up, or we will be late! — 快一點，不然我們就要遲到了！ |
| `w_450_light` | **light** | `adj` (形容詞) /laɪt/ | 輕的；淺色的<br><small>另義：（名詞）光線；（動詞）點亮</small> | — | — | [meadow] 一片輕飄飄的白色羽毛隨微風飄浮 | The soft white feather is very light. — 這片柔軟的白羽毛非常輕。 |
| `w_450_little` | **little** | `adj` (形容詞) /ˈlɪt.əl/ | 小巧的；年幼的<br><small>另義：（限定詞）少許的</small> | — | — | [forest] 剛破殼而出又小巧又可愛的黃色小雞 | A little bird sings in the tree. — 一隻小巧的小鳥在樹上唱歌。 |
| `w_450_low` | **low** | `adj` (形容詞) /loʊ/ | 低的；矮小的 | — | — | [meadow] 適合小朋友坐著看書的矮矮小板凳 | Pip sits on a low wooden bench. — Pip 坐在低低的木頭長椅上。 |
| `w_450_purple` | **purple** | `adj` (形容詞) /ˈpɜːr.pəl/ | 紫色的 | — | — | [meadow] 花園裡綻放著美麗的紫色薰衣草花朵 | Bella has a shiny new purple backpack. — Bella 有一個亮晶晶的新紫色書包。 |
| `w_450_sad` | **sad** | `adj` (形容詞) /sæd/ | 難過的；傷心的 | — | — | [night] 窗外下著小雨令人心情有點難過 | Pip feels sad when the balloon pops. — 氣球破掉時 Pip 覺得好難過。 |
| `w_450_sick` | **sick** | `adj` (形容詞) /sɪk/ | 生病的；不舒服的 | — | — | [night] 蓋著棉被在家休息喝溫水養病 | Drink warm water when you feel sick. — 覺得生病不舒服時要多喝溫開水。 |
| `w_450_slow` | **slow** | `adj` (形容詞) /sloʊ/ | 慢的；緩慢的 | — | — | [forest] 背著小殼在葉子上慢慢爬行的蝸牛 | The cute little snail is very slow. — 這隻可愛的小蝸牛非常慢。 |
| `w_450_strong` | **strong** | `adj` (形容詞) /strɔːŋ/ | 強壯的；有力的<br><small>另義：（形容詞）堅固的；濃烈的</small> | — | — | [mountain] 天天運動的小朋友身體變得結實強壯 | Eating healthy food makes us very strong. — 吃健康的食物讓我們變得非常強壯。 |
| `w_450_thick` | **thick** | `adj` (形容詞) /θɪk/ | 厚的；濃密的 | — | — | [classroom] 書桌上擺著一本非常厚實的字典 | Ollie opens a thick blue dictionary. — Ollie 打開一本厚厚的藍字典。 |
| `w_450_wet` | **wet** | `adj` (形容詞) /wet/ | 濕的；潮濕的 | — | — | [ocean] 被小水滴噴得濕答答的彩色雨傘 | My red jacket is wet from rain. — 我的紅色外套被雨淋濕了。 |
| `w_450_young` | **young** | `adj` (形容詞) /jʌŋ/ | 年輕的；年幼的 | — | — | [meadow] 一株剛冒出綠芽的小幼苗象徵年輕活力 | Our young teacher smiles at us every morning. — 我們年輕的老師每天早上都對我們微笑。 |
| `w_450_also` | **also** | `adv` (副詞) /ˈɔːl.soʊ/ | 也；而且（放句中） | — | — | [kitchen] 吃完蘋果之外也想再吃一顆甜草莓 | Pip likes apples and also loves pears. — Pip 喜歡蘋果，也同樣喜歡梨子。 |
| `w_450_away` | **away** | `adv` (副詞) /əˈweɪ/ | 離開；遠離 | — | — | [ocean] 紙船順著微風慢慢漂向遠方的海面 | The little bird flies away over the hill. — 那隻小鳥飛越山丘遠去了。 |
| `w_450_back` | **back** | `adv` (副詞) /bæk/ | 回來；向後<br><small>另義：（名詞）背部；後面</small> | — | — | [city] 放學後開心地沿著彎箭頭走回家 | We walk back home after soccer practice. — 我們在足球練習後走路回家。 |
| `w_450_down` | **down** | `adv` (副詞) /daʊn/ | 向下；在下面 | — | — | [mountain] 順著彩色溜滑梯開心地一路往下滑 | Please sit down on the soft chair. — 請坐在柔軟的椅子上。 |
| `w_450_just` | **just** | `adv` (副詞) /dʒʌst/ | 剛才；剛剛<br><small>另義：（副詞）只是；剛好</small> | — | — | [kitchen] 餅乾才剛從烤箱端出來還冒著熱氣 | Benny just finished his warm morning milk. — Benny 剛剛才喝完他溫熱的早安牛奶。 |
| `w_450_then` | **then** | `adv` (副詞) /ðen/ | 然後；接著<br><small>另義：（副詞）那時候</small> | — | — | [classroom] 先完成第一步作業接著開心地閱讀 | Wash your hands, and then eat lunch. — 先洗洗手，然後再吃午餐。 |
| `w_450_too` | **too** | `adv` (副詞) /tuː/ | 也；亦（放句尾）<br><small>另義：（副詞）太；過度</small> | — | — | [meadow] 兩位好朋友同時舉手說我也喜歡唱歌 | I like sweet ice cream too! — 我也喜歡吃甜甜的冰淇淋！ |
| `w_450_up` | **up** | `adv` (副詞) /ʌp/ | 向上；在上面 | — | — | [mountain] 彩色熱氣球朝著藍天白雲往上升高 | Stand up and wave your hands high! — 站起來並高高揮動你的雙手！ |
| `w_450_after` | **after** | `prep` (介系詞) /ˈæf.tər/ | 在……之後<br><small>另義：（連接詞）在……之後</small> | — | — | [classroom] 時鐘指針走過一點代表在午休之後 | We play outside after our music class. — 我們在音樂課之後到外面玩耍。 |
| `w_450_before` | **before** | `prep` (介系詞) /bɪˈfɔːr/ | 在……之前<br><small>另義：（連接詞）在……之前</small> | — | — | [kitchen] 開動吃飯之前要先用肥皂把手洗淨 | Pip washes his paws before dinner. — Pip 在吃晚餐之前先洗洗小爪子。 |
| `w_450_many` | **many** | `det` (冠詞/限定詞) /ˈmen.i/ | 許多的（接複數名詞） | — | — | [meadow] 花園裡開滿數不清的五顏六色小花朵 | Many stars shine in the night sky. — 許多明亮的星星在夜空中閃耀。 |
| `w_450_other` | **other** | `det` (冠詞/限定詞) /ˈʌð.ər/ | 其他的；另外的 | — | — | [city] 找到左腳鞋子後再把另一隻找出來 | Where is my other red soccer shoe? — 我的另一隻紅色足球鞋在哪裡？ |
| `w_450_than` | **than** | `conj` (連接詞) /ðæn/ | 比（用於比較） | — | — | [forest] 天秤比較出大象比小老鼠還要重得多 | An elephant is bigger than a mouse. — 大象比一隻小老鼠還要大。 |
| `w_450_rabbit` | **rabbit** | `noun` (名詞) /ˈræb.ɪt/ | 兔子 | — | — | [meadow] 長耳朵的兔子 Bella 啃著胡蘿蔔 | A white rabbit hops happily on the grass. — 一隻小白兔在草地上開心地跳躍。 |
| `w_450_bear` | **bear** | `noun` (名詞) /ber/ | 熊 | — | — | [forest] 小熊 Benny 抱著最喜歡的蜂蜜罐 | The brown bear Benny loves sweet honey. — 棕色小熊 Benny 最愛吃甜甜的蜂蜜。 |
| `w_450_owl` | **owl** | `noun` (名詞) /aʊl/ | 貓頭鷹 | — | — | [night] 貓頭鷹 Ollie 夜晚在樹枝上看月亮 | A wise owl sits quietly on the high branch. — 一隻聰明的貓頭鷹安靜地坐在高枝上。 |
| `w_450_frog` | **frog** | `noun` (名詞) /frɔːɡ/ | 青蛙 | — | — | [forest] 綠色青蛙蹲在大荷葉上呱呱叫 | The green frog jumps onto a big lotus leaf. — 綠色小青蛙跳到一片大荷葉上。 |
| `w_450_duck` | **duck** | `noun` (名詞) /dʌk/ | 鴨子 | — | — | [ocean] 黃色小鴨排隊在水面游水 | A cute yellow duck swims across the pond. — 一隻可愛的小黃鴨游過池塘。 |
| `w_450_tree` | **tree** | `noun` (名詞) /triː/ | 大樹 | — | — | [meadow] 茂盛的綠色大樹遮住太陽提供陰涼 | Pip rests under the cool green tree. — Pip 在涼爽的綠樹下乘涼休息。 |
| `w_450_flower` | **flower** | `noun` (名詞) /ˈflaʊ.ər/ | 花朵 | — | — | [meadow] 粉紅花朵吸引蜜蜂在草地盛開 | Bella smells a pink flower in the garden. — Bella 在花園裡聞一朵粉紅色的花。 |
| `w_450_rain` | **rain** | `noun` (名詞) /reɪn/ | 雨；雨水<br><small>另義：（動詞）下雨</small> | — | — | [meadow] 撐起黃色雨傘迎接清涼的小雨 | Ken opens his yellow umbrella in the rain. — Ken 在雨中撐開他的黃色雨傘。 |
| `w_450_snow` | **snow** | `noun` (名詞) /snoʊ/ | 雪；雪花<br><small>另義：（動詞）下雪</small> | — | — | [mountain] Pip 與 Benny 在白雪堆裡堆雪人 | Soft white snow covers the winter hill. — 鬆軟的白雪覆蓋了冬天的山丘。 |
| `w_450_star` | **star** | `noun` (名詞) /stɑːr/ | 星星<br><small>另義：明星；（動詞）主演</small> | — | — | [night] 夜空中一閃一閃亮晶晶的星星 | Look at that shining star in the night sky! — 看看夜空中那顆閃耀的星星！ |
| `w_450_butterfly` | **butterfly** | `noun` (名詞) /ˈbʌt̬.ər.flaɪ/ | 蝴蝶 | — | — | [meadow] 美麗蝴蝶停在黃色花瓣上 | A blue butterfly lands on a yellow daisy. — 一隻藍色蝴蝶停在黃色雛菊上。 |
| `w_450_bee` | **bee** | `noun` (名詞) /biː/ | 蜜蜂 | — | — | [meadow] 勤勞小蜜蜂嗡嗡嗡採花蜜 | The busy bee collects sweet nectar from flowers. — 忙碌的小蜜蜂從花朵採集甜美的花蜜。 |
| `w_450_turtle` | **turtle** | `noun` (名詞) /ˈtɜːr.t̬əl/ | 烏龜 | — | — | [ocean] 慢吞吞的小烏龜爬上沙灘曬太陽 | A baby turtle crawls slowly toward the ocean. — 一隻小烏龜慢慢爬向大海。 |
| `w_450_whale` | **whale** | `noun` (名詞) /weɪl/ | 鯨魚 | — | — | [ocean] 巨大藍鯨在海面噴出高高的水柱 | The friendly whale sprays water high into the air. — 友善的鯨魚把水柱高高噴向空中。 |
| `w_450_grass` | **grass** | `noun` (名詞) /ɡræs/ | 青草；草地 | — | — | [meadow] 柔軟翠綠的草地上露出可愛腳印 | The green grass feels soft under our feet. — 綠色的草地踩起來好柔軟。 |
| `w_450_wind` | **wind** | `noun` (名詞) /wɪnd/ | 風 | — | — | [meadow] 涼風吹起風車與風箏轉呀轉 | The cool wind lifts Leo’s colorful kite high in the sky. — 涼爽的風把 Leo 的彩色風箏吹上高高的天空。 |
| `w_450_dance` | **dance** | `verb` (動詞) /dæns/ | 跳舞 | dance / danced / danced / dancing / dances | to the cheerful music · around the campfire · at the school party | [meadow] Pip 和 Bella 隨著音樂擺動跳舞 | Pip and Bella dance happily to the music. — Pip 和 Bella 跟著音樂開心地跳舞。 |
| `w_450_wash` | **wash** | `verb` (動詞) /wɑːʃ/ | 清洗；洗手 | wash / washed / washed / washing / washes | both small hands · the fresh red apples · sticky paintbrushes | [kitchen] 用肥皂搓出好多泡泡洗乾淨手 | Always wash your hands before eating cheese! — 吃起司前一定要洗乾淨雙手喔！ |
| `w_450_help` | **help** | `verb` (動詞) /help/ | 幫忙 | help / helped / helped / helping / helps | a busy classmate · little animal friends · the friendly teacher | [kitchen] Pip 幫忙 Benny 一起搬起沉重的水果籃 | Pip helps Benny carry the heavy apple basket. — Pip 幫忙 Benny 提重重的蘋果籃。 |
| `w_450_laugh` | **laugh** | `verb` (動詞) /læf/ | 大笑 | laugh / laughed / laughed / laughing / laughs | at a funny story · at the silly joke · with my classmates | [meadow] 聽到搞笑故事大家都哈哈大笑 | Everyone laughs happily at Leo’s funny animal story! — 大家聽到 Leo 搞笑的動物故事都開懷大笑！ |
| `w_450_clean` | **clean** | `adj` (形容詞) /kliːn/ | 乾淨的<br><small>另義：（動詞）打掃；清理</small> | — | — | [classroom] 擦得閃閃發亮一塵不染的桌面 | Our classroom table looks bright and clean. — 我們教室的桌子看起來既明亮又乾淨。 |
| `w_450_fast` | **fast** | `adj` (形容詞) /fæst/ | 快速的<br><small>另義：（副詞）快速地；緊緊地</small> | — | — | [meadow] 像閃電一樣飛奔的快速小貓 Leo | Leo is a very fast runner on sports day. — Leo 在運動會上是個跑得非常快的選手。 |
| `w_450_sweet` | **sweet** | `adj` (形容詞) /swiːt/ | 甜的；可愛的 | — | — | [kitchen] 淋上蜂蜜的香甜紅草莓 | These ripe summer strawberries are very sweet. — 這些熟透的夏天草莓吃起來非常甜。 |
| `w_450_cute` | **cute** | `adj` (形容詞) /kjuːt/ | 可愛的 | — | — | [meadow] 眨著亮晶晶大眼睛的超可愛表情 | That little puppy looks super cute in its red scarf! — 那隻小狗戴著紅圍巾看起來超可愛！ |
| `w_450_yellow` | **yellow** | `adj` (形容詞) /ˈjel.oʊ/ | 黃色的 | — | — | [meadow] 陽光下金黃燦爛的向日葵花田 | Cheese and sunflowers are bright yellow. — 起司和向日葵都是亮晶晶的黃色。 |

## 600 分 — 生活應用級 (Explorer / A1)（共 270 字）

| 列管編號 (`id`) | 單字 | 詞性 / 音標 | 中文釋義（含多義補充） | 動詞變化 (`base / past / p.p. / V-ing / 3rd`) | Stage 3 受詞片語 (`objects`) | 字義關聯插畫場景 (`illustrationSpec`) | 雙語情境例句 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `w_600_telescope` | **telescope** | `noun` (名詞) /ˈtel.ə.skoʊp/ | 望遠鏡 | — | — | [night] Ollie 和 Pip 用望遠鏡看閃亮星星 | Ollie looks at the bright stars through a telescope. — Ollie 透過望遠鏡觀察閃亮的星星。 |
| `w_600_weather` | **weather** | `noun` (名詞) /ˈweð.ər/ | 天氣 | — | — | [meadow] 天空同時呈現晴天與雨雲天氣變化 | The weather is sunny and cool this morning. — 今天早上的天氣晴朗又涼爽。 |
| `w_600_cloud` | **cloud** | `noun` (名詞) /klaʊd/ | 雲朵 | — | — | [meadow] 軟綿綿的白雲飄在藍天上 | A fluffy white cloud floats above the hill. — 一朵蓬鬆的白雲飄在山丘上方。 |
| `w_600_rainbow` | **rainbow** | `noun` (名詞) /ˈreɪn.boʊ/ | 彩虹 | — | — | [meadow] 雨過天晴出現七彩大彩虹 | A colorful rainbow appeared after the light rain. — 下過小雨後天空出現了一道七彩彩虹。 |
| `w_600_storm` | **storm** | `noun` (名詞) /stɔːrm/ | 暴風雨 | — | — | [city] 烏雲閃電與大雨的暴風雨畫面 | We stayed safely indoors during the summer storm. — 夏天的暴風雨來襲時我們安全待在室內。 |
| `w_600_mountain` | **mountain** | `noun` (名詞) /ˈmaʊn.tən/ | 高山 | — | — | [mountain] 覆蓋白雪的壯麗高山 | Benny can see snow on top of the mountain. — Benny 可以看見高山頂上的白雪。 |
| `w_600_river` | **river** | `noun` (名詞) /ˈrɪv.ər/ | 河流 | — | — | [forest] 清澈的河流蜿蜒流過森林 | Clean water flows down the wide river. — 清澈的河水沿著寬闊的河流往下流。 |
| `w_600_forest` | **forest** | `noun` (名詞) /ˈfɔːr.ɪst/ | 森林 | — | — | [forest] 茂密綠樹組成的動物森林 | Many cute animals live inside the green forest. — 許多可愛動物住在綠油油的森林裡。 |
| `w_600_bicycle` | **bicycle** | `noun` (名詞) /ˈbaɪ.sɪ.kəl/ | 腳踏車 | — | — | [city] 戴著安全帽騎乘雙輪腳踏車 | Leo rides his bicycle to the park every Sunday. — Leo 每個星期天都騎腳踏車去公園。 |
| `w_600_train` | **train** | `noun` (名詞) /treɪn/ | 火車<br><small>另義：（動詞）訓練；培養</small> | — | — | [city] 紅色車廂的快速火車駛過車站 | The fast red train arrives at the station on time. — 快速的紅色火車準時抵達車站。 |
| `w_600_kitchen` | **kitchen** | `noun` (名詞) /ˈkɪtʃ.ən/ | 廚房 | — | — | [kitchen] 飄散餅乾香氣的溫馨廚房 | Mom bakes cheese cookies in the warm kitchen. — 媽媽在溫暖的廚房裡烘烤起司餅乾。 |
| `w_600_backpack` | **backpack** | `noun` (名詞) /ˈbæk.pæk/ | 雙肩背包 | — | — | [classroom] 裝滿課本與水壺的可愛後背包 | Mia packs her books and water bottle in her backpack. — Mia 把書本和水壺放進雙肩背包裡。 |
| `w_600_guitar` | **guitar** | `noun` (名詞) /ɡɪˈtɑːr/ | 吉他 | — | — | [meadow] Leo 彈奏木吉他唱出輕快音符 | Leo plays a cheerful song on his wooden guitar. — Leo 用他的木吉他彈奏一首輕快的歌。 |
| `w_600_borrow` | **borrow** | `verb` (動詞) /ˈbɑːr.oʊ/ | 借入 | borrow / borrowed / borrowed / borrowing / borrows | an adventure storybook · a wooden ruler · colored markers | [classroom] Pip 向貓頭鷹 Ollie 借一本故事書 | May I borrow this adventure storybook from Ollie? — 我可以向 Ollie 借這本冒險故事書嗎？ |
| `w_600_climb` | **climb** | `verb` (動詞) /klaɪm/ | 攀爬 | climb / climbed / climbed / climbing / climbs | up the rocky hill · the wooden ladder · to the treehouse | [mountain] Pip 和 Benny 一步步往上爬山坡 | The hikers climb up the rocky trail carefully. — 健行者們小心地沿著石頭步道往上爬。 |
| `w_600_cook` | **cook** | `verb` (動詞) /kʊk/ | 烹飪 | cook / cooked / cooked / cooking / cooks | delicious corn soup · warm vegetable pasta · crispy cheese toast | [kitchen] 戴廚師帽在鍋子裡煮蔬菜濃湯 | Dad cooks delicious corn soup with Benny. — 爸爸和 Benny 一起煮美味的玉米濃湯。 |
| `w_600_draw` | **draw** | `verb` (動詞) /drɔː/ | 畫畫 | draw / drew / drawn / drawing / draws | a bright rainbow · a smiling mouse · a colorful map | [classroom] Bella 用蠟筆在畫紙上畫彩虹 | Bella draws a bright rainbow with her crayons. — Bella 用蠟筆畫出一道鮮豔的彩虹。 |
| `w_600_build` | **build** | `verb` (動詞) /bɪld/ | 建造 | build / built / built / building / builds | a tall wooden castle · a cozy birdhouse · a strong paper bridge | [meadow] 用積木建造一座高高的玩具城堡 | They build a tall wooden castle with blocks. — 他們用積木蓋了一座高高的木頭城堡。 |
| `w_600_explore` | **explore** | `verb` (動詞) /ɪkˈsplɔːr/ | 探索 | explore / explored / explored / exploring / explores | the quiet green forest · a hidden waterfall · the science museum | [forest] 拿著指南針與地圖在森林探險 | The team explores a hidden waterfall in the woods. — 小隊在樹林裡探索一座隱藏的瀑布。 |
| `w_600_catch` | **catch** | `verb` (動詞) /kætʃ/ | 接住；抓 | catch / caught / caught / catching / catches | the orange baseball · a fluttering butterfly · the bouncing ball | [meadow] Leo 跳起來接住飛過來的棒球 | Leo jumps high to catch the orange ball. — Leo 跳得高高的接住橘色球。 |
| `w_600_fly` | **fly** | `verb` (動詞) /flaɪ/ | 飛翔<br><small>另義：（名詞）蒼蠅；放（風箏）</small> | fly / flew / flown / flying / flies | a colorful kite · a paper airplane · high in the sky | [meadow] 風箏與貓頭鷹在藍天高飛 | Our colorful kites fly high in the windy sky. — 我們五顏六色的風箏在有風的天空高飛。 |
| `w_600_swim` | **swim** | `verb` (動詞) /swɪm/ | 游泳 | swim / swam / swum / swimming / swims | across the clear pool · in the blue ocean · at the beach | [ocean] 戴泳鏡開心地在水中游蛙式 | She swims like a little fish in the pool. — 她在泳池裡像小魚一樣游泳。 |
| `w_600_bring` | **bring** | `verb` (動詞) /brɪŋ/ | 帶來 | bring / brought / brought / bringing / brings | a picnic basket · fresh fruit snacks · a warm sweater | [meadow] Bella 提著野餐籃帶點心來聚會 | Please bring your favorite snack to the picnic. — 野餐時請帶上你最喜歡的點心。 |
| `w_600_sing` | **sing** | `verb` (動詞) /sɪŋ/ | 唱歌 | sing / sang / sung / singing / sings | a cheerful English song · the alphabet tune · with the school choir | [classroom] 拿起麥克風開心地唱歌 | The children sing an English song together. — 孩子們一起唱一首英文歌。 |
| `w_600_excited` | **excited** | `adj` (形容詞) /ɪkˈsaɪ.tɪd/ | 興奮的 | — | — | [meadow] 眼冒星星、雙手高舉的超級興奮表情 | The kids are excited about the weekend field trip. — 孩子們對週末的校外教學感到好興奮。 |
| `w_600_brave` | **brave** | `adj` (形容詞) /breɪv/ | 勇敢的 | — | — | [mountain] 戴著勇者披風勇敢跨過吊橋 | The brave little mouse crosses the wooden bridge. — 勇敢的小老鼠走過木頭吊橋。 |
| `w_600_bright` | **bright** | `adj` (形容詞) /braɪt/ | 明亮的<br><small>另義：聰穎的；鮮豔的</small> | — | — | [night] 夜空與燈泡散發耀眼光芒 | A bright lantern lights up the dark camping tent. — 一盞明亮的提燈照亮了漆黑的露營帳篷。 |
| `w_600_quiet` | **quiet** | `adj` (形容詞) /ˈkwaɪ.ət/ | 安靜的 | — | — | [classroom] 圖書館裡輕聲細語安靜看書 | Everyone stays quiet inside the school library. — 每個人在學校圖書館裡都保持安靜。 |
| `w_600_warm` | **warm** | `adj` (形容詞) /wɔːrm/ | 溫暖的<br><small>另義：親切熱情的；（動詞）加熱</small> | — | — | [kitchen] 圍著圍巾捧著熱可可的溫暖時光 | A warm scarf keeps my little brother cozy in winter. — 一條溫暖的圍巾讓弟弟在冬天覺得好舒服。 |
| `w_600_early` | **early** | `adv` (副詞) /ˈɜːr.li/ | 提早地 | — | — | [meadow] 太陽剛升起就精神飽滿早起出發 | Sam wakes up early to catch the morning bus. — Sam 提早起床去趕早班公車。 |
| `w_600_bank` | **bank** | `noun` (名詞) /bæŋk/ | 銀行<br><small>另義：（名詞）河岸</small> | — | — | [city] 城市街道上一棟明亮整齊的銀行建築 | Dad visits the bank to save some coins. — 爸爸去銀行存一些硬幣。 |
| `w_600_cafe` | **cafe** | `noun` (名詞) /kæˈfeɪ/ | 咖啡廳；小餐館 | — | — | [city] 街角飄著咖啡與可頌香氣的溫馨小店 | Bella drinks warm milk at the little cafe. — Bella 在那間小咖啡廳喝溫牛奶。 |
| `w_600_cinema` | **cinema** | `noun` (名詞) /ˈsɪn.ə.mə/ | 電影院 | — | — | [city] 抱著爆米花走進大螢幕放映廳看動畫 | We watch a funny cartoon at the cinema. — 我們在電影院看一部好笑的卡通。 |
| `w_600_hospital` | **hospital** | `noun` (名詞) /ˈhɑːs.pɪ.təl/ | 醫院 | — | — | [city] 門口有紅十字標誌與救護車的乾淨醫院 | The doctor works hard in the big hospital. — 醫生在大醫院裡努力工作。 |
| `w_600_hotel` | **hotel** | `noun` (名詞) /hoʊˈtel/ | 飯店；旅館 | — | — | [city] 拉著行李箱走進燈光明亮的旅遊飯店 | Our family stayed at a cozy hotel yesterday. — 我們全家昨天住在一間舒適的飯店。 |
| `w_600_mall` | **mall** | `noun` (名詞) /mɔːl/ | 購物中心；商場 | — | — | [city] 裡面有許多商店與手扶梯的大型商場 | Mom buys new shoes at the shopping mall. — 媽媽在購物中心買了新鞋子。 |
| `w_600_office` | **office** | `noun` (名詞) /ˈɑː.fɪs/ | 辦公室 | — | — | [city] 整齊擺放電腦與資料夾的明亮辦公空間 | My aunt writes reports in her bright office. — 我的阿姨在她明亮的辦公室寫報告。 |
| `w_600_playground` | **playground** | `noun` (名詞) /ˈpleɪ.ɡraʊnd/ | 遊樂場；操場 | — | — | [meadow] 有溜滑梯與鞦韆的快樂戶外遊戲空間 | The children run on the sunny playground. — 孩子們在陽光普照的操場上奔跑。 |
| `w_600_pool` | **pool** | `noun` (名詞) /puːl/ | 游泳池<br><small>另義：（名詞）水窪</small> | — | — | [ocean] 在湛藍清澈的水池裡快樂踢水游泳 | Leo learns to kick in the blue pool. — Leo 在藍色的游泳池裡學習踢水。 |
| `w_600_restaurant` | **restaurant** | `noun` (名詞) /ˈres.tər.ɑːnt/ | 餐廳 | — | — | [city] 全家人圍坐桌邊享用熱騰騰餐點的溫馨餐廳 | We are eating dinner at a nice restaurant tonight. — 我們今晚要在一間很棒的餐廳吃晚餐。 |
| `w_600_shop` | **shop** | `noun` (名詞) /ʃɑːp/ | 商店；店鋪<br><small>另義：（動詞）購物</small> | — | — | [city] 櫥窗擺滿彩色文具與小物的街邊店鋪 | Pip buys a cute notebook at that shop. — Pip 在那間商店買了一本可愛的筆記本。 |
| `w_600_map` | **map** | `noun` (名詞) /mæp/ | 地圖 | — | — | [mountain] 貓頭鷹 Ollie 攤開標示山路與河川的地圖 | Ollie checks the paper map before our hike. — Ollie 在我們健行前查看紙本地圖。 |
| `w_600_road` | **road** | `noun` (名詞) /roʊd/ | 道路；馬路 | — | — | [city] 筆直寬闊且畫有白色標線的柏油道路 | Cars drive slowly down the narrow mountain road. — 汽車沿著狹窄的山路慢慢行駛。 |
| `w_600_subway` | **subway** | `noun` (名詞) /ˈsʌb.weɪ/ | 地下鐵；捷運 | — | — | [city] Leo 在地下月台等待準點進站的捷運列車 | Mom takes the subway to work every morning. — 媽媽每天早上搭捷運去上班。 |
| `w_600_taxi` | **taxi** | `noun` (名詞) /ˈtæk.si/ | 計程車 | — | — | [city] 一輛黃色載客小車停在市區路口接送旅客 | We called a yellow taxi in the rain. — 我們在下雨天叫了一輛黃色計程車。 |
| `w_600_truck` | **truck** | `noun` (名詞) /trʌk/ | 卡車；貨車 | — | — | [city] 載滿許多紙箱的大貨車安穩行駛在公路上 | A red truck delivers fresh milk every Tuesday. — 一輛紅色貨車每週二運送新鮮牛奶。 |
| `w_600_butter` | **butter** | `noun` (名詞) /ˈbʌt.ər/ | 奶油 | — | — | [kitchen] 把金黃色香濃奶油塗抹在剛烤好的吐司上 | Benny puts yellow butter on his warm toast. — Benny 在他的溫吐司上塗了黃色奶油。 |
| `w_600_lemon` | **lemon** | `noun` (名詞) /ˈlem.ən/ | 檸檬 | — | — | [kitchen] 切開黃澄澄酸溜溜的新鮮果實準備泡飲料 | A fresh lemon tastes sour in cold water. — 新鮮檸檬放在冰水裡喝起來酸酸的。 |
| `w_600_mango` | **mango** | `noun` (名詞) /ˈmæŋ.ɡoʊ/ | 芒果 | — | — | [kitchen] 夏天切開香甜多汁的臺灣金黃熱帶水果 | Bella shares a sweet mango with her brother. — Bella 和她的弟弟分享一顆香甜的芒果。 |
| `w_600_noodle` | **noodle** | `noun` (名詞) /ˈnuː.dəl/ | 麵條 | — | — | [kitchen] 用筷子夾起熱騰騰湯碗裡長長的滑順麵條 | Leo eats a long warm noodle from his bowl. — Leo 從碗裡吃起一條長長的溫熱麵條。 |
| `w_600_salad` | **salad** | `noun` (名詞) /ˈsæl.əd/ | 沙拉 | — | — | [kitchen] 木碗裡裝著爽脆生菜、小黃瓜與紅番茄 | Pip makes a green salad with sweet corn. — Pip 做了一盤加了甜玉米的綠色沙拉。 |
| `w_600_snack` | **snack** | `noun` (名詞) /snæk/ | 點心；零食 | — | — | [classroom] 下午下課時間享用的蘋果片與脆餅小點心 | We eat a healthy snack after school ends. — 我們放學後會吃一份健康的點心。 |
| `w_600_sugar` | **sugar** | `noun` (名詞) /ˈʃʊɡ.ər/ | 糖 | — | — | [kitchen] 玻璃罐裡晶瑩細小的白色甜甜調味結晶 | Dad adds a little sugar to his tea. — 爸爸在他的茶裡加了一點點糖。 |
| `w_600_morning` | **morning** | `noun` (名詞) /ˈmɔːr.nɪŋ/ | 早上；上午 | — | — | [meadow] 金色太陽從山頭緩緩升起的一天開始 | The birds sing loudly every sunny morning. — 每逢晴朗的早上，鳥兒都會大聲歌唱。 |
| `w_600_afternoon` | **afternoon** | `noun` (名詞) /ˌæf.tərˈnuːn/ | 下午；午後 | — | — | [meadow] 溫暖陽光斜照草地的悠閒午後三點鐘 | We play baseball on Friday afternoon. — 我們在星期五下午打棒球。 |
| `w_600_evening` | **evening** | `noun` (名詞) /ˈiːv.nɪŋ/ | 傍晚；晚上 | — | — | [night] 夕陽西下天空轉橘紫色的溫馨黃昏時刻 | Bella reads a story in the quiet evening. — Bella 在安靜的傍晚閱讀故事書。 |
| `w_600_night` | **night** | `noun` (名詞) /naɪt/ | 夜晚；黑夜 | — | — | [night] 深藍色天空掛著彎月與閃亮星星的夜空 | Bright stars shine high in the sky at night. — 明亮的星星在夜晚高掛天空中閃耀。 |
| `w_600_week` | **week** | `noun` (名詞) /wiːk/ | 星期；一週 | — | — | [classroom] 月曆上從星期一圈選到星期日的七天 | There are seven days in a week. — 一個星期有七天。 |
| `w_600_month` | **month** | `noun` (名詞) /mʌnθ/ | 月份；一個月 | — | — | [classroom] 牆上翻開顯示整整三十天日期的大月曆 | May is my favorite month of the year. — 五月是我一年當中最喜歡的月份。 |
| `w_600_year` | **year** | `noun` (名詞) /jɪr/ | 年；年度 | — | — | [meadow] 經歷春夏秋冬四季循環的完整十二個月 | Pip grows taller every single year. — Pip 每一年都會長得更高。 |
| `w_600_baseball` | **baseball** | `noun` (名詞) /ˈbeɪs.bɔːl/ | 棒球 | — | — | [meadow] 小獅 Leo 揮動木棒擊出白色縫線硬球 | Leo throws the baseball across the green field. — Leo 把棒球丟過綠油油的球場。 |
| `w_600_basketball` | **basketball** | `noun` (名詞) /ˈbæs.kɪt.bɔːl/ | 籃球 | — | — | [city] 戶外球場上把橘色大圓球投進高高的球框 | They play basketball at the park after class. — 他們下課後在公園裡打籃球。 |
| `w_600_drum` | **drum** | `noun` (名詞) /drʌm/ | 鼓 | — | — | [classroom] 小熊 Benny 拿著雙棒開心敲擊節奏打擊樂器 | Benny hits the big drum with two sticks. — Benny 拿兩根鼓棒敲打大鼓。 |
| `w_600_game` | **game** | `noun` (名詞) /ɡeɪm/ | 遊戲<br><small>另義：（名詞）比賽</small> | — | — | [meadow] 好朋友們圍在一起擲骰子玩有趣的桌遊 | We play a fun board game on Sundays. — 我們星期天會玩好玩的桌上遊戲。 |
| `w_600_movie` | **movie** | `noun` (名詞) /ˈmuː.vi/ | 電影；影片 | — | — | [night] 晚上全家人窩在客廳沙發一起看溫馨影片 | My family watched a sweet movie last night. — 我們全家昨晚看了一部溫馨的電影。 |
| `w_600_music` | **music** | `noun` (名詞) /ˈmjuː.zɪk/ | 音樂 | — | — | [classroom] 戴上耳機沉浸在輕快優美的旋律音符之中 | Soft music helps Pip feel calm and happy. — 輕柔的音樂讓 Pip 感到平靜又開心。 |
| `w_600_song` | **song** | `noun` (名詞) /sɔːŋ/ | 歌曲 | — | — | [classroom] 拿著麥克風開心唱出一段輕快好聽的旋律 | Ollie is teaching a new English song today. — Ollie 今天正在教一首新的英文歌曲。 |
| `w_600_bottle` | **bottle** | `noun` (名詞) /ˈbɑː.təl/ | 瓶子；水壺 | — | — | [meadow] 外出郊遊時裝滿乾淨開水的透明環保水壺 | Pip fills his water bottle before running. — Pip 在跑步前先把水壺裝滿水。 |
| `w_600_glove` | **glove** | `noun` (名詞) /ɡlʌv/ | 手套 | — | — | [mountain] 冬天在雙手上戴著毛茸茸的保暖紅色手套 | Bella lost one warm glove in the snow. — Bella 在雪地裡弄丟了一隻保暖手套。 |
| `w_600_phone` | **phone** | `noun` (名詞) /foʊn/ | 電話；手機<br><small>另義：（動詞）打電話</small> | — | — | [city] 用手上的智慧型通訊裝置聯絡遠方的家人 | Dad uses his phone to call Grandma. — 爸爸用他的手機打電話給奶奶。 |
| `w_600_picture` | **picture** | `noun` (名詞) /ˈpɪk.tʃər/ | 圖畫<br><small>另義：（名詞）照片</small> | — | — | [classroom] 掛在教室牆上色彩繽紛的風景水彩畫作 | Bella draws a colorful picture of a rainbow. — Bella 畫了一幅色彩繽紛的彩虹圖畫。 |
| `w_600_scarf` | **scarf** | `noun` (名詞) /skɑːrf/ | 圍巾 | — | — | [mountain] 寒風中圍在脖子上的柔軟條紋毛線長布巾 | Benny wears a red scarf on cold days. — Benny 在寒冷的日子會圍上紅色圍巾。 |
| `w_600_towel` | **towel** | `noun` (名詞) /ˈtaʊ.əl/ | 毛巾 | — | — | [ocean] 洗完澡或游泳後用來擦乾身體的柔軟棉巾 | Leo dries his wet hands with a towel. — Leo 用毛巾把濕答答的雙手擦乾。 |
| `w_600_dolphin` | **dolphin** | `noun` (名詞) /ˈdɑːl.fɪn/ | 海豚 | — | — | [ocean] 聰明友善的藍色海洋哺乳類躍出閃亮海面 | A friendly dolphin jumps over the blue waves. — 一隻友善的海豚躍過藍色的海浪。 |
| `w_600_elephant` | **elephant** | `noun` (名詞) /ˈel.ə.fənt/ | 大象 | — | — | [forest] 擁有長長鼻子與扇子般大耳朵的灰褐色巨獸 | The elephant splashes cool water with its trunk. — 那隻大象用長鼻子潑灑涼爽的水。 |
| `w_600_leaf` | **leaf** | `noun` (名詞) /liːf/ | 樹葉；葉子 | — | — | [forest] 秋天微風吹落一片形狀優雅的翠綠小葉片 | A green leaf falls gently from the tree. — 一片綠色的樹葉從樹上輕輕飄落。 |
| `w_600_panda` | **panda** | `noun` (名詞) /ˈpæn.də/ | 熊貓；貓熊 | — | — | [forest] 黑白毛色圓滾滾的可愛動物抱著竹子啃咬 | The cute panda chews green bamboo all day. — 那隻可愛的熊貓一整天都在啃綠竹子。 |
| `w_600_rock` | **rock** | `noun` (名詞) /rɑːk/ | 岩石；石頭<br><small>另義：（名詞）搖滾樂；（動詞）搖晃</small> | — | — | [mountain] 山溪旁一塊堅硬光滑的灰色大岩石 | Pip sits on a smooth rock near the water. — Pip 坐在水邊一塊光滑的岩石上。 |
| `w_600_aunt` | **aunt** | `noun` (名詞) /ænt/ | 阿姨；姑姑；伯母 | — | — | [kitchen] 帶著溫暖笑容與禮物來家裡作客的女性長輩 | My aunt bakes sweet apple pie for us. — 我的阿姨為我們烤香甜的蘋果派。 |
| `w_600_uncle` | **uncle** | `noun` (名詞) /ˈʌŋ.kəl/ | 叔叔；舅舅；伯伯 | — | — | [meadow] 假日帶大家去戶外露營釣魚的親切男性長輩 | My uncle teaches me how to pitch tents. — 我的叔叔教我怎麼搭帳篷。 |
| `w_600_cousin` | **cousin** | `noun` (名詞) /ˈkʌz.ən/ | 堂兄弟姊妹；表兄弟姊妹 | — | — | [meadow] 假日在公園一起放風箏玩耍的同輩親戚 | My cousin visits our home every summer holiday. — 我的表哥每年暑假都會來我們家玩。 |
| `w_600_nurse` | **nurse** | `noun` (名詞) /nɜːrs/ | 護理師；護士 | — | — | [city] 身穿整潔制服溫柔照顧病人的白衣醫護人員 | The kind nurse checks my temperature with care. — 親切的護理師細心地幫我量體溫。 |
| `w_600_stomach` | **stomach** | `noun` (名詞) /ˈstʌm.ək/ | 肚子；胃 | — | — | [kitchen] 吃飽溫暖熱湯後雙手輕輕摸著圓滾滾的腹部 | My stomach feels full after that tasty soup. — 喝完那碗美味的湯之後，我的肚子覺得好飽。 |
| `w_600_ask` | **ask** | `verb` (動詞) /æsk/ | 詢問；問<br><small>另義：（動詞）請求</small> | ask / asked / asked / asking / asks | a smart question · the friendly teacher · the bus driver | [classroom] 教室裡勇敢舉起右手向老師提出問題 | Leo raises his hand to ask a question. — Leo 舉起手來詢問一個問題。 |
| `w_600_begin` | **begin** | `verb` (動詞) /bɪˈɡɪn/ | 開始 | begin / began / begun / beginning / begins | the morning lesson · a new storybook · the relay race | [classroom] 鳴響哨聲與翻開第一頁正式展開活動 | Our English class begins at nine o'clock. — 我們的英文課在九點整開始。 |
| `w_600_break` | **break** | `verb` (動詞) /breɪk/ | 打破；弄壞<br><small>另義：（名詞）休息時間</small> | break / broke / broken / breaking / breaks | the chocolate bar · a fresh chicken egg · the crunchy cracker | [kitchen] 在廚房碗邊輕輕敲開一顆蛋準備烘焙 | Benny broke an egg into the big bowl. — Benny 把一顆蛋打進大碗裡。 |
| `w_600_change` | **change** | `verb` (動詞) /tʃeɪndʒ/ | 改變；更換<br><small>另義：（名詞）零錢；變化</small> | change / changed / changed / changing / changes | the wet socks · the bedroom curtains · the game rules | [city] 換下淋濕的衣物替換成乾爽的新搭配 | Bella changed her wet shoes after the rain. — Bella 在下雨後換掉了濕鞋子。 |
| `w_600_chase` | **chase** | `verb` (動詞) /tʃeɪs/ | 追逐；追趕 | chase / chased / chased / chasing / chases | the yellow butterfly · a rolling soccer ball · the playful puppy | [meadow] 在草地上開心地跟著翩翩飛舞的蝴蝶奔跑 | The puppy loves to chase the red ball. — 小狗喜歡追逐那顆紅色的球。 |
| `w_600_chat` | **chat** | `verb` (動詞) /tʃæt/ | 聊天；閒談 | chat / chatted / chatted / chatting / chats | with the school librarian · with a new neighbor · about the weekend trip | [city] 兩位好朋友坐在咖啡廳開心地談笑交流 | Pip and Bella chat happily after school. — Pip 和 Bella 放學後開心地聊天。 |
| `w_600_copy` | **copy** | `verb` (動詞) /ˈkɑː.pi/ | 抄寫；複製<br><small>另義：（名詞）影本；複製品</small> | copy / copied / copied / copying / copies | the neat sentence · the science notes · a funny drawing | [classroom] 看著黑板上的板書整齊抄寫到筆記本上 | Please copy the new words into your notebook. — 請把新單字抄寫到你的筆記本裡。 |
| `w_600_cover` | **cover** | `verb` (動詞) /ˈkʌv.ər/ | 覆蓋；遮蓋<br><small>另義：（名詞）封面；蓋子</small> | cover / covered / covered / covering / covers | the warm soup pot · the wooden table · the open picture book | [kitchen] 拿著鍋蓋或布巾將桌上的食物妥善蓋好 | Pip covers the warm dish with a lid. — Pip 用蓋子把溫熱的菜蓋起來。 |
| `w_600_cross` | **cross** | `verb` (動詞) /krɔːs/ | 橫越；穿過<br><small>另義：（名詞）十字；（形容詞）生氣的</small> | cross / crossed / crossed / crossing / crosses | the busy city street · the old wooden bridge · the shallow river | [city] 看見綠燈後沿著白色斑馬線安全過馬路 | Look both ways before you cross the street. — 過馬路之前要看左右兩邊。 |
| `w_600_dig` | **dig** | `verb` (動詞) /dɪɡ/ | 挖；挖掘 | dig / dug / dug / digging / digs | a deep garden hole · the soft brown soil · a small sand pit | [meadow] 拿著小鏟子在花園泥土裡挖出一個小洞 | Benny digs a small hole for the seed. — Benny 為種子挖了一個小洞。 |
| `w_600_drive` | **drive** | `verb` (動詞) /draɪv/ | 駕駛；開車<br><small>另義：（名詞）車程</small> | drive / drove / driven / driving / drives | a blue family car · the yellow school bus · a big red truck | [city] 雙手穩穩握著方向盤沿著筆直公路前進 | Mom drives a silver car to the office. — 媽媽開一輛銀色汽車去辦公室。 |
| `w_600_enter` | **enter** | `verb` (動詞) /ˈen.tər/ | 進入 | enter / entered / entered / entering / enters | the quiet library · the bright classroom · the big cinema | [city] 輕輕推開木門一步步走進安靜的圖書館 | Students walk quietly as they enter the library. — 學生們走進圖書館時保持安靜。 |
| `w_600_fill` | **fill** | `verb` (動詞) /fɪl/ | 裝滿；填滿 | fill / filled / filled / filling / fills | the empty glass · a clean water bottle · the lunch box | [kitchen] 將新鮮果汁倒進透明杯子直到快要滿出來 | Pip filled the glass with cold orange juice. — Pip 把杯子裝滿了冰柳橙汁。 |
| `w_600_fix` | **fix** | `verb` (動詞) /fɪks/ | 修理；修復 | fix / fixed / fixed / fixing / fixes | the broken toy car · the loose chair leg · the old bicycle | [city] 拿著扳手與螺絲起子修好故障的腳踏車 | Dad uses a wrench to fix my bicycle. — 爸爸用扳手修理我的腳踏車。 |
| `w_600_fold` | **fold** | `verb` (動詞) /foʊld/ | 摺；折疊 | fold / folded / folded / folding / folds | the clean cotton towel · a colorful paper plane · the blue sweater | [classroom] 把彩色色紙仔細對齊折成一架紙飛機 | Bella folds a sheet of paper into a plane. — Bella 把一張紙折成紙飛機。 |
| `w_600_hide` | **hide** | `verb` (動詞) /haɪd/ | 躲藏；隱藏 | hide / hid / hidden / hiding / hides | the shiny gold key · the birthday gift box · the little red ball | [forest] 玩捉迷藏時悄悄藏在大樹後面不讓人發現 | Pip hid the small gift behind the sofa. — Pip 把小禮物藏在沙發後面。 |
| `w_600_hit` | **hit** | `verb` (動詞) /hɪt/ | 擊打；敲擊<br><small>另義：（名詞）熱門歌曲</small> | hit / hit / hit / hitting / hits | the fast white baseball · the big parade drum · the bouncing tennis ball | [meadow] 揮動球棒準確擊中飛過來的白色球體 | Leo hit the baseball far into the grass. — Leo 把棒球遠遠地打進草地裡。 |
| `w_600_hurry` | **hurry** | `verb` (動詞) /ˈhɜːr.i/ | 趕快；匆忙 | hurry / hurried / hurried / hurrying / hurries | to the train station · into the warm bus · toward the school gate | [city] 看著手錶發現快要遲到了急忙加快腳步 | We must hurry to catch the morning bus. — 我們必須趕快才能搭上早班公車。 |
| `w_600_knock` | **knock** | `verb` (動詞) /nɑːk/ | 敲門；敲擊 | knock / knocked / knocked / knocking / knocks | on the wooden door · at the classroom window · on the office door | [city] 進屋前先禮貌地伸手輕叩木門三聲 | Always knock on the door before you enter. — 進入之前一定要先敲門。 |
| `w_600_leave` | **leave** | `verb` (動詞) /liːv/ | 離開；出發<br><small>另義：（動詞）留下；忘記帶</small> | leave / left / left / leaving / leaves | the noisy train station · the cozy coffee shop · the bright classroom | [city] 揮手說再見背起背包邁步走出大門出發 | The early train leaves the station at eight. — 早班火車在八點離開車站。 |
| `w_600_lend` | **lend** | `verb` (動詞) /lend/ | 借出 | lend / lent / lent / lending / lends | a sharp yellow pencil · a green umbrella · a favorite comic book | [classroom] 熱情地把自己的鉛筆暫時交給同學使用 | Can you lend me a blue pen today? — 你今天可以借我一支藍筆嗎？ |
| `w_600_lift` | **lift** | `verb` (動詞) /lɪft/ | 舉起；抬起<br><small>另義：（名詞）電梯；搭便車</small> | lift / lifted / lifted / lifting / lifts | the heavy cardboard box · the wooden picnic bench · the full backpack | [meadow] 小熊 Benny 雙手用力把地上的紙箱抬起來 | Benny can lift that heavy box very easily. — Benny 可以很輕鬆地把那個重箱子舉起來。 |
| `w_600_lose` | **lose** | `verb` (動詞) /luːz/ | 遺失；弄丟<br><small>另義：（動詞）輸掉比賽</small> | lose / lost / lost / losing / loses | the tiny house key · a bright blue glove · the yellow bus ticket | [city] 著急地打開背包到處尋找不見的鑰匙 | Try not to lose your bus ticket again. — 試著不要再把你的公車票弄丟了。 |
| `w_600_mix` | **mix** | `verb` (動詞) /mɪks/ | 混合；攪拌 | mix / mixed / mixed / mixing / mixes | the sweet cake batter · red and yellow paint · the fresh green salad | [kitchen] 在大碗裡用湯匙把麵粉、牛奶與蛋均勻拌開 | We mix milk and flour in the bowl. — 我們在碗裡把牛奶和麵粉混合在一起。 |
| `w_600_pay` | **pay** | `verb` (動詞) /peɪ/ | 付款；支付<br><small>另義：（名詞）薪水</small> | pay / paid / paid / paying / pays | the lunch bill · the subway fare · the snack bill | [city] 在商店櫃檯拿出零錢或悠遊卡結帳買單 | Dad paid for our dinner at the cafe. — 爸爸在咖啡廳付了我們的晚餐錢。 |
| `w_600_point` | **point** | `verb` (動詞) /pɔɪnt/ | 指；指出<br><small>另義：（名詞）重點；分數</small> | point / pointed / pointed / pointing / points | at the bright star · to the wooden door · at the city map | [classroom] 伸出食指清楚指示牆上地圖裡的目標位置 | Ollie points at the island on the map. — Ollie 指著地圖上的那座島嶼。 |
| `w_600_pour` | **pour** | `verb` (動詞) /pɔːr/ | 倒；傾倒 | pour / poured / poured / pouring / pours | cold apple juice · some warm milk · the fresh orange tea | [kitchen] 拿起水壺穩穩地把熱茶注入白色馬克杯 | Benny pours warm milk into his blue mug. — Benny 把溫牛奶倒進他的藍色馬克杯。 |
| `w_600_rest` | **rest** | `verb` (動詞) /rest/ | 休息；歇息<br><small>另義：（名詞）其餘部分</small> | rest / rested / rested / resting / rests | under the tall oak tree · on the soft living room sofa · by the quiet river | [meadow] 在涼爽的大樹樹蔭下閉目養神恢復體力 | Let us rest under this cool green tree. — 我們在這棵涼爽的綠樹下休息一下吧。 |
| `w_600_sweep` | **sweep** | `verb` (動詞) /swiːp/ | 掃地；清掃 | sweep / swept / swept / sweeping / sweeps | the dusty wooden floor · the dry yellow leaves · the bright kitchen tiles | [kitchen] 拿著長柄掃把將地板上的落葉與灰塵集中 | Bella sweeps the floor after art class. — Bella 在美術課後掃地。 |
| `w_600_tie` | **tie** | `verb` (動詞) /taɪ/ | 綁；繫緊<br><small>另義：（名詞）領帶；平手</small> | tie / tied / tied / tying / ties | the white shoelaces · a pretty red ribbon · the brown gift string | [meadow] 蹲下來把運動鞋的兩條鞋帶打一個蝴蝶結 | Leo learned to tie his shoes by himself. — Leo 學會了自己綁鞋帶。 |
| `w_600_turn` | **turn** | `verb` (動詞) /tɜːrn/ | 轉動；轉彎<br><small>另義：（名詞）輪流；轉彎</small> | turn / turned / turned / turning / turns | the crisp book page · the brass door handle · the round wooden wheel | [city] 在街口跟著箭頭指標向左轉或翻開下一頁 | Turn the page to read the next story. — 翻開這一頁來閱讀下一個故事。 |
| `w_600_afraid` | **afraid** | `adj` (形容詞) /əˈfreɪd/ | 恐懼的；擔心的 | — | — | [night] 聽見窗外打雷聲時抱緊枕頭顯得有點膽怯 | Do not be afraid of the dark room. — 不要害怕黑暗的房間。 |
| `w_600_bored` | **bored** | `adj` (形容詞) /bɔːrd/ | 無聊的；厭煩的 | — | — | [classroom] 托著下巴盯著時鐘等下雨天放晴出去玩 | Leo felt bored on the rainy Sunday afternoon. — Leo 在下雨的星期日下午覺得好無聊。 |
| `w_600_cloudy` | **cloudy** | `adj` (形容詞) /ˈklaʊ.di/ | 多雲的；陰天的 | — | — | [meadow] 天空飄滿厚厚灰白色雲層擋住了耀眼太陽 | It looks cloudy, so bring your jacket today. — 今天看起來陰陰的，所以帶上你的外套吧。 |
| `w_600_deep` | **deep** | `adj` (形容詞) /diːp/ | 深的 | — | — | [ocean] 湛藍的大海向下延伸直到看不見底的海床 | Whales swim happily in the deep blue ocean. — 鯨魚在深藍色的海洋裡快樂游泳。 |
| `w_600_expensive` | **expensive** | `adj` (形容詞) /ɪkˈspen.sɪv/ | 昂貴的 | — | — | [city] 櫥窗裡標價數字很高的閃亮珠寶與相機 | That shiny camera is too expensive for me. — 那台閃亮的照相機對我來說太貴了。 |
| `w_600_fair` | **fair** | `adj` (形容詞) /fer/ | 公平的；公正的<br><small>另義：（名詞）園遊會；市集</small> | — | — | [classroom] 用天平將蛋糕平均切成一樣大小分給大家 | Sharing the cookies equally is fair for everyone. — 平均分享餅乾對每個人來說都很公平。 |
| `w_600_favorite` | **favorite** | `adj` (形容詞) /ˈfeɪ.vər.ɪt/ | 最喜歡的；心愛的 | — | — | [meadow] 從許多玩具中挑選抱起貼有愛心貼紙的那個 | Green is Pip's favorite color this summer. — 綠色是 Pip 今年夏天最喜歡的顏色。 |
| `w_600_funny` | **funny** | `adj` (形容詞) /ˈfʌn.i/ | 好笑的；滑稽的<br><small>另義：（形容詞）古怪的</small> | — | — | [city] 小熊聽完逗趣笑話後捧腹大笑得合不攏嘴 | Ollie tells a funny joke to make us laugh. — Ollie 說了一個好笑的笑話逗我們笑。 |
| `w_600_huge` | **huge** | `adj` (形容詞) /hjuːdʒ/ | 巨大的；龐大的 | — | — | [forest] 博物館裡比大樹還要高大的巨大恐龍模型 | We saw a huge dinosaur model in the museum. — 我們在博物館看到一座巨大的恐龍模型。 |
| `w_600_left` | **left** | `adj` (形容詞) /left/ | 左邊的；左側的<br><small>另義：（形容詞）剩下的</small> | — | — | [city] 岔路口上醒目指向左側街道的藍色箭頭標誌 | The bakery is on the left side of the street. — 麵包店在這條街的左邊。 |
| `w_600_messy` | **messy** | `adj` (形容詞) /ˈmes.i/ | 凌亂的；雜亂的 | — | — | [classroom] 書桌和地板堆滿散落的紙張、積木與玩具 | Please clean up your messy desk before dinner. — 晚餐前請把你凌亂的書桌收拾乾淨。 |
| `w_600_neat` | **neat** | `adj` (形容詞) /niːt/ | 整潔的；整齊的 | — | — | [classroom] 書架與文具依照大小顏色排列得井井有條 | Bella keeps her bedroom neat every single day. — Bella 每天都把她的臥室保持得整整齊齊。 |
| `w_600_pretty` | **pretty** | `adj` (形容詞) /ˈprɪt.i/ | 漂亮的；美麗的<br><small>另義：（副詞）相當；頗</small> | — | — | [meadow] 陽光下盛開著粉紅色花瓣的可愛春日花朵 | She wore a pretty pink dress to school. — 她穿了一件漂亮的粉紅色洋裝去上學。 |
| `w_600_rainy` | **rainy** | `adj` (形容詞) /ˈreɪ.ni/ | 下雨的；多雨的 | — | — | [city] 撐起黃色雨傘走在滴答落水聲不停的街道上 | We stay inside on a cold rainy day. — 我們在寒冷的下雨天待在室內。 |
| `w_600_ready` | **ready** | `adj` (形容詞) /ˈred.i/ | 準備好的 | — | — | [classroom] 背好書包繫好鞋帶精神奕奕站在門口出發 | Pip is ready for the big camping trip. — Pip 已經為大型露營之旅做好準備了。 |
| `w_600_right` | **right** | `adj` (形容詞) /raɪt/ | 右邊的；右側的<br><small>另義：（形容詞）正確的；（名詞）權利</small> | — | — | [city] 沿著指示牌向右側人行道安心前進的路線 | Raise your right hand to say hello. — 舉起你的右手打招呼。 |
| `w_600_salty` | **salty** | `adj` (形容詞) /ˈsɔːl.ti/ | 鹹的 | — | — | [kitchen] 撒上細白海鹽剛炸好的金黃酥脆薯條味道 | This hot soup tastes a little salty today. — 這碗熱湯今天喝起來有點鹹。 |
| `w_600_scared` | **scared** | `adj` (形容詞) /skerd/ | 害怕的；驚嚇的 | — | — | [night] 看到窗影搖晃時嚇得縮進被窩裡不敢探頭 | The little cat was scared of the loud thunder. — 小貓很害怕響亮的雷聲。 |
| `w_600_shy` | **shy** | `adj` (形容詞) /ʃaɪ/ | 害羞的；內向的 | — | — | [classroom] 初次見面時臉頰微紅輕輕躲在媽媽身後微笑 | The shy rabbit peeks out from the grass. — 害羞的小兔子從草叢裡探出頭來。 |
| `w_600_sleepy` | **sleepy** | `adj` (形容詞) /ˈsliː.pi/ | 想睡的；愛睏的 | — | — | [night] 小熊揉著眼睛打哈欠準備鑽進溫暖被窩裡 | Benny looks very sleepy after the long hike. — Benny 在長途健行後看起來非常想睡。 |
| `w_600_smart` | **smart** | `adj` (形容詞) /smɑːrt/ | 聰明的；機智的 | — | — | [classroom] 貓頭鷹 Ollie 靈光一閃迅速解開困難謎題 | That smart parrot can say ten words. — 那隻聰明的鸚鵡會說十個單字。 |
| `w_600_sunny` | **sunny** | `adj` (形容詞) /ˈsʌn.i/ | 晴朗的；陽光普照的 | — | — | [meadow] 萬里無雲的藍天灑下金色溫暖的明亮日光 | Let us go swimming this warm sunny afternoon. — 我們這個溫暖晴朗的下午去游泳吧。 |
| `w_600_thirsty` | **thirsty** | `adj` (形容詞) /ˈθɜːr.sti/ | 口渴的 | — | — | [meadow] 運動完滿頭大汗迫不及待想喝一大杯涼水 | After soccer practice, Leo feels very thirsty. — 足球練習結束後，Leo 覺得非常口渴。 |
| `w_600_tiny` | **tiny** | `adj` (形容詞) /ˈtaɪ.ni/ | 微小的；極小的 | — | — | [forest] 拿著放大鏡才能仔細看清楚葉片上的小螞蟻 | A tiny ant climbs up the green leaf. — 一隻微小的螞蟻爬上綠色的樹葉。 |
| `w_600_windy` | **windy** | `adj` (形容詞) /ˈwɪn.di/ | 多風的；刮風的 | — | — | [mountain] 強風呼呼吹彎樹枝正好適合在草坡放風箏 | It is windy enough to fly a kite today. — 今天風夠大，剛好可以放風箏。 |
| `w_600_almost` | **almost** | `adv` (副詞) /ˈɔːl.moʊst/ | 幾乎；差不多 | — | — | [classroom] 拼圖只剩下最後一片就快要全部完成了 | Pip almost finished his fun puzzle game yesterday. — Pip 昨天差不多完成了他好玩的拼圖遊戲。 |
| `w_600_inside` | **inside** | `adv` (副詞) /ˌɪnˈsaɪd/ | 在裡面；向內<br><small>另義：（介系詞）在……裡面</small> | — | — | [kitchen] 下雨時走進溫暖乾燥的屋內空間躲雨休息 | Come inside quickly because it is raining now. — 快點進來裡面，因為現在正在下雨。 |
| `w_600_maybe` | **maybe** | `adv` (副詞) /ˈmeɪ.bi/ | 也許；可能 | — | — | [classroom] 歪著頭輕摸下巴思考一件尚未確定的事情 | Maybe we can visit the zoo next Saturday. — 也許我們下週六可以去動物園玩。 |
| `w_600_outside` | **outside** | `adv` (副詞) /ˌaʊtˈsaɪd/ | 在外面；向外<br><small>另義：（介系詞）在……外面</small> | — | — | [meadow] 推開大門走到陽光閃耀的寬闊戶外草地上 | The children love to play outside after lunch. — 孩子們喜歡在午餐後到外面玩耍。 |
| `w_600_really` | **really** | `adv` (副詞) /ˈriː.ə.li/ | 真正地；非常 | — | — | [kitchen] 眼睛發亮豎起大拇指稱讚蛋糕確實好吃 | This chocolate cake tastes really sweet and soft. — 這個巧克力蛋糕吃起來真的又甜又軟。 |
| `w_600_sometimes` | **sometimes** | `adv` (副詞) /ˈsʌm.taɪmz/ | 有時候；偶爾 | — | — | [city] 月曆上偶爾標記著週末騎車去公園的圖示 | Sometimes Dad rides his bicycle to the market. — 有時候爸爸會騎腳踏車去市場。 |
| `w_600_still` | **still** | `adv` (副詞) /stɪl/ | 仍然；還是<br><small>另義：（形容詞）靜止的</small> | — | — | [night] 天黑了卻依然坐在書桌前專心地翻閱繪本 | Pip is still reading his book at nine. — Pip 在九點時仍然在讀他的書。 |
| `w_600_tomorrow` | **tomorrow** | `adv` (副詞) /təˈmɑːr.oʊ/ | 明天 | — | — | [meadow] 指著月曆上緊接在今天之後的那一天日期 | We will fly a kite in the park tomorrow. — 我們明天要去公園放風箏。 |
| `w_600_usually` | **usually** | `adv` (副詞) /ˈjuː.ʒu.ə.li/ | 通常；平常 | — | — | [kitchen] 習慣性在固定時間起床刷牙喝牛奶的規律日常 | I usually drink warm milk before bedtime. — 我通常在睡覺前喝一杯溫牛奶。 |
| `w_600_yesterday` | **yesterday** | `adv` (副詞) /ˈjes.tər.deɪ/ | 昨天 | — | — | [meadow] 翻看相簿回憶緊接在今天之前發生的趣事 | Benny planted a tiny sunflower seed yesterday. — Benny 昨天種下了一顆小小的向日葵種子。 |
| `w_600_another` | **another** | `det` (冠詞/限定詞) /əˈnʌð.ər/ | 另一個；再一個 | — | — | [kitchen] 盤子旁再多端上一塊不同口味的香脆點心 | May I have another sweet apple slice please? — 請問我可以再拿另一片甜蘋果嗎？ |
| `w_600_each` | **each** | `det` (冠詞/限定詞) /iːtʃ/ | 每一個；各自的 | — | — | [classroom] 把小禮物逐一發放給班上的個別小朋友 | Each student receives a bright golden star sticker. — 每位學生都獲得一張閃亮的金星星貼紙。 |
| `w_600_until` | **until** | `conj` (連接詞) /ənˈtɪl/ | 直到……為止<br><small>另義：（介系詞）直到</small> | — | — | [night] 時鐘指針一路前進停在八點的約定時間點 | Wait here until the green bus arrives. — 在這裡等到綠色公車到達為止。 |
| `w_600_while` | **while** | `conj` (連接詞) /waɪl/ | 當……的時候<br><small>另義：（連接詞）然而；（名詞）一會兒</small> | — | — | [meadow] 一邊聽著輕快旋律一邊拿著畫筆快樂彩繪 | Bella sings softly while she waters the flowers. — Bella 在澆花的時候輕聲唱歌。 |
| `w_600_across` | **across** | `prep` (介系詞) /əˈkrɔːs/ | 橫越；在……對面 | — | — | [city] 沿著寬敞的橋樑從河流這一岸走到另一岸 | The little bridge goes across the quiet river. — 那座小橋橫越安靜的河流。 |
| `w_600_could` | **could** | `modal` (情態/助動詞) /kʊd/ | 可以；能夠（委婉）<br><small>另義：（助動詞）過去式能夠；禮貌請求</small> | — | — | [classroom] 禮貌地開口請教同伴是否願意伸出援手幫忙 | Could you help me open this heavy window? — 你可以幫我打開這扇沉重的窗戶嗎？ |
| `w_600_him` | **him** | `pron` (代名詞) /hɪm/ | 他（受格） | — | — | [meadow] 把一顆橘色棒球傳給隊友男生 Leo：傳給他 | Leo caught the ball after I threw it to him. — 我把球丟給他之後，Leo 接住了球。 |
| `w_600_her` | **her** | `pron` (代名詞) /hɜːr/ | 她（受格）<br><small>另義：她的（所有格）</small> | — | — | [meadow] 送上一束美麗花朵給微笑的女生 Bella：送給她 | Bella smiled brightly when we gave the card to her. — 當我們把卡片送給她時，Bella 露出燦爛的微笑。 |
| `w_600_us` | **us** | `pron` (代名詞) /ʌs/ | 我們（受格） | — | — | [classroom] 老師 Ollie 在黑板前教導台下的我們：teach us | Ollie teaches us new English songs every Friday. — Ollie 每個星期五教我們唱新的英文歌。 |
| `w_600_them` | **them** | `pron` (代名詞) /ðem/ | 他們；牠們（受格） | — | — | [ocean] 池塘邊有一群小鴨游過來，我們餵牠們吃飼料 | The hungry ducks swam over, so we fed them gently. — 飢餓的小鴨游了過來，於是我們溫柔地餵牠們。 |
| `w_600_his` | **his** | `det` (冠詞/限定詞) /hɪz/ | 他的<br><small>另義：他的東西（所有格代名詞）</small> | — | — | [city] 男生 Leo 騎上屬於他的那輛藍色腳踏車 | Leo rides his new bicycle around the park. — Leo 騎著他的新腳踏車繞公園一圈。 |
| `w_600_their` | **their** | `det` (冠詞/限定詞) /ðer/ | 他們的；牠們的 | — | — | [classroom] 小朋友們把屬於他們的雙肩背包整齊放成一排 | The students packed their colorful backpacks for camp. — 學生們為露營整理好他們的彩色雙肩背包。 |
| `w_600_these` | **these** | `pron` (代名詞) /ðiːz/ | 這些（近處複數）<br><small>另義：這些（限定詞，接複數名詞）</small> | — | — | [kitchen] 雙手捧著面前烤盤裡好多塊剛出爐的餅乾：這些 | These warm cheese cookies in my tray smell amazing! — 我烤盤裡的這些熱起司餅乾聞起來好香喔！ |
| `w_600_those` | **those** | `pron` (代名詞) /ðoʊz/ | 那些（遠處複數）<br><small>另義：那些（限定詞，接複數名詞）</small> | — | — | [mountain] 指著遠方山脈上覆蓋白雪的幾座高峰：那些 | Look at those fluffy white clouds above the mountain! — 看看高山上方那些蓬鬆的白雲！ |
| `w_600_which` | **which** | `pron` (代名詞) /wɪtʃ/ | 哪一個；哪一些 | — | — | [classroom] 桌上擺著紅帽和藍帽，手指輕點問：你選哪一個？ | Which colorful kite do you want to fly today? — 你今天想放哪一個彩色風箏呢？ |
| `w_600_whose` | **whose** | `pron` (代名詞) /huːz/ | 誰的 | — | — | [classroom] 講台上放著一把被遺忘的彩虹雨傘：這是誰的傘？ | Whose yellow umbrella is waiting near the door? — 門旁邊那把黃色雨傘是誰的？ |
| `w_600_behind` | **behind** | `prep` (介系詞) /bɪˈhaɪnd/ | 在……後面 | — | — | [forest] 兔子 Bella 躲在粗壯大樹樹幹的後面偷偷探頭 | Bella playfully hides behind the wide oak tree. — Bella 調皮地躲在寬大的橡樹後面。 |
| `w_600_between` | **between** | `prep` (介系詞) /bɪˈtwiːn/ | 在……之間（兩者之間） | — | — | [city] 溫馨書店剛好夾在麵包店與火車站的中間 | The cozy bakery sits between the library and the park. — 溫馨的麵包店位在圖書館和公園之間。 |
| `w_600_into` | **into** | `prep` (介系詞) /ˈɪn.tuː/ | 進入……裡面（動態方向） | — | — | [ocean] 箭頭畫出噗通一聲跳進清澈泳池裡面的動作 | The happy frog jumped right into the cool pond. — 快樂的青蛙噗通一聲跳進了清涼的池塘裡。 |
| `w_600_over` | **over** | `prep` (介系詞) /ˈoʊ.vər/ | 在……上方；越過<br><small>另義：結束（如 game over）</small> | — | — | [meadow] 弧線箭頭畫出高高越過小橋和草地上方的彩虹 | A bright seven-color rainbow arches over the valley. — 一道明亮的七色彩虹高高拱起在山谷上方。 |
| `w_600_from` | **from** | `prep` (介系詞) /frʌm/ | 從……；來自 | — | — | [city] 從陽光海島出發飛過海洋寄來的明信片：from | Amy received a lovely postcard from her aunt. — Amy 收到一張來自她阿姨的可愛明信片。 |
| `w_600_by` | **by** | `prep` (介系詞) /baɪ/ | 在……旁邊；搭乘；藉由<br><small>另義：在……之前（期限）；被（某人）</small> | — | — | [ocean] 火車沿著清澈湖泊旁邊開過去：by the lake / by train | Our family traveled to the seaside village by train. — 我們全家搭乘火車前往海濱村莊旅行。 |
| `w_600_was` | **was** | `modal` (情態/助動詞) /wɑːz/ | 是（單數過去式） | — | — | [meadow] 翻開昨天日曆顯示當時是晴朗好天氣：was sunny | Yesterday morning was sunny, warm, and super calm. — 昨天早上天氣晴朗、溫暖又超級平靜。 |
| `w_600_were` | **were** | `modal` (情態/助動詞) /wɜːr/ | 是（你／複數過去式） | — | — | [meadow] 回憶昨天大家去野餐時非常興奮：we were excited | All the children were excited at the zoo last week. — 上週孩子們在動物園時都好興奮。 |
| `w_600_did` | **did** | `modal` (情態/助動詞) /dɪd/ | 做；助動詞（過去式） | — | — | [classroom] 時光倒轉小精靈幫忙詢問昨天做過什麼事：did you? | Did you finish your fun animal puzzle yesterday? — 你昨天完成好玩的動物拼圖了嗎？ |
| `w_600_must` | **must** | `modal` (情態/助動詞) /mʌst/ | 必須；一定 | — | — | [city] 騎車一定要戴安全帽、紅燈必須停下的規則標誌 | You must look both ways before crossing the street. — 過馬路前你必須先看左右兩邊。 |
| `w_600_should` | **should** | `modal` (情態/助動詞) /ʃʊd/ | 應該 | — | — | [classroom] 貓頭鷹 Ollie 給出溫柔建議：睡前應該刷牙喔 | We should brush our teeth carefully every night. — 我們每天晚上都應該仔細刷牙。 |
| `w_600_because` | **because** | `conj` (連接詞) /bɪˈkɔːz/ | 因為 | — | — | [meadow] 把「撐雨傘」和「下雨了」用因果齒輪連在一起 | We carried umbrellas because gray clouds brought rain. — 我們帶著雨傘，因為烏雲帶來了雨水。 |
| `w_600_so` | **so** | `conj` (連接詞) /soʊ/ | 所以；因此<br><small>另義：（副詞）這麼；如此</small> | — | — | [kitchen] 因為肚子好餓，所以做了一份美味三明治 | Benny felt hungry, so he made a cheese sandwich. — Benny 覺得肚子餓，所以他做了一個起司三明治。 |
| `w_600_if` | **if** | `conj` (連接詞) /ɪf/ | 如果；假如<br><small>另義：是否</small> | — | — | [meadow] 小路分岔牌寫著：如果明天放晴，就去放風箏！ | If tomorrow is sunny, we will fly kites together. — 如果明天是晴天，我們就會一起去放風箏。 |
| `w_600_both` | **both** | `det` (冠詞/限定詞) /boʊθ/ | 兩者都；雙方<br><small>另義：（連接詞）both A and B 兩者皆……</small> | — | — | [meadow] 雙手比出 V 字同時拿起一顆紅蘋果和一根香蕉：兩個都要 | Both girls wore warm yellow hats at the picnic. — 兩位女孩在野餐時都戴著溫暖的黃色帽子。 |
| `w_600_breakfast` | **breakfast** | `noun` (名詞) /ˈbrek.fəst/ | 早餐 | — | — | [kitchen] 早晨餐桌上豐盛的鬆餅與牛奶早餐 | Benny eats warm pancakes and fruit for breakfast. — Benny 早餐吃熱呼呼的鬆餅和水果。 |
| `w_600_lunch` | **lunch** | `noun` (名詞) /lʌntʃ/ | 午餐 | — | — | [classroom] 中午打開便當盒享用美味午餐 | The students open their lunch boxes at noon. — 學生們在中午打開他們的午餐盒。 |
| `w_600_dinner` | **dinner** | `noun` (名詞) /ˈdɪn.ər/ | 晚餐 | — | — | [kitchen] 傍晚全家圍坐餐桌吃溫馨晚餐 | Pip helps set the table before family dinner. — Pip 在全家吃晚餐前幫忙擺好餐具。 |
| `w_600_picnic` | **picnic** | `noun` (名詞) /ˈpɪk.nɪk/ | 野餐 | — | — | [meadow] 草地上鋪著格子布的快樂野餐 | We spread a red blanket for a sunny picnic. — 我們鋪開紅格子毯子享受陽光野餐。 |
| `w_600_cookie` | **cookie** | `noun` (名詞) /ˈkʊk.i/ | 餅乾 | — | — | [kitchen] 剛烤好的香脆巧克力豆餅乾 | Pip bakes a sweet chocolate chip cookie for Benny. — Pip 為 Benny 烤了一塊香甜的巧克力豆餅乾。 |
| `w_600_sandwich` | **sandwich** | `noun` (名詞) /ˈsæn.dwɪtʃ/ | 三明治 | — | — | [kitchen] 夾著起司與新鮮生菜的美味三明治 | My cheese sandwich has fresh lettuce and tomato. — 我的起司三明治夾著新鮮生菜和番茄。 |
| `w_600_carrot` | **carrot** | `noun` (名詞) /ˈker.ət/ | 胡蘿蔔 | — | — | [meadow] 兔子 Bella 最愛的橘色脆胡蘿蔔 | Bella munches a crunchy orange carrot after school. — Bella 放學後大口嚼著清脆的橘色胡蘿蔔。 |
| `w_600_tomato` | **tomato** | `noun` (名詞) /təˈmeɪ.toʊ/ | 番茄 | — | — | [meadow] 菜園裡結實累累的紅番茄 | Dad picks a juicy red tomato from our garden. — 爸爸從我們的菜園摘下一顆多汁的紅番茄。 |
| `w_600_honey` | **honey** | `noun` (名詞) /ˈhʌn.i/ | 蜂蜜 | — | — | [forest] 小熊 Benny 抱著金黃香甜的蜂蜜罐 | Benny pours golden honey over warm toast. — Benny 把金黃色的蜂蜜淋在熱吐司上。 |
| `w_600_market` | **market** | `noun` (名詞) /ˈmɑːr.kɪt/ | 市場；市集 | — | — | [city] 擺滿新鮮蔬果攤位的週末市集 | We buy fresh strawberries at the morning market. — 我們在早市買新鮮的草莓。 |
| `w_600_bakery` | **bakery** | `noun` (名詞) /ˈbeɪ.kər.i/ | 麵包店 | — | — | [city] 飄出剛出爐可頌香氣的小鎮麵包店 | The little bakery on Main Street smells wonderful! — 大街上的小麵包店聞起來好香喔！ |
| `w_600_station` | **station** | `noun` (名詞) /ˈsteɪ.ʃən/ | 車站 | — | — | [city] 時鐘準時鳴響的快樂火車站 | Passengers wait happily at the sunny train station. — 乘客們在陽光普照的火車站開心等候。 |
| `w_600_airport` | **airport** | `noun` (名詞) /ˈer.pɔːrt/ | 機場 | — | — | [city] 飛機準備起飛出發旅行的機場 | Our plane takes off smoothly from the busy airport. — 我們的飛機從繁忙的機場平穩起飛。 |
| `w_600_ticket` | **ticket** | `noun` (名詞) /ˈtɪk.ɪt/ | 車票；門票 | — | — | [city] 印有金色星星的火車入場票券 | Keep your train ticket safe inside your pocket. — 把你的火車票安全放進口袋裡。 |
| `w_600_camera` | **camera** | `noun` (名詞) /ˈkæm.rə/ | 照相機 | — | — | [meadow] 喀嚓拍下朋友笑臉的復古相機 | Leo takes a clear photo with his yellow camera. — Leo 用他的黃色相機拍了一張清晰的照片。 |
| `w_600_mirror` | **mirror** | `noun` (名詞) /ˈmɪr.ər/ | 鏡子 | — | — | [kitchen] 對著圓鏡子戴上漂亮新帽子的 Pip | Pip checks his new red beret in the mirror. — Pip 對著鏡子看看他的新紅貝雷帽。 |
| `w_600_blanket` | **blanket** | `noun` (名詞) /ˈblæŋ.kɪt/ | 毛毯；棉被 | — | — | [night] 蓋著暖呼呼格子毛毯看星空 | A soft wool blanket keeps us warm while camping. — 露營時一條柔軟的羊毛毯讓我們保持溫暖。 |
| `w_600_pillow` | **pillow** | `noun` (名詞) /ˈpɪl.oʊ/ | 枕頭 | — | — | [night] 鬆軟澎湃的雲朵小枕頭 | This fluffy pillow feels just like a soft cloud. — 這個蓬鬆的枕頭摸起來就像軟綿綿的雲。 |
| `w_600_umbrella` | **umbrella** | `noun` (名詞) /ʌmˈbrel.ə/ | 雨傘 | — | — | [city] 下雨天撐著彩虹花色大雨傘 | Carry a bright umbrella when gray clouds appear. — 當烏雲出現時帶把明亮的雨傘出門。 |
| `w_600_sweater` | **sweater** | `noun` (名詞) /ˈswet̬.ər/ | 毛衣 | — | — | [mountain] 織有小起司圖案的溫暖毛衣 | Grandma knitted a cozy blue sweater for Pip. — 奶奶為 Pip 織了一件舒適的藍色毛衣。 |
| `w_600_jacket` | **jacket** | `noun` (名詞) /ˈdʒæk.ɪt/ | 夾克；短外套 | — | — | [forest] 秋天早晚穿上的輕便防風夾克 | Zip up your green jacket on chilly mornings. — 微涼的早晨把你的綠色夾克拉鍊拉好。 |
| `w_600_pocket` | **pocket** | `noun` (名詞) /ˈpɑːk.ɪt/ | 口袋 | — | — | [meadow] 裝著幸運起司金幣的小口袋 | Pip keeps three lucky marbles in his pocket. — Pip 在他的口袋裡放了三顆幸運彈珠。 |
| `w_600_street` | **street** | `noun` (名詞) /striːt/ | 街道 | — | — | [city] 乾淨整齊、兩旁種滿行道樹的街道 | Look both ways before crossing the busy street. — 過繁忙的街道前要先看左右兩邊。 |
| `w_600_corner` | **corner** | `noun` (名詞) /ˈkɔːr.nər/ | 轉角；角落 | — | — | [city] 街道轉角處的溫馨小書店 | Our favorite bookstore sits on the sunny corner. — 我們最喜歡的書店就在陽光轉角處。 |
| `w_600_village` | **village** | `noun` (名詞) /ˈvɪl.ɪdʒ/ | 村莊 | — | — | [mountain] 山腳下寧靜可愛的紅屋頂小村莊 | The peaceful village sits beside a clear river. — 這座寧靜的村莊坐落在清澈的河流旁。 |
| `w_600_beach` | **beach** | `noun` (名詞) /biːtʃ/ | 海灘 | — | — | [ocean] 金色沙灘上堆起大沙堡 | We build big sandcastles on the sunny beach. — 我們在陽光海灘上堆大沙堡。 |
| `w_600_ocean` | **ocean** | `noun` (名詞) /ˈoʊ.ʃən/ | 海洋 | — | — | [ocean] 海豚與鯨魚悠游的湛藍海洋 | Blue whales swim gracefully across the deep ocean. — 藍鯨優雅地游過深邃的大海。 |
| `w_600_lake` | **lake** | `noun` (名詞) /leɪk/ | 湖泊 | — | — | [mountain] 倒映著高山與白雲的平靜湖泊 | Wild ducks rest quietly on the calm mountain lake. — 野鴨安靜地在平靜的山間湖泊休息。 |
| `w_600_season` | **season** | `noun` (名詞) /ˈsiː.zən/ | 季節 | — | — | [meadow] 春夏秋冬四季輪替的自然美景 | Spring is Bella's favorite season for planting flowers. — 春天是 Bella 最喜歡種花的季節。 |
| `w_600_spring` | **spring** | `noun` (名詞) /sprɪŋ/ | 春天<br><small>另義：泉水；彈簧；（動詞）跳起</small> | — | — | [meadow] 百花齊放、蝴蝶飛舞的溫暖春天 | Colorful flowers bloom everywhere in warm spring. — 在溫暖的春天到處都開滿了彩色花朵。 |
| `w_600_summer` | **summer** | `noun` (名詞) /ˈsʌm.ər/ | 夏天 | — | — | [ocean] 吃著冰涼西瓜去海邊玩耍的夏天 | We eat sweet watermelon during hot summer afternoons. — 我們在炎熱的夏天午後吃甜美的西瓜。 |
| `w_600_autumn` | **autumn** | `noun` (名詞) /ˈɔː.təm/ | 秋天 | — | — | [forest] 紅橘楓葉紛飛的涼爽秋天 | Orange maple leaves fall gently in crisp autumn. — 橘紅色的楓葉在涼爽的秋天輕輕飄落。 |
| `w_600_winter` | **winter** | `noun` (名詞) /ˈwɪn.tər/ | 冬天 | — | — | [mountain] 白雪紛飛堆雪人的快樂冬天 | Children wear warm scarves and hats in winter. — 孩子們在冬天戴上溫暖的圍巾和帽子。 |
| `w_600_holiday` | **holiday** | `noun` (名詞) /ˈhɑː.lə.deɪ/ | 假日；節日 | — | — | [city] 掛起彩帶與禮物慶祝快樂假日 | Our whole family travels together during the winter holiday. — 我們全家人會在寒假期間一起去旅行。 |
| `w_600_hobby` | **hobby** | `noun` (名詞) /ˈhɑː.bi/ | 興趣；嗜好 | — | — | [classroom] 畫畫、集郵和彈琴等有趣興趣 | Painting nature scenes is Amy's favorite weekend hobby. — 畫自然風景是 Amy 週末最喜歡的興趣。 |
| `w_600_piano` | **piano** | `noun` (名詞) /piˈæn.oʊ/ | 鋼琴 | — | — | [classroom] 黑白琴鍵彈出美妙樂曲的鋼琴 | Bella practices a cheerful melody on the piano. — Bella 在鋼琴上練習一首輕快的旋律。 |
| `w_600_soccer` | **soccer** | `noun` (名詞) /ˈsɑː.kər/ | 足球 | — | — | [meadow] 草地球場上熱血踢足球射門 | Leo and Sam play soccer with friends after school. — Leo 和 Sam 放學後和朋友一起踢足球。 |
| `w_600_puzzle` | **puzzle** | `noun` (名詞) /ˈpʌz.əl/ | 拼圖；謎題 | — | — | [classroom] 動腦拼出完整圖案的彩色拼圖 | We finished a hundred-piece animal puzzle together. — 我們一起完成了一幅一百片的動物拼圖。 |
| `w_600_letter` | **letter** | `noun` (名詞) /ˈlet̬.ər/ | 信件；字母<br><small>另義：（雙義）信件／英文字母</small> | — | — | [city] 貼上郵票寄給遠方朋友的信件 | Lucy writes a friendly letter to Grandma every month. — Lucy 每個月都會寫一封親切的信給奶奶。 |
| `w_600_bake` | **bake** | `verb` (動詞) /beɪk/ | 烘烤 | bake / baked / baked / baking / bakes | warm cheese cookies · a sweet apple pie · soft banana bread | [kitchen] 在烤箱裡烘烤香噴噴的餅乾與蛋糕 | Pip and Benny bake warm cheese cookies together. — Pip 和 Benny 一起烘烤熱呼呼的起司餅乾。 |
| `w_600_brush` | **brush** | `verb` (動詞) /brʌʃ/ | 刷；梳理<br><small>另義：（名詞）刷子；畫筆</small> | brush / brushed / brushed / brushing / brushes | my clean teeth · the puppy's soft fur · dust off the desk | [kitchen] 早晚用牙刷把牙齒刷得閃閃發亮 | Always brush your teeth cleanly before sleeping. — 睡覺前一定要把牙齒刷乾淨。 |
| `w_600_carry` | **carry** | `verb` (動詞) /ˈker.i/ | 搬運；攜帶 | carry / carried / carried / carrying / carries | the heavy basket · a yellow backpack · some library books | [meadow] 小熊 Benny 抱起裝滿蘋果的籃子 | Benny helps carry the heavy picnic basket. — Benny 幫忙提沉重的野餐籃。 |
| `w_600_check` | **check** | `verb` (動詞) /tʃek/ | 檢查；確認<br><small>另義：（名詞）支票；檢查標記</small> | check / checked / checked / checking / checks | the spelling answers · the study schedule · the school backpack | [classroom] 拿著檢核表仔細確認每一項答案 | Check your homework carefully before handing it in. — 交作業前請仔細檢查一次。 |
| `w_600_clean` | **clean** | `verb` (動詞) /kliːn/ | 打掃；清理<br><small>另義：（形容詞）乾淨的</small> | clean / cleaned / cleaned / cleaning / cleans | the messy bedroom · the wooden desk · paint brushes | [kitchen] 拿起掃把跟抹布把房間打掃乾淨 | We clean our classroom together every Friday. — 我們每個星期五一起打掃教室。 |
| `w_600_count` | **count** | `verb` (動詞) /kaʊnt/ | 數數；計算 | count / counted / counted / counting / counts | shiny gold coins · colorful star stickers · red apples | [classroom] 一二三四數著存錢筒裡的起司金幣 | Noah counts his golden coins one by one. — Noah 一個一個數他的金幣。 |
| `w_600_enjoy` | **enjoy** | `verb` (動詞) /ɪnˈdʒɔɪ/ | 享受；喜愛 | enjoy / enjoyed / enjoyed / enjoying / enjoys | the sunny picnic · reading adventure books · delicious fruit salad | [meadow] 開心地在草地上享受陽光與音樂 | All the friends enjoy the music festival. — 所有朋友都很享受這場音樂節。 |
| `w_600_feed` | **feed** | `verb` (動詞) /fiːd/ | 餵食 | feed / fed / fed / feeding / feeds | the little ducks · the hungry puppy · our orange cat | [meadow] 在池塘邊溫柔地餵小鴨吃飼料 | Grandpa helps feed the hungry ducks at the pond. — 爺爺在池塘邊幫忙餵飢餓的鴨子。 |
| `w_600_finish` | **finish** | `verb` (動詞) /ˈfɪn.ɪʃ/ | 完成；結束 | finish / finished / finished / finishing / finishes | the English homework · a giant puzzle · the healthy lunch | [classroom] 高舉雙手慶祝把作業全部完成 | Leo finishes his math homework before dinner. — Leo 在晚餐前完成了他的數學作業。 |
| `w_600_follow` | **follow** | `verb` (動詞) /ˈfɑː.loʊ/ | 跟隨；遵守 | follow / followed / followed / following / follows | the forest trail · the classroom rules · our wise guide | [forest] 沿著森林腳印跟隨領隊前進 | Follow the painted trail markers through the park. — 沿著油漆路標走過公園。 |
| `w_600_forget` | **forget** | `verb` (動詞) /fərˈɡet/ | 忘記 | forget / forgot / forgotten / forgetting / forgets | my school backpack · my blue umbrella · important spelling words | [classroom] 哎呀出門忘記帶傘的俏皮驚呼 | Do not forget to pack your water bottle today! — 今天可別忘記把水壺放進包包喔！ |
| `w_600_guess` | **guess** | `verb` (動詞) /ɡes/ | 猜測 | guess / guessed / guessed / guessing / guesses | the secret riddle · the mystery animal · the right number | [classroom] 摸著下巴猜猜看禮物盒裡裝什麼 | Can you guess which fruit is inside the bag? — 你能猜猜看袋子裡面是哪一種水果嗎？ |
| `w_600_invite` | **invite** | `verb` (動詞) /ɪnˈvaɪt/ | 邀請 | invite / invited / invited / inviting / invites | four best friends · new neighbors · the whole class | [meadow] 送出彩色邀請卡請大家來派對 | Bella invites all her friends to the garden party. — Bella 邀請所有朋友來參加花園派對。 |
| `w_600_join` | **join** | `verb` (動詞) /dʒɔɪn/ | 加入；參加 | join / joined / joined / joining / joins | the school art club · our soccer team · the reading circle | [meadow] 熱情邀請新同學一起加入足球隊 | Come join our reading club after lunch! — 午餐後來加入我們的閱讀社團吧！ |
| `w_600_learn` | **learn** | `verb` (動詞) /lɜːrn/ | 學習 | learn / learned / learned / learning / learns | five new words · how plants grow · a cheerful English song | [classroom] 在教室裡開心地學習新知識 | Mia learns five useful English words every morning. — Mia 每天早上學習五個實用的英文單字。 |
| `w_600_paint` | **paint** | `verb` (動詞) /peɪnt/ | 彩繪；塗漆 | paint / painted / painted / painting / paints | a sunny mountain scene · the wooden birdhouse · bright blue waves | [classroom] 拿著調色盤與畫筆繪出彩色風景 | We paint colorful stars on the wooden birdhouse. — 我們在木頭鳥屋上畫出五彩繽紛的星星。 |
| `w_600_pack` | **pack** | `verb` (動詞) /pæk/ | 打包；收拾 | pack / packed / packed / packing / packs | the school backpack · snacks for the trip · warm winter clothes | [kitchen] 把衣物與地圖整齊收進行李箱 | Leo packs a flashlight and snacks for camp. — Leo 為露營打包了手電筒和點心。 |
| `w_600_pick` | **pick** | `verb` (動詞) /pɪk/ | 採摘；挑選 | pick / picked / picked / picking / picks | ripe red strawberries · a shiny picture book · yellow flowers | [meadow] 在果園籃子裡採摘鮮紅草莓 | Bella picks sweet red berries in the morning. — Bella 在早晨採摘香甜的紅莓果。 |
| `w_600_plant` | **plant** | `verb` (動詞) /plænt/ | 種植<br><small>另義：（名詞）植物；工廠</small> | plant / planted / planted / planting / plants | sunflower seeds · little green trees · tomato sprouts | [meadow] 拿著小鏟子在土裡種下向日葵種子 | Students plant young trees around the schoolyard. — 學生們在校園周圍種下小樹苗。 |
| `w_600_practice` | **practice** | `verb` (動詞) /ˈpræk.tɪs/ | 練習 | practice / practiced / practiced / practicing / practices | speaking English · the piano song · new spelling words | [classroom] 每天反覆練習鋼琴和英語發音 | Emma practices English aloud for ten minutes daily. — Emma 每天大聲練習說英文十分鐘。 |
| `w_600_send` | **send** | `verb` (動詞) /send/ | 寄送；傳送 | send / sent / sent / sending / sends | a colorful postcard · a warm thank-you card · a kind message | [city] 把寫好的明信片投入紅色郵筒 | We send a bright postcard from the seaside town. — 我們從海濱小鎮寄出一張亮麗的明信片。 |
| `w_600_study` | **study** | `verb` (動詞) /ˈstʌd.i/ | 研讀；學習 | study / studied / studied / studying / studies | animal science facts · ten flashcard words · for the spelling bee | [classroom] 戴上眼鏡認真在書桌研讀百科 | Ollie and Sam study ocean animals in science class. — Ollie 和 Sam 在自然課研究海洋動物。 |
| `w_600_teach` | **teach** | `verb` (動詞) /tiːtʃ/ | 教導 | teach / taught / taught / teaching / teaches | English to my cousin · younger classmates · useful grammar tips | [classroom] Ollie 在黑板前溫柔教導大家英文 | Ollie teaches Pip how to form past tense verbs. — Ollie 教導 Pip 如何變化過去式動詞。 |
| `w_600_visit` | **visit** | `verb` (動詞) /ˈvɪz.ɪt/ | 拜訪；參觀 | visit / visited / visited / visiting / visits | the science museum · Grandma in the village · the city zoo | [city] 提著小禮物去拜訪外婆與參觀博物館 | Our class will visit the dinosaur museum next week. — 我們班下週要去參觀恐龍博物館。 |
| `w_600_wear` | **wear** | `verb` (動詞) /wer/ | 穿戴 | wear / wore / worn / wearing / wears | a red explorer beret · a warm yellow scarf · clean running shoes | [meadow] 戴上亮眼帽子和球鞋準備出發 | Tom loves to wear his cute blue cap outside. — Tom 喜歡戴著他可愛的藍色帽子出門。 |
| `w_600_busy` | **busy** | `adj` (形容詞) /ˈbɪz.i/ | 忙碌的 | — | — | [meadow] 從早忙到晚採蜜的勤勞小蜜蜂 | The busy bee flies from flower to flower all day. — 忙碌的小蜜蜂整天從一朵花飛到另一朵花。 |
| `w_600_calm` | **calm** | `adj` (形容詞) /kɑːm/ | 平靜的；冷靜的 | — | — | [ocean] 微風輕拂如鏡子般平靜的湖水 | Take a deep breath and stay calm before the quiz. — 小考前深呼吸並保持冷靜。 |
| `w_600_cheap` | **cheap** | `adj` (形容詞) /tʃiːp/ | 便宜的 | — | — | [city] 只花兩枚金幣就買到的划算貼紙包 | These cute animal stickers are nice and cheap! — 這些可愛的動物貼紙既好看又便宜！ |
| `w_600_clear` | **clear** | `adj` (形容詞) /klɪr/ | 清澈的；晴朗的<br><small>另義：清楚明白的；（動詞）清理</small> | — | — | [ocean] 一眼就能看見水底小魚的清澈溪流 | We can see bright pebbles in the clear river. — 我們能在清澈的河水裡看到亮晶晶的卵石。 |
| `w_600_cool` | **cool** | `adj` (形容詞) /kuːl/ | 涼爽的；酷的<br><small>另義：冷靜的；（動詞）使冷卻</small> | — | — | [forest] 樹蔭下吹來陣陣涼爽微風 | A cool autumn breeze blows through the green leaves. — 一陣涼爽的秋風吹過綠葉。 |
| `w_600_dark` | **dark** | `adj` (形容詞) /dɑːrk/ | 黑暗的；深色的 | — | — | [night] 漆黑夜空中需要手電筒照明 | Turn on a flashlight inside the dark cave. — 在漆黑的洞穴裡打開手電筒。 |
| `w_600_dry` | **dry** | `adj` (形容詞) /draɪ/ | 乾燥的 | — | — | [meadow] 大太陽下很快就曬乾的乾淨衣服 | Keep your library books dry on rainy days. — 下雨天要讓圖書館的書保持乾燥喔。 |
| `w_600_empty` | **empty** | `adj` (形容詞) /ˈemp.ti/ | 空的 | — | — | [kitchen] 吃光光變得空空如也的點心碗 | Benny ate all the berries, so the basket is empty! — Benny 把莓果都吃光了，所以籃子空了！ |
| `w_600_fresh` | **fresh** | `adj` (形容詞) /freʃ/ | 新鮮的 | — | — | [kitchen] 剛從菜園採回來水嫩新鮮的蔬菜 | Fresh garden vegetables make our soup taste amazing. — 新鮮的菜園蔬菜讓我們的湯喝起來超棒。 |
| `w_600_full` | **full** | `adj` (形容詞) /fʊl/ | 滿的；吃飽的<br><small>另義：完整的；忙碌的</small> | — | — | [kitchen] 裝得滿滿噹噹的蘋果籃 | Our picnic basket is full of sweet fruit and bread. — 我們的野餐籃裝滿了香甜的水果和麵包。 |
| `w_600_heavy` | **heavy** | `adj` (形容詞) /ˈhev.i/ | 沉重的 | — | — | [classroom] 裝滿百科全書非常沉重的大箱子 | Two friends lift the heavy box of books together. — 兩個朋友一起搬起這箱沉重的書。 |
| `w_600_hungry` | **hungry** | `adj` (形容詞) /ˈhʌŋ.ɡri/ | 飢餓的 | — | — | [kitchen] 肚子咕嚕叫好想吃起司披薩 | Playing soccer makes Leo feel very hungry! — 踢完足球讓 Leo 覺得好餓喔！ |
| `w_600_lazy` | **lazy** | `adj` (形容詞) /ˈleɪ.zi/ | 懶洋洋的 | — | — | [meadow] 曬太陽懶洋洋伸懶腰的樹懶 | The sleepy cat enjoys a lazy Sunday afternoon. — 愛睏的小貓享受著懶洋洋的星期天午後。 |
| `w_600_lucky` | **lucky** | `adj` (形容詞) /ˈlʌk.i/ | 幸運的 | — | — | [meadow] 在草地找到四葉幸運草的開心時刻 | Bella found a lucky four-leaf clover in the park. — Bella 在公園裡找到一片四葉幸運草。 |
| `w_600_noisy` | **noisy** | `adj` (形容詞) /ˈnɔɪ.zi/ | 吵鬧的 | — | — | [city] 叭叭喇叭聲此起彼落的熱鬧街道 | The city street gets noisy during rush hour. — 尖峰時間的城市街道變得很吵鬧。 |
| `w_600_proud` | **proud** | `adj` (形容詞) /praʊd/ | 驕傲的；自豪的 | — | — | [classroom] 完成作品後自信又驕傲的微笑 | Pip feels proud of his neat English notebook. — Pip 對自己整齊的英文筆記本感到很自豪。 |
| `w_600_safe` | **safe** | `adj` (形容詞) /seɪf/ | 安全的 | — | — | [city] 戴好安全帽安全騎腳踏車 | Wearing a helmet keeps your head safe on bikes. — 騎腳踏車戴安全帽能保護頭部安全。 |
| `w_600_tired` | **tired** | `adj` (形容詞) /taɪrd/ | 疲累的 | — | — | [night] 爬完山後打呵欠想睡覺的疲累模樣 | After climbing the hill, Benny felt happily tired. — 爬完山後，Benny 覺得累但很開心。 |
| `w_600_always` | **always** | `adv` (副詞) /ˈɔːl.weɪz/ | 總是 | — | — | [kitchen] 每天飯前一定乖乖洗手的好習慣 | Pip always washes his hands before eating dinner. — Pip 吃晚餐前總是會先洗手。 |
| `w_600_often` | **often** | `adv` (副詞) /ˈɔːf.ən/ | 經常；時常 | — | — | [classroom] 經常去圖書館看書的每週日常 | We often borrow storybooks from the library. — 我們經常向圖書館借故事書。 |
| `w_600_never` | **never** | `adv` (副詞) /ˈnev.ər/ | 從不 | — | — | [meadow] 好朋友從不忘記對彼此的承諾 | Good friends never leave litter in the forest. — 好朋友從來不會在森林裡亂丟垃圾。 |
| `w_600_slowly` | **slowly** | `adv` (副詞) /ˈsloʊ.li/ | 慢慢地 | — | — | [meadow] 小烏龜沿著草地一步步慢慢爬 | The little turtle walks slowly across the warm sand. — 小烏龜在溫暖的沙地上慢慢地爬行。 |
| `w_600_quickly` | **quickly** | `adv` (副詞) /ˈkwɪk.li/ | 快速地 | — | — | [meadow] 像閃電一樣快速完成整理動作 | Leo runs quickly across the grassy playground. — Leo 快速地跑過草地操場。 |
| `w_600_happily` | **happily** | `adv` (副詞) /ˈhæp.əl.i/ | 開心地 | — | — | [meadow] 隨著音樂開心地拍手跳舞 | The puppies wag their tails and play happily. — 小狗搖著尾巴開心地玩耍。 |
| `w_600_quietly` | **quietly** | `adv` (副詞) /ˈkwaɪ.ət.li/ | 安靜地 | — | — | [classroom] 在閱讀角安靜翻閱圖畫書 | Children read quietly in the cozy reading corner. — 孩子們在舒適的閱讀角安靜地看書。 |
| `w_600_together` | **together** | `adv` (副詞) /təˈɡeð.ər/ | 一起；共同 | — | — | [meadow] 五位小動物好朋友手拉手一起合作 | All five friends build a snow fort together. — 五個好朋友一起堆了一座雪堡壘。 |

## 750 分 — 進階表達級 (Builder / A1+~A2)（共 240 字）

| 列管編號 (`id`) | 單字 | 詞性 / 音標 | 中文釋義（含多義補充） | 動詞變化 (`base / past / p.p. / V-ing / 3rd`) | Stage 3 受詞片語 (`objects`) | 字義關聯插畫場景 (`illustrationSpec`) | 雙語情境例句 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `w_750_schedule` | **schedule** | `noun` (名詞) /ˈskedʒ.uːl/ | 行程表 | — | — | [classroom] 日曆與時鐘整齊排列著每日計畫 | Tom checks his study schedule every Monday. — Tom 每個星期一都會確認他的讀書行程表。 |
| `w_750_passenger` | **passenger** | `noun` (名詞) /ˈpæs.ən.dʒər/ | 乘客 | — | — | [city] 火車窗邊坐著揮手的快樂乘客 | Every passenger on the train enjoys the mountain view. — 火車上的每一位乘客都欣賞著山景。 |
| `w_750_compass` | **compass** | `noun` (名詞) /ˈkʌm.pəs/ | 指南針 | — | — | [forest] 指著北方的金色探險指南針 | A compass helps hikers find the north direction. — 指南針能幫助健行者找到北方的方向。 |
| `w_750_lantern` | **lantern** | `noun` (名詞) /ˈlæn.tərn/ | 提燈；燈籠 | — | — | [night] 夜晚露營時發光的暖黃提燈 | Bella carried a glowing lantern during the night walk. — Bella 在夜遊時提著一盞發光的燈籠。 |
| `w_750_museum` | **museum** | `noun` (名詞) /mjuːˈziː.əm/ | 博物館 | — | — | [city] 陳列恐龍化石與畫作的博物館 | Our class saw huge dinosaur bones at the museum. — 我們班在博物館看到巨大的恐龍化石。 |
| `w_750_library` | **library** | `noun` (名詞) /ˈlaɪ.brer.i/ | 圖書館 | — | — | [classroom] 擺滿整齊書架的安靜圖書館 | Students borrow science books from the city library. — 學生們從市立圖書館借科學書籍。 |
| `w_750_bridge` | **bridge** | `noun` (名詞) /brɪdʒ/ | 橋樑 | — | — | [ocean] 橫跨藍色河面的美麗拱橋 | The stone bridge connects two peaceful villages. — 這座石橋連接了兩個寧靜的村莊。 |
| `w_750_island` | **island** | `noun` (名詞) /ˈaɪ.lənd/ | 島嶼 | — | — | [ocean] 藍色大海中央有著椰子樹的小島 | We sailed a wooden boat to a sunny green island. — 我們駕著木船航向一座陽光綠島。 |
| `w_750_volcano` | **volcano** | `noun` (名詞) /vɑːlˈkeɪ.noʊ/ | 火山 | — | — | [mountain] 科學小實驗模擬冒泡泡的火山模型 | Our group made a baking-soda volcano for the science fair. — 我們這組為科學展覽做了一個小蘇打火山模型。 |
| `w_750_planet` | **planet** | `noun` (名詞) /ˈplæn.ɪt/ | 行星 | — | — | [night] 太空中有光環的美麗行星 | Saturn is a giant planet with bright icy rings. — 土星是一顆擁有明亮冰環的巨型行星。 |
| `w_750_journal` | **journal** | `noun` (名詞) /ˈdʒɜːr.nəl/ | 日誌；日記 | — | — | [classroom] 寫滿每天冒險記錄與貼紙的日記本 | Maya writes three new English words in her journal. — Maya 在她的日記本寫下三個新的英文單字。 |
| `w_750_festival` | **festival** | `noun` (名詞) /ˈfes.tɪ.vəl/ | 節慶；慶典 | — | — | [city] 掛滿彩旗與氣球的熱鬧嘉年華會 | The spring lantern festival attracts families from everywhere. — 春季燈節吸引了各地的家庭前來參加。 |
| `w_750_adventure` | **adventure** | `noun` (名詞) /ədˈven.tʃər/ | 冒險 | — | — | [forest] 展開藏寶地圖準備踏上冒險之旅 | Learning a new language is an exciting adventure! — 學習一種新語言是一場令人興奮的冒險！ |
| `w_750_protect` | **protect** | `verb` (動詞) /prəˈtekt/ | 保護 | protect / protected / protected / protecting / protects | the green forest · wild ocean animals · our clean rivers | [forest] 張開雙手保護綠色森林與地球 | We must protect wild animals and clean forests. — 我們必須保護野生動物和乾淨的森林。 |
| `w_750_invent` | **invent** | `verb` (動詞) /ɪnˈvent/ | 發明 | invent / invented / invented / inventing / invents | a helpful cleaning robot · a solar toy car · a clever board game | [classroom] 腦袋亮起燈泡發明酷炫小機器 | Pip wants to invent a robot that cleans bedrooms. — Pip 想發明一台會打掃房間的機器人。 |
| `w_750_collect` | **collect** | `verb` (動詞) /kəˈlekt/ | 收集 | collect / collected / collected / collecting / collects | shiny sea shells · colorful autumn leaves · interesting stickers | [meadow] 把閃亮貝殼與貼紙收進圖鑑盒 | Bella collects shiny stickers in her album. — Bella 在她的圖鑑本裡收集閃亮貼紙。 |
| `w_750_repair` | **repair** | `verb` (動詞) /rɪˈper/ | 修理 | repair / repaired / repaired / repairing / repairs | the broken bicycle wheel · a wooden chair · the torn storybook | [city] 拿著扳手細心修好腳踏車輪胎 | Benny helps repair Leo’s broken bicycle wheel. — Benny 幫忙修理 Leo 壞掉的腳踏車輪子。 |
| `w_750_discover` | **discover** | `verb` (動詞) /dɪˈskʌv.ər/ | 發現 | discover / discovered / discovered / discovering / discovers | a tiny glowing mushroom · a hidden forest trail · an ancient fossil | [forest] 用放大鏡在樹葉下發現瓢蟲祕密 | Pip discovered a tiny glowing mushroom in the woods. — Pip 在樹林裡發現了一朵發光的小蘑菇。 |
| `w_750_prepare` | **prepare** | `verb` (動詞) /prɪˈper/ | 準備 | prepare / prepared / prepared / preparing / prepares | fresh fruit salad · a neat study schedule · the art supplies | [kitchen] 列好清單把食材和道具都準備妥當 | We prepare fresh fruit salad for the class party. — 我們為班級派對準備新鮮水果沙拉。 |
| `w_750_explain` | **explain** | `verb` (動詞) /ɪkˈspleɪn/ | 解釋；說明 | explain / explained / explained / explaining / explains | the grammar rule · the science experiment · a tricky math puzzle | [classroom] Ollie 指著黑板清楚講解文法規則 | Ollie explains the grammar rule clearly with examples. — Ollie 用例子清楚地解釋這個文法規則。 |
| `w_750_remember` | **remember** | `verb` (動詞) /rɪˈmem.bər/ | 記得 | remember / remembered / remembered / remembering / remembers | every new word · the library rules · all the fun stories | [classroom] 腦海裡叮咚亮起想起來的燈泡 | Reviewing flashcards helps you remember every word. — 複習單字卡可以幫助你記得每一個單字。 |
| `w_750_travel` | **travel** | `verb` (動詞) /ˈtræv.əl/ | 旅行 | travel / traveled / traveled / traveling / travels | to a sunny island · by fast red train · across green mountains | [city] 拉著行李箱搭乘飛機和火車去旅行 | Our family loves to travel by train every summer. — 我們家每年夏天都喜歡搭火車去旅行。 |
| `w_750_choose` | **choose** | `verb` (動詞) /tʃuːz/ | 選擇 | choose / chose / chosen / choosing / chooses | a favorite ice cream · an exciting storybook · a bright blue hat | [kitchen] 在好多種口味中選出最喜歡的那個 | You can choose your favorite ice cream flavor at the shop. — 你可以在店裡選擇你最喜歡的冰淇淋口味。 |
| `w_750_grow` | **grow** | `verb` (動詞) /ɡroʊ/ | 成長；種植 | grow / grew / grown / growing / grows | tall yellow sunflowers · fresh green vegetables · stronger every year | [meadow] 小嫩芽喝水曬太陽慢慢長成大花朵 | Sunflowers grow taller under the warm spring sun. — 向日葵在溫暖春陽下越長越高。 |
| `w_750_delicious` | **delicious** | `adj` (形容詞) /dɪˈlɪʃ.əs/ | 美味的 | — | — | [kitchen] 香味四溢、讓動物夥伴流口水的蛋糕 | Grandma’s apple pie tastes sweet and delicious. — 奶奶的蘋果派吃起來又甜又美味。 |
| `w_750_creative` | **creative** | `adj` (形容詞) /kriˈeɪ.tɪv/ | 有創意的 | — | — | [classroom] 用色紙與畫筆做出獨一無二的點子 | Lucy decorated her sticker scene in a creative way. — Lucy 用非常有創意的方式佈置她的貼紙場景。 |
| `w_750_careful` | **careful** | `adj` (形容詞) /ˈker.fəl/ | 小心的 | — | — | [forest] 小心翼翼端著滿杯水走過獨木橋 | Be careful when you cross the busy street. — 過忙碌的馬路時請務必小心。 |
| `w_750_clever` | **clever** | `adj` (形容詞) /ˈklev.ər/ | 聰明的 | — | — | [classroom] 想出絕妙解法完成難題的機靈神情 | The clever little fox solved the tricky riddle in seconds! — 聰明的小狐狸幾秒鐘就解開了困難的謎題！ |
| `w_750_healthy` | **healthy** | `adj` (形容詞) /ˈhel.θi/ | 健康的 | — | — | [meadow] 吃蔬菜水果又運動的元氣健康狀態 | Fresh vegetables and daily exercise keep us healthy. — 新鮮蔬菜與每天運動讓我們保持健康。 |
| `w_750_polite` | **polite** | `adj` (形容詞) /pəˈlaɪt/ | 有禮貌的 | — | — | [classroom] 雙手遞出禮物說謝謝的優雅禮貌 | Saying thank you is a polite habit everywhere. — 說謝謝在任何地方都是有禮貌的好習慣。 |
| `w_750_actor` | **actor** | `noun` (名詞) /ˈæk.tər/ | 演員 | — | — | [city] 站在溫暖聚光燈下鞠躬謝幕的舞台主角 | The young actor smiled warmly under the bright stage lights. — 年輕的演員在明亮的舞台燈光下親切地微笑。 |
| `w_750_chef` | **chef** | `noun` (名詞) /ʃef/ | 主廚；廚師 | — | — | [kitchen] 戴著白色高帽在廚房裡攪拌濃湯的廚師 | The chef cooked a hot bowl of vegetable soup for lunch. — 主廚為午餐煮了一碗熱騰騰的蔬菜湯。 |
| `w_750_coach` | **coach** | `noun` (名詞) /koʊtʃ/ | 教練<br><small>另義：（名詞）長途巴士；（動詞）指導</small> | — | — | [meadow] 吹著哨子在草地指導小隊員練習傳球 | Our coach taught us a smart trick during soccer practice. — 我們的教練在足球練習時教了一個聰明的技巧。 |
| `w_750_guest` | **guest** | `noun` (名詞) /ɡest/ | 客人；賓客 | — | — | [kitchen] 微笑端上熱茶與點心迎接來訪的朋友 | Mom poured warm tea for every guest at our home. — 媽媽為我們家的每位客人都倒了溫熱的茶。 |
| `w_750_guide` | **guide** | `noun` (名詞) /ɡaɪd/ | 導遊；嚮導<br><small>另義：（名詞）指南；（動詞）引導</small> | — | — | [mountain] 舉著小旗子在山林步道前講解自然生態 | A friendly guide showed us the old temple on the hill. — 親切的導遊帶我們參觀山丘上的古老廟宇。 |
| `w_750_scientist` | **scientist** | `noun` (名詞) /ˈsaɪ.ən.tɪst/ | 科學家 | — | — | [classroom] 穿著白袍透過顯微鏡觀察葉片紋理的人 | The scientist studied clean river water inside a bright lab. — 那位科學家在明亮的實驗室裡研究乾淨的河水。 |
| `w_750_band` | **band** | `noun` (名詞) /bænd/ | 樂團<br><small>另義：（名詞）髮帶；條帶</small> | — | — | [city] 三名同學合奏吉他與鼓的校園演奏組合 | Our school band played a happy song after the game. — 我們學校的樂團在比賽後演奏了輕快的歌曲。 |
| `w_750_club` | **club** | `noun` (名詞) /klʌb/ | 社團；俱樂部 | — | — | [classroom] 下課後大家圍坐教室桌面一起下棋聊天 | Bella joined the chess club because she loves smart games. — Bella 參加了西洋棋社團，因為她喜歡動腦遊戲。 |
| `w_750_contest` | **contest** | `noun` (名詞) /ˈkɑːn.test/ | 比賽；競賽 | — | — | [classroom] 牆上掛滿小朋友繪畫作品的校園比賽現場 | Pip won second place in the school drawing contest. — Pip 在學校的繪畫比賽中贏得了第二名。 |
| `w_750_exam` | **exam** | `noun` (名詞) /ɪɡˈzæm/ | 考試；測驗 | — | — | [classroom] 書桌上整齊放著試卷、鉛筆與橡皮擦 | Ollie studied quietly for the math exam all afternoon. — Ollie 整個下午都在安靜地準備數學考試。 |
| `w_750_grade` | **grade** | `noun` (名詞) /ɡreɪd/ | 年級<br><small>另義：（名詞）成績；等級</small> | — | — | [classroom] 背著書包走進五年級明亮教室的小朋友 | My older sister is in fifth grade at this school. — 我姊姊在這所學校讀五年級。 |
| `w_750_history` | **history** | `noun` (名詞) /ˈhɪs.tə.ri/ | 歷史 | — | — | [classroom] 攤開在木桌上畫著古老建築的泛黃卷軸 | We read a fascinating story about island history today. — 我們今天讀了一段關於海島歷史的有趣故事。 |
| `w_750_poem` | **poem** | `noun` (名詞) /ˈpoʊ.əm/ | 詩；詩歌 | — | — | [meadow] 在微風吹拂的草地上寫滿押韻短句的本子 | Bella wrote a sweet poem about spring rain and flowers. — Bella 寫了一首關於春雨與花朵的優美小詩。 |
| `w_750_stage` | **stage** | `noun` (名詞) /steɪdʒ/ | 舞台<br><small>另義：（名詞）階段</small> | — | — | [city] 拉開紅色布幕並點亮腳燈的木頭表演台 | The little dancers walked onto the wooden stage together. — 小舞者們一起走上了木頭舞台。 |
| `w_750_alarm` | **alarm** | `noun` (名詞) /əˈlɑːrm/ | 警報器；警報<br><small>另義：（名詞）鬧鐘</small> | — | — | [classroom] 牆上亮起紅燈並發出提醒聲響的消防警報器 | The fire alarm rang loudly during our school drill. — 學校演習時，火災警報器大聲響起。 |
| `w_750_computer` | **computer** | `noun` (名詞) /kəmˈpjuː.tər/ | 電腦 | — | — | [classroom] 教室書桌上打開簡報畫面的銀色筆電 | Pip uses the school computer to look up animal facts. — Pip 使用學校的電腦查詢動物資料。 |
| `w_750_email` | **email** | `noun` (名詞) /ˈiː.meɪl/ | 電子郵件 | — | — | [city] 信封圖示從螢幕飛向遠方朋友的連線畫面 | Dad sent an email with photos to Grandma last night. — 爸爸昨晚寄了一封附有照片的電子郵件給奶奶。 |
| `w_750_engine` | **engine** | `noun` (名詞) /ˈen.dʒɪn/ | 引擎；發動機 | — | — | [city] 火車頭裡整齊運轉的金屬齒輪與動力裝置 | The silver train engine hummed softly at the station. — 銀色火車的引擎在車站裡輕聲運轉著。 |
| `w_750_internet` | **internet** | `noun` (名詞) /ˈɪn.tər.net/ | 網際網路；網路 | — | — | [night] 地球周圍閃爍藍色光點與無線訊號波紋 | The internet connects schools across many different countries. — 網際網路將許多不同國家的學校連結在一起。 |
| `w_750_keyboard` | **keyboard** | `noun` (名詞) /ˈkiː.bɔːrd/ | 鍵盤 | — | — | [classroom] 整齊排列英文字母按鍵的白色電腦輸入板 | Leo types slowly on the clean white keyboard. — Leo 在乾淨的白色鍵盤上慢慢打字。 |
| `w_750_robot` | **robot** | `noun` (名詞) /ˈroʊ.bɑːt/ | 機器人 | — | — | [classroom] 會揮手打招呼的圓頭銀色小小科技夥伴 | Our small robot can pick up paper cups by itself. — 我們的小機器人能自己撿起紙杯。 |
| `w_750_screen` | **screen** | `noun` (名詞) /skriːn/ | 螢幕 | — | — | [night] 顯示彩色星空動畫的平整發光顯示面板 | The colorful map appeared clearly on the bright screen. — 彩色的地圖清楚地出現在明亮的螢幕上。 |
| `w_750_brain` | **brain** | `noun` (名詞) /breɪn/ | 大腦；頭腦 | — | — | [classroom] 發出一顆金色小燈泡思考靈感的智慧圖示 | Your brain needs good sleep to learn new things well. — 你的大腦需要充足睡眠才能學好新事物。 |
| `w_750_fever` | **fever** | `noun` (名詞) /ˈfiː.vər/ | 發燒 | — | — | [kitchen] 額頭貼著冰涼退熱貼並拿著體溫計休息 | Benny stayed in bed because he had a mild fever. — Benny 待在床上休息，因為他有點輕微發燒。 |
| `w_750_headache` | **headache** | `noun` (名詞) /ˈhed.eɪk/ | 頭痛 | — | — | [night] 輕扶額頭並喝溫水在安靜房間裡放鬆 | A quiet nap helped Mom recover from her headache. — 安靜的小睡幫助媽媽從頭痛中恢復。 |
| `w_750_heart` | **heart** | `noun` (名詞) /hɑːrt/ | 心臟；愛心<br><small>另義：（名詞）核心；心意</small> | — | — | [meadow] 跑步後噗通噗通跳動充滿活力的紅色愛心 | Running makes your heart beat faster and stay strong. — 跑步會讓你的心臟跳得更快並保持強壯。 |
| `w_750_medicine` | **medicine** | `noun` (名詞) /ˈmed.ə.sən/ | 藥物；藥水 | — | — | [kitchen] 桌邊擺著溫開水與量好刻度的棕色藥水杯 | The doctor gave Leo some medicine after the checkup. — 醫生在檢查後給了 Leo 一些藥物。 |
| `w_750_cave` | **cave** | `noun` (名詞) /keɪv/ | 洞穴；山洞 | — | — | [mountain] 岩石山壁下被藤蔓遮住入口的涼爽石洞 | Two tiny bats slept inside the cool dark cave. — 兩隻小蝙蝠在涼爽陰暗的洞穴裡睡覺。 |
| `w_750_coast` | **coast** | `noun` (名詞) /koʊst/ | 海岸；沿岸 | — | — | [ocean] 白色浪花輕輕拍打彎曲沙岸的藍天海邊 | We rode our bikes along the sunny eastern coast. — 我們沿著陽光灑落的東海岸騎腳踏車。 |
| `w_750_earth` | **earth** | `noun` (名詞) /ɜːrθ/ | 地球<br><small>另義：（名詞）泥土</small> | — | — | [night] 在深藍太空中緩緩自轉的蔚藍綠色星球 | Every living thing on earth needs clean air and water. — 地球上的每個生物都需要乾淨的空氣和水。 |
| `w_750_field` | **field** | `noun` (名詞) /fiːld/ | 田野；草場<br><small>另義：（名詞）領域；運動場</small> | — | — | [meadow] 金黃稻穗與青翠小草隨風起伏的寬廣原野 | Bright sunflowers grew across the wide green field. — 明亮的向日葵長滿了寬闊的綠色田野。 |
| `w_750_flood` | **flood** | `noun` (名詞) /flʌd/ | 洪水；水災 | — | — | [ocean] 大雨過後河水滿出堤防的警示氣象畫面 | Strong walls help protect the village from a flood. — 堅固的堤防能保護村莊免於洪水侵襲。 |
| `w_750_hill` | **hill** | `noun` (名詞) /hɪl/ | 小山；山丘 | — | — | [meadow] 鋪滿柔軟綠草緩緩升起的圓滾滾矮坡 | We flew a red kite on top of the breezy hill. — 我們在微風吹拂的小山頂上放紅色風箏。 |
| `w_750_jungle` | **jungle** | `noun` (名詞) /ˈdʒʌŋ.ɡəl/ | 叢林；熱帶雨林 | — | — | [forest] 茂密藤蔓、蕨類與彩色鸚鵡交織的雨林 | Colorful parrots fly high through the warm green jungle. — 色彩繽紛的鸚鵡在溫暖翠綠的叢林裡高飛。 |
| `w_750_seed` | **seed** | `noun` (名詞) /siːd/ | 種子 | — | — | [meadow] 埋進濕潤棕色花盆泥土裡準備發芽的小豆粒 | Pip planted a tiny bean seed in the sunny garden. — Pip 在陽光灑落的花園裡種下一顆小豆種子。 |
| `w_750_thunder` | **thunder** | `noun` (名詞) /ˈθʌn.dər/ | 雷聲 | — | — | [night] 烏雲密布的夜空中發出隆隆聲響的閃電雲 | We heard distant thunder before the summer rain started. — 在夏雨開始之前，我們聽見了遠方的雷聲。 |
| `w_750_accident` | **accident** | `noun` (名詞) /ˈæk.sə.dənt/ | 意外；事故 | — | — | [city] 斑馬線旁提醒行人放慢腳步的安全標誌 | Slowing down at corners helps prevent a bike accident. — 轉彎時減速有助於預防騎腳踏車發生意外。 |
| `w_750_advice` | **advice** | `noun` (名詞) /ədˈvaɪs/ | 建議；忠告 | — | — | [classroom] 老師微笑傾聽並給予實用學習方向的對話泡 | My teacher gave me helpful advice before my speech. — 老師在我的演講前給了我很有幫助的建議。 |
| `w_750_chore` | **chore** | `noun` (名詞) /tʃɔːr/ | 家事；雜務 | — | — | [kitchen] 拿著抹布與小掃把把家裡整理得亮晶晶 | Setting the dinner table is my favorite daily chore. — 擺放晚餐餐具是我最喜歡的日常家事。 |
| `w_750_diary` | **diary** | `noun` (名詞) /ˈdaɪ.ə.ri/ | 日記；記事本 | — | — | [night] 睡前在暖黃檯燈下用粉紅筆寫下今天的心情 | Leo writes three happy lines in his diary every night. — Leo 每晚都會在他的日記裡寫下三行開心事。 |
| `w_750_dream` | **dream** | `noun` (名詞) /driːm/ | 夢；夢境<br><small>另義：（名詞）夢想；（動詞）作夢</small> | — | — | [night] 彎月雲朵上漂浮著閃亮星星與飛翔氣球 | I had a funny dream about a flying whale last night. — 我昨晚做了一個關於會飛鯨魚的有趣夢。 |
| `w_750_habit` | **habit** | `noun` (名詞) /ˈhæb.ɪt/ | 習慣 | — | — | [kitchen] 在打卡表上每天勾選刷牙與喝水的整齊紀錄 | Brushing teeth after dinner is a very healthy habit. — 晚餐後刷牙是一個非常健康的習慣。 |
| `w_750_hour` | **hour** | `noun` (名詞) /ˈaʊ.ər/ | 小時 | — | — | [classroom] 長針剛好繞完一圈整整六十分鐘的掛鐘 | The train ride to the coast takes about one hour. — 搭火車到海岸大約需要一個小時。 |
| `w_750_menu` | **menu** | `noun` (名詞) /ˈmen.juː/ | 菜單 | — | — | [kitchen] 印著麵食、水果茶與甜點圖片的折頁點餐單 | We checked the menu carefully before ordering our lunch. — 我們在點午餐前仔細地看了菜單。 |
| `w_750_minute` | **minute** | `noun` (名詞) /ˈmɪn.ɪt/ | 分鐘 | — | — | [meadow] 秒針快速走完六十格的圓形運動計時碼錶 | The bus arrives in one minute, so let us hurry. — 公車再過一分鐘就到了，我們快點吧。 |
| `w_750_mistake` | **mistake** | `noun` (名詞) /mɪˈsteɪk/ | 錯誤 | — | — | [classroom] 用橡皮擦溫柔擦去算錯數字準備重算的作業本 | Every mistake helps us learn something new and grow. — 每一個錯誤都能幫助我們學到新事物並成長。 |
| `w_750_note` | **note** | `noun` (名詞) /noʊt/ | 便條；筆記<br><small>另義：（名詞）音符；紙鈔</small> | — | — | [kitchen] 用可愛磁鐵貼在冰箱門上的黃色提醒紙條 | Mom left a short note on the kitchen table for Pip. — 媽媽在廚房桌子上留了一張短便條給 Pip。 |
| `w_750_passport` | **passport** | `noun` (名詞) /ˈpæs.pɔːrt/ | 護照 | — | — | [city] 蓋滿可愛各國出入境圓章的小巧旅行證件 | Always keep your passport safe when you fly abroad. — 出國搭飛機時，一定要把護照收好。 |
| `w_750_recipe` | **recipe** | `noun` (名詞) /ˈres.ə.pi/ | 食譜 | — | — | [kitchen] 寫著麵粉與牛奶比例步驟的彩色烘焙卡片 | Grandma shared her secret cookie recipe with Bella. — 奶奶把她的秘密餅乾食譜分享給 Bella。 |
| `w_750_rule` | **rule** | `noun` (名詞) /ruːl/ | 規則；規定<br><small>另義：（動詞）統治</small> | — | — | [classroom] 貼在教室門口寫著互相尊重與排隊的公約 | Everyone follows the safety rule near the swimming pool. — 大家在游泳池旁邊都遵守安全規則。 |
| `w_750_act` | **act** | `verb` (動詞) /ækt/ | 表演；演戲<br><small>另義：（動詞）行動；表現</small> | act / acted / acted / acting / acts | in the school play · on the bright stage · with the drama club | [city] 戴著可愛帽子在聚光燈下開心演出話劇 | Leo will act as a brave explorer in the play. — Leo 將在話劇裡扮演一位勇敢的探險家。 |
| `w_750_add` | **add** | `verb` (動詞) /æd/ | 增加；相加<br><small>另義：（動詞）補充說</small> | add / added / added / adding / adds | the two small numbers · a pinch of salt · a spoon of honey | [classroom] 在黑板上把兩組蘋果數量合在一起計算 | Please add two spoons of sugar to the lemon tea. — 請在檸檬茶裡加兩匙糖。 |
| `w_750_allow` | **allow** | `verb` (動詞) /əˈlaʊ/ | 允許；准許 | allow / allowed / allowed / allowing / allows | a short water break · five extra minutes · a quick snack break | [meadow] 微笑點頭打開小門歡迎夥伴進入花園玩耍 | The library does not allow loud shouting inside. — 圖書館裡不允許大聲喊叫。 |
| `w_750_record` | **record** | `verb` (動詞) /rɪˈkɔːrd/ | 錄製；記錄<br><small>另義：（名詞）紀錄；唱片</small> | record / recorded / recorded / recording / records | a funny piano song · the science lesson · a short video clip | [classroom] 按下紅點錄音鍵收錄清脆烏克麗麗琴聲 | Pip recorded a short video of the singing birds. — Pip 錄製了一段小鳥唱歌的短影片。 |
| `w_750_repeat` | **repeat** | `verb` (動詞) /rɪˈpiːt/ | 重複；再說一次 | repeat / repeated / repeated / repeating / repeats | the new English word · the simple dance step · the clear phone number | [classroom] 循環箭頭旁跟著老師再朗讀一遍單字 | Could you please repeat that new word slowly? — 你可以慢慢重複一次那個新單字嗎？ |
| `w_750_charge` | **charge** | `verb` (動詞) /tʃɑːrdʒ/ | 充電<br><small>另義：（動詞）收費；（名詞）費用</small> | charge / charged / charged / charging / charges | the blue tablet · the small camera battery · the red toy robot | [night] 插上電源線後亮起綠色滿格符號的平板電腦 | Dad remembered to charge the camera before our trip. — 爸爸記得在我們旅行前替相機充電。 |
| `w_750_complain` | **complain** | `verb` (動詞) /kəmˈpleɪn/ | 抱怨；反映 | complain / complained / complained / complaining / complains | about the cold soup · about the loud music · to the shop manager | [kitchen] 皺眉指著涼掉的湯碗表達不太滿意的表情 | Benny did not complain even when the rain fell. — 即使下起雨來，Benny 也沒有抱怨。 |
| `w_750_control` | **control** | `verb` (動詞) /kənˈtroʊl/ | 控制；操控<br><small>另義：（名詞）控制權</small> | control / controlled / controlled / controlling / controls | the remote toy car · the small toy drone · the bright stage lights | [meadow] 拿著手把穩穩操控紅色玩具車繞過錐筒 | Leo used a small remote to control his boat. — Leo 用一個小遙控器操控他的船。 |
| `w_750_correct` | **correct** | `verb` (動詞) /kəˈrekt/ | 更正；批改<br><small>另義：（形容詞）正確的</small> | correct / corrected / corrected / correcting / corrects | the math worksheet · the wrong spelling word · the messy homework page | [classroom] 拿著紅筆圈出錯誤字母並寫上正確拼法 | Our teacher helped us correct the spelling mistake. — 我們的老師幫我們更正了拼字錯誤。 |
| `w_750_earn` | **earn** | `verb` (動詞) /ɜːrn/ | 賺取；獲得<br><small>另義：（動詞）贏得（信任）</small> | earn / earned / earned / earning / earns | three shiny gold stars · a new reading badge · some extra pocket money | [kitchen] 幫忙澆花整理房間後開心獲得閃亮金星貼紙 | Bella helped wash dishes to earn a shiny star. — Bella 幫忙洗碗來獲得一顆閃亮的星星。 |
| `w_750_exercise` | **exercise** | `verb` (動詞) /ˈek.sər.saɪz/ | 運動；鍛鍊<br><small>另義：（名詞）運動；練習題</small> | exercise / exercised / exercised / exercising / exercises | in the sunny park · at the school gym · with a jump rope | [meadow] 清晨在青草地上做伸展體操保持滿滿活力 | We exercise in the sunny park every Saturday morning. — 我們每個星期六早上都在陽光灑落的公園運動。 |
| `w_750_review` | **review** | `verb` (動詞) /rɪˈvjuː/ | 複習；檢視<br><small>另義：（名詞）評論；複習</small> | review / reviewed / reviewed / reviewing / reviews | the history notes · the spelling flash cards · the science chapter | [classroom] 考前翻開整齊筆記再把重點仔細看一遍 | Students review their notes together before the history quiz. — 學生們在歷史小考前一起複習筆記。 |
| `w_750_float` | **float** | `verb` (動詞) /floʊt/ | 漂浮；浮起 | float / floated / floated / floating / floats | in the calm pool · on the gentle river · across the blue lake | [ocean] 黃色小鴨與泳圈輕輕漂在平靜藍色水面上 | A green leaf boat floats gently across the pond. — 一艘綠色樹葉小船輕輕漂過池塘。 |
| `w_750_suggest` | **suggest** | `verb` (動詞) /səɡˈdʒest/ | 建議；提議 | suggest / suggested / suggested / suggesting / suggests | a fun board game · a quiet picnic spot · a healthy fruit snack | [classroom] 舉手說出有趣班遊點子獲得同學點頭贊成 | Ollie suggested a sunny picnic near the tall bridge. — Ollie 建議在大橋附近進行陽光野餐。 |
| `w_750_freeze` | **freeze** | `verb` (動詞) /friːz/ | 結冰；冷凍 | freeze / froze / frozen / freezing / freezes | the sweet berries · the orange juice · the fresh soup | [kitchen] 透明冰格裡的水在低溫下慢慢結成晶亮方塊 | Water freezes into hard clear ice below zero degrees. — 水在零度以下會結成堅硬透明的冰。 |
| `w_750_greet` | **greet** | `verb` (動詞) /ɡriːt/ | 問候；迎接 | greet / greeted / greeted / greeting / greets | the new exchange student · the friendly bus driver · every smiling guest | [city] 站在門口熱情揮手微笑迎接遠道而來的夥伴 | We greet our neighbors politely every morning outside. — 我們每天早上都在門外有禮貌地問候鄰居。 |
| `w_750_hang` | **hang** | `verb` (動詞) /hæŋ/ | 懸掛；吊掛 | hang / hung / hung / hanging / hangs | the clean towel · the bright lantern · the wet jacket | [kitchen] 把洗好曬乾的外套整齊掛在木頭衣帽架上 | Please hang your wet raincoat on the wooden hook. — 請把你的濕雨衣掛在木頭掛鉤上。 |
| `w_750_introduce` | **introduce** | `verb` (動詞) /ˌɪn.trəˈduːs/ | 介紹 | introduce / introduced / introduced / introducing / introduces | the new science teacher · a shy new classmate · the clever puppet show | [classroom] 站在台前微笑向全班介紹新加入的轉學生 | Benny introduced his cousin to everyone at the party. — Benny 在派對上把他的表弟介紹給大家。 |
| `w_750_match` | **match** | `verb` (動詞) /mætʃ/ | 配對；相配<br><small>另義：（名詞）比賽；火柴</small> | match / matched / matched / matching / matches | the striped blue socks · the two puzzle pieces · the right color cards | [classroom] 把顏色相同的兩隻襪子配成整齊的一雙 | These bright yellow gloves match your warm winter scarf. — 這雙亮黃色手套和你的保暖圍巾很配。 |
| `w_750_melt` | **melt** | `verb` (動詞) /melt/ | 融化；熔化 | melt / melted / melted / melting / melts | the yellow butter · the soft cheese · the dark chocolate | [mountain] 暖暖春陽照著山頂白雪慢慢化成清澈小水滴 | Warm spring sunlight melted the snow on the hill. — 溫暖的春陽融化了小山上的積雪。 |
| `w_750_miss` | **miss** | `verb` (動詞) /mɪs/ | 錯過；未趕上<br><small>另義：（動詞）想念；思念</small> | miss / missed / missed / missing / misses | the early morning bus · the final train ride · the easy basketball shot | [city] 背著書包跑到站牌旁剛好錯過清晨早班公車 | Hurry up, or we will miss the early train. — 快點，不然我們會錯過早班火車。 |
| `w_750_offer` | **offer** | `verb` (動詞) /ˈɔː.fər/ | 提供；主動給予<br><small>另義：（名詞）提議</small> | offer / offered / offered / offering / offers | a warm cup of tea · a fresh lemon cookie · a helping hand | [kitchen] 雙手端著烤好的檸檬餅乾分享給來訪同學 | Bella offered her yellow umbrella to a younger classmate. — Bella 主動把黃色雨傘借給年紀較小的同學。 |
| `w_750_perform` | **perform** | `verb` (動詞) /pərˈfɔːrm/ | 演出；表演<br><small>另義：（動詞）執行；表現</small> | perform / performed / performed / performing / performs | a lively violin song · a funny magic trick · a short stage dance | [city] 在觀眾掌聲中自信地拉奏小提琴獨奏曲 | The children will perform a joyful dance on Friday. — 孩子們星期五將會演出一段歡樂的舞蹈。 |
| `w_750_press` | **press** | `verb` (動詞) /pres/ | 按；壓<br><small>另義：（名詞）新聞界</small> | press / pressed / pressed / pressing / presses | the green start button · the flat white key · the shiny elevator button | [city] 伸出手指輕輕按下電梯旁邊發亮的向上圓鈕 | Press the green button to start the washing machine. — 按下綠色按鈕就能啟動洗衣機。 |
| `w_750_pretend` | **pretend** | `verb` (動詞) /prɪˈtend/ | 假裝；佯裝 | pretend / pretended / pretended / pretending / pretends | to be a pirate · to fly a plane · to sleep on Mars | [forest] 戴著紙皇冠披上床單開心扮演勇敢的小國王 | Leo loves to pretend that he is a ship captain. — Leo 很喜歡假裝自己是一位船長。 |
| `w_750_raise` | **raise** | `verb` (動詞) /reɪz/ | 舉起；提高<br><small>另義：（動詞）飼養；籌募</small> | raise / raised / raised / raising / raises | both hands · the bright school flag · a colorful wooden sign | [classroom] 在課堂上高高舉起右手準備回答老師問題 | Please raise your hand before you speak in class. — 在課堂上發言之前，請先舉起手。 |
| `w_750_receive` | **receive** | `verb` (動詞) /rɪˈsiːv/ | 收到；接受 | receive / received / received / receiving / receives | a colorful birthday card · a shiny silver medal · a neat parcel box | [kitchen] 從郵差手上開心接過綁著緞帶的生日包裹 | Pip was glad to receive a letter from Ollie. — Pip 很開心收到 Ollie 寄來的信。 |
| `w_750_relax` | **relax** | `verb` (動詞) /rɪˈlæks/ | 放鬆；休息 | relax / relaxed / relaxed / relaxing / relaxes | on the warm sofa · under the oak tree · by the quiet lake | [meadow] 在涼爽樹蔭下深呼吸閉眼享受安靜微風 | Grandpa likes to relax under the big green tree. — 爺爺喜歡在大大的綠樹下放鬆。 |
| `w_750_remind` | **remind** | `verb` (動詞) /rɪˈmaɪnd/ | 提醒 | remind / reminded / reminded / reminding / reminds | the sleepy little brother · every busy club member · the tired team captain | [kitchen] 指著門口掛著的雨傘提醒家人記得帶出門 | Please remind me to bring my library book tomorrow. — 請提醒我明天要帶圖書館借的書。 |
| `w_750_rescue` | **rescue** | `verb` (動詞) /ˈres.kjuː/ | 拯救；救援 | rescue / rescued / rescued / rescuing / rescues | the tiny lost kitten · the stuck paper kite · the wet baby bird | [forest] 消防員溫柔抱下受困在高大樹枝上的小貓咪 | The brave team worked fast to rescue the kitten. — 勇敢的隊伍迅速行動去拯救那隻小貓。 |
| `w_750_able` | **able** | `adj` (形容詞) /ˈeɪ.bəl/ | 能夠的；有能力的 | — | — | [meadow] 靠自己練習後穩穩騎上腳踏車自信微笑 | Bella is now able to swim across the pool. — Bella 現在已經能夠游過整座泳池了。 |
| `w_750_alive` | **alive** | `adj` (形容詞) /əˈlaɪv/ | 活著的；有生氣的 | — | — | [forest] 陽光下的花園裡飛舞著充滿生機的彩色蝴蝶 | The bright forest feels alive with singing birds. — 明亮的森林裡有鳥兒歌唱，顯得生機盎然。 |
| `w_750_bitter` | **bitter** | `adj` (形容詞) /ˈbɪt.ər/ | 苦的；苦澀的<br><small>另義：（形容詞）刺骨的；痛苦的</small> | — | — | [kitchen] 喝了一口沒加糖的黑咖啡後忍不住皺起眉頭 | Dark chocolate tastes slightly bitter without extra sugar. — 不加額外糖分的黑巧克力吃起來有點微苦。 |
| `w_750_boring` | **boring** | `adj` (形容詞) /ˈbɔːr.ɪŋ/ | 無聊的；乏味的 | — | — | [classroom] 托著下巴望著時鐘慢慢走而忍不住打了哈欠 | Waiting inside during a long rainstorm felt boring. — 在漫長的大雨中待在室內覺得好無聊。 |
| `w_750_common` | **common** | `adj` (形容詞) /ˈkɑː.mən/ | 常見的；普遍的<br><small>另義：（形容詞）共同的</small> | — | — | [city] 公園大樹上到處都能看見成群飛舞的小麻雀 | Sparrows are very common birds in our city park. — 麻雀在我們城市的公園裡是非常常見的鳥。 |
| `w_750_convenient` | **convenient** | `adj` (形容詞) /kənˈviː.ni.ənt/ | 方便的；便利的 | — | — | [city] 捷運站出口就在家旁邊走路兩分鐘就能抵達 | Living near the subway station is very convenient. — 住在捷運站附近非常方便。 |
| `w_750_difficult` | **difficult** | `adj` (形容詞) /ˈdɪf.ɪ.kəlt/ | 困難的；費力的 | — | — | [classroom] 面對複雜拼圖托著下巴仔細尋找關鍵角落 | That math puzzle was difficult, yet we solved it. — 那道數學難題很困難，不過我們解開了。 |
| `w_750_digital` | **digital** | `adj` (形容詞) /ˈdɪdʒ.ə.təl/ | 數位的；電子顯示的 | — | — | [night] 發著藍色光芒顯示整點數字的電子手錶 | Benny wears a digital watch to check the time. — Benny 戴著一只數位手錶來看時間。 |
| `w_750_electric` | **electric** | `adj` (形容詞) /ɪˈlek.trɪk/ | 電動的；電力的 | — | — | [city] 插著綠色閃電充電線的安靜環保電動車 | Our city now uses quiet electric buses every day. — 我們的城市現在每天都行駛安靜的電動公車。 |
| `w_750_excellent` | **excellent** | `adj` (形容詞) /ˈek.sə.lənt/ | 優秀的；極佳的 | — | — | [classroom] 考卷右上角蓋著大大的金色星星與優秀印章 | You did an excellent job on your science poster. — 你的科學海報做得非常優秀。 |
| `w_750_foreign` | **foreign** | `adj` (形容詞) /ˈfɔːr.ən/ | 外國的；異國的 | — | — | [city] 掛滿各國繽紛小旗幟的國際文化交流廣場 | Learning a foreign language opens doors to new friends. — 學習外國語言能開啟結交新朋友的大門。 |
| `w_750_giant` | **giant** | `adj` (形容詞) /ˈdʒaɪ.ənt/ | 巨大的；龐大的<br><small>另義：（名詞）巨人</small> | — | — | [ocean] 在深藍海面躍起噴出高高水柱的超巨大鯨魚 | We saw a giant blue whale near the boat. — 我們在船旁邊看見一隻巨大的藍鯨。 |
| `w_750_golden` | **golden** | `adj` (形容詞) /ˈɡoʊl.dən/ | 金色的；金黃的 | — | — | [meadow] 夕陽把整片稻穗與落葉染成閃閃發亮的金黃 | Golden leaves floated down slowly along the park path. — 金黃色的落葉沿著公園小徑緩緩飄下。 |
| `w_750_narrow` | **narrow** | `adj` (形容詞) /ˈnær.oʊ/ | 狹窄的 | — | — | [mountain] 兩側岩石緊靠只能容納一人通過的山間細徑 | Walk carefully along the narrow stone bridge together. — 請小心一起走過這座狹窄的石頭小橋。 |
| `w_750_nervous` | **nervous** | `adj` (形容詞) /ˈnɜːr.vəs/ | 緊張的；不安的 | — | — | [classroom] 上台演講前握著小卡片輕輕深呼吸放鬆 | Pip felt slightly nervous before his first piano solo. — Pip 在第一次鋼琴獨奏前覺得有點緊張。 |
| `w_750_ordinary` | **ordinary** | `adj` (形容詞) /ˈɔːr.dən.er.i/ | 普通的；平常的 | — | — | [kitchen] 平凡又溫馨的週二早晨桌上的吐司與溫牛奶 | It was an ordinary Tuesday until the surprise arrived. — 在驚喜到來之前，這只是個普通的星期二。 |
| `w_750_perfect` | **perfect** | `adj` (形容詞) /ˈpɜːr.fɪkt/ | 完美的；極好的 | — | — | [meadow] 藍天白雲加上微風徐徐最適合野餐的好天氣 | Sunny skies made today perfect for a family picnic. — 晴朗的天空讓今天成為家庭野餐的完美日子。 |
| `w_750_possible` | **possible** | `adj` (形容詞) /ˈpɑː.sə.bəl/ | 可能的 | — | — | [night] 滿天星光下望著望遠鏡想像未來飛向太空 | With steady practice, anything is possible for you. — 只要穩定練習，對你來說什麼都是可能的。 |
| `w_750_precious` | **precious** | `adj` (形容詞) /ˈpreʃ.əs/ | 珍貴的；寶貴的 | — | — | [forest] 雙手小心捧著閃亮寶石與家人的合照相框 | Clean drinking water is a precious gift for everyone. — 乾淨的飲用水是送給每個人的珍貴禮物。 |
| `w_750_silent` | **silent** | `adj` (形容詞) /ˈsaɪ.lənt/ | 寂靜的；安靜的 | — | — | [night] 月光灑落在一片無聲沉睡的安靜圖書館窗邊 | The reading room stayed completely silent during the test. — 閱覽室在測驗期間保持完全安靜。 |
| `w_750_simple` | **simple** | `adj` (形容詞) /ˈsɪm.pəl/ | 簡單的；純樸的 | — | — | [kitchen] 只要三步驟就能完成的清爽水果吐司早餐 | This simple recipe needs only milk, eggs, and flour. — 這個簡單的食譜只需要牛奶、雞蛋和麵粉。 |
| `w_750_strange` | **strange** | `adj` (形容詞) /streɪndʒ/ | 奇怪的；陌生的 | — | — | [forest] 在草叢裡發現一顆發著紫光的奇特條紋石頭 | We heard a strange tapping noise near the window. — 我們在窗戶附近聽見一種奇怪的敲擊聲。 |
| `w_750_useful` | **useful** | `adj` (形容詞) /ˈjuːs.fəl/ | 有用的；實用的 | — | — | [classroom] 整齊收納剪刀、膠帶與尺規的多功能工具箱 | A pocket dictionary is very useful when you travel. — 旅行時帶一本口袋字典非常實用。 |
| `w_750_wild` | **wild** | `adj` (形容詞) /waɪld/ | 野生的；狂野的 | — | — | [forest] 自由奔跑在山林草原之間的可愛梅花鹿 | We spotted a wild deer drinking beside the stream. — 我們發現一隻野生小鹿在小溪旁喝水。 |
| `w_750_abroad` | **abroad** | `adv` (副詞) /əˈbrɔːd/ | 在國外；到國外 | — | — | [ocean] 拖著行李箱搭上飛往遠方國家的白色班機 | My uncle plans to study art abroad next autumn. — 我叔叔計畫明年秋天到國外學藝術。 |
| `w_750_ahead` | **ahead** | `adv` (副詞) /əˈhed/ | 在前面；向前 | — | — | [mountain] 順著指標望向步道前方閃閃發光的終點旗幟 | Look straight ahead and you will see the bridge. — 直直往前看，你就會看到那座橋了。 |
| `w_750_easily` | **easily** | `adv` (副詞) /ˈiː.zə.li/ | 容易地；輕鬆地 | — | — | [meadow] 不費力氣一投就讓小紙球精準掉進籃子裡 | Leo easily finished the short reading quiz on time. — Leo 輕鬆準時地完成了短篇閱讀小考。 |
| `w_750_everywhere` | **everywhere** | `adv` (副詞) /ˈev.ri.wer/ | 到處；處處 | — | — | [meadow] 春天一到草地上開滿白色小雛菊處處都是 | Colorful flowers bloomed everywhere in the spring garden. — 春天的花園裡到處都開滿了彩色花朵。 |
| `w_750_instead` | **instead** | `adv` (副詞) /ɪnˈsted/ | 反而；改為 | — | — | [kitchen] 放下糖果袋改拿桌上新鮮脆甜的紅蘋果 | It rained today, so we painted indoors instead. — 今天下雨了，所以我們改在室內畫畫。 |
| `w_750_perhaps` | **perhaps** | `adv` (副詞) /pərˈhæps/ | 也許；或許 | — | — | [ocean] 抬頭看著微亮雲層猜想等一下也許會放晴 | Perhaps we can visit the science museum this Sunday. — 也許我們這個星期天可以去參觀科學博物館。 |
| `w_750_quite` | **quite** | `adv` (副詞) /kwaɪt/ | 相當；頗 | — | — | [meadow] 秋天傍晚微風吹起來感覺相當涼爽舒適 | The evening breeze near the river felt quite cool. — 河邊傍晚的微風感覺相當涼爽。 |
| `w_750_seldom` | **seldom** | `adv` (副詞) /ˈsel.dəm/ | 很少；難得 | — | — | [classroom] 月曆上好幾個禮拜才偶爾出現一次的打叉記號 | Ollie seldom misses his morning reading time at school. — Ollie 很少錯過他在學校的晨間閱讀時間。 |
| `w_750_during` | **during** | `prep` (介系詞) /ˈdʊr.ɪŋ/ | 在……期間 | — | — | [classroom] 沙漏滴落的這段時間內大家都專心看書 | Everyone stayed quiet during the short piano concert. — 在簡短的鋼琴音樂會期間，大家都保持安靜。 |
| `w_750_through` | **through** | `prep` (介系詞) /θruː/ | 穿過；通過 | — | — | [forest] 小火車鳴笛穿過綠意盎然的長長石頭隧道 | The little train rolled through the green mountain tunnel. — 小火車駛過了翠綠的山中隧道。 |
| `w_750_toward` | **toward** | `prep` (介系詞) /tɔːrd/ | 朝向；向 | — | — | [ocean] 一艘白色帆船乘風朝著金色海島方向前進 | The tiny puppy ran happily toward its smiling owner. — 小狗開心地朝著微笑的主人跑過去。 |
| `w_750_without` | **without** | `prep` (介系詞) /wɪˈðaʊt/ | 沒有；缺少 | — | — | [kitchen] 畫上斜線的小糖罐表示一杯不加糖的清茶 | Benny drank warm green tea without any sugar. — Benny 喝了一杯不加任何糖的溫綠茶。 |
| `w_750_although` | **although** | `conj` (連接詞) /ɔːlˈðoʊ/ | 雖然；儘管 | — | — | [meadow] 撐著小雨傘在微雨中依然開心地踩水花散步 | Although it was raining lightly, we still walked outside. — 雖然下著毛毛雨，我們還是去外面散步。 |
| `w_750_since` | **since** | `conj` (連接詞) /sɪns/ | 因為；既然<br><small>另義：（介系詞）自從</small> | — | — | [classroom] 用箭頭把下雨原因與帶傘結果清楚連在一起 | Since you finished early, you may read quietly. — 既然你提早完成了，你可以安靜地看書。 |
| `w_750_unless` | **unless** | `conj` (連接詞) /ənˈles/ | 除非；如果不 | — | — | [ocean] 兩條路徑分岔提醒除非下大雨否則照常野餐 | We will bike outside unless the rain starts soon. — 除非馬上開始下雨，否則我們會去戶外騎車。 |
| `w_750_whether` | **whether** | `conj` (連接詞) /ˈweð.ər/ | 是否；無論 | — | — | [kitchen] 站在蘋果與香蕉之間猶豫要選擇哪一種點心 | Pip wondered whether the train would arrive on time. — Pip 好奇火車是否會準時抵達。 |
| `w_750_calendar` | **calendar** | `noun` (名詞) /ˈkæl.ən.dər/ | 日曆；月曆 | — | — | [classroom] 圈出重要校外教學日期的壁掛月曆 | Chloe circled our school picnic day on the wall calendar. — Chloe 在牆上的月曆圈出了學校野餐日。 |
| `w_750_notebook` | **notebook** | `noun` (名詞) /ˈnoʊt.bʊk/ | 筆記本 | — | — | [classroom] 寫滿整齊英文筆記的可愛筆記本 | Every student writes new vocabulary in a neat notebook. — 每位學生都在整齊的筆記本寫下新單字。 |
| `w_750_dictionary` | **dictionary** | `noun` (名詞) /ˈdɪk.ʃən.er.i/ | 字典 | — | — | [classroom] 厚實又實用的彩圖英文字典 | An English dictionary helps us check spelling and meaning. — 英文字典能幫助我們確認拼字與字義。 |
| `w_750_treasure` | **treasure** | `noun` (名詞) /ˈtreʒ.ər/ | 寶藏；珍寶 | — | — | [ocean] 裝滿金色起司幣與寶石的冒險寶箱 | The old map led our team to a hidden treasure chest. — 古老地圖引領我們的小隊找到隱藏寶箱。 |
| `w_750_suitcase` | **suitcase** | `noun` (名詞) /ˈsuːt.keɪs/ | 行李箱 | — | — | [city] 貼滿世界各地旅遊貼紙的黃色行李箱 | Bella wheels her bright yellow suitcase onto the train. — Bella 拉著她亮黃色的行李箱上火車。 |
| `w_750_postcard` | **postcard** | `noun` (名詞) /ˈpoʊst.kɑːrd/ | 明信片 | — | — | [ocean] 印著陽光海島風景的旅行明信片 | Leo mailed a sunny island postcard to his best friend. — Leo 寄了一張陽光海島明信片給他最好的朋友。 |
| `w_750_flashlight` | **flashlight** | `noun` (名詞) /ˈflæʃ.laɪt/ | 手電筒 | — | — | [night] 露營夜晚照亮森林步道的手電筒 | Benny holds a strong flashlight during the night hike. — Benny 在夜間健行時拿著明亮的手電筒。 |
| `w_750_waterfall` | **waterfall** | `noun` (名詞) /ˈwɔː.t̬ər.fɑːl/ | 瀑布 | — | — | [forest] 翠綠山谷間飛瀉而下的銀白瀑布 | We heard the cool waterfall splashing behind tall trees. — 我們聽見大樹後方清涼瀑布飛濺的水聲。 |
| `w_750_desert` | **desert** | `noun` (名詞) /ˈdez.ərt/ | 沙漠 | — | — | [mountain] 金色沙丘與仙人掌組成的廣闊沙漠 | Camels walk steadily across the warm golden desert. — 駱駝穩健地走過溫暖的金色沙漠。 |
| `w_750_valley` | **valley** | `noun` (名詞) /ˈvæl.i/ | 山谷 | — | — | [mountain] 兩座青山之間開滿野花的寧靜山谷 | A silver stream winds through the quiet green valley. — 一條銀色小溪蜿蜒流過寧靜的綠色山谷。 |
| `w_750_canyon` | **canyon** | `noun` (名詞) /ˈkæn.jən/ | 峽谷 | — | — | [mountain] 壯麗紅岩層層堆疊的深邃峽谷 | Echoes bounce cheerfully across the deep red canyon. — 回聲在深邃的紅岩峽谷中歡快迴盪。 |
| `w_750_harbor` | **harbor** | `noun` (名詞) /ˈhɑːr.bər/ | 海港；港灣 | — | — | [ocean] 停泊著彩色帆船與漁船的安全港灣 | Dozens of colorful sailboats rest inside the calm harbor. — 數十艘彩色帆船停泊在平靜的港灣裡。 |
| `w_750_castle` | **castle** | `noun` (名詞) /ˈkæs.əl/ | 城堡 | — | — | [mountain] 插著繽紛旗幟的童話石頭城堡 | Stone towers rise high above the hilltop castle. — 石頭高塔高聳在山頂城堡之上。 |
| `w_750_palace` | **palace** | `noun` (名詞) /ˈpæl.əs/ | 宮殿 | — | — | [city] 擁有華麗花園與金頂的歷史宮殿 | Visitors admire the bright lanterns at the royal palace. — 遊客們欣賞著皇家宮殿的明亮燈籠。 |
| `w_750_theater` | **theater** | `noun` (名詞) /ˈθiː.ə.t̬ər/ | 劇院；戲院 | — | — | [city] 紅絨布幕拉開準備上演偶戲的劇院 | Our school watched a funny puppet play at the theater. — 我們全校在劇院看了一場搞笑的木偶劇。 |
| `w_750_concert` | **concert** | `noun` (名詞) /ˈkɑːn.sɜːrt/ | 音樂會；演唱會 | — | — | [city] 舞台燈光閃亮演奏動聽樂章的音樂會 | Leo played his guitar at the spring school concert. — Leo 在學校春季音樂會上彈奏了吉他。 |
| `w_750_artist` | **artist** | `noun` (名詞) /ˈɑːr.tɪst/ | 藝術家 | — | — | [classroom] 戴貝雷帽在畫布上揮灑色彩的藝術家 | The young artist mixed blue and yellow to make green. — 年輕的藝術家把藍色和黃色混出綠色。 |
| `w_750_painter` | **painter** | `noun` (名詞) /ˈpeɪn.t̬ər/ | 畫家 | — | — | [meadow] 在草地寫生畫出美麗向日葵的畫家 | A skillful painter captured the bright sunset on canvas. — 一位巧手畫家在畫布上捕捉了燦爛夕陽。 |
| `w_750_sculptor` | **sculptor** | `noun` (名詞) /ˈskʌlp.tər/ | 雕塑家 | — | — | [city] 用黏土與石膏捏出可愛動物的雕塑家 | The sculptor shaped soft clay into a smiling owl. — 雕塑家把柔軟黏土塑造成一隻微笑的貓頭鷹。 |
| `w_750_captain` | **captain** | `noun` (名詞) /ˈkæp.tɪn/ | 船長；隊長 | — | — | [ocean] 戴著船長帽掌舵領航的勇敢隊長 | The brave captain steered the ship safely through waves. — 勇敢的船長帶領輪船安全穿越海浪。 |
| `w_750_pilot` | **pilot** | `noun` (名詞) /ˈpaɪ.lət/ | 飛行員；機師 | — | — | [city] 駕駛飛機飛越軟綿綿雲海的飛行員 | The friendly pilot greeted passengers before takeoff. — 親切的機師在起飛前向乘客問好。 |
| `w_750_sailor` | **sailor** | `noun` (名詞) /ˈseɪ.lər/ | 水手 | — | — | [ocean] 看著指南針在甲板上張起風帆的水手 | The sailor watched dolphins leaping beside the wooden boat. — 水手看著海豚在木船旁跳躍。 |
| `w_750_doctor` | **doctor** | `noun` (名詞) /ˈdɑːk.tər/ | 醫生 | — | — | [city] 溫柔聽診照顧小動物健康的醫生 | Kind doctor Ollie checks Pip's heartbeat carefully. — 親切的 Ollie 醫生仔細聽診 Pip 的心跳。 |
| `w_750_dentist` | **dentist** | `noun` (名詞) /ˈden.t̬ɪst/ | 牙醫 | — | — | [city] 教大家正確刷牙保護白亮牙齒的牙醫 | Our dentist smiled when she saw Pip's clean teeth. — 我們的牙醫看到 Pip 乾淨的牙齒時微笑了。 |
| `w_750_farmer` | **farmer** | `noun` (名詞) /ˈfɑːr.mər/ | 農夫 | — | — | [meadow] 戴草帽在陽光農場收成玉米與蘋果的農夫 | The cheerful farmer harvests golden corn every autumn. — 開朗的農夫每年秋天都會收割金黃色玉米。 |
| `w_750_gardener` | **gardener** | `noun` (名詞) /ˈɡɑːr.dən.ər/ | 園丁 | — | — | [meadow] 拿著澆花壺細心照顧花朵的園丁 | A patient gardener waters young roses every morning. — 有耐心的園丁每天早上幫玫瑰幼苗澆水。 |
| `w_750_neighbor` | **neighbor** | `noun` (名詞) /ˈneɪ.bər/ | 鄰居 | — | — | [city] 和隔壁鄰居分享現烤蘋果派 | Our friendly neighbor shared fresh peaches from her tree. — 我們親切的鄰居分享了她樹上新鮮的水蜜桃。 |
| `w_750_teammate` | **teammate** | `noun` (名詞) /ˈtiːm.meɪt/ | 隊友 | — | — | [meadow] 傳球助攻互相擊掌加油的棒隊友 | Leo passed the soccer ball to his fast teammate. — Leo 把足球傳給他跑得飛快的隊友。 |
| `w_750_champion` | **champion** | `noun` (名詞) /ˈtʃæm.pi.ən/ | 冠軍；優勝者 | — | — | [meadow] 戴上勝利花環接受掌聲的小冠軍 | Practice and kindness make you a true champion. — 持續練習與善良讓你成為真正的冠軍。 |
| `w_750_medal` | **medal** | `noun` (名詞) /ˈmed.əl/ | 獎牌 | — | — | [classroom] 閃閃發光的金色運動會勝利獎牌 | Pip won a shining gold medal on sports day! — Pip 在運動會贏得了一面閃亮金牌！ |
| `w_750_trophy` | **trophy** | `noun` (名詞) /ˈtroʊ.fi/ | 獎盃 | — | — | [classroom] 高舉閃亮黃金獎盃慶祝團隊勝利 | Our teamwork trophy shines on the classroom shelf. — 我們的團隊合作獎盃在教室架上閃閃發光。 |
| `w_750_magnet` | **magnet** | `noun` (名詞) /ˈmæɡ.nət/ | 磁鐵 | — | — | [classroom] 在科學課吸起迴紋針的紅藍馬蹄磁鐵 | A horseshoe magnet picks up steel paper clips easily. — 馬蹄形磁鐵能輕鬆吸起鋼製迴紋針。 |
| `w_750_battery` | **battery** | `noun` (名詞) /ˈbæt̬.ər.i/ | 電池 | — | — | [classroom] 電力滿格讓小機器人動起來的電池 | Put a fresh battery inside the camping flashlight. — 幫露營手電筒裝入一顆新電池。 |
| `w_750_rocket` | **rocket** | `noun` (名詞) /ˈrɑː.kɪt/ | 火箭 | — | — | [night] 飛向閃亮月亮與行星的銀色太空火箭 | The silver rocket zoomed upward toward bright stars. — 銀色火箭朝著閃亮星星向上衝去。 |
| `w_750_comet` | **comet** | `noun` (名詞) /ˈkɑː.mɪt/ | 彗星 | — | — | [night] 拖著閃亮長尾巴劃過夜空的彗星 | Ollie spotted a bright comet with a glowing tail. — Ollie 用望遠鏡看見一顆拖著發光尾巴的彗星。 |
| `w_750_galaxy` | **galaxy** | `noun` (名詞) /ˈɡæl.ək.si/ | 星系；銀河 | — | — | [night] 旋轉著數億顆星星的璀璨星系 | Earth travels inside a giant spiral galaxy of stars. — 地球在一個由星星組成的巨大螺旋星系中運行。 |
| `w_750_shadow` | **shadow** | `noun` (名詞) /ˈʃæd.oʊ/ | 影子 | — | — | [meadow] 陽光照射下在草地拉得長長的有趣影子 | Late afternoon sunlight makes your shadow look very long. — 傍晚的陽光會讓你的影子看起來長長的。 |
| `w_750_signal` | **signal** | `noun` (名詞) /ˈsɪɡ.nəl/ | 信號；訊號 | — | — | [city] 路口閃爍著安全通行綠燈的交通訊號 | Wait for the green walk signal before crossing streets. — 過馬路前請等候綠色的行人通行訊號。 |
| `w_750_journey` | **journey** | `noun` (名詞) /ˈdʒɜːr.ni/ | 旅程 | — | — | [mountain] 翻山越嶺充滿驚喜的火車旅程 | Our train journey across the green mountains took two hours. — 我們穿越翠綠山脈的火車旅程花了兩小時。 |
| `w_750_answer` | **answer** | `verb` (動詞) /ˈæn.sər/ | 回答<br><small>另義：（名詞）答案；回答</small> | answer / answered / answered / answering / answers | the tricky riddle · Ollie’s grammar question · the friendly call | [classroom] 微笑舉手自信回答老師的問題 | Kevin raises his hand to answer Ollie's question. — Kevin 舉起手回答 Ollie 的問題。 |
| `w_750_arrive` | **arrive** | `verb` (動詞) /əˈraɪv/ | 到達；抵達 | arrive / arrived / arrived / arriving / arrives | at the sunny station · at school on time · at the island harbor | [city] 紅色火車準時抵達熱鬧車站 | The morning express train arrives at nine sharp. — 早班特快車在九點整準時抵達。 |
| `w_750_believe` | **believe** | `verb` (動詞) /bɪˈliːv/ | 相信 | believe / believed / believed / believing / believes | in good teamwork · my best friend's story · that kind promise | [meadow] 拍拍肩膀表示相信你一定做得到 | We believe in practicing steadily every single day. — 我們相信每天穩定練習的力量。 |
| `w_750_cheer` | **cheer** | `verb` (動詞) /tʃɪr/ | 歡呼；加油 | cheer / cheered / cheered / cheering / cheers | for our school team · loudly for the runners · up a shy friend | [meadow] 揮舞彩球大聲幫跑步選手加油 | Everyone cheers loudly when Bella crosses the finish line. — 當 Bella 衝過終點線時，大家都大聲歡呼。 |
| `w_750_create` | **create** | `verb` (動詞) /kriˈeɪt/ | 創造；創作 | create / created / created / creating / creates | a colorful comic book · a paper animal zoo · an exciting board game | [classroom] 發揮想像力創作出獨一無二的手工藝 | Children create colorful paper castles in art workshop. — 孩子們在美術工坊創作出彩色紙城堡。 |
| `w_750_decide` | **decide** | `verb` (動詞) /dɪˈsaɪd/ | 決定 | decide / decided / decided / deciding / decides | on the picnic spot · which book to borrow · to walk home together | [forest] 看著岔路指標決定要走哪一條風景路線 | The team decides to explore the sunny river trail. — 小隊決定探索陽光灑落的河畔小徑。 |
| `w_750_decorate` | **decorate** | `verb` (動詞) /ˈdek.ə.reɪt/ | 裝飾；佈置 | decorate / decorated / decorated / decorating / decorates | the birthday cake · our sunny classroom · the paper lantern | [classroom] 掛上氣球與彩帶把教室佈置得繽紛熱鬧 | Bella and Pip decorate the room with paper stars. — Bella 和 Pip 用紙星星裝飾房間。 |
| `w_750_deliver` | **deliver** | `verb` (動詞) /dɪˈlɪv.ər/ | 遞送；運送 | deliver / delivered / delivered / delivering / delivers | warm cheese loaves · birthday postcards · fresh garden apples | [city] 騎著腳踏車把溫暖麵包與包裹送到鄰居家 | The friendly mail carrier delivers letters every morning. — 親切的郵差每天早上遞送信件。 |
| `w_750_describe` | **describe** | `verb` (動詞) /dɪˈskraɪb/ | 描述；形容 | describe / described / described / describing / describes | the colorful painting · a favorite animal · the exciting trip | [classroom] 用生動英語形容圖畫裡的可愛場景 | Can you describe your favorite park using three adjectives? — 你能用三個形容詞描述你最喜歡的公園嗎？ |
| `w_750_discuss` | **discuss** | `verb` (動詞) /dɪˈskʌs/ | 討論 | discuss / discussed / discussed / discussing / discusses | the science project · new story ideas · our weekend plan | [classroom] 大家圍坐圓桌熱烈討論科學展覽點子 | Students discuss their science project ideas in groups. — 學生們分組討論他們的科學展覽點子。 |
| `w_750_divide` | **divide** | `verb` (動詞) /dɪˈvaɪd/ | 分配；除以 | divide / divided / divided / dividing / divides | twelve sweet cookies · the big cheese wheel · the class into teams | [kitchen] 把大披薩公平切成一樣大的八片分給大家 | Let's divide these twelve berries equally among four friends. — 我們把這十二顆莓果平分給四位朋友吧。 |
| `w_750_escape` | **escape** | `verb` (動詞) /ɪˈskeɪp/ | 逃脫；避開 | escape / escaped / escaped / escaping / escapes | from the tricky maze · into the cozy tent · the heavy rainstorm | [meadow] 趕緊躲進帳篷避開突然降下的大雨 | The little rabbits escape into their cozy burrow before rain. — 小兔子們在下雨前躲回舒適的洞穴。 |
| `w_750_gather` | **gather** | `verb` (動詞) /ˈɡæð.ər/ | 聚集；收集 | gather / gathered / gathered / gathering / gathers | dry autumn leaves · around the campfire · colorful art supplies | [forest] 在樹林裡收集漂亮楓葉做勞作 | We gather bright red maple leaves for art class. — 我們收集鮮紅色的楓葉來上美勞課。 |
| `w_750_imagine` | **imagine** | `verb` (動詞) /ɪˈmædʒ.ɪn/ | 想像 | imagine / imagined / imagined / imagining / imagines | a flying treehouse · a friendly dragon · living on Mars | [night] 閉上眼睛想像自己搭火箭飛上月球 | Imagine flying above cotton clouds in a paper plane! — 想像搭著紙飛機在棉花雲上方飛翔！ |
| `w_750_include` | **include** | `verb` (動詞) /ɪnˈkluːd/ | 包含；納入 | include / included / included / including / includes | every new classmate · five fun riddles · a helpful example | [meadow] 熱心邀請每一位同學一起加入遊戲 | Our picnic basket includes cheese, apples, and warm bread. — 我們的野餐籃包含起司、蘋果和熱麵包。 |
| `w_750_measure` | **measure** | `verb` (動詞) /ˈmeʒ.ər/ | 測量；量度 | measure / measured / measured / measuring / measures | the wooden table · the growing sunflower · one cup of flour | [classroom] 拿著長尺測量向日葵這個星期又長高了多少 | Hannah measures how tall her sunflower grows each week. — Hannah 每週都會測量她的向日葵長高多少。 |
| `w_750_notice` | **notice** | `verb` (動詞) /ˈnoʊ.t̬ɪs/ | 注意到 | notice / noticed / noticed / noticing / notices | a tiny ladybug · the colorful rainbow · a helpful clue | [forest] 細心注意到樹葉背面躲著一隻小瓢蟲 | Did you notice the tiny red ladybug on that leaf? — 你有注意到那片葉子上的小紅瓢蟲嗎？ |
| `w_750_order` | **order** | `verb` (動詞) /ˈɔːr.dər/ | 點餐；排列順序<br><small>另義：（名詞）順序；命令；訂單</small> | order / ordered / ordered / ordering / orders | a warm vegetable soup · the story cards · fresh orange juice | [kitchen] 看著圖畫菜單開心地點一份蔬菜湯 | Benny politely orders corn soup and bread at the cafe. — Benny 在小餐館有禮貌地點了玉米濃湯和麵包。 |
| `w_750_promise` | **promise** | `verb` (動詞) /ˈprɑː.mɪs/ | 承諾；答應 | promise / promised / promised / promising / promises | to protect nature · to return the book · to help my friend | [meadow] 拉勾勾約定好一定要一起守信用 | Liam promises to return Ollie's storybook on Monday. — Liam 答應星期一會歸還 Ollie 的故事書。 |
| `w_750_reach` | **reach** | `verb` (動詞) /riːtʃ/ | 到達；伸手觸及 | reach / reached / reached / reaching / reaches | the sunny mountain top · the highest shelf · our reading goal | [mountain] 努力攀登終於抵達陽光閃耀的山頂 | Our hikers reach the snowy mountain peak before noon. — 我們的健行者在正午前抵達了積雪山頂。 |
| `w_750_return` | **return** | `verb` (動詞) /rɪˈtɜːrn/ | 歸還；返回 | return / returned / returned / returning / returns | the library book · home before sunset · the borrowed ruler | [classroom] 把讀完的圖書館借書準時歸還給館員 | Always return library books on time for other readers. — 總是準時歸還圖書館的書讓其他讀者也能借閱。 |
| `w_750_save` | **save** | `verb` (動詞) /seɪv/ | 儲蓄；節約；拯救<br><small>另義：儲存（檔案）；省下（時間）</small> | save / saved / saved / saving / saves | golden cheese coins · clean drinking water · energy at home | [kitchen] 把起司金幣存進可愛小豬撲滿裡 | Olivia saves fifty gold coins to buy a wizard hat. — Olivia 存了五十枚金幣要買巫師帽。 |
| `w_750_search` | **search** | `verb` (動詞) /sɜːrtʃ/ | 搜尋；尋找 | search / searched / searched / searching / searches | for hidden clues · for the lost key · through the old map | [forest] 拿著放大鏡在草叢中仔細尋找線索 | Friends search for shiny sea shells along the shore. — 朋友們沿著海岸搜尋閃亮的貝殼。 |
| `w_750_solve` | **solve** | `verb` (動詞) /sɑːlv/ | 解決；解開 | solve / solved / solved / solving / solves | the tricky math puzzle · the word riddle · the mystery clue | [classroom] 動動腦筋成功解開趣味謎題燈泡亮起 | Ollie and Mia solve the tricky math puzzle together. — Ollie 和 Mia 一起解開了困難的數學謎題。 |
| `w_750_whisper` | **whisper** | `verb` (動詞) /ˈwɪs.pər/ | 輕聲細語 | whisper / whispered / whispered / whispering / whispers | a happy secret · softly in the library · a birthday wish | [classroom] 在圖書館靠在耳朵旁輕聲說悄悄話 | Please whisper quietly while others are reading nearby. — 當別人在旁邊看書時請輕聲說話。 |
| `w_750_amazing` | **amazing** | `adj` (形容詞) /əˈmeɪ.zɪŋ/ | 令人驚奇的 | — | — | [night] 看著星空極光驚呼太神奇的燦爛畫面 | The science museum had an amazing dinosaur skeleton! — 科學博物館裡有一副令人驚奇的恐龍骨架！ |
| `w_750_ancient` | **ancient** | `adj` (形容詞) /ˈeɪn.ʃənt/ | 古老的；古代的 | — | — | [city] 歷史悠久的古羅馬石柱與化石文物 | We studied ancient castles and maps in history class. — 我們在歷史課研究古老的城堡與地圖。 |
| `w_750_cheerful` | **cheerful** | `adj` (形容詞) /ˈtʃɪr.fəl/ | 開朗的；愉快的 | — | — | [meadow] 像陽光一樣朝氣蓬勃的開朗笑容 | Bella greets everyone with a cheerful morning smile. — Bella 用開朗的早安笑容向每個人打招呼。 |
| `w_750_colorful` | **colorful** | `adj` (形容詞) /ˈkʌl.ər.fəl/ | 色彩繽紛的 | — | — | [meadow] 五顏六色的鸚鵡與彩色熱氣球 | Colorful hot-air balloons floated above the green valley. — 色彩繽紛的熱氣球飄浮在綠色山谷上方。 |
| `w_750_comfortable` | **comfortable** | `adj` (形容詞) /ˈkʌm.fɚ.t̬ə.bəl/ | 舒適的 | — | — | [kitchen] 靠在蓬鬆沙發抱枕上看書的舒適時刻 | This wide reading chair is super soft and comfortable. — 這張寬敞的閱讀椅既柔軟又舒適。 |
| `w_750_crowded` | **crowded** | `adj` (形容詞) /ˈkraʊ.dɪd/ | 擁擠的；人多的 | — | — | [city] 燈節慶典上擠滿開心人群的熱鬧街道 | The night market was crowded with smiling families. — 夜市裡擠滿了面帶笑容的家庭。 |
| `w_750_dangerous` | **dangerous** | `adj` (形容詞) /ˈdeɪn.dʒər.əs/ | 危險的 | — | — | [mountain] 閃電暴風雨中必須遠離的危險濕滑坡道 | Climbing steep icy rocks without gear is dangerous. — 沒有裝備攀爬陡峭結冰的岩石很危險。 |
| `w_750_different` | **different** | `adj` (形容詞) /ˈdɪf.ər.ənt/ | 不同的 | — | — | [classroom] 形狀顏色各不相同的獨特拼圖積木 | Each snowflake has a different beautiful crystal shape. — 每一片雪花都有不同的美麗結晶形狀。 |
| `w_750_famous` | **famous** | `adj` (形容詞) /ˈfeɪ.məs/ | 著名的 | — | — | [city] 吸引各國旅客參觀的知名地標建築 | Many travelers visit that famous red bridge every year. — 每年都有許多旅客造訪那座著名的紅橋。 |
| `w_750_friendly` | **friendly** | `adj` (形容詞) /ˈfrend.li/ | 友善的；親切的 | — | — | [meadow] 熱情搖尾巴歡迎新朋友的小動物 | Our friendly neighbors welcomed the new puppy warmly. — 我們友善的鄰居熱情歡迎新來的小狗。 |
| `w_750_gentle` | **gentle** | `adj` (形容詞) /ˈdʒen.təl/ | 溫柔的；和緩的 | — | — | [meadow] 春天輕輕吹拂花瓣的溫柔微風 | Use a gentle touch when petting the tiny bunny. — 輕撫小兔子時動作要溫柔喔。 |
| `w_750_helpful` | **helpful** | `adj` (形容詞) /ˈhelp.fəl/ | 樂於助人的；有幫助的 | — | — | [classroom] 熱心幫忙同學撿起掉落課本的小幫手 | Ollie's grammar hints are always clear and helpful. — Ollie 的文法提示總是清楚又有幫助。 |
| `w_750_honest` | **honest** | `adj` (形容詞) /ˈɑː.nɪst/ | 誠實的 | — | — | [classroom] 拾金不昧誠實交還遺失水壺的好品格 | Being honest builds strong trust among good friends. — 誠實能在好朋友之間建立堅固的信任。 |
| `w_750_important` | **important** | `adj` (形容詞) /ɪmˈpɔːr.tənt/ | 重要的 | — | — | [classroom] 筆記本上畫上星星記號的重要重點 | Drinking enough water daily is important for health. — 每天喝足夠的水對健康非常重要。 |
| `w_750_modern` | **modern** | `adj` (形容詞) /ˈmɑː.dərn/ | 現代的；新穎的 | — | — | [city] 流線造型太陽能發電的現代化高鐵站 | The modern science center uses bright solar panels. — 這座現代化科學中心使用明亮的太陽能板。 |
| `w_750_peaceful` | **peaceful** | `adj` (形容詞) /ˈpiːs.fəl/ | 寧靜的；和平的 | — | — | [ocean] 夕陽餘暉下波光粼粼的寧靜港灣 | We enjoyed a peaceful evening beside the quiet lake. — 我們在安靜的湖邊度過了寧靜的夜晚。 |
| `w_750_popular` | **popular** | `adj` (形容詞) /ˈpɑː.pjə.lər/ | 受歡迎的 | — | — | [kitchen] 全班票選第一名最受歡迎的起司披薩 | Cheese pizza is the most popular lunch at school. — 起司披薩是學校最受歡迎的午餐。 |
| `w_750_wonderful` | **wonderful** | `adj` (形容詞) /ˈwʌn.dər.fəl/ | 極好的；精彩的 | — | — | [meadow] 充滿歡笑與音樂的美妙假期回憶 | Thank you for a wonderful picnic in the sunshine! — 謝謝你帶給我們一場陽光下精彩極了的野餐！ |
| `w_750_actually` | **actually** | `adv` (副詞) /ˈæk.tʃu.ə.li/ | 實際上；其實 | — | — | [classroom] 發現鯨魚其實是哺乳動物而不是魚的知識瞬間 | Whales live in oceans, yet they are actually mammals. — 鯨魚住在海裡，但牠們其實是哺乳動物。 |
| `w_750_already` | **already** | `adv` (副詞) /ɔːlˈred.i/ | 已經 | — | — | [classroom] 才剛下課就已經把聯絡簿寫完收好 | Pip has already finished his ten spelling flashcards. — Pip 已經完成了他的十張拼字單字卡。 |
| `w_750_carefully` | **carefully** | `adv` (副詞) /ˈker.fəl.i/ | 小心地；仔細地 | — | — | [classroom] 做科學實驗時小心翼翼倒入清水 | Benny pours water carefully into the glass beaker. — Benny 小心地把水倒進玻璃燒杯裡。 |
| `w_750_clearly` | **clearly** | `adv` (副詞) /ˈklɪr.li/ | 清楚地 | — | — | [classroom] 發音標準又字跡清楚的朗讀示範 | Speak slowly and clearly during the English presentation. — 英語發表時請慢慢地、清楚地說。 |
| `w_750_finally` | **finally** | `adv` (副詞) /ˈfaɪ.nəl.i/ | 終於；最後 | — | — | [mountain] 走過長長步道終於看見壯麗日出 | After climbing for an hour, they finally saw the lake. — 爬了一小時山後，他們終於看見了湖泊。 |
| `w_750_nearly` | **nearly** | `adv` (副詞) /ˈnɪr.li/ | 幾乎；將近 | — | — | [classroom] 只差最後一塊拼圖就快完成了 | Our giant animal puzzle is nearly finished now! — 我們的大動物拼圖現在幾乎快完成了！ |
| `w_750_probably` | **probably** | `adv` (副詞) /ˈprɑː.bə.bli/ | 很可能；大概 | — | — | [meadow] 太陽出來配小雨，等一下很可能會出現彩虹 | We will probably see a rainbow after this light shower. — 這陣小雨過後我們很可能會看到彩虹。 |
| `w_750_suddenly` | **suddenly** | `adv` (副詞) /ˈsʌd.ən.li/ | 突然地 | — | — | [meadow] 花叢中突然飛出一群彩色蝴蝶 | Suddenly, a blue butterfly landed right on Pip's hat! — 突然間，一隻藍色蝴蝶剛好停在 Pip 的帽子上！ |

## 850 分 — 少年英語達人級 (Champion / A2+~B1 基礎)（共 194 字）

| 列管編號 (`id`) | 單字 | 詞性 / 音標 | 中文釋義（含多義補充） | 動詞變化 (`base / past / p.p. / V-ing / 3rd`) | Stage 3 受詞片語 (`objects`) | 字義關聯插畫場景 (`illustrationSpec`) | 雙語情境例句 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `w_850_accomplish` | **accomplish** | `verb` (動詞) /əˈkɑːm.plɪʃ/ | 達成；完成 | accomplish / accomplished / accomplished / accomplishing / accomplishes | a challenging goal · the daily reading plan · the team mission | [mountain] Pip 爬上山頂插上紅旗完成偉大挑戰 | With daily practice, you will accomplish your 850 goal! — 透過每天練習，你一定會達成 850 分的目標！ |
| `w_850_environment` | **environment** | `noun` (名詞) /ɪnˈvaɪ.rən.mənt/ | 環境 | — | — | [forest] 藍綠相間的地球與生機盎然的自然環境 | Planting trees helps keep our natural environment green. — 種樹有助於讓我們的自然環境保持翠綠。 |
| `w_850_collaborate` | **collaborate** | `verb` (動詞) /kəˈlæb.ə.reɪt/ | 合作；協作 | collaborate / collaborated / collaborated / collaborating / collaborates | on the giant puzzle · with smart teammates · on a science project | [classroom] Pip 與 Benny 把兩塊拼圖合而為一 | Pip and Benny collaborate to finish the giant puzzle. — Pip 和 Benny 合作完成這幅大拼圖。 |
| `w_850_experiment` | **experiment** | `noun` (名詞) /ɪkˈsper.ɪ.mənt/ | 實驗 | — | — | [classroom] 試管冒出彩色安全泡泡的科學實驗 | Our science experiment showed how plants drink water. — 我們的科學實驗展示了植物如何喝水。 |
| `w_850_solution` | **solution** | `noun` (名詞) /səˈluː.ʃən/ | 解決辦法 | — | — | [classroom] 找到剛好吻合的最後一塊拼圖解法 | Working together helped us find a smart solution. — 一起合作幫助我們找到了聰明的解決辦法。 |
| `w_850_challenge` | **challenge** | `noun` (名詞) /ˈtʃæl.ɪndʒ/ | 挑戰 | — | — | [mountain] 面對陡峭坡道仍自信迎接挑戰 | Every new tense challenge makes your English stronger. — 每一個新的時態挑戰都會讓你的英語更強大。 |
| `w_850_responsibility` | **responsibility** | `noun` (名詞) /rɪˌspɑːn.səˈbɪl.ə.t̬i/ | 責任 | — | — | [kitchen] Pip 認真負責每天準時澆花照顧盆栽 | Watering the classroom plants is Pip’s responsibility. — 幫教室盆栽澆水是 Pip 的責任。 |
| `w_850_energy` | **energy** | `noun` (名詞) /ˈen.ər.dʒi/ | 能量；精力 | — | — | [meadow] 太陽能與運動後滿滿的活力能量 | Solar panels turn bright sunlight into clean energy. — 太陽能板把明亮的陽光轉變成乾淨能源。 |
| `w_850_recycle` | **recycle** | `verb` (動詞) /ˌriːˈsaɪ.kəl/ | 回收再利用 | recycle / recycled / recycled / recycling / recycles | clean paper and cans · empty glass bottles · cardboard boxes | [city] 把紙張與空罐投進分類回收桶 | We recycle paper, bottles, and cans every week. — 我們每週都會把紙張、瓶子和罐子回收再利用。 |
| `w_850_volunteer` | **volunteer** | `verb` (動詞) /ˌvɑː.lənˈtɪr/ | 自願幫忙 | volunteer / volunteered / volunteered / volunteering / volunteers | at the community garden · to clean the beach · at the animal shelter | [meadow] 舉起手熱心自願幫忙整理公園 | Many students volunteer to clean up the beach. — 許多學生自願幫忙清理海灘。 |
| `w_850_microscope` | **microscope** | `noun` (名詞) /ˈmaɪ.krə.skoʊp/ | 顯微鏡 | — | — | [classroom] 透過顯微鏡觀察葉片微觀細胞世界 | Under the microscope, a tiny leaf looks like a city! — 在顯微鏡下，一片小葉子看起來就像一座城市！ |
| `w_850_astronaut` | **astronaut** | `noun` (名詞) /ˈæs.trə.nɑːt/ | 太空人 | — | — | [night] 穿著白色太空衣在月球漫步揮手 | The brave astronaut waved from inside the space station. — 勇敢的太空人從太空站裡向外揮手。 |
| `w_850_universe` | **universe** | `noun` (名詞) /ˈjuː.nɪ.vɜːrs/ | 宇宙 | — | — | [night] 閃耀無數星系與行星的浩瀚宇宙 | Billions of sparkling stars shine across the universe. — 數十億顆閃爍的星星在宇宙中發光。 |
| `w_850_ecosystem` | **ecosystem** | `noun` (名詞) /ˈiː.koʊˌsɪs.təm/ | 生態系統 | — | — | [forest] 森林裡樹木、小溪、青蛙與鳥兒共存的生態圈 | Every frog and tree plays a role in the pond ecosystem. — 每隻青蛙與樹木都在池塘生態系統中扮演重要角色。 |
| `w_850_achieve` | **achieve** | `verb` (動詞) /əˈtʃiːv/ | 達成；實現 | achieve / achieved / achieved / achieving / achieves | the Champion Crown · a high reading score · the big team goal | [mountain] 戴上金牌高舉雙手慶祝達成目標 | Pip worked steadily to achieve his Champion Crown. — Pip 穩定努力，終於實現獲得達人皇冠的目標。 |
| `w_850_analyze` | **analyze** | `verb` (動詞) /ˈæn.ə.laɪz/ | 分析 | analyze / analyzed / analyzed / analyzing / analyzes | the weather chart · the science data · every helpful clue | [classroom] 看著長條圖與數據線索仔細分析 | Scientists analyze weather patterns before a storm. — 科學家會在暴風雨來臨前分析天氣型態。 |
| `w_850_organize` | **organize** | `verb` (動詞) /ˈɔːr.ɡə.naɪz/ | 整理；組織 | organize / organized / organized / organizing / organizes | the messy bookshelf · colored art supplies · the study notes | [classroom] 把書本和彩色積木分類排得整整齊齊 | Bella likes to organize her desk before studying. — Bella 喜歡在讀書前把書桌整理得井井有條。 |
| `w_850_design` | **design** | `verb` (動詞) /dɪˈzaɪn/ | 設計 | design / designed / designed / designing / designs | a dream treehouse · a colorful poster · a solar toy boat | [classroom] 用三角板與鉛筆畫出夢想樹屋設計圖 | Students design a dream treehouse with solar lights in art class. — 學生們在美勞課設計一間有太陽能燈的夢想樹屋。 |
| `w_850_improve` | **improve** | `verb` (動詞) /ɪmˈpruːv/ | 改善；進步 | improve / improved / improved / improving / improves | English pronunciation · daily reading speed · teamwork skills | [meadow] 階梯一格一格往上進步變得更棒 | Speaking aloud every day will improve your pronunciation. — 每天大聲朗讀會讓你的發音大幅進步。 |
| `w_850_encourage` | **encourage** | `verb` (動詞) /ɪnˈkɜːr.ɪdʒ/ | 鼓勵 | encourage / encouraged / encouraged / encouraging / encourages | every nervous teammate · younger students · friends to keep trying | [meadow] 動物夥伴拍手加油熱情鼓勵 Pip | Good friends always encourage each other to try again. — 好朋友總是鼓勵彼此再試一次。 |
| `w_850_observe` | **observe** | `verb` (動詞) /əbˈzɜːrv/ | 觀察 | observe / observed / observed / observing / observes | butterflies in the garden · bright stars at night · growing bean sprouts | [forest] 安靜坐在草叢旁觀察蝴蝶破繭 | We quietly observe how caterpillars become butterflies. — 我們安靜觀察毛毛蟲如何變成蝴蝶。 |
| `w_850_compare` | **compare** | `verb` (動詞) /kəmˈper/ | 比較 | compare / compared / compared / comparing / compares | two different maps · the apple and strawberry · various weather patterns | [kitchen] 用天平比較大蘋果跟小草莓的重量 | Let’s compare the weights of a big apple and a small strawberry. — 我們來比較一顆大蘋果和一顆小草莓的重量吧。 |
| `w_850_celebrate` | **celebrate** | `verb` (動詞) /ˈsel.ə.breɪt/ | 慶祝 | celebrate / celebrated / celebrated / celebrating / celebrates | passing the big exam · a wonderful birthday · the team victory | [kitchen] 撒下彩色紙花開心地舉杯慶祝勝利 | All five friends celebrate passing the 850 exam! — 五個好朋友一起慶祝通過 850 分關卡！ |
| `w_850_support` | **support** | `verb` (動詞) /səˈpɔːrt/ | 支持；扶助<br><small>另義：（名詞）支持；支撐物</small> | support / supported / supported / supporting / supports | every hard-working friend · the school library · local nature clubs | [meadow] Benny 伸出大手支持並幫助夥伴站起來 | Our parents support us whenever we learn new skills. — 每當我們學習新技能時，父母都全力支持我們。 |
| `w_850_curious` | **curious** | `adj` (形容詞) /ˈkjʊr.i.əs/ | 好奇的 | — | — | [forest] Pip 拿著放大鏡對一切充滿好奇心 | A curious mind asks why the sky turns orange at sunset. — 充滿好奇心的頭腦會問為什麼夕陽會變橘色。 |
| `w_850_confident` | **confident** | `adj` (形容詞) /ˈkɑːn.fɪ.dənt/ | 有自信的 | — | — | [classroom] 抬頭挺胸站上舞台自信演說 | David feels confident speaking English in front of class. — David 在全班面前說英文時充滿自信。 |
| `w_850_generous` | **generous** | `adj` (形容詞) /ˈdʒen.ər.əs/ | 慷慨大方的 | — | — | [kitchen] 把滿滿一籃起司點心大方分給大家 | Benny is generous and shares his lunch with everyone. — Benny 很大方，把自己的午餐分享給每個人。 |
| `w_850_patient` | **patient** | `adj` (形容詞) /ˈpeɪ.ʃənt/ | 有耐心的<br><small>另義：（名詞）病人</small> | — | — | [meadow] 微笑靜靜等待小花慢慢發芽綻放 | Gardeners are patient as they wait for seeds to sprout. — 園丁等待種子發芽時總是很有耐心。 |
| `w_850_determined` | **determined** | `adj` (形容詞) /dɪˈtɜːr.mɪnd/ | 意志堅定的 | — | — | [mountain] 眼神堅定一步步朝山頂皇冠邁進 | She is determined to master all six English tenses. — 她下定決心要精通全部六大英文時態。 |
| `w_850_gratitude` | **gratitude** | `noun` (名詞) /ˈɡræt̬.ə.tuːd/ | 感激之情 | — | — | [meadow] 送出一束向日葵表達真誠的感謝 | Nina wrote a thank-you card to express her gratitude. — Nina 寫了一張感謝卡表達她的感激之情。 |
| `w_850_carbon` | **carbon** | `noun` (名詞) /ˈkɑːr.bən/ | 碳 | — | — | [forest] 茂密綠樹吸收空氣中的二氧化碳氣體 | Tall green trees absorb carbon from the air every day. — 高大的綠樹每天吸收空氣中的碳。 |
| `w_850_cell` | **cell** | `noun` (名詞) /sel/ | 細胞<br><small>另義：（名詞）電池；小室</small> | — | — | [classroom] 在明亮實驗室透過玻片觀察植物細胞構造 | Each plant cell holds a tiny green part for making food. — 每個植物細胞都含有製造養分的小小綠色構造。 |
| `w_850_data` | **data** | `noun` (名詞) /ˈdeɪ.t̬ə/ | 資料；數據 | — | — | [classroom] 電腦螢幕上清楚排列的長條統計圖表 | Pip collected weather data for two weeks before making a chart. — Pip 收集了兩週的天氣資料才開始製作圖表。 |
| `w_850_electricity` | **electricity** | `noun` (名詞) /ɪˌlekˈtrɪs.ə.t̬i/ | 電力；電 | — | — | [city] 太陽能板把陽光轉換成照亮城市的電能 | Solar panels turn bright sunlight into clean electricity for homes. — 太陽能板把明亮的陽光轉換成家庭使用的乾淨電力。 |
| `w_850_fuel` | **fuel** | `noun` (名詞) /ˈfjuː.əl/ | 燃料 | — | — | [city] 公車在車站補充潔淨動力準備出發 | Modern buses use cleaner fuel to keep city skies fresh. — 現代公車使用較潔淨的燃料，讓城市天空保持清新。 |
| `w_850_material` | **material** | `noun` (名詞) /məˈtɪr.i.əl/ | 材料；物質<br><small>另義：（名詞）資料；素材</small> | — | — | [kitchen] 桌上整齊擺放木頭、布料與再生紙張 | Cardboard is a light material that students recycle for art projects. — 紙板是學生常回收來做美術作品的輕便材料。 |
| `w_850_oxygen` | **oxygen** | `noun` (名詞) /ˈɑːk.sɪ.dʒən/ | 氧氣 | — | — | [ocean] 清澈水中冒出許多植物釋放的透明氣泡 | Green plants release fresh oxygen that people and animals breathe. — 綠色植物會釋放人類和動物呼吸所需的清新氧氣。 |
| `w_850_pollution` | **pollution** | `noun` (名詞) /pəˈluː.ʃən/ | 汙染 | — | — | [city] 大家騎腳踏車減少空氣中的黑煙與汙染 | Riding bicycles to school helps reduce air pollution in our town. — 騎腳踏車上學有助於減少鎮上的空氣汙染。 |
| `w_850_temperature` | **temperature** | `noun` (名詞) /ˈtem.pər.ə.tʃər/ | 溫度；氣溫 | — | — | [mountain] 高山上的紅色溫度計顯示涼爽的氣溫 | The morning temperature dropped quickly after the cool rain passed. — 涼爽的雨過後，早晨的氣溫迅速下降。 |
| `w_850_audience` | **audience** | `noun` (名詞) /ˈɑː.di.əns/ | 觀眾；聽眾 | — | — | [city] 劇院裡滿座的人開心地為表演拍手喝采 | The smiling audience clapped loudly after the children finished singing. — 孩子們唱完歌後，面帶微笑的觀眾大聲鼓掌。 |
| `w_850_benefit` | **benefit** | `noun` (名詞) /ˈben.ə.fɪt/ | 益處；好處<br><small>另義：（動詞）受益</small> | — | — | [meadow] 在陽光草地上散步帶來滿滿的健康益處 | Regular outdoor exercise brings a lasting benefit to young minds. — 規律的戶外運動為年輕的心靈帶來長遠的好處。 |
| `w_850_citizen` | **citizen** | `noun` (名詞) /ˈsɪt̬.ə.zən/ | 公民；市民 | — | — | [city] 熱心的居民一起在公園撿拾垃圾維護整潔 | Every good citizen helps keep public parks clean and safe. — 每位好公民都會幫忙維持公共公園的整潔與安全。 |
| `w_850_culture` | **culture** | `noun` (名詞) /ˈkʌl.tʃər/ | 文化 | — | — | [city] 掛滿紅燈籠與傳統音樂表演的熱鬧街景 | Lantern festivals share Taiwan's warm culture with visitors worldwide. — 燈會將臺灣溫暖的文化分享給來自世界各地的訪客。 |
| `w_850_debate` | **debate** | `noun` (名詞) /dɪˈbeɪt/ | 辯論；討論<br><small>另義：（動詞）辯論</small> | — | — | [classroom] 兩隊學生站在麥克風前輪流表達想法 | Our class held a friendly debate about school lunch menus. — 我們班針對學校午餐菜單舉辦了一場友善的辯論。 |
| `w_850_economy` | **economy** | `noun` (名詞) /ɪˈkɑː.nə.mi/ | 經濟 | — | — | [city] 熱鬧市集裡商店與顧客愉快地買賣物品 | Local farmers' markets support the economy of our small town. — 在地農夫市集支持著我們小鎮的經濟發展。 |
| `w_850_freedom` | **freedom** | `noun` (名詞) /ˈfriː.dəm/ | 自由 | — | — | [meadow] 白色和平鴿在蔚藍天空與草地上自由飛翔 | Every student enjoys the freedom to ask questions in class. — 每位學生都享有在課堂上發問的自由。 |
| `w_850_government` | **government** | `noun` (名詞) /ˈɡʌv.ərn.mənt/ | 政府 | — | — | [city] 莊嚴的公共建築前升起整齊的旗幟 | The local government built new bike paths along the sunny river. — 地方政府沿著陽光普照的河岸興建了新的腳踏車道。 |
| `w_850_tradition` | **tradition** | `noun` (名詞) /trəˈdɪʃ.ən/ | 傳統；習俗 | — | — | [kitchen] 家人圍坐餐桌一起包餃子迎接新年到來 | Making dumplings together is a cherished family tradition during holidays. — 一起包餃子是節慶期間珍貴的家庭傳統。 |
| `w_850_diet` | **diet** | `noun` (名詞) /ˈdaɪ.ət/ | 飲食；日常飲食 | — | — | [kitchen] 餐盤裡放滿新鮮蔬菜、水果與全穀食物 | A balanced diet with vegetables keeps Leo strong and healthy. — 包含蔬菜的均衡飲食讓 Leo 保持強壯又健康。 |
| `w_850_disease` | **disease** | `noun` (名詞) /dɪˈziːz/ | 疾病 | — | — | [kitchen] 用肥皂與清水仔細洗手預防病菌靠近 | Washing hands with soap helps protect children from disease. — 用肥皂洗手有助於保護孩子遠離疾病。 |
| `w_850_safety` | **safety** | `noun` (名詞) /ˈseɪf.ti/ | 安全 | — | — | [city] 戴上安全帽遵守交通號誌平安騎車回家 | Wearing a bright helmet is important for bicycle safety. — 戴上亮色的安全帽對騎腳踏車的安全非常重要。 |
| `w_850_stress` | **stress** | `noun` (名詞) /stres/ | 壓力<br><small>另義：（動詞）強調</small> | — | — | [night] 在寧靜夜晚深呼吸聽輕音樂放鬆緊繃心情 | Taking deep breaths before a test reduces worry and stress. — 考試前深呼吸能減輕擔心與壓力。 |
| `w_850_ability` | **ability** | `noun` (名詞) /əˈbɪl.ə.t̬i/ | 能力；本領 | — | — | [classroom] 勤勞練習後順利解開困難數學謎題 | Benny showed a remarkable ability to solve tricky number puzzles. — Benny 展現出解開棘手數字謎題的出色能力。 |
| `w_850_advantage` | **advantage** | `noun` (名詞) /ədˈvæn.t̬ɪdʒ/ | 優勢；優點 | — | — | [mountain] 準備充足的團隊比別人更早抵達山頂終點 | Starting homework early gives students a clear advantage before exams. — 提早開始寫作業讓學生在考前擁有明顯優勢。 |
| `w_850_attitude` | **attitude** | `noun` (名詞) /ˈæt̬.ə.tuːd/ | 態度 | — | — | [meadow] 面帶笑容迎接雨後彩虹的正向樂觀神情 | A cheerful attitude makes difficult team projects feel much lighter. — 開朗的態度讓困難的小組計畫感覺輕鬆許多。 |
| `w_850_behavior` | **behavior** | `noun` (名詞) /bɪˈheɪ.vjər/ | 行為；舉止 | — | — | [classroom] 禮貌舉手發言並主動幫助同學收拾桌面 | Kind behavior during lunch earned our class a golden star. — 午餐時間友善的舉止為我們班贏得了一顆金星。 |
| `w_850_conclusion` | **conclusion** | `noun` (名詞) /kənˈkluː.ʒən/ | 結論；結尾 | — | — | [classroom] 實驗筆記最後一頁寫下清楚的總結重點 | After checking the notes, Ollie reached a clear conclusion. — 檢查完筆記後，Ollie 得出了清楚的結論。 |
| `w_850_degree` | **degree** | `noun` (名詞) /dɪˈɡriː/ | 度數；度<br><small>另義：（名詞）學位；程度</small> | — | — | [mountain] 量角器與溫度計上清楚標示的刻度數字 | The room felt cooler after the temperature dropped one degree. — 氣溫下降一度後，房間裡感覺涼爽多了。 |
| `w_850_effort` | **effort** | `noun` (名詞) /ˈef.ərt/ | 努力；費力 | — | — | [mountain] 一步一步努力往上攀登終於看到壯麗雲海 | Steady effort helped Bella finish her long science report on time. — 持續的努力幫助 Bella 準時完成了長篇科學報告。 |
| `w_850_factor` | **factor** | `noun` (名詞) /ˈfæk.tər/ | 因素；要素 | — | — | [meadow] 陽光與水分是幫助小花順利長大的關鍵 | Enough sunlight is an important factor in growing sweet strawberries. — 充足的陽光是種出香甜草莓的重要因素。 |
| `w_850_influence` | **influence** | `noun` (名詞) /ˈɪn.flu.əns/ | 影響；影響力<br><small>另義：（動詞）影響</small> | — | — | [classroom] 好故事像溫暖的漣漪帶給大家正向啟發 | Kind teachers often have a positive influence on young learners. — 親切的老師常對年幼的學習者產生正向影響。 |
| `w_850_issue` | **issue** | `noun` (名詞) /ˈɪʃ.uː/ | 議題；問題<br><small>另義：（動詞）發行；（名詞）期號</small> | — | — | [ocean] 海洋塑膠垃圾成為大家熱烈討論的重要焦點 | Ocean plastic waste is a serious issue we can solve together. — 海洋塑膠垃圾是我們能一起解決的重要議題。 |
| `w_850_purpose` | **purpose** | `noun` (名詞) /ˈpɜːr.pəs/ | 目的；用途 | — | — | [classroom] 看著指南針清楚掌握這次專題研究的方向 | The main purpose of this club is to share fun books. — 這個社團的主要目的是分享有趣的書籍。 |
| `w_850_resource` | **resource** | `noun` (名詞) /ˈriː.sɔːrs/ | 資源 | — | — | [forest] 清澈溪水與森林都是地球珍貴的自然寶藏 | Fresh river water is a precious natural resource for every town. — 乾淨的河水對每個城鎮都是珍貴的自然資源。 |
| `w_850_value` | **value** | `noun` (名詞) /ˈvæl.juː/ | 價值；價值觀<br><small>另義：（動詞）重視</small> | — | — | [meadow] 閃閃發光的寶石象徵誠實與友善的珍貴意義 | Honesty is a core value that builds trust among close friends. — 誠實是在好朋友之間建立信任的核心價值。 |
| `w_850_recommend` | **recommend** | `verb` (動詞) /ˌrek.əˈmend/ | 推薦；建議 | recommend / recommended / recommended / recommending / recommends | a great mystery novel · the sunny hiking trail · a quiet study corner | [classroom] 開心地把最喜歡的冒險故事書介紹給同學 | Ollie recommended a wonderful mystery book to the reading club. — Ollie 向讀書會推薦了一本精彩的推理書。 |
| `w_850_summarize` | **summarize** | `verb` (動詞) /ˈsʌm.ə.raɪz/ | 總結；摘要 | summarize / summarized / summarized / summarizing / summarizes | the science chapter · the short fable · the class discussion | [classroom] 把長篇文章整理成三條簡短清楚的重點筆記 | Students summarize the main ideas after reading each short story. — 學生在讀完每篇短篇故事後會總結主要重點。 |
| `w_850_apply` | **apply** | `verb` (動詞) /əˈplaɪ/ | 申請<br><small>另義：（動詞）應用；塗抹</small> | apply / applied / applied / applying / applies | for the science camp · for the library card · for the art club | [classroom] 認真填寫報名表格準備參加校園科學社團 | Many students apply for the summer science camp every May. — 許多學生每年五月都會申請暑期科學營。 |
| `w_850_argue` | **argue** | `verb` (動詞) /ˈɑːr.ɡjuː/ | 爭論；辯稱 | argue / argued / argued / arguing / argues | about the game rules · with a stubborn teammate · over the final seat | [meadow] 兩位同學拿著不同想法的卡片認真討論交換意見 | Two teammates briefly argued about which trail looked shorter today. — 兩位隊友今天簡短地爭論哪條步道看起來比較短。 |
| `w_850_attend` | **attend** | `verb` (動詞) /əˈtend/ | 出席；參加 | attend / attended / attended / attending / attends | the morning assembly · the music concert · the science club meeting | [city] 拿著入場券準時走進禮堂參加精彩的音樂會 | Leo and Bella will attend the school music concert tonight. — Leo 和 Bella 今晚會參加學校的音樂會。 |
| `w_850_avoid` | **avoid** | `verb` (動詞) /əˈvɔɪd/ | 避免；避開 | avoid / avoided / avoided / avoiding / avoids | the wet muddy puddle · noisy crowded streets · sugary bedtime snacks | [city] 行人小心繞過地面上的大水窪保持鞋子乾爽 | Pip carefully avoided the deep puddle on his walk home. — Pip 在回家路上小心避開了深水窪。 |
| `w_850_combine` | **combine** | `verb` (動詞) /kəmˈbaɪn/ | 結合；混合 | combine / combined / combined / combining / combines | warm water and flour · two bright paint colors · science facts and charts | [kitchen] 將黃色和藍色顏料調和在一起變出亮綠色 | If you combine yellow and blue paint, you make green. — 如果你把黃色和藍色顏料混合在一起，就會變成綠色。 |
| `w_850_confirm` | **confirm** | `verb` (動詞) /kənˈfɜːrm/ | 確認；證實 | confirm / confirmed / confirmed / confirming / confirms | the train departure time · the final quiz answer · the camping date | [classroom] 對照行事曆仔細打勾確認郊遊的出發時間 | Please confirm your seat before the bus leaves tomorrow morning. — 請在明天早上公車出發前確認你的座位。 |
| `w_850_consider` | **consider** | `verb` (動詞) /kənˈsɪd.ər/ | 考慮；思考 | consider / considered / considered / considering / considers | the backup picnic plan · every teammate's opinion · a safer bike route | [night] 托著下巴望著星空安靜思考最好的解決方案 | Our team will consider every idea before choosing the poster design. — 我們團隊會在決定海報設計前考慮每一個想法。 |
| `w_850_convince` | **convince** | `verb` (動詞) /kənˈvɪns/ | 說服；使相信 | convince / convinced / convinced / convincing / convinces | the class to recycle · the team to practice · the club to plant trees | [meadow] 用清楚的好理由讓同學點頭同意一起加入計畫 | Benny convinced his friends to plant sunflowers behind the shed. — Benny 說服了朋友們在小屋後面種植向日葵。 |
| `w_850_maintain` | **maintain** | `verb` (動詞) /meɪnˈteɪn/ | 維持；保養 | maintain / maintained / maintained / maintaining / maintains | a clean wooden desk · healthy sleeping habits · the old park bicycle | [meadow] 細心擦拭腳踏車並幫輪胎打氣保持良好車況 | Regular oiling helps Dad maintain our family bicycles for years. — 定期上油幫助爸爸多年來妥善保養我們家的腳踏車。 |
| `w_850_depend` | **depend** | `verb` (動詞) /dɪˈpend/ | 依賴；取決於 | depend / depended / depended / depending / depends | on careful teamwork · on accurate weather maps · on Leo's clear directions | [forest] 森林裡的小夥伴互相依靠彼此幫忙順利前進 | Our weekend picnic plans depend on the weather forecast. — 我們週末的野餐計畫取決於天氣預報。 |
| `w_850_express` | **express** | `verb` (動詞) /ɪkˈspres/ | 表達；表示<br><small>另義：（形容詞）特快的</small> | express / expressed / expressed / expressing / expresses | warm gratitude · a creative new idea · honest feelings | [classroom] 用畫作與感謝卡片真誠說出心裡的快樂感受 | Drawing lets young artists express their feelings without saying words. — 畫畫讓小小藝術家不用開口就能表達自己的感受。 |
| `w_850_identify` | **identify** | `verb` (動詞) /aɪˈden.t̬ə.faɪ/ | 辨認；識別 | identify / identified / identified / identifying / identifies | the colorful songbird · the mystery tree leaf · the bright evening star | [forest] 對照圖鑑書仔細辨認樹枝上漂亮的彩色小鳥 | Ollie used a field guide to identify five forest birds. — Ollie 用圖鑑辨認出五種森林鳥類。 |
| `w_850_increase` | **increase** | `verb` (動詞) /ɪnˈkriːs/ | 增加；提高<br><small>另義：（名詞）增長</small> | increase / increased / increased / increasing / increases | the daily reading goal · the garden water supply · the total recycling score | [classroom] 練習紀錄表上的折線一天比一天往上升高 | Daily reading helped Mia increase her English vocabulary very quickly. — 每天閱讀幫助 Mia 非常快速地增加她的英文詞彙量。 |
| `w_850_manage` | **manage** | `verb` (動詞) /ˈmæn.ɪdʒ/ | 管理；安排<br><small>另義：（動詞）設法做到</small> | manage / managed / managed / managing / manages | the weekly study schedule · the school book booth · the soccer team budget | [classroom] 把讀書與運動時間排進整齊的每週行事曆 | Pip uses a small notebook to manage his homework time. — Pip 用一本小筆記本來管理他的作業時間。 |
| `w_850_preserve` | **preserve** | `verb` (動詞) /prɪˈzɜːrv/ | 保護；保存 | preserve / preserved / preserved / preserving / preserves | the ancient cedar forest · rare sea turtle nests · old family recipe books | [forest] 圍起友善保護標示守護千年神木與森林生態 | National parks help preserve wild forests for future generations. — 國家公園有助於為下一代保護原始森林。 |
| `w_850_prevent` | **prevent** | `verb` (動詞) /prɪˈvent/ | 預防；防止 | prevent / prevented / prevented / preventing / prevents | wet floor accidents · painful winter colds · plastic beach litter | [kitchen] 隨手擦乾地板水漬防止家人經過時滑倒 | Cleaning up spilled juice helps prevent slips in the kitchen. — 擦乾淨灑出來的果汁有助於防止在廚房滑倒。 |
| `w_850_promote` | **promote** | `verb` (動詞) /prəˈmoʊt/ | 推廣；促進<br><small>另義：（動詞）升遷；促銷</small> | promote / promoted / promoted / promoting / promotes | daily library reading · clean energy habits · friendly playground games | [city] 拿著大聲公與海報熱情宣導減塑愛地球觀念 | Colorful posters promote reusable bottles at our neighborhood market. — 色彩繽紛的海報在我們社區市集推廣環保水壺。 |
| `w_850_provide` | **provide** | `verb` (動詞) /prəˈvaɪd/ | 提供；供應 | provide / provided / provided / providing / provides | fresh drinking water · extra colored pencils · helpful study guides | [meadow] 貼心地為參加野餐的朋友準備點心與飲水 | Public libraries provide free books and quiet desks for everyone. — 公共圖書館為大家提供免費書籍和安靜的書桌。 |
| `w_850_reduce` | **reduce** | `verb` (動詞) /rɪˈduːs/ | 減少；降低 | reduce / reduced / reduced / reducing / reduces | daily plastic waste · loud classroom noise · unnecessary power use | [kitchen] 帶布袋去買菜減少使用一次性塑膠袋 | Bringing cloth bags helps families reduce plastic waste every week. — 攜帶環保布袋幫助家庭每週減少塑膠垃圾。 |
| `w_850_available` | **available** | `adj` (形容詞) /əˈveɪ.lə.bəl/ | 可用的；有空的 | — | — | [classroom] 圖書館書架上整齊陳列隨時可供借閱的新書 | Three new comic books are available at the school library today. — 學校圖書館今天有三本新漫畫可供借閱。 |
| `w_850_aware` | **aware** | `adj` (形容詞) /əˈwer/ | 意識到的；察覺的 | — | — | [city] 過馬路時隨時留意左右來車保持高度警覺 | Smart cyclists stay aware of turning cars at busy corners. — 聰明的單車騎士在繁忙路口會隨時留意轉彎車輛。 |
| `w_850_complex` | **complex** | `adj` (形容詞) /kəmˈpleks/ | 複雜的 | — | — | [classroom] 許多大小齒輪互相咬合運作的精密鐘錶構造 | The old wooden clock contains a complex set of brass gears. — 這座古老的木頭時鐘裡有一組複雜的黃銅齒輪。 |
| `w_850_cultural` | **cultural** | `adj` (形容詞) /ˈkʌl.tʃər.əl/ | 文化的 | — | — | [city] 各地服飾與傳統技藝齊聚一堂的熱鬧展覽 | Students enjoyed traditional dances at the autumn cultural festival. — 學生們在秋季文化祭欣賞了傳統舞蹈。 |
| `w_850_current` | **current** | `adj` (形容詞) /ˈkɜːr.ənt/ | 目前的；當前的<br><small>另義：（名詞）水流；電流</small> | — | — | [classroom] 佈告欄上貼著本週最新的班級活動公告 | Our current classroom project explores how windmills produce clean power. — 我們目前的課堂專題在探討風車如何產生乾淨電力。 |
| `w_850_diverse` | **diverse** | `adj` (形容詞) /dɪˈvɜːrs/ | 多元的；多樣的 | — | — | [meadow] 草原上開滿各式各樣顏色繽紛的美麗花朵 | Coral reefs shelter diverse sea creatures of every bright color. — 珊瑚礁孕育了各式各樣色彩繽紛的海洋生物。 |
| `w_850_effective` | **effective** | `adj` (形容詞) /ɪˈfek.tɪv/ | 有效的 | — | — | [classroom] 使用彩色便利貼做筆記讓複習變得事半功倍 | Drawing simple mind maps is an effective way to study history. — 畫簡單的心智圖是讀歷史的有效方法。 |
| `w_850_equal` | **equal** | `adj` (形容詞) /ˈiː.kwəl/ | 平等的；相等的 | — | — | [kitchen] 把草莓蛋糕平均切成大小完全一樣的四等份 | Mom cut the warm apple pie into four equal slices. — 媽媽把熱騰騰的蘋果派切成四塊相等的切片。 |
| `w_850_global` | **global** | `adj` (形容詞) /ˈɡloʊ.bəl/ | 全球的；世界的 | — | — | [night] 深藍星空中閃閃發亮的整顆藍色地球儀 | Protecting ocean wildlife is a shared global goal for everyone. — 保護海洋野生動物是全世界共同的目標。 |
| `w_850_local` | **local** | `adj` (形容詞) /ˈloʊ.kəl/ | 當地的；在地的 | — | — | [city] 社區轉角溫馨小農攤位賣著新鮮採收水果 | We buy sweet tomatoes from our local weekend farm stand. — 我們在當地的週末農夫攤位買香甜的番茄。 |
| `w_850_mental` | **mental** | `adj` (形容詞) /ˈmen.t̬əl/ | 心理的；心智的 | — | — | [meadow] 在微風吹拂的草地上伸展放鬆照顧好心情 | Quiet reading and enough sleep support children's mental health. — 安靜閱讀與充足睡眠有助於孩子的心理健康。 |
| `w_850_natural` | **natural** | `adj` (形容詞) /ˈnætʃ.ər.əl/ | 自然的；天然的 | — | — | [forest] 陽光灑進沒有人工建築的清幽綠色山谷溪流 | Bees collect sweet natural nectar from bright meadow flowers. — 蜜蜂從明亮的草地花朵收集香甜的天然花蜜。 |
| `w_850_necessary` | **necessary** | `adj` (形容詞) /ˈnes.ə.ser.i/ | 必需的；必要的 | — | — | [mountain] 出發爬山前裝滿水壺、雨衣和急救包等必備品 | Warm jackets are necessary when hiking on windy mountains. — 在多風的山上健行時，保暖外套是必需的。 |
| `w_850_positive` | **positive** | `adj` (形容詞) /ˈpɑː.zə.t̬ɪv/ | 正向的；積極的<br><small>另義：（形容詞）正數的；陽性的</small> | — | — | [meadow] 朝著溫暖太陽微笑綻放充滿朝氣的向日葵 | Sending a thank-you note creates a positive classroom mood. — 送出一張感謝卡能營造正向的教室氣氛。 |
| `w_850_public` | **public** | `adj` (形容詞) /ˈpʌb.lɪk/ | 公共的；公開的 | — | — | [city] 所有人都能免費進入閱讀與搭乘的城市設施 | Taking public transit reduces morning traffic in big cities. — 搭乘大眾運輸能減少大城市的早晨交通壅塞。 |
| `w_850_serious` | **serious** | `adj` (形容詞) /ˈsɪr.i.əs/ | 認真的；嚴肅的<br><small>另義：（形容詞）嚴重的</small> | — | — | [classroom] 專注低頭檢查科學模型每個細節的認真眼神 | Leo looked very serious while checking his bridge model carefully. — Leo 仔細檢查他的橋梁模型時看起來非常認真。 |
| `w_850_valuable` | **valuable** | `adj` (形容詞) /ˈvæl.jə.bəl/ | 寶貴的；有價值的 | — | — | [night] 細心收藏在木盒裡的閃亮紀念徽章與舊照片 | Grandpa's handmade compass is a valuable treasure to our family. — 爺爺親手製作的指南針是我們家寶貴的珍藏。 |
| `w_850_especially` | **especially** | `adv` (副詞) /ɪˈspeʃ.əl.i/ | 特別地；尤其 | — | — | [kitchen] 滿桌水果中眼睛發亮特別想先吃紅通通的草莓 | Bella loves fresh fruit, especially sweet strawberries in cool winter. — Bella 喜歡新鮮水果，尤其是涼爽冬天的甜草莓。 |
| `w_850_eventually` | **eventually** | `adv` (副詞) /ɪˈven.tʃu.ə.li/ | 最終；終於 | — | — | [mountain] 走完漫長山路終於看見山頂耀眼的金色日出 | After many careful tries, Pip eventually solved the wooden maze. — 經過多次細心嘗試後，Pip 終於解開了木頭迷宮。 |
| `w_850_gradually` | **gradually** | `adv` (副詞) /ˈɡrædʒ.u.ə.li/ | 逐漸地；慢慢地 | — | — | [meadow] 小小嫩芽一天一天慢慢長高並開出美麗花朵 | The tiny green sprout gradually grew into a tall sunflower. — 小小綠芽逐漸長成了一株高大的向日葵。 |
| `w_850_however` | **however** | `adv` (副詞) /haʊˈev.ər/ | 然而；不過 | — | — | [city] 原本是大晴天卻突然飄來烏雲需要撐起雨傘 | The sky looked bright; however, sudden rain started before noon. — 天空看起來很明亮，然而中午前卻突然下起雨來。 |
| `w_850_immediately` | **immediately** | `adv` (副詞) /ɪˈmiː.di.ət.li/ | 立即；馬上 | — | — | [kitchen] 聽到鈴聲響起立刻放下東西迅速跑去幫忙 | When the bell rang, Benny immediately opened the classroom door. — 鐘聲一響，Benny 立刻打開了教室的門。 |
| `w_850_recently` | **recently** | `adv` (副詞) /ˈriː.sənt.li/ | 最近；近來 | — | — | [city] 街角前幾天才剛開幕並掛上彩色氣球的新書店 | A cozy new bakery recently opened near the train station. — 一間溫馨的新麵包店最近在火車站附近開幕了。 |
| `w_850_therefore` | **therefore** | `adv` (副詞) /ˈðer.fɔːr/ | 因此；所以 | — | — | [classroom] 仔細複習重點筆記因此順利完成測驗挑戰 | It rained heavily; therefore, our soccer match moved indoors today. — 雨下得很大，因此我們今天的足球賽改到室內舉行。 |
| `w_850_beyond` | **beyond** | `prep` (介系詞) /bɪˈjɑːnd/ | 超越；在……那邊 | — | — | [mountain] 望向遠方高聳山嶺更遠處的閃耀夕陽景色 | A quiet blue lake shines just beyond the tall pine hill. — 一座寧靜的藍色湖泊就在高聳松樹山丘的那一邊閃耀。 |
| `w_850_despite` | **despite** | `prep` (介系詞) /dɪˈspaɪt/ | 儘管；不管 | — | — | [meadow] 雖然天空飄著小雨依然撐傘微笑向前散步 | Despite the chilly wind, the scouts finished setting up camp. — 儘管刮著冷風，童軍們還是完成了紮營工作。 |
| `w_850_throughout` | **throughout** | `prep` (介系詞) /θruːˈaʊt/ | 貫穿；遍及 | — | — | [forest] 四季更替整整一年都傳來清脆鳥鳴的綠林 | Birds sing cheerful songs throughout the warm spring morning. — 鳥兒在整個溫暖的春晨裡唱著愉快的歌。 |
| `w_850_within` | **within** | `prep` (介系詞) /wɪðˈɪn/ | 在……之內 | — | — | [classroom] 沙漏計時還沒流完就準時交出整齊的考卷 | Everyone finished the short math quiz within ten minutes. — 大家在十分鐘之內就完成了簡短的數學小考。 |
| `w_850_achievement` | **achievement** | `noun` (名詞) /əˈtʃiːv.mənt/ | 成就；成績 | — | — | [mountain] 登上山頂插旗慶祝學習成就的閃亮獎盃 | Finishing five hundred English words is a wonderful achievement! — 完成五百個英文單字是一項非常棒的成就！ |
| `w_850_astronomy` | **astronomy** | `noun` (名詞) /əˈstrɑː.nə.mi/ | 天文學 | — | — | [night] 用望遠鏡研究星系與行星的天文學社團 | Ollie teaches Pip basic astronomy using star charts. — Ollie 用星圖教導 Pip 基礎天文學。 |
| `w_850_atmosphere` | **atmosphere** | `noun` (名詞) /ˈæt.məs.fɪr/ | 大氣層；氣氛<br><small>另義：（雙義）地球大氣層／環境氣氛</small> | — | — | [night] 地球周圍保護生命的美麗藍色大氣層 | Earth's thin blue atmosphere protects us from harsh sunlight. — 地球薄薄的藍色大氣層保護我們免受強烈陽光傷害。 |
| `w_850_climate` | **climate** | `noun` (名詞) /ˈklaɪ.mət/ | 氣候 | — | — | [meadow] 研究各地長期氣溫與降雨的地球氣候圖 | Planting green forests helps keep our global climate balanced. — 種植綠色森林有助於維持全球氣候平衡。 |
| `w_850_community` | **community** | `noun` (名詞) /kəˈmjuː.nə.t̬i/ | 社區；社群 | — | — | [city] 鄰居們齊心協力種花打掃的溫暖社區 | Our friendly community built a shared garden for everyone. — 我們友善的社區為大家打造了一座共享花園。 |
| `w_850_confidence` | **confidence** | `noun` (名詞) /ˈkɑːn.fɪ.dəns/ | 信心；自信 | — | — | [classroom] 站上講台眼神發亮充滿自信發表故事 | Reading aloud every morning builds strong speaking confidence. — 每天早上大聲朗讀能建立滿滿的口說自信。 |
| `w_850_creativity` | **creativity** | `noun` (名詞) /ˌkriː.eɪˈtɪv.ə.t̬i/ | 創造力 | — | — | [classroom] 畫筆與彩色紙張激發無限創造力 | Building solar models requires both teamwork and creativity. — 製作太陽能模型需要團隊合作與創造力。 |
| `w_850_curiosity` | **curiosity** | `noun` (名詞) /ˌkjʊr.iˈɑː.sə.t̬i/ | 好奇心 | — | — | [forest] 拿著放大鏡探索大自然奧秘的滿滿好奇心 | Leo's curiosity led him to discover how rainbows form. — Leo 的好奇心引領他發現彩虹是如何形成的。 |
| `w_850_decision` | **decision** | `noun` (名詞) /dɪˈsɪʒ.ən/ | 決定；決策 | — | — | [classroom] 仔細思考各個選項後做出的聰明決定 | Choosing to read for twenty minutes daily is a smart decision. — 決定每天閱讀二十分鐘是一個聰明的選擇。 |
| `w_850_discovery` | **discovery** | `noun` (名詞) /dɪˈskʌv.ər.i/ | 發現 | — | — | [forest] 在山丘岩層發現古代貝殼化石的新發現 | Finding a fossil leaf was an exciting science discovery. — 找到一片樹葉化石是一個令人興奮的科學發現。 |
| `w_850_education` | **education** | `noun` (名詞) /ˌedʒ.əˈkeɪ.ʃən/ | 教育 | — | — | [classroom] 充滿圖書與實驗器材的快樂學習教育環境 | Good education opens bright doors to the whole world. — 良好的教育為我們打開通往全世界的明亮大門。 |
| `w_850_equipment` | **equipment** | `noun` (名詞) /ɪˈkwɪp.mənt/ | 裝備；器材 | — | — | [mountain] 整齊排列的望遠鏡、指南針與健行裝備 | Check all camping equipment before hiking up the mountain. — 登山前要檢查所有的露營裝備。 |
| `w_850_evidence` | **evidence** | `noun` (名詞) /ˈev.ɪ.dəns/ | 證據；根據 | — | — | [forest] 泥土上的小腳印成為小熊經過的有趣證據 | Tiny paw prints in the mud gave clear evidence of Pip's path. — 泥土上的小腳印提供了 Pip 路線的清楚證據。 |
| `w_850_experience` | **experience** | `noun` (名詞) /ɪkˈspɪr.i.əns/ | 經驗；體驗 | — | — | [ocean] 第一次親手揚帆航海的難忘體驗 | Planting our own garden was an unforgettable learning experience. — 親手種植自己的花園是一次難忘的學習體驗。 |
| `w_850_gravity` | **gravity** | `noun` (名詞) /ˈɡræv.ə.t̬i/ | 地心引力；重力 | — | — | [meadow] 紅蘋果因為地球重力從樹枝往下掉落 | Earth's gravity keeps our feet safely on the ground. — 地球的重力讓我們的雙腳穩穩站在地面上。 |
| `w_850_harmony` | **harmony** | `noun` (名詞) /ˈhɑːr.mə.ni/ | 和諧；融洽 | — | — | [forest] 動物與森林和諧共處、琴瑟和鳴的畫面 | All woodland creatures live in peaceful harmony together. — 所有森林生物在和平和諧中共同生活。 |
| `w_850_horizon` | **horizon** | `noun` (名詞) /həˈraɪ.zən/ | 地平線；視野 | — | — | [ocean] 金色朝陽從湛藍海平線緩緩升起 | The golden sun rose slowly above the calm ocean horizon. — 金色太陽從平靜的海平線緩緩升起。 |
| `w_850_imagination` | **imagination** | `noun` (名詞) /ɪˌmædʒ.əˈneɪ.ʃən/ | 想像力 | — | — | [night] 打開故事書飛出彩虹城堡與飛馬的想像力 | Storybooks spark bright imagination inside young minds. — 故事書在孩子的心中點亮燦爛的想像力。 |
| `w_850_invention` | **invention** | `noun` (名詞) /ɪnˈven.ʃən/ | 發明物；發明 | — | — | [classroom] 會幫忙整理玩具的可愛發條小機器人發明 | The solar-powered water filter is a brilliant green invention. — 太陽能濾水器是一項絕妙的環保發明。 |
| `w_850_knowledge` | **knowledge** | `noun` (名詞) /ˈnɑː.lɪdʒ/ | 知識 | — | — | [classroom] 滿載自然科學與語言知識的圖書館寶庫 | Sharing knowledge with friends helps everyone grow smarter. — 和朋友分享知識讓每個人都變得更聰明。 |
| `w_850_leadership` | **leadership** | `noun` (名詞) /ˈliː.dər.ʃɪp/ | 領導力 | — | — | [meadow] 傾聽隊友意見並帶領團隊前進的好領導力 | Kindness and listening show true leadership in any team. — 善良與傾聽在任何團隊中都展現了真正的領導力。 |
| `w_850_memory` | **memory** | `noun` (名詞) /ˈmem.ər.i/ | 記憶；回憶 | — | — | [classroom] 閃閃發光的珍貴相簿與超強記憶力 | Spaced review strengthens your long-term vocabulary memory. — 間隔複習能強化你的長期單字記憶。 |
| `w_850_method` | **method** | `noun` (名詞) /ˈmeθ.əd/ | 方法；步驟 | — | — | [classroom] 一步一步照著科學實驗方法完成測試 | Drawing picture clues is a fun method to remember words. — 畫圖像線索是記單字的一個有趣方法。 |
| `w_850_nature` | **nature** | `noun` (名詞) /ˈneɪ.tʃər/ | 大自然 | — | — | [forest] 山林、溪流與野生動物構成的美麗大自然 | Walking quietly in nature helps our minds feel refreshed. — 在大自然中安靜散步讓心情煥然一新。 |
| `w_850_opinion` | **opinion** | `noun` (名詞) /əˈpɪn.jən/ | 意見；看法 | — | — | [classroom] 每個人輪流有禮貌地分享自己的看法 | Everyone shared a polite opinion during our class discussion. — 班級討論時每個人都有禮貌地分享意見。 |
| `w_850_opportunity` | **opportunity** | `noun` (名詞) /ˌɑː.pərˈtuː.nə.t̬i/ | 機會 | — | — | [city] 打開一扇通往新挑戰與成長的大門 | Joining the science fair is a great opportunity to learn. — 參加科學展覽是一個很好的學習機會。 |
| `w_850_progress` | **progress** | `noun` (名詞) /ˈprɑː.ɡres/ | 進步；進展 | — | — | [meadow] 學習進度條一天比一天更往前邁進 | Look at your daily progress on the vocabulary chart! — 看看你在單字進度表上每天的進步！ |
| `w_850_strategy` | **strategy** | `noun` (名詞) /ˈstræt̬.ə.dʒi/ | 策略；計畫 | — | — | [classroom] 在白板上畫好合作過關的聰明策略圖 | Our team planned a smart strategy for the memory match. — 我們小隊為記憶翻牌遊戲規劃了一個聰明策略。 |
| `w_850_technology` | **technology** | `noun` (名詞) /tekˈnɑː.lə.dʒi/ | 科技 | — | — | [city] 用乾淨太陽能與平板科技幫助學習與生活 | Clean technology helps solar cars run without smoke. — 乾淨科技讓太陽能車不排放廢氣就能行駛。 |
| `w_850_wildlife` | **wildlife** | `noun` (名詞) /ˈwaɪld.laɪf/ | 野生動植物 | — | — | [forest] 受到森林保護區守護的豐富野生動物 | National parks protect forest wildlife and clean streams. — 國家公園保護森林野生動物與清澈溪流。 |
| `w_850_adapt` | **adapt** | `verb` (動詞) /əˈdæpt/ | 適應；調整 | adapt / adapted / adapted / adapting / adapts | to the cold weather · to a new school · the team plan | [mountain] 北極狐換上雪白毛皮適應冬天雪地 | Mountain animals adapt smoothly to chilly winter weather. — 山區動物能順利適應寒冷的冬天氣候。 |
| `w_850_admire` | **admire** | `verb` (動詞) /ədˈmaɪr/ | 欣賞；欽佩 | admire / admired / admired / admiring / admires | the glowing night sky · Bella’s creative artwork · brave mountain hikers | [night] 仰望璀璨星空由衷讚嘆大自然之美 | Visitors admire the colorful lanterns at the night festival. — 遊客們在夜間燈會欣賞繽紛的燈籠。 |
| `w_850_announce` | **announce** | `verb` (動詞) /əˈnaʊns/ | 宣布；公布 | announce / announced / announced / announcing / announces | the spelling bee winners · the exciting field trip · the festival schedule | [classroom] 拿著大聲公宣布全班校外教學的好消息 | The principal will announce our sports day winners soon. — 校長很快就會宣布運動會的獲勝者。 |
| `w_850_appreciate` | **appreciate** | `verb` (動詞) /əˈpriː.ʃi.eɪt/ | 感謝；欣賞 | appreciate / appreciated / appreciated / appreciating / appreciates | every kind helper · Grandma’s warm cookies · the peaceful forest | [meadow] 雙手獻上花朵感謝夥伴的溫暖幫忙 | We deeply appreciate our teacher's patient guidance. — 我們深深感謝老師耐心的指導。 |
| `w_850_arrange` | **arrange** | `verb` (動詞) /əˈreɪndʒ/ | 排列；安排 | arrange / arranged / arranged / arranging / arranges | the storybooks by color · chairs in a circle · the class picnic | [classroom] 把書架上的故事書照彩虹顏色排整齊 | Pip arranges his picture books neatly by size. — Pip 按照大小整齊排列他的圖畫書。 |
| `w_850_balance` | **balance** | `verb` (動詞) /ˈbæl.əns/ | 平衡<br><small>另義：（名詞）天平；平衡感；餘額</small> | balance / balanced / balanced / balancing / balances | study and outdoor play · the wooden blocks · on one foot | [meadow] 在平衡木上張開雙手穩穩保持平衡 | Students balance study time with daily outdoor exercise. — 學生們平衡讀書時間與每日戶外運動。 |
| `w_850_communicate` | **communicate** | `verb` (動詞) /kəˈmjuː.nə.keɪt/ | 溝通；交流 | communicate / communicated / communicated / communicating / communicates | clearly with teammates · through friendly letters · in simple English | [classroom] 和來自不同地方的朋友用英文開心交流 | Learning English helps us communicate around the world. — 學英文幫助我們和世界各地的人溝通。 |
| `w_850_compete` | **compete** | `verb` (動詞) /kəmˈpiːt/ | 比賽；競爭 | compete / competed / competed / competing / competes | in the friendly race · in the spelling bee · with good sportsmanship | [meadow] 在友誼賽跑道上全力奔跑互相切磋 | Friendly teams compete fairly in Saturday's soccer match. — 友善的隊伍在星期六的足球賽中公平競爭。 |
| `w_850_complete` | **complete** | `verb` (動詞) /kəmˈpliːt/ | 完成<br><small>另義：（形容詞）完整的；全部的</small> | complete / completed / completed / completing / completes | the daily quest · the science poster · ten flashcard reviews | [classroom] 將最後一塊任務拼圖放上宣告完成 | Ethan worked steadily to complete every daily quest. — Ethan 穩定努力地完成每一個每日任務。 |
| `w_850_concentrate` | **concentrate** | `verb` (動詞) /ˈkɑːn.sən.treɪt/ | 專心；集中注意力 | concentrate / concentrated / concentrated / concentrating / concentrates | on the spelling puzzle · on the science book · on Ollie’s explanation | [classroom] 在安靜書桌前全神貫注思考解題 | Quiet music helps many students concentrate while studying. — 輕柔的音樂幫助許多學生在讀書時專心。 |
| `w_850_connect` | **connect** | `verb` (動詞) /kəˈnekt/ | 連接；聯繫 | connect / connected / connected / connecting / connects | two puzzle pieces · the toy train tracks · words with pictures | [classroom] 把小火車軌道一節一節穩穩接起來 | Let's connect the wooden tracks to build a longer railway. — 我們把木頭軌道接起來建造一條更長的鐵路吧。 |
| `w_850_construct` | **construct** | `verb` (動詞) /kənˈstrʌkt/ | 建造；構築 | construct / constructed / constructed / constructing / constructs | a strong paper bridge · a cozy birdhouse · a Lego space station | [classroom] 看藍圖用積木建造堅固的橋樑模型 | Young engineers construct sturdy bridges using craft sticks. — 小小工程師用冰棒棍建造堅固的橋樑。 |
| `w_850_contribute` | **contribute** | `verb` (動詞) /kənˈtrɪb.juːt/ | 貢獻；出力 | contribute / contributed / contributed / contributing / contributes | helpful drawing ideas · used storybooks · to the team poster | [classroom] 捐出讀完的故事書充實班級圖書角 | Every teammate can contribute a creative idea to our project. — 每位隊友都能為我們的專題貢獻一個創意點子。 |
| `w_850_demonstrate` | **demonstrate** | `verb` (動詞) /ˈdem.ən.streɪt/ | 示範；展示 | demonstrate / demonstrated / demonstrated / demonstrating / demonstrates | the volcano experiment · proper hand washing · how magnets work | [classroom] 在實驗桌前示範小蘇打火山冒泡原理 | Ollie demonstrates how a prism splits sunlight into colors. — Ollie 示範三稜鏡如何把陽光分成七彩顏色。 |
| `w_850_develop` | **develop** | `verb` (動詞) /dɪˈvel.əp/ | 培養；發展 | develop / developed / developed / developing / develops | daily reading habits · strong teamwork skills · a clever new app | [meadow] 天天練習培養出越來越強的閱讀習慣 | Daily practice helps children develop strong reading habits. — 每天練習能幫助孩子培養良好的閱讀習慣。 |
| `w_850_educate` | **educate** | `verb` (動詞) /ˈedʒ.ə.keɪt/ | 教育；教導 | educate / educated / educated / educating / educates | young learners about nature · visitors at the zoo · students on recycling | [forest] 解說員向大家介紹如何保護森林生態 | Park rangers educate visitors about protecting wild birds. — 公園巡守員教導遊客如何保護野鳥。 |
| `w_850_examine` | **examine** | `verb` (動詞) /ɪɡˈzæm.ɪn/ | 仔細檢查；檢視 | examine / examined / examined / examining / examines | the leaf under glass · every spelling clue · the colorful rock | [classroom] 用顯微鏡仔細觀察樹葉脈絡構造 | Scientists examine tiny pond drops under a bright microscope. — 科學家在明亮的顯微鏡下檢視微小池水。 |
| `w_850_inspire` | **inspire** | `verb` (動詞) /ɪnˈspaɪr/ | 鼓舞；啟發 | inspire / inspired / inspired / inspiring / inspires | classmates to read more · young artists · young readers to dream big | [night] 太空人故事啟發小朋友勇敢追尋夢想 | Great storybooks inspire children to imagine new worlds. — 很棒的故事書啟發孩子們想像新世界。 |
| `w_850_investigate` | **investigate** | `verb` (動詞) /ɪnˈves.tə.ɡeɪt/ | 調查；探究 | investigate / investigated / investigated / investigating / investigates | how seeds sprout · the missing cookies · ocean tide patterns | [forest] 像小小偵探一樣記錄線索探究大自然奧秘 | Students investigate why ice melts faster in warm water. — 學生們探究為什麼冰塊在溫水中融化得更快。 |
| `w_850_participate` | **participate** | `verb` (動詞) /pɑːrˈtɪs.ə.peɪt/ | 參與；參加 | participate / participated / participated / participating / participates | in the science fair · in class discussions · in the beach cleanup | [meadow] 大家熱烈舉手參與淨灘與種樹活動 | All students participate actively in the school science fair. — 所有學生都積極參與學校科學展覽。 |
| `w_850_persuade` | **persuade** | `verb` (動詞) /pərˈsweɪd/ | 說服 | persuade / persuaded / persuaded / persuading / persuades | friends to recycle cans · the class to plant trees · everyone to save water | [classroom] 用清楚的理由說服大家一起改用環保杯 | Bella persuaded her teammates to try the new recycling plan. — Bella 說服了她的隊友嘗試新的回收計畫。 |
| `w_850_predict` | **predict** | `verb` (動詞) /prɪˈdɪkt/ | 預測；預報 | predict / predicted / predicted / predicting / predicts | tomorrow’s sunny weather · the story ending · the science result | [city] 觀察雲層與氣壓圖預測明天的天氣 | Weather scientists predict sunny skies for our weekend picnic. — 氣象科學家預測我們週末野餐會是晴朗好天氣。 |
| `w_850_respect` | **respect** | `verb` (動詞) /rɪˈspekt/ | 尊重；敬重 | respect / respected / respected / respecting / respects | every classmate’s opinion · all living creatures · the quiet library rules | [classroom] 互相點頭傾聽、彼此尊重的溫暖教室 | We respect every teammate's ideas during group work. — 我們在小組合作時尊重每位隊友的想法。 |
| `w_850_succeed` | **succeed** | `verb` (動詞) /səkˈsiːd/ | 成功 | succeed / succeeded / succeeded / succeeding / succeeds | in the reading challenge · with patient practice · as a united team | [mountain] 不斷嘗試不放棄最後終於成功登頂 | Kindness and steady effort help learners succeed anywhere. — 善良與持續的努力幫助學習者在任何地方都能成功。 |
| `w_850_accurate` | **accurate** | `adj` (形容詞) /ˈæk.jər.ət/ | 準確的；精確的 | — | — | [classroom] 量測數據精準命中靶心的準確結果 | Pip gave an accurate answer to every math riddle. — Pip 對每道數學謎題都給出了準確的答案。 |
| `w_850_active` | **active** | `adj` (形容詞) /ˈæk.tɪv/ | 活躍的；積極的 | — | — | [meadow] 每天奔跑跳繩充滿活力的運動小貓 | Staying active outdoors keeps our bodies strong and happy. — 在戶外保持活躍讓我們的身體強壯又快樂。 |
| `w_850_ambitious` | **ambitious** | `adj` (形容詞) /æmˈbɪʃ.əs/ | 有抱負的；有雄心的 | — | — | [mountain] 立志要讀完一百本英文故事的大志向 | The ambitious explorer planned a journey across five islands. — 這位有抱負的探險家規劃了一趟橫跨五座島嶼的旅程。 |
| `w_850_brilliant` | **brilliant** | `adj` (形容詞) /ˈbrɪl.jənt/ | 傑出的；閃耀的 | — | — | [classroom] 閃耀天才光芒想出絕妙解決辦法的燈泡 | Ollie came up with a brilliant solution for the puzzle! — Ollie 想出了一個絕妙的拼圖解決辦法！ |
| `w_850_capable` | **capable** | `adj` (形容詞) /ˈkeɪ.pə.bəl/ | 有能力的；能幹的 | — | — | [classroom] 自己修好玩具車非常能幹的小幫手 | Benny is a capable builder who fixes broken toys quickly. — Benny 是個能幹的建築師，能快速修好壞玩具。 |
| `w_850_cooperative` | **cooperative** | `adj` (形容詞) /koʊˈɑːp.ər.ə.t̬ɪv/ | 合作的；樂於配合的 | — | — | [classroom] 大家分工合作把科學海報做得又快又好 | A cooperative class finishes cleanup in just five minutes! — 一個合作的班級只要五分鐘就能完成打掃！ |
| `w_850_courageous` | **courageous** | `adj` (形容詞) /kəˈreɪ.dʒəs/ | 有勇氣的；無畏的 | — | — | [mountain] 披上勇氣披風勇敢站上舞台朗讀英文 | The courageous mouse spoke English clearly on the big stage. — 有勇氣的小老鼠在大舞台上清楚地說出英文。 |
| `w_850_dependable` | **dependable** | `adj` (形容詞) /dɪˈpen.də.bəl/ | 可靠的；值得信賴的 | — | — | [meadow] 每次答應的事都一定做到的可靠好夥伴 | Benny is a dependable friend who always keeps his promise. — Benny 是一位總是信守承諾的可靠朋友。 |
| `w_850_efficient` | **efficient** | `adj` (形容詞) /ɪˈfɪʃ.ənt/ | 有效率的 | — | — | [classroom] 善用分類標籤整理書桌既整齊又有效率 | Sorting flashcards by color is an efficient study habit. — 按顏色分類單字卡是個有效率的讀書習慣。 |
| `w_850_energetic` | **energetic** | `adj` (形容詞) /ˌen.ərˈdʒet̬.ɪk/ | 精力充沛的 | — | — | [meadow] 睡飽吃好早餐精力充沛去郊遊 | After a healthy breakfast, the puppies feel super energetic! — 吃完健康早餐後，小狗們覺得精力充沛！ |
| `w_850_essential` | **essential** | `adj` (形容詞) /ɪˈsen.ʃəl/ | 必要的；不可或缺的 | — | — | [forest] 陽光、空氣和水是植物生長不可或缺的要素 | Clean water and sunlight are essential for every green plant. — 乾淨的水和陽光對每株綠色植物都是不可或缺的。 |
| `w_850_flexible` | **flexible** | `adj` (形容詞) /ˈflek.sə.bəl/ | 有彈性的；靈活的 | — | — | [meadow] 隨風彎曲卻不會折斷的柔軟竹子 | Having a flexible plan helps when sudden rain arrives. — 擁有彈性的計畫在突然下雨時很有幫助。 |
| `w_850_independent` | **independent** | `adj` (形容詞) /ˌɪn.dɪˈpen.dənt/ | 獨立的；自主的 | — | — | [classroom] 自己整理好書包並準時完成學習的小學生 | Grace became more independent and packed her own backpack. — Grace 變得更獨立，自己整理好書包了。 |
| `w_850_innovative` | **innovative** | `adj` (形容詞) /ˈɪn.ə.veɪ.t̬ɪv/ | 創新的；有新意的 | — | — | [classroom] 用回收寶特瓶打造出的創意自動澆花器 | Students built an innovative watering system from old bottles. — 學生們用舊瓶子打造了一套創新的澆水系統。 |
| `w_850_organized` | **organized** | `adj` (形容詞) /ˈɔːr.ɡə.naɪzd/ | 有條理的；井然有序的 | — | — | [classroom] 文具跟筆記本分門別類擺得整整齊齊 | Bella keeps an organized folder for every school subject. — Bella 為每個學校科目準備了井然有序的資料夾。 |
| `w_850_practical` | **practical** | `adj` (形容詞) /ˈpræk.tɪ.kəl/ | 實用的；務實的 | — | — | [city] 裝有手電筒與指南針的超實用探險工具包 | A waterproof raincoat is very practical on windy trips. — 防水雨衣在風大的旅行中非常實用。 |
| `w_850_reliable` | **reliable** | `adj` (形容詞) /rɪˈlaɪ.ə.bəl/ | 可信賴的；穩定的 | — | — | [city] 無論晴雨每天準時進站的可靠列車 | Our town train is a reliable way to travel safely. — 我們鎮上的火車是安全出遊的可靠方式。 |
| `w_850_respectful` | **respectful** | `adj` (形容詞) /rɪˈspekt.fəl/ | 有禮貌的；尊重人的 | — | — | [classroom] 安靜傾聽同學發表並給予鼓掌的尊重態度 | Being respectful means listening politely while others speak. — 尊重他人就是別人說話時有禮貌地聆聽。 |
| `w_850_accurately` | **accurately** | `adv` (副詞) /ˈæk.jər.ət.li/ | 準確地 | — | — | [classroom] 拼字挑戰一字不差準確拼出單字 | Noah spelled all ten challenge words accurately today! — Noah 今天準確地拼出了全部十個挑戰單字！ |
| `w_850_actively` | **actively** | `adv` (副詞) /ˈæk.tɪv.li/ | 積極地；主動地 | — | — | [classroom] 課堂上積極舉手回答並協助同學 | Leo participates actively in every English game. — Leo 積極參與每一個英文遊戲。 |
| `w_850_bravely` | **bravely** | `adv` (副詞) /ˈbreɪv.li/ | 勇敢地 | — | — | [mountain] 勇敢跨過吊橋迎接高山挑戰 | The tiny mouse stepped bravely onto the wooden stage. — 小老鼠勇敢地踏上了木頭舞台。 |
| `w_850_confidently` | **confidently** | `adv` (副詞) /ˈkɑːn.fɪ.dənt.li/ | 自信地 | — | — | [classroom] 微笑著自信地唸出完整英文句子 | Bella spoke confidently when presenting her nature poster. — Bella 在介紹她的自然海報時自信地發言。 |
| `w_850_effectively` | **effectively** | `adv` (副詞) /ɪˈfek.tɪv.li/ | 有效地 | — | — | [classroom] 團隊清楚分工有效地完成任務 | The four friends worked effectively as a puzzle team. — 四個好朋友作為拼圖團隊有效地合作。 |
| `w_850_patiently` | **patiently** | `adv` (副詞) /ˈpeɪ.ʃənt.li/ | 有耐心地 | — | — | [meadow] 微笑著有耐心地等待小種子一天天長大 | The young gardener waited patiently for the seeds to sprout. — 小小園丁有耐心地等待種子發芽。 |
| `w_850_frequently` | **frequently** | `adv` (副詞) /ˈfriː.kwənt.li/ | 頻繁地；常常 | — | — | [classroom] 常常翻閱單字本複習記憶 | Reviewing flashcards frequently keeps words fresh in mind. — 時常複習單字卡能讓單字在腦海保持清晰。 |
| `w_850_thoughtfully` | **thoughtfully** | `adv` (副詞) /ˈθɔːt.fəl.i/ | 體貼地；深思熟慮地 | — | — | [kitchen] 貼心地把最大塊起司留給好朋友 | Benny thoughtfully saved a warm cookie for Pip. — Benny 貼心地為 Pip 留了一塊熱餅乾。 |

## 900+ 分 — 成人商務封存庫 (B2~C1 預設隱藏)（共 16 字）

| 列管編號 (`id`) | 單字 | 詞性 / 音標 | 中文釋義（含多義補充） | 動詞變化 (`base / past / p.p. / V-ing / 3rd`) | Stage 3 受詞片語 (`objects`) | 字義關聯插畫場景 (`illustrationSpec`) | 雙語情境例句 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `w_900_amortization` | **amortization** | `noun` (名詞) /əˌmɔːr.təˈzeɪ.ʃən/ | 分期攤銷 | — | — | [city] 商務銀行財務攤銷時間表圖示 | The accountant prepared the loan amortization schedule. — 會計師準備了貸款分期攤銷表。 |
| `w_900_litigation` | **litigation** | `noun` (名詞) /ˌlɪt̬.əˈɡeɪ.ʃən/ | 訴訟 | — | — | [city] 法院天秤與法律訴訟卷宗 | Both firms sought mediation to avoid costly litigation. — 兩家公司尋求調解以避免高昂的訴訟成本。 |
| `w_900_conglomerate` | **conglomerate** | `noun` (名詞) /kənˈɡlɑːm.ər.ət/ | 大型企業集團 | — | — | [city] 多棟摩天大樓組成的跨國企業集團 | The media conglomerate owns television and film studios. — 這家媒體企業集團擁有多家電視與電影製片廠。 |
| `w_900_acquisition` | **acquisition** | `noun` (名詞) /ˌæk.wəˈzɪʃ.ən/ | 收購；併購 | — | — | [city] 企業併購簽約與公事包圖示 | The acquisition expanded the company into Asian markets. — 這項收購讓該公司拓展至亞洲市場。 |
| `w_900_equity` | **equity** | `noun` (名詞) /ˈek.wə.t̬i/ | 股權；股東權益 | — | — | [city] 企業股權分配圓餅圖 | Founders retained sixty percent equity after funding. — 創辦人在募資後保留了百分之六十的股權。 |
| `w_900_compliance` | **compliance** | `noun` (名詞) /kəmˈplaɪ.əns/ | 合規；法規遵循 | — | — | [city] 法規稽核檢核表全數合規通過 | Strict data compliance is mandatory for global banks. — 嚴格的資料合規對跨國銀行是強制要求。 |
| `w_900_revenue` | **revenue** | `noun` (名詞) /ˈrev.ə.nuː/ | 營業收入 | — | — | [city] 季度營收成長長條圖 | Annual revenue rose fifteen percent in the fourth quarter. — 第四季的年度營業收入成長了百分之十五。 |
| `w_900_stakeholder` | **stakeholder** | `noun` (名詞) /ˈsteɪkˌhoʊl.dər/ | 利害關係人 | — | — | [city] 會議桌旁共同決策的利害關係人 | Every stakeholder received a copy of the quarterly report. — 每位利害關係人都收到了一份季度報告。 |
| `w_900_negotiation` | **negotiation** | `noun` (名詞) /nəˌɡoʊ.ʃiˈeɪ.ʃən/ | 談判；協商 | — | — | [city] 商務合約條款協商會議 | After hours of negotiation, both sides signed the contract. — 經過數小時談判後，雙方簽署了合約。 |
| `w_900_audit` | **audit** | `verb` (動詞) /ˈɔː.dɪt/ | 審計；稽核 | audit / audited / audited / auditing / audits | the annual ledger · quarterly tax records · the compliance report | [city] 稽核人員仔細核對財務帳本 | External accountants audit the firm’s ledger annually. — 外部會計師每年會審計該公司的帳本。 |
| `w_900_leverage` | **leverage** | `verb` (動詞) /ˈlev.ər.ɪdʒ/ | 善用槓桿；發揮優勢 | leverage / leveraged / leveraged / leveraging / leverages | modern digital tools · strong market data · global team strengths | [city] 運用科技槓桿放大成果 | The startup leveraged AI tools to accelerate delivery. — 該新創公司善用人工智慧工具加速交付。 |
| `w_900_dividend` | **dividend** | `noun` (名詞) /ˈdɪv.ə.dend/ | 股息；紅利 | — | — | [city] 發放年度股息紅利的金幣袋 | Shareholders voted to increase the annual cash dividend. — 股東投票同意提高年度現金股息。 |
| `w_900_arbitration` | **arbitration** | `noun` (名詞) /ˌɑːr.bəˈtreɪ.ʃən/ | 仲裁 | — | — | [city] 商務仲裁庭進行公平裁決 | Contract disputes are settled through binding arbitration. — 合約爭議將透過具約束力的仲裁來解決。 |
| `w_900_portfolio` | **portfolio** | `noun` (名詞) /pɔːrtˈfoʊ.li.oʊ/ | 投資組合；作品集 | — | — | [city] 多元化投資組合公事夾 | Diversifying your portfolio reduces long-term market risk. — 分散投資組合可以降低長期市場風險。 |
| `w_900_prospectus` | **prospectus** | `noun` (名詞) /prəˈspek.təs/ | 公開說明書 | — | — | [city] 新股上市公開說明書文件 | Investors must read the prospectus before buying shares. — 投資人在購買股份前必須閱讀公開說明書。 |
| `w_900_enthusiastically` | **enthusiastically** | `adv` (副詞) /ɪnˌθuː.ziˈæs.tɪk.li/ | 熱情地；熱心地 | — | — | [city] 在國際發表會上熱情鼓掌迎接新方案 | The audience responded enthusiastically to the product launch. — 觀眾對這場新產品發表會反應非常熱烈。 |
