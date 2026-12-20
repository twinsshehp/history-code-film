// Late acts: Mourning, Vanishing Ministers, Zhaolie Temple, Luoyang Smile, Snow, and Ember Finale
import {
  W, H, clamp, lerp, easeOutCubic, hash,
  drawVignette, drawHUD, drawVerticalNote, drawClassicalQuote,
} from './utils.js';
import { drawPalace } from './palace.js';
import { drawLiuShanSeated, drawLiuShanSmiling } from './chars-palace.js';
import { drawDissolvingMinister } from './chars-action.js';

export function sceneMourning(ctx, t, localT) {
  drawPalace(ctx, t, 'mourning', { horizonY: 740, mourningBanners: true });

  ctx.save();
  ctx.fillStyle = '#221c18';
  ctx.fillRect(W * 0.5 - 88, 505, 176, 215);
  const tg = ctx.createLinearGradient(0, 520, 0, 700);
  tg.addColorStop(0, '#fff2cf');
  tg.addColorStop(1, '#d4b882');
  ctx.fillStyle = tg;
  ctx.fillRect(W * 0.5 - 68, 522, 136, 178);
  ctx.restore();

  ctx.save();
  ctx.translate(W * 0.5, 765);
  const sob = Math.sin(t * 2.6) * 2.5;
  ctx.fillStyle = '#cfd7df';
  ctx.beginPath();
  ctx.moveTo(-170, 260);
  ctx.quadraticCurveTo(-155, 80, -108, -28 + sob);
  ctx.lineTo(108, -28 + sob);
  ctx.quadraticCurveTo(155, 80, 170, 260);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a83424';
  ctx.fillRect(-102, 72 + sob, 204, 18);
  ctx.fillStyle = '#c89b78';
  ctx.beginPath();
  ctx.arc(0, -108 + sob, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#181414';
  ctx.beginPath();
  ctx.arc(0, -118 + sob, 58, Math.PI * 0.85, Math.PI * 2.15);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -172 + sob, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawVignette(ctx, 0.58);
  drawHUD(ctx, { era: '公元 234 · 五丈原', age: '你在成都，28 岁', remaining: 4, alpha: easeOutCubic(localT / 0.5) });
  drawVerticalNote(ctx, ['素服发哀三日'], '', easeOutCubic((localT - 0.3) / 0.8));
}

export function sceneVanish(ctx, t, localT, dur) {
  drawPalace(ctx, t, 'royal', { horizonY: 730 });

  ctx.fillStyle = '#2d130d';
  for (let s = 0; s < 3; s++) {
    ctx.fillRect(W * 0.5 - 380 - s * 52, 668 + s * 28, 760 + s * 104, 28);
  }
  ctx.fillStyle = '#8b5f2a';
  ctx.fillRect(W * 0.5 - 120, 415, 240, 250);
  drawLiuShanSeated(ctx, W * 0.5, 585, t, 0.78);

  const p1 = clamp((localT - 0.8) / (dur * 0.45), 0, 1);
  const p2 = clamp((localT - 2.0) / (dur * 0.48), 0, 1);
  drawDissolvingMinister(ctx, 515, 625, t, p1, '蒋琬  246 年病逝', 1);
  drawDissolvingMinister(ctx, 1405, 625, t, p2, '董允  246 年病逝', 2);
  drawDissolvingMinister(ctx, 1735, 665, t, 0, '', 3);

  const rem = localT < 1.2 ? 4 : localT < 2.4 ? 3 : localT < 3.6 ? 2 : 1;
  drawVignette(ctx, 0.58);
  drawHUD(ctx, { era: '公元 247 · 成都', age: '你 · 41 岁', remaining: rem, alpha: 1 });
}

export function sceneTemple(ctx, t, localT) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#290d08');
  bg.addColorStop(1, '#120504');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#5c1e12';
  ctx.fillRect(585, 95, 680, 740);
  ctx.strokeStyle = '#d49a42';
  ctx.lineWidth = 6;
  ctx.strokeRect(585, 95, 680, 740);

  ctx.fillStyle = '#382515';
  ctx.beginPath();
  ctx.moveTo(460, 95);
  ctx.lineTo(1390, 95);
  ctx.lineTo(1260, 0);
  ctx.lineTo(590, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#18100c';
  ctx.fillRect(805, 205, 210, 495);
  const tabG = ctx.createLinearGradient(825, 225, 995, 680);
  tabG.addColorStop(0, '#f0d592');
  tabG.addColorStop(1, '#ba9352');
  ctx.fillStyle = tabG;
  ctx.fillRect(825, 225, 170, 455);
  ctx.font = '900 84px "Songti SC", serif';
  ctx.fillStyle = '#1d120c';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ['昭', '烈', '皇', '帝'].forEach((ch, idx) => ctx.fillText(ch, 910, 295 + idx * 104));

  const tremble = Math.sin(t * 14) * 3.5;
  ctx.save();
  ctx.fillStyle = 'rgba(18, 4, 2, 0.44)';
  ctx.translate(-155, -80);
  ctx.scale(1.22, 1.22);
  ctx.beginPath();
  ctx.arc(1100, 420, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(1025, 480, 155, 360);
  ctx.fillRect(722 + tremble, 145, 24, 340);
  ctx.fillRect(692 + tremble, 468, 84, 18);
  ctx.restore();

  const fg = ctx.createRadialGradient(1375, 690, 25, 1375, 690, 440);
  fg.addColorStop(0, 'rgba(255, 156, 48, 0.72)');
  fg.addColorStop(0.5, 'rgba(220, 82, 24, 0.25)');
  fg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = fg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(1240, 560);
  ctx.fillStyle = '#1b110f';
  ctx.beginPath();
  ctx.moveTo(-85, 380);
  ctx.lineTo(-42, 0);
  ctx.lineTo(68, 0);
  ctx.quadraticCurveTo(210, 140, 285, 380);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#241614';
  ctx.lineWidth = 42;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-20, 48);
  ctx.lineTo(-170, 155);
  ctx.lineTo(-270, 96);
  ctx.stroke();

  ctx.save();
  ctx.translate(-270 + tremble * 0.4, 96);
  const bgSword = ctx.createLinearGradient(-12, -380, 12, 0);
  bgSword.addColorStop(0, '#f2f5f8');
  bgSword.addColorStop(1, '#78828d');
  ctx.fillStyle = bgSword;
  ctx.beginPath();
  ctx.moveTo(0, -390);
  ctx.lineTo(13, -340);
  ctx.lineTo(11, 20);
  ctx.lineTo(-11, 20);
  ctx.lineTo(-13, -340);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c89242';
  ctx.fillRect(-34, 14, 68, 14);
  ctx.fillRect(-8, 28, 16, 62);
  ctx.restore();

  ctx.fillStyle = '#c6936e';
  ctx.beginPath();
  ctx.ellipse(-18, -82, 46, 56, 0, 0, Math.PI * 2);
  ctx.fill();
  // Tragic profile eye, furrowed brow, and lips facing left toward the tablet
  ctx.strokeStyle = '#241410';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-48, -98);
  ctx.lineTo(-26, -92);
  ctx.stroke();
  ctx.fillStyle = '#180e0c';
  ctx.beginPath();
  ctx.arc(-38, -85, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6e4230';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-54, -76);
  ctx.lineTo(-60, -66);
  ctx.moveTo(-44, -54);
  ctx.quadraticCurveTo(-36, -58, -28, -53);
  ctx.stroke();
  ctx.fillStyle = '#141010';
  ctx.beginPath();
  ctx.arc(-12, -108, 48, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();
  ctx.fillStyle = '#8b6840';
  ctx.fillRect(-34, -172, 44, 34);
  ctx.strokeStyle = 'rgba(214, 238, 255, 0.88)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-38, -80);
  ctx.lineTo(-40, -34);
  ctx.stroke();
  ctx.restore();

  // Dark wooden temple floor anchor so silhouette grounds cleanly
  const floorG = ctx.createLinearGradient(0, 880, 0, H);
  floorG.addColorStop(0, 'rgba(22, 8, 5, 0.35)');
  floorG.addColorStop(1, '#090302');
  ctx.fillStyle = floorG;
  ctx.fillRect(0, 880, W, H - 880);

  drawVignette(ctx, 0.6);
  drawHUD(ctx, { era: '', age: '', remaining: 0, remainingDanger: true, alpha: 1 });
  drawVerticalNote(ctx, ['哭于昭烈之庙', '先杀妻子', '而后自杀'], '《后主传》注', easeOutCubic(localT / 0.7));
}

export function sceneLuoyang(ctx, t, localT, dur) {
  drawPalace(ctx, t, 'luoyang', { horizonY: 730, lanterns: true, candles: false });
  const push = lerp(0.95, 1.07, localT / dur);
  drawLiuShanSmiling(ctx, 730, 745, t, push);
  drawVignette(ctx, 0.52);
  drawHUD(ctx, { era: '公元 264 · 洛阳', age: '你 · 58 岁', alpha: easeOutCubic(localT / 0.5) });
  drawClassicalQuote(ctx, '此间乐，不思蜀。', '这里快活，不想蜀地', easeOutCubic(localT / 0.7), 96);
}

export function sceneSnow(ctx, t, localT, dur) {
  const wg = ctx.createLinearGradient(0, 0, 0, H);
  wg.addColorStop(0, '#3a4654');
  wg.addColorStop(0.55, '#6a7785');
  wg.addColorStop(1, '#2f3842');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(32, 42, 54, 0.34)';
  for (let i = 0; i < 18; i++) {
    const bx = 1150 + (i % 5) * 92 + (Math.floor(i / 5) % 2) * 44;
    const by = 685 + Math.floor(i / 5) * 38;
    ctx.fillRect(bx, by, 76, 26);
  }

  ctx.fillStyle = '#dde6ee';
  ctx.fillRect(0, 0, W, 128);
  ctx.fillStyle = '#25313e';
  for (let x = 0; x < W; x += 64) {
    ctx.beginPath();
    ctx.arc(x + 32, 128, 32, 0, Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(235, 245, 255, 0.85)';
  for (let x = 40; x < W; x += 130) {
    const ih = 32 + hash(x * 0.7) * 58;
    ctx.beginPath();
    ctx.moveTo(x - 7, 138);
    ctx.lineTo(x + 7, 138);
    ctx.lineTo(x, 138 + ih);
    ctx.closePath();
    ctx.fill();
  }

  ctx.save();
  ctx.strokeStyle = '#231c1a';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(W + 10, 445);
  ctx.quadraticCurveTo(W - 180, 410, W - 310, 320);
  ctx.moveTo(W - 140, 412);
  ctx.quadraticCurveTo(W - 220, 455, W - 340, 465);
  ctx.stroke();
  for (let i = 0; i < 24; i++) {
    const px = W - 40 - hash(i * 4.3) * 310;
    const py = 250 + hash(i * 8.9) * 230;
    ctx.fillStyle = i % 3 === 0 ? '#ff6438' : '#d62c18';
    ctx.beginPath();
    ctx.arc(px, py, 8 + hash(i * 2.1) * 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffdf88';
    ctx.beginPath();
    ctx.arc(px, py, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Cold vertical winter mist bands across palace wall
  for (let m = 0; m < 7; m++) {
    const mx = 140 + m * 270;
    const mg = ctx.createLinearGradient(mx - 90, 140, mx + 90, 960);
    mg.addColorStop(0, 'rgba(225, 236, 246, 0.09)');
    mg.addColorStop(0.5, 'rgba(210, 226, 240, 0.14)');
    mg.addColorStop(1, 'rgba(180, 198, 214, 0.03)');
    ctx.fillStyle = mg;
    ctx.fillRect(mx - 80, 130, 160, H - 130);
  }

  const s = lerp(1.04, 0.96, localT / dur);
  ctx.save();
  ctx.translate(820, 690);
  ctx.scale(s, s);
  // Draped shoulders and sleeves
  ctx.fillStyle = '#191b20';
  ctx.beginPath();
  ctx.moveTo(-225, 390);
  ctx.quadraticCurveTo(-185, 110, -112, -2);
  ctx.quadraticCurveTo(-55, -36, 0, -34);
  ctx.quadraticCurveTo(55, -36, 112, -2);
  ctx.quadraticCurveTo(185, 110, 225, 390);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#a88446';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-48, -28);
  ctx.lineTo(28, 120);
  ctx.moveTo(48, -28);
  ctx.lineTo(-10, 56);
  ctx.stroke();
  // Folded sleeves cradling the scroll
  ctx.fillStyle = '#23262e';
  ctx.beginPath();
  ctx.ellipse(-66, 158, 52, 26, 0.25, 0, Math.PI * 2);
  ctx.ellipse(66, 158, 52, 26, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9b18c';
  ctx.beginPath();
  ctx.arc(-26, 162, 16, 0, Math.PI * 2);
  ctx.arc(26, 162, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#baa068';
  ctx.fillRect(-26, 78, 52, 160);
  ctx.fillStyle = '#6f5430';
  ctx.fillRect(-32, 74, 64, 12);
  ctx.fillRect(-32, 234, 64, 12);
  // Aged face with soft warm lighting, white brows, wistful eyes, mustache
  const oldFace = ctx.createRadialGradient(14, -118, 10, 0, -108, 78);
  oldFace.addColorStop(0, '#ecc5a0');
  oldFace.addColorStop(1, '#b88864');
  ctx.fillStyle = oldFace;
  ctx.beginPath();
  ctx.ellipse(0, -108, 62, 74, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d4dae0';
  ctx.beginPath();
  ctx.arc(0, -158, 58, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -216, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a4291d';
  ctx.fillRect(-26, -198, 52, 9);
  ctx.strokeStyle = '#c8cfd6';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-34, -124);
  ctx.quadraticCurveTo(-20, -129, -8, -122);
  ctx.moveTo(8, -122);
  ctx.quadraticCurveTo(20, -129, 34, -124);
  ctx.stroke();
  ctx.fillStyle = '#241b18';
  ctx.beginPath();
  ctx.arc(-20, -109, 4, 0, Math.PI * 2);
  ctx.arc(20, -109, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8b6146';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -106);
  ctx.lineTo(3, -88);
  ctx.moveTo(-12, -72);
  ctx.quadraticCurveTo(0, -68, 12, -72);
  ctx.stroke();
  ctx.fillStyle = '#b4bcc4';
  ctx.beginPath();
  ctx.ellipse(-10, -78, 12, 3, -0.15, 0, Math.PI * 2);
  ctx.ellipse(10, -78, 12, 3, 0.15, 0, Math.PI * 2);
  ctx.ellipse(0, -56, 12, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  for (let i = 0; i < 120; i++) {
    const depth = 0.4 + hash(i * 9.3) * 0.9;
    const x = (hash(i * 3.7) * W + Math.sin(t * 0.9 + i) * 42 * depth + W * 10) % W;
    const y = (hash(i * 6.1) * H + t * (58 * depth) + H * 10) % H;
    const r = (2 + hash(i * 2.3) * 4.5) * depth;
    ctx.fillStyle = `rgba(244, 249, 255, ${(0.35 + 0.55 * depth).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  drawVignette(ctx, 0.52);
}

export function sceneFinale(ctx, t, localT, dur) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#c84b14');
  bg.addColorStop(0.5, '#e87e1e');
  bg.addColorStop(1, '#b85016');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalAlpha = 0.42;
  for (let i = 0; i < 12; i++) {
    const fx = i * 175 + Math.sin(t * 1.4 + i) * 18;
    const fg = ctx.createLinearGradient(fx, 0, fx, 610);
    fg.addColorStop(0, '#d63e12');
    fg.addColorStop(1, '#ffe26a');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(fx - 68, 610);
    ctx.quadraticCurveTo(fx - 10 + Math.sin(t * 2 + i) * 35, 300, fx + 20, -20);
    ctx.quadraticCurveTo(fx + 95, 310, fx + 68, 610);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  const lo = ctx.createLinearGradient(0, 560, 0, H);
  lo.addColorStop(0, 'rgba(222, 118, 28, 0.92)');
  lo.addColorStop(1, 'rgba(176, 82, 20, 0.98)');
  ctx.fillStyle = lo;
  ctx.fillRect(0, 560, W, H - 560);

  const a = easeOutCubic(localT / 0.85) * clamp((dur - localT) / 0.7, 0, 1);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 92px "Songti SC", "STSong", serif';
  ctx.lineWidth = 8;
  ctx.strokeStyle = 'rgba(110, 42, 12, 0.88)';
  ctx.shadowColor = 'rgba(255, 224, 152, 0.5)';
  ctx.shadowBlur = 24;
  ctx.strokeText('相父，信上的人，我用完了。', W * 0.5, 790);
  ctx.fillStyle = '#ffe59c';
  ctx.fillText('相父，信上的人，我用完了。', W * 0.5, 790);
  ctx.restore();
  drawVignette(ctx, 0.45, 'rgba(35,10,2,');
}
