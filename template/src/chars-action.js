// Action & prop renderers: Zhao Yun horse charge, articulated seal handover, dissolving ministers
import { W, H, hash, clamp, lerp } from './utils.js';

export function drawZhaoYunHorse(ctx, x, y, t, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const gallop = Math.sin(t * 11);
  const bob = Math.abs(Math.sin(t * 11)) * -18;
  ctx.translate(0, bob);

  // Flowing white cloak
  ctx.fillStyle = '#d4d8dc';
  ctx.beginPath();
  ctx.moveTo(-18, -110);
  ctx.quadraticCurveTo(-140, -125 + gallop * 14, -245, -75 - gallop * 16);
  ctx.lineTo(-225, -24 - gallop * 10);
  ctx.quadraticCurveTo(-118, -42, -18, -56);
  ctx.closePath();
  ctx.fill();

  const drawLeg = (lx, ly, ang1, ang2) => {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(ang1);
    ctx.fillStyle = '#c8ccd0';
    ctx.fillRect(-10, 0, 20, 68);
    ctx.translate(0, 62);
    ctx.rotate(ang2);
    ctx.fillStyle = '#b4b8bc';
    ctx.fillRect(-8, 0, 16, 66);
    ctx.fillStyle = '#2b2420';
    ctx.fillRect(-10, 62, 22, 12);
    ctx.restore();
  };
  drawLeg(-95, 36, 0.45 + gallop * 0.42, -0.35 + gallop * 0.2);
  drawLeg(-65, 42, -0.2 - gallop * 0.35, 0.45);
  drawLeg(92, 32, -0.55 - gallop * 0.48, 0.55);
  drawLeg(116, 38, 0.25 + gallop * 0.42, -0.25);

  const hg = ctx.createLinearGradient(-130, -80, 190, 80);
  hg.addColorStop(0, '#eef1f4');
  hg.addColorStop(0.6, '#d0d5da');
  hg.addColorStop(1, '#9ca2aa');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.ellipse(0, 18, 138, 62, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(86, -12);
  ctx.quadraticCurveTo(132, -110, 178, -118);
  ctx.lineTo(246, -42);
  ctx.lineTo(222, -22);
  ctx.lineTo(174, -46);
  ctx.lineTo(138, 44);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#b42b1c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(164, -104);
  ctx.lineTo(226, -42);
  ctx.moveTo(156, -72);
  ctx.lineTo(44, -42);
  ctx.stroke();
  ctx.fillStyle = '#1b1412';
  ctx.beginPath();
  ctx.arc(188, -86, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#c5ccd4';
  ctx.beginPath();
  ctx.roundRect(-24, -124, 68, 118, 22);
  ctx.fill();

  // Infant Adou swaddled safely in red silk bundle against chest
  ctx.fillStyle = '#9e2618';
  ctx.beginPath();
  ctx.ellipse(42, -64, 34, 44, 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f0c69a';
  ctx.beginPath();
  ctx.arc(46, -86, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1210';
  ctx.beginPath();
  ctx.arc(40, -87, 2.6, 0, Math.PI * 2);
  ctx.arc(53, -87, 2.6, 0, Math.PI * 2);
  ctx.fill();

  // Zhao Yun head, determined profile eyes/brow, & silver helmet with red plume
  const headG = ctx.createRadialGradient(26, -166, 6, 18, -162, 42);
  headG.addColorStop(0, '#f4caa0');
  headG.addColorStop(1, '#c58f64');
  ctx.fillStyle = headG;
  ctx.beginPath();
  ctx.ellipse(18, -162, 34, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  // Determined brow, eye, nose line looking right
  ctx.strokeStyle = '#2d1a12';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(14, -172);
  ctx.lineTo(38, -167);
  ctx.stroke();
  ctx.fillStyle = '#1c110d';
  ctx.beginPath();
  ctx.arc(28, -161, 3.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8b5a3c';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(32, -158);
  ctx.lineTo(39, -148);
  ctx.moveTo(22, -138);
  ctx.lineTo(36, -140);
  ctx.stroke();

  ctx.fillStyle = '#a8b0ba';
  ctx.beginPath();
  ctx.arc(16, -180, 36, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8dee6';
  ctx.fillRect(-20, -182, 72, 7);
  ctx.fillStyle = '#c7341e';
  ctx.beginPath();
  ctx.moveTo(16, -216);
  ctx.quadraticCurveTo(-24, -238 + gallop * 8, -76, -214 - gallop * 6);
  ctx.quadraticCurveTo(-22, -206, 16, -206);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#7c5334';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-40, -48);
  ctx.lineTo(395, -24 + gallop * 6);
  ctx.stroke();
  ctx.fillStyle = '#f2f6fa';
  ctx.beginPath();
  ctx.moveTo(395, -24 + gallop * 6);
  ctx.lineTo(468, -20 + gallop * 6);
  ctx.lineTo(395, -10 + gallop * 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawSealHandover(ctx, t, progress) {
  const push = lerp(-95, 0, progress);
  ctx.save();
  const dg = ctx.createLinearGradient(0, 620, 0, H);
  dg.addColorStop(0, '#5a2a14');
  dg.addColorStop(1, '#1a0a06');
  ctx.fillStyle = dg;
  ctx.fillRect(0, 620, W, H - 620);
  ctx.fillStyle = '#e0a94d';
  ctx.fillRect(0, 618, W, 4);

  const sx = W * 0.54 + push * 0.35;
  const sy = 602;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.shadowColor = 'rgba(130, 232, 198, 0.45)';
  ctx.shadowBlur = 24;
  ctx.fillStyle = '#e5bc54';
  ctx.fillRect(-74, 58, 148, 20);
  const jg = ctx.createLinearGradient(-64, -70, 64, 58);
  jg.addColorStop(0, '#a8dec8');
  jg.addColorStop(0.5, '#6bb89e');
  jg.addColorStop(1, '#3e7c6a');
  ctx.fillStyle = jg;
  ctx.beginPath();
  ctx.moveTo(-68, 58);
  ctx.lineTo(-56, -24);
  ctx.lineTo(56, -24);
  ctx.lineTo(68, 58);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -40, 32, Math.PI, Math.PI * 2);
  ctx.lineTo(32, -22);
  ctx.lineTo(-32, -22);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c83420';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-10, -40);
  ctx.quadraticCurveTo(-76, -8, -110, 48);
  ctx.stroke();
  ctx.restore();

  // Left imperial black-red-gold sleeve & articulated fingers
  ctx.save();
  ctx.translate(push, 0);
  ctx.fillStyle = '#1b171d';
  ctx.beginPath();
  ctx.moveTo(-40, 880);
  ctx.lineTo(790, 588);
  ctx.lineTo(838, 694);
  ctx.lineTo(40, 1080);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b42b1c';
  ctx.beginPath();
  ctx.moveTo(760, 600);
  ctx.lineTo(790, 588);
  ctx.lineTo(838, 694);
  ctx.lineTo(806, 706);
  ctx.closePath();
  ctx.fill();

  const handG = ctx.createLinearGradient(810, 595, 960, 660);
  handG.addColorStop(0, '#e2b184');
  handG.addColorStop(1, '#f4cfa9');
  ctx.fillStyle = handG;
  ctx.strokeStyle = '#6f472d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(860, 640, 54, 42, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  for (let f = 0; f < 4; f++) {
    ctx.beginPath();
    ctx.roundRect(896, 604 + f * 17, 74 - f * 4, 15, 7);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // Right pale sleeve holding feather fan
  ctx.save();
  const fanBob = Math.sin(t * 2.5) * 6;
  ctx.translate(W - 430 - push * 0.25, 550 + fanBob);
  ctx.fillStyle = '#2d333d';
  ctx.fillRect(140, 10, 380, 108);
  ctx.fillStyle = '#dfe6ee';
  ctx.fillRect(118, 10, 26, 108);
  ctx.fillStyle = '#ebc29a';
  ctx.strokeStyle = '#6b4931';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(80, 64, 48, 36, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.save();
  ctx.translate(40, 52);
  ctx.rotate(-0.55);
  ctx.fillStyle = '#7e5938';
  ctx.fillRect(-5, -18, 10, 118);
  for (let i = -5; i <= 5; i++) {
    ctx.save();
    ctx.rotate(i * 0.14);
    ctx.fillStyle = '#f2f5f9';
    ctx.strokeStyle = '#c5cdd8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, -108, 22, 92, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

export function drawDissolvingMinister(ctx, x, y, t, dissolve, label, seed = 1) {
  const solidAlpha = clamp(1 - dissolve * 1.15, 0, 1);
  if (solidAlpha > 0.02) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = solidAlpha;
    ctx.fillStyle = '#1b1718';
    ctx.beginPath();
    ctx.moveTo(-66, 195);
    ctx.lineTo(-42, -75);
    ctx.lineTo(42, -75);
    ctx.lineTo(66, 195);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#c99746';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-22, -74);
    ctx.lineTo(18, 18);
    ctx.stroke();
    ctx.fillStyle = '#d5c4a1';
    ctx.fillRect(-7, -34, 14, 68);
    ctx.fillStyle = '#d7a87e';
    ctx.beginPath();
    ctx.ellipse(0, -118, 32, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    // Subtle solemn eyes, brows, and mustache on minister
    ctx.strokeStyle = '#2a1a14';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-16, -126);
    ctx.lineTo(-4, -124);
    ctx.moveTo(4, -124);
    ctx.lineTo(16, -126);
    ctx.stroke();
    ctx.fillStyle = '#1d1210';
    ctx.beginPath();
    ctx.arc(-10, -116, 2.8, 0, Math.PI * 2);
    ctx.arc(10, -116, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, -96, 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#151212';
    ctx.beginPath();
    ctx.arc(0, -148, 24, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, -172, 32, 24);
    ctx.restore();
  }

  if (dissolve > 0.05) {
    ctx.save();
    ctx.shadowColor = 'rgba(255, 200, 92, 0.85)';
    ctx.shadowBlur = 10;
    for (let i = 0; i < 140; i++) {
      const h1 = hash(seed * 100 + i * 3.7);
      const h2 = hash(seed * 200 + i * 5.1);
      const h3 = hash(seed * 300 + i * 7.9);
      const localP = clamp((dissolve - h3 * 0.42) / 0.65, 0, 1);
      if (localP <= 0 || localP >= 1) continue;
      const px = x + (h1 - 0.5) * 145 + Math.sin(t * 2.6 + i) * 38 * localP;
      const py = y + lerp(175, -165, h2) - localP * (210 + h1 * 180);
      const a = Math.sin(localP * Math.PI) * 0.96;
      const r = (2.2 + h3 * 4.6) * (1 - localP * 0.4);
      ctx.fillStyle = `rgba(255, 216, 122, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (label && dissolve > 0.12) {
    const ba = clamp((dissolve - 0.12) * 3, 0, 1);
    ctx.save();
    ctx.globalAlpha = ba;
    ctx.fillStyle = 'rgba(18, 12, 10, 0.78)';
    ctx.strokeStyle = 'rgba(222, 180, 104, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - 155, y - 34, 310, 56, 10);
    ctx.fill();
    ctx.stroke();
    ctx.font = '600 28px "PingFang SC", sans-serif';
    ctx.fillStyle = '#f5e8d0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, y - 6);
    ctx.restore();
  }
}
