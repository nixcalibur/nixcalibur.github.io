const SFX_STORAGE_KEY = 'mc_sfx_enabled';

function readInitialSfxState(): boolean {
  try {
    return typeof sessionStorage !== 'undefined' && sessionStorage.getItem(SFX_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

let sfxEnabled = readInitialSfxState();
let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let paperNoiseBuffer: AudioBuffer | null = null;

function getAudioCtx(): AudioContext | null {
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
    // Pre-build short noise buffer for authentic woody/stone click transient
    const length = Math.floor(audioCtx.sampleRate * 0.04);
    noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.25));
    }

    // Pre-build longer soft white-noise buffer for papery book slide & page flutter
    const paperLen = Math.floor(audioCtx.sampleRate * 0.14);
    paperNoiseBuffer = audioCtx.createBuffer(1, paperLen, audioCtx.sampleRate);
    const paperData = paperNoiseBuffer.getChannelData(0);
    for (let i = 0; i < paperLen; i++) {
      paperData[i] = Math.random() * 2 - 1;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function isSfxEnabled(): boolean {
  return sfxEnabled;
}

export function setSfxEnabled(enabled: boolean): boolean {
  sfxEnabled = enabled;
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(SFX_STORAGE_KEY, String(enabled));
    }
  } catch {
    // Ignore storage errors
  }
  if (sfxEnabled) {
    playMcClick();
  }
  return sfxEnabled;
}

export function toggleSfxEnabled(): boolean {
  return setSfxEnabled(!sfxEnabled);
}

/** Authentic short (~28ms) Minecraft ui.button.click */
export function playMcClick(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1450, now);
      filter.Q.setValueAtTime(2.2, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.32, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.03);
    }

    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.024);

    oGain.gain.setValueAtTime(0.18, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);

    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.028);
  } catch {
    // Ignore audio errors when blocked by browser policy
  }
}

/** Subtle soft UI hover tick (~14ms) */
export function playMcHover(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.014);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.016);
  } catch {
    // Ignore audio errors
  }
}

/** Soft papery brush + subtle wood slide when hovering a tome on the bookshelf (~45ms) */
export function playMcBookHover(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (paperNoiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = paperNoiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(850, now);
      filter.frequency.exponentialRampToValueAtTime(1550, now + 0.042);
      filter.Q.setValueAtTime(1.4, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.09, now + 0.012);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.048);
    }

    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(230, now);
    osc.frequency.exponentialRampToValueAtTime(170, now + 0.032);

    oGain.gain.setValueAtTime(0.035, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.038);
  } catch {
    // Ignore audio errors
  }
}

/** Hollow oak cubby thump + leather book pull-out slide (chiseled_bookshelf.pickup, ~110ms) */
export function playMcBookSelect(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Low hollow oak thump
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(185, now);
    osc.frequency.exponentialRampToValueAtTime(82, now + 0.062);

    oGain.gain.setValueAtTime(0.2, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.068);

    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.072);

    // Staggered leather/paper pull-out slide
    if (paperNoiseBuffer) {
      const slide1 = ctx.createBufferSource();
      slide1.buffer = paperNoiseBuffer;
      const f1 = ctx.createBiquadFilter();
      f1.type = 'bandpass';
      f1.frequency.setValueAtTime(700, now);
      f1.frequency.exponentialRampToValueAtTime(1400, now + 0.075);
      f1.Q.setValueAtTime(1.5, now);

      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(0.001, now);
      g1.gain.linearRampToValueAtTime(0.18, now + 0.015);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

      slide1.connect(f1);
      f1.connect(g1);
      g1.connect(ctx.destination);
      slide1.start(now);
      slide1.stop(now + 0.09);

      const slide2 = ctx.createBufferSource();
      slide2.buffer = paperNoiseBuffer;
      const f2 = ctx.createBiquadFilter();
      f2.type = 'bandpass';
      f2.frequency.setValueAtTime(1300, now + 0.025);
      f2.frequency.exponentialRampToValueAtTime(2400, now + 0.1);
      f2.Q.setValueAtTime(1.8, now + 0.025);

      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.001, now + 0.025);
      g2.gain.linearRampToValueAtTime(0.12, now + 0.045);
      g2.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      slide2.connect(f2);
      f2.connect(g2);
      g2.connect(ctx.destination);
      slide2.start(now + 0.025);
      slide2.stop(now + 0.115);
    }
  } catch {
    // Ignore audio errors
  }
}

/** Crisp parchment page-turn flutter (item.book.page_turn, ~95ms) */
export function playMcPageFlip(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (paperNoiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = paperNoiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(3100, now + 0.045);
      filter.frequency.exponentialRampToValueAtTime(1600, now + 0.092);
      filter.Q.setValueAtTime(1.1, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.24, now + 0.02);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.094);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.1);
    }
  } catch {
    // Ignore audio errors
  }
}

/** Ascending 3-note Minecraft XP-style chime on puzzle solve / win (~220ms) */
export function playMcSuccess(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.12);
    });
  } catch {
    // Ignore audio errors
  }
}

/** Short low note-block thud on conflict / wrong deduction / goat reveal (~90ms) */
export function playMcError(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.085);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  } catch {
    // Ignore audio errors
  }
}

/** Crisp two-tone wooden chess piece placement clack (~45ms) */
export function playMcChessMove(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.038);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.044);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.048);
  } catch {
    // Ignore audio errors
  }
}

/** Dual-tone warning klaxon sweep for Tactical Nuke / Anarchy Override (~360ms) */
export function playMcSiren(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.linearRampToValueAtTime(840, now + 0.16);
    osc.frequency.linearRampToValueAtTime(460, now + 0.34);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  } catch {
    // Ignore audio errors
  }
}

/** Low-pass noise burst + sub-bass drop for ICBM / Godzilla impact (~420ms) */
export function playMcExplosion(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const len = Math.floor(ctx.sampleRate * 0.42);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.32));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, now);
    filter.frequency.exponentialRampToValueAtTime(95, now + 0.4);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.38, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.43);

    const sub = ctx.createOscillator();
    const sGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(115, now);
    sub.frequency.exponentialRampToValueAtTime(36, now + 0.35);
    sGain.gain.setValueAtTime(0.3, now);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    sub.connect(sGain);
    sGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 0.38);
  } catch {
    // Ignore audio errors
  }
}

/** High-energy laser / beam sweep for Charizard, Domain Expansion & Exodia (~380ms) */
export function playMcLaser(): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1280, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.36);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.39);
  } catch {
    // Ignore audio errors
  }
}
