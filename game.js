(() => {
  'use strict';

  // ==================== CONSTANTS ====================
  const WORLD_W = 1600;
  const WORLD_H = 1000;
  const PLAYER_RADIUS = 16;
  const TEAM_ALFA = 'alfa';
  const TEAM_OMEGA = 'omega';
  const WIN_ROUNDS = 5;
  const BUY_TIME = 7;
  const ROUND_TIME = 90;
  const DM_TIME = 180;
  const TEAM_SIZE = 4;

  const COLORS = {
    alfa: '#00f0ff',
    alfaDark: '#007799',
    omega: '#ff2a6d',
    omegaDark: '#99123f',
    amber: '#ffb800',
    lime: '#39ff14',
    white: '#f4faff',
    bg: '#060812',
    floor: '#0a0e1d',
    grid: 'rgba(0, 240, 255, 0.055)',
    wallFill: '#111830',
    wallTop: '#172242',
    crateFill: '#241b16',
    crateEdge: '#ff9d2e',
  };

  // ==================== WEAPONS ====================
  const WEAPONS = {
    usp: {
      id: 'usp',
      slot: 0,
      name: 'USP-N',
      tag: 'TO‘PPONCHA',
      desc: 'Aniq yarim-avtomat, boshga xavfli.',
      price: 0,
      dmg: 26,
      hsMult: 2.6,
      fireRate: 0.21,
      auto: false,
      mag: 12,
      reserve: 48,
      reload: 1.25,
      spread: 0.018,
      moveSpread: 0.032,
      bloom: 0.014,
      maxSpread: 0.1,
      speed: 1950,
      range: 920,
      moveFactor: 1.0,
      kick: 2.5,
      tracerColor: '#7cf7ff',
      len: 17,
      bars: { dmg: 45, rate: 55, acc: 82 },
    },
    mp9: {
      id: 'mp9',
      slot: 1,
      name: 'MP9-NEON',
      tag: 'PP / SMG',
      desc: 'Juda tez otish, yugurishda qulay.',
      price: 1250,
      dmg: 19,
      hsMult: 2.1,
      fireRate: 0.072,
      auto: true,
      mag: 30,
      reserve: 120,
      reload: 1.55,
      spread: 0.036,
      moveSpread: 0.042,
      bloom: 0.008,
      maxSpread: 0.15,
      speed: 1780,
      range: 760,
      moveFactor: 0.98,
      kick: 1.9,
      tracerColor: '#00f0ff',
      len: 21,
      bars: { dmg: 38, rate: 96, acc: 56 },
    },
    ak47: {
      id: 'ak47',
      slot: 1,
      name: 'AK-47X',
      tag: 'AVTOMAT',
      desc: 'Kuchli zarba, klassik boshga otish.',
      price: 2700,
      dmg: 36,
      hsMult: 2.9,
      fireRate: 0.105,
      auto: true,
      mag: 30,
      reserve: 90,
      reload: 1.9,
      spread: 0.014,
      moveSpread: 0.068,
      bloom: 0.016,
      maxSpread: 0.17,
      speed: 2200,
      range: 1120,
      moveFactor: 0.88,
      kick: 4.2,
      tracerColor: '#ffbe3d',
      len: 27,
      bars: { dmg: 80, rate: 72, acc: 76 },
    },
    awp: {
      id: 'awp',
      slot: 1,
      name: 'AWP-CYBER',
      tag: 'SNAYPER',
      desc: 'Lazer nishon, bir o‘qda yo‘q qiladi.',
      price: 4750,
      dmg: 118,
      hsMult: 2.0,
      fireRate: 1.08,
      auto: false,
      mag: 5,
      reserve: 20,
      reload: 2.35,
      spread: 0.002,
      moveSpread: 0.11,
      bloom: 0.06,
      maxSpread: 0.14,
      speed: 3200,
      range: 1650,
      moveFactor: 0.78,
      kick: 11.5,
      tracerColor: '#ff2a6d',
      pierce: true,
      laser: true,
      len: 35,
      bars: { dmg: 100, rate: 20, acc: 100 },
    },
  };

  const BUY_ITEMS = [
    { key: '1', type: 'weapon', id: 'mp9', cat: 'PP / SMG', name: 'MP9-NEON', desc: 'Tez otar, yaqin jang uchun.', price: 1250, bars: WEAPONS.mp9.bars },
    { key: '2', type: 'weapon', id: 'ak47', cat: 'AVTOMAT', name: 'AK-47X', desc: 'Kuchli va ishonchli asosiy qurol.', price: 2700, bars: WEAPONS.ak47.bars },
    { key: '3', type: 'weapon', id: 'awp', cat: 'SNAYPER', name: 'AWP-CYBER', desc: 'Bir o‘q — bir nishon. Lazer nishon.', price: 4750, bars: WEAPONS.awp.bars },
    { key: '4', type: 'armor', id: 'kevlar', cat: 'HIMOYA', name: 'KEVLAR + SHLEM', desc: '100 zirh, zarar 50% kamayadi.', price: 650, bars: null },
    { key: '5', type: 'grenade', id: 'he', cat: 'GRANATA', name: 'HE GRANATA (G)', desc: 'Portlovchi neon granata (max 2).', price: 300, bars: null },
    { key: '6', type: 'grenade', id: 'flash', cat: 'GRANATA', name: 'FLESH (F)', desc: 'Raqibni vaqtincha ko‘r qiladi.', price: 200, bars: null },
    { key: '7', type: 'med', id: 'medkit', cat: 'TIBBIYOT', name: 'APTECHKA', desc: 'Tezda +45 jon tiklaydi.', price: 400, bars: null },
  ];

  const DIFF_CONFIG = {
    easy: { aimErr: 0.24, react: 0.52, fireDelay: 1.35, speed: 150, hpScale: 0.85 },
    medium: { aimErr: 0.13, react: 0.34, fireDelay: 1.0, speed: 175, hpScale: 1.0 },
    hard: { aimErr: 0.065, react: 0.2, fireDelay: 0.78, speed: 195, hpScale: 1.1 },
  };

  // ==================== MAP LAYOUT (Dust2-inspired Neon Arena) ====================
  const OBSTACLES = [
    // Outer walls
    { x: 0, y: 0, w: WORLD_W, h: 28, kind: 'wall' },
    { x: 0, y: WORLD_H - 28, w: WORLD_W, h: 28, kind: 'wall' },
    { x: 0, y: 0, w: 28, h: WORLD_H, kind: 'wall' },
    { x: WORLD_W - 28, y: 0, w: 28, h: WORLD_H, kind: 'wall' },

    // Spawn shields
    { x: 215, y: 420, w: 34, h: 160, kind: 'wall' },
    { x: 1351, y: 420, w: 34, h: 160, kind: 'wall' },

    // Upper lane dividers (A lane <-> Mid)
    { x: 265, y: 260, w: 225, h: 46, kind: 'wall' },
    { x: 620, y: 248, w: 108, h: 104, kind: 'wall' },
    { x: 872, y: 248, w: 108, h: 104, kind: 'wall' },
    { x: 1110, y: 260, w: 225, h: 46, kind: 'wall' },

    // Lower lane dividers (B lane <-> Mid)
    { x: 265, y: 694, w: 225, h: 46, kind: 'wall' },
    { x: 620, y: 648, w: 108, h: 104, kind: 'wall' },
    { x: 872, y: 648, w: 108, h: 104, kind: 'wall' },
    { x: 1110, y: 694, w: 225, h: 46, kind: 'wall' },

    // Mid tactical cover
    { x: 766, y: 466, w: 68, h: 68, kind: 'pillar' },
    { x: 430, y: 440, w: 54, h: 120, kind: 'crate' },
    { x: 1116, y: 440, w: 54, h: 120, kind: 'crate' },

    // A site cover crates
    { x: 768, y: 124, w: 64, h: 56, kind: 'crate' },
    { x: 526, y: 102, w: 48, h: 70, kind: 'crate' },
    { x: 1026, y: 102, w: 48, h: 70, kind: 'crate' },

    // B site cover crates
    { x: 768, y: 820, w: 64, h: 56, kind: 'crate' },
    { x: 526, y: 828, w: 48, h: 70, kind: 'crate' },
    { x: 1026, y: 828, w: 48, h: 70, kind: 'crate' },
  ];

  const SITE_ZONES = [
    { x: 690, y: 58, w: 220, h: 162, label: 'A', color: 'rgba(0, 240, 255, 0.08)', stroke: 'rgba(0, 240, 255, 0.35)' },
    { x: 690, y: 780, w: 220, h: 162, label: 'B', color: 'rgba(255, 42, 109, 0.08)', stroke: 'rgba(255, 42, 109, 0.35)' },
    { x: 710, y: 410, w: 180, h: 180, label: 'MID', color: 'rgba(255, 184, 0, 0.04)', stroke: 'rgba(255, 184, 0, 0.22)' },
  ];

  // Waypoint graph for smooth AI lane navigation (verified obstacle-free & symmetric)
  const WAYPOINTS = [
    { id: 0,  x: 118,  y: 500, n: [18, 19] },         // ALFA spawn
    { id: 1,  x: 185,  y: 195, n: [18, 2] },          // A West
    { id: 2,  x: 555,  y: 210, n: [1, 3, 4] },        // A Left
    { id: 3,  x: 800,  y: 212, n: [2, 6, 10] },       // A Site
    { id: 4,  x: 555,  y: 385, n: [18, 2, 5, 6, 25] },// Mid West Upper
    { id: 5,  x: 555,  y: 500, n: [4, 20] },          // Mid West Center
    { id: 6,  x: 800,  y: 392, n: [3, 4, 21] },       // Mid North
    { id: 7,  x: 185,  y: 805, n: [19, 8] },          // B West
    { id: 8,  x: 555,  y: 790, n: [7, 11, 20] },      // B Left
    { id: 9,  x: 1045, y: 500, n: [21, 22] },         // Mid East Center
    { id: 10, x: 1045, y: 210, n: [3, 13, 21] },      // A Right
    { id: 11, x: 800,  y: 788, n: [8, 12, 15] },      // B Site
    { id: 12, x: 800,  y: 608, n: [11, 20, 22] },     // Mid South
    { id: 13, x: 1415, y: 195, n: [10, 23] },         // A East
    { id: 14, x: 1255, y: 380, n: [21, 23] },         // East Upper connector
    { id: 15, x: 1045, y: 790, n: [11, 17, 22] },     // B Right
    { id: 16, x: 1482, y: 500, n: [23, 24] },         // OMEGA spawn
    { id: 17, x: 1415, y: 805, n: [15, 24] },         // B East
    { id: 18, x: 185,  y: 355, n: [0, 1, 4, 25] },    // ALFA top gap
    { id: 19, x: 185,  y: 645, n: [0, 7, 20, 26] },   // ALFA bot gap
    { id: 20, x: 555,  y: 615, n: [19, 8, 5, 12, 26] },// Mid West Lower
    { id: 21, x: 1045, y: 385, n: [6, 10, 9, 14] },   // Mid East Upper
    { id: 22, x: 1045, y: 615, n: [12, 9, 15, 24] },  // Mid East Lower
    { id: 23, x: 1415, y: 355, n: [16, 13, 14] },     // OMEGA top gap
    { id: 24, x: 1415, y: 645, n: [16, 17, 22] },     // OMEGA bot gap
    { id: 25, x: 345,  y: 355, n: [18, 4] },          // West Upper connector
    { id: 26, x: 345,  y: 645, n: [19, 20] },         // West Lower connector
  ];

  const ALFA_SPAWNS = [
    { x: 108, y: 420 }, { x: 108, y: 500 }, { x: 108, y: 580 }, { x: 155, y: 460 },
  ];
  const OMEGA_SPAWNS = [
    { x: 1492, y: 420 }, { x: 1492, y: 500 }, { x: 1492, y: 580 }, { x: 1445, y: 540 },
  ];
  const ALLY_NAMES = ['Sardor', 'Bekzod', 'Timur'];
  const ENEMY_NAMES = ['Kiber-01', 'Vektor', 'Fantom', 'Nol-X'];

  // ==================== PROCEDURAL WEB AUDIO ====================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.noiseBuf = null;
    }

    unlock() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.noiseBuf = this.createNoise(1.0);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    createNoise(dur) {
      const len = Math.floor(this.ctx.sampleRate * dur);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      return buf;
    }

    toggleMute() {
      this.muted = !this.muted;
      return this.muted;
    }

    vol(dist) {
      if (dist <= 60) return 1;
      return Math.max(0, 1 - dist / 1100);
    }

    shot(weaponId, dist = 0) {
      if (this.muted || !this.ctx) return;
      const v = this.vol(dist);
      if (v <= 0.04) return;
      const t = this.ctx.currentTime;

      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuf;
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      const osc = this.ctx.createOscillator();
      const og = this.ctx.createGain();

      if (weaponId === 'awp') {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, t);
        filter.frequency.exponentialRampToValueAtTime(160, t + 0.42);
        gain.gain.setValueAtTime(0.45 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.46);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(155, t);
        osc.frequency.exponentialRampToValueAtTime(34, t + 0.28);
        og.gain.setValueAtTime(0.35 * v, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

        setTimeout(() => this.bolt(v * 0.4), 260);
      } else if (weaponId === 'ak47') {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1250, t);
        filter.Q.value = 0.7;
        gain.gain.setValueAtTime(0.3 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, t);
        osc.frequency.exponentialRampToValueAtTime(52, t + 0.09);
        og.gain.setValueAtTime(0.24 * v, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      } else if (weaponId === 'mp9') {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1900, t);
        filter.Q.value = 0.9;
        gain.gain.setValueAtTime(0.18 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.075);

        osc.type = 'square';
        osc.frequency.setValueAtTime(240, t);
        osc.frequency.exponentialRampToValueAtTime(95, t + 0.05);
        og.gain.setValueAtTime(0.08 * v, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
      } else {
        // usp silenced-ish crisp snap
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(1100, t);
        gain.gain.setValueAtTime(0.19 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, t);
        osc.frequency.exponentialRampToValueAtTime(85, t + 0.06);
        og.gain.setValueAtTime(0.14 * v, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      }

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(t);
      noise.stop(t + 0.5);

      osc.connect(og);
      og.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.35);
    }

    bolt(v = 0.4) {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(620, t);
      osc.frequency.setValueAtTime(420, t + 0.05);
      g.gain.setValueAtTime(0.08 * v, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    }

    hit(hs = false) {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      if (hs) {
        // CS metallic headshot dink!
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1750, t);
        osc.frequency.exponentialRampToValueAtTime(1180, t + 0.13);
        g.gain.setValueAtTime(0.26, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.2);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(580, t);
        osc.frequency.exponentialRampToValueAtTime(220, t + 0.05);
        g.gain.setValueAtTime(0.11, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.07);
      }
    }

    kill() {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      [660, 880].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.001, t + i * 0.055);
        g.gain.linearRampToValueAtTime(0.13, t + i * 0.055 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.055 + 0.18);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t + i * 0.055);
        osc.stop(t + i * 0.055 + 0.2);
      });
    }

    reload() {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      [340, 520].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.06, t + i * 0.18);
        g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.18 + 0.07);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t + i * 0.18);
        osc.stop(t + i * 0.18 + 0.08);
      });
    }

    empty() {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = 950;
      g.gain.setValueAtTime(0.05, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.035);
    }

    explode(dist = 0) {
      if (this.muted || !this.ctx) return;
      const v = Math.max(0.15, this.vol(dist));
      const t = this.ctx.currentTime;
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, t);
      filter.frequency.exponentialRampToValueAtTime(90, t + 0.65);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.5 * v, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
      noise.connect(filter);
      filter.connect(g);
      g.connect(this.ctx.destination);
      noise.start(t);
      noise.stop(t + 0.75);

      const osc = this.ctx.createOscillator();
      const og = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, t);
      osc.frequency.exponentialRampToValueAtTime(28, t + 0.5);
      og.gain.setValueAtTime(0.45 * v, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
      osc.connect(og);
      og.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.55);
    }

    flash() {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(3200, t);
      osc.frequency.exponentialRampToValueAtTime(2600, t + 0.55);
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.62);
    }

    buy() {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      [784, 1046].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.09, t + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.06 + 0.14);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t + i * 0.06);
        osc.stop(t + i * 0.06 + 0.15);
      });
    }

    roundSting(win) {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      const notes = win ? [523, 659, 784, 1046] : [392, 349, 294];
      notes.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = win ? 'triangle' : 'sawtooth';
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.09, t + i * 0.11);
        g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.11 + 0.28);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t + i * 0.11);
        osc.stop(t + i * 0.11 + 0.3);
      });
    }
  }

  // ==================== GEOMETRY HELPERS ====================
  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function dist(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
  }

  function lerpAngle(a, b, t) {
    let diff = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    return a + diff * t;
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function resolveCircleRect(ent, r) {
    const cx = clamp(ent.x, r.x, r.x + r.w);
    const cy = clamp(ent.y, r.y, r.y + r.h);
    const dx = ent.x - cx;
    const dy = ent.y - cy;
    const d2 = dx * dx + dy * dy;
    const rad = ent.r;
    if (d2 >= rad * rad) return false;

    if (d2 > 0.0001) {
      const d = Math.sqrt(d2);
      const push = rad - d;
      ent.x += (dx / d) * push;
      ent.y += (dy / d) * push;
    } else {
      const left = Math.abs(ent.x - r.x);
      const right = Math.abs(r.x + r.w - ent.x);
      const top = Math.abs(ent.y - r.y);
      const bottom = Math.abs(r.y + r.h - ent.y);
      const m = Math.min(left, right, top, bottom);
      if (m === left) ent.x = r.x - rad;
      else if (m === right) ent.x = r.x + r.w + rad;
      else if (m === top) ent.y = r.y - rad;
      else ent.y = r.y + r.h + rad;
    }
    return true;
  }

  function resolveObstacles(ent) {
    for (let iter = 0; iter < 3; iter++) {
      for (let i = 0; i < OBSTACLES.length; i++) {
        resolveCircleRect(ent, OBSTACLES[i]);
      }
    }
    ent.x = clamp(ent.x, 28 + ent.r, WORLD_W - 28 - ent.r);
    ent.y = clamp(ent.y, 28 + ent.r, WORLD_H - 28 - ent.r);
  }

  // Ray vs AABB returning { t, nx, ny } or null
  function rayRect(ox, oy, dx, dy, maxDist, r) {
    let tmin = 0;
    let tmax = maxDist;
    let nx = 0;
    let ny = 0;

    if (Math.abs(dx) < 1e-7) {
      if (ox < r.x || ox > r.x + r.w) return null;
    } else {
      const inv = 1 / dx;
      let t1 = (r.x - ox) * inv;
      let t2 = (r.x + r.w - ox) * inv;
      let n1 = -1;
      if (t1 > t2) {
        const tmp = t1; t1 = t2; t2 = tmp;
        n1 = 1;
      }
      if (t1 > tmin) { tmin = t1; nx = n1; ny = 0; }
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }

    if (Math.abs(dy) < 1e-7) {
      if (oy < r.y || oy > r.y + r.h) return null;
    } else {
      const inv = 1 / dy;
      let t1 = (r.y - oy) * inv;
      let t2 = (r.y + r.h - oy) * inv;
      let n1 = -1;
      if (t1 > t2) {
        const tmp = t1; t1 = t2; t2 = tmp;
        n1 = 1;
      }
      if (t1 > tmin) { tmin = t1; nx = 0; ny = n1; }
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }

    return { t: tmin, nx, ny };
  }

  function castWallRay(ox, oy, dx, dy, maxDist) {
    let best = { t: maxDist, hit: false, nx: 0, ny: 0 };
    for (let i = 0; i < OBSTACLES.length; i++) {
      const res = rayRect(ox, oy, dx, dy, best.t, OBSTACLES[i]);
      if (res && res.t < best.t) {
        best = { t: res.t, hit: true, nx: res.nx, ny: res.ny };
      }
    }
    return best;
  }

  function hasLineOfSight(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const d = Math.hypot(dx, dy);
    if (d < 1) return true;
    const ux = dx / d;
    const uy = dy / d;
    for (let i = 0; i < OBSTACLES.length; i++) {
      if (rayRect(x1, y1, ux, uy, d - 2, OBSTACLES[i])) return false;
    }
    return true;
  }

  function rayCircle(ox, oy, dx, dy, maxDist, cx, cy, cr) {
    const fx = ox - cx;
    const fy = oy - cy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - cr * cr;
    const disc = b * b - 4 * c;
    if (disc < 0) return null;
    const sd = Math.sqrt(disc);
    const t = (-b - sd) * 0.5;
    if (t >= 0 && t <= maxDist) return t;
    return null;
  }

  // ==================== DOM REFS ====================
  const $ = (id) => document.getElementById(id);
  const canvas = $('game-canvas');
  const ctx = canvas.getContext('2d');
  const radarCanvas = $('radar-canvas');
  const rctx = radarCanvas.getContext('2d');

  const ui = {
    hud: $('hud'),
    startOverlay: $('start-overlay'),
    buyOverlay: $('buy-overlay'),
    scoreOverlay: $('score-overlay'),
    pauseOverlay: $('pause-overlay'),
    endOverlay: $('end-overlay'),
    damageVig: $('damage-vignette'),
    flashOverlay: $('flash-overlay'),
    roundTint: $('round-tint'),
    alfaPips: $('alfa-pips'),
    omegaPips: $('omega-pips'),
    scoreAlfa: $('score-alfa'),
    scoreOmega: $('score-omega'),
    timer: $('round-timer'),
    phase: $('round-phase'),
    killfeed: $('killfeed'),
    announce: $('announce-banner'),
    announceTitle: $('announce-title'),
    announceSub: $('announce-sub'),
    buyHint: $('buy-hint'),
    spectateBar: $('spectate-bar'),
    spectateText: $('spectate-text'),
    hpFill: $('hp-fill'),
    hpText: $('hp-text'),
    armorFill: $('armor-fill'),
    armorText: $('armor-text'),
    moneyVal: $('money-val'),
    weaponName: $('weapon-name'),
    weaponTag: $('weapon-tag'),
    ammoMag: $('ammo-mag'),
    ammoReserve: $('ammo-reserve'),
    heCount: $('he-count'),
    flashCount: $('flash-count'),
    buyGrid: $('buy-grid'),
    buyMoney: $('buy-money'),
    buyStatus: $('buy-status-msg'),
    touchControls: $('touch-controls'),
  };

  // ==================== GAME STATE ====================
  const sound = new SoundEngine();

  const state = {
    screen: 'menu',       // menu | playing | paused | end
    mode: 'round',        // round | dm
    diff: 'medium',
    phase: 'buy',         // buy | live | post
    phaseTimer: BUY_TIME,
    roundNum: 1,
    scoreAlfa: 0,
    scoreOmega: 0,
    lossStreak: 0,
    buyOpen: false,
    scoreOpen: false,
    announceTimer: 0,
    hitstop: 0,
    shake: 0,
    flashAlpha: 0,
    hurtAlpha: 0,
    hitmarker: 0,
    hitmarkerKill: false,
    hitmarkerHs: false,
    camX: WORLD_W / 2,
    camY: WORLD_H / 2,
    scale: 1,
    viewW: window.innerWidth,
    viewH: window.innerHeight,
    agents: [],
    tracers: [],
    particles: [],
    shells: [],
    decals: [],
    grenades: [],
    shockwaves: [],
    popups: [],
    pings: [],
    killfeed: [],
    playerId: 0,
    matchStats: { kills: 0, deaths: 0, hs: 0, dmg: 0 },
  };

  // Input state
  const input = {
    keys: new Set(),
    mx: window.innerWidth / 2,
    my: window.innerHeight / 2,
    mouseDown: false,
    justShot: false,
    touchActive: false,
    joyMove: { x: 0, y: 0, id: null, ox: 0, oy: 0 },
    joyAim: { x: 0, y: 0, id: null, ox: 0, oy: 0, firing: false },
  };

  // ==================== WEAPON INSTANCE HELPERS ====================
  function makeWeapon(id) {
    const def = WEAPONS[id];
    return { id, mag: def.mag, reserve: def.reserve };
  }

  function activeWeapon(a) {
    return a.weapons[a.slot] || a.weapons[0];
  }

  function activeDef(a) {
    return WEAPONS[activeWeapon(a).id];
  }

  function createAgent(opts) {
    return {
      id: opts.id,
      name: opts.name,
      team: opts.team,
      isPlayer: !!opts.isPlayer,
      x: opts.x,
      y: opts.y,
      vx: 0,
      vy: 0,
      r: PLAYER_RADIUS,
      angle: opts.team === TEAM_ALFA ? 0 : Math.PI,
      hp: 100,
      maxHp: 100,
      armor: 0,
      alive: true,
      money: state.mode === 'dm' ? 9999 : 800,
      weapons: [makeWeapon('usp'), null],
      slot: 0,
      he: 0,
      flash: 0,
      fireCd: 0,
      reloadTimer: 0,
      reloading: false,
      spreadBloom: 0,
      muzzleTimer: 0,
      blindTimer: 0,
      hurtTimer: 0,
      respawnTimer: 0,
      lastFireTime: -10,
      kills: 0,
      deaths: 0,
      hs: 0,
      dmgDealt: 0,
      // AI state
      aiWp: null,
      aiPrevWp: null,
      aiGoalX: opts.x,
      aiGoalY: opts.y,
      aiTargetId: null,
      aiReactTimer: 0,
      aiStrafeDir: Math.random() < 0.5 ? -1 : 1,
      aiStrafeTimer: rand(0.5, 1.4),
      aiBurstTimer: 0,
      aiStuckTimer: 0,
      aiLastX: opts.x,
      aiLastY: opts.y,
      aiInvestigate: null,
      aiInvestigateTimer: 0,
    };
  }

  function getPlayer() {
    return state.agents.find((a) => a.isPlayer) || null;
  }

  // ==================== MATCH & ROUND SETUP ====================
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.viewW = window.innerWidth;
    state.viewH = window.innerHeight;
    canvas.width = Math.floor(state.viewW * dpr);
    canvas.height = Math.floor(state.viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Keep crisp tactical view scaled nicely to screen
    const fitW = state.viewW / 1280;
    const fitH = state.viewH / 760;
    state.scale = clamp(Math.min(fitW, fitH), 0.72, 1.28);
  }

  function initMatch() {
    sound.unlock();
    state.roundNum = 1;
    state.scoreAlfa = 0;
    state.scoreOmega = 0;
    state.lossStreak = 0;
    state.matchStats = { kills: 0, deaths: 0, hs: 0, dmg: 0 };
    state.killfeed = [];
    ui.killfeed.innerHTML = '';
    state.agents = [];

    // Create ALFA (Player + 3 AI allies)
    state.agents.push(createAgent({
      id: 0, name: 'SIZ', team: TEAM_ALFA, isPlayer: true,
      x: ALFA_SPAWNS[0].x, y: ALFA_SPAWNS[0].y,
    }));
    for (let i = 1; i < TEAM_SIZE; i++) {
      state.agents.push(createAgent({
        id: i, name: ALLY_NAMES[i - 1], team: TEAM_ALFA,
        x: ALFA_SPAWNS[i].x, y: ALFA_SPAWNS[i].y,
      }));
    }

    // Create OMEGA (4 AI enemies)
    for (let i = 0; i < TEAM_SIZE; i++) {
      state.agents.push(createAgent({
        id: TEAM_SIZE + i, name: ENEMY_NAMES[i], team: TEAM_OMEGA,
        x: OMEGA_SPAWNS[i].x, y: OMEGA_SPAWNS[i].y,
      }));
    }

    if (state.mode === 'dm') {
      const p = getPlayer();
      p.weapons[1] = makeWeapon('ak47');
      p.slot = 1;
      p.armor = 100;
      p.he = 1;
      p.flash = 1;
      state.agents.forEach((a) => {
        if (!a.isPlayer) equipBotWeapon(a, 3);
      });
    }

    state.screen = 'playing';
    state.buyOpen = false;
    state.scoreOpen = false;
    document.body.classList.remove('show-cursor');
    ui.startOverlay.classList.add('hidden');
    ui.endOverlay.classList.add('hidden');
    ui.pauseOverlay.classList.add('hidden');
    ui.buyOverlay.classList.add('hidden');
    ui.hud.classList.remove('hidden');

    if (window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(hover: none)').matches) {
      ui.touchControls.classList.remove('hidden');
      input.touchActive = true;
    } else {
      ui.touchControls.classList.add('hidden');
      input.touchActive = false;
    }

    startRound();
  }

  function equipBotWeapon(bot, roundHint) {
    const r = Math.random();
    if (roundHint <= 1) {
      bot.weapons[1] = null;
      bot.slot = 0;
      bot.armor = r < 0.3 ? 50 : 0;
    } else if (roundHint === 2) {
      bot.weapons[1] = makeWeapon(r < 0.65 ? 'mp9' : 'ak47');
      bot.slot = 1;
      bot.armor = 75;
    } else {
      const wid = r < 0.16 ? 'awp' : r < 0.72 ? 'ak47' : 'mp9';
      bot.weapons[1] = makeWeapon(wid);
      bot.slot = 1;
      bot.armor = 100;
      bot.he = r < 0.45 ? 1 : 0;
    }
    const w = activeWeapon(bot);
    w.mag = WEAPONS[w.id].mag;
    w.reserve = WEAPONS[w.id].reserve;
  }

  function startRound() {
    state.tracers = [];
    state.particles = [];
    state.shells = [];
    state.decals = [];
    state.grenades = [];
    state.shockwaves = [];
    state.popups = [];
    state.pings = [];
    state.flashAlpha = 0;
    state.hurtAlpha = 0;

    const diffCfg = DIFF_CONFIG[state.diff];

    let aIdx = 0;
    let oIdx = 0;
    for (const a of state.agents) {
      const sp = a.team === TEAM_ALFA ? ALFA_SPAWNS[aIdx++ % ALFA_SPAWNS.length] : OMEGA_SPAWNS[oIdx++ % OMEGA_SPAWNS.length];
      a.x = sp.x;
      a.y = sp.y;
      a.vx = 0;
      a.vy = 0;
      a.angle = a.team === TEAM_ALFA ? 0 : Math.PI;
      a.maxHp = a.team === TEAM_OMEGA ? Math.round(100 * diffCfg.hpScale) : 100;
      a.hp = a.maxHp;
      a.alive = true;
      a.reloading = false;
      a.reloadTimer = 0;
      a.fireCd = 0;
      a.spreadBloom = 0;
      a.blindTimer = 0;
      a.hurtTimer = 0;
      a.respawnTimer = 0;
      a.aiTargetId = null;
      a.aiWp = null;
      a.aiPrevWp = null;
      a.aiInvestigate = null;

      // Refill mags
      a.weapons.forEach((w) => {
        if (w) {
          w.mag = WEAPONS[w.id].mag;
          w.reserve = WEAPONS[w.id].reserve;
        }
      });

      if (!a.isPlayer) {
        if (state.mode === 'dm') {
          equipBotWeapon(a, 3);
        } else {
          equipBotWeapon(a, state.roundNum);
        }
      }
    }

    const p = getPlayer();
    if (p) {
      state.camX = p.x;
      state.camY = p.y;
      if (state.mode === 'round' && state.roundNum === 1) {
        p.armor = 0;
        p.weapons = [makeWeapon('usp'), null];
        p.slot = 0;
        p.he = 0;
        p.flash = 0;
      }
    }

    if (state.mode === 'dm') {
      state.phase = 'live';
      state.phaseTimer = DM_TIME;
      showAnnounce('QIZG‘IN JANG!', 'Eng ko‘p o‘ldirish — g‘olib! (B — qurol)', 'win', 2.4);
    } else {
      state.phase = 'buy';
      state.phaseTimer = BUY_TIME;
      showAnnounce(`RAUND ${state.roundNum}`, 'Xarid uchun [B] — boshlash uchun [SPACE]', '', 2.5);
    }

    updateHUD();
  }

  function endRound(winner) {
    if (state.phase === 'post' || state.mode === 'dm') return;
    state.phase = 'post';
    state.phaseTimer = 3.2;
    closeBuyMenu();

    if (winner === TEAM_ALFA) {
      state.scoreAlfa++;
      state.lossStreak = 0;
      sound.roundSting(true);
      showAnnounce('RAUND — ALFA G‘ALABASI!', '+$1500 mukofot berildi', 'win', 3.0);
    } else {
      state.scoreOmega++;
      state.lossStreak = Math.min(4, state.lossStreak + 1);
      sound.roundSting(false);
      showAnnounce('RAUND — OMEGA G‘ALABASI', `+$${900 + state.lossStreak * 250} qo‘shimcha mablag‘`, 'loss', 3.0);
    }

    for (const a of state.agents) {
      if (a.team === TEAM_ALFA) {
        const bonus = winner === TEAM_ALFA ? 1500 : 900 + state.lossStreak * 250;
        a.money = Math.min(16000, a.money + bonus);
      }
    }

    if (state.scoreAlfa >= WIN_ROUNDS || state.scoreOmega >= WIN_ROUNDS) {
      setTimeout(() => {
        if (state.screen === 'playing') finishMatch();
      }, 2200);
    }
    updateHUD();
  }

  function finishMatch() {
    state.screen = 'end';
    closeBuyMenu();
    closeScoreboard();
    document.body.classList.add('show-cursor');

    const p = getPlayer();
    let won = state.scoreAlfa > state.scoreOmega;
    if (state.mode === 'dm' && p) {
      const top = Math.max(...state.agents.map((a) => a.kills));
      won = p.kills >= top;
    }

    $('end-title').textContent = won ? 'G‘ALABA!' : 'MAG‘LUBIYAT';
    $('end-title').classList.toggle('loss', !won);
    $('end-badge').textContent = state.mode === 'dm' ? 'DM NATIJASI' : 'O‘YIN YAKUNI';
    $('end-sub').textContent = state.mode === 'dm'
      ? `Sizning o‘ldirishlaringiz: ${p ? p.kills : 0}`
      : `ALFA ${state.scoreAlfa} : ${state.scoreOmega} OMEGA`;
    $('end-kills').textContent = state.matchStats.kills;
    $('end-deaths').textContent = state.matchStats.deaths;
    $('end-hs').textContent = state.matchStats.hs;
    $('end-dmg').textContent = state.matchStats.dmg;

    ui.hud.classList.add('hidden');
    ui.endOverlay.classList.remove('hidden');
    sound.roundSting(won);
  }

  function showAnnounce(title, sub, cls = '', dur = 2.0) {
    ui.announceTitle.textContent = title;
    ui.announceSub.textContent = sub;
    ui.announce.className = cls ? cls : '';
    ui.announce.classList.remove('hidden');
    state.announceTimer = dur;
  }

  function addKillfeed(killer, victim, weaponLabel, hs) {
    const item = document.createElement('div');
    item.className = 'kf-item' + ((killer && killer.isPlayer) || victim.isPlayer ? ' mine' : '');
    const kColor = killer ? (killer.team === TEAM_ALFA ? COLORS.alfa : COLORS.omega) : COLORS.amber;
    const vColor = victim.team === TEAM_ALFA ? COLORS.alfa : COLORS.omega;
    const kName = killer ? killer.name : 'GRANATA';
    item.innerHTML =
      `<span style="color:${kColor}">${kName}</span>` +
      `<span class="kf-wep">${weaponLabel}</span>` +
      (hs ? `<span class="kf-hs">⌖ BOSH</span>` : '') +
      `<span style="color:${vColor}">${victim.name}</span>`;
    ui.killfeed.prepend(item);
    while (ui.killfeed.children.length > 5) {
      ui.killfeed.removeChild(ui.killfeed.lastChild);
    }
    setTimeout(() => {
      if (item.parentNode) item.remove();
    }, 6000);
  }

  // ==================== COMBAT & WEAPONS ====================
  function startReload(a) {
    if (!a.alive || a.reloading) return;
    const w = activeWeapon(a);
    const def = WEAPONS[w.id];
    if (w.mag >= def.mag || w.reserve <= 0) return;
    a.reloading = true;
    a.reloadTimer = def.reload;
    if (a.isPlayer) sound.reload();
  }

  function switchSlot(a, slot) {
    if (!a.alive || slot === a.slot) return;
    if (!a.weapons[slot]) return;
    a.slot = slot;
    a.reloading = false;
    a.reloadTimer = 0;
    a.fireCd = 0.14;
    a.spreadBloom = 0;
  }

  function fireWeapon(a) {
    if (!a.alive || a.fireCd > 0 || a.reloading) return;
    if (state.phase === 'buy') return;

    const w = activeWeapon(a);
    const def = WEAPONS[w.id];
    if (w.mag <= 0) {
      if (a.isPlayer) sound.empty();
      startReload(a);
      return;
    }

    w.mag--;
    a.fireCd = def.fireRate;
    a.muzzleTimer = 0.055;
    a.lastFireTime = performance.now() / 1000;

    // Alert bots & radar ping
    const p = getPlayer();
    const dToPlayer = p ? dist(a.x, a.y, p.x, p.y) : 0;
    sound.shot(def.id, a.isPlayer ? 0 : dToPlayer);
    if (!a.isPlayer && a.team !== TEAM_ALFA) {
      state.pings.push({ x: a.x, y: a.y, life: 1.4, max: 1.4, color: COLORS.omega });
    }

    // Wake nearby enemy AI to investigate gunshot
    for (const bot of state.agents) {
      if (bot.isPlayer || !bot.alive || bot.team === a.team) continue;
      if (dist(bot.x, bot.y, a.x, a.y) < 580 && !bot.aiTargetId) {
        bot.aiInvestigate = { x: a.x, y: a.y };
        bot.aiInvestigateTimer = 3.2;
      }
    }

    const moving = Math.hypot(a.vx, a.vy) > 45;
    let spread = def.spread + a.spreadBloom + (moving ? def.moveSpread : 0);
    if (!a.isPlayer) {
      spread += DIFF_CONFIG[state.diff].aimErr;
    }
    if (a.blindTimer > 0) spread += 0.35;

    const shotAngle = a.angle + rand(-spread, spread);
    const dx = Math.cos(shotAngle);
    const dy = Math.sin(shotAngle);
    const muzzleX = a.x + Math.cos(a.angle) * (def.len + 6);
    const muzzleY = a.y + Math.sin(a.angle) * (def.len + 6);

    // Wall intersection
    const wallHit = castWallRay(muzzleX, muzzleY, dx, dy, def.range);
    let maxT = wallHit.t;

    // Check agents along ray
    const hits = [];
    for (const target of state.agents) {
      if (!target.alive || target.team === a.team) continue;
      const t = rayCircle(muzzleX, muzzleY, dx, dy, maxT, target.x, target.y, target.r + 3);
      if (t !== null) {
        hits.push({ target, t });
      }
    }
    hits.sort((u, v) => u.t - v.t);

    let endX = muzzleX + dx * maxT;
    let endY = muzzleY + dy * maxT;
    let stoppedOnBody = false;

    for (const h of hits) {
      const target = h.target;
      const hx = muzzleX + dx * h.t;
      const hy = muzzleY + dy * h.t;

      // Headshot probability: tight aim + steady shot + first bullet = satisfying CS headshots!
      const isAccurate = a.spreadBloom < 0.032 && !moving;
      const hsChance = a.isPlayer
        ? (def.id === 'awp' ? 0.45 : isAccurate ? 0.38 : 0.14)
        : (state.diff === 'hard' ? 0.22 : 0.1);
      const isHS = Math.random() < hsChance;
      let dmg = def.dmg * (isHS ? def.hsMult : 1);
      // Slight distance falloff except AWP
      if (def.id !== 'awp') {
        const fall = clamp(1 - (h.t / def.range) * 0.28, 0.72, 1);
        dmg *= fall;
      }

      applyDamage(target, dmg, a, def.name, isHS, dx, dy, hx, hy);

      if (!def.pierce) {
        endX = hx;
        endY = hy;
        stoppedOnBody = true;
        break;
      }
    }

    // Wall impact sparks
    if (!stoppedOnBody && wallHit.hit) {
      spawnSparks(endX, endY, wallHit.nx, wallHit.ny, COLORS.amber, def.id === 'awp' ? 12 : 6);
    }

    // Tracer
    state.tracers.push({
      x1: muzzleX, y1: muzzleY, x2: endX, y2: endY,
      color: def.tracerColor, life: def.id === 'awp' ? 0.24 : 0.09,
      maxLife: def.id === 'awp' ? 0.24 : 0.09, width: def.id === 'awp' ? 3.5 : 1.7,
    });

    // Shell casing
    const side = a.angle + Math.PI / 2 + rand(-0.35, 0.35);
    state.shells.push({
      x: a.x + Math.cos(a.angle) * 8,
      y: a.y + Math.sin(a.angle) * 8,
      vx: Math.cos(side) * rand(55, 115),
      vy: Math.sin(side) * rand(55, 115),
      ang: rand(0, Math.PI * 2),
      va: rand(-10, 10),
      life: 1.8,
      color: def.id === 'awp' ? '#ff6a8d' : '#ffd166',
    });

    // Recoil bloom & camera kick
    a.spreadBloom = Math.min(def.maxSpread, a.spreadBloom + def.bloom);
    if (a.isPlayer) {
      state.shake = Math.min(14, state.shake + def.kick);
    }

    if (w.mag === 0 && w.reserve > 0) {
      startReload(a);
    }
  }

  function applyDamage(victim, rawDmg, attacker, weaponLabel, isHS, dirX, dirY, hx, hy) {
    if (!victim.alive) return;

    let dmg = Math.round(rawDmg);
    if (victim.armor > 0) {
      const absorbed = Math.min(victim.armor, Math.round(dmg * 0.48));
      victim.armor -= absorbed;
      dmg -= absorbed;
    }

    victim.hp -= dmg;
    victim.hurtTimer = 0.16;
    if (attacker && attacker.id !== victim.id) {
      attacker.dmgDealt += dmg;
      if (attacker.isPlayer) {
        state.matchStats.dmg += dmg;
        state.hitmarker = 0.18;
        state.hitmarkerHs = isHS;
        state.hitmarkerKill = victim.hp <= 0;
        sound.hit(isHS);
      }
    }
    if (victim.isPlayer) {
      state.hurtAlpha = clamp(state.hurtAlpha + 0.55, 0, 0.9);
      state.shake = Math.min(16, state.shake + 5.5);
    }

    // Impact sparks & neon blood decal
    const color = isHS ? COLORS.amber : (victim.team === TEAM_ALFA ? COLORS.cyan : COLORS.pink);
    spawnSparks(hx, hy, dirX, dirY, color, isHS ? 14 : 7);
    if (state.decals.length < 120) {
      state.decals.push({
        x: hx + dirX * rand(4, 16),
        y: hy + dirY * rand(4, 16),
        r: rand(5, isHS ? 14 : 10),
        color: victim.team === TEAM_ALFA ? 'rgba(0, 240, 255, 0.22)' : 'rgba(255, 42, 109, 0.25)',
      });
    }

    // Floating damage popup
    if (attacker && attacker.isPlayer) {
      state.popups.push({
        x: victim.x + rand(-10, 10),
        y: victim.y - 22,
        vy: -42,
        text: isHS ? `-${dmg} BOSH!` : `-${dmg}`,
        color: isHS ? COLORS.amber : COLORS.white,
        life: 0.72,
        big: isHS,
      });
    }

    // Death check
    if (victim.hp <= 0) {
      victim.hp = 0;
      victim.alive = false;
      victim.deaths++;
      if (victim.isPlayer) state.matchStats.deaths++;

      spawnBurst(victim.x, victim.y, victim.team === TEAM_ALFA ? COLORS.cyan : COLORS.pink, 22);
      state.shockwaves.push({
        x: victim.x, y: victim.y, r: 8, maxR: 54, life: 0.35, max: 0.35,
        color: victim.team === TEAM_ALFA ? COLORS.cyan : COLORS.pink,
      });

      if (attacker && attacker.team !== victim.team) {
        attacker.kills++;
        if (isHS) attacker.hs++;
        const reward = isHS ? 450 : 300;
        attacker.money = Math.min(16000, attacker.money + reward);
        if (attacker.isPlayer) {
          state.matchStats.kills++;
          if (isHS) state.matchStats.hs++;
          state.hitstop = 0.032;
          state.shake = Math.min(16, state.shake + 6);
          sound.kill();
        }
      }

      addKillfeed(attacker, victim, weaponLabel, isHS);

      if (state.mode === 'dm') {
        victim.respawnTimer = 2.4;
      } else {
        checkRoundEnd();
      }
      updateHUD();
    }
  }

  function checkRoundEnd() {
    if (state.phase !== 'live') return;
    const alfaAlive = state.agents.some((a) => a.team === TEAM_ALFA && a.alive);
    const omegaAlive = state.agents.some((a) => a.team === TEAM_OMEGA && a.alive);
    if (!omegaAlive) endRound(TEAM_ALFA);
    else if (!alfaAlive) endRound(TEAM_OMEGA);
  }

  function throwGrenade(a, type) {
    if (!a.alive || state.phase === 'buy') return;
    if (type === 'he' && a.he <= 0) return;
    if (type === 'flash' && a.flash <= 0) return;
    if (type === 'he') a.he--;
    else a.flash--;

    const spd = 560;
    state.grenades.push({
      type,
      owner: a,
      x: a.x + Math.cos(a.angle) * 20,
      y: a.y + Math.sin(a.angle) * 20,
      vx: Math.cos(a.angle) * spd + a.vx * 0.25,
      vy: Math.sin(a.angle) * spd + a.vy * 0.25,
      r: 7,
      fuse: type === 'flash' ? 1.05 : 1.35,
      ang: 0,
    });
    updateHUD();
  }

  function detonateGrenade(g) {
    const p = getPlayer();
    const dToP = p ? dist(g.x, g.y, p.x, p.y) : 0;

    if (g.type === 'he') {
      sound.explode(dToP);
      state.shake = Math.min(20, state.shake + Math.max(0, 14 - dToP / 65));
      state.shockwaves.push({ x: g.x, y: g.y, r: 10, maxR: 165, life: 0.48, max: 0.48, color: COLORS.amber });
      spawnBurst(g.x, g.y, COLORS.amber, 32);
      spawnBurst(g.x, g.y, COLORS.pink, 18);
      if (state.decals.length < 130) {
        state.decals.push({ x: g.x, y: g.y, r: 34, color: 'rgba(10, 8, 6, 0.55)' });
      }
      for (const a of state.agents) {
        if (!a.alive) continue;
        const d = dist(g.x, g.y, a.x, a.y);
        if (d < 168 && hasLineOfSight(g.x, g.y, a.x, a.y)) {
          const factor = clamp(1 - d / 168, 0.15, 1);
          const friendlyScale = a.team === g.owner.team && !a.isPlayer ? 0.2 : 1;
          const dmg = 92 * factor * friendlyScale;
          applyDamage(a, dmg, g.owner, 'HE GRANATA', false, (a.x - g.x) / (d || 1), (a.y - g.y) / (d || 1), a.x, a.y);
        }
      }
    } else {
      // Flashbang
      sound.flash();
      state.shockwaves.push({ x: g.x, y: g.y, r: 10, maxR: 250, life: 0.35, max: 0.35, color: '#ffffff' });
      spawnBurst(g.x, g.y, '#e8fbff', 22);
      for (const a of state.agents) {
        if (!a.alive) continue;
        const d = dist(g.x, g.y, a.x, a.y);
        if (d < 290 && hasLineOfSight(g.x, g.y, a.x, a.y)) {
          const dur = clamp(2.8 * (1 - d / 320), 0.7, 2.7);
          a.blindTimer = Math.max(a.blindTimer, dur);
          if (a.isPlayer) {
            state.flashAlpha = Math.max(state.flashAlpha, clamp(0.9 * (1 - d / 350), 0.3, 0.92));
          }
        }
      }
    }
  }

  // ==================== PARTICLES ====================
  function spawnSparks(x, y, nx, ny, color, count) {
    const base = Math.atan2(ny, nx);
    for (let i = 0; i < count; i++) {
      const ang = base + rand(-0.95, 0.95);
      const spd = rand(90, 290);
      state.particles.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        r: rand(1.5, 3.2), color, life: rand(0.14, 0.34), max: 0.34,
      });
    }
  }

  function spawnBurst(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const ang = rand(0, Math.PI * 2);
      const spd = rand(60, 280);
      state.particles.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        r: rand(2, 4.5), color, life: rand(0.25, 0.58), max: 0.58,
      });
    }
  }

  // ==================== BOT AI ====================
  function nearestWaypoint(x, y) {
    let best = WAYPOINTS[0];
    let bestD = Infinity;
    for (const wp of WAYPOINTS) {
      const d = dist(x, y, wp.x, wp.y);
      if (d < bestD) { bestD = d; best = wp; }
    }
    return best;
  }

  function pickNextWaypoint(bot) {
    const curr = bot.aiWp || nearestWaypoint(bot.x, bot.y);
    const goalX = bot.aiInvestigate ? bot.aiInvestigate.x : (bot.team === TEAM_ALFA ? 1320 : 280);
    const goalY = bot.aiInvestigate ? bot.aiInvestigate.y : (bot.id % 3 === 0 ? 180 : bot.id % 3 === 1 ? 500 : 810);

    const neighbors = curr.n.map((id) => WAYPOINTS[id]).filter((w) => !bot.aiPrevWp || w.id !== bot.aiPrevWp.id);
    const pool = neighbors.length ? neighbors : curr.n.map((id) => WAYPOINTS[id]);
    // Bias toward goal with slight tactical randomness
    let best = pool[0];
    let bestScore = Infinity;
    for (const w of pool) {
      const sc = dist(w.x, w.y, goalX, goalY) + rand(-190, 220);
      if (sc < bestScore) { bestScore = sc; best = w; }
    }
    bot.aiPrevWp = curr;
    bot.aiWp = best;
    bot.aiGoalX = best.x + rand(-26, 26);
    bot.aiGoalY = best.y + rand(-26, 26);
  }

  function updateBot(bot, dt) {
    const cfg = DIFF_CONFIG[state.diff];

    if (bot.blindTimer > 0) {
      bot.blindTimer = Math.max(0, bot.blindTimer - dt);
    }

    // Find closest visible enemy
    let enemy = null;
    let enemyD = Infinity;
    if (bot.blindTimer <= 0.4) {
      for (const other of state.agents) {
        if (!other.alive || other.team === bot.team) continue;
        const d = dist(bot.x, bot.y, other.x, other.y);
        if (d < 860 && d < enemyD && hasLineOfSight(bot.x, bot.y, other.x, other.y)) {
          enemyD = d;
          enemy = other;
        }
      }
    }

    // Reload if low and safe
    const w = activeWeapon(bot);
    if (w.mag === 0 && !bot.reloading) startReload(bot);

    let mx = 0;
    let my = 0;

    if (enemy) {
      const targetAngle = Math.atan2(enemy.y - bot.y, enemy.x - bot.x);
      bot.angle = lerpAngle(bot.angle, targetAngle, Math.min(1, dt * 11));

      if (bot.aiTargetId !== enemy.id) {
        bot.aiTargetId = enemy.id;
        bot.aiReactTimer = cfg.react * rand(0.75, 1.3);
      }
      bot.aiReactTimer -= dt;
      bot.aiInvestigate = { x: enemy.x, y: enemy.y };
      bot.aiInvestigateTimer = 4.0;

      // Strafe while engaging like a real CS player
      bot.aiStrafeTimer -= dt;
      if (bot.aiStrafeTimer <= 0) {
        bot.aiStrafeDir = -bot.aiStrafeDir;
        bot.aiStrafeTimer = rand(0.45, 1.15);
      }
      const perp = targetAngle + (Math.PI / 2) * bot.aiStrafeDir;
      mx = Math.cos(perp) * 0.72;
      my = Math.sin(perp) * 0.72;
      if (enemyD > 390) {
        mx += Math.cos(targetAngle) * 0.35;
        my += Math.sin(targetAngle) * 0.35;
      } else if (enemyD < 170) {
        mx -= Math.cos(targetAngle) * 0.55;
        my -= Math.sin(targetAngle) * 0.55;
      }

      // Throw HE grenade opportunistically
      if (bot.he > 0 && enemyD > 190 && enemyD < 430 && Math.random() < dt * 0.35) {
        throwGrenade(bot, 'he');
      }

      // Fire when reaction timer elapsed
      if (bot.aiReactTimer <= 0 && state.phase === 'live') {
        const diffAng = Math.abs(((targetAngle - bot.angle + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
        if (diffAng < 0.25 && bot.fireCd <= 0) {
          fireWeapon(bot);
          bot.fireCd += activeDef(bot).fireRate * (cfg.fireDelay - 1) * rand(0.8, 1.6);
        }
      }
    } else {
      bot.aiTargetId = null;
      if (bot.aiInvestigateTimer > 0) {
        bot.aiInvestigateTimer -= dt;
        if (bot.aiInvestigateTimer <= 0) bot.aiInvestigate = null;
      }

      if (!bot.aiWp || dist(bot.x, bot.y, bot.aiGoalX, bot.aiGoalY) < 42) {
        pickNextWaypoint(bot);
      }

      // Anti-stuck check
      bot.aiStuckTimer += dt;
      if (bot.aiStuckTimer > 0.7) {
        if (dist(bot.x, bot.y, bot.aiLastX, bot.aiLastY) < 18) {
          bot.aiPrevWp = null;
          pickNextWaypoint(bot);
        }
        bot.aiLastX = bot.x;
        bot.aiLastY = bot.y;
        bot.aiStuckTimer = 0;
      }

      const moveAng = Math.atan2(bot.aiGoalY - bot.y, bot.aiGoalX - bot.x);
      mx = Math.cos(moveAng);
      my = Math.sin(moveAng);
      bot.angle = lerpAngle(bot.angle, moveAng, Math.min(1, dt * 6));
    }

    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }
    const spd = cfg.speed * activeDef(bot).moveFactor * (state.phase === 'buy' ? 0 : 1);
    bot.vx = mx * spd;
    bot.vy = my * spd;
  }

  // ==================== PLAYER INPUT ====================
  function updatePlayer(p, dt) {
    if (!p.alive) return;

    // 1. Update aim angle FIRST (always responsive unless modal is open)
    if (!state.buyOpen && !state.scoreOpen) {
      if (input.joyAim.id !== null && Math.hypot(input.joyAim.x, input.joyAim.y) > 0.2) {
        p.angle = Math.atan2(input.joyAim.y, input.joyAim.x);
      } else {
        const wx = state.camX + (input.mx - state.viewW / 2) / state.scale;
        const wy = state.camY + (input.my - state.viewH / 2) / state.scale;
        const dx = wx - p.x;
        const dy = wy - p.y;
        if (Math.hypot(dx, dy) > 4) {
          p.angle = Math.atan2(dy, dx);
        }
      }
    }

    // 2. CS-style movement relative to aim direction:
    //    W = forward (toward aim), S = backward, D = strafe right, A = strafe left
    let fwd = 0;
    let strafe = 0;
    if (input.keys.has('KeyW') || input.keys.has('ArrowUp')) fwd += 1;
    if (input.keys.has('KeyS') || input.keys.has('ArrowDown')) fwd -= 1;
    if (input.keys.has('KeyD') || input.keys.has('ArrowRight')) strafe += 1;
    if (input.keys.has('KeyA') || input.keys.has('ArrowLeft')) strafe -= 1;

    const fx = Math.cos(p.angle);
    const fy = Math.sin(p.angle);
    const rx = -fy; // right perpendicular vector in canvas coords (+y down)
    const ry = fx;

    let mx = fx * fwd + rx * strafe;
    let my = fy * fwd + ry * strafe;

    // Avoid jittering forward right onto the cursor when holding W
    if (fwd > 0 && input.joyAim.id === null) {
      const wx = state.camX + (input.mx - state.viewW / 2) / state.scale;
      const wy = state.camY + (input.my - state.viewH / 2) / state.scale;
      if (Math.hypot(wx - p.x, wy - p.y) < 12) {
        mx = rx * strafe;
        my = ry * strafe;
      }
    }

    if (input.joyMove.id !== null) {
      mx += input.joyMove.x;
      my += input.joyMove.y;
    }

    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }

    const walk = input.keys.has('ShiftLeft') || input.keys.has('ShiftRight');
    const baseSpd = walk ? 140 : 235;
    const spd = baseSpd * activeDef(p).moveFactor * (state.phase === 'buy' ? 0.35 : 1);
    p.vx = mx * spd;
    p.vy = my * spd;

    // 3. Firing
    if (!state.buyOpen && !state.scoreOpen && state.phase === 'live') {
      const def = activeDef(p);
      const wantFire = input.mouseDown || input.joyAim.firing;
      if (def.auto ? wantFire : input.justShot) {
        fireWeapon(p);
      }
    }
    input.justShot = false;
  }

  // ==================== BUY MENU ====================
  function openBuyMenu() {
    if (state.screen !== 'playing') return;
    state.buyOpen = true;
    document.body.classList.add('show-cursor');
    ui.buyOverlay.classList.remove('hidden');
    renderBuyMenu();
  }

  function closeBuyMenu() {
    state.buyOpen = false;
    if (state.screen === 'playing' && !state.scoreOpen) {
      document.body.classList.remove('show-cursor');
    }
    ui.buyOverlay.classList.add('hidden');
  }

  function buyItem(item) {
    const p = getPlayer();
    if (!p || !p.alive) return;
    if (state.mode === 'round' && state.phase !== 'buy') {
      showAnnounce('XARID YOPILGAN', 'Keyingi raund boshida xarid qiling', 'loss', 1.4);
      return;
    }

    const canAfford = state.mode === 'dm' || p.money >= item.price;
    let owned = false;
    if (item.type === 'weapon') {
      const wDef = WEAPONS[item.id];
      owned = p.weapons[wDef.slot] && p.weapons[wDef.slot].id === item.id;
    } else if (item.type === 'armor') {
      owned = p.armor >= 100;
    } else if (item.type === 'grenade') {
      owned = item.id === 'he' ? p.he >= 2 : p.flash >= 2;
    } else if (item.type === 'med') {
      owned = p.hp >= p.maxHp;
    }

    if (owned || !canAfford) return;

    if (state.mode !== 'dm') p.money -= item.price;

    if (item.type === 'weapon') {
      const wDef = WEAPONS[item.id];
      p.weapons[wDef.slot] = makeWeapon(item.id);
      p.slot = wDef.slot;
      p.reloading = false;
    } else if (item.type === 'armor') {
      p.armor = 100;
    } else if (item.type === 'grenade') {
      if (item.id === 'he') p.he = Math.min(2, p.he + 1);
      else p.flash = Math.min(2, p.flash + 1);
    } else if (item.type === 'med') {
      p.hp = Math.min(p.maxHp, p.hp + 45);
    }

    sound.buy();
    renderBuyMenu();
    updateHUD();
  }

  function renderBuyMenu() {
    const p = getPlayer();
    if (!p) return;
    ui.buyMoney.textContent = state.mode === 'dm' ? 'BEPUL (DM)' : `$${p.money}`;
    ui.buyStatus.textContent = state.mode === 'dm'
      ? 'DM rejimida barcha qurollar bepul!'
      : state.phase === 'buy'
        ? `Xarid vaqti: ${Math.ceil(state.phaseTimer)}s`
        : 'Raund boshlandi — xarid keyingi raundda';

    ui.buyGrid.innerHTML = '';
    for (const item of BUY_ITEMS) {
      let owned = false;
      if (item.type === 'weapon') {
        const wDef = WEAPONS[item.id];
        owned = p.weapons[wDef.slot] && p.weapons[wDef.slot].id === item.id;
      } else if (item.type === 'armor') owned = p.armor >= 100;
      else if (item.type === 'grenade') owned = item.id === 'he' ? p.he >= 2 : p.flash >= 2;
      else if (item.type === 'med') owned = p.hp >= p.maxHp;

      const blocked = (state.mode === 'round' && state.phase !== 'buy') || (state.mode !== 'dm' && p.money < item.price);
      const btn = document.createElement('button');
      btn.className = 'buy-item' + (owned ? ' owned' : '') + (blocked && !owned ? ' disabled' : '');
      const barsHtml = item.bars ? `
        <div class="buy-bars">
          <div class="mini-bar-row"><span>Zarar</span><div class="mini-bar"><i style="width:${item.bars.dmg}%"></i></div></div>
          <div class="mini-bar-row"><span>Tezlik</span><div class="mini-bar"><i style="width:${item.bars.rate}%"></i></div></div>
          <div class="mini-bar-row"><span>Aniqlik</span><div class="mini-bar"><i style="width:${item.bars.acc}%"></i></div></div>
        </div>` : '<div class="buy-bars"></div>';

      btn.innerHTML = `
        <span class="buy-key">${item.key}</span>
        <div class="buy-cat">${item.cat}</div>
        <div class="buy-name">${item.name}</div>
        <div class="buy-desc">${item.desc}</div>
        ${barsHtml}
        <div class="buy-price">${owned ? 'OLINGAN ✓' : state.mode === 'dm' ? 'BEPUL' : '$' + item.price}</div>
      `;
      btn.addEventListener('click', () => buyItem(item));
      ui.buyGrid.appendChild(btn);
    }
  }

  // ==================== SCOREBOARD ====================
  function openScoreboard() {
    state.scoreOpen = true;
    ui.scoreOverlay.classList.remove('hidden');
    renderScoreboard();
  }

  function closeScoreboard() {
    state.scoreOpen = false;
    ui.scoreOverlay.classList.add('hidden');
  }

  function renderScoreboard() {
    $('sb-alfa').textContent = state.scoreAlfa;
    $('sb-omega').textContent = state.scoreOmega;
    const fill = (id, team) => {
      const tb = $(id).querySelector('tbody');
      tb.innerHTML = '';
      const list = state.agents.filter((a) => a.team === team).sort((a, b) => b.kills - a.kills);
      for (const a of list) {
        const tr = document.createElement('tr');
        if (a.isPlayer) tr.classList.add('sb-row-me');
        if (!a.alive) tr.classList.add('sb-row-dead');
        tr.innerHTML = `<td>${a.name}${a.isPlayer ? ' ★' : ''}</td><td>${a.kills}</td><td>${a.deaths}</td><td>${a.hs}</td><td>${state.mode === 'dm' ? '—' : '$' + a.money}</td>`;
        tb.appendChild(tr);
      }
    };
    fill('sb-table-alfa', TEAM_ALFA);
    fill('sb-table-omega', TEAM_OMEGA);
  }

  // ==================== UPDATE LOOP ====================
  function update(dt) {
    if (state.screen === 'menu') {
      // Gently drift camera over neon arena preview
      const t = performance.now() * 0.00025;
      state.camX = WORLD_W / 2 + Math.sin(t) * 190;
      state.camY = WORLD_H / 2 + Math.cos(t * 0.8) * 90;
      return;
    }

    if (state.screen !== 'playing') return;

    if (state.hitstop > 0) {
      state.hitstop -= dt;
      return;
    }

    // Phase timers
    state.phaseTimer -= dt;
    if (state.phase === 'buy') {
      if (state.phaseTimer <= 0) {
        state.phase = 'live';
        state.phaseTimer = ROUND_TIME;
        showAnnounce('JANG BOSHLANDI!', 'Raqib jamoani yo‘q qiling', '', 1.6);
      } else if (state.buyOpen) {
        ui.buyStatus.textContent = `Xarid vaqti: ${Math.ceil(state.phaseTimer)}s`;
      }
    } else if (state.phase === 'live') {
      if (state.phaseTimer <= 0) {
        if (state.mode === 'dm') {
          finishMatch();
          return;
        } else {
          // Timeout: team with more alive wins (else higher HP sum)
          const aCount = state.agents.filter((a) => a.team === TEAM_ALFA && a.alive).length;
          const oCount = state.agents.filter((a) => a.team === TEAM_OMEGA && a.alive).length;
          endRound(aCount >= oCount ? TEAM_ALFA : TEAM_OMEGA);
        }
      }
    } else if (state.phase === 'post') {
      if (state.phaseTimer <= 0 && state.scoreAlfa < WIN_ROUNDS && state.scoreOmega < WIN_ROUNDS) {
        state.roundNum++;
        startRound();
      }
    }

    // Announce fade
    if (state.announceTimer > 0) {
      state.announceTimer -= dt;
      if (state.announceTimer <= 0) ui.announce.classList.add('hidden');
    }

    // FX decay
    state.shake = Math.max(0, state.shake - dt * 28);
    state.flashAlpha = Math.max(0, state.flashAlpha - dt * 0.6);
    state.hurtAlpha = Math.max(0, state.hurtAlpha - dt * 1.9);
    state.hitmarker = Math.max(0, state.hitmarker - dt);

    // Update agents
    for (const a of state.agents) {
      if (!a.alive) {
        if (state.mode === 'dm' && a.respawnTimer > 0) {
          a.respawnTimer -= dt;
          if (a.respawnTimer <= 0) {
            const list = a.team === TEAM_ALFA ? ALFA_SPAWNS : OMEGA_SPAWNS;
            const sp = list[Math.floor(Math.random() * list.length)];
            a.x = sp.x; a.y = sp.y;
            a.hp = a.maxHp;
            a.armor = 100;
            a.alive = true;
            a.reloading = false;
            a.blindTimer = 0;
            a.weapons.forEach((w) => {
              if (w) { w.mag = WEAPONS[w.id].mag; w.reserve = WEAPONS[w.id].reserve; }
            });
          }
        }
        continue;
      }

      a.fireCd = Math.max(0, a.fireCd - dt);
      a.muzzleTimer = Math.max(0, a.muzzleTimer - dt);
      a.hurtTimer = Math.max(0, a.hurtTimer - dt);
      a.blindTimer = Math.max(0, a.blindTimer - dt);
      a.spreadBloom = Math.max(0, a.spreadBloom - dt * 0.085);

      if (a.reloading) {
        a.reloadTimer -= dt;
        if (a.reloadTimer <= 0) {
          const w = activeWeapon(a);
          const def = WEAPONS[w.id];
          const need = def.mag - w.mag;
          const take = Math.min(need, w.reserve);
          w.mag += take;
          w.reserve -= take;
          a.reloading = false;
        }
      }

      if (a.isPlayer) updatePlayer(a, dt);
      else updateBot(a, dt);

      a.x += a.vx * dt;
      a.y += a.vy * dt;
      resolveObstacles(a);
    }

    // Separate overlapping agents smoothly
    for (let i = 0; i < state.agents.length; i++) {
      const a = state.agents[i];
      if (!a.alive) continue;
      for (let j = i + 1; j < state.agents.length; j++) {
        const b = state.agents[j];
        if (!b.alive) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        const minD = a.r + b.r;
        if (d > 0.01 && d < minD) {
          const push = (minD - d) * 0.5;
          const nx = dx / d;
          const ny = dy / d;
          a.x -= nx * push; a.y -= ny * push;
          b.x += nx * push; b.y += ny * push;
        }
      }
    }

    // Grenades
    for (let i = state.grenades.length - 1; i >= 0; i--) {
      const g = state.grenades[i];
      g.fuse -= dt;
      g.vx *= Math.pow(0.24, dt);
      g.vy *= Math.pow(0.24, dt);
      g.ang += Math.hypot(g.vx, g.vy) * dt * 0.03;

      const nx = g.x + g.vx * dt;
      const ny = g.y + g.vy * dt;
      let hitX = false;
      let hitY = false;
      for (const r of OBSTACLES) {
        if (nx + g.r > r.x && nx - g.r < r.x + r.w && g.y + g.r > r.y && g.y - g.r < r.y + r.h) hitX = true;
        if (g.x + g.r > r.x && g.x - g.r < r.x + r.w && ny + g.r > r.y && ny - g.r < r.y + r.h) hitY = true;
      }
      if (hitX) g.vx *= -0.55; else g.x = nx;
      if (hitY) g.vy *= -0.55; else g.y = ny;

      if (g.fuse <= 0) {
        detonateGrenade(g);
        state.grenades.splice(i, 1);
      }
    }

    // Tracers, particles, shells, shockwaves, popups, pings
    for (let i = state.tracers.length - 1; i >= 0; i--) {
      state.tracers[i].life -= dt;
      if (state.tracers[i].life <= 0) state.tracers.splice(i, 1);
    }
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= Math.pow(0.08, dt);
      pt.vy *= Math.pow(0.08, dt);
      pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.shells.length - 1; i >= 0; i--) {
      const s = state.shells[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= Math.pow(0.03, dt);
      s.vy *= Math.pow(0.03, dt);
      s.ang += s.va * dt;
      s.va *= Math.pow(0.05, dt);
      s.life -= dt;
      if (s.life <= 0) state.shells.splice(i, 1);
    }
    for (let i = state.shockwaves.length - 1; i >= 0; i--) {
      const sw = state.shockwaves[i];
      sw.life -= dt;
      sw.r = sw.maxR * (1 - sw.life / sw.max);
      if (sw.life <= 0) state.shockwaves.splice(i, 1);
    }
    for (let i = state.popups.length - 1; i >= 0; i--) {
      const pp = state.popups[i];
      pp.y += pp.vy * dt;
      pp.life -= dt;
      if (pp.life <= 0) state.popups.splice(i, 1);
    }
    for (let i = state.pings.length - 1; i >= 0; i--) {
      state.pings[i].life -= dt;
      if (state.pings[i].life <= 0) state.pings.splice(i, 1);
    }

    // Smooth camera follow (with tactical mouse look lead)
    const focus = getCameraFocus();
    if (focus) {
      let tx = focus.x;
      let ty = focus.y;
      if (focus.isPlayer && !state.buyOpen && !state.scoreOpen) {
        const leadX = (input.mx - state.viewW / 2) * 0.22;
        const leadY = (input.my - state.viewH / 2) * 0.22;
        tx += clamp(leadX, -135, 135);
        ty += clamp(leadY, -90, 90);
      }
      state.camX += (tx - state.camX) * Math.min(1, dt * 8.5);
      state.camY += (ty - state.camY) * Math.min(1, dt * 8.5);
      const halfW = state.viewW / (2 * state.scale);
      const halfH = state.viewH / (2 * state.scale);
      if (WORLD_W > halfW * 2) state.camX = clamp(state.camX, halfW, WORLD_W - halfW);
      else state.camX = WORLD_W / 2;
      if (WORLD_H > halfH * 2) state.camY = clamp(state.camY, halfH, WORLD_H - halfH);
      else state.camY = WORLD_H / 2;
    }

    // Update FX overlays
    const p = getPlayer();
    const lowHp = p && p.alive && p.hp <= 30 ? (0.3 + Math.sin(performance.now() * 0.008) * 0.14) : 0;
    ui.damageVig.style.opacity = Math.max(state.hurtAlpha, lowHp).toFixed(2);
    ui.flashOverlay.style.opacity = state.flashAlpha.toFixed(2);
    ui.roundTint.style.opacity = state.phase === 'buy' ? '1' : '0';

    if (state.scoreOpen) renderScoreboard();
    updateHUD();
  }

  function getCameraFocus() {
    const p = getPlayer();
    if (p && p.alive) return p;
    return state.agents.find((a) => a.team === TEAM_ALFA && a.alive) || state.agents.find((a) => a.alive) || p;
  }

  // ==================== RENDERING ====================
  function render() {
    const w = state.viewW;
    const h = state.viewH;
    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, w, h);

    const sx = state.shake > 0 ? rand(-state.shake, state.shake) : 0;
    const sy = state.shake > 0 ? rand(-state.shake, state.shake) : 0;

    ctx.save();
    ctx.translate(w / 2 + sx, h / 2 + sy);
    ctx.scale(state.scale, state.scale);
    ctx.translate(-state.camX, -state.camY);

    // Arena floor
    ctx.fillStyle = COLORS.floor;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // Neon tactical grid
    ctx.strokeStyle = COLORS.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= WORLD_W; x += 64) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, WORLD_H);
    }
    for (let y = 0; y <= WORLD_H; y += 64) {
      ctx.moveTo(0, y);
      ctx.lineTo(WORLD_W, y);
    }
    ctx.stroke();

    // Subtle team ambient glow
    const alfaGlow = ctx.createRadialGradient(120, 500, 40, 120, 500, 460);
    alfaGlow.addColorStop(0, 'rgba(0, 240, 255, 0.09)');
    alfaGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = alfaGlow;
    ctx.fillRect(0, 0, 620, WORLD_H);

    const omegaGlow = ctx.createRadialGradient(1480, 500, 40, 1480, 500, 460);
    omegaGlow.addColorStop(0, 'rgba(255, 42, 109, 0.09)');
    omegaGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = omegaGlow;
    ctx.fillRect(980, 0, 620, WORLD_H);

    // Site zones (A, B, MID)
    for (const z of SITE_ZONES) {
      ctx.fillStyle = z.color;
      ctx.fillRect(z.x, z.y, z.w, z.h);
      ctx.strokeStyle = z.stroke;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(z.x, z.y, z.w, z.h);
      ctx.setLineDash([]);
      ctx.fillStyle = z.stroke;
      ctx.font = '900 44px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(z.label, z.x + z.w / 2, z.y + z.h / 2);
    }

    // Floor decals
    for (const d of state.decals) {
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shell casings
    for (const s of state.shells) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.ang);
      ctx.globalAlpha = clamp(s.life, 0, 1);
      ctx.fillStyle = s.color;
      ctx.fillRect(-3, -1.2, 6, 2.4);
      ctx.restore();
    }

    // Soft vision flashlight cone for player
    const viewer = getCameraFocus();
    if (viewer && viewer.alive && state.screen === 'playing') {
      ctx.save();
      ctx.translate(viewer.x, viewer.y);
      ctx.rotate(viewer.angle);
      const cone = ctx.createRadialGradient(0, 0, 10, 0, 0, 440);
      cone.addColorStop(0, 'rgba(0, 240, 255, 0.13)');
      cone.addColorStop(1, 'transparent');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 440, -0.52, 0.52);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Shockwaves
    for (const sw of state.shockwaves) {
      const alpha = sw.life / sw.max;
      ctx.save();
      ctx.globalAlpha = alpha * 0.75;
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 4 * alpha + 1;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Walls & crates with drop shadow and neon trim
    for (const r of OBSTACLES) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fillRect(r.x + 8, r.y + 10, r.w, r.h);

      if (r.kind === 'crate') {
        ctx.fillStyle = COLORS.crateFill;
        ctx.fillRect(r.x, r.y, r.w, r.h);
        ctx.strokeStyle = COLORS.crateEdge;
        ctx.lineWidth = 2;
        ctx.strokeRect(r.x + 1, r.y + 1, r.w - 2, r.h - 2);
        // X-brace detail
        ctx.strokeStyle = 'rgba(255, 157, 46, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(r.x + 6, r.y + 6);
        ctx.lineTo(r.x + r.w - 6, r.y + r.h - 6);
        ctx.moveTo(r.x + r.w - 6, r.y + 6);
        ctx.lineTo(r.x + 6, r.y + r.h - 6);
        ctx.stroke();
      } else if (r.kind === 'pillar') {
        ctx.fillStyle = '#18142e';
        ctx.fillRect(r.x, r.y, r.w, r.h);
        ctx.strokeStyle = COLORS.amber;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(r.x + 1, r.y + 1, r.w - 2, r.h - 2);
        ctx.fillStyle = 'rgba(255, 184, 0, 0.14)';
        ctx.fillRect(r.x + 12, r.y + 12, r.w - 24, r.h - 24);
      } else {
        ctx.fillStyle = COLORS.wallFill;
        ctx.fillRect(r.x, r.y, r.w, r.h);
        ctx.fillStyle = COLORS.wallTop;
        ctx.fillRect(r.x + 4, r.y + 4, Math.max(0, r.w - 8), Math.max(0, r.h - 8));
        const edgeColor = r.x < WORLD_W * 0.42
          ? 'rgba(0, 240, 255, 0.42)'
          : r.x > WORLD_W * 0.58
            ? 'rgba(255, 42, 109, 0.42)'
            : 'rgba(130, 175, 255, 0.38)';
        ctx.strokeStyle = edgeColor;
        ctx.lineWidth = 2;
        ctx.strokeRect(r.x + 1, r.y + 1, r.w - 2, r.h - 2);
      }
    }

    // Bullet tracers
    for (const tr of state.tracers) {
      ctx.save();
      ctx.globalAlpha = clamp(tr.life / tr.maxLife, 0, 1);
      ctx.strokeStyle = tr.color;
      ctx.lineWidth = tr.width;
      ctx.shadowColor = tr.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(tr.x1, tr.y1);
      ctx.lineTo(tr.x2, tr.y2);
      ctx.stroke();
      ctx.restore();
    }

    // Tactical aim guide line from player to cursor (so aim direction is always unmistakable)
    if (viewer && viewer.isPlayer && viewer.alive && state.screen === 'playing' && !state.buyOpen && !state.scoreOpen && !input.touchActive) {
      const def = activeDef(viewer);
      const dx = Math.cos(viewer.angle);
      const dy = Math.sin(viewer.angle);
      const wx = state.camX + (input.mx - state.viewW / 2) / state.scale;
      const wy = state.camY + (input.my - state.viewH / 2) / state.scale;
      const aimDist = Math.min(dist(viewer.x, viewer.y, wx, wy), 520);
      const hit = castWallRay(viewer.x + dx * (def.len + 4), viewer.y + dy * (def.len + 4), dx, dy, Math.max(0, aimDist - def.len - 4));
      ctx.save();
      ctx.strokeStyle = 'rgba(57, 255, 20, 0.22)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.moveTo(viewer.x + dx * (def.len + 4), viewer.y + dy * (def.len + 4));
      ctx.lineTo(viewer.x + dx * (def.len + 4 + hit.t), viewer.y + dy * (def.len + 4 + hit.t));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Agents — all players are always clearly visible!
    // Enemies behind walls are slightly translucent with a crisp tactical ring so nobody disappears.
    for (const a of state.agents) {
      if (!a.alive) continue;
      let behindWall = false;
      if (viewer && a.team !== viewer.team && state.screen === 'playing') {
        behindWall = !hasLineOfSight(viewer.x, viewer.y, a.x, a.y);
      }
      drawAgent(a, behindWall);
    }

    // Grenades
    for (const g of state.grenades) {
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.ang);
      const col = g.type === 'he' ? COLORS.amber : '#e6faff';
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(0, 0, g.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // Particles
    for (const pt of state.particles) {
      ctx.save();
      ctx.globalAlpha = clamp(pt.life / pt.max, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Damage popups
    for (const pp of state.popups) {
      ctx.save();
      ctx.globalAlpha = clamp(pp.life / 0.72, 0, 1);
      ctx.font = pp.big ? '900 17px Segoe UI, sans-serif' : '800 13px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = pp.color;
      ctx.shadowColor = pp.color;
      ctx.shadowBlur = 8;
      ctx.fillText(pp.text, pp.x, pp.y);
      ctx.restore();
    }

    ctx.restore();

    // Dynamic neon crosshair on screen space
    if (state.screen === 'playing' && !state.buyOpen && !state.scoreOpen && !input.touchActive) {
      drawCrosshair();
    }

    // Radar minimap
    if (state.screen === 'playing') {
      renderRadar();
    }
  }

  function drawAgent(a, behindWall = false) {
    const def = activeDef(a);
    const col = a.team === TEAM_ALFA ? COLORS.alfa : COLORS.omega;
    const dark = a.team === TEAM_ALFA ? COLORS.alfaDark : COLORS.omegaDark;

    // AWP laser sight
    if (def.laser && a.alive && !behindWall) {
      const dx = Math.cos(a.angle);
      const dy = Math.sin(a.angle);
      const hit = castWallRay(a.x + dx * 28, a.y + dy * 28, dx, dy, 1000);
      ctx.save();
      ctx.strokeStyle = a.team === TEAM_ALFA ? 'rgba(0, 240, 255, 0.35)' : 'rgba(255, 42, 109, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(a.x + dx * 28, a.y + dy * 28);
      ctx.lineTo(a.x + dx * (28 + hit.t), a.y + dy * (28 + hit.t));
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.globalAlpha = behindWall ? 0.72 : 1;

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
    ctx.beginPath();
    ctx.arc(3, 5, a.r + 1, 0, Math.PI * 2);
    ctx.fill();

    // High-contrast team ring so every player stands out clearly
    if (a.isPlayer) {
      ctx.strokeStyle = 'rgba(255, 184, 0, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, a.r + 6, 0, Math.PI * 2);
      ctx.stroke();
    } else if (a.team === TEAM_OMEGA) {
      ctx.strokeStyle = behindWall ? 'rgba(255, 42, 109, 0.65)' : 'rgba(255, 42, 109, 0.38)';
      ctx.lineWidth = 1.8;
      if (behindWall) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, a.r + 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.rotate(a.angle);

    // Shoulders
    ctx.fillStyle = a.hurtTimer > 0 ? '#ffffff' : dark;
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(-10, -15, 20, 30, 9);
    ctx.fill();
    ctx.stroke();

    // Weapon barrel
    ctx.fillStyle = '#e6f2ff';
    ctx.fillRect(6, 2, def.len, def.id === 'awp' ? 5 : 4);
    ctx.fillStyle = col;
    ctx.fillRect(10, 3, Math.min(12, def.len - 6), 2);

    // Muzzle flash
    if (a.muzzleTimer > 0) {
      ctx.save();
      ctx.fillStyle = '#fff5c2';
      ctx.shadowColor = COLORS.amber;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(def.len + 10, 4, def.id === 'awp' ? 12 : 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Helmet & neon visor
    ctx.fillStyle = '#0e1629';
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.roundRect(4, -5, 5, 10, 2);
    ctx.fill();

    ctx.restore();

    // Blind indicator
    if (a.blindTimer > 0) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 11px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('KO‘R!', a.x, a.y - 34);
    }

    // Overhead HP bar & name (always shown cleanly for teammates and enemies!)
    if (!a.isPlayer) {
      const bw = 34;
      ctx.fillStyle = 'rgba(0,0,0,0.72)';
      ctx.fillRect(a.x - bw / 2, a.y - 28, bw, 4);
      ctx.fillStyle = a.team === TEAM_ALFA ? COLORS.cyan : COLORS.pink;
      ctx.fillRect(a.x - bw / 2, a.y - 28, bw * (a.hp / a.maxHp), 4);

      ctx.fillStyle = a.team === TEAM_ALFA ? 'rgba(0, 240, 255, 0.92)' : 'rgba(255, 92, 145, 0.95)';
      ctx.font = '700 10px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(a.name, a.x, a.y - 32);
    }
  }

  function drawCrosshair() {
    const p = getPlayer();
    const x = input.mx;
    const y = input.my;
    let gap = 8;
    let aimAng = 0;
    let onEnemy = false;

    if (p && p.alive) {
      const moving = Math.hypot(p.vx, p.vy) > 45;
      gap = 8 + p.spreadBloom * 175 + (moving ? 5 : 0);
      aimAng = p.angle;
      const wx = state.camX + (input.mx - state.viewW / 2) / state.scale;
      const wy = state.camY + (input.my - state.viewH / 2) / state.scale;
      onEnemy = state.agents.some((a) => a.alive && a.team !== p.team && dist(wx, wy, a.x, a.y) < a.r + 12);
    }

    const mainCol = onEnemy ? '#ff2a6d' : '#00f0ff';

    ctx.save();
    ctx.translate(x, y);

    // Outer tactical rotating reticle aligned to player's aim angle
    ctx.save();
    ctx.rotate(aimAng);
    ctx.strokeStyle = mainCol;
    ctx.shadowColor = mainCol;
    ctx.shadowBlur = 10;
    ctx.lineWidth = 2;

    // Rotating arc segments
    const ringR = gap + 6;
    ctx.beginPath();
    ctx.arc(0, 0, ringR, -0.55, 0.55);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, ringR, Math.PI - 0.55, Math.PI + 0.55);
    ctx.stroke();

    // Forward directional chevron arrow (shows exact facing/aim rotation!)
    ctx.fillStyle = mainCol;
    ctx.beginPath();
    ctx.moveTo(ringR + 8, 0);
    ctx.lineTo(ringR + 1, -4.5);
    ctx.lineTo(ringR + 3, 0);
    ctx.lineTo(ringR + 1, 4.5);
    ctx.closePath();
    ctx.fill();

    // 4 crisp ticks aligned with aim axes
    const tick = 6;
    ctx.beginPath();
    ctx.moveTo(gap, 0); ctx.lineTo(gap + tick, 0);
    ctx.moveTo(-gap, 0); ctx.lineTo(-gap - tick, 0);
    ctx.moveTo(0, gap); ctx.lineTo(0, gap + tick);
    ctx.moveTo(0, -gap); ctx.lineTo(0, -gap - tick);
    ctx.stroke();
    ctx.restore();

    // Crisp center dot
    ctx.fillStyle = onEnemy ? '#ff2a6d' : '#39ff14';
    ctx.shadowColor = onEnemy ? '#ff2a6d' : '#39ff14';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Reload progress arc
    if (p && p.reloading) {
      const def = activeDef(p);
      const prog = 1 - p.reloadTimer / def.reload;
      ctx.strokeStyle = COLORS.amber;
      ctx.shadowColor = COLORS.amber;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, gap + 15, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2);
      ctx.stroke();
    }

    // Hitmarker X
    if (state.hitmarker > 0) {
      ctx.strokeStyle = state.hitmarkerKill || state.hitmarkerHs ? COLORS.pink : '#ffffff';
      ctx.shadowColor = state.hitmarkerKill ? COLORS.pink : '#ffffff';
      ctx.lineWidth = state.hitmarkerKill ? 3 : 2;
      const a = 5;
      const b = state.hitmarkerKill ? 14 : 10;
      ctx.beginPath();
      ctx.moveTo(-b, -b); ctx.lineTo(-a, -a);
      ctx.moveTo(b, -b); ctx.lineTo(a, -a);
      ctx.moveTo(-b, b); ctx.lineTo(-a, a);
      ctx.moveTo(b, b); ctx.lineTo(a, a);
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderRadar() {
    const rw = radarCanvas.width;
    const rh = radarCanvas.height;
    const sx = rw / WORLD_W;
    const sy = rh / WORLD_H;

    rctx.fillStyle = 'rgba(5, 9, 20, 0.96)';
    rctx.fillRect(0, 0, rw, rh);

    // Walls
    rctx.fillStyle = 'rgba(85, 130, 185, 0.42)';
    for (const r of OBSTACLES) {
      rctx.fillRect(r.x * sx, r.y * sy, Math.max(1, r.w * sx), Math.max(1, r.h * sy));
    }

    // Sites
    rctx.fillStyle = 'rgba(0, 240, 255, 0.25)';
    rctx.font = '800 9px Segoe UI, sans-serif';
    rctx.textAlign = 'center';
    rctx.fillText('A', 800 * sx, 145 * sy);
    rctx.fillStyle = 'rgba(255, 42, 109, 0.35)';
    rctx.fillText('B', 800 * sx, 865 * sy);

    // Firing pings
    for (const pg of state.pings) {
      rctx.save();
      rctx.globalAlpha = clamp(pg.life / pg.max, 0, 1);
      rctx.strokeStyle = pg.color;
      rctx.lineWidth = 1.4;
      rctx.beginPath();
      rctx.arc(pg.x * sx, pg.y * sy, 3 + (1 - pg.life / pg.max) * 7, 0, Math.PI * 2);
      rctx.stroke();
      rctx.restore();
    }

    const viewer = getCameraFocus();
    for (const a of state.agents) {
      if (!a.alive) continue;
      if (a.team === TEAM_ALFA) {
        rctx.fillStyle = a.isPlayer ? COLORS.amber : COLORS.cyan;
        rctx.beginPath();
        rctx.arc(a.x * sx, a.y * sy, a.isPlayer ? 3.5 : 2.6, 0, Math.PI * 2);
        rctx.fill();
      } else {
        const visible = viewer && hasLineOfSight(viewer.x, viewer.y, a.x, a.y);
        rctx.fillStyle = visible ? COLORS.pink : 'rgba(255, 42, 109, 0.52)';
        rctx.beginPath();
        rctx.arc(a.x * sx, a.y * sy, visible ? 3.2 : 2.4, 0, Math.PI * 2);
        rctx.fill();
      }
    }
  }

  // ==================== HUD SYNC ====================
  function updateHUD() {
    const p = getPlayer();
    ui.scoreAlfa.textContent = state.mode === 'dm' && p ? p.kills : state.scoreAlfa;
    ui.scoreOmega.textContent = state.mode === 'dm'
      ? Math.max(0, ...state.agents.filter((a) => a.team === TEAM_OMEGA).map((a) => a.kills))
      : state.scoreOmega;

    // Alive pips
    const makePips = (el, team) => {
      const list = state.agents.filter((a) => a.team === team);
      if (el.children.length !== list.length) {
        el.innerHTML = '';
        for (let i = 0; i < list.length; i++) {
          const d = document.createElement('div');
          d.className = 'pip';
          el.appendChild(d);
        }
      }
      list.forEach((a, i) => {
        el.children[i].classList.toggle('alive', a.alive);
      });
    };
    makePips(ui.alfaPips, TEAM_ALFA);
    makePips(ui.omegaPips, TEAM_OMEGA);

    // Timer
    const sec = Math.max(0, Math.ceil(state.phaseTimer));
    const mm = Math.floor(sec / 60);
    const ss = sec % 60;
    ui.timer.textContent = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
    ui.timer.classList.toggle('danger', state.phase === 'live' && sec <= 15);
    ui.phase.textContent = state.mode === 'dm'
      ? 'DM REJIMI'
      : state.phase === 'buy'
        ? `XARID • R${state.roundNum}`
        : `RAUND ${state.roundNum}`;

    ui.buyHint.classList.toggle('hidden', !(state.mode === 'round' && state.phase === 'buy' && !state.buyOpen));
    ui.spectateBar.classList.toggle('hidden', !p || p.alive);
    if (p && !p.alive && state.mode === 'dm') {
      ui.spectateText.textContent = `TIRILISH: ${Math.max(1, Math.ceil(p.respawnTimer))}s`;
    } else if (p && !p.alive) {
      ui.spectateText.textContent = 'KUZATILMOQDA — KEYINGI RAUNDGA TAYYORLANING';
    }

    if (!p) return;
    ui.hpFill.style.width = `${clamp(p.hp, 0, p.maxHp) / p.maxHp * 100}%`;
    ui.hpFill.classList.toggle('low', p.hp <= 30);
    ui.hpText.textContent = p.hp;
    ui.armorFill.style.width = `${p.armor}%`;
    ui.armorText.textContent = p.armor;
    ui.moneyVal.textContent = state.mode === 'dm' ? '∞' : `$${p.money}`;

    const w = activeWeapon(p);
    const def = WEAPONS[w.id];
    ui.weaponName.textContent = def.name;
    ui.weaponTag.textContent = p.reloading ? 'O‘Q TO‘LMOQDA...' : def.tag;
    ui.ammoMag.textContent = w.mag;
    ui.ammoMag.classList.toggle('low', w.mag <= Math.ceil(def.mag * 0.25));
    ui.ammoReserve.textContent = w.reserve;
    ui.heCount.textContent = p.he;
    ui.flashCount.textContent = p.flash;

    document.querySelectorAll('.slot-btn[data-slot]').forEach((btn) => {
      const s = Number(btn.dataset.slot);
      btn.classList.toggle('active', p.slot === s);
      btn.style.opacity = p.weapons[s] ? '1' : '0.35';
    });
  }

  // ==================== MAIN LOOP ====================
  let lastTs = 0;
  function loop(ts) {
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000 || 0.016));
    lastTs = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // ==================== EVENTS ====================
  window.addEventListener('resize', resize);

  const onPointerMove = (e) => {
    input.mx = e.clientX;
    input.my = e.clientY;
    if (e.pointerType === 'mouse' && input.touchActive) {
      input.touchActive = false;
      ui.touchControls.classList.add('hidden');
    }
  };
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('mousemove', onPointerMove);

  window.addEventListener('mousedown', (e) => {
    if (e.button === 0) {
      sound.unlock();
      if (state.screen === 'playing' && !state.buyOpen && !state.scoreOpen) {
        input.mouseDown = true;
        input.justShot = true;
      }
    } else if (e.button === 2 && state.screen === 'playing' && !state.buyOpen) {
      const p = getPlayer();
      if (p && p.he > 0) throwGrenade(p, 'he');
    }
  });

  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) input.mouseDown = false;
  });

  window.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('keydown', (e) => {
    sound.unlock();
    if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }
    input.keys.add(e.code);

    if (state.screen === 'playing') {
      const p = getPlayer();
      if (state.buyOpen) {
        if (e.code === 'KeyB' || e.code === 'Escape') closeBuyMenu();
        const found = BUY_ITEMS.find((it) => `Digit${it.key}` === e.code);
        if (found) buyItem(found);
        return;
      }

      if (e.code === 'KeyB') openBuyMenu();
      else if (e.code === 'KeyR' && p) startReload(p);
      else if (e.code === 'Digit1' && p) switchSlot(p, 0);
      else if (e.code === 'Digit2' && p) switchSlot(p, 1);
      else if (e.code === 'KeyQ' && p) switchSlot(p, p.slot === 0 ? (p.weapons[1] ? 1 : 0) : 0);
      else if (e.code === 'KeyG' && p) throwGrenade(p, 'he');
      else if (e.code === 'KeyF' && p) throwGrenade(p, 'flash');
      else if (e.code === 'KeyM') toggleSound();
      else if (e.code === 'Space' && state.phase === 'buy') {
        state.phaseTimer = 0.05;
      } else if (e.code === 'Tab') {
        openScoreboard();
      } else if (e.code === 'KeyP' || e.code === 'Escape') {
        togglePause();
      }
    } else if (state.screen === 'paused' && (e.code === 'KeyP' || e.code === 'Escape')) {
      togglePause();
    }
  });

  window.addEventListener('keyup', (e) => {
    input.keys.delete(e.code);
    if (e.code === 'Tab' && state.scoreOpen) closeScoreboard();
  });

  function togglePause() {
    if (state.screen === 'playing') {
      state.screen = 'paused';
      document.body.classList.add('show-cursor');
      ui.pauseOverlay.classList.remove('hidden');
    } else if (state.screen === 'paused') {
      state.screen = 'playing';
      document.body.classList.remove('show-cursor');
      ui.pauseOverlay.classList.add('hidden');
    }
  }

  function toggleSound() {
    const m = sound.toggleMute();
    $('btn-sound').textContent = m ? '🔇' : '🔊';
  }

  // Menu buttons
  document.querySelectorAll('#mode-select .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#mode-select .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.mode = btn.dataset.mode;
    });
  });

  document.querySelectorAll('#diff-select .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#diff-select .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.diff = btn.dataset.diff;
    });
  });

  $('btn-start').addEventListener('click', initMatch);
  $('btn-play-again').addEventListener('click', initMatch);
  $('btn-restart').addEventListener('click', initMatch);
  $('btn-resume').addEventListener('click', togglePause);
  $('btn-pause').addEventListener('click', togglePause);
  $('btn-sound').addEventListener('click', toggleSound);
  $('btn-score').addEventListener('click', () => state.scoreOpen ? closeScoreboard() : openScoreboard());
  $('btn-open-buy').addEventListener('click', openBuyMenu);
  $('btn-skip-buy').addEventListener('click', () => { if (state.phase === 'buy') state.phaseTimer = 0.05; });
  $('btn-close-buy').addEventListener('click', closeBuyMenu);

  const toMenu = () => {
    state.screen = 'menu';
    document.body.classList.add('show-cursor');
    ui.hud.classList.add('hidden');
    ui.pauseOverlay.classList.add('hidden');
    ui.endOverlay.classList.add('hidden');
    ui.buyOverlay.classList.add('hidden');
    ui.startOverlay.classList.remove('hidden');
  };
  $('btn-to-menu').addEventListener('click', toMenu);
  $('btn-end-menu').addEventListener('click', toMenu);

  document.querySelectorAll('.slot-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = getPlayer();
      if (!p) return;
      if (btn.dataset.slot !== undefined) switchSlot(p, Number(btn.dataset.slot));
      else if (btn.dataset.action === 'he') throwGrenade(p, 'he');
      else if (btn.dataset.action === 'flash') throwGrenade(p, 'flash');
      else if (btn.dataset.action === 'buy') openBuyMenu();
    });
  });

  // Touch joysticks
  function bindJoy(zoneId, knobId, target, isAim) {
    const zone = $(zoneId);
    const knob = $(knobId);
    const maxR = 38;
    const handleMove = (cx, cy) => {
      const dx = cx - target.ox;
      const dy = cy - target.oy;
      const d = Math.hypot(dx, dy);
      const cl = Math.min(d, maxR);
      const ang = Math.atan2(dy, dx);
      target.x = d > 1 ? Math.cos(ang) * (cl / maxR) : 0;
      target.y = d > 1 ? Math.sin(ang) * (cl / maxR) : 0;
      knob.style.transform = `translate(calc(-50% + ${target.x * maxR}px), calc(-50% + ${target.y * maxR}px))`;
      if (isAim) {
        target.firing = cl > 14;
        if (target.firing) input.justShot = true;
      }
    };
    zone.addEventListener('touchstart', (e) => {
      sound.unlock();
      const t = e.changedTouches[0];
      const rect = zone.getBoundingClientRect();
      target.id = t.identifier;
      target.ox = rect.left + rect.width / 2;
      target.oy = rect.top + rect.height / 2;
      handleMove(t.clientX, t.clientY);
    }, { passive: false });
    zone.addEventListener('touchmove', (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === target.id) handleMove(t.clientX, t.clientY);
      }
    }, { passive: false });
    const end = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === target.id) {
          target.id = null; target.x = 0; target.y = 0;
          if (isAim) target.firing = false;
          knob.style.transform = 'translate(-50%, -50%)';
        }
      }
    };
    zone.addEventListener('touchend', end);
    zone.addEventListener('touchcancel', end);
  }
  bindJoy('joy-left', 'joy-left-knob', input.joyMove, false);
  bindJoy('joy-right', 'joy-right-knob', input.joyAim, true);

  $('t-reload').addEventListener('click', () => { const p = getPlayer(); if (p) startReload(p); });
  $('t-he').addEventListener('click', () => { const p = getPlayer(); if (p) throwGrenade(p, 'he'); });
  $('t-flash').addEventListener('click', () => { const p = getPlayer(); if (p) throwGrenade(p, 'flash'); });
  $('t-buy').addEventListener('click', openBuyMenu);
  $('t-swap').addEventListener('click', () => { const p = getPlayer(); if (p) switchSlot(p, p.slot === 0 ? (p.weapons[1] ? 1 : 0) : 0); });

  // ==================== BOOT ====================
  document.body.classList.add('show-cursor');
  resize();
  requestAnimationFrame(loop);
})();
