(function (global) {
  'use strict';

  const TRAIT_OPTIONS = {
    furColor: [
      { id: '#F4C98A', label: '奶油起司黃', hex: '#F4C98A', belly: '#FFF2DC', ear: '#FFB5B5' },
      { id: '#D9A773', label: '焦糖餅乾棕', hex: '#D9A773', belly: '#F9E4C8', ear: '#F6A7A7' },
      { id: '#CFD8E3', label: '雲朵銀灰', hex: '#CFD8E3', belly: '#F4F7FA', ear: '#F7B4C6' },
      { id: '#A67C5B', label: '可可小棕', hex: '#A67C5B', belly: '#E8D0BA', ear: '#EFA6A6' },
      { id: '#FAD2CC', label: '草莓奶昔粉', hex: '#FAD2CC', belly: '#FFF2F0', ear: '#FF94A8' },
      { id: '#D7CEF2', label: '薰衣草紫灰', hex: '#D7CEF2', belly: '#F3EFFE', ear: '#F7B2CB' }
    ],
    eyeStyle: [
      { id: 'sparkle', label: '閃亮大眼' },
      { id: 'happy', label: '彎彎笑眼' },
      { id: 'round', label: '圓滾萌眼' },
      { id: 'sleepy', label: '呆萌瞇眼' },
      { id: 'star', label: '星星亮眼' }
    ],
    noseStyle: [
      { id: 'pink_round', label: '粉圓小鼻' },
      { id: 'heart', label: '愛心鼻頭' },
      { id: 'button', label: '鈕扣俏鼻' },
      { id: 'berry', label: '莓果紅鼻' }
    ],
    whiskersStyle: [
      { id: 'classic', label: '經典三鬚' },
      { id: 'curly', label: '捲捲俏鬚' },
      { id: 'short', label: '俐落短鬚' },
      { id: 'whisk_star', label: '閃星長鬚' }
    ],
    mouthStyle: [
      { id: 'smile', label: '甜美微笑' },
      { id: 'grin', label: '開心露齒' },
      { id: 'cat_w', label: '俏皮 w 嘴' },
      { id: 'surprised', label: '驚喜小 o' }
    ],
    cheekStyle: [
      { id: 'rosy', label: '蘋果紅暈' },
      { id: 'freckle', label: '元氣雀斑' },
      { id: 'star_blush', label: '星光腮紅' },
      { id: 'none', label: '清爽無腮紅' }
    ],
    tailLength: [
      { id: 'short', label: '短俏小尾' },
      { id: 'medium', label: '標準彎尾' },
      { id: 'long', label: '長長捲尾' },
      { id: 'curly', label: '彈簧 Q 尾' }
    ]
  };

  const SHOP_CATALOG = [
    // Consumables (weekly recurring gold sinks)
    { id: 'ticket_freeze', slot: 'consumable', consumableKey: 'freeze_ticket', maxHold: 3, name: '連勝急凍券', price: 100, emoji: '🧊', desc: '與 🛡️ 0/2 護盾連動：護盾用完時自動消耗 1 張擋下斷簽（持有上限 3 張）' },
    { id: 'ticket_hint', slot: 'consumable', consumableKey: 'hint_ticket', maxHold: 10, name: '聰明提示券', price: 30, emoji: '💡', desc: '拼字自動填入下個字母，或時態積木直接提示正確關鍵積木（上限 10 張）' },
    { id: 'ticket_reroll', slot: 'consumable', consumableKey: 'reroll_ticket', maxHold: 10, name: '換題魔術券', price: 20, emoji: '🔄', desc: '單字卡、拼字或時態卡關時立即換一題全新題目（上限 10 張）' },
    { id: 'ticket_blindbox', slot: 'consumable', consumableKey: 'blindbox_ticket', maxHold: 10, name: '貼紙盲盒券', price: 80, emoji: '🎁', desc: '每日星星用完後也能用金幣券開貼紙盲盒（上限 10 張）' },
    { id: 'ticket_makeover', slot: 'consumable', name: 'Pip 整容券', price: 150, emoji: '🎟️', desc: '花費 150 起司金幣即可再次自由調整 Pip 的 7 大外貌特徵！' },
    // Hats
    { id: 'hat_beret', slot: 'hat', name: '畫家小貝雷帽', price: 60, emoji: '🎨', desc: '法國畫家風紅貝雷帽' },
    { id: 'hat_explorer', slot: 'hat', name: '叢林探險帽', price: 85, emoji: '🧭', desc: '出外冒險最帥氣的卡其帽' },
    { id: 'hat_wizard', slot: 'hat', name: '星星魔法尖帽', price: 110, emoji: '🪄', desc: '閃爍魔法金星的小尖帽' },
    { id: 'hat_cap', slot: 'hat', name: '元氣反戴棒球帽', price: 55, emoji: '🧢', desc: '雙人對戰超有精神的藍帽' },
    { id: 'hat_winter_beanie', slot: 'hat', seasonal: true, name: '限定·雪花毛帽', price: 240, emoji: '🧶', desc: '季節限定：暖呼呼紅白雪花絨球毛帽' },
    { id: 'hat_gold_crown', slot: 'hat', golden: true, name: '黃金探險王冠', price: 320, emoji: '👑', desc: '進階純金款：鑲嵌紅寶石的探險王冠' },
    // Glasses
    { id: 'glasses_round', slot: 'glasses', name: '學霸圓框眼鏡', price: 50, emoji: '👓', desc: '貓頭鷹 Ollie 推薦款' },
    { id: 'glasses_star', slot: 'glasses', name: '巨星墨鏡', price: 75, emoji: '🕶️', desc: '酷炫桃色星星太陽眼鏡' },
    { id: 'glasses_cool', slot: 'glasses', name: '護目探險鏡', price: 90, emoji: '🥽', desc: '飛行員最愛的藍光護目鏡' },
    { id: 'glasses_gold', slot: 'glasses', golden: true, name: '黃金星光鏡框', price: 260, emoji: '✨', desc: '進階純金款：閃耀星芒的學霸金框眼鏡' },
    // Outfits
    { id: 'outfit_striped', slot: 'outfit', name: '水手條紋衫', price: 70, emoji: '👕', desc: '清爽藍白海軍小T恤' },
    { id: 'outfit_overalls', slot: 'outfit', name: '牛仔吊帶褲', price: 95, emoji: '👖', desc: 'Pip 招牌可愛吊帶裝' },
    { id: 'outfit_cape', slot: 'outfit', name: '勇者紅披風', price: 120, emoji: '🦸', desc: '穿起來像英語小英雄！' },
    { id: 'outfit_hoodie', slot: 'outfit', name: '起司連帽衛衣', price: 100, emoji: '🧀', desc: '溫暖金黃起司圖案衛衣' },
    { id: 'outfit_royal', slot: 'outfit', golden: true, name: '星光皇家斗篷', price: 360, emoji: '🌟', desc: '進階純金款：紫金星紋英語大師斗篷' },
    // Props
    { id: 'prop_cheese', slot: 'prop', name: '黃金小起司', price: 40, emoji: '🧀', desc: 'Pip 最愛的香濃起司塊' },
    { id: 'prop_wand', slot: 'prop', name: '星光魔法棒', price: 80, emoji: '✨', desc: '揮一揮就會拼對單字' },
    { id: 'prop_book', slot: 'prop', name: '迷你單字寶典', price: 65, emoji: '📘', desc: '隨時帶著走的圖畫筆記' },
    { id: 'prop_trophy', slot: 'prop', golden: true, name: '金杯冠軍獎座', price: 280, emoji: '🏆', desc: '進階純金款：刻著 Pip 名字的純金獎盃' },
    // Background Scene Decors
    { id: 'decor_kitchen_curtain', slot: 'scene_decor', sceneId: 'kitchen', name: '廚房格紋窗簾', price: 140, emoji: '🪟', desc: '起司烘焙廚房專屬：暖黃格紋窗簾裝飾' },
    { id: 'decor_forest_campfire', slot: 'scene_decor', sceneId: 'forest', name: '森林暖心營火', price: 160, emoji: '🔥', desc: '星光森林營地專屬：會跳舞的露營營火' },
    { id: 'decor_classroom_bunting', slot: 'scene_decor', sceneId: 'classroom', name: '教室慶典彩旗', price: 150, emoji: '🎏', desc: '小老鼠學園教室專屬：七彩三角慶典旗幟' },
    { id: 'decor_rooftop_telescope', slot: 'scene_decor', sceneId: 'rooftop', name: '屋頂星際望遠鏡', price: 180, emoji: '🔭', desc: '星空屋頂天文台專屬：觀星黃銅望遠鏡' },
    // Buddy-exclusive Accessories
    { id: 'buddy_leo_scarf', slot: 'buddy_gear', buddyId: 'leo', name: 'Leo 紅領巾', price: 180, emoji: '🧣', desc: '陽光貓 Leo 專屬：探險家紅領巾' },
    { id: 'buddy_ollie_gradcap', slot: 'buddy_gear', buddyId: 'ollie', name: 'Ollie 博士方帽', price: 200, emoji: '🎓', desc: '博士鷹 Ollie 專屬：金色流蘇學士帽' },
    { id: 'buddy_benny_bowtie', slot: 'buddy_gear', buddyId: 'benny', name: 'Benny 紳士領結', price: 170, emoji: '🎀', desc: '抱抱熊 Benny 專屬：天藍色紳士領結' },
    { id: 'buddy_bella_ribbon', slot: 'buddy_gear', buddyId: 'bella', name: 'Bella 櫻花蝴蝶結', price: 190, emoji: '🌸', desc: '跳跳兔 Bella 專屬：粉嫩雙耳蝴蝶結' }
  ];

  const STICKER_CATALOG = [
    { id: 'stk_cheese', name: '香濃大起司', emoji: '🧀', color: '#FCD34D', rarity: 'common' },
    { id: 'stk_pip_wave', name: '揮手 Pip', emoji: '🐭', color: '#FDBA74', rarity: 'common' },
    { id: 'stk_leo', name: '陽光貓 Leo', emoji: '🐱', color: '#FDE047', rarity: 'common' },
    { id: 'stk_ollie', name: '博士鷹 Ollie', emoji: '🦉', color: '#93C5FD', rarity: 'rare' },
    { id: 'stk_benny', name: '抱抱熊 Benny', emoji: '🐻', color: '#D6A87C', rarity: 'common' },
    { id: 'stk_bella', name: '跳跳兔 Bella', emoji: '🐰', color: '#F9A8D4', rarity: 'common' },
    { id: 'stk_rocket', name: '英語火箭', emoji: '🚀', color: '#A5B4FC', rarity: 'rare' },
    { id: 'stk_rainbow', name: '彩虹拱門', emoji: '🌈', color: '#6EE7B7', rarity: 'rare' },
    { id: 'stk_crown', name: '黃金小皇冠', emoji: '👑', color: '#FBBF24', rarity: 'epic' },
    { id: 'stk_sunflower', name: '向日葵', emoji: '🌻', color: '#FDE047', rarity: 'common' },
    { id: 'stk_star', name: '滿分金星', emoji: '🌟', color: '#FCD34D', rarity: 'rare' },
    { id: 'stk_cake', name: '派對蛋糕', emoji: '🎂', color: '#F9A8D4', rarity: 'epic' }
  ];

  const SCENE_CANVASES = [
    { id: 'kitchen', name: '起司烘焙廚房', emoji: '🧀', bg: 'linear-gradient(180deg,#FFF5D6 0%,#FDE68A 62%,#D97706 62%,#B45309 100%)' },
    { id: 'forest', name: '星光森林營地', emoji: '🌲', bg: 'linear-gradient(180deg,#BAE6FD 0%,#E0F2FE 55%,#4ADE80 55%,#16A34A 100%)' },
    { id: 'classroom', name: '小老鼠學園教室', emoji: '🏫', bg: 'linear-gradient(180deg,#FEF3C7 0%,#FDE68A 58%,#93C5FD 58%,#60A5FA 100%)' },
    { id: 'rooftop', name: '星空屋頂天文台', emoji: '🔭', bg: 'linear-gradient(180deg,#1E1B4B 0%,#312E81 60%,#475569 60%,#334155 100%)' }
  ];

  function getFurPalette(furColor) {
    const found = TRAIT_OPTIONS.furColor.find((f) => f.hex.toLowerCase() === String(furColor || '').toLowerCase());
    return found || TRAIT_OPTIONS.furColor[0];
  }

  /**
   * 10-Layer Z-Index Dynamic SVG Paper-Doll Renderer for Pip
   */
  function renderPipSVG(appearance = {}, options = {}) {
    const size = options.size || 200;
    const isFrozenGag = Boolean(options.isFrozenGag);
    const isSleepy = !isFrozenGag && Boolean(options.sleepy);
    const isThinking = !isFrozenGag && !isSleepy && Boolean(options.thinking);
    const isWave = !isFrozenGag && !isSleepy && Boolean(options.wave);
    const isCelebrate = !isFrozenGag && !isSleepy && Boolean(options.celebrate);

    const classes = [];
    if (isFrozenGag) classes.push('pip-shiver');
    else if (isCelebrate) classes.push('pip-celebrate');
    else if (isSleepy) classes.push('pip-sleepy');
    else if (isThinking) classes.push('pip-thinking');
    else if (options.idle) classes.push('pip-idle');
    if (isWave) classes.push('pip-wave');
    const animateClass = classes.join(' ');

    const palette = getFurPalette(appearance.furColor);
    const fur = isFrozenGag ? '#9ED8F5' : palette.hex;
    const belly = isFrozenGag ? '#D9F2FF' : palette.belly;
    const earInner = isFrozenGag ? '#8CBCE6' : palette.ear;
    const outline = '#4A3525';
    const eq = appearance.equipped || {};

    // Layer 1: Tail (local pivot at 138, 158)
    const tailMap = {
      short: `<path d="M0 -2 Q27 -10 26 -28" fill="none" stroke="#F497A9" stroke-width="7" stroke-linecap="round"/>`,
      medium: `<path d="M0 0 Q36 -3 40 -36 Q42 -53 30 -56" fill="none" stroke="#F497A9" stroke-width="7" stroke-linecap="round"/>`,
      long: `<path d="M0 0 Q46 4 48 -33 Q50 -70 24 -76 Q12 -78 18 -65" fill="none" stroke="#F497A9" stroke-width="7" stroke-linecap="round"/>`,
      curly: `<path d="M0 0 C32 6 38 -22 22 -30 C8 -37 16 -56 36 -52 C50 -49 48 -72 32 -74" fill="none" stroke="#F497A9" stroke-width="7" stroke-linecap="round"/>`
    };
    const layer1Tail = `<g transform="translate(138, 158)"><g class="pip-layer-tail" data-layer="1-tail">${tailMap[appearance.tailLength] || tailMap.medium}</g></g>`;

    // Layer 2: Body + Legs
    const layer2Body = `
      <g class="pip-layer-body" data-layer="2-body">
        <ellipse cx="100" cy="144" rx="42" ry="36" fill="${fur}" stroke="${outline}" stroke-width="3.5"/>
        <ellipse cx="100" cy="148" rx="26" ry="25" fill="${belly}"/>
        <ellipse cx="78" cy="176" rx="14" ry="7" fill="#F497A9" stroke="${outline}" stroke-width="2.5"/>
        <ellipse cx="122" cy="176" rx="14" ry="7" fill="#F497A9" stroke="${outline}" stroke-width="2.5"/>
      </g>`;

    // Layer 3: Outfit
    let outfitSvg = '';
    if (eq.outfit === 'outfit_striped') {
      outfitSvg = `
        <path d="M62 132 Q100 120 138 132 L139 164 Q100 176 61 164 Z" fill="#FFFFFF" stroke="${outline}" stroke-width="3"/>
        <path d="M63 142 H137 M62 153 H138" stroke="#2563EB" stroke-width="5"/>`;
    } else if (eq.outfit === 'outfit_overalls') {
      outfitSvg = `
        <path d="M64 140 L136 140 L138 166 Q100 178 62 166 Z" fill="#3B82F6" stroke="${outline}" stroke-width="3"/>
        <rect x="74" y="122" width="10" height="22" rx="3" fill="#3B82F6" stroke="${outline}" stroke-width="2.5"/>
        <rect x="116" y="122" width="10" height="22" rx="3" fill="#3B82F6" stroke="${outline}" stroke-width="2.5"/>
        <rect x="86" y="146" width="28" height="16" rx="4" fill="#60A5FA" stroke="${outline}" stroke-width="2"/>`;
    } else if (eq.outfit === 'outfit_cape') {
      outfitSvg = `
        <path d="M62 126 Q100 116 138 126 L152 174 Q100 184 48 174 Z" fill="#EF4444" stroke="${outline}" stroke-width="3" opacity="0.92"/>
        <circle cx="100" cy="127" r="6" fill="#FBBF24" stroke="${outline}" stroke-width="2"/>`;
    } else if (eq.outfit === 'outfit_hoodie') {
      outfitSvg = `
        <path d="M60 130 Q100 118 140 130 L141 165 Q100 178 59 165 Z" fill="#FBBF24" stroke="${outline}" stroke-width="3"/>
        <polygon points="91,144 109,144 102,158" fill="#FEF08A" stroke="${outline}" stroke-width="2"/>`;
    } else if (eq.outfit === 'outfit_royal') {
      outfitSvg = `
        <path d="M58 126 Q100 114 142 126 L156 176 Q100 187 44 176 Z" fill="#6D28D9" stroke="#FBBF24" stroke-width="3.2"/>
        <path d="M62 132 Q100 123 138 132" fill="none" stroke="#FDE047" stroke-width="3"/>
        <circle cx="100" cy="130" r="6.5" fill="#FDE047" stroke="${outline}" stroke-width="2"/>
        <text x="100" y="160" text-anchor="middle" font-size="14" fill="#FDE047">✦</text>`;
    }
    const layer3Outfit = `<g class="pip-layer-outfit" data-layer="3-outfit">${outfitSvg}</g>`;

    // Layer 4: Head + Big Round Mouse Ears (local pivots so CSS rotation stays anchored across engines)
    const layer4Head = `
      <g transform="translate(100, 124)">
        <g class="pip-layer-head" data-layer="4-head">
          <g transform="translate(-24, -44)">
            <g class="pip-layer-ear-l">
              <circle cx="-16" cy="-16" r="26" fill="${fur}" stroke="${outline}" stroke-width="3.5"/>
              <circle cx="-16" cy="-16" r="16" fill="${earInner}"/>
            </g>
          </g>
          <g transform="translate(24, -44)">
            <g class="pip-layer-ear-r">
              <circle cx="16" cy="-16" r="26" fill="${fur}" stroke="${outline}" stroke-width="3.5"/>
              <circle cx="16" cy="-16" r="16" fill="${earInner}"/>
            </g>
          </g>
          <ellipse cx="0" cy="-32" rx="45" ry="37" fill="${fur}" stroke="${outline}" stroke-width="3.5"/>
        </g>
      </g>`;

    // Layer 5: Cheeks
    let cheekSvg = '';
    if (appearance.cheekStyle === 'rosy') {
      cheekSvg = `<ellipse cx="70" cy="100" rx="9" ry="5.5" fill="#FF8FA3" opacity="0.72"/>
                  <ellipse cx="130" cy="100" rx="9" ry="5.5" fill="#FF8FA3" opacity="0.72"/>`;
    } else if (appearance.cheekStyle === 'freckle') {
      cheekSvg = `<g fill="#B45309" opacity="0.7">
        <circle cx="66" cy="99" r="1.7"/><circle cx="72" cy="102" r="1.7"/><circle cx="75" cy="97" r="1.7"/>
        <circle cx="125" cy="97" r="1.7"/><circle cx="128" cy="102" r="1.7"/><circle cx="134" cy="99" r="1.7"/>
      </g>`;
    } else if (appearance.cheekStyle === 'star_blush') {
      cheekSvg = `<text x="64" y="104" font-size="11" fill="#F43F5E">★</text><text x="126" y="104" font-size="11" fill="#F43F5E">★</text>`;
    }
    const layer5Cheeks = `<g data-layer="5-cheeks">${cheekSvg}</g>`;

    // Layer 6: Eyes (+ Frozen Tears / Sleepy Half-Closed)
    let eyeSvg = '';
    if (isFrozenGag) {
      eyeSvg = `
        <path d="M74 84 L88 89 L74 94" fill="none" stroke="${outline}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M126 84 L112 89 L126 94" fill="none" stroke="${outline}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M74 95 Q68 106 75 111 Q81 106 74 95 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5"/>
        <path d="M126 95 Q120 106 127 111 Q133 106 126 95 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5"/>`;
    } else if (isSleepy) {
      eyeSvg = `
        <path d="M74 87 Q82 93 90 87" fill="none" stroke="${outline}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M110 87 Q118 93 126 87" fill="none" stroke="${outline}" stroke-width="3.2" stroke-linecap="round"/>`;
    } else if (appearance.eyeStyle === 'happy') {
      eyeSvg = `
        <path d="M74 88 Q82 79 90 88" fill="none" stroke="${outline}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M110 88 Q118 79 126 88" fill="none" stroke="${outline}" stroke-width="3.5" stroke-linecap="round"/>`;
    } else if (appearance.eyeStyle === 'sleepy') {
      eyeSvg = `
        <ellipse cx="82" cy="87" rx="7" ry="4.5" fill="#1F2937"/>
        <ellipse cx="118" cy="87" rx="7" ry="4.5" fill="#1F2937"/>
        <line x1="74" y1="83" x2="90" y2="83" stroke="${outline}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="110" y1="83" x2="126" y2="83" stroke="${outline}" stroke-width="2.5" stroke-linecap="round"/>`;
    } else if (appearance.eyeStyle === 'star') {
      eyeSvg = `
        <circle cx="82" cy="86" r="8" fill="#1F2937"/>
        <circle cx="118" cy="86" r="8" fill="#1F2937"/>
        <text x="77" y="90" font-size="10" fill="#FDE047">✦</text>
        <text x="113" y="90" font-size="10" fill="#FDE047">✦</text>`;
    } else if (appearance.eyeStyle === 'round') {
      eyeSvg = `
        <circle cx="82" cy="86" r="7.5" fill="#1F2937"/>
        <circle cx="118" cy="86" r="7.5" fill="#1F2937"/>
        <circle cx="84.5" cy="83.5" r="2.2" fill="#FFF"/>
        <circle cx="120.5" cy="83.5" r="2.2" fill="#FFF"/>`;
    } else {
      eyeSvg = `
        <ellipse cx="82" cy="86" rx="8" ry="9" fill="#1F2937"/>
        <ellipse cx="118" cy="86" rx="8" ry="9" fill="#1F2937"/>
        <circle cx="84.5" cy="82.5" r="3" fill="#FFF"/>
        <circle cx="120.5" cy="82.5" r="3" fill="#FFF"/>
        <circle cx="79" cy="89" r="1.4" fill="#FFF"/>
        <circle cx="115" cy="89" r="1.4" fill="#FFF"/>`;
    }
    const eyeStyleClass = isFrozenGag ? 'frozen' : isSleepy ? 'sleepy' : (appearance.eyeStyle || 'sparkle');
    const layer6Eyes = `<g class="pip-layer-eyes pip-eyes-${eyeStyleClass}" data-layer="6-eyes">${eyeSvg}</g>`;

    // Layer 7: Whiskers + Nose (+ Frozen Snot Bubble!)
    let whiskSvg = '';
    if (appearance.whiskersStyle === 'curly') {
      whiskSvg = `
        <path d="M72 98 Q52 92 44 98 M72 103 Q50 105 46 112" fill="none" stroke="${outline}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M128 98 Q148 92 156 98 M128 103 Q150 105 154 112" fill="none" stroke="${outline}" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (appearance.whiskersStyle === 'short') {
      whiskSvg = `
        <path d="M72 99 L56 96 M72 105 L56 107" stroke="${outline}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M128 99 L144 96 M128 105 L144 107" stroke="${outline}" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (appearance.whiskersStyle === 'whisk_star') {
      whiskSvg = `
        <path d="M72 98 L45 92 M72 103 L43 103 M72 108 L47 115" stroke="${outline}" stroke-width="2" stroke-linecap="round"/>
        <path d="M128 98 L155 92 M128 103 L157 103 M128 108 L153 115" stroke="${outline}" stroke-width="2" stroke-linecap="round"/>
        <circle cx="43" cy="103" r="2.4" fill="#F59E0B"/><circle cx="157" cy="103" r="2.4" fill="#F59E0B"/>`;
    } else {
      whiskSvg = `
        <path d="M73 98 L48 93 M73 103 L46 103 M73 108 L49 113" stroke="${outline}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M127 98 L152 93 M127 103 L154 103 M127 108 L151 113" stroke="${outline}" stroke-width="2.2" stroke-linecap="round"/>`;
    }

    const noseColor = isFrozenGag ? '#60A5FA' : appearance.noseStyle === 'berry' ? '#E11D48' : appearance.noseStyle === 'button' ? '#7C2D12' : '#FB7185';
    let noseSvg = `<ellipse cx="100" cy="97" rx="7" ry="5.2" fill="${noseColor}" stroke="${outline}" stroke-width="2"/>`;
    if (appearance.noseStyle === 'heart' && !isFrozenGag) {
      noseSvg = `<path d="M100 103 C92 97 93 91 97 93 C99 94 100 96 100 96 C100 96 101 94 103 93 C107 91 108 97 100 103 Z" fill="#FB7185" stroke="${outline}" stroke-width="1.8"/>`;
    }
    const snotSvg = isFrozenGag
      ? `<path d="M103 100 Q112 110 108 119 Q102 123 99 115 Q99 107 103 100 Z" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.6" opacity="0.9"/>
         <circle cx="108" cy="116" r="5.5" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5" opacity="0.88"/>`
      : '';
    const layer7NoseWhiskers = `<g data-layer="7-nose-whiskers">${whiskSvg}${noseSvg}${snotSvg}</g>`;

    // Layer 8: Mouth
    let mouthSvg = '';
    if (isFrozenGag) {
      mouthSvg = `<path d="M88 111 Q92 107 96 111 Q100 115 104 111 Q108 107 112 111" fill="none" stroke="${outline}" stroke-width="2.6" stroke-linecap="round"/>`;
    } else if (isSleepy) {
      mouthSvg = `<ellipse cx="100" cy="110" rx="5.5" ry="6.5" fill="#FB7185" stroke="${outline}" stroke-width="2.2"/>`;
    } else if (appearance.mouthStyle === 'grin') {
      mouthSvg = `<path d="M88 106 Q100 118 112 106 Z" fill="#FB7185" stroke="${outline}" stroke-width="2.3"/>
                  <path d="M92 106 H108" stroke="#FFF" stroke-width="2.5"/>`;
    } else if (appearance.mouthStyle === 'cat_w') {
      mouthSvg = `<path d="M88 108 Q94 114 100 107 Q106 114 112 108" fill="none" stroke="${outline}" stroke-width="2.5" stroke-linecap="round"/>`;
    } else if (appearance.mouthStyle === 'surprised') {
      mouthSvg = `<ellipse cx="100" cy="110" rx="5" ry="6" fill="#FB7185" stroke="${outline}" stroke-width="2.2"/>`;
    } else {
      mouthSvg = `<path d="M90 107 Q100 116 110 107" fill="none" stroke="${outline}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    const layer8Mouth = `<g data-layer="8-mouth">${mouthSvg}</g>`;

    // Layer 9: Glasses + Paws + Held Prop
    let glassesSvg = '';
    if (eq.glasses === 'glasses_round') {
      glassesSvg = `
        <circle cx="82" cy="86" r="13" fill="rgba(255,255,255,0.22)" stroke="#374151" stroke-width="3"/>
        <circle cx="118" cy="86" r="13" fill="rgba(255,255,255,0.22)" stroke="#374151" stroke-width="3"/>
        <line x1="95" y1="86" x2="105" y2="86" stroke="#374151" stroke-width="3"/>`;
    } else if (eq.glasses === 'glasses_star') {
      glassesSvg = `
        <polygon points="82,73 86,82 95,82 88,88 91,97 82,91 73,97 76,88 69,82 78,82" fill="#EC4899" opacity="0.85" stroke="#831843" stroke-width="2"/>
        <polygon points="118,73 122,82 131,82 124,88 127,97 118,91 109,97 112,88 105,82 114,82" fill="#EC4899" opacity="0.85" stroke="#831843" stroke-width="2"/>
        <line x1="93" y1="84" x2="107" y2="84" stroke="#831843" stroke-width="2.5"/>`;
    } else if (eq.glasses === 'glasses_cool') {
      glassesSvg = `
        <rect x="67" y="76" width="29" height="19" rx="6" fill="#0EA5E9" opacity="0.72" stroke="#1E293B" stroke-width="3"/>
        <rect x="104" y="76" width="29" height="19" rx="6" fill="#0EA5E9" opacity="0.72" stroke="#1E293B" stroke-width="3"/>
        <line x1="96" y1="84" x2="104" y2="84" stroke="#1E293B" stroke-width="3"/>`;
    } else if (eq.glasses === 'glasses_gold') {
      glassesSvg = `
        <circle cx="82" cy="86" r="14" fill="rgba(254,240,138,0.25)" stroke="#D97706" stroke-width="3.2"/>
        <circle cx="118" cy="86" r="14" fill="rgba(254,240,138,0.25)" stroke="#D97706" stroke-width="3.2"/>
        <line x1="96" y1="86" x2="104" y2="86" stroke="#D97706" stroke-width="3.2"/>
        <text x="64" y="75" font-size="9" fill="#F59E0B">✦</text>`;
    }

    let propSvg = '';
    if (eq.prop === 'prop_cheese') {
      propSvg = `<polygon points="134,142 158,136 154,158 134,155" fill="#FDE047" stroke="${outline}" stroke-width="2.2"/>
                 <circle cx="145" cy="147" r="2.2" fill="#D97706"/><circle cx="151" cy="152" r="1.8" fill="#D97706"/>`;
    } else if (eq.prop === 'prop_wand') {
      propSvg = `<line x1="138" y1="156" x2="158" y2="122" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
                 <polygon points="158,112 161,119 169,120 163,125 165,132 158,128 151,132 153,125 147,120 155,119" fill="#FBBF24" stroke="${outline}" stroke-width="1.8"/>`;
    } else if (eq.prop === 'prop_book') {
      propSvg = `<rect x="132" y="135" width="22" height="26" rx="3" fill="#3B82F6" stroke="${outline}" stroke-width="2.2"/>
                 <line x1="137" y1="142" x2="149" y2="142" stroke="#FFF" stroke-width="2"/>
                 <line x1="137" y1="148" x2="149" y2="148" stroke="#FFF" stroke-width="2"/>`;
    } else if (eq.prop === 'prop_trophy') {
      propSvg = `<path d="M136 130 H158 L154 146 Q147 152 140 146 Z" fill="#FBBF24" stroke="#92400E" stroke-width="2.2"/>
                 <rect x="145" y="148" width="4" height="8" fill="#D97706"/>
                 <rect x="139" y="156" width="16" height="5" rx="2" fill="#92400E"/>`;
    }

    const pawsSvg = `
      <ellipse class="pip-layer-paw-l" cx="64" cy="142" rx="10" ry="7" transform="rotate(-20 64 142)" fill="${fur}" stroke="${outline}" stroke-width="2.5"/>
      <g transform="translate(130, 142)">
        <g class="pip-layer-paw-r">
          <ellipse cx="6" cy="0" rx="10" ry="7" transform="rotate(20 6 0)" fill="${fur}" stroke="${outline}" stroke-width="2.5"/>
        </g>
      </g>`;

    const layer9GlassesProps = `<g data-layer="9-glasses-props">${glassesSvg}${pawsSvg}${propSvg}</g>`;

    // Layer 10: Hat / 850 Graduation Crown + Freeze/Celebrate/Thinking/Sleepy Overlays
    let hatSvg = '';
    if (eq.hat === 'hat_gold_crown') {
      hatSvg = `
        <path d="M72 58 L75 30 L88 45 L100 22 L112 45 L125 30 L128 58 Z" fill="#FDE047" stroke="#92400E" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="72" y="52" width="56" height="7" rx="3.5" fill="#F59E0B" stroke="#92400E" stroke-width="2.2"/>
        <polygon points="100,37 104,44 100,51 96,44" fill="#E11D48"/>
        <circle cx="83" cy="48" r="2.8" fill="#0284C7"/><circle cx="117" cy="48" r="2.8" fill="#059669"/>`;
    } else if (eq.hat === 'hat_beret') {
      hatSvg = `<ellipse cx="102" cy="52" rx="28" ry="11" transform="rotate(-8 102 52)" fill="#E11D48" stroke="${outline}" stroke-width="2.8"/>
                <line x1="100" y1="39" x2="103" y2="43" stroke="${outline}" stroke-width="3" stroke-linecap="round"/>`;
    } else if (eq.hat === 'hat_explorer') {
      hatSvg = `<ellipse cx="100" cy="56" rx="34" ry="7" fill="#D97706" stroke="${outline}" stroke-width="2.5"/>
                <path d="M79 55 Q100 32 121 55 Z" fill="#F59E0B" stroke="${outline}" stroke-width="2.5"/>`;
    } else if (eq.hat === 'hat_wizard') {
      hatSvg = `<ellipse cx="100" cy="57" rx="33" ry="7" fill="#6D28D9" stroke="${outline}" stroke-width="2.5"/>
                <polygon points="80,56 103,16 120,56" fill="#7C3AED" stroke="${outline}" stroke-width="2.5"/>
                <text x="95" y="45" font-size="11" fill="#FDE047">★</text>`;
    } else if (eq.hat === 'hat_cap') {
      hatSvg = `<path d="M74 58 Q100 35 126 58 Z" fill="#2563EB" stroke="${outline}" stroke-width="2.5"/>
                <path d="M120 56 L142 59 Q132 64 118 60 Z" fill="#1D4ED8" stroke="${outline}" stroke-width="2.2"/>`;
    } else if (eq.hat === 'hat_winter_beanie') {
      hatSvg = `<path d="M72 58 Q100 28 128 58 Z" fill="#EF4444" stroke="${outline}" stroke-width="2.5"/>
                <rect x="70" y="51" width="60" height="9" rx="4.5" fill="#FFFFFF" stroke="${outline}" stroke-width="2.2"/>
                <circle cx="100" cy="28" r="7" fill="#FFFFFF" stroke="${outline}" stroke-width="2.2"/>`;
    } else if (eq.crown850) {
      hatSvg = `
        <path d="M74 58 L78 34 L91 46 L100 28 L109 46 L122 34 L126 58 Z" fill="#FBBF24" stroke="#92400E" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="100" cy="48" r="4" fill="#EF4444"/><circle cx="85" cy="50" r="3" fill="#3B82F6"/><circle cx="115" cy="50" r="3" fill="#10B981"/>`;
    }
    if (eq.crown850 && eq.hat) {
      hatSvg += `<g transform="translate(22, 54)"><circle cx="0" cy="0" r="12" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="0" y="4" text-anchor="middle" font-size="12">👑</text></g>`;
    }

    const moodOverlay = isFrozenGag
      ? `<g opacity="0.9">
           <text x="26" y="48" font-size="18">❄️</text>
           <text x="155" y="55" font-size="16">🥶</text>
           <path d="M36 90 L30 96 M32 104 L25 107 M164 88 L171 94 M167 102 L175 105" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
         </g>`
      : isCelebrate
      ? `<g class="pip-sparkle-burst">
           <text x="24" y="42" font-size="18">⭐</text>
           <text x="160" y="42" font-size="18">✨</text>
           <text x="92" y="20" font-size="16">🌟</text>
         </g>`
      : isThinking
      ? `<g class="pip-thinking-bubble">
           <circle cx="158" cy="40" r="16" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.5"/>
           <text x="158" y="46" text-anchor="middle" font-size="18" font-weight="900" fill="#D97706">?</text>
         </g>`
      : isSleepy
      ? `<g class="pip-zzz-float">
           <text x="150" y="44" font-size="16" font-weight="900" fill="#6366F1">Z</text>
           <text x="164" y="30" font-size="13" font-weight="900" fill="#818CF8">z</text>
         </g>`
      : '';

    const layer10Hat = `<g data-layer="10-hat-overlay">${hatSvg}${moodOverlay}</g>`;

    return `
      <svg class="pip-svg ${animateClass}" width="${size}" height="${size}" viewBox="0 0 200 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小老鼠 Pip">
        ${layer1Tail}
        ${layer2Body}
        ${layer3Outfit}
        ${layer4Head}
        ${layer5Cheeks}
        ${layer6Eyes}
        ${layer7NoseWhiskers}
        ${layer8Mouth}
        ${layer9GlassesProps}
        ${layer10Hat}
      </svg>`;
  }

  /**
   * Animal Learning Buddies: Leo (cat), Ollie (owl), Benny (bear), Bella (rabbit)
   */
  function renderBuddySVG(buddyId = 'leo', size = 110, options = {}) {
    const outline = '#4A3525';
    const gear = options.gear || (options.buddyEquipped && options.buddyEquipped[buddyId]) || null;
    if (buddyId === 'ollie') {
      const gradCap = gear === 'buddy_ollie_gradcap'
        ? `<polygon points="60,12 88,22 60,32 32,22" fill="#1E293B" stroke="${outline}" stroke-width="2"/>
           <rect x="46" y="26" width="28" height="8" rx="2" fill="#334155" stroke="${outline}" stroke-width="1.8"/>
           <line x1="84" y1="23" x2="86" y2="39" stroke="#FBBF24" stroke-width="2.5"/>`
        : '';
      return `<svg class="buddy-idle" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="貓頭鷹 Ollie">
        <ellipse cx="60" cy="70" rx="34" ry="38" fill="#8B5CF6" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="60" cy="78" rx="22" ry="24" fill="#EDE9FE"/>
        <polygon points="32,36 44,24 48,40" fill="#7C3AED" stroke="${outline}" stroke-width="2.5"/>
        <polygon points="88,36 76,24 72,40" fill="#7C3AED" stroke="${outline}" stroke-width="2.5"/>
        <circle cx="46" cy="54" r="12" fill="#FFF" stroke="${outline}" stroke-width="2.5"/>
        <circle cx="74" cy="54" r="12" fill="#FFF" stroke="${outline}" stroke-width="2.5"/>
        <g class="buddy-eyes"><circle cx="46" cy="54" r="5" fill="#1F2937"/><circle cx="74" cy="54" r="5" fill="#1F2937"/></g>
        <polygon points="55,61 65,61 60,70" fill="#F59E0B" stroke="${outline}" stroke-width="2"/>
        <rect x="33" y="42" width="26" height="23" rx="12" fill="none" stroke="#F59E0B" stroke-width="2.5"/>
        <rect x="61" y="42" width="26" height="23" rx="12" fill="none" stroke="#F59E0B" stroke-width="2.5"/>
        ${gradCap}
      </svg>`;
    }
    if (buddyId === 'benny') {
      const bowtie = gear === 'buddy_benny_bowtie'
        ? `<polygon points="44,76 60,82 44,88" fill="#0EA5E9" stroke="${outline}" stroke-width="2"/>
           <polygon points="76,76 60,82 76,88" fill="#0EA5E9" stroke="${outline}" stroke-width="2"/>
           <circle cx="60" cy="82" r="4" fill="#38BDF8" stroke="${outline}" stroke-width="1.8"/>`
        : '';
      return `<svg class="buddy-idle" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="小熊 Benny">
        <circle cx="34" cy="34" r="14" fill="#B47B4E" stroke="${outline}" stroke-width="3"/>
        <circle cx="86" cy="34" r="14" fill="#B47B4E" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="60" cy="84" rx="30" ry="26" fill="#B47B4E" stroke="${outline}" stroke-width="3"/>
        <circle cx="60" cy="54" r="29" fill="#C68B59" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="60" cy="61" rx="13" ry="10" fill="#FDE6C4"/>
        <g class="buddy-eyes"><circle cx="48" cy="48" r="4" fill="#1F2937"/><circle cx="72" cy="48" r="4" fill="#1F2937"/></g>
        <ellipse cx="60" cy="57" rx="5" ry="3.5" fill="#4A3525"/>
        <path d="M54 63 Q60 68 66 63" fill="none" stroke="#4A3525" stroke-width="2.5" stroke-linecap="round"/>
        ${bowtie}
      </svg>`;
    }
    if (buddyId === 'bella') {
      const ribbon = gear === 'buddy_bella_ribbon'
        ? `<polygon points="62,36 74,30 72,42" fill="#EC4899" stroke="${outline}" stroke-width="1.8"/>
           <polygon points="86,32 74,36 86,42" fill="#EC4899" stroke="${outline}" stroke-width="1.8"/>
           <circle cx="74" cy="36" r="3.5" fill="#F9A8D4" stroke="${outline}" stroke-width="1.5"/>`
        : '';
      return `<svg class="buddy-idle" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="兔子 Bella">
        <ellipse cx="44" cy="28" rx="9" ry="22" transform="rotate(-10 44 28)" fill="#FFF" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="76" cy="28" rx="9" ry="22" transform="rotate(10 76 28)" fill="#FFF" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="44" cy="29" rx="4.5" ry="14" transform="rotate(-10 44 29)" fill="#F9A8D4"/>
        <ellipse cx="76" cy="29" rx="4.5" ry="14" transform="rotate(10 76 29)" fill="#F9A8D4"/>
        <ellipse cx="60" cy="88" rx="25" ry="22" fill="#FFF" stroke="${outline}" stroke-width="3"/>
        <circle cx="60" cy="60" r="25" fill="#FFF" stroke="${outline}" stroke-width="3"/>
        <g class="buddy-eyes"><circle cx="50" cy="57" r="4" fill="#1F2937"/><circle cx="70" cy="57" r="4" fill="#1F2937"/></g>
        <ellipse cx="42" cy="64" rx="5" ry="3" fill="#F9A8D4"/><ellipse cx="78" cy="64" rx="5" ry="3" fill="#F9A8D4"/>
        <polygon points="57,63 63,63 60,67" fill="#FB7185"/>
        ${ribbon}
      </svg>`;
    }
    // Leo (cat) default
    const scarf = gear === 'buddy_leo_scarf'
      ? `<path d="M40 77 Q60 85 80 77 L78 86 Q60 93 42 86 Z" fill="#EF4444" stroke="${outline}" stroke-width="2"/>
         <polygon points="62,84 72,83 70,96 63,94" fill="#DC2626" stroke="${outline}" stroke-width="1.8"/>`
      : '';
    return `<svg class="buddy-idle" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="貓咪 Leo">
      <polygon points="32,48 36,20 53,37" fill="#FB923C" stroke="${outline}" stroke-width="3"/>
      <polygon points="88,48 84,20 67,37" fill="#FB923C" stroke="${outline}" stroke-width="3"/>
      <ellipse cx="60" cy="86" rx="26" ry="24" fill="#FB923C" stroke="${outline}" stroke-width="3"/>
      <circle cx="60" cy="56" r="26" fill="#FDBA74" stroke="${outline}" stroke-width="3"/>
      <g class="buddy-eyes"><circle cx="49" cy="52" r="4" fill="#1F2937"/><circle cx="71" cy="52" r="4" fill="#1F2937"/></g>
      <polygon points="56,58 64,58 60,63" fill="#FB7185"/>
      <path d="M52 65 Q56 69 60 64 Q64 69 68 65" fill="none" stroke="${outline}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="28" y1="56" x2="42" y2="58" stroke="${outline}" stroke-width="2"/>
      <line x1="92" y1="56" x2="78" y2="58" stroke="${outline}" stroke-width="2"/>
      ${scarf}
    </svg>`;
  }

  const exported = {
    TRAIT_OPTIONS,
    SHOP_CATALOG,
    STICKER_CATALOG,
    SCENE_CANVASES,
    renderPipSVG,
    renderBuddySVG
  };

  global.LangugooAvatar = exported;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
