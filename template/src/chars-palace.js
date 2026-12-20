// Palace & portrait character renderers: Emperor Liu Shan (seated/smiling) & Zhuge Liang spirit
export function drawLiuShanSeated(ctx, x, y, t, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const breathe = Math.sin(t * 2.1) * 2.5;

  ctx.shadowColor = 'rgba(255, 198, 108, 0.52)';
  ctx.shadowBlur = 18;

  const robeG = ctx.createLinearGradient(0, -140, 0, 150);
  robeG.addColorStop(0, '#191418');
  robeG.addColorStop(1, '#261414');
  ctx.fillStyle = robeG;
  ctx.beginPath();
  ctx.moveTo(-175, 130);
  ctx.quadraticCurveTo(-185, 40, -110, -30);
  ctx.lineTo(-78, -118 + breathe);
  ctx.lineTo(78, -118 + breathe);
  ctx.lineTo(110, -30);
  ctx.quadraticCurveTo(185, 40, 175, 130);
  ctx.quadraticCurveTo(0, 165, -175, 130);
  ctx.closePath();
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#9e2a1e';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(-46, -118 + breathe);
  ctx.lineTo(44, 15 + breathe);
  ctx.moveTo(46, -118 + breathe);
  ctx.lineTo(-14, -44 + breathe);
  ctx.stroke();

  ctx.strokeStyle = '#d49e47';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-42, -115 + breathe);
  ctx.lineTo(48, 18 + breathe);
  ctx.stroke();

  ctx.fillStyle = '#a4291d';
  ctx.fillRect(-98, 22 + breathe, 196, 18);
  ctx.fillStyle = '#deb15a';
  ctx.fillRect(-16, 19 + breathe, 32, 24);

  ctx.save();
  ctx.translate(48, -22 + breathe);
  ctx.rotate(-0.22);
  ctx.fillStyle = '#c8aa7a';
  ctx.fillRect(-10, -36, 20, 74);
  ctx.restore();

  ctx.fillStyle = '#cf9c74';
  ctx.fillRect(-18, -148 + breathe, 36, 36);

  const faceG = ctx.createRadialGradient(14, -205 + breathe, 8, 0, -195 + breathe, 78);
  faceG.addColorStop(0, '#f0c89e');
  faceG.addColorStop(0.7, '#d39f74');
  faceG.addColorStop(1, '#9e6d4a');
  ctx.fillStyle = faceG;
  ctx.beginPath();
  ctx.ellipse(0, -196 + breathe, 54, 64, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#181414';
  ctx.beginPath();
  ctx.ellipse(0, -238 + breathe, 56, 34, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#2b1a14';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-28, -212 + breathe);
  ctx.quadraticCurveTo(-16, -218 + breathe, -6, -212 + breathe);
  ctx.moveTo(6, -212 + breathe);
  ctx.quadraticCurveTo(18, -218 + breathe, 30, -212 + breathe);
  ctx.stroke();

  ctx.fillStyle = '#1d1210';
  ctx.beginPath();
  ctx.arc(-17, -198 + breathe, 4.2, 0, Math.PI * 2);
  ctx.arc(18, -198 + breathe, 4.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#8b5c3e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(1, -196 + breathe);
  ctx.lineTo(4, -176 + breathe);
  ctx.lineTo(-3, -173 + breathe);
  ctx.stroke();

  ctx.strokeStyle = '#4a251d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-12, -160 + breathe);
  ctx.quadraticCurveTo(0, -163 + breathe, 12, -160 + breathe);
  ctx.stroke();

  ctx.fillStyle = '#231715';
  ctx.beginPath();
  ctx.ellipse(-9, -166 + breathe, 9, 2.8, -0.15, 0, Math.PI * 2);
  ctx.ellipse(9, -166 + breathe, 9, 2.8, 0.15, 0, Math.PI * 2);
  ctx.ellipse(0, -148 + breathe, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#141114';
  ctx.fillRect(-76, -278 + breathe, 152, 16);
  ctx.strokeStyle = '#dfae54';
  ctx.lineWidth = 3;
  ctx.strokeRect(-76, -278 + breathe, 152, 16);
  ctx.fillStyle = '#221b1e';
  ctx.fillRect(-44, -264 + breathe, 88, 22);

  for (let i = -5; i <= 5; i++) {
    const px = i * 13;
    const sway = Math.sin(t * 2.4 + i * 0.4) * 3.5;
    ctx.strokeStyle = 'rgba(246, 224, 168, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(px, -262 + breathe);
    ctx.quadraticCurveTo(px + sway * 0.5, -230 + breathe, px + sway, -195 + breathe);
    ctx.stroke();
    for (let b = 0; b < 4; b++) {
      const bt = (b + 1) / 4;
      ctx.fillStyle = b === 3 ? '#f4c768' : '#fff5dd';
      ctx.beginPath();
      ctx.arc(px + sway * bt, -262 + breathe + bt * 66, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawZhugeSpirit(ctx, x, y, t, scale = 1, alpha = 0.86) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.8) * 6);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(130, 200, 255, 0.8)';
  ctx.shadowBlur = 28;

  const robeG = ctx.createLinearGradient(0, -150, 0, 150);
  robeG.addColorStop(0, 'rgba(210, 234, 255, 0.92)');
  robeG.addColorStop(0.65, 'rgba(130, 182, 232, 0.55)');
  robeG.addColorStop(1, 'rgba(90, 148, 212, 0.05)');
  ctx.fillStyle = robeG;
  ctx.beginPath();
  ctx.moveTo(-140, 145);
  ctx.quadraticCurveTo(-130, 10, -78, -112);
  ctx.lineTo(78, -112);
  ctx.quadraticCurveTo(130, 10, 140, 145);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(42, 74, 118, 0.85)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-36, -110);
  ctx.lineTo(28, 30);
  ctx.moveTo(36, -110);
  ctx.lineTo(-10, -30);
  ctx.stroke();

  const wave = Math.sin(t * 2.8) * 0.14;
  ctx.save();
  ctx.translate(-74, -64);
  ctx.rotate(wave);
  ctx.fillStyle = 'rgba(198, 228, 255, 0.85)';
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(-155, 22);
  ctx.lineTo(-152, 54);
  ctx.lineTo(0, 32);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.translate(-172, 34);
  ctx.rotate(-0.45 + wave * 1.4);
  ctx.fillStyle = '#5c7ea6';
  ctx.fillRect(-4, 0, 8, 56);
  for (let i = -5; i <= 5; i++) {
    ctx.save();
    ctx.rotate(i * 0.15);
    ctx.fillStyle = 'rgba(232, 246, 255, 0.92)';
    ctx.beginPath();
    ctx.ellipse(0, -68, 15, 68, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();

  ctx.fillStyle = '#dceeff';
  ctx.beginPath();
  ctx.ellipse(0, -188, 44, 54, 0, 0, Math.PI * 2);
  ctx.fill();

  const capG = ctx.createLinearGradient(-34, -290, 34, -210);
  capG.addColorStop(0, '#5a82b5');
  capG.addColorStop(1, '#9cc2ea');
  ctx.fillStyle = capG;
  ctx.beginPath();
  ctx.moveTo(-40, -218);
  ctx.lineTo(-34, -284);
  ctx.quadraticCurveTo(0, -300, 34, -284);
  ctx.lineTo(40, -218);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#2f4e74';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-24, -202);
  ctx.lineTo(-6, -198);
  ctx.moveTo(6, -198);
  ctx.lineTo(24, -202);
  ctx.stroke();
  ctx.fillStyle = '#243c5c';
  ctx.beginPath();
  ctx.arc(-14, -189, 3.5, 0, Math.PI * 2);
  ctx.arc(14, -189, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-5, -148);
  ctx.lineTo(0, -122);
  ctx.lineTo(5, -148);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawLiuShanSmiling(ctx, x, y, t, scale = 1) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.9) * 4);
  ctx.scale(scale, scale);

  ctx.shadowColor = 'rgba(255, 198, 112, 0.65)';
  ctx.shadowBlur = 24;
  ctx.fillStyle = '#1c181d';
  ctx.beginPath();
  ctx.moveTo(-260, 340);
  ctx.quadraticCurveTo(-220, 140, -108, 70);
  ctx.lineTo(108, 70);
  ctx.quadraticCurveTo(220, 140, 260, 340);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.strokeStyle = '#d49d46';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-64, 72);
  ctx.lineTo(34, 240);
  ctx.moveTo(64, 72);
  ctx.lineTo(-10, 168);
  ctx.stroke();

  ctx.fillStyle = '#cfa078';
  ctx.fillRect(-48, 8, 96, 86);

  const fg = ctx.createRadialGradient(48, -95, 22, 0, -90, 185);
  fg.addColorStop(0, '#f8d5ae');
  fg.addColorStop(0.7, '#dfa87d');
  fg.addColorStop(1, '#aa714d');
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.ellipse(0, -96, 134, 152, 0, 0, Math.PI * 2);
  ctx.fill();

  const blush = (bx) => {
    const bg = ctx.createRadialGradient(bx, -68, 4, bx, -68, 42);
    bg.addColorStop(0, 'rgba(225, 112, 92, 0.42)');
    bg.addColorStop(1, 'rgba(225, 112, 92, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(bx, -68, 42, 0, Math.PI * 2);
    ctx.fill();
  };
  blush(-76);
  blush(76);

  ctx.fillStyle = '#1b1514';
  ctx.beginPath();
  ctx.ellipse(0, -214, 132, 68, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-38, -320, 76, 62);
  ctx.fillStyle = '#b92d1e';
  ctx.fillRect(-44, -268, 88, 14);
  ctx.fillStyle = '#141114';
  ctx.fillRect(-82, -296, 164, 14);

  ctx.strokeStyle = '#241510';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-52, -104, 28, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(52, -104, 28, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();

  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(-52, -148, 34, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(52, -148, 34, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();

  const open = 24 + Math.sin(t * 4.5) * 4;
  ctx.fillStyle = '#5e1a18';
  ctx.beginPath();
  ctx.moveTo(-40, -34);
  ctx.quadraticCurveTo(0, -30, 40, -34);
  ctx.quadraticCurveTo(0, -34 + open * 2.1, -40, -34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fbf6f0';
  ctx.fillRect(-26, -34, 52, 11);

  ctx.strokeStyle = '#1d1412';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-48, -44);
  ctx.quadraticCurveTo(-20, -56, -4, -44);
  ctx.moveTo(4, -44);
  ctx.quadraticCurveTo(20, -56, 48, -44);
  ctx.stroke();
  ctx.fillStyle = '#1d1412';
  ctx.beginPath();
  ctx.ellipse(0, 16, 14, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
