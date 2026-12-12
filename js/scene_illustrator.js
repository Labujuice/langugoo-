(function (global) {
  'use strict';

  /**
   * Direct-Meaning Cartoon Scene SVG Illustrator
   * Renders rich storybook scenes where Pip and animal buddies visually demonstrate
   * each word's exact meaning without relying on Chinese text on the card front.
   */

  const BACKDROPS = {
    meadow: { sky: '#BAE6FD', sky2: '#E0F2FE', ground: '#86EFAC', hill: '#4ADE80', sun: true },
    kitchen: { sky: '#FEF3C7', sky2: '#FFFBEB', ground: '#FCD34D', hill: '#F59E0B', sun: false },
    classroom: { sky: '#E0E7FF', sky2: '#EEF2FF', ground: '#DDD6FE', hill: '#C4B5FD', sun: false },
    night: { sky: '#1E1B4B', sky2: '#312E81', ground: '#334155', hill: '#475569', stars: true },
    ocean: { sky: '#7DD3FC', sky2: '#E0F2FE', ground: '#0284C7', hill: '#38BDF8', sun: true },
    city: { sky: '#FCE7F3', sky2: '#F3E8FF', ground: '#CBD5E1', hill: '#94A3B8', sun: true },
    forest: { sky: '#BBF7D0', sky2: '#ECFDF5', ground: '#22C55E', hill: '#16A34A', sun: true },
    mountain: { sky: '#93C5FD', sky2: '#DBEAFE', ground: '#6EE7B7', hill: '#10B981', sun: true }
  };

  function drawCustomMotif(motif, wordObj) {
    const o = '#3B2818';
    switch (motif) {
      case 'apple':
        return `<g transform="translate(178,72)">
          <path d="M22 10 C10 10 4 22 6 35 C8 48 18 54 24 50 C30 54 40 48 42 35 C44 22 38 10 26 10 Z" fill="#EF4444" stroke="${o}" stroke-width="2.8"/>
          <path d="M24 10 Q27 0 34 2" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="32" cy="7" rx="7" ry="3.5" transform="rotate(-20 32 7)" fill="#22C55E" stroke="${o}" stroke-width="1.8"/>
          <ellipse cx="16" cy="22" rx="3.5" ry="7" fill="#FCA5A5" opacity="0.65"/>
        </g>`;
      case 'share_cheese':
        return `<g>
          <polygon points="150,120 185,108 182,135 150,132" fill="#FDE047" stroke="${o}" stroke-width="2.5"/>
          <line x1="168" y1="114" x2="166" y2="134" stroke="#B45309" stroke-width="2" stroke-dasharray="3 2"/>
          <path d="M135 104 Q167 88 200 104" fill="none" stroke="#EF4444" stroke-width="2.8" stroke-dasharray="4 3"/>
          <polygon points="198,98 207,106 196,109" fill="#EF4444"/>
        </g>`;
      case 'run_motion':
        return `<g>
          <path d="M35 128 H72 M25 142 H66 M42 155 H74" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
          <circle cx="242" cy="150" r="8" fill="#FDE047" opacity="0.7"/>
          <text x="215" y="65" font-size="26">💨</text>
        </g>`;
      case 'telescope':
        return `<g transform="translate(154,68) rotate(-25)">
          <rect x="0" y="14" width="66" height="16" rx="5" fill="#F59E0B" stroke="${o}" stroke-width="2.6"/>
          <rect x="52" y="11" width="18" height="22" rx="4" fill="#3B82F6" stroke="${o}" stroke-width="2.5"/>
          <line x1="28" y1="30" x2="14" y2="66" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
          <line x1="34" y1="30" x2="48" y2="66" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
        </g>
        <text x="242" y="45" font-size="22">🌟</text>
        <text x="208" y="34" font-size="16">✨</text>`;
      case 'schedule_clock':
        return `<g transform="translate(162,48)">
          <rect x="0" y="0" width="76" height="82" rx="10" fill="#FFF" stroke="${o}" stroke-width="3"/>
          <rect x="0" y="0" width="76" height="22" rx="10" fill="#EF4444" stroke="${o}" stroke-width="3"/>
          <circle cx="24" cy="44" r="14" fill="#DBEAFE" stroke="${o}" stroke-width="2.2"/>
          <path d="M24 44 L24 35 M24 44 L31 46" stroke="${o}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M46 38 H66 M46 49 H66 M14 67 H64" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
        </g>`;
      case 'mountain_flag':
        return `<g>
          <polygon points="145,162 206,52 268,162" fill="#64748B" stroke="${o}" stroke-width="3"/>
          <polygon points="187,86 206,52 225,86 213,80 206,88 197,80" fill="#FFFFFF"/>
          <line x1="206" y1="52" x2="206" y2="20" stroke="#78350F" stroke-width="3.5"/>
          <polygon points="206,20 242,29 206,39" fill="#EF4444" stroke="${o}" stroke-width="2"/>
          <text x="240" y="55" font-size="24">🏆</text>
        </g>`;
      case 'environment_earth':
        return `<g transform="translate(174,56)">
          <circle cx="38" cy="38" r="34" fill="#38BDF8" stroke="${o}" stroke-width="3"/>
          <path d="M18 28 Q30 16 42 26 Q52 34 40 48 Q26 52 18 28 Z" fill="#22C55E"/>
          <path d="M48 44 Q60 36 66 50 Q58 62 46 58 Z" fill="#22C55E"/>
          <path d="M24 6 Q38 -8 52 6" fill="none" stroke="#16A34A" stroke-width="4" stroke-linecap="round"/>
          <text x="58" y="16" font-size="22">🌱</text>
        </g>`;
      case 'collaborate_puzzle':
        return `<g transform="translate(156,64)">
          <rect x="4" y="10" width="38" height="38" rx="8" fill="#3B82F6" stroke="${o}" stroke-width="2.5"/>
          <circle cx="44" cy="29" r="8" fill="#3B82F6"/>
          <rect x="44" y="10" width="38" height="38" rx="8" fill="#F59E0B" stroke="${o}" stroke-width="2.5"/>
          <text x="26" y="72" font-size="22">🤝</text>
        </g>`;
      case 'weather_storm':
        return `<g transform="translate(160,40)">
          <ellipse cx="42" cy="30" rx="28" ry="18" fill="#94A3B8" stroke="${o}" stroke-width="2.5"/>
          <ellipse cx="64" cy="34" rx="22" ry="15" fill="#CBD5E1" stroke="${o}" stroke-width="2.5"/>
          <polygon points="48,46 38,66 49,66 41,84 62,58 50,58" fill="#FACC15" stroke="${o}" stroke-width="2"/>
          <line x1="25" y1="54" x2="20" y2="70" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
          <line x1="72" y1="54" x2="67" y2="70" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
        </g>`;
      case 'passenger_train':
        return `<g transform="translate(136,80)">
          <rect x="0" y="14" width="128" height="52" rx="12" fill="#EF4444" stroke="${o}" stroke-width="3"/>
          <rect x="14" y="24" width="24" height="20" rx="4" fill="#E0F2FE" stroke="${o}" stroke-width="2"/>
          <rect x="48" y="24" width="24" height="20" rx="4" fill="#E0F2FE" stroke="${o}" stroke-width="2"/>
          <rect x="82" y="24" width="28" height="20" rx="4" fill="#E0F2FE" stroke="${o}" stroke-width="2"/>
          <circle cx="28" cy="68" r="10" fill="#334155" stroke="${o}" stroke-width="2.5"/>
          <circle cx="98" cy="68" r="10" fill="#334155" stroke="${o}" stroke-width="2.5"/>
        </g>`;
      case 'magnifier_curious':
        return `<g transform="translate(162,54)">
          <circle cx="32" cy="32" r="24" fill="rgba(224,242,254,0.85)" stroke="#0284C7" stroke-width="5"/>
          <line x1="50" y1="50" x2="74" y2="74" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>
          <text x="22" y="42" font-size="26" font-weight="bold" fill="#0369A1">?</text>
        </g>`;
      default: {
        // Fallback compositional badge using the word's primary visual emoji + scene frame
        const emoji = (wordObj.illustrationSpec && wordObj.illustrationSpec.emoji) || '✨';
        const subEmoji = (wordObj.illustrationSpec && wordObj.illustrationSpec.subEmoji) || '';
        return `<g transform="translate(106,18)">
          <rect x="0" y="0" width="96" height="78" rx="18" fill="rgba(255,255,255,0.92)" stroke="#F59E0B" stroke-width="3" stroke-dasharray="6 4"/>
          <text x="48" y="50" text-anchor="middle" font-size="40">${emoji}</text>
          ${subEmoji ? `<text x="80" y="24" text-anchor="middle" font-size="20">${subEmoji}</text>` : ''}
        </g>`;
      }
    }
  }

  function renderWordScene(wordObj, pipAppearance = {}, options = {}) {
    const spec = wordObj && wordObj.illustrationSpec ? wordObj.illustrationSpec : {};
    const bg = BACKDROPS[spec.backdrop] || BACKDROPS.meadow;
    const width = options.width || 300;
    const height = options.height || 190;
    const buddyId = spec.buddy || null;
    const pipScale = spec.pipScale || 0.54;
    const pipX = spec.pipX !== undefined ? spec.pipX : 8;
    const pipY = spec.pipY !== undefined ? spec.pipY : 68;

    const pipMarkup = global.LangugooAvatar
      ? global.LangugooAvatar.renderPipSVG(pipAppearance, { size: 170 })
      : '';

    const buddyMarkup = buddyId && global.LangugooAvatar
      ? global.LangugooAvatar.renderBuddySVG(buddyId, 82)
      : '';

    const motifMarkup = drawCustomMotif(spec.motif || 'default', wordObj || {});
    const actionBadge = spec.actionEmoji
      ? `<g transform="translate(248,14)"><circle cx="18" cy="18" r="16" fill="#FFF" stroke="#F59E0B" stroke-width="2.5"/><text x="18" y="24" text-anchor="middle" font-size="18">${spec.actionEmoji}</text></g>`
      : '';

    const starsMarkup = bg.stars
      ? `<circle cx="48" cy="28" r="2.2" fill="#FEF08A"/><circle cx="115" cy="22" r="1.8" fill="#FFF"/>
         <circle cx="190" cy="36" r="2.4" fill="#FEF08A"/><circle cx="265" cy="24" r="2" fill="#FFF"/>`
      : '';

    const sunMarkup = bg.sun
      ? `<circle cx="38" cy="34" r="20" fill="#FDE047" opacity="0.9"/>
         <circle cx="240" cy="32" r="14" fill="#FFF" opacity="0.7"/>
         <circle cx="255" cy="34" r="11" fill="#FFF" opacity="0.7"/>`
      : '';

    return `
      <svg class="scene-svg" width="${width}" height="${height}" viewBox="0 0 300 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${spec.sceneDesc || wordObj.word || ''}">
        <defs>
          <linearGradient id="bgGrad_${wordObj.id || 'w'}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${bg.sky}"/>
            <stop offset="100%" stop-color="${bg.sky2}"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="300" height="190" rx="18" fill="url(#bgGrad_${wordObj.id || 'w'})"/>
        ${starsMarkup}
        ${sunMarkup}
        <path d="M0 142 Q80 124 165 140 Q235 152 300 134 L300 190 L0 190 Z" fill="${bg.hill}" opacity="0.65"/>
        <rect x="0" y="148" width="300" height="42" fill="${bg.ground}"/>
        <g transform="translate(${pipX},${pipY}) scale(${pipScale})">
          ${pipMarkup}
        </g>
        ${buddyMarkup ? `<g transform="translate(212,86)">${buddyMarkup}</g>` : ''}
        ${motifMarkup}
        ${actionBadge}
      </svg>`;
  }

  const exported = {
    renderWordScene,
    BACKDROPS
  };

  global.LangugooSceneIllustrator = exported;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
