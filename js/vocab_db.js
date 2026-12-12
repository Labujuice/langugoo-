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
  const VALID_POS = ['noun', 'verb', 'adj', 'adv'];
  const SHARD_URLS = [
    'data/shards/shard_450_daily.json',
    'data/shards/shard_600_life.json',
    'data/shards/shard_750_world.json',
    'data/shards/shard_850_master.json'
  ];
  const MANIFEST_URL = 'data/shards/manifest.json';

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

    return { valid: errors.length === 0, errors };
  }

  function getStage3VerbPromptData(verbRecord) {
    if (!verbRecord || verbRecord.pos !== 'verb') {
      return null;
    }
    const hasValidObjects = Array.isArray(verbRecord.objects) && verbRecord.objects.length > 0;
    const objects = hasValidObjects
      ? verbRecord.objects.filter((o) => typeof o === 'string' && o.trim())
      : ['happily', 'with good friends', 'every day'];
    return {
      verb: verbRecord,
      forms: verbRecord.forms,
      objects: objects.length > 0 ? objects : ['happily', 'with good friends', 'every day']
    };
  }

  class VocabDatabase {
    constructor() {
      this.db = null;
      this.wordsMap = new Map();
      this.packsMap = new Map();
      this.readyPromise = null;
    }

    async init(seedPacks = [], shardUrls = []) {
      if (this.readyPromise) return this.readyPromise;
      this.readyPromise = this._doInit(seedPacks, shardUrls);
      return this.readyPromise;
    }

    _canFetchRelativeUrl() {
      if (typeof fetch !== 'function') return false;
      if (typeof global.location === 'object' && global.location) {
        if (global.location.protocol === 'file:') return false;
        return true;
      }
      return false;
    }

    async _fetchShardPacks(shardUrls) {
      if (!shardUrls || (Array.isArray(shardUrls) && shardUrls.length === 0)) return [];
      if (!this._canFetchRelativeUrl()) return [];

      let urls = Array.isArray(shardUrls) ? shardUrls.slice() : [shardUrls];
      if (urls.length === 1 && typeof urls[0] === 'string' && urls[0].endsWith('manifest.json')) {
        try {
          const manifestRes = await fetch(urls[0]);
          if (manifestRes && manifestRes.ok) {
            const manifest = await manifestRes.json();
            if (manifest && Array.isArray(manifest.shards)) {
              urls = manifest.shards.map((s) => (typeof s === 'string' ? s : s.url || s.path)).filter(Boolean);
            }
          }
        } catch (err) {
          console.warn('[VocabDB] Shard manifest fetch skipped:', err);
          return [];
        }
      }

      const settled = await Promise.allSettled(
        urls.map(async (url) => {
          const res = await fetch(url);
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

    async _doInit(seedPacks, shardUrls = []) {
      // Load built-in seed packs into fast synchronous mirror immediately
      for (const pack of seedPacks) {
        this._ingestPackInMemory(pack, { source: 'builtin' });
      }

      // Fetch modular shards in browser HTTP/HTTPS mode without breaking file:// or Node
      const shardPacks = await this._fetchShardPacks(shardUrls);
      for (const pack of shardPacks) {
        this._ingestPackInMemory(pack, { source: 'shard' });
      }

      if (typeof indexedDB === 'undefined') {
        return { mode: 'memory-only', totalWords: this.wordsMap.size, shardsLoaded: shardPacks.length };
      }

      try {
        this.db = await this._openIndexedDB();
        // Persist builtin seed packs + fetched shards + restore previously imported user packs from IDB
        await this._syncFromAndToIDB(seedPacks, shardPacks);
        return { mode: 'indexeddb', totalWords: this.wordsMap.size, shardsLoaded: shardPacks.length };
      } catch (err) {
        console.warn('[VocabDB] IndexedDB unavailable, falling back to memory mirror:', err);
        return { mode: 'memory-fallback', totalWords: this.wordsMap.size, shardsLoaded: shardPacks.length };
      }
    }

    _openIndexedDB() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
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
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async _syncFromAndToIDB(seedPacks, shardPacks = []) {
      if (!this.db) return;

      // First read any existing custom packs & cached shards from IndexedDB
      const existingPacks = await this._getAllFromStore('packs');
      const existingWords = await this._getAllFromStore('words');

      for (const p of existingPacks) {
        this.packsMap.set(p.packId, p);
      }
      for (const w of existingWords) {
        if (validateWordRecord(w).valid) {
          this.wordsMap.set(w.id, w);
        }
      }

      // Upsert built-in seed packs, fetched shards & meta goal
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

      const persistList = [
        ...seedPacks.map((pack) => ({ pack, source: 'builtin' })),
        ...shardPacks.map((pack) => ({ pack, source: 'shard' }))
      ];

      for (const { pack, source } of persistList) {
        const meta = {
          packId: pack.packId,
          title: pack.title,
          tier: pack.tier,
          version: pack.version || '1.0.0',
          source,
          wordCount: pack.words.length,
          installedAt: new Date().toISOString()
        };
        packStore.put(meta);
        this.packsMap.set(meta.packId, meta);
        for (const w of pack.words) {
          if (validateWordRecord(w).valid) {
            const rec = { ...w, packId: pack.packId };
            wordStore.put(rec);
            this.wordsMap.set(rec.id, rec);
          }
        }
      }

      await new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }

    async loadShards(shardUrls = SHARD_URLS) {
      const shardPacks = await this._fetchShardPacks(shardUrls);
      let added = 0;
      let updated = 0;

      for (const pack of shardPacks) {
        const res = this._ingestPackInMemory(pack, { source: 'shard' });
        added += res.added;
        updated += res.updated;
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

      for (const rawWord of pack.words) {
        const check = validateWordRecord(rawWord);
        if (!check.valid) {
          invalid.push({ id: rawWord && rawWord.id, errors: check.errors });
          continue;
        }
        const rec = { ...rawWord, packId };
        if (this.wordsMap.has(rec.id)) updated++;
        else added++;
        this.wordsMap.set(rec.id, rec);
      }

      const meta = {
        packId,
        title: pack.title || packId,
        tier: pack.tier || 'mixed',
        version: pack.version || '1.0.0',
        source: opts.source || 'imported',
        wordCount: pack.words.length - invalid.length,
        installedAt: new Date().toISOString()
      };
      this.packsMap.set(packId, meta);

      return { packId, added, updated, invalid };
    }

    async importWordPack(packJson) {
      const pack = typeof packJson === 'string' ? JSON.parse(packJson) : packJson;
      const summary = this._ingestPackInMemory(pack, { source: 'imported' });

      if (this.db) {
        const tx = this.db.transaction(['words', 'packs'], 'readwrite');
        const wordStore = tx.objectStore('words');
        const packStore = tx.objectStore('packs');
        packStore.put(this.packsMap.get(summary.packId));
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
        if (q) {
          const hay = `${w.word} ${w.meaningZh} ${w.exampleEn} ${w.exampleZh} ${(w.tags || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) continue;
        }
        results.push(w);
      }
      return results;
    }

    getUnlockedTiersWords({
      unlockedTiers = [450],
      pos = null,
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
        if (q) {
          const hay = `${w.word} ${w.meaningZh} ${w.exampleEn} ${w.exampleZh} ${(w.tags || []).join(' ')}`.toLowerCase();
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
      tier5Unlocked = false
    } = {}) {
      const excluded = new Set(excludeIds);
      const basePool = Array.isArray(unlockedTiers) && unlockedTiers.length > 0
        ? this.getUnlockedTiersWords({ unlockedTiers, pos, tier5Unlocked })
        : this.queryWords({
          tier: maxTier !== null ? null : tier,
          maxTier,
          pos,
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

    getVerbsForTenses({ maxTier = 850, unlockedTiers = null, tier5Unlocked = false } = {}) {
      const verbs = Array.isArray(unlockedTiers) && unlockedTiers.length > 0
        ? this.getUnlockedTiersWords({ unlockedTiers, pos: 'verb', tier5Unlocked })
        : this.queryWords({ maxTier, pos: 'verb', tier5Unlocked });
      return cryptoShuffle(verbs);
    }

    getStage3VerbPromptData(verbOrId) {
      const verb = typeof verbOrId === 'string' ? this.getWordById(verbOrId) : verbOrId;
      return getStage3VerbPromptData(verb);
    }

    getDatabaseStats({ tier5Unlocked = false } = {}) {
      const byTier = { 450: 0, 600: 0, 750: 0, 850: 0, 900: 0 };
      const byPos = { noun: 0, verb: 0, adj: 0, adv: 0 };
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
        byPos,
        packs: Array.from(this.packsMap.values())
      };
    }
  }

  const vocabDB = new VocabDatabase();

  const exported = {
    DB_NAME,
    TARGET_TOTAL_WORDS,
    TIER_TARGETS,
    VALID_POS,
    SHARD_URLS,
    MANIFEST_URL,
    cryptoShuffle,
    validateWordRecord,
    getStage3VerbPromptData,
    VocabDatabase,
    vocabDB
  };

  global.LangugooVocabDB = exported;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
