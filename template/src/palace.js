// Parameterized Han Palace architectural backdrop shared across 4 narrative skins
import { W, H, hash } from './utils.js';

const THEMES = {
  royal: {
    bgTop: '#160d09',
    bgBot: '#29150d',
    wall: '#2b180f',
    wallAccent: '#3e2315',
    pillarA: '#4a1c12',
    pillarB: '#1d0b08',
    gold: '#c89b4b',
    floorA: '#35160e',
    floorB: '#140806',
    carpet: '#471510',
    glow: 'rgba(255, 175, 76, 0.24)',
    cloud: 'rgba(210, 165, 92, 0.14)',
  },
  regency: {
    bgTop: '#24140b',
    bgBot: '#381c0f',
    wall: '#3a2013',
    wallAccent: '#522e19',
    pillarA: '#5f2516',
    pillarB: '#260e08',
    gold: '#deb05b',
    floorA: '#4a1d11',
    floorB: '#1e0b07',
    carpet: '#5e1a12',
    glow: 'rgba(255, 198, 102, 0.34)',
    cloud: 'rgba(232, 188, 106, 0.18)',
  },
  mourning: {
    bgTop: '#0d131a',
    bgBot: '#18212b',
    wall: '#1a2430',
    wallAccent: '#263445',
    pillarA: '#232e3b',
    pillarB: '#0f161e',
    gold: '#7b8a9c',
    floorA: '#1d2733',
    floorB: '#0c1118',
    carpet: '#16202b',
    glow: 'rgba(170, 200, 232, 0.14)',
    cloud: 'rgba(180, 202, 226, 0.13)',
  },
  luoyang: {
    bgTop: '#2a120a',
    bgBot: '#4a1d0f',
    wall: '#452213',
    wallAccent: '#63331c',
    pillarA: '#702414',
    pillarB: '#2f0e08',
    gold: '#e8b65c',
    floorA: '#5a2614',
    floorB: '#240c06',
    carpet: '#6e1911',
    glow: 'rgba(255, 164, 72, 0.36)',
    cloud: 'rgba(240, 192, 110, 0.18)',
  },
};

function drawCloudScrolls(ctx, x, y, w, h, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  const cols = 4;
  const rows = 8;
  const cw = w / cols;
  const ch = h / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = x + (c + 0.5) * cw;
      const cy = y + (r + 0.5) * ch;
      ctx.beginPath();
      ctx.arc(cx - 12, cy, 11, 0, Math.PI * 1.45);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 12, cy + 4, 9, Math.PI, Math.PI * 2.55);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawCandle(ctx, x, y, t, seed, cool = false, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const flicker = Math.sin(t * 9.5 + seed * 11) * 0.12 + Math.sin(t * 17.3 + seed * 3) * 0.06;

  // Stand
  ctx.fillStyle = cool ? '#606d7a' : '#8e6b34';
  ctx.fillRect(-5, 0, 10, 128);
  ctx.beginPath();
  ctx.ellipse(0, 128, 30, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-24, 0);
  ctx.lineTo(24, 0);
  ctx.lineTo(14, 16);
  ctx.lineTo(-14, 16);
  ctx.closePath();
  ctx.fill();

  // Warm halo
  const gr = ctx.createRadialGradient(0, -24, 4, 0, -24, 105 * (1 + flicker * 0.4));
  gr.addColorStop(0, cool ? 'rgba(255, 240, 185, 0.72)' : 'rgba(255, 196, 86, 0.75)');
  gr.addColorStop(0.45, cool ? 'rgba(255, 200, 105, 0.22)' : 'rgba(255, 130, 35, 0.25)');
  gr.addColorStop(1, 'rgba(255, 120, 20, 0)');
  ctx.fillStyle = gr;
  ctx.beginPath();
  ctx.arc(0, -24, 110, 0, Math.PI * 2);
  ctx.fill();

  // Flame tear
  ctx.beginPath();
  ctx.moveTo(0, -52 - flicker * 14);
  ctx.quadraticCurveTo(14, -22, 0, -4);
  ctx.quadraticCurveTo(-14, -22, 0, -52 - flicker * 14);
  ctx.fillStyle = '#ffe58f';
  ctx.fill();
  ctx.restore();
}

export function drawPalace(ctx, t, skin = 'royal', opts = {}) {
  const th = THEMES[skin] || THEMES.royal;
  const horizonY = opts.horizonY ?? 740;

  // Base backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, th.bgTop);
  bg.addColorStop(1, th.bgBot);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Perspective floor
  const fg = ctx.createLinearGradient(0, horizonY, 0, H);
  fg.addColorStop(0, th.floorA);
  fg.addColorStop(1, th.floorB);
  ctx.fillStyle = fg;
  ctx.fillRect(0, horizonY, W, H - horizonY);

  // Subtle floor grid tiles
  ctx.strokeStyle = 'rgba(255, 220, 160, 0.06)';
  ctx.lineWidth = 1.5;
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(W * 0.5 + i * 115, horizonY);
    ctx.lineTo(W * 0.5 + i * 260, H);
    ctx.stroke();
  }
  for (let r = 1; r <= 5; r++) {
    const ry = horizonY + Math.pow(r / 5, 1.55) * (H - horizonY);
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(W, ry);
    ctx.stroke();
  }

  // Central carpet runner
  ctx.fillStyle = th.carpet;
  ctx.beginPath();
  ctx.moveTo(W * 0.5 - 210, horizonY);
  ctx.lineTo(W * 0.5 + 210, horizonY);
  ctx.lineTo(W * 0.5 + 390, H);
  ctx.lineTo(W * 0.5 - 390, H);
  ctx.closePath();
  ctx.fill();

  // Rear lattice windows on left & right
  const drawLattice = (x0, w) => {
    ctx.fillStyle = th.wall;
    ctx.fillRect(x0, 90, w, horizonY - 90);
    ctx.strokeStyle = 'rgba(255, 224, 170, 0.1)';
    ctx.lineWidth = 2;
    for (let x = x0; x <= x0 + w; x += 56) {
      ctx.beginPath();
      ctx.moveTo(x, 90);
      ctx.lineTo(x, horizonY);
      ctx.stroke();
    }
    for (let y = 130; y < horizonY; y += 68) {
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x0 + w, y);
      ctx.stroke();
    }
  };
  drawLattice(80, 440);
  drawLattice(W - 520, 440);

  // Central three-panel Han cloud screen
  const sx = W * 0.5 - 410;
  const sw = 820;
  ctx.fillStyle = th.wallAccent;
  ctx.fillRect(sx, 75, sw, horizonY - 75);
  ctx.strokeStyle = th.gold;
  ctx.lineWidth = 3;
  ctx.strokeRect(sx, 75, sw, horizonY - 75);
  for (let p = 0; p < 3; p++) {
    const px = sx + p * (sw / 3);
    ctx.strokeStyle = 'rgba(218, 174, 96, 0.35)';
    ctx.strokeRect(px + 8, 84, sw / 3 - 16, horizonY - 98);
    drawCloudScrolls(ctx, px + 14, 94, sw / 3 - 28, horizonY - 120, th.cloud);
  }

  // Top roof beam & brackets (dougong silhouettes)
  ctx.fillStyle = '#120806';
  ctx.fillRect(0, 0, W, 86);
  ctx.fillStyle = th.gold;
  ctx.globalAlpha = 0.45;
  ctx.fillRect(0, 82, W, 4);
  ctx.globalAlpha = 1;
  for (let x = 90; x < W; x += 150) {
    ctx.fillStyle = th.pillarB;
    ctx.fillRect(x - 24, 52, 48, 30);
    ctx.fillStyle = th.pillarA;
    ctx.fillRect(x - 36, 36, 72, 18);
  }

  // Four monumental pillars
  const pillarXs = [155, 495, W - 495, W - 155];
  pillarXs.forEach((px, idx) => {
    const pw = idx === 0 || idx === 3 ? 92 : 68;
    const pg = ctx.createLinearGradient(px - pw / 2, 0, px + pw / 2, 0);
    pg.addColorStop(0, th.pillarB);
    pg.addColorStop(0.35, th.pillarA);
    pg.addColorStop(1, th.pillarB);
    ctx.fillStyle = pg;
    ctx.fillRect(px - pw / 2, 82, pw, horizonY - 40);
    // Gold collar band
    ctx.fillStyle = th.gold;
    ctx.globalAlpha = 0.55;
    ctx.fillRect(px - pw / 2 - 4, horizonY - 62, pw + 8, 12);
    ctx.globalAlpha = 1;
  });

  // Central ambient glow
  const cg = ctx.createRadialGradient(W * 0.5, 410, 40, W * 0.5, 460, 740);
  cg.addColorStop(0, th.glow);
  cg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = cg;
  ctx.fillRect(0, 0, W, H);

  // Optional sunbeams (regency scene)
  if (opts.godRays) {
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const rx = 560 + i * 165 + Math.sin(t * 0.6 + i) * 14;
      const g = ctx.createLinearGradient(rx, 0, rx - 150, H * 0.85);
      g.addColorStop(0, 'rgba(255, 224, 150, 0.2)');
      g.addColorStop(1, 'rgba(255, 210, 130, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rx - 32, 0);
      ctx.lineTo(rx + 46, 0);
      ctx.lineTo(rx - 80, H * 0.9);
      ctx.lineTo(rx - 220, H * 0.9);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Optional mourning white banners
  if (opts.mourningBanners) {
    const banners = [430, 680, 960, 1240, 1490];
    banners.forEach((bx, idx) => {
      const sway = Math.sin(t * 1.4 + idx * 1.1) * 10;
      const bh = 590 + (idx % 2) * 55;
      ctx.save();
      const bgGrad = ctx.createLinearGradient(bx - 42, 0, bx + 42, 0);
      bgGrad.addColorStop(0, '#c6d1dc');
      bgGrad.addColorStop(0.5, '#f2f6fa');
      bgGrad.addColorStop(1, '#b9c6d4');
      ctx.fillStyle = bgGrad;
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.moveTo(bx - 38, 0);
      ctx.lineTo(bx + 38, 0);
      ctx.quadraticCurveTo(bx + 38 + sway * 0.5, bh * 0.5, bx + 38 + sway, bh);
      ctx.lineTo(bx + sway, bh - 46);
      ctx.lineTo(bx - 38 + sway, bh);
      ctx.quadraticCurveTo(bx - 38 + sway * 0.5, bh * 0.5, bx - 38, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  // Optional red lanterns (Luoyang banquet)
  if (opts.lanterns) {
    [350, 650, W - 650, W - 350].forEach((lx, idx) => {
      const sway = Math.sin(t * 1.6 + idx * 1.4) * 5;
      ctx.save();
      ctx.translate(lx + sway, 220 + (idx % 2) * 28);
      ctx.strokeStyle = '#d49a42';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -220);
      ctx.lineTo(0, -56);
      ctx.stroke();

      const lg = ctx.createRadialGradient(0, 0, 12, 0, 0, 145);
      lg.addColorStop(0, 'rgba(255, 118, 42, 0.45)');
      lg.addColorStop(1, 'rgba(255, 80, 20, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(0, 0, 145, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#c8341c';
      ctx.beginPath();
      ctx.ellipse(0, 0, 48, 60, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8b658';
      ctx.fillRect(-22, -64, 44, 10);
      ctx.fillRect(-20, 56, 40, 10);
      // Tassels
      ctx.strokeStyle = '#d9983c';
      ctx.lineWidth = 2;
      for (let k = -12; k <= 12; k += 6) {
        ctx.beginPath();
        ctx.moveTo(k, 66);
        ctx.lineTo(k + sway * 0.4, 110);
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  // Side floor candles
  if (opts.candles !== false) {
    const cool = skin === 'mourning';
    drawCandle(ctx, 640, horizonY - 12, t, 1, cool, 0.92);
    drawCandle(ctx, W - 640, horizonY - 12, t, 2, cool, 0.92);
  }

  // Floating palace dust motes (deterministic f(t))
  const moteCount = opts.motes ?? 45;
  ctx.save();
  for (let i = 0; i < moteCount; i++) {
    const baseX = hash(i * 3.1) * W;
    const baseY = hash(i * 7.3) * H;
    const speed = 10 + hash(i * 11.7) * 24;
    const x = (baseX + Math.sin(t * 0.7 + i) * 26 + W) % W;
    const y = (baseY - t * speed + H * 20) % H;
    const r = 1.4 + hash(i * 5.9) * 2.6;
    const a = (0.2 + 0.5 * Math.sin(t * 2.1 + i * 2.3)) * (skin === 'mourning' ? 0.55 : 0.75);
    ctx.fillStyle = skin === 'mourning' ? `rgba(210, 228, 248, ${a})` : `rgba(255, 212, 134, ${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
