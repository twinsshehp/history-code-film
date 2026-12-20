// Early acts: Opening Palace, Flame Wipe, Changban Rescue, and Regency Seal Handover
import {
  W, H, lerp, smooth, easeOutCubic, hash,
  drawVignette, drawHUD, drawClassicalQuote,
} from './utils.js';
import { drawPalace } from './palace.js';
import { drawLiuShanSeated, drawZhugeSpirit } from './chars-palace.js';
import { drawZhaoYunHorse, drawSealHandover } from './chars-action.js';

function drawChuShiBiaoDesk(ctx, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const cx = W * 0.5;
  const y = 768;

  ctx.fillStyle = '#25100b';
  ctx.fillRect(cx - 335, y + 86, 670, 22);
  ctx.fillRect(cx - 280, y + 108, 22, 82);
  ctx.fillRect(cx + 258, y + 108, 22, 82);

  ctx.shadowColor = 'rgba(255, 214, 132, 0.7)';
  ctx.shadowBlur = 28;
  const sg = ctx.createLinearGradient(cx - 285, y, cx + 285, y);
  sg.addColorStop(0, '#c8a66c');
  sg.addColorStop(0.5, '#f6e4bc');
  sg.addColorStop(1, '#c8a66c');
  ctx.fillStyle = sg;
  ctx.fillRect(cx - 285, y - 48, 570, 134);
  ctx.shadowBlur = 0;

  const cols = [
    '出师表',
    '先帝创业未半而中道崩殂',
    '今天下三分益州疲弊',
    '侍中侍郎郭攸之费祎董允',
    '此皆良实志虑忠纯',
    '宫中之事事无大小',
    '悉以咨之然后施行',
    '将军向宠性行淑均',
    '营中之事悉以咨之',
    '亲贤臣远小人',
    '此先汉所以兴隆也',
    '今当远离临表涕零',
  ];
  ctx.fillStyle = '#332011';
  ctx.font = '600 15px "Songti SC", "STSong", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  cols.forEach((txt, ci) => {
    const colX = cx + 248 - ci * 44;
    for (let i = 0; i < Math.min(txt.length, 7); i++) {
      ctx.fillText(txt[i], colX, y - 36 + i * 16);
    }
  });
  ctx.restore();
}

export function drawFlameWipe(ctx, t, progress) {
  if (progress <= 0 || progress >= 1) return;
  const waveY = lerp(H + 180, -240, smooth(progress));
  ctx.save();
  const layers = [
    { col: '#b83214', amp: 70, freq: 0.0085, off: 0, dy: -90 },
    { col: '#df5b1a', amp: 85, freq: 0.011, off: 2.1, dy: -40 },
    { col: '#f29524', amp: 65, freq: 0.014, off: 4.2, dy: 20 },
    { col: '#ffd24c', amp: 45, freq: 0.017, off: 1.3, dy: 80 },
  ];
  layers.forEach((L) => {
    ctx.fillStyle = L.col;
    ctx.beginPath();
    ctx.moveTo(0, H + 40);
    for (let x = 0; x <= W; x += 32) {
      const n = Math.sin(x * L.freq + t * 5.2 + L.off) * L.amp
        + Math.cos(x * L.freq * 1.9 - t * 3.8) * (L.amp * 0.45);
      ctx.lineTo(x, waveY + L.dy + n);
    }
    ctx.lineTo(W, H + 40);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();
}

export function sceneOpening(ctx, t, localT, dur) {
  const zoom = lerp(1.0, 1.055, localT / dur);
  ctx.save();
  ctx.translate(W * 0.5, H * 0.5);
  ctx.scale(zoom, zoom);
  ctx.translate(-W * 0.5, -H * 0.5);

  drawPalace(ctx, t, 'royal', { horizonY: 750 });

  ctx.strokeStyle = 'rgba(218, 128, 56, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(180, 775, 420, 145);
  ctx.strokeStyle = 'rgba(110, 178, 240, 0.52)';
  ctx.strokeRect(W - 600, 775, 420, 145);

  drawLiuShanSeated(ctx, 390, 735, t, 1.05);
  drawZhugeSpirit(ctx, W - 390, 718, t, 1.05, 0.88 * easeOutCubic(localT / 1.1));
  drawChuShiBiaoDesk(ctx, easeOutCubic(localT / 0.8));

  const titleA = easeOutCubic(localT / 0.9);
  ctx.save();
  ctx.globalAlpha = titleA;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 184px "Songti SC", "STSong", serif';
  ctx.shadowColor = 'rgba(255, 92, 18, 0.85)';
  ctx.shadowBlur = 38;
  const tg = ctx.createLinearGradient(0, 190, 0, 390);
  tg.addColorStop(0, '#ffe48a');
  tg.addColorStop(0.45, '#f28b22');
  tg.addColorStop(1, '#b82e12');
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#380e06';
  ctx.strokeText('扶不起的阿斗', W * 0.5, 295);
  ctx.fillStyle = tg;
  ctx.fillText('扶不起的阿斗', W * 0.5, 295);

  for (let i = 0; i < 42; i++) {
    const ex = 430 + hash(i * 4.7) * 1060;
    const ey = 210 + hash(i * 9.1) * 180 - ((t * (28 + hash(i * 2.3) * 35)) % 130);
    const ea = (0.35 + 0.6 * Math.sin(t * 5 + i)) * titleA;
    ctx.fillStyle = `rgba(255, 214, 112, ${ea.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(ex, ey, 1.8 + hash(i * 6.3) * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();
  drawVignette(ctx, 0.55);

  if (localT > dur - 0.72) {
    drawFlameWipe(ctx, t, (localT - (dur - 0.72)) / 0.72);
  }
}

export function sceneChangban(ctx, t, localT, dur) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#120504');
  sky.addColorStop(0.5, '#3b1107');
  sky.addColorStop(1, '#7c2409');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Tall raging vector fire tongues rising behind ridges
  const fireCols = ['#8c1c08', '#cc3e0e', '#f27f18', '#ffd24d'];
  fireCols.forEach((col, li) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 28) {
      const h = 680 - li * 85
        + Math.sin(x * 0.012 + t * (4.5 + li) + li * 2.1) * (95 + li * 16)
        + Math.cos(x * 0.025 - t * 6.8 + li) * 48;
      ctx.lineTo(x, H - h);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
  });

  const scroll = localT * 95;
  ctx.fillStyle = 'rgba(26, 9, 5, 0.88)';
  ctx.beginPath();
  ctx.moveTo(0, 740);
  for (let x = 0; x <= W + 120; x += 120) {
    const peak = 490 + hash(Math.floor((x + scroll) / 120) * 13.7) * 135;
    ctx.lineTo(x - (scroll % 120), peak);
  }
  ctx.lineTo(W, 760);
  ctx.closePath();
  ctx.fill();

  // Midground fiery glow surging right in front of mountains
  ctx.save();
  ctx.globalAlpha = 0.78;
  for (let i = 0; i < 8; i++) {
    const fx = ((i * 270 + Math.sin(t * 2.2 + i) * 35) % (W + 160)) - 80;
    const fg = ctx.createRadialGradient(fx, 760, 20, fx, 690, 220);
    fg.addColorStop(0, '#ffe169');
    fg.addColorStop(0.45, 'rgba(242, 102, 22, 0.75)');
    fg.addColorStop(1, 'rgba(180, 32, 8, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(fx, 720, 220, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  for (let i = 0; i < 6; i++) {
    const bx = ((i * 420 - scroll * 1.4) % (W + 420) + W + 420) % (W + 420) - 120;
    const by = 455 + (i % 2) * 35;
    ctx.strokeStyle = '#120705';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx, by + 250);
    ctx.stroke();
    ctx.fillStyle = '#240b07';
    ctx.fillRect(bx, by, 72, 92);
    ctx.font = '900 44px "Songti SC", serif';
    ctx.fillStyle = 'rgba(218, 165, 92, 0.72)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('曹', bx + 36, by + 46);
  }

  ctx.fillStyle = '#140604';
  ctx.fillRect(0, 795, W, H - 795);

  ctx.fillStyle = '#0d0403';
  [1360, 1520, 1690].forEach((sx, i) => {
    const px = sx - (localT * 55) + i * 24;
    ctx.beginPath();
    ctx.arc(px, 685, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(px - 22, 706, 44, 128);
    ctx.strokeStyle = '#180805';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(px + 20, 735);
    ctx.lineTo(px - 260, 718 + Math.sin(t * 7 + i) * 8);
    ctx.stroke();
  });

  const horseX = lerp(520, 810, easeOutCubic(localT / dur));
  drawZhaoYunHorse(ctx, horseX, 665, t, 1.12);

  for (let i = 0; i < 65; i++) {
    const sx = (hash(i * 5.7) * W - t * (190 + hash(i * 3.1) * 260) + W * 20) % W;
    const sy = (hash(i * 8.3) * H - t * (70 + hash(i * 2.9) * 110) + H * 20) % H;
    ctx.fillStyle = i % 2 ? 'rgba(255, 212, 108, 0.85)' : 'rgba(255, 118, 38, 0.75)';
    ctx.beginPath();
    ctx.ellipse(sx, sy, 6, 2.2, -0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  drawVignette(ctx, 0.62);
  drawHUD(ctx, { era: '公元 208 · 当阳长坂', age: '你 · 2 岁', alpha: easeOutCubic(localT / 0.5) });
}

export function sceneRegency(ctx, t, localT) {
  drawPalace(ctx, t, 'regency', { horizonY: 620, godRays: true, candles: false });
  drawSealHandover(ctx, t, easeOutCubic(localT / 1.5));
  drawVignette(ctx, 0.5);
  drawHUD(ctx, { era: '公元 223 · 成都', age: '你 · 17 岁', alpha: easeOutCubic(localT / 0.5) });
  drawClassicalQuote(ctx, '政由葛氏，祭则寡人。', '国事听诸葛氏的，我只管祭祀', easeOutCubic(localT / 0.7), 108);
}
