(function (global) {
  'use strict';

  const DB_NAME = 'langugoo_vocab_db';
  const DB_VERSION = 1;
  const TARGET_TOTAL_WORDS = 7000;
  const TIER_TARGETS = {
    450: 1200,
    600: 1300,
    750: 2000,
    850: 2000,
    900: 500
  };
  const CEFR_TIER_STANDARDS = {
    450: {
      code: 'Pre-A1',
      yle: 'Cambridge YLE Starters',
      grade: '國小 1–3 年級啟蒙',
      desc: '高頻具象名詞、基礎動作、顏色數字與核心功能詞'
    },
    600: {
      code: 'A1',
      yle: 'Cambridge YLE Movers',
      grade: '國小 3–5 年級應用',
      desc: '校園生活、天氣交通、情緒感受與連接/介系詞'
    },
    750: {
      code: 'A1+ ~ A2',
      yle: 'Cambridge YLE Flyers',
      grade: '國小高年級～國一銜接',
      desc: '探索科學、時間行程、複合句連接詞與多義詞'
    },
    850: {
      code: 'A2+ ~ B1 基礎',
      yle: '國中會考 / GEPT 初級',
      grade: '國小資優～國中進階',
      desc: '因果邏輯、品格抽象詞、科學探索與過去完成式'
    },
    900: {
      code: 'B2 ~ C1',
      yle: '成人商務進階',
      grade: '國中以上選修封存庫',
      desc: '金融法務與商務字彙（兒童模式預設封存）'
    }
  };
  const VALID_POS = ['noun', 'verb', 'adj', 'adv', 'pron', 'prep', 'modal', 'det', 'conj'];
  const POS_LABELS_ZH = {
    noun: '名詞',
    verb: '動詞',
    adj: '形容詞',
    adv: '副詞',
    pron: '代名詞',
    prep: '介系詞',
    modal: '情態/助動詞',
    det: '冠詞/限定詞',
    conj: '連接詞'
  };
  const THEME_GROUPS = {
    daily_life: { id: 'daily_life', titleZh: '日常生活與居家', icon: '🏠', tags: ['daily', 'home', 'clothes', 'toy', 'shopping'] },
    food_kitchen: { id: 'food_kitchen', titleZh: '美食與廚房', icon: '🍎', tags: ['food', 'fruit', 'drink', 'party'] },
    school_study: { id: 'school_study', titleZh: '校園與學習', icon: '🏫', tags: ['school', 'language', 'math', 'thinking', 'achievement'] },
    animals_nature: { id: 'animals_nature', titleZh: '動物與自然生態', icon: '🌿', tags: ['animal', 'nature', 'weather', 'ocean', 'geography'] },
    people_character: { id: 'people_character', titleZh: '人物、情緒與品格', icon: '🤝', tags: ['people', 'family', 'social', 'feeling', 'character'] },
    travel_city: { id: 'travel_city', titleZh: '交通、城市與冒險', icon: '🚆', tags: ['travel', 'transport', 'city', 'place', 'adventure', 'camp', 'safety'] },
    science_space: { id: 'science_space', titleZh: '科學、太空與科技', icon: '🔭', tags: ['science', 'space', 'tech', 'health'] },
    arts_sports: { id: 'arts_sports', titleZh: '藝術、音樂與運動', icon: '🎨', tags: ['art', 'music', 'sport', 'culture', 'hobby'] },
    function_grammar: { id: 'function_grammar', titleZh: '核心功能詞與文法橋樑', icon: '🧩', tags: ['function', 'pronoun', 'preposition', 'question', 'determiner', 'auxiliary', 'conjunction'] },
    time_manner: { id: 'time_manner', titleZh: '時間、頻率與描述', icon: '⏰', tags: ['time', 'manner', 'degree', 'color', 'size', 'shape', 'quality', 'sound', 'touch'] }
  };
  const SHARD_URLS = [
    'data/shards/shard_450_daily.json',
    'data/shards/shard_450_animals_nature.json',
    'data/shards/shard_450_function_words.json',
    'data/shards/shard_600_life.json',
    'data/shards/shard_600_function_words.json',
    'data/shards/shard_750_world.json',
    'data/shards/shard_850_master.json',
    'data/shards/shard_450_home_school.json',
    'data/shards/shard_600_community.json',
    'data/shards/shard_750_explorer.json',
    'data/shards/shard_850_junior_high.json'
  ];
  const MANIFEST_URL = 'data/shards/manifest.json';

  function getPosLabelZh(pos) {
    return POS_LABELS_ZH[pos] || pos || '';
  }

  function resolveWordTheme(w) {
    if (w && typeof w.theme === 'string' && THEME_GROUPS[w.theme]) return w.theme;
    const tags = Array.isArray(w && w.tags) ? w.tags : [];
    for (const group of Object.values(THEME_GROUPS)) {
      if (tags.some((t) => group.tags.includes(t))) return group.id;
    }
    return 'daily_life';
  }

  /**
   * Unbiased cryptographic Fisher-Yates shuffle ("出字一定是隨機出")
   */
  function cryptoRandomInt(maxExclusive) {
    if (maxExclusive <= 1) return 0;
    if (typeof global.crypto !== 'undefined' && typeof global.crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
      let val = 0;
      do {
        global.crypto.getRandomValues(buf);
        val = buf[0];
      } while (val >= limit);
      return val % maxExclusive;
    }
    return Math.floor(Math.random() * maxExclusive);
  }

  function cryptoShuffle(list) {
    const arr = Array.isArray(list) ? list.slice() : [];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = cryptoRandomInt(i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /**
   * Enforce the 4 Strict Registry Rules from Master PRD v2.2 Section 3.2
   */
  function validateWordRecord(w) {
    const errors = [];
    if (!w || typeof w !== 'object') return { valid: false, errors: ['Record is not an object'] };

    if (!w.word || typeof w.word !== 'string') errors.push('Missing word string');
    const tier = Number(w.scoreTier);
    if (![450, 600, 750, 850, 900].includes(tier)) {
      errors.push(`Invalid scoreTier: ${w.scoreTier}`);
    }
    const expectedPrefix = `w_${tier}_`;
    if (!w.id || typeof w.id !== 'string' || !w.id.startsWith(expectedPrefix)) {
      errors.push(`Invalid id "${w.id}" (must start with "${expectedPrefix}")`);
    }
    if (!VALID_POS.includes(w.pos)) {
      errors.push(`Invalid pos "${w.pos}" for ${w.id}`);
    }
    if (!w.phonetic || typeof w.phonetic !== 'string') {
      errors.push(`Missing phonetic IPA for ${w.id}`);
    }
    if (w.pos === 'verb') {
      const f = w.forms;
      if (!f || !f.base || !f.past || !f.pastParticiple || !f.presentParticiple) {
        errors.push(`Verb "${w.id}" missing required forms (base/past/pastParticiple/presentParticiple)`);
      }
      if (w.objects !== undefined && w.objects !== null) {
        if (!Array.isArray(w.objects) || w.objects.length === 0 || w.objects.some((obj) => typeof obj !== 'string' || !obj.trim())) {
          errors.push(`Verb "${w.id}" has invalid objects array`);
        }
      }
    }
    if (!w.illustrationSpec || !w.illustrationSpec.backdrop || (!w.illustrationSpec.motif && !w.illustrationSpec.emoji)) {
      errors.push(`Missing illustrationSpec for ${w.id}`);
    }
    if (!w.exampleEn || !w.exampleZh) {
      errors.push(`Missing bilingual exampleEn/exampleZh for ${w.id}`);
    }
    if (!w.meaningZh) {
      errors.push(`Missing meaningZh for ${w.id}`);
    }
    if (w.secondaryMeaningZh !== undefined && w.secondaryMeaningZh !== null) {
      if (typeof w.secondaryMeaningZh !== 'string' || !w.secondaryMeaningZh.trim()) {
        errors.push(`Invalid secondaryMeaningZh for ${w.id}`);
      }
    }

    return { valid: errors.length === 0, errors };
  }

  const INTRANSITIVE_PREP_RE = /^(in|on|at|to|for|with|under|over|around|across|along|into|from|up|out|onto|through|near|beside|towards?|by|about|against|after|before)\b/i;
  const ADVERB_ONLY_RE = /^(happily|carefully|softly|loudly|quietly|well|fast|hard|slowly|easily|quickly|brightly|warmly|sweetly|clearly|patiently|early|late|together|alone|home|away|back|here|there|every\s+day|every\s+morning|every\s+night)\b/i;
  const GENERIC_PHRASE_RE = /^(happily|carefully|softly|loudly|quietly|every day|with happy friends|with best friends|with good friends|at home|in class)$/i;

  function inferVerbObjectType(verbRecord) {
    if (verbRecord && typeof verbRecord.objectType === 'string' && verbRecord.objectType.trim()) {
      return verbRecord.objectType.trim();
    }
    const objs = Array.isArray(verbRecord && verbRecord.objects) ? verbRecord.objects : [];
    const tags = new Set(Array.isArray(verbRecord && verbRecord.tags) ? verbRecord.tags : []);
    if (objs.length > 0 && objs.every((o) => INTRANSITIVE_PREP_RE.test(String(o).trim()))) {
      return 'place_prep';
    }
    if (tags.has('food') || tags.has('drink')) return 'food_drink';
    if (tags.has('clothes')) return 'clothes';
    if (tags.has('school') || tags.has('math') || tags.has('language') || tags.has('thinking')) return 'study_book';
    if (tags.has('art') || tags.has('music')) return 'art_music';
    if (tags.has('animal')) return 'animal';
    return 'general_object';
  }

  const FALLBACK_CLASH_OBJECTS = {
    food_drink: ['a picture book', 'the broken bicycle wheel', 'in a soft bed'],
    study_book: ['a glass of cold milk', 'warm cheese pizza', 'across the green park'],
    art_music: ['a glass of cold milk', 'fresh fruit salad', 'at the bus stop'],
    place_prep: ['warm cheese pizza', 'a glass of cold milk', 'a picture book'],
    clothes: ['a glass of cold milk', 'three short stories', 'to the music'],
    animal: ['a picture book', 'the math puzzle', 'on the guitar'],
    general_object: ['a glass of cold milk', 'a picture book', 'across the green park']
  };
  const FALLBACK_CONCRETE_NP_OBJECTS = [
    'warm cheese pizza',
    'a glass of cold milk',
    'the broken bicycle wheel',
    'a picture book'
  ];

  function getStage3VerbPromptData(verbRecord, poolOrOpts = null) {
    if (!verbRecord || verbRecord.pos !== 'verb') {
      return null;
    }
    const hasValidObjects = Array.isArray(verbRecord.objects) && verbRecord.objects.length > 0;
    const objects = hasValidObjects
      ? verbRecord.objects.filter((o) => typeof o === 'string' && o.trim())
      : ['to the music', 'in the park', 'every morning'];
    const validObjects = objects.length > 0 ? objects : ['to the music', 'in the park', 'every morning'];
    const objectType = inferVerbObjectType(verbRecord);
    const hasPrepOrAdverb = validObjects.some((o) => {
      const trimmed = String(o).trim();
      return INTRANSITIVE_PREP_RE.test(trimmed) || ADVERB_ONLY_RE.test(trimmed);
    });
    const avoidPrepOrAdverb = objectType === 'place_prep' || hasPrepOrAdverb;
    const validSet = new Set(validObjects.map((o) => o.toLowerCase()));

    const pool = Array.isArray(poolOrOpts)
      ? poolOrOpts
      : (poolOrOpts && Array.isArray(poolOrOpts.verbPool) ? poolOrOpts.verbPool : []);

    const decoyObjects = [];
    for (const other of cryptoShuffle(pool)) {
      if (!other || other.pos !== 'verb' || other.id === verbRecord.id) continue;
      if (other.scoreTier >= 900 && !(poolOrOpts && poolOrOpts.tier5Unlocked)) continue;
      const otherType = inferVerbObjectType(other);
      if (otherType === objectType) continue;
      const otherObjs = Array.isArray(other.objects) ? other.objects : [];
      for (const phrase of otherObjs) {
        const clean = typeof phrase === 'string' ? phrase.trim() : '';
        if (!clean) continue;
        if (validSet.has(clean.toLowerCase())) continue;
        if (GENERIC_PHRASE_RE.test(clean)) continue;
        // Avoid prepositional/adverbial overlap for intransitive or mixed verbs
        if (avoidPrepOrAdverb && (INTRANSITIVE_PREP_RE.test(clean) || ADVERB_ONLY_RE.test(clean))) continue;
        if (!decoyObjects.includes(clean)) {
          decoyObjects.push(clean);
          break; // draw from different verbs
        }
      }
      if (decoyObjects.length >= 3) break;
    }

    const fallbackList = FALLBACK_CLASH_OBJECTS[objectType] || FALLBACK_CLASH_OBJECTS.general_object;
    for (const fb of fallbackList) {
      if (decoyObjects.length >= 3) break;
      if (avoidPrepOrAdverb && (INTRANSITIVE_PREP_RE.test(fb) || ADVERB_ONLY_RE.test(fb))) continue;
      if (!validSet.has(fb.toLowerCase()) && !decoyObjects.includes(fb)) {
        decoyObjects.push(fb);
      }
    }
    if (avoidPrepOrAdverb && decoyObjects.length < 3) {
      for (const fb of FALLBACK_CONCRETE_NP_OBJECTS) {
        if (decoyObjects.length >= 3) break;
        if (!validSet.has(fb.toLowerCase()) && !decoyObjects.includes(fb)) {
          decoyObjects.push(fb);
        }
      }
    }

    return {
      verb: verbRecord,
      forms: verbRecord.forms,
      objectType,
      objects: validObjects,
      validObjects,
      decoyObjects
    };
  }

  class VocabDatabase {
    constructor() {
      this.db = null;
      this.wordsMap = new Map();
      this.packsMap = new Map();
      this.packSyncStates = new Map();
      this.manifest = null;
      this.lastInitSummary = null;
      this.readyPromise = null;
      this._seedPacks = [];
      this._shardUrls = [];
      this._initOpts = {};
      this._lastMode = 'memory-only';
    }

    async init(seedPacks = [], shardUrls = [], opts = {}) {
      if (this.readyPromise) return this.readyPromise;
      this.readyPromise = this._doInit(seedPacks, shardUrls, opts);
      return this.readyPromise;
    }

    _canFetchRelativeUrl(opts = {}) {
      if (opts && typeof opts.fetchImpl === 'function') return true;
      if (typeof fetch !== 'function') return false;
      if (typeof global.location === 'object' && global.location) {
        if (global.location.protocol === 'file:') return false;
        return true;
      }
      return false;
    }

    _resolveFetch(opts = {}) {
      if (opts && typeof opts.fetchImpl === 'function') return opts.fetchImpl;
      if (typeof fetch === 'function') return fetch.bind(global);
      return null;
    }

    _buildCacheBustedUrl(url, version) {
      if (!url) return '';
      if (!version || String(url).includes('?')) return String(url);
      return `${url}?v=${encodeURIComponent(String(version))}`;
    }

    async _fetchManifest(manifestUrl, fetchFn) {
      if (!manifestUrl || typeof fetchFn !== 'function') return null;
      try {
        const res = await fetchFn(manifestUrl, { cache: 'no-cache' });
        if (res && res.ok) {
          const parsed = await res.json();
          if (parsed && Array.isArray(parsed.shards)) {
            this.manifest = parsed;
            return parsed;
          }
        }
      } catch (err) {
        console.warn('[VocabDB] Shard manifest fetch skipped:', err);
      }
      return null;
    }

    async _fetchShardPacks(shardUrls, opts = {}) {
      if (!shardUrls || (Array.isArray(shardUrls) && shardUrls.length === 0)) return [];
      if (!this._canFetchRelativeUrl(opts)) return [];
      const fetchFn = this._resolveFetch(opts);
      if (!fetchFn) return [];

      let urls = Array.isArray(shardUrls) ? shardUrls.slice() : [shardUrls];
      if (urls.length === 1 && typeof urls[0] === 'string' && urls[0].endsWith('manifest.json')) {
        const manifest = await this._fetchManifest(urls[0], fetchFn);
        if (!manifest) return [];
        urls = manifest.shards.map((s) => (typeof s === 'string' ? s : s.url || s.path)).filter(Boolean);
      }

      const settled = await Promise.allSettled(
        urls.map(async (url) => {
          const res = await fetchFn(url, { cache: 'no-cache' });
          if (!res || !res.ok) {
            throw new Error(`HTTP ${res ? res.status : 'error'} for ${url}`);
          }
          return res.json();
        })
      );

      const packs = [];
      for (let i = 0; i < settled.length; i++) {
        if (settled[i].status === 'fulfilled' && settled[i].value && Array.isArray(settled[i].value.words)) {
          packs.push(settled[i].value);
        } else if (settled[i].status === 'rejected') {
          console.warn(`[VocabDB] Shard load failed (${urls[i]}):`, settled[i].reason);
        }
      }
      return packs;
    }

    async _doInit(seedPacks = [], shardUrls = [], opts = {}) {
      this._seedPacks = Array.isArray(seedPacks) ? seedPacks : [];
      this._shardUrls = Array.isArray(shardUrls) ? shardUrls.slice() : (shardUrls ? [shardUrls] : []);
      this._initOpts = opts || {};

      // 1. Load built-in seed packs into fast synchronous mirror immediately
      for (const pack of this._seedPacks) {
        const res = this._ingestPackInMemory(pack, { source: 'builtin' });
        this.packSyncStates.set(res.packId, {
          packId: res.packId,
          title: pack.title || res.packId,
          tier: pack.tier || 'mixed',
          version: pack.version || '1.0.0',
          source: 'builtin',
          status: 'builtin',
          wordCount: pack.words.length - res.invalid.length,
          expectedWordCount: pack.words.length,
          url: null
        });
      }

      // 2. Open IndexedDB first so cached shards/packs can be restored & compared by version
      let idbImpl = null;
      let idbFailed = false;
      try {
        idbImpl = (opts && opts.indexedDB) || (typeof indexedDB !== 'undefined' ? indexedDB : null);
      } catch (_err) {
        idbImpl = null;
      }

      let existingPacks = [];
      let existingWords = [];
      if (idbImpl) {
        try {
          this.db = await this._openIndexedDB(idbImpl);
          existingPacks = await this._getAllFromStore('packs');
          existingWords = await this._getAllFromStore('words');
        } catch (err) {
          idbFailed = true;
          this.db = null;
          console.warn('[VocabDB] IndexedDB unavailable, falling back to memory mirror:', err);
        }
      }

      const existingPacksMap = new Map();
      const cachedWordCountByPack = new Map();
      for (const w of existingWords) {
        if (validateWordRecord(w).valid) {
          cachedWordCountByPack.set(w.packId, (cachedWordCountByPack.get(w.packId) || 0) + 1);
          if (!this.wordsMap.has(w.id)) {
            this.wordsMap.set(w.id, w);
          }
        }
      }
      for (const p of existingPacks) {
        existingPacksMap.set(p.packId, p);
        if (!this.packsMap.has(p.packId)) {
          this.packsMap.set(p.packId, p);
          if (p.source === 'imported') {
            this.packSyncStates.set(p.packId, {
              packId: p.packId,
              title: p.title || p.packId,
              tier: p.tier || 'mixed',
              version: p.version || '1.0.0',
              source: 'imported',
              status: 'imported',
              wordCount: cachedWordCountByPack.get(p.packId) || p.wordCount || 0,
              expectedWordCount: p.wordCount || 0,
              url: p.url || null
            });
          }
        }
      }

      // 3. Synchronize shards using manifest version checks & IDB cache skipping
      const syncResult = await this._syncShardsWithManifestAndIDB(
        this._shardUrls,
        existingPacksMap,
        cachedWordCountByPack,
        opts
      );

      // 4. Persist only new/changed builtin, newly fetched shards & backfilled metadata to IndexedDB
      if (this.db) {
        try {
          await this._persistChangesToIDB(
            this._seedPacks,
            syncResult.fetchedPacks,
            existingPacksMap,
            existingWords,
            cachedWordCountByPack,
            syncResult.metaUpdates
          );
        } catch (err) {
          console.warn('[VocabDB] IndexedDB persist error, continuing in memory:', err);
        }
      }

      const mode = this.db ? 'indexeddb' : (idbFailed ? 'memory-fallback' : 'memory-only');
      this._lastMode = mode;
      this.lastInitSummary = {
        mode,
        totalWords: this.wordsMap.size,
        shardsLoaded: syncResult.fetchedShards + syncResult.skippedShards,
        fetchedShards: syncResult.fetchedShards,
        skippedShards: syncResult.skippedShards,
        failedShards: syncResult.failedShards,
        syncedAt: new Date().toISOString()
      };
      return { ...this.lastInitSummary };
    }

    _deriveShardPackIdMatches(url, existingPacksMap) {
      if (!url || !existingPacksMap || existingPacksMap.size === 0) return null;
      const baseName = String(url).split('?')[0].split('/').pop().replace(/\.json$/i, '');
      if (!baseName) return null;
      const directV1 = existingPacksMap.get(`${baseName}_v1`);
      if (directV1 && directV1.source === 'shard') return directV1;
      const directExact = existingPacksMap.get(baseName);
      if (directExact && directExact.source === 'shard') return directExact;
      for (const p of existingPacksMap.values()) {
        if (p && p.source === 'shard' && typeof p.packId === 'string' && p.packId.startsWith(`${baseName}_`)) {
          return p;
        }
      }
      return null;
    }

    async _syncShardsWithManifestAndIDB(shardUrls, existingPacksMap, cachedWordCountByPack, opts = {}) {
      const urls = Array.isArray(shardUrls) ? shardUrls.slice() : (shardUrls ? [shardUrls] : []);
      const explicitManifest = opts && opts.manifestUrl !== undefined ? opts.manifestUrl : undefined;
      const singleManifest = urls.length === 1 && typeof urls[0] === 'string' && urls[0].endsWith('manifest.json')
        ? urls[0]
        : null;
      const usesDefaultShards = urls.length === SHARD_URLS.length && urls.every((u, idx) => u === SHARD_URLS[idx]);
      const manifestUrl = explicitManifest !== undefined
        ? explicitManifest
        : (singleManifest || (usesDefaultShards ? MANIFEST_URL : null));

      if (!this._canFetchRelativeUrl(opts) || (!manifestUrl && urls.length === 0)) {
        return { fetchedPacks: [], metaUpdates: [], fetchedShards: 0, skippedShards: 0, failedShards: 0 };
      }
      const fetchFn = this._resolveFetch(opts);
      if (!fetchFn) {
        return { fetchedPacks: [], metaUpdates: [], fetchedShards: 0, skippedShards: 0, failedShards: 0 };
      }

      const manifest = manifestUrl ? await this._fetchManifest(manifestUrl, fetchFn) : null;
      const entries = [];
      const seenUrls = new Set();

      if (manifest && Array.isArray(manifest.shards)) {
        for (const s of manifest.shards) {
          if (!s) continue;
          const url = typeof s === 'string' ? s : (s.url || s.path);
          if (!url || seenUrls.has(url)) continue;
          seenUrls.add(url);
          entries.push({
            packId: typeof s === 'object' ? (s.packId || null) : null,
            title: typeof s === 'object' ? (s.title || null) : null,
            tier: typeof s === 'object' ? (s.tier ?? null) : null,
            version: typeof s === 'object' ? (s.version || '1.0.0') : null,
            wordCount: typeof s === 'object' && s.wordCount !== undefined ? Number(s.wordCount) : null,
            url
          });
        }
      }

      for (const u of urls) {
        if (!u || typeof u !== 'string' || u.endsWith('manifest.json') || seenUrls.has(u)) continue;
        seenUrls.add(u);
        entries.push({ packId: null, title: null, tier: null, version: null, wordCount: null, url: u });
      }

      const byUrlExisting = new Map();
      for (const p of existingPacksMap.values()) {
        if (p && p.url) byUrlExisting.set(p.url, p);
      }

      const toFetch = [];
      const metaUpdates = [];
      let skippedShards = 0;
      const forceRefresh = Boolean(opts && opts.forceRefresh);

      for (const entry of entries) {
        const idbPack = entry.packId
          ? (existingPacksMap.get(entry.packId) || null)
          : (byUrlExisting.get(entry.url) || this._deriveShardPackIdMatches(entry.url, existingPacksMap) || null);
        const resolvedPackId = entry.packId || (idbPack && idbPack.packId) || null;
        const idbWordCount = resolvedPackId ? (cachedWordCountByPack.get(resolvedPackId) || 0) : 0;
        const expectedVersion = entry.version || (idbPack && idbPack.version) || null;
        const expectedCount = entry.wordCount !== null && Number.isFinite(entry.wordCount)
          ? entry.wordCount
          : (idbPack && Number(idbPack.wordCount));

        const cacheHit = Boolean(
          !forceRefresh &&
          this.db &&
          resolvedPackId &&
          idbPack &&
          expectedVersion &&
          idbPack.version === expectedVersion &&
          Number.isFinite(expectedCount) &&
          expectedCount > 0 &&
          idbWordCount === expectedCount
        );

        if (cacheHit) {
          skippedShards++;
          if (entry.url && entry.url !== resolvedPackId) {
            this.packSyncStates.delete(entry.url);
          }
          const mergedMeta = {
            ...idbPack,
            title: entry.title || idbPack.title || resolvedPackId,
            tier: entry.tier ?? idbPack.tier ?? 'mixed',
            source: 'shard',
            url: entry.url
          };
          if (
            idbPack.url !== mergedMeta.url ||
            idbPack.title !== mergedMeta.title ||
            idbPack.tier !== mergedMeta.tier ||
            idbPack.source !== mergedMeta.source
          ) {
            metaUpdates.push(mergedMeta);
          }
          this.packsMap.set(resolvedPackId, mergedMeta);
          this.packSyncStates.set(resolvedPackId, {
            packId: resolvedPackId,
            title: mergedMeta.title,
            tier: mergedMeta.tier,
            version: expectedVersion,
            source: 'shard',
            status: 'cached',
            wordCount: idbWordCount,
            expectedWordCount: expectedCount,
            url: entry.url
          });
        } else {
          toFetch.push({ entry, idbPack, resolvedPackId, idbWordCount });
        }
      }

      const settled = await Promise.allSettled(
        toFetch.map(async ({ entry }) => {
          const fetchUrl = this._buildCacheBustedUrl(entry.url, entry.version);
          const res = await fetchFn(fetchUrl, { cache: 'no-cache' });
          if (!res || !res.ok) {
            throw new Error(`HTTP ${res ? res.status : 'error'} for ${entry.url}`);
          }
          return res.json();
        })
      );

      const fetchedPacks = [];
      let fetchedShards = 0;
      let failedShards = 0;

      for (let i = 0; i < settled.length; i++) {
        const { entry, idbPack, resolvedPackId, idbWordCount } = toFetch[i];
        const outcome = settled[i];
        if (outcome.status === 'fulfilled' && outcome.value && Array.isArray(outcome.value.words)) {
          const pack = outcome.value;
          const res = this._ingestPackInMemory(pack, { source: 'shard', url: entry.url, replacePackWords: true });
          if (entry.url && entry.url !== res.packId) {
            this.packSyncStates.delete(entry.url);
          }
          fetchedPacks.push({ pack, url: entry.url });
          fetchedShards++;
          this.packSyncStates.set(res.packId, {
            packId: res.packId,
            title: pack.title || entry.title || res.packId,
            tier: pack.tier ?? entry.tier ?? 'mixed',
            version: pack.version || entry.version || '1.0.0',
            source: 'shard',
            status: this.db ? 'downloaded' : 'memory',
            wordCount: pack.words.length - res.invalid.length,
            expectedWordCount: entry.wordCount || pack.words.length,
            url: entry.url
          });
        } else {
          failedShards++;
          console.warn(`[VocabDB] Shard load failed (${entry.url}):`, outcome.reason || 'invalid shard payload');
          const keyId = resolvedPackId || entry.url;
          if (this.db && resolvedPackId && idbWordCount > 0 && idbPack) {
            if (entry.url && entry.url !== resolvedPackId) {
              this.packSyncStates.delete(entry.url);
            }
            this.packSyncStates.set(resolvedPackId, {
              packId: resolvedPackId,
              title: entry.title || idbPack.title || resolvedPackId,
              tier: entry.tier ?? idbPack.tier ?? 'mixed',
              version: idbPack.version || entry.version || '1.0.0',
              source: 'shard',
              status: 'cached',
              wordCount: idbWordCount,
              expectedWordCount: entry.wordCount || idbWordCount,
              url: entry.url
            });
          } else {
            this.packSyncStates.set(keyId, {
              packId: keyId,
              title: entry.title || entry.url,
              tier: entry.tier ?? 'mixed',
              version: entry.version || '1.0.0',
              source: 'shard',
              status: 'not_downloaded',
              wordCount: 0,
              expectedWordCount: entry.wordCount || 0,
              url: entry.url
            });
          }
        }
      }

      return { fetchedPacks, metaUpdates, fetchedShards, skippedShards, failedShards };
    }

    async _persistChangesToIDB(seedPacks, fetchedShardEntries = [], existingPacksMap = new Map(), existingWords = [], cachedWordCountByPack = new Map(), metaUpdates = []) {
      if (!this.db) return;

      const dirtyList = [];
      for (const pack of seedPacks) {
        const idbPack = existingPacksMap.get(pack.packId);
        const idbCount = cachedWordCountByPack.get(pack.packId) || 0;
        const ver = pack.version || '1.0.0';
        const validCount = Array.isArray(pack.words)
          ? pack.words.filter((w) => validateWordRecord(w).valid).length
          : 0;
        if (!idbPack || idbPack.version !== ver || idbCount !== validCount) {
          dirtyList.push({ pack, source: 'builtin', url: null });
        }
      }
      for (const item of fetchedShardEntries) {
        if (item && item.pack) {
          dirtyList.push({ pack: item.pack, source: 'shard', url: item.url || null });
        }
      }

      const removeLegacySamplePack = Boolean(
        existingPacksMap.has('pack_450_animals_nature_v1') &&
        this.packsMap.has('shard_450_animals_nature_v1')
      );

      if (dirtyList.length === 0 && metaUpdates.length === 0 && !removeLegacySamplePack) {
        return; // Pure cache hit: skip opening readwrite transaction
      }

      const tx = this.db.transaction(['words', 'packs', 'meta'], 'readwrite');
      const wordStore = tx.objectStore('words');
      const packStore = tx.objectStore('packs');
      const metaStore = tx.objectStore('meta');

      metaStore.put({
        key: 'goal',
        targetTotalWords: TARGET_TOTAL_WORDS,
        tierTargets: TIER_TARGETS,
        updatedAt: new Date().toISOString()
      });

      if (removeLegacySamplePack) {
        packStore.delete('pack_450_animals_nature_v1');
        this.packsMap.delete('pack_450_animals_nature_v1');
        this.packSyncStates.delete('pack_450_animals_nature_v1');
      }

      for (const meta of metaUpdates) {
        packStore.put(meta);
        this.packsMap.set(meta.packId, meta);
      }

      for (const { pack, source, url } of dirtyList) {
        const validWords = pack.words.filter((w) => validateWordRecord(w).valid);
        const validIds = new Set();
        const meta = {
          packId: pack.packId,
          title: pack.title,
          tier: pack.tier,
          version: pack.version || '1.0.0',
          source,
          wordCount: validWords.length,
          url: url || null,
          installedAt: new Date().toISOString()
        };
        packStore.put(meta);
        this.packsMap.set(meta.packId, meta);
        for (const w of validWords) {
          const rec = { ...w, packId: pack.packId };
          validIds.add(rec.id);
          wordStore.put(rec);
          this.wordsMap.set(rec.id, rec);
        }
        // Prune words that belonged to an older version of this packId
        for (const oldW of existingWords) {
          if (oldW.packId === pack.packId && !validIds.has(oldW.id)) {
            wordStore.delete(oldW.id);
            this.wordsMap.delete(oldW.id);
          }
        }
      }

      await new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }

    async syncShards(opts = {}) {
      const shardUrls = opts.shardUrls || (this._shardUrls && this._shardUrls.length ? this._shardUrls : SHARD_URLS);
      let existingPacks = [];
      let existingWords = [];
      if (this.db) {
        existingPacks = await this._getAllFromStore('packs');
        existingWords = await this._getAllFromStore('words');
      } else {
        existingPacks = Array.from(this.packsMap.values());
        existingWords = Array.from(this.wordsMap.values());
      }
      const existingPacksMap = new Map(existingPacks.map((p) => [p.packId, p]));
      const cachedWordCountByPack = new Map();
      for (const w of existingWords) {
        if (validateWordRecord(w).valid) {
          cachedWordCountByPack.set(w.packId, (cachedWordCountByPack.get(w.packId) || 0) + 1);
        }
      }

      // Clear prior uncached URL-keyed placeholders before re-evaluating sync state
      for (const [key, st] of Array.from(this.packSyncStates.entries())) {
        if (st && st.source === 'shard' && !existingPacksMap.has(key) && !this.packsMap.has(key)) {
          this.packSyncStates.delete(key);
        }
      }

      const syncOpts = {
        ...this._initOpts,
        ...opts
      };
      const syncResult = await this._syncShardsWithManifestAndIDB(
        shardUrls,
        existingPacksMap,
        cachedWordCountByPack,
        syncOpts
      );
      if (this.db && (syncResult.fetchedPacks.length > 0 || (syncResult.metaUpdates && syncResult.metaUpdates.length > 0))) {
        await this._persistChangesToIDB(
          [],
          syncResult.fetchedPacks,
          existingPacksMap,
          existingWords,
          cachedWordCountByPack,
          syncResult.metaUpdates
        );
      }

      const mode = this.db ? 'indexeddb' : (this._lastMode === 'memory-fallback' ? 'memory-fallback' : 'memory-only');
      this.lastInitSummary = {
        mode,
        totalWords: this.wordsMap.size,
        shardsLoaded: syncResult.fetchedShards + syncResult.skippedShards,
        fetchedShards: syncResult.fetchedShards,
        skippedShards: syncResult.skippedShards,
        failedShards: syncResult.failedShards,
        syncedAt: new Date().toISOString()
      };
      return { ...this.lastInitSummary };
    }

    getPackStatusList() {
      const list = [];
      const seen = new Set();

      // 1. Built-in packs first
      for (const st of this.packSyncStates.values()) {
        if (st.source === 'builtin') {
          seen.add(st.packId);
          list.push({ ...st });
        }
      }

      // 2. Manifest shards in registered order
      if (this.manifest && Array.isArray(this.manifest.shards)) {
        for (const s of this.manifest.shards) {
          if (!s) continue;
          const packId = s.packId || s.url;
          if (!packId || seen.has(packId)) continue;
          seen.add(packId);
          const state = this.packSyncStates.get(packId);
          if (state) {
            list.push({ ...state });
          } else {
            const pMeta = this.packsMap.get(packId);
            list.push({
              packId,
              title: s.title || (pMeta && pMeta.title) || packId,
              tier: s.tier ?? (pMeta && pMeta.tier) ?? 'mixed',
              version: s.version || (pMeta && pMeta.version) || '1.0.0',
              source: 'shard',
              status: pMeta ? 'cached' : 'not_downloaded',
              wordCount: pMeta ? pMeta.wordCount : 0,
              expectedWordCount: Number(s.wordCount) || (pMeta ? pMeta.wordCount : 0),
              url: s.url || null
            });
          }
        }
      }

      // 3. Any remaining shards or custom imported packs
      for (const st of this.packSyncStates.values()) {
        if (!seen.has(st.packId)) {
          seen.add(st.packId);
          list.push({ ...st });
        }
      }
      for (const p of this.packsMap.values()) {
        if (!seen.has(p.packId)) {
          seen.add(p.packId);
          list.push({
            packId: p.packId,
            title: p.title || p.packId,
            tier: p.tier || 'mixed',
            version: p.version || '1.0.0',
            source: p.source || 'imported',
            status: p.source === 'builtin' ? 'builtin' : (p.source === 'shard' ? (this.db ? 'cached' : 'memory') : (this.db ? 'imported' : 'memory')),
            wordCount: p.wordCount || 0,
            expectedWordCount: p.wordCount || 0,
            url: p.url || null
          });
        }
      }

      return list;
    }

    _openIndexedDB(idbImpl = null) {
      const idb = idbImpl || (typeof indexedDB !== 'undefined' ? indexedDB : null);
      return new Promise((resolve, reject) => {
        if (!idb) {
          reject(new Error('IndexedDB unavailable'));
          return;
        }
        let settled = false;
        const timer = setTimeout(() => {
          if (!settled) {
            settled = true;
            reject(new Error('IndexedDB open timeout'));
          }
        }, 1500);
        try {
          const req = idb.open(DB_NAME, DB_VERSION);
          req.onupgradeneeded = (ev) => {
            const db = ev.target.result;
            if (!db.objectStoreNames.contains('words')) {
              const ws = db.createObjectStore('words', { keyPath: 'id' });
              ws.createIndex('by_tier', 'scoreTier', { unique: false });
              ws.createIndex('by_pos', 'pos', { unique: false });
              ws.createIndex('by_pack', 'packId', { unique: false });
              ws.createIndex('by_word', 'word', { unique: false });
            }
            if (!db.objectStoreNames.contains('packs')) {
              db.createObjectStore('packs', { keyPath: 'packId' });
            }
            if (!db.objectStoreNames.contains('meta')) {
              db.createObjectStore('meta', { keyPath: 'key' });
            }
          };
          req.onsuccess = () => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            resolve(req.result);
          };
          req.onerror = () => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            reject(req.error || new Error('IndexedDB open error'));
          };
          req.onblocked = () => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            reject(new Error('IndexedDB open blocked'));
          };
        } catch (err) {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            reject(err);
          }
        }
      });
    }

    async loadShards(shardUrls = SHARD_URLS, opts = {}) {
      const shardPacks = await this._fetchShardPacks(shardUrls, opts);
      let added = 0;
      let updated = 0;

      for (const pack of shardPacks) {
        const res = this._ingestPackInMemory(pack, { source: 'shard' });
        added += res.added;
        updated += res.updated;
        this.packSyncStates.set(res.packId, {
          packId: res.packId,
          title: pack.title || res.packId,
          tier: pack.tier || 'mixed',
          version: pack.version || '1.0.0',
          source: 'shard',
          status: this.db ? 'downloaded' : 'memory',
          wordCount: pack.words.length - res.invalid.length,
          expectedWordCount: pack.words.length,
          url: null
        });
      }

      if (this.db && shardPacks.length > 0) {
        const tx = this.db.transaction(['words', 'packs'], 'readwrite');
        const wordStore = tx.objectStore('words');
        const packStore = tx.objectStore('packs');
        for (const pack of shardPacks) {
          const meta = this.packsMap.get(pack.packId);
          if (meta) packStore.put(meta);
          for (const w of pack.words) {
            if (validateWordRecord(w).valid) {
              wordStore.put({ ...w, packId: pack.packId });
            }
          }
        }
        await new Promise((resolve, reject) => {
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      }

      return { loadedPacks: shardPacks.length, added, updated, totalWords: this.wordsMap.size };
    }

    _getAllFromStore(storeName) {
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction([storeName], 'readonly');
        const req = tx.objectStore(storeName).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    }

    _ingestPackInMemory(pack, opts = {}) {
      if (!pack || !Array.isArray(pack.words)) {
        throw new Error('字庫包格式錯誤：缺少 words 陣列');
      }
      const packId = pack.packId || `pack_${Date.now()}`;
      let added = 0;
      let updated = 0;
      const invalid = [];
      const validIds = new Set();

      for (const rawWord of pack.words) {
        const check = validateWordRecord(rawWord);
        if (!check.valid) {
          invalid.push({ id: rawWord && rawWord.id, errors: check.errors });
          continue;
        }
        const rec = { ...rawWord, packId };
        validIds.add(rec.id);
        if (this.wordsMap.has(rec.id)) updated++;
        else added++;
        this.wordsMap.set(rec.id, rec);
      }

      if (opts.replacePackWords) {
        for (const [wid, oldW] of Array.from(this.wordsMap.entries())) {
          if (oldW && oldW.packId === packId && !validIds.has(wid)) {
            this.wordsMap.delete(wid);
          }
        }
      }

      const meta = {
        packId,
        title: pack.title || packId,
        tier: pack.tier || 'mixed',
        version: pack.version || '1.0.0',
        source: opts.source || 'imported',
        wordCount: pack.words.length - invalid.length,
        url: opts.url || null,
        installedAt: new Date().toISOString()
      };
      this.packsMap.set(packId, meta);

      return { packId, added, updated, invalid };
    }

    async importWordPack(packJson, opts = {}) {
      const pack = typeof packJson === 'string' ? JSON.parse(packJson) : packJson;
      const source = opts.source || 'imported';
      const summary = this._ingestPackInMemory(pack, { source, url: opts.url || null });
      const meta = this.packsMap.get(summary.packId);

      this.packSyncStates.set(summary.packId, {
        packId: summary.packId,
        title: (meta && meta.title) || summary.packId,
        tier: (meta && meta.tier) || 'mixed',
        version: (meta && meta.version) || '1.0.0',
        source,
        status: source === 'shard'
          ? (this.db ? 'downloaded' : 'memory')
          : (this.db ? 'imported' : 'memory'),
        wordCount: meta ? meta.wordCount : 0,
        expectedWordCount: pack.words.length,
        url: opts.url || null
      });

      if (this.db) {
        const tx = this.db.transaction(['words', 'packs'], 'readwrite');
        const wordStore = tx.objectStore('words');
        const packStore = tx.objectStore('packs');
        packStore.put(meta);
        for (const w of pack.words) {
          if (validateWordRecord(w).valid) {
            wordStore.put({ ...w, packId: summary.packId });
          }
        }
        await new Promise((resolve, reject) => {
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      }
      return summary;
    }

    getWordById(id) {
      return this.wordsMap.get(id) || null;
    }

    /**
     * Query words with strict Tier 5 (900+) sealing when tier5Unlocked is false.
     */
    queryWords({
      tier = null,
      maxTier = null,
      pos = null,
      theme = null,
      tag = null,
      search = '',
      packId = null,
      tier5Unlocked = false
    } = {}) {
      const q = String(search || '').trim().toLowerCase();
      const results = [];
      for (const w of this.wordsMap.values()) {
        if (!tier5Unlocked && w.scoreTier >= 900) continue;
        if (tier !== null && Number(w.scoreTier) !== Number(tier)) continue;
        if (maxTier !== null && Number(w.scoreTier) > Number(maxTier)) continue;
        if (pos && w.pos !== pos) continue;
        if (packId && w.packId !== packId) continue;
        if (tag && !(Array.isArray(w.tags) && w.tags.includes(tag))) continue;
        if (theme) {
          const group = THEME_GROUPS[theme];
          const wTheme = resolveWordTheme(w);
          const hasTag = Array.isArray(w.tags) && (w.tags.includes(theme) || (group && w.tags.some((t) => group.tags.includes(t))));
          if (wTheme !== theme && !hasTag) continue;
        }
        if (q) {
          const hay = `${w.word} ${w.meaningZh} ${w.secondaryMeaningZh || ''} ${w.exampleEn} ${w.exampleZh} ${(w.tags || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) continue;
        }
        results.push(w);
      }
      return results;
    }

    getUnlockedTiersWords({
      unlockedTiers = [450],
      pos = null,
      theme = null,
      tag = null,
      search = '',
      tier5Unlocked = false
    } = {}) {
      const allowed = new Set((Array.isArray(unlockedTiers) && unlockedTiers.length > 0 ? unlockedTiers : [450]).map(Number));
      const q = String(search || '').trim().toLowerCase();
      const results = [];
      for (const w of this.wordsMap.values()) {
        if (!tier5Unlocked && w.scoreTier >= 900) continue;
        if (!allowed.has(Number(w.scoreTier))) continue;
        if (pos && w.pos !== pos) continue;
        if (tag && !(Array.isArray(w.tags) && w.tags.includes(tag))) continue;
        if (theme) {
          const group = THEME_GROUPS[theme];
          const wTheme = resolveWordTheme(w);
          const hasTag = Array.isArray(w.tags) && (w.tags.includes(theme) || (group && w.tags.some((t) => group.tags.includes(t))));
          if (wTheme !== theme && !hasTag) continue;
        }
        if (q) {
          const hay = `${w.word} ${w.meaningZh} ${w.secondaryMeaningZh || ''} ${w.exampleEn} ${w.exampleZh} ${(w.tags || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) continue;
        }
        results.push(w);
      }
      return results;
    }

    /**
     * Unbiased random draw ("出字一定是隨機出")
     * Supports prioritizing due SRS cards (randomly shuffled) + new cards (randomly shuffled)
     */
    drawRandomWords({
      tier = 450,
      maxTier = null,
      unlockedTiers = null,
      count = 10,
      excludeIds = [],
      dueIds = [],
      pos = null,
      theme = null,
      tag = null,
      tier5Unlocked = false
    } = {}) {
      const excluded = new Set(excludeIds);
      const basePool = Array.isArray(unlockedTiers) && unlockedTiers.length > 0
        ? this.getUnlockedTiersWords({ unlockedTiers, pos, theme, tag, tier5Unlocked })
        : this.queryWords({
          tier: maxTier !== null ? null : tier,
          maxTier,
          pos,
          theme,
          tag,
          tier5Unlocked
        });
      const pool = basePool.filter((w) => !excluded.has(w.id));

      if (dueIds && dueIds.length > 0) {
        const dueSet = new Set(dueIds);
        const duePool = cryptoShuffle(pool.filter((w) => dueSet.has(w.id)));
        const freshPool = cryptoShuffle(pool.filter((w) => !dueSet.has(w.id)));
        return [...duePool, ...freshPool].slice(0, count);
      }

      return cryptoShuffle(pool).slice(0, count);
    }

    getThematicUnits({
      tier = null,
      maxTier = null,
      unlockedTiers = null,
      tier5Unlocked = false
    } = {}) {
      const basePool = Array.isArray(unlockedTiers) && unlockedTiers.length > 0
        ? this.getUnlockedTiersWords({ unlockedTiers, tier5Unlocked })
        : this.queryWords({ tier, maxTier, tier5Unlocked });

      const grouped = new Map();
      for (const g of Object.values(THEME_GROUPS)) {
        grouped.set(g.id, { ...g, count: 0, wordIds: [] });
      }
      for (const w of basePool) {
        const tid = resolveWordTheme(w);
        const entry = grouped.get(tid) || grouped.get('daily_life');
        entry.count++;
        entry.wordIds.push(w.id);
      }
      return Array.from(grouped.values()).filter((g) => g.count > 0);
    }

    getThematicNewWords({
      theme = null,
      tier = null,
      maxTier = null,
      unlockedTiers = null,
      count = 10,
      excludeIds = [],
      dueIds = [],
      knownIds = [],
      tier5Unlocked = false
    } = {}) {
      const excluded = new Set(excludeIds);
      const known = new Set(knownIds);
      const dueSet = new Set(dueIds);
      const basePool = Array.isArray(unlockedTiers) && unlockedTiers.length > 0
        ? this.getUnlockedTiersWords({ unlockedTiers, theme, tier5Unlocked })
        : this.queryWords({
          tier: maxTier !== null && tier === null ? null : tier,
          maxTier,
          theme,
          tier5Unlocked
        });

      const pool = basePool.filter((w) => !excluded.has(w.id));
      const duePool = cryptoShuffle(pool.filter((w) => dueSet.has(w.id)));
      const brandNewPool = cryptoShuffle(pool.filter((w) => !dueSet.has(w.id) && !known.has(w.id)));
      const remainingPool = cryptoShuffle(pool.filter((w) => !dueSet.has(w.id) && known.has(w.id)));
      return [...duePool, ...brandNewPool, ...remainingPool].slice(0, count);
    }

    getVerbsForTenses({ maxTier = 850, unlockedTiers = null, tier5Unlocked = false } = {}) {
      const verbs = Array.isArray(unlockedTiers) && unlockedTiers.length > 0
        ? this.getUnlockedTiersWords({ unlockedTiers, pos: 'verb', tier5Unlocked })
        : this.queryWords({ maxTier, pos: 'verb', tier5Unlocked });
      return cryptoShuffle(verbs);
    }

    getStage3VerbPromptData(verbOrId, opts = {}) {
      const verb = typeof verbOrId === 'string' ? this.getWordById(verbOrId) : verbOrId;
      const pool = Array.isArray(opts)
        ? opts
        : (opts && Array.isArray(opts.verbPool) ? opts.verbPool : Array.from(this.wordsMap.values()));
      return getStage3VerbPromptData(verb, {
        verbPool: pool,
        tier5Unlocked: Boolean(opts && opts.tier5Unlocked)
      });
    }

    getDatabaseStats({ tier5Unlocked = false } = {}) {
      const byTier = { 450: 0, 600: 0, 750: 0, 850: 0, 900: 0 };
      const byPos = {};
      for (const p of VALID_POS) byPos[p] = 0;
      let visibleCount = 0;

      for (const w of this.wordsMap.values()) {
        byTier[w.scoreTier] = (byTier[w.scoreTier] || 0) + 1;
        byPos[w.pos] = (byPos[w.pos] || 0) + 1;
        if (tier5Unlocked || w.scoreTier < 900) visibleCount++;
      }

      return {
        totalWords: this.wordsMap.size,
        visibleCount,
        targetTotalWords: TARGET_TOTAL_WORDS,
        goalPercent: Number(((this.wordsMap.size / TARGET_TOTAL_WORDS) * 100).toFixed(2)),
        byTier,
        tierTargets: TIER_TARGETS,
        cefrStandards: CEFR_TIER_STANDARDS,
        byPos,
        posLabelsZh: POS_LABELS_ZH,
        packs: Array.from(this.packsMap.values()),
        lastInitSummary: this.lastInitSummary,
        packStatuses: this.getPackStatusList()
      };
    }
  }

  const vocabDB = new VocabDatabase();

  function getThematicNewWords(opts = {}) {
    return vocabDB.getThematicNewWords(opts);
  }

  const exported = {
    DB_NAME,
    TARGET_TOTAL_WORDS,
    TIER_TARGETS,
    CEFR_TIER_STANDARDS,
    VALID_POS,
    POS_LABELS_ZH,
    THEME_GROUPS,
    SHARD_URLS,
    MANIFEST_URL,
    getPosLabelZh,
    resolveWordTheme,
    cryptoShuffle,
    validateWordRecord,
    getStage3VerbPromptData,
    getThematicNewWords,
    VocabDatabase,
    vocabDB
  };

  global.LangugooVocabDB = exported;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
