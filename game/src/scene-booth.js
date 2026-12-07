import { ERAS, GAME_WIDTH, GAME_HEIGHT, INK } from './config.js';
import { createRng, range } from './random.js';
import {
  drawBrushStrokes,
  drawGouacheRect,
  drawPainterlyWash,
  drawSoftGlow,
  drawSunbeam,
  drawWoodFloor,
  getCachedBackdrop,
  getPaperGrainPattern,
} from './painter.js';

function drawArchedWindow(ctx, rpm, era, rng) {
  const wx = 890;
  const wy = 98;
  const ww = 186;
  const wh = 196;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh);
  ctx.lineTo(wx, wy + 72);
  ctx.arc(wx + ww * 0.5, wy + 72, ww * 0.5, Math.PI, 0);
  ctx.lineTo(wx + ww, wy + wh);
  ctx.closePath();
  ctx.clip();

  const sky = ctx.createLinearGradient(wx, wy, wx, wy + wh);
  sky.addColorStop(0, era.skyTop);
  sky.addColorStop(1, era.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(wx, wy, ww, wh);

  if (rpm === 33) {
    drawSoftGlow(ctx, wx + 126, wy + 78, 56, '#FFE89E', 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = '#FFE48E';
    ctx.beginPath();
    ctx.arc(wx + 126, wy + 78, 22, 0, Math.PI * 2);
    ctx.fill();
  } else if (rpm === 45) {
    drawSoftGlow(ctx, wx + 132, wy + 52, 48, '#FFF7D6', 'rgba(255, 245, 210, 0)');
    ctx.fillStyle = '#FFFDF2';
    ctx.beginPath();
    ctx.arc(wx + 56, wy + 68, 18, 0, Math.PI * 2);
    ctx.arc(wx + 76, wy + 64, 21, 0, Math.PI * 2);
    ctx.arc(wx + 98, wy + 70, 16, 0, Math.PI * 2);
    ctx.fill();
  } else {
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = '#FFF3D6';
      ctx.fillRect(range(rng, wx + 10, wx + ww - 10), range(rng, wy + 12, wy + 102), 2.2, 2.2);
    }
    ctx.fillStyle = '#FFE8B0';
    ctx.beginPath();
    ctx.arc(wx + 48, wy + 56, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = era.skyTop;
    ctx.beginPath();
    ctx.arc(wx + 55, wy + 52, 13, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant skyline haze silhouette + bridge + water tower
  ctx.fillStyle = rpm === 78 ? 'rgba(34, 20, 48, 0.55)' : 'rgba(120, 68, 52, 0.28)';
  ctx.fillRect(wx, wy + 114, ww, 84);
  ctx.fillRect(wx + 24, wy + 96, 22, 30);
  ctx.fillRect(wx + 148, wy + 94, 18, 32);

  // Foreground terracotta rooftops + chimneys
  const roofs = [
    { x: wx + 4, y: wy + 132, w: 46, h: 66, c: rpm === 78 ? '#2A1836' : '#8C3F2D' },
    { x: wx + 46, y: wy + 114, w: 54, h: 84, c: rpm === 78 ? '#3B2042' : '#A64D34' },
    { x: wx + 94, y: wy + 128, w: 48, h: 70, c: rpm === 78 ? '#2B1833' : '#7A3528' },
    { x: wx + 136, y: wy + 118, w: 52, h: 80, c: rpm === 78 ? '#351D3D' : '#96452E' },
  ];
  for (const r of roofs) {
    drawGouacheRect(ctx, r.x, r.y, r.w, r.h, r.c, r.c, INK, 1.8);
    ctx.fillStyle = rpm === 78 ? '#FF9868' : '#FFE39C';
    ctx.fillRect(r.x + 12, r.y + 18, 9, 12);
    ctx.fillRect(r.x + 27, r.y + 18, 9, 12);
    ctx.fillStyle = r.c;
    ctx.fillRect(r.x + 8, r.y - 8, 8, 8);
  }
  if (rpm === 78) {
    drawGouacheRect(ctx, wx + 54, wy + 96, 42, 16, '#FF684B', '#C93A2B', INK, 1.5, 3);
    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 9px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('JAZZ', wx + 75, wy + 107);
  }
  ctx.restore();

  // Gathered side velvet drapes + brass tiebacks
  drawGouacheRect(ctx, wx - 6, wy + 46, 18, wh - 46, '#7C2922', '#4D1612', INK, 2, 6);
  drawGouacheRect(ctx, wx + ww - 12, wy + 46, 18, wh - 46, '#7C2922', '#4D1612', INK, 2, 6);
  ctx.fillStyle = '#E5B254';
  ctx.fillRect(wx - 6, wy + 140, 18, 5);
  ctx.fillRect(wx + ww - 12, wy + 140, 18, 5);

  // Window frame & mullions
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh);
  ctx.lineTo(wx, wy + 72);
  ctx.arc(wx + ww * 0.5, wy + 72, ww * 0.5, Math.PI, 0);
  ctx.lineTo(wx + ww, wy + wh);
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = '#D2A673';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(wx + ww * 0.5, wy);
  ctx.lineTo(wx + ww * 0.5, wy + wh);
  ctx.moveTo(wx, wy + 116);
  ctx.lineTo(wx + ww, wy + 116);
  ctx.stroke();
  ctx.restore();
}

function paintBoothStatic(ctx, rpm) {
  const era = ERAS[rpm];
  const rng = createRng(1968 + rpm * 17);

  // Back wall + layered gouache color variation washes
  drawGouacheRect(ctx, 0, 64, GAME_WIDTH, 340, era.wallTop, era.wallBottom, null, 0);
  const washColors = rpm === 78
    ? ['rgba(201, 109, 136, 0.14)', 'rgba(110, 74, 140, 0.16)', 'rgba(255, 198, 145, 0.08)']
    : ['rgba(245, 178, 92, 0.10)', 'rgba(182, 82, 46, 0.12)', 'rgba(63, 167, 160, 0.06)'];
  drawPainterlyWash(ctx, rng, 0, 64, GAME_WIDTH, 300, washColors, 46);
  drawBrushStrokes(ctx, rng, 0, 64, GAME_WIDTH, 340, 'rgba(255, 224, 174, 0.08)', 44, 40, 120);

  // Gold Record Award plaques on left wall
  for (let i = 0; i < 2; i++) {
    const px = 210 + i * 64;
    const py = 114 + i * 10;
    drawGouacheRect(ctx, px, py, 46, 56, '#2A1811', '#1B0E0A', '#E5B254', 2, 4);
    ctx.fillStyle = '#F5C44E';
    ctx.beginPath();
    ctx.arc(px + 23, py + 23, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241610';
    ctx.beginPath();
    ctx.arc(px + 23, py + 23, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Coiled analog patch cable on peg
  ctx.strokeStyle = '#D96B27';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.ellipse(390, 226, 12, 22, 0.08, 0, Math.PI * 2);
  ctx.stroke();

  // Acoustic fluted wood panel behind console + twin amber wall sconces
  drawGouacheRect(ctx, 412, 82, 420, 260, '#4E2918', '#33190E', INK, 2.4, 8);
  for (let x = 426; x < 824; x += 14) {
    ctx.fillStyle = x % 28 === 0 ? 'rgba(255, 210, 150, 0.08)' : 'rgba(18, 8, 4, 0.24)';
    ctx.fillRect(x, 88, 6, 248);
  }
  for (const sx of [432, 814]) {
    drawSoftGlow(ctx, sx, 168, 28, 'rgba(255, 198, 102, 0.45)', 'rgba(255, 198, 102, 0)');
    ctx.fillStyle = '#FFE49E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(sx, 168, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Control booth glass window + mixing console & tape rack silhouettes inside
  drawGouacheRect(ctx, 456, 118, 336, 126, rpm === 78 ? '#231D3A' : '#2C4952', rpm === 78 ? '#151024' : '#1B2D35', INK, 3, 6);
  ctx.fillStyle = 'rgba(18, 12, 16, 0.48)';
  ctx.fillRect(468, 194, 154, 46);
  ctx.fillRect(686, 146, 68, 94);
  ctx.fillStyle = '#F59E3B';
  for (let lamp = 0; lamp < 4; lamp++) {
    ctx.fillRect(482 + lamp * 28, 206, 8, 5);
  }
  ctx.strokeStyle = 'rgba(255, 246, 229, 0.16)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(476, 134);
  ctx.lineTo(526, 228);
  ctx.moveTo(500, 134);
  ctx.lineTo(548, 228);
  ctx.stroke();

  // Arched Skyline Window
  drawArchedWindow(ctx, rpm, era, rng);

  // Wooden wainscoting & floor
  drawGouacheRect(ctx, 0, 354, GAME_WIDTH, 50, '#5A2E1A', '#3D1E11', INK, 2.4);
  drawWoodFloor(ctx, rng, 0, 402, GAME_WIDTH, 118, era.floorTop, era.floorBottom);

  // Contact shadows under counter, lathe desk, cabinet, radiator
  ctx.fillStyle = 'rgba(16, 8, 4, 0.34)';
  ctx.fillRect(28, 408, 240, 8);
  ctx.fillRect(488, 408, 274, 8);
  ctx.fillRect(780, 408, 130, 8);
  ctx.fillRect(932, 408, 116, 8);

  // Braided oval rug with woven pattern + fringes
  ctx.save();
  ctx.fillStyle = rpm === 78 ? '#6E2B37' : '#A8422B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.ellipse(620, 464, 240, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#E5B254';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(620, 464, 205, 24, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#3FA7A0';
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.ellipse(620, 464, 175, 17, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Warm diagonal sunbeam + floating motes
  drawSunbeam(ctx, 892, 180, 740, 340, 110, 515, era.sunbeam);
  ctx.fillStyle = 'rgba(255, 244, 210, 0.38)';
  for (let m = 0; m < 16; m++) {
    ctx.beginPath();
    ctx.arc(range(rng, 830, 1040), range(rng, 180, 460), range(rng, 1.2, 2.6), 0, Math.PI * 2);
    ctx.fill();
  }

  // Left: 1968 Quartet Framed Poster
  drawGouacheRect(ctx, 44, 116, 114, 134, '#E8D2A6', '#CFAF7A', INK, 3, 4);
  drawGouacheRect(ctx, 54, 126, 94, 114, '#243D4B', '#172832', INK, 1.8, 2);
  ctx.fillStyle = '#E5B254';
  ctx.beginPath();
  ctx.arc(101, 166, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241610';
  ctx.font = 'bold 12px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText("'68", 101, 170);
  ctx.fillStyle = '#FFF6E5';
  ctx.font = 'bold 11px Trebuchet MS, sans-serif';
  ctx.fillText('BLUE ALLEY', 101, 210);
  ctx.fillStyle = '#F59E3B';
  ctx.font = 'bold 10px Trebuchet MS, sans-serif';
  ctx.fillText('QUARTET', 101, 225);

  // Wall Calendar showing era year ('68 / '74 / '99)
  drawGouacheRect(ctx, 370, 108, 42, 46, '#FFF6E5', '#DFCEB0', INK, 2, 3);
  drawGouacheRect(ctx, 370, 108, 42, 13, '#C9442B', '#A3301C', INK, 1.8, 2);
  ctx.fillStyle = INK;
  ctx.font = 'bold 16px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(era.year.slice(2), 391, 144);

  // Left Listening Counter + beveled molding + monitor speaker + leaning 7" sleeves
  drawGouacheRect(ctx, 28, 314, 240, 96, '#8F4D28', '#5E2F16', INK, 2.8, 6);
  drawGouacheRect(ctx, 42, 332, 100, 62, '#783D1E', '#572B14', INK, 1.6, 3);
  drawGouacheRect(ctx, 154, 332, 100, 62, '#783D1E', '#572B14', INK, 1.6, 3);
  drawGouacheRect(ctx, 20, 304, 256, 18, '#B8723E', '#8C4E27', INK, 2.5, 4);
  // Brass monitor speaker + leaning vinyl sleeves on left counter
  drawGouacheRect(ctx, 42, 260, 44, 44, '#3F271E', '#24140F', INK, 2.2, 4);
  ctx.fillStyle = '#C88E41';
  ctx.beginPath();
  ctx.arc(64, 282, 13, 0, Math.PI * 2);
  ctx.fill();
  drawGouacheRect(ctx, 104, 270, 34, 34, '#D94F30', '#9E3119', INK, 1.8, 3);
  drawGouacheRect(ctx, 114, 276, 32, 28, '#3FA7A0', '#25706B', INK, 1.8, 3);

  // Center Brass Lathe Desk Base with recessed panels
  drawGouacheRect(ctx, 488, 304, 274, 106, '#7C4323', '#4E2712', INK, 2.8, 8);
  drawGouacheRect(ctx, 504, 324, 112, 70, '#6B381C', '#482310', INK, 1.6, 4);
  drawGouacheRect(ctx, 634, 324, 112, 70, '#6B381C', '#482310', INK, 1.6, 4);
  drawGouacheRect(ctx, 476, 294, 298, 18, '#B67641', '#885126', INK, 2.6, 5);

  // Right Archive LP Shelf
  drawGouacheRect(ctx, 774, 128, 128, 168, '#6B381E', '#422010', INK, 2.6, 4);
  for (let shelfY = 178; shelfY <= 258; shelfY += 46) {
    drawGouacheRect(ctx, 780, shelfY, 116, 8, '#A96B3A', '#7E4A24', INK, 1.8);
  }
  const sleeveColors = ['#D94F30', '#3FA7A0', '#E5B254', '#C97B42', '#7A3D58', '#4EB87B'];
  for (let row = 0; row < 3; row++) {
    const sy = 136 + row * 46;
    for (let k = 0; k < 8; k++) {
      ctx.fillStyle = sleeveColors[(row * 3 + k) % sleeveColors.length];
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      ctx.fillRect(786 + k * 13, sy, 10, 40);
      ctx.strokeRect(786 + k * 13, sy, 10, 40);
    }
  }

  // Right Brass Cabinet frame
  drawGouacheRect(ctx, 780, 308, 130, 102, '#5F3219', '#3D1E0E', INK, 2.6, 4);

  // Radiator & Potted Rubber Plant
  drawGouacheRect(ctx, 932, 336, 116, 74, '#9B9486', '#696257', INK, 2.4, 5);
  for (let rx = 944; rx < 1042; rx += 14) {
    drawGouacheRect(ctx, rx, 342, 8, 62, '#BFB8A8', '#837C70', INK, 1.4, 3);
  }
  const plantH = rpm === 33 ? 28 : rpm === 45 ? 46 : 64;
  drawGouacheRect(ctx, 1054, 376, 38, 36, '#B85432', '#82341C', INK, 2.2, 4);
  ctx.fillStyle = '#3C7A4D';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  for (let l = 0; l < (rpm === 33 ? 3 : rpm === 45 ? 4 : 5); l++) {
    ctx.beginPath();
    ctx.ellipse(1073 + (l % 2 === 0 ? -12 : 12), 374 - l * (plantH / 4.5), 14, 7, l % 2 === 0 ? -0.4 : 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Right Archway Door to Reel Vault + glowing transom pane
  drawGouacheRect(ctx, 1126, 134, 126, 278, '#442314', '#261209', INK, 3, 8);
  drawGouacheRect(ctx, 1142, 144, 94, 24, '#6A4E38', '#3B2822', INK, 1.8, 4);
  drawGouacheRect(ctx, 1138, 174, 102, 236, '#24161A', '#130B0E', INK, 2.2, 5);
  drawGouacheRect(ctx, 1152, 212, 74, 72, '#301E23', '#1E1216', INK, 1.5, 3);
  drawGouacheRect(ctx, 1152, 304, 74, 86, '#301E23', '#1E1216', INK, 1.5, 3);
  ctx.fillStyle = '#E5B254';
  ctx.font = 'bold 12px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('REEL VAULT', 1189, 198);
  ctx.beginPath();
  ctx.arc(1152, 298, 6, 0, Math.PI * 2);
  ctx.fill();

  const pat = getPaperGrainPattern(ctx);
  if (pat) {
    ctx.fillStyle = pat;
    ctx.fillRect(0, 64, GAME_WIDTH, 456);
  }
}

export function drawBoothDynamicProps(ctx, state) {
  const { rpm, animTime, flags, memory, tracksCut, mode } = state;

  // Overhead Copper Pendant Lamp over Brass Lathe
  drawSoftGlow(ctx, 625, 232, 175, 'rgba(255, 210, 118, 0.28)', 'rgba(255, 210, 118, 0)');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(625, 64);
  ctx.lineTo(625, 118);
  ctx.stroke();
  ctx.fillStyle = '#D67B3A';
  ctx.beginPath();
  ctx.moveTo(590, 138);
  ctx.quadraticCurveTo(625, 104, 660, 138);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // ON AIR Marquee Sign
  const litOnAir = tracksCut >= 3 || mode === 'ending';
  drawGouacheRect(ctx, 560, 74, 130, 30, litOnAir ? '#D9432E' : '#4E2A22', litOnAir ? '#962417' : '#2D1712', INK, 2.2, 5);
  if (litOnAir) {
    drawSoftGlow(ctx, 625, 89, 58, 'rgba(255, 122, 82, 0.45)', 'rgba(255, 122, 82, 0)');
  }
  ctx.fillStyle = litOnAir ? '#FFF6E5' : '#9B7D6E';
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ON AIR · 45', 625, 94);

  // Brass Cutting Lathe Console (Hero centerpiece with teal bevel + VU scale ticks + rotary knobs)
  drawGouacheRect(ctx, 514, 240, 222, 56, '#C88E41', '#8A5A20', INK, 2.6, 6);
  drawGouacheRect(ctx, 520, 244, 92, 48, '#2C5C58', '#1C3B38', INK, 1.8, 4);
  for (let m = 0; m < 2; m++) {
    const mx = 528 + m * 40;
    drawGouacheRect(ctx, mx, 250, 34, 25, '#FFF0CA', '#E0C78B', INK, 1.8, 3);
    ctx.strokeStyle = 'rgba(36, 22, 16, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(mx + 17, 274, 16, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
    const needleSwing = tracksCut > 0 ? Math.sin(animTime * (rpm / 12) + m) * 0.42 : -0.45;
    ctx.save();
    ctx.translate(mx + 17, 273);
    ctx.rotate(needleSwing);
    ctx.strokeStyle = '#C93A2B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -17);
    ctx.stroke();
    ctx.restore();
  }
  // Rotary knobs & amber jewel
  for (let k = 0; k < 3; k++) {
    ctx.fillStyle = '#E5B254';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(536 + k * 20, 284, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = tracksCut > 0 ? '#4EB87B' : '#FF8A42';
  ctx.beginPath();
  ctx.arc(600, 284, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Platter & Spinning Vinyl with bow-tie groove sheen
  ctx.save();
  ctx.fillStyle = '#E5B254';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(672, 250, 56, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1D181B';
  ctx.beginPath();
  ctx.ellipse(672, 246, 48, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 246, 229, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(672, 246, 36, 10, 0, -0.5, 0.5);
  ctx.stroke();

  const angle = animTime * (rpm === 33 ? 1.8 : rpm === 45 ? 2.6 : 4.2);
  ctx.fillStyle = tracksCut >= 3 ? '#F5C44E' : '#D94F30';
  ctx.beginPath();
  ctx.ellipse(672, 246, 17, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF6E5';
  ctx.beginPath();
  ctx.arc(672 + Math.cos(angle) * 11, 246 + Math.sin(angle) * 3.2, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Articulated S-curve Tonearm
  ctx.strokeStyle = memory.repairedLathe ? '#F0D590' : '#7D6A5A';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(726, 224);
  ctx.quadraticCurveTo(712, 236, memory.repairedLathe ? 688 : 736, memory.repairedLathe ? 243 : 244);
  ctx.stroke();
  if (memory.repairedLathe) {
    ctx.fillStyle = '#D94350';
    ctx.beginPath();
    ctx.arc(688, 244, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Espresso Siphon on counter-left
  drawGouacheRect(ctx, 198, 266, 38, 40, '#DFECEB', '#9CC1BF', INK, 2, 10);
  drawGouacheRect(ctx, 204, 294, 26, 12, rpm === 33 && !flags.tookEspresso ? '#522814' : '#7D6A5A', '#34160A', INK, 1.5, 3);
  if (rpm === 33 && !flags.tookEspresso) {
    drawSoftGlow(ctx, 217, 304, 24, 'rgba(255, 160, 65, 0.45)', 'rgba(255, 160, 65, 0)');
    ctx.strokeStyle = 'rgba(255, 246, 229, 0.72)';
    ctx.lineWidth = 2;
    for (let s = 0; s < 2; s++) {
      const sy = 258 - ((animTime * 22 + s * 14) % 24);
      ctx.beginPath();
      ctx.moveTo(212 + s * 10, sy);
      ctx.quadraticCurveTo(217 + s * 10, sy - 6, 211 + s * 10, sy - 12);
      ctx.stroke();
    }
  }

  // Archive Shelf Copper Wire glint in 45 RPM
  if (rpm === 45 && !flags.tookWire) {
    drawSoftGlow(ctx, 882, 242, 22, 'rgba(255, 178, 92, 0.5)', 'rgba(255, 178, 92, 0)');
    ctx.strokeStyle = '#E07B39';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(882, 244, 10, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Brass Cabinet Doors (open if unlocked)
  if (flags.cabinetUnlocked) {
    drawGouacheRect(ctx, 790, 318, 110, 82, '#2B150A', '#1A0B05', INK, 2, 3);
    drawGouacheRect(ctx, 772, 318, 22, 82, '#A76A36', '#7A471E', INK, 2, 2);
  } else {
    drawGouacheRect(ctx, 788, 316, 114, 86, '#9B602F', '#6B3D1A', INK, 2.2, 3);
    ctx.fillStyle = rpm === 78 ? '#7D6659' : '#E5B254';
    ctx.beginPath();
    ctx.arc(845, 358, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Brass Key glinting on Radiator in 33 RPM
  if (rpm === 33 && !flags.tookKey) {
    drawSoftGlow(ctx, 974, 332, 20, 'rgba(255, 222, 110, 0.65)', 'rgba(255, 222, 110, 0)');
    ctx.fillStyle = '#F5C44E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(966, 332, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(972, 330, 14, 4);
  }
}

export function drawBoothBackdrop(ctx, rpm) {
  const key = `booth_${rpm}`;
  const cached = getCachedBackdrop(key, GAME_WIDTH, GAME_HEIGHT, (offCtx) => paintBoothStatic(offCtx, rpm));
  ctx.drawImage(cached, 0, 0);
}
