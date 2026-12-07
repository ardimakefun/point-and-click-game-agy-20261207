import { INK } from './config.js';
import { drawGouacheRect } from './painter.js';

export function drawItemIcon(ctx, itemId, cx, cy, size = 48) {
  const r = size * 0.44;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';

  if (itemId === 'copper_wire') {
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = i === 1 ? '#F29A52' : '#D96B27';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(0, (i - 1) * 4, r * 0.78, r * 0.44, 0.12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.78, r * 0.44, 0.12, 0, Math.PI * 2);
    ctx.stroke();
  } else if (itemId === 'brass_key') {
    ctx.rotate(-0.45);
    ctx.fillStyle = '#F5C44E';
    ctx.beginPath();
    ctx.arc(-r * 0.42, 0, r * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#140C08';
    ctx.beginPath();
    ctx.arc(-r * 0.42, 0, r * 0.13, 0, Math.PI * 2);
    ctx.fill();
    drawGouacheRect(ctx, -r * 0.12, -3.5, r * 0.92, 7, '#F5C44E', '#C48A25', INK, 1.8, 2);
    drawGouacheRect(ctx, r * 0.48, 3.5, 6, 8, '#F5C44E', '#C48A25', INK, 1.6, 1);
    drawGouacheRect(ctx, r * 0.68, 3.5, 6, 6, '#F5C44E', '#C48A25', INK, 1.6, 1);
  } else if (itemId === 'ruby_stylus') {
    ctx.rotate(-0.35);
    drawGouacheRect(ctx, -r * 0.68, -6, r * 0.95, 12, '#EAD6B2', '#B59B70', INK, 2, 3);
    ctx.fillStyle = '#E03D4C';
    ctx.beginPath();
    ctx.moveTo(r * 0.25, -8);
    ctx.lineTo(r * 0.78, 0);
    ctx.lineTo(r * 0.25, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (itemId === 'lathe_head') {
    drawGouacheRect(ctx, -r * 0.65, -r * 0.55, r * 1.1, r * 0.85, '#E5B254', '#A76E22', INK, 2.2, 5);
    ctx.strokeStyle = '#E07B39';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-r * 0.7, r * 0.1);
    ctx.quadraticCurveTo(-r * 0.9, r * 0.6, -r * 0.2, r * 0.6);
    ctx.stroke();
    ctx.fillStyle = '#E03D4C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(r * 0.3, r * 0.25);
    ctx.lineTo(r * 0.72, r * 0.65);
    ctx.lineTo(r * 0.05, r * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (itemId === 'hot_espresso') {
    ctx.fillStyle = '#FFF6E5';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.58, r * 0.78, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawGouacheRect(ctx, -r * 0.48, -r * 0.2, r * 0.96, r * 0.72, '#D95D39', '#9E381C', INK, 2, 8);
    ctx.fillStyle = '#3B1A0D';
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.2, r * 0.46, r * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFE4B2';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, -r * 0.42);
    ctx.quadraticCurveTo(0, -r * 0.68, -5, -r * 0.88);
    ctx.moveTo(6, -r * 0.42);
    ctx.quadraticCurveTo(12, -r * 0.68, 7, -r * 0.88);
    ctx.stroke();
  } else if (itemId === 'torn_reel') {
    ctx.fillStyle = '#C96D3B';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.76, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2B1712';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF6E5';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#E06043';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(r * 0.42, r * 0.28);
    ctx.lineTo(r * 0.88, r * 0.56);
    ctx.stroke();
  } else if (itemId === 'splicing_tape') {
    ctx.fillStyle = '#3FA7A0';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F5C44E';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#140C08';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3FA7A0';
    ctx.fillRect(r * 0.22, r * 0.48, r * 0.62, 6);
    ctx.strokeRect(r * 0.22, r * 0.48, r * 0.62, 6);
  } else if (itemId === 'master_reel') {
    ctx.fillStyle = '#E5B254';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#241610';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4EB87B';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (itemId === 'fresh_wax') {
    ctx.fillStyle = '#F2CA6B';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.52, -0.4, 1.3);
    ctx.stroke();
    ctx.fillStyle = '#140C08';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else if (itemId === 'gold_stamp') {
    ctx.fillStyle = '#F5C44E';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D94330';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 11px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('45', 0, 4);
  } else if (itemId === 'gold_record') {
    ctx.fillStyle = '#F5C44E';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.58)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.64, -0.7, 0.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.64, Math.PI - 0.7, Math.PI + 0.9);
    ctx.stroke();
    ctx.fillStyle = '#D94330';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 10px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('45', 0, 3.5);
    // White-gold sparkle stars
    ctx.fillStyle = '#FFF9E2';
    for (const [sx, sy] of [[r * 0.68, -r * 0.66], [-r * 0.7, r * 0.62]]) {
      ctx.beginPath();
      ctx.moveTo(sx, sy - 5);
      ctx.lineTo(sx + 1.5, sy - 1.5);
      ctx.lineTo(sx + 5, sy);
      ctx.lineTo(sx + 1.5, sy + 1.5);
      ctx.lineTo(sx, sy + 5);
      ctx.lineTo(sx - 1.5, sy + 1.5);
      ctx.lineTo(sx - 5, sy);
      ctx.lineTo(sx - 1.5, sy - 1.5);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.restore();
}
