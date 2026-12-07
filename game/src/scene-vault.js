import { ERAS, GAME_HEIGHT, GAME_WIDTH, INK } from './config.js';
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

function paintVaultStatic(ctx, rpm) {
  const era = ERAS[rpm];
  const rng = createRng(4599 + rpm * 23);

  // Back wall + layered gouache color variation washes + timber beam rafters
  drawGouacheRect(ctx, 0, 64, GAME_WIDTH, 340, era.wallTop, era.wallBottom, null, 0);
  const washColors = rpm === 78
    ? ['rgba(209, 120, 144, 0.16)', 'rgba(122, 86, 152, 0.16)', 'rgba(255, 190, 132, 0.11)']
    : ['rgba(245, 178, 92, 0.11)', 'rgba(176, 84, 52, 0.12)', 'rgba(63, 167, 160, 0.07)'];
  drawPainterlyWash(ctx, rng, 0, 64, GAME_WIDTH, 300, washColors, 48);
  drawBrushStrokes(ctx, rng, 0, 64, GAME_WIDTH, 340, 'rgba(255, 224, 180, 0.085)', 42, 35, 115);
  drawGouacheRect(ctx, 0, 64, GAME_WIDTH, 16, '#4E2918', '#33180E', INK, 2);

  // Upper Archive Tape Shelves (left-center above press)
  drawGouacheRect(ctx, 204, 102, 194, 52, '#6E3B20', '#4A2613', INK, 2.2, 4);
  const tapeBoxColors = ['#E5B254', '#3FA7A0', '#D94F30', '#F5EAD4', '#C97B42'];
  for (let b = 0; b < 7; b++) {
    drawGouacheRect(ctx, 214 + b * 25, 110, 20, 36, tapeBoxColors[b % tapeBoxColors.length], '#2A1811', INK, 1.4, 2);
  }

  // Interior glass window looking back toward Booth 45 + warm glow + Oskar silhouette
  drawGouacheRect(ctx, 474, 112, 240, 114, rpm === 78 ? '#5B456E' : '#5E3824', rpm === 78 ? '#3E2E52' : '#3C2113', INK, 3, 6);
  ctx.fillStyle = 'rgba(255, 206, 132, 0.28)';
  ctx.beginPath();
  ctx.arc(544, 184, 28, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = 'rgba(20, 11, 8, 0.55)';
  ctx.beginPath();
  ctx.arc(624, 190, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(606, 204, 36, 20);

  // Skylight Alcove (upper right)
  drawGouacheRect(ctx, 774, 80, 198, 92, era.skyTop, era.skyBottom, INK, 3.2, 8);
  if (rpm === 78) {
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = '#FFF4D8';
      ctx.fillRect(range(rng, 784, 962), range(rng, 88, 162), 2.2, 2.2);
    }
    ctx.fillStyle = '#FFE8B0';
    ctx.beginPath();
    ctx.arc(926, 112, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = era.skyTop;
    ctx.beginPath();
    ctx.arc(933, 108, 11, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(873, 80);
  ctx.lineTo(873, 172);
  ctx.stroke();

  // Riveted copper heat pipe linking Tube Amp -> Foil Sleeve Press along wall
  drawGouacheRect(ctx, 340, 368, 710, 10, '#D9894C', '#915527', INK, 1.8, 3);
  for (let rx = 380; rx < 1030; rx += 95) {
    drawGouacheRect(ctx, rx, 365, 10, 16, '#F2BE63', '#A8742B', INK, 1.5, 2);
  }

  // Wainscoting & Wood floor + contact shadows + braided runner rug
  drawGouacheRect(ctx, 0, 354, GAME_WIDTH, 50, '#6E3D2A', '#4F2B1D', INK, 2.4);
  drawWoodFloor(ctx, rng, 0, 402, GAME_WIDTH, 118, era.floorTop, era.floorBottom);
  ctx.fillStyle = 'rgba(16, 8, 4, 0.34)';
  ctx.fillRect(214, 408, 170, 8);
  ctx.fillRect(496, 408, 236, 8);
  ctx.fillRect(796, 408, 154, 8);
  ctx.fillRect(1044, 408, 180, 8);
  drawGouacheRect(ctx, 210, 446, 820, 44, rpm === 78 ? '#873A49' : '#9E3E29', '#66241B', INK, 2.2, 18);
  ctx.strokeStyle = '#E5B254';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(226, 452, 788, 32);

  // Diagonal skylight beam + dust motes
  drawSunbeam(ctx, 780, 185, 690, 320, 172, 515, era.sunbeam);
  ctx.fillStyle = 'rgba(255, 244, 210, 0.38)';
  for (let m = 0; m < 12; m++) {
    ctx.beginPath();
    ctx.arc(range(rng, 750, 960), range(rng, 190, 450), range(rng, 1.2, 2.4), 0, Math.PI * 2);
    ctx.fill();
  }

  // Left Door back to Booth 45
  drawGouacheRect(ctx, 28, 152, 126, 260, '#5F3520', '#3B1E11', INK, 3, 8);
  drawGouacheRect(ctx, 40, 166, 102, 244, '#442828', '#2D1819', INK, 2.2, 5);
  ctx.fillStyle = '#E5B254';
  ctx.font = 'bold 12px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BOOTH 45', 91, 192);

  // Foil Sleeve Press pedestal (left-center)
  drawGouacheRect(ctx, 214, 304, 170, 108, '#9D5B34', '#6B3A1E', INK, 2.8, 6);
  drawGouacheRect(ctx, 228, 324, 142, 68, '#884B28', '#5E3117', INK, 1.6, 4);
  drawGouacheRect(ctx, 204, 294, 190, 18, '#D18E56', '#A36634', INK, 2.5, 4);

  // Center Magnetic Tape Splicer Bench
  drawGouacheRect(ctx, 496, 304, 236, 108, '#93532E', '#63341A', INK, 2.8, 6);
  drawGouacheRect(ctx, 514, 324, 200, 68, '#7E4524', '#562C15', INK, 1.6, 4);
  drawGouacheRect(ctx, 484, 294, 260, 18, '#C9864E', '#9C6030', INK, 2.5, 4);

  // Right-center Wax Drying Rack frame
  drawGouacheRect(ctx, 796, 240, 154, 172, '#8A4D2A', '#5C3017', INK, 2.8, 6);
  for (let py = 274; py <= 372; py += 46) {
    drawGouacheRect(ctx, 804, py, 138, 8, '#C9864E', '#9A6030', INK, 1.8);
  }

  // Far-right Tube Amplifier Chassis + woven brass speaker grille
  drawGouacheRect(ctx, 1044, 250, 180, 162, '#5B3C34', '#3C2620', INK, 3, 8);
  drawGouacheRect(ctx, 1058, 326, 152, 68, '#E5B254', '#A87228', INK, 2.2, 4);
  ctx.strokeStyle = 'rgba(36, 22, 16, 0.25)';
  ctx.lineWidth = 1.4;
  for (let gx = 1070; gx < 1164; gx += 12) {
    ctx.beginPath();
    ctx.moveTo(gx, 330);
    ctx.lineTo(gx, 390);
    ctx.stroke();
  }
  for (let k = 0; k < 3; k++) {
    ctx.fillStyle = '#E5B254';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(1078 + k * 28, 286, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  const pat = getPaperGrainPattern(ctx);
  if (pat) {
    ctx.fillStyle = pat;
    ctx.fillRect(0, 64, GAME_WIDTH, 456);
  }
}

export function drawVaultDynamicProps(ctx, state) {
  const { rpm, animTime, flags, memory } = state;

  // Warm overhead task glows over Press and Splicer
  drawSoftGlow(ctx, 298, 255, 145, 'rgba(255, 218, 152, 0.24)', 'rgba(255, 218, 152, 0)');
  drawSoftGlow(ctx, 614, 266, 140, 'rgba(255, 218, 152, 0.24)', 'rgba(255, 218, 152, 0)');

  // Skylight postcard in 78 RPM
  if (rpm === 78) {
    drawSoftGlow(ctx, 908, 154, 28, 'rgba(255, 196, 148, 0.55)', 'rgba(255, 196, 148, 0)');
    drawGouacheRect(ctx, 892, 140, 32, 22, memory.foundDedication ? '#FFE9B8' : '#FFF6E5', '#DFC695', INK, 1.8, 2);
  }

  // Foil Sleeve Press twin steel columns + screw + pressure dial + heat shimmer
  const pressHot = flags.ampWarmed && rpm === 45;
  if (pressHot) {
    drawSoftGlow(ctx, 296, 268, 72, 'rgba(255, 165, 68, 0.48)', 'rgba(255, 165, 68, 0)');
  }
  drawGouacheRect(ctx, 248, 232, 10, 62, '#9A8C7D', '#5F5347', INK, 1.8, 2);
  drawGouacheRect(ctx, 334, 232, 10, 62, '#9A8C7D', '#5F5347', INK, 1.8, 2);
  drawGouacheRect(ctx, 290, 198, 12, 32, '#C88E41', '#8A5A20', INK, 1.8, 2);
  drawGouacheRect(ctx, 244, 212, 104, 34, '#C88E41', '#8D5D22', INK, 2.4, 5);
  drawGouacheRect(ctx, 256, 264, 80, 18, pressHot ? '#FF9844' : '#7C6C60', pressHot ? '#D65424' : '#4E4138', INK, 2.2, 3);
  // Pressure dial
  ctx.fillStyle = '#FFF6E5';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(270, 228, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#C93A2B';
  ctx.beginPath();
  ctx.moveTo(270, 228);
  ctx.lineTo(pressHot ? 275 : 265, 222);
  ctx.stroke();
  // Press hand crank
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(348, 226);
  ctx.lineTo(376, 210);
  ctx.stroke();
  ctx.fillStyle = '#D94F30';
  ctx.beginPath();
  ctx.arc(376, 210, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Splicing Tape roll on Press bench in 45 RPM
  if (rpm === 45 && !flags.tookTape) {
    drawSoftGlow(ctx, 226, 280, 26, 'rgba(63, 167, 160, 0.55)', 'rgba(63, 167, 160, 0)');
    ctx.fillStyle = '#3FA7A0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(226, 280, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF6E5';
    ctx.beginPath();
    ctx.arc(226, 280, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center Magnetic Tape Splicer Bench & Gooseneck Lamp + 3-spoke reels
  drawSoftGlow(ctx, 614, 266, 95, 'rgba(255, 220, 148, 0.30)', 'rgba(255, 220, 148, 0)');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(524, 294);
  ctx.quadraticCurveTo(526, 222, 578, 232);
  ctx.stroke();
  ctx.fillStyle = '#D67B3A';
  ctx.beginPath();
  ctx.arc(582, 235, 11, 0, Math.PI, true);
  ctx.fill();
  ctx.stroke();
  for (let i = 0; i < 2; i++) {
    const rx = 582 + i * 68;
    ctx.fillStyle = '#E5B254';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(rx, 276, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#241610';
    for (let sp = 0; sp < 3; sp++) {
      const sa = (sp * Math.PI * 2) / 3 + animTime * 0.4;
      ctx.beginPath();
      ctx.arc(rx + Math.cos(sa) * 11, 276 + Math.sin(sa) * 11, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(rx, 276, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#3A2823';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(582, 294);
  ctx.lineTo(650, 294);
  ctx.stroke();

  // Wax Rack Discs
  if (!flags.tookWax) {
    const wx = 874;
    const wy = 310;
    if (rpm === 33) {
      drawSoftGlow(ctx, wx, wy, 40, 'rgba(242, 202, 107, 0.48)', 'rgba(242, 202, 107, 0)');
    }
    ctx.fillStyle = rpm === 33 ? '#F2CA6B' : rpm === 45 ? '#C49A48' : '#78624D';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(wx, wy, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#241610';
    ctx.beginPath();
    ctx.arc(wx, wy, 5, 0, Math.PI * 2);
    ctx.fill();
    if (rpm === 78) {
      ctx.beginPath();
      ctx.moveTo(wx - 14, wy - 10);
      ctx.lineTo(wx + 12, wy + 14);
      ctx.stroke();
    }
  }

  // Tube Amplifier 4 Vacuum Tubes with visible filaments & bright warm ambient halo
  const pulse = 0.82 + Math.sin(animTime * 4) * 0.14;
  if (flags.ampWarmed) {
    drawSoftGlow(ctx, 1130, 232, 220, 'rgba(255, 174, 82, 0.44)', 'rgba(255, 174, 82, 0)');
    drawSoftGlow(ctx, 1125, 420, 140, 'rgba(255, 168, 78, 0.22)', 'rgba(255, 168, 78, 0)');
  }
  for (let t = 0; t < 4; t++) {
    const tx = 1068 + t * 34;
    if (flags.ampWarmed) {
      drawSoftGlow(ctx, tx + 10, 228, 68, `rgba(255, 162, 68, ${Math.min(0.95, pulse * 0.88)})`, 'rgba(255, 132, 46, 0)');
    }
    drawGouacheRect(ctx, tx, 204, 20, 46, flags.ampWarmed ? '#FFD48A' : '#8A807C', flags.ampWarmed ? '#F27630' : '#58504C', INK, 2, 8);
    ctx.strokeStyle = flags.ampWarmed ? '#FFF4C8' : '#554E4B';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tx + 10, 218);
    ctx.lineTo(tx + 10, 240);
    ctx.stroke();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(1188, 358);
  ctx.lineTo(1188, flags.ampWarmed ? 336 : 378);
  ctx.stroke();
  ctx.fillStyle = flags.ampWarmed ? '#4EB87B' : '#E06043';
  ctx.beginPath();
  ctx.arc(1188, flags.ampWarmed ? 336 : 378, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

export function drawVaultBackdrop(ctx, rpm) {
  const key = `vault_${rpm}`;
  const cached = getCachedBackdrop(key, GAME_WIDTH, GAME_HEIGHT, (offCtx) => paintVaultStatic(offCtx, rpm));
  ctx.drawImage(cached, 0, 0);
}
