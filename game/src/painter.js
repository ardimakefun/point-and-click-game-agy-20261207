import { INK } from './config.js';
import { createRng, range } from './random.js';

const backdropCache = new Map();
let paperPattern = null;
let sceneGrainPattern = null;

export function getPaperGrainPattern(ctx) {
  if (paperPattern) return paperPattern;
  const tile = document.createElement('canvas');
  tile.width = 160;
  tile.height = 160;
  const g = tile.getContext('2d');
  const rng = createRng(4545);
  for (let i = 0; i < 420; i++) {
    const x = range(rng, 0, 160);
    const y = range(rng, 0, 160);
    const w = range(rng, 1, 4.5);
    const h = range(rng, 0.8, 2.2);
    g.fillStyle = i % 2 === 0 ? 'rgba(255, 244, 220, 0.032)' : 'rgba(24, 12, 6, 0.042)';
    g.fillRect(x, y, w, h);
  }
  paperPattern = ctx.createPattern(tile, 'repeat');
  return paperPattern;
}

export function getCachedBackdrop(key, width, height, paintFn) {
  if (backdropCache.has(key)) return backdropCache.get(key);
  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const ctx = off.getContext('2d');
  paintFn(ctx);
  backdropCache.set(key, off);
  return off;
}

export function roundRectPath(ctx, x, y, w, h, r = 8) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function drawGouacheRect(ctx, x, y, w, h, topColor, bottomColor, strokeColor = INK, lineWidth = 2.4, r = 0) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, topColor);
  grad.addColorStop(1, bottomColor);
  ctx.save();
  if (r > 0) {
    roundRectPath(ctx, x, y, w, h, r);
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
  }
  ctx.fillStyle = grad;
  ctx.fill();
  if (strokeColor && lineWidth > 0) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPainterlyWash(ctx, rng, x, y, w, h, palette, count = 42) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  for (let i = 0; i < count; i++) {
    const cx = range(rng, x, x + w);
    const cy = range(rng, y, y + h);
    const rw = range(rng, 24, 95);
    const rh = range(rng, 10, 28);
    const angle = range(rng, -0.25, 0.25);
    ctx.fillStyle = palette[i % palette.length];
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw * 0.5, rh * 0.5, angle, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawBrushStrokes(ctx, rng, x, y, w, h, color, count = 24, minLen = 18, maxLen = 64) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const sx = range(rng, x, x + w);
    const sy = range(rng, y, y + h);
    const len = range(rng, minLen, maxLen);
    ctx.lineWidth = range(rng, 2, 7);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + len * 0.5, sy + range(rng, -4, 4), sx + len, sy + range(rng, -3, 3));
    ctx.stroke();
  }
  ctx.restore();
}

export function drawWoodFloor(ctx, rng, x, y, w, h, topColor, bottomColor) {
  drawGouacheRect(ctx, x, y, w, h, topColor, bottomColor, INK, 2.5);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  for (let row = 0; row < 5; row++) {
    const py = y + (row / 5) * h;
    const rowH = h / 5;
    const offset = (row % 2) * 90;
    for (let col = 0, px = x - offset; px < x + w; col++, px += 180) {
      ctx.fillStyle = (row + col) % 2 === 0 ? 'rgba(255, 222, 168, 0.10)' : 'rgba(34, 14, 6, 0.12)';
      ctx.fillRect(px, py, 180, rowH);
      if ((row + col) % 3 === 1) {
        ctx.strokeStyle = 'rgba(42, 18, 8, 0.24)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(px + 92, py + rowH * 0.55, 9, 3.2, 0.1, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.strokeStyle = 'rgba(36, 22, 16, 0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
    for (let px = x + offset; px < x + w; px += 180) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - 14, py + rowH);
      ctx.stroke();
    }
  }
  drawBrushStrokes(ctx, rng, x, y, w, h, 'rgba(255, 226, 178, 0.13)', 48, 35, 115);
  ctx.restore();
}

export function drawSoftGlow(ctx, cx, cy, r, innerColor, outerColor = 'rgba(0,0,0,0)') {
  const g = ctx.createRadialGradient(cx, cy, r * 0.05, cx, cy, r);
  g.addColorStop(0, innerColor);
  g.addColorStop(1, outerColor);
  ctx.save();
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSunbeam(ctx, xTop, wTop, xBot, wBot, yTop, yBot, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(xTop, yTop);
  ctx.lineTo(xTop + wTop, yTop);
  ctx.lineTo(xBot + wBot, yBot);
  ctx.lineTo(xBot, yBot);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawFramedCard(ctx, x, y, w, h, bg = '#1E130D', border = '#E5B254', radius = 14) {
  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = border;
  ctx.stroke();

  roundRectPath(ctx, x + 5, y + 5, w - 10, h - 10, Math.max(4, radius - 4));
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(255, 246, 229, 0.16)';
  ctx.stroke();
  ctx.restore();
}

export function drawSceneGrainAndVignette(ctx, y = 64, w = 1280, h = 454) {
  if (!sceneGrainPattern) {
    const tile = document.createElement('canvas');
    tile.width = 160;
    tile.height = 160;
    const g = tile.getContext('2d');
    const rng = createRng(9045);
    for (let k = 0; k < 160; k += 4) {
      g.fillStyle = k % 8 === 0 ? 'rgba(255, 240, 212, 0.036)' : 'rgba(24, 12, 6, 0.036)';
      g.fillRect(0, k, 160, 1);
      g.fillRect(k, 0, 1, 160);
    }
    for (let i = 0; i < 650; i++) {
      const gx = range(rng, 0, 160);
      const gy = range(rng, 0, 160);
      const r = range(rng, 1.1, 2.5);
      g.fillStyle = i % 2 === 0 ? 'rgba(255, 244, 218, 0.082)' : 'rgba(20, 10, 6, 0.088)';
      g.fillRect(gx, gy, r, r);
    }
    sceneGrainPattern = ctx.createPattern(tile, 'repeat');
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, y, w, h);
  ctx.clip();

  if (sceneGrainPattern) {
    ctx.fillStyle = sceneGrainPattern;
    ctx.fillRect(0, y, w, h);
  }

  const vig = ctx.createRadialGradient(w * 0.5, y + h * 0.48, 260, w * 0.5, y + h * 0.48, 740);
  vig.addColorStop(0, 'rgba(18, 9, 5, 0)');
  vig.addColorStop(1, 'rgba(18, 9, 5, 0.34)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, y, w, h);
  ctx.restore();
}
