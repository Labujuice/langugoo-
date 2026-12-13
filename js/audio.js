(function (global) {
  'use strict';

  /**
   * Pluggable TTS Provider Interface (ITTSProvider)
   * Any TTS implementation (WebSpeech, Static MP3, Cloud LLM-TTS + IndexedDB cache)
   * implements: name, isSupported(), speak(text, opts), stop()
   */
  class ITTSProvider {
    get name() {
      return 'ITTSProvider';
    }
    isSupported() {
      return false;
    }
    speak(_text, _opts = {}) {
      return Promise.resolve(false);
    }
    stop() {}
  }

  class WebSpeechProvider extends ITTSProvider {
    get name() {
      return 'WebSpeechProvider';
    }
    isSupported() {
      return typeof global.speechSynthesis !== 'undefined' && typeof global.SpeechSynthesisUtterance !== 'undefined';
    }
    speak(text, opts = {}) {
      if (!this.isSupported() || !text) return Promise.resolve(false);
      return new Promise((resolve) => {
        try {
          global.speechSynthesis.cancel();
          const utt = new global.SpeechSynthesisUtterance(String(text));
          utt.lang = opts.lang || 'en-US';
          utt.rate = opts.rate || 0.9;
          utt.pitch = opts.pitch || 1.05;

          const voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
          if (voices.length) {
            const preferred =
              voices.find((v) => opts.voiceURI && v.voiceURI === opts.voiceURI) ||
              voices.find((v) => /en[-_]US/i.test(v.lang) && /natural|google|samantha|aria/i.test(v.name)) ||
              voices.find((v) => /en[-_]US/i.test(v.lang)) ||
              voices.find((v) => /^en/i.test(v.lang));
            if (preferred) utt.voice = preferred;
          }

          let settled = false;
          const finish = (ok) => {
            if (!settled) {
              settled = true;
              resolve(ok);
            }
          };
          utt.onend = () => finish(true);
          utt.onerror = () => finish(false);
          global.speechSynthesis.speak(utt);
          setTimeout(() => finish(true), 4000);
        } catch (_err) {
          resolve(false);
        }
      });
    }
    stop() {
      if (this.isSupported()) {
        try {
          global.speechSynthesis.cancel();
        } catch (_err) {}
      }
    }
  }

  /**
   * Extension slot stub for future Static .mp3 / Cloud LLM-TTS + IndexedDB cache
   */
  class CachedCloudTTSProvider extends ITTSProvider {
    constructor(options = {}) {
      super();
      this.endpoint = options.endpoint || '';
      this.cacheDbName = options.cacheDbName || 'langugoo_tts_audio_cache';
    }
    get name() {
      return 'CachedCloudTTSProvider';
    }
    isSupported() {
      try {
        return Boolean(this.endpoint) && typeof indexedDB !== 'undefined';
      } catch (_err) {
        return false;
      }
    }
  }

  class TTSManager {
    constructor() {
      this.providers = new Map();
      this.activeProvider = null;
      this.rate = 0.9;
      this.register(new WebSpeechProvider(), true);
      this.register(new CachedCloudTTSProvider(), false);
    }

    register(provider, setActive = false) {
      this.providers.set(provider.name, provider);
      if (setActive || !this.activeProvider) {
        this.activeProvider = provider;
      }
    }

    use(providerName) {
      const p = this.providers.get(providerName);
      if (p) this.activeProvider = p;
      return this.activeProvider;
    }

    setRate(rate) {
      this.rate = Math.max(0.6, Math.min(1.3, Number(rate) || 0.9));
    }

    speak(text, opts = {}) {
      if (!this.activeProvider) return Promise.resolve(false);
      return this.activeProvider.speak(text, {
        rate: this.rate,
        lang: 'en-US',
        ...opts
      });
    }

    speakPhonicsOrSlow(word, opts = {}) {
      if (!word) return Promise.resolve(false);
      return this.speak(String(word), {
        lang: 'en-US',
        ...opts,
        rate: opts.rate || 0.72
      });
    }

    stop() {
      if (this.activeProvider) this.activeProvider.stop();
    }
  }

  /**
   * Pure Web Audio API Synthesizer: cheerful kids music-box / xylophone BGM + SFX
   * Zero external MP3 dependencies.
   */
  class AudioSynth {
    constructor() {
      this.ctx = null;
      this.bgmEnabled = true;
      this.sfxEnabled = true;
      this.trackIndex = 0;
      this.bgmTimer = null;
      this.stepIndex = 0;

      // Track 0: Gentle C-major music-box bounce (frequencies in Hz)
      this.tracks = [
        {
          name: '起司八音盒 Meadow',
          tempoMs: 360,
          wave: 'sine',
          notes: [
            523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 0,
            587.33, 698.46, 880.0, 698.46, 783.99, 659.25, 587.33, 0,
            523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 523.25,
            587.33, 659.25, 523.25, 392.0, 523.25, 0, 523.25, 0
          ]
        },
        {
          name: '木琴大遊行 Xylophone',
          tempoMs: 300,
          wave: 'triangle',
          notes: [
            392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 587.33,
            523.25, 659.25, 783.99, 659.25, 587.33, 0, 587.33, 0,
            392.0, 587.33, 783.99, 880.0, 783.99, 659.25, 587.33, 493.88,
            523.25, 587.33, 659.25, 783.99, 783.99, 0, 392.0, 0
          ]
        }
      ];
    }

    ensureContext() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      }
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
        return this.ctx;
      } catch (_err) {
        return null;
      }
    }

    playTone(freq, durationSec = 0.16, { type = 'sine', volume = 0.08, slideTo = null, delay = 0 } = {}) {
      const ctx = this.ensureContext();
      if (!ctx || !freq) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + durationSec);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.02);
    }

    startBgm() {
      this.stopBgm();
      if (!this.bgmEnabled) return;
      const track = this.tracks[this.trackIndex % this.tracks.length];
      this.bgmTimer = setInterval(() => {
        if (!this.bgmEnabled || !this.ctx || this.ctx.state !== 'running') return;
        const note = track.notes[this.stepIndex % track.notes.length];
        this.stepIndex = (this.stepIndex + 1) % track.notes.length;
        if (note > 0) {
          this.playTone(note, 0.24, { type: track.wave, volume: 0.024 });
        }
      }, track.tempoMs);
    }

    stopBgm() {
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
    }

    setBgmEnabled(enabled) {
      this.bgmEnabled = Boolean(enabled);
      if (this.bgmEnabled) {
        this.ensureContext();
        this.startBgm();
      } else {
        this.stopBgm();
      }
    }

    switchTrack() {
      this.trackIndex = (this.trackIndex + 1) % this.tracks.length;
      this.stepIndex = 0;
      if (this.bgmEnabled) this.startBgm();
      return this.tracks[this.trackIndex];
    }

    getCurrentTrack() {
      return this.tracks[this.trackIndex % this.tracks.length];
    }

    setSfxEnabled(enabled) {
      this.sfxEnabled = Boolean(enabled);
    }

    playClick() {
      if (!this.sfxEnabled) return;
      this.playTone(620, 0.06, { type: 'triangle', volume: 0.06, slideTo: 760 });
    }

    playCoin() {
      if (!this.sfxEnabled) return;
      this.playTone(1046.5, 0.09, { type: 'sine', volume: 0.09 });
      this.playTone(1318.5, 0.18, { type: 'sine', volume: 0.09, delay: 0.07 });
    }

    playFlip() {
      if (!this.sfxEnabled) return;
      this.playTone(320, 0.11, { type: 'sine', volume: 0.05, slideTo: 660 });
    }

    playCorrect() {
      if (!this.sfxEnabled) return;
      [523.25, 659.25, 783.99].forEach((n, idx) => {
        this.playTone(n, 0.15, { type: 'triangle', volume: 0.08, delay: idx * 0.07 });
      });
    }

    playWrong() {
      if (!this.sfxEnabled) return;
      this.playTone(260, 0.16, { type: 'triangle', volume: 0.06, slideTo: 196 });
    }

    playVictory() {
      if (!this.sfxEnabled) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((n, idx) => {
        this.playTone(n, 0.24, { type: 'triangle', volume: 0.09, delay: idx * 0.09 });
      });
    }

    playCombo(level = 1) {
      if (!this.sfxEnabled) return;
      const lv = Math.max(1, Math.min(10, Number(level) || 1));
      const baseFreq = 523.25 * Math.pow(2, (lv - 1) / 12);
      this.playTone(baseFreq, 0.12, { type: 'triangle', volume: 0.075, delay: 0 });
      this.playTone(baseFreq * 1.25, 0.14, { type: 'sine', volume: 0.065, delay: 0.055 });
      this.playTone(baseFreq * 1.5, 0.2, { type: 'triangle', volume: 0.07, delay: 0.11 });
      if (lv >= 5) {
        this.playTone(baseFreq * 2, 0.22, { type: 'sine', volume: 0.06, delay: 0.16 });
      }
    }

    playStarFanfare() {
      if (!this.sfxEnabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      notes.forEach((n, idx) => {
        this.playTone(n, idx === notes.length - 1 ? 0.34 : 0.16, {
          type: 'triangle',
          volume: 0.085,
          delay: idx * 0.075
        });
      });
      this.playTone(1046.5, 0.34, { type: 'sine', volume: 0.06, delay: 0.3 });
    }

    playFreezeShiver() {
      if (!this.sfxEnabled) return;
      for (let i = 0; i < 8; i++) {
        this.playTone(i % 2 === 0 ? 920 : 860, 0.07, {
          type: 'sine',
          volume: 0.06,
          delay: i * 0.065
        });
      }
      this.playTone(680, 0.35, { type: 'sine', volume: 0.05, slideTo: 280, delay: 0.55 });
    }
  }

  /**
   * Kid-safe Speaking Shadowing Recorder using MediaRecorder + <audio> playback.
   * Never throws uncaught exceptions in headless or permission-denied environments.
   */
  class SpeakingRecorder {
    constructor() {
      this.mediaRecorder = null;
      this.stream = null;
      this.chunks = [];
      this.recordings = new Map();
      this.currentKey = null;
      this.recording = false;
      this.activeAudio = null;
    }

    isSupported() {
      try {
        const nav = global.navigator;
        return Boolean(
          nav &&
            nav.mediaDevices &&
            typeof nav.mediaDevices.getUserMedia === 'function' &&
            typeof global.MediaRecorder !== 'undefined'
        );
      } catch (_err) {
        return false;
      }
    }

    isRecording() {
      return Boolean(this.recording);
    }

    hasRecording(key) {
      if (!key) return false;
      return this.recordings.has(String(key));
    }

    _releaseStream() {
      try {
        if (this.stream && typeof this.stream.getTracks === 'function') {
          this.stream.getTracks().forEach((track) => {
            try {
              track.stop();
            } catch (_err) {}
          });
        }
      } catch (_err) {}
      this.stream = null;
    }

    _mapErrorReason(err, fallback = 'error') {
      const name = err && err.name ? String(err.name) : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') return 'permission_denied';
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError') return 'no_microphone';
      if (name === 'NotSupportedError') return 'unsupported';
      if (name === 'NotReadableError' || name === 'TrackStartError') return 'device_busy';
      return name || fallback;
    }

    async start(key = 'default') {
      try {
        if (!this.isSupported()) {
          return { ok: false, reason: 'unsupported' };
        }
        if (this.isRecording()) {
          await this.stop();
        }

        const recKey = String(key || 'default');
        const stream = await global.navigator.mediaDevices.getUserMedia({ audio: true });
        this.stream = stream;
        this.chunks = [];
        this.currentKey = recKey;

        let options;
        if (typeof global.MediaRecorder.isTypeSupported === 'function') {
          const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
          const supported = candidates.find((type) => {
            try {
              return global.MediaRecorder.isTypeSupported(type);
            } catch (_err) {
              return false;
            }
          });
          if (supported) options = { mimeType: supported };
        }

        const recorder = options
          ? new global.MediaRecorder(stream, options)
          : new global.MediaRecorder(stream);

        recorder.ondataavailable = (ev) => {
          if (ev && ev.data && ev.data.size > 0) {
            this.chunks.push(ev.data);
          }
        };
        recorder.onerror = () => {
          this.recording = false;
          this._releaseStream();
        };

        this.mediaRecorder = recorder;
        recorder.start();
        this.recording = true;
        return { ok: true, key: recKey };
      } catch (err) {
        this.recording = false;
        this.mediaRecorder = null;
        this.currentKey = null;
        this.chunks = [];
        this._releaseStream();
        return {
          ok: false,
          reason: this._mapErrorReason(err, 'start_failed'),
          error: err && err.message ? err.message : String(err)
        };
      }
    }

    async stop() {
      try {
        if (!this.mediaRecorder || !this.recording) {
          this.recording = false;
          this._releaseStream();
          return { ok: false, reason: 'not_recording' };
        }

        const recorder = this.mediaRecorder;
        const recKey = this.currentKey || 'default';
        const chunksRef = this.chunks;

        await new Promise((resolve) => {
          let finished = false;
          const done = () => {
            if (!finished) {
              finished = true;
              resolve();
            }
          };

          const prevOnStop = recorder.onstop;
          recorder.onstop = (...args) => {
            if (typeof prevOnStop === 'function') {
              try {
                prevOnStop.apply(recorder, args);
              } catch (_err) {}
            }
            done();
          };

          try {
            if (recorder.state !== 'inactive') {
              recorder.stop();
            } else {
              done();
            }
          } catch (_err) {
            done();
          }

          setTimeout(done, 1500);
        });

        this.recording = false;
        this.mediaRecorder = null;
        this.currentKey = null;
        this.chunks = [];
        this._releaseStream();

        const mimeType = (recorder && recorder.mimeType) || 'audio/webm';
        if (typeof global.Blob === 'undefined' || !global.URL || typeof global.URL.createObjectURL !== 'function') {
          return { ok: false, reason: 'blob_unavailable' };
        }

        const blob = new global.Blob(chunksRef, { type: mimeType });
        const existing = this.recordings.get(recKey);
        if (existing && existing.url && typeof global.URL.revokeObjectURL === 'function') {
          try {
            global.URL.revokeObjectURL(existing.url);
          } catch (_err) {}
        }

        const url = global.URL.createObjectURL(blob);
        this.recordings.set(recKey, {
          url,
          blob,
          mimeType,
          createdAt: Date.now()
        });

        return { ok: true, key: recKey, url, size: blob.size };
      } catch (err) {
        this.recording = false;
        this.mediaRecorder = null;
        this.currentKey = null;
        this.chunks = [];
        this._releaseStream();
        return {
          ok: false,
          reason: this._mapErrorReason(err, 'stop_failed'),
          error: err && err.message ? err.message : String(err)
        };
      }
    }

    stopPlayback() {
      try {
        if (this.activeAudio) {
          if (typeof this.activeAudio.pause === 'function') this.activeAudio.pause();
          this.activeAudio.currentTime = 0;
          this.activeAudio = null;
        }
      } catch (_err) {
        this.activeAudio = null;
      }
    }

    async play(key = 'default') {
      try {
        const recKey = String(key || 'default');
        const rec = this.recordings.get(recKey);
        if (!rec || !rec.url) {
          return { ok: false, reason: 'no_recording' };
        }

        this.stopPlayback();

        let audio = null;
        if (typeof global.Audio === 'function') {
          audio = new global.Audio(rec.url);
        } else if (global.document && typeof global.document.createElement === 'function') {
          audio = global.document.createElement('audio');
          audio.src = rec.url;
        }

        if (!audio || typeof audio.play !== 'function') {
          return { ok: false, reason: 'audio_playback_unsupported' };
        }

        this.activeAudio = audio;
        const res = audio.play();
        if (res && typeof res.then === 'function') {
          await res;
        }
        return { ok: true, key: recKey };
      } catch (err) {
        return {
          ok: false,
          reason: this._mapErrorReason(err, 'playback_failed'),
          error: err && err.message ? err.message : String(err)
        };
      }
    }

    clearRecording(key) {
      const recKey = String(key || '');
      const rec = this.recordings.get(recKey);
      if (!rec) return false;
      if (rec.url && global.URL && typeof global.URL.revokeObjectURL === 'function') {
        try {
          global.URL.revokeObjectURL(rec.url);
        } catch (_err) {}
      }
      this.recordings.delete(recKey);
      return true;
    }
  }

  const ttsManager = new TTSManager();
  const audioSynth = new AudioSynth();
  const speakingRecorder = new SpeakingRecorder();

  const exported = {
    ITTSProvider,
    WebSpeechProvider,
    CachedCloudTTSProvider,
    TTSManager,
    AudioSynth,
    SpeakingRecorder,
    ttsManager,
    audioSynth,
    speakingRecorder
  };

  global.LangugooAudio = exported;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
