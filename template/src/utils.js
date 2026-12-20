// Deterministic math, easing, HUD, subtitles, and calligraphy utilities
export const W = 1920;
export const H = 1080;

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => (b === a ? 0 : clamp((v - a) / (b - a), 0, 1));
export const smooth = (t) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
export const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const easeInOutCubic = (t) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

// Deterministic hash [0, 1) so multi-worker headless Chromium renders match pixel-for-pixel
export function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawVignette(ctx, strength = 0.62, tint = 'rgba(0,0,0,') {
  const g = ctx.createRadialGradient(W * 0.5, H * 0.48, H * 0.28, W * 0.5, H * 0.5, W * 0.72);
  g.addColorStop(0, `${tint}0)`);
  g.addColorStop(0.65, `${tint}${(strength * 0.35).toFixed(3)})`);
  g.addColorStop(1, `${tint}${strength.toFixed(3)})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function drawWatermark(ctx, alpha = 0.65) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = '400 22px "Songti SC", "STSong", serif';
  ctx.fillStyle = 'rgba(235, 224, 204, 0.72)';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText('代码动画复刻演示', W - 46, H - 30);
  ctx.restore();
}

// Top-left narrative HUD: era, age, remaining trusted ministers counter
export function drawHUD(ctx, { era, age, remaining = null, remainingDanger = false, alpha = 1 }) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 2;

  let y = 42;
  const x = 58;

  if (era) {
    ctx.font = '600 32px "PingFang SC", "Hiragino Sans GB", sans-serif';
    ctx.fillStyle = '#f5efe6';
    ctx.fillText(era, x, y);
    y += 46;
  }

  if (age) {
    ctx.font = '600 30px "PingFang SC", "Hiragino Sans GB", sans-serif';
    ctx.fillStyle = '#f0be5e';
    ctx.fillText(age, x, y);
    y += 46;
  }

  if (remaining !== null && remaining !== undefined) {
    ctx.font = '500 28px "PingFang SC", "Hiragino Sans GB", sans-serif';
    ctx.fillStyle = 'rgba(232, 224, 210, 0.88)';
    const label = '相父留下的人 ';
    ctx.fillText(label, x, y + 6);
    const lw = ctx.measureText(label).width;
    ctx.font = '800 46px "Songti SC", Georgia, serif';
    ctx.fillStyle = remainingDanger ? '#ff5138' : '#f2bd52';
    ctx.fillText(String(remaining), x + lw + 6, y - 6);
  }
  ctx.restore();
}

// Vertical classical citation on top-right (e.g. 素服发哀三日 / 《后主传》注)
export function drawVerticalNote(ctx, columns, citation = '', alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 12;

  const rightX = W - 110;
  const topY = 120;
  const colGap = 54;
  const charGap = 44;

  // Vertical hairline accent on right
  ctx.strokeStyle = 'rgba(222, 186, 118, 0.58)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rightX + 34, topY - 12);
  ctx.lineTo(rightX + 34, topY + Math.max(...columns.map((c) => c.length)) * charGap + 18);
  ctx.stroke();

  ctx.font = '600 36px "Songti SC", "STSong", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#e7cf9d';

  columns.forEach((col, ci) => {
    const cx = rightX - ci * colGap;
    for (let i = 0; i < col.length; i++) {
      ctx.fillText(col[i], cx, topY + i * charGap);
    }
  });

  if (citation) {
    const maxLen = Math.max(...columns.map((c) => c.length));
    ctx.font = '400 24px "Songti SC", "STSong", serif';
    ctx.fillStyle = 'rgba(218, 200, 170, 0.78)';
    ctx.textAlign = 'right';
    ctx.fillText(citation, rightX + 32, topY + maxLen * charGap + 44);
  }
  ctx.restore();
}

// Cinematic serif subtitle with progressive reveal and warm keyword highlight
export function drawSubtitle(ctx, { text, highlight = '', progress = 1, x = 96, y = H - 155, align = 'left', size = 62, alpha = 1, accent = '#f29e4c' }) {
  if (!text || alpha <= 0.01) return;
  const lines = text.split('\n');
  const totalChars = lines.reduce((acc, l) => acc + l.length, 0);
  const visibleChars = Math.max(1, Math.floor(totalChars * clamp(progress * 1.18, 0, 1)));

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `900 ${size}px "Songti SC", "STSong", serif`;
  ctx.textBaseline = 'top';

  let consumed = 0;
  lines.forEach((line, li) => {
    const ly = y + li * (size * 1.32);
    const totalW = ctx.measureText(line).width;
    let curX = align === 'center' ? x - totalW / 2 : x;

    const hlIdx = highlight ? line.indexOf(highlight) : -1;
    const hlEnd = hlIdx >= 0 ? hlIdx + highlight.length : -1;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      const cw = ctx.measureText(ch).width;
      const charProgress = clamp(visibleChars - (consumed + i) + 0.85, 0, 1);
      if (charProgress <= 0) break;

      ctx.save();
      ctx.globalAlpha = alpha * charProgress;
      ctx.lineWidth = Math.max(6, size * 0.14);
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(12, 8, 6, 0.92)';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
      ctx.strokeText(ch, curX, ly);

      const isHl = hlIdx >= 0 && i >= hlIdx && i < hlEnd;
      if (isHl) {
        const g = ctx.createLinearGradient(0, ly, 0, ly + size);
        g.addColorStop(0, '#ffd485');
        g.addColorStop(0.55, accent);
        g.addColorStop(1, '#d95b2b');
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = '#fbf6ee';
      }
      ctx.fillText(ch, curX, ly);
      ctx.restore();
      curX += cw;
    }
    consumed += line.length;
  });
  ctx.restore();
}

// Top-center classical quote + translated annotation (e.g. 政由葛氏 / 此间乐，不思蜀)
export function drawClassicalQuote(ctx, quote, translation, alpha = 1, y = 112) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  ctx.font = '900 84px "Songti SC", "STSong", serif';
  ctx.lineWidth = 10;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(18, 10, 6, 0.9)';
  ctx.shadowColor = 'rgba(0,0,0,0.75)';
  ctx.shadowBlur = 18;
  ctx.strokeText(quote, W * 0.5, y);

  const g = ctx.createLinearGradient(0, y, 0, y + 88);
  g.addColorStop(0, '#fff4dc');
  g.addColorStop(1, '#e6c289');
  ctx.fillStyle = g;
  ctx.fillText(quote, W * 0.5, y);

  if (translation) {
    const ty = y + 106;
    ctx.font = '500 38px "PingFang SC", "Hiragino Sans GB", sans-serif';
    const tw = ctx.measureText(translation).width;
    const barX = W * 0.5 - tw / 2 - 24;
    ctx.fillStyle = '#e8b65a';
    ctx.fillRect(barX, ty + 4, 4, 38);
    ctx.shadowBlur = 10;
    ctx.fillStyle = 'rgba(246, 236, 218, 0.9)';
    ctx.fillText(translation, W * 0.5 + 8, ty);
  }
  ctx.restore();
}
