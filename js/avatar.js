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
    // Hats
    { id: 'hat_beret', slot: 'hat', name: '畫家小貝雷帽', price: 60, emoji: '🎨', desc: '法國畫家風紅貝雷帽' },
    { id: 'hat_explorer', slot: 'hat', name: '叢林探險帽', price: 85, emoji: '🧭', desc: '出外冒險最帥氣的卡其帽' },
    { id: 'hat_wizard', slot: 'hat', name: '星星魔法尖帽', price: 110, emoji: '🪄', desc: '閃爍魔法金星的小尖帽' },
    { id: 'hat_cap', slot: 'hat', name: '元氣反戴棒球帽', price: 55, emoji: '🧢', desc: '雙人對戰超有精神的藍帽' },
    // Glasses
    { id: 'glasses_round', slot: 'glasses', name: '學霸圓框眼鏡', price: 50, emoji: '👓', desc: '貓頭鷹 Ollie 推薦款' },
    { id: 'glasses_star', slot: 'glasses', name: '巨星墨鏡', price: 75, emoji: '🕶️', desc: '酷炫桃色星星太陽眼鏡' },
    { id: 'glasses_cool', slot: 'glasses', name: '護目探險鏡', price: 90, emoji: '🥽', desc: '飛行員最愛的藍光護目鏡' },
    // Outfits
    { id: 'outfit_striped', slot: 'outfit', name: '水手條紋衫', price: 70, emoji: '👕', desc: '清爽藍白海軍小T恤' },
    { id: 'outfit_overalls', slot: 'outfit', name: '牛仔吊帶褲', price: 95, emoji: '👖', desc: 'Pip 招牌可愛吊帶裝' },
    { id: 'outfit_cape', slot: 'outfit', name: '勇者紅披風', price: 120, emoji: '🦸', desc: '穿起來像英語小英雄！' },
    { id: 'outfit_hoodie', slot: 'outfit', name: '起司連帽衛衣', price: 100, emoji: '🧀', desc: '溫暖金黃起司圖案衛衣' },
    // Props
    { id: 'prop_cheese', slot: 'prop', name: '黃金小起司', price: 40, emoji: '🧀', desc: 'Pip 最愛的香濃起司塊' },
    { id: 'prop_wand', slot: 'prop', name: '星光魔法棒', price: 80, emoji: '✨', desc: '揮一揮就會拼對單字' },
    { id: 'prop_book', slot: 'prop', name: '迷你單字寶典', price: 65, emoji: '📘', desc: '隨時帶著走的圖畫筆記' },
    // Makeover Ticket (consumable)
    { id: 'ticket_makeover', slot: 'consumable', name: 'Pip 整容券', price: 150, emoji: '🎟️', desc: '花費 150 起司金幣即可再次自由調整 Pip 的 7 大外貌特徵！' }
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
    const animateClass = isFrozenGag
      ? 'pip-shiver'
      : options.celebrate
      ? 'pip-celebrate'
      : options.idle
      ? 'pip-idle'
      : '';

    const palette = getFurPalette(appearance.furColor);
    const fur = isFrozenGag ? '#9ED8F5' : palette.hex;
    const belly = isFrozenGag ? '#D9F2FF' : palette.belly;
    const earInner = isFrozenGag ? '#8CBCE6' : palette.ear;
    const outline = '#4A3525';
    const eq = appearance.equipped || {};

    // Layer 1: Tail
    const tailMap = {
      short: `<path d="M138 156 Q165 148 164 130" fill="none" stroke="#F497A9" stroke-width="7" stroke-linecap="round"/>`,
      medium: `<path d="M138 158 Q174 155 178 122 Q180 105 168 102" fill="none" stroke="#F497A9" stroke-width="7" stroke-linecap="round"/>`,
      long: `<path d="M138 158 Q184 162 186 125 Q188 88 162 82 Q150 80 156 93" fill="none" stroke="#F497A9" stroke-width="7" stroke-linecap="round"/>`,
      curly: `<path d="M138 158 C170 164 176 136 160 128 C146 121 154 102 174 106 C188 109 186 86 170 84" fill="none" stroke="#F497A9" stroke-width="7" stroke-linecap="round"/>`
    };
    const layer1Tail = `<g class="pip-layer-tail" data-layer="1-tail">${tailMap[appearance.tailLength] || tailMap.medium}</g>`;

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
    }
    const layer3Outfit = `<g class="pip-layer-outfit" data-layer="3-outfit">${outfitSvg}</g>`;

    // Layer 4: Head + Big Round Mouse Ears
    const layer4Head = `
      <g class="pip-layer-head" data-layer="4-head">
        <circle cx="60" cy="64" r="26" fill="${fur}" stroke="${outline}" stroke-width="3.5"/>
        <circle cx="60" cy="64" r="16" fill="${earInner}"/>
        <circle cx="140" cy="64" r="26" fill="${fur}" stroke="${outline}" stroke-width="3.5"/>
        <circle cx="140" cy="64" r="16" fill="${earInner}"/>
        <ellipse cx="100" cy="92" rx="45" ry="37" fill="${fur}" stroke="${outline}" stroke-width="3.5"/>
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

    // Layer 6: Eyes (+ Frozen Tears)
    let eyeSvg = '';
    if (isFrozenGag) {
      eyeSvg = `
        <path d="M74 84 L88 89 L74 94" fill="none" stroke="${outline}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M126 84 L112 89 L126 94" fill="none" stroke="${outline}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M74 95 Q68 106 75 111 Q81 106 74 95 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5"/>
        <path d="M126 95 Q120 106 127 111 Q133 106 126 95 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5"/>`;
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
      // sparkle default
      eyeSvg = `
        <ellipse cx="82" cy="86" rx="8" ry="9" fill="#1F2937"/>
        <ellipse cx="118" cy="86" rx="8" ry="9" fill="#1F2937"/>
        <circle cx="84.5" cy="82.5" r="3" fill="#FFF"/>
        <circle cx="120.5" cy="82.5" r="3" fill="#FFF"/>
        <circle cx="79" cy="89" r="1.4" fill="#FFF"/>
        <circle cx="115" cy="89" r="1.4" fill="#FFF"/>`;
    }
    const eyeStyleClass = isFrozenGag ? 'frozen' : (appearance.eyeStyle || 'sparkle');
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
    }

    const pawsSvg = `
      <ellipse cx="64" cy="142" rx="10" ry="7" transform="rotate(-20 64 142)" fill="${fur}" stroke="${outline}" stroke-width="2.5"/>
      <ellipse cx="136" cy="142" rx="10" ry="7" transform="rotate(20 136 142)" fill="${fur}" stroke="${outline}" stroke-width="2.5"/>`;

    const layer9GlassesProps = `<g data-layer="9-glasses-props">${glassesSvg}${pawsSvg}${propSvg}</g>`;

    // Layer 10: Hat / 850 Graduation Crown + Freeze Frost Overlay
    let hatSvg = '';
    if (eq.crown850) {
      hatSvg = `
        <path d="M74 58 L78 34 L91 46 L100 28 L109 46 L122 34 L126 58 Z" fill="#FBBF24" stroke="#92400E" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="100" cy="48" r="4" fill="#EF4444"/><circle cx="85" cy="50" r="3" fill="#3B82F6"/><circle cx="115" cy="50" r="3" fill="#10B981"/>`;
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
    }

    const frostSvg = isFrozenGag
      ? `<g opacity="0.9">
           <text x="26" y="48" font-size="18">❄️</text>
           <text x="155" y="55" font-size="16">🥶</text>
           <path d="M36 90 L30 96 M32 104 L25 107 M164 88 L171 94 M167 102 L175 105" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
         </g>`
      : '';

    const layer10Hat = `<g data-layer="10-hat-overlay">${hatSvg}${frostSvg}</g>`;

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
  function renderBuddySVG(buddyId = 'leo', size = 110) {
    const outline = '#4A3525';
    if (buddyId === 'ollie') {
      return `<svg class="buddy-idle" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="貓頭鷹 Ollie">
        <ellipse cx="60" cy="70" rx="34" ry="38" fill="#8B5CF6" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="60" cy="78" rx="22" ry="24" fill="#EDE9FE"/>
        <polygon points="32,36 44,24 48,40" fill="#7C3AED" stroke="${outline}" stroke-width="2.5"/>
        <polygon points="88,36 76,24 72,40" fill="#7C3AED" stroke="${outline}" stroke-width="2.5"/>
        <circle cx="46" cy="54" r="12" fill="#FFF" stroke="${outline}" stroke-width="2.5"/>
        <circle cx="74" cy="54" r="12" fill="#FFF" stroke="${outline}" stroke-width="2.5"/>
        <circle cx="46" cy="54" r="5" fill="#1F2937"/><circle cx="74" cy="54" r="5" fill="#1F2937"/>
        <polygon points="55,61 65,61 60,70" fill="#F59E0B" stroke="${outline}" stroke-width="2"/>
        <rect x="33" y="42" width="26" height="23" rx="12" fill="none" stroke="#F59E0B" stroke-width="2.5"/>
        <rect x="61" y="42" width="26" height="23" rx="12" fill="none" stroke="#F59E0B" stroke-width="2.5"/>
      </svg>`;
    }
    if (buddyId === 'benny') {
      return `<svg class="buddy-idle" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="小熊 Benny">
        <circle cx="34" cy="34" r="14" fill="#B47B4E" stroke="${outline}" stroke-width="3"/>
        <circle cx="86" cy="34" r="14" fill="#B47B4E" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="60" cy="84" rx="30" ry="26" fill="#B47B4E" stroke="${outline}" stroke-width="3"/>
        <circle cx="60" cy="54" r="29" fill="#C68B59" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="60" cy="61" rx="13" ry="10" fill="#FDE6C4"/>
        <circle cx="48" cy="48" r="4" fill="#1F2937"/><circle cx="72" cy="48" r="4" fill="#1F2937"/>
        <ellipse cx="60" cy="57" rx="5" ry="3.5" fill="#4A3525"/>
        <path d="M54 63 Q60 68 66 63" fill="none" stroke="#4A3525" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
    }
    if (buddyId === 'bella') {
      return `<svg class="buddy-idle" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="兔子 Bella">
        <ellipse cx="44" cy="28" rx="9" ry="22" transform="rotate(-10 44 28)" fill="#FFF" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="76" cy="28" rx="9" ry="22" transform="rotate(10 76 28)" fill="#FFF" stroke="${outline}" stroke-width="3"/>
        <ellipse cx="44" cy="29" rx="4.5" ry="14" transform="rotate(-10 44 29)" fill="#F9A8D4"/>
        <ellipse cx="76" cy="29" rx="4.5" ry="14" transform="rotate(10 76 29)" fill="#F9A8D4"/>
        <ellipse cx="60" cy="88" rx="25" ry="22" fill="#FFF" stroke="${outline}" stroke-width="3"/>
        <circle cx="60" cy="60" r="25" fill="#FFF" stroke="${outline}" stroke-width="3"/>
        <circle cx="50" cy="57" r="4" fill="#1F2937"/><circle cx="70" cy="57" r="4" fill="#1F2937"/>
        <ellipse cx="42" cy="64" rx="5" ry="3" fill="#F9A8D4"/><ellipse cx="78" cy="64" rx="5" ry="3" fill="#F9A8D4"/>
        <polygon points="57,63 63,63 60,67" fill="#FB7185"/>
      </svg>`;
    }
    // Leo (cat) default
    return `<svg class="buddy-idle" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="貓咪 Leo">
      <polygon points="32,48 36,20 53,37" fill="#FB923C" stroke="${outline}" stroke-width="3"/>
      <polygon points="88,48 84,20 67,37" fill="#FB923C" stroke="${outline}" stroke-width="3"/>
      <ellipse cx="60" cy="86" rx="26" ry="24" fill="#FB923C" stroke="${outline}" stroke-width="3"/>
      <circle cx="60" cy="56" r="26" fill="#FDBA74" stroke="${outline}" stroke-width="3"/>
      <circle cx="49" cy="52" r="4" fill="#1F2937"/><circle cx="71" cy="52" r="4" fill="#1F2937"/>
      <polygon points="56,58 64,58 60,63" fill="#FB7185"/>
      <path d="M52 65 Q56 69 60 64 Q64 69 68 65" fill="none" stroke="${outline}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="28" y1="56" x2="42" y2="58" stroke="${outline}" stroke-width="2"/>
      <line x1="92" y1="56" x2="78" y2="58" stroke="${outline}" stroke-width="2"/>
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
