import { ERAS, INK } from './config.js';
import { drawGouacheRect, drawSoftGlow } from './painter.js';

export function drawNadia(ctx, state) {
  const { nadia, rpm, animTime } = state;
  const era = ERAS[rpm];
  const bob = nadia.walking ? Math.abs(Math.sin(animTime * 11)) * 5 : Math.sin(animTime * 2.2) * 1.4;
  const stride = nadia.walking ? Math.sin(animTime * 11) * 10 : 0;
  const reach = nadia.actionTimer > 0 ? 13 : 0;
  const blink = Math.floor(animTime * 1.4) % 7 === 0 && (animTime * 1.4) % 1 > 0.9;

  ctx.save();
  ctx.translate(nadia.x, nadia.y);
  ctx.scale(nadia.facing, 1);

  // Soft warm ground contact shadow
  ctx.fillStyle = 'rgba(18, 9, 5, 0.42)';
  ctx.beginPath();
  ctx.ellipse(0, 7, 32, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm rim glow behind silhouette
  drawSoftGlow(ctx, 4, -96, 84, 'rgba(255, 224, 165, 0.16)', 'rgba(0,0,0,0)');

  ctx.translate(0, -bob);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';

  // Tapered cuffed olive trousers & lace-up brown oxfords
  const drawLeg = (ox, oy, legColor, cuffColor) => {
    ctx.fillStyle = legColor;
    ctx.beginPath();
    ctx.moveTo(ox - 8, -58);
    ctx.lineTo(ox + 8, -58);
    ctx.lineTo(ox + 6.5, -10);
    ctx.lineTo(ox - 6.5, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawGouacheRect(ctx, ox - 7.5, -15, 15, 7, cuffColor, legColor, INK, 1.8, 2);

    // Oxford shoe + heel + lace highlight
    ctx.fillStyle = '#5E3219';
    ctx.beginPath();
    ctx.ellipse(ox + 3, -3 + oy, 12.5, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9B5A34';
    ctx.beginPath();
    ctx.ellipse(ox + 7, -5 + oy, 4, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawLeg(-9 - stride * 0.42, 0, '#4E5B33', '#607040');
  drawLeg(9 + stride * 0.42, 0, '#627042', '#738251');

  // Belted waist & teal turtleneck underneath
  drawGouacheRect(ctx, -12, -125, 24, 24, '#369791', '#1D5E5B', INK, 2.2, 6);

  // Curved open cream cardigan with lapels, pockets, and button column
  ctx.fillStyle = '#F7EDD8';
  ctx.beginPath();
  ctx.moveTo(-18, -116);
  ctx.quadraticCurveTo(0, -122, 18, -116);
  ctx.quadraticCurveTo(23, -88, 20, -56);
  ctx.lineTo(-20, -56);
  ctx.quadraticCurveTo(-23, -88, -18, -116);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cardigan lapel V & warm right-side rim highlight
  ctx.strokeStyle = 'rgba(255, 250, 238, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(15, -113);
  ctx.quadraticCurveTo(19, -86, 17, -60);
  ctx.stroke();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, -116);
  ctx.lineTo(3, -96);
  ctx.lineTo(9, -116);
  ctx.moveTo(3, -96);
  ctx.lineTo(3, -57);
  ctx.stroke();

  // Cardigan buttons & stitched pocket
  ctx.fillStyle = '#8B5A2B';
  for (let by = -89; by <= -65; by += 12) {
    ctx.beginPath();
    ctx.arc(7, by, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }
  drawGouacheRect(ctx, 8, -78, 10, 11, '#E6D6B8', '#D3BFA0', INK, 1.5, 2);

  // Waist belt
  drawGouacheRect(ctx, -19, -64, 38, 6, '#5B321B', '#3E2010', INK, 1.6, 2);
  ctx.fillStyle = era.accent;
  ctx.fillRect(1, -63.5, 6, 5);

  // Coiled mustard studio headphones around neck
  ctx.strokeStyle = '#E5A832';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.arc(1, -111, 16.5, 0.25, Math.PI - 0.25);
  ctx.stroke();
  ctx.fillStyle = '#2A1810';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-14, -105, 6.2, 0, Math.PI * 2);
  ctx.arc(16, -105, 6.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Articulated arm + hand cuff
  ctx.fillStyle = '#F2E4C8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.roundRect(10, -111 - reach * 0.35, 13 + reach, 32, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F2C5A0';
  ctx.beginPath();
  ctx.arc(17 + reach, -78 - reach * 0.35, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Layered dark bob hair + neck + sculpted face
  ctx.fillStyle = '#231614';
  ctx.beginPath();
  ctx.ellipse(-3, -142, 23, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Face oval
  ctx.fillStyle = '#F3C7A4';
  ctx.beginPath();
  ctx.ellipse(4, -142, 16, 18.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Sweeping bangs & hair highlight arc
  ctx.fillStyle = '#231614';
  ctx.beginPath();
  ctx.moveTo(-14, -151);
  ctx.quadraticCurveTo(2, -162, 19, -149);
  ctx.quadraticCurveTo(6, -143, -12, -143);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 214, 178, 0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-8, -146, 12, Math.PI * 0.75, Math.PI * 1.3);
  ctx.stroke();

  // Gold hoop earring
  ctx.strokeStyle = '#E5B254';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-8, -135, 4, 0, Math.PI * 2);
  ctx.stroke();

  // Eyebrow, eye with catchlight, nose, cheek blush, warm smile
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(6, -149);
  ctx.quadraticCurveTo(10, -151, 13, -149);
  ctx.stroke();

  ctx.fillStyle = INK;
  if (blink) {
    ctx.fillRect(7, -144, 5.5, 2);
  } else {
    ctx.beginPath();
    ctx.arc(10, -144, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF6E5';
    ctx.beginPath();
    ctx.arc(11, -145, 0.95, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = '#C48A69';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(14, -143);
  ctx.lineTo(16.5, -139);
  ctx.lineTo(14, -138);
  ctx.stroke();

  ctx.fillStyle = 'rgba(217, 110, 96, 0.55)';
  ctx.beginPath();
  ctx.ellipse(6.5, -136, 4, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(11, -135, 4.5, 0.15, Math.PI * 0.72);
  ctx.stroke();

  // Slouchy angled crimson beret with fold crease
  ctx.save();
  ctx.translate(-2, -161);
  ctx.rotate(-0.2);
  drawGouacheRect(ctx, -24, -13, 46, 19, '#DF4732', '#9F2619', INK, 2.4, 9);
  ctx.strokeStyle = 'rgba(255, 210, 185, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, -9);
  ctx.quadraticCurveTo(0, -11, 13, -8);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -13);
  ctx.lineTo(-2, -19);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

export function drawOskar(ctx, state) {
  const { rpm, animTime, memory, tracksCut, mode } = state;
  const celebrating = tracksCut >= 3 || mode === 'ending';
  const x = celebrating ? 1022 : 330;
  const y = celebrating ? 448 : 398;
  const facing = celebrating ? -1 : 1;

  const hairColor = rpm === 33 ? '#7B3C22' : rpm === 45 ? '#877B72' : '#EAE4DB';
  const coatTop = rpm === 33 ? '#BA6F3E' : rpm === 45 ? '#D4BD92' : '#2F7773';
  const coatBot = rpm === 33 ? '#7A4221' : rpm === 45 ? '#9B8258' : '#1D4947';
  const bob = Math.sin(animTime * 1.9) * 1.5;

  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(facing, 1);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';

  // Ground shadow
  ctx.fillStyle = 'rgba(18, 9, 5, 0.38)';
  ctx.beginPath();
  ctx.ellipse(0, 7 + bob, 34, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Slacks & oxfords
  drawGouacheRect(ctx, -18, -58, 15, 56, '#43332C', '#2B201A', INK, 2.2, 4);
  drawGouacheRect(ctx, 3, -58, 15, 56, '#503E35', '#322620', INK, 2.2, 4);
  ctx.fillStyle = '#3B2216';
  ctx.beginPath();
  ctx.ellipse(-9, -1, 11, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(12, -1, 11, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Rounded tweed jacket with herringbone ticks, lapels, and crimson pocket square
  ctx.fillStyle = coatTop;
  ctx.beginPath();
  ctx.moveTo(-25, -126);
  ctx.quadraticCurveTo(0, -135, 25, -126);
  ctx.quadraticCurveTo(28, -88, 25, -52);
  ctx.lineTo(-25, -52);
  ctx.quadraticCurveTo(-28, -88, -25, -126);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle tweed stipple
  ctx.strokeStyle = 'rgba(36, 22, 16, 0.16)';
  ctx.lineWidth = 1.4;
  for (let ty = -114; ty <= -66; ty += 14) {
    ctx.beginPath();
    ctx.moveTo(-18, ty);
    ctx.lineTo(-13, ty + 3);
    ctx.moveTo(13, ty + 4);
    ctx.lineTo(18, ty + 1);
    ctx.stroke();
  }

  // Waistcoat + buttons + neckerchief
  drawGouacheRect(ctx, -10, -128, 20, 56, '#F2E5CB', '#CEBC98', INK, 1.9, 4);
  ctx.fillStyle = '#3B2418';
  for (let wy = -112; wy <= -82; wy += 10) {
    ctx.beginPath();
    ctx.arc(0, wy, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#C9442B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-19, -98);
  ctx.lineTo(-13, -105);
  ctx.lineTo(-10, -96);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Detailed curved Brass Alto Saxophone (J-neck, pearl key dots, flared hollow bell)
  ctx.save();
  if (celebrating) {
    ctx.translate(22, -110);
    ctx.rotate(-0.48);
  } else {
    ctx.translate(20, -92);
    ctx.rotate(0.14);
  }
  // Curved neck
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(-6, -24);
  ctx.quadraticCurveTo(2, -30, 4, -14);
  ctx.stroke();
  ctx.strokeStyle = '#F2C14E';
  ctx.lineWidth = 3.2;
  ctx.stroke();

  // Main tube & bell
  drawGouacheRect(ctx, -4, -16, 10, 38, '#F5C44E', '#B87E1E', INK, 2, 4);
  ctx.fillStyle = '#F5C44E';
  ctx.beginPath();
  ctx.moveTo(4, 18);
  ctx.quadraticCurveTo(18, 24, 22, 6);
  ctx.lineTo(12, 4);
  ctx.quadraticCurveTo(10, 14, 4, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#6E3914';
  ctx.beginPath();
  ctx.ellipse(17, 5, 5.5, 2.5, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Pearl keys
  ctx.fillStyle = '#FFF6E5';
  for (let ky = -8; ky <= 8; ky += 5.5) {
    ctx.beginPath();
    ctx.arc(1, ky, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Coat bottom rim
  ctx.fillStyle = coatBot;
  ctx.globalAlpha = 0.25;
  ctx.fillRect(-23, -72, 46, 18);
  ctx.globalAlpha = 1;

  // Head + Sideburns + Nose + Spectacles + Bushy Mustache
  ctx.fillStyle = '#E8B692';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -152, 18.5, 20.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Sideburn
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.roundRect(-15, -162, 6, 16, 3);
  ctx.fill();
  ctx.stroke();

  // Bushy curved mustache
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.moveTo(-10, -142);
  ctx.quadraticCurveTo(2, -148, 14, -141);
  ctx.quadraticCurveTo(4, -136, -10, -142);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Eyes & brass spectacles in '74 / '99
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(7, -154, 2.5, 0, Math.PI * 2);
  ctx.fill();
  if (rpm !== 33) {
    ctx.strokeStyle = '#E5B254';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.arc(7, -154, 5.8, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (memory.warmedOskar || celebrating) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(4, -139, 5, 0.1, Math.PI * 0.78);
    ctx.stroke();
  }

  // Newsboy flat cap with brim seam
  drawGouacheRect(ctx, -21, -175, 43, 15, '#663D27', '#3E2214', INK, 2.3, 8);
  drawGouacheRect(ctx, 2, -165, 23, 6.5, '#3E2214', '#241610', INK, 2, 3);

  // Subtle floating music notes when warmed or celebrating
  if (memory.warmedOskar || celebrating) {
    const dy = (animTime * 18) % 24;
    ctx.fillStyle = '#F5C44E';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('♪', 28, -148 - dy * 0.6);
    ctx.fillText('♫', 42, -168 - (dy + 10) % 20);
  }

  ctx.restore();
}

export function drawStudioCat(ctx, state) {
  const { rpm, animTime } = state;
  const x = 1016;
  const y = 334;
  const fur = rpm === 33 ? '#EB903E' : rpm === 45 ? '#D87D36' : '#CAA886';
  const scale = rpm === 33 ? 0.8 : rpm === 45 ? 0.96 : 1.08;

  ctx.save();
  ctx.translate(x, y);

  // Velvet cushion with gold corner tassels on radiator top
  drawGouacheRect(ctx, -26, -4, 52, 10, '#962E2A', '#611917', INK, 2, 5);
  ctx.fillStyle = '#E5B254';
  ctx.beginPath();
  ctx.arc(-25, 4, 2.8, 0, Math.PI * 2);
  ctx.arc(25, 4, 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, -3);
  ctx.scale(scale, scale);

  // Curled tail
  const wag = Math.sin(animTime * 2.5) * 3;
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  ctx.strokeStyle = INK;
  ctx.beginPath();
  ctx.moveTo(12, -2);
  ctx.quadraticCurveTo(28, -14 + wag, 20, -25 + wag);
  ctx.stroke();
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = fur;
  ctx.stroke();

  // Body & Tabby stripes
  ctx.fillStyle = fur;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, -6, 17, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(84, 40, 16, 0.5)';
  ctx.lineWidth = 1.6;
  for (let sx = -4; sx <= 6; sx += 5) {
    ctx.beginPath();
    ctx.moveTo(sx, -15);
    ctx.lineTo(sx + 1, -8);
    ctx.stroke();
  }

  // Head & Ears
  ctx.fillStyle = fur;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-11, -15, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-18, -21);
  ctx.lineTo(-16, -29);
  ctx.lineTo(-11, -23);
  ctx.moveTo(-10, -23);
  ctx.lineTo(-6, -29);
  ctx.lineTo(-4, -20);
  ctx.fill();
  ctx.stroke();

  // Sleepy eyes, pink nose, whiskers
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(-14, -15, 2.2, Math.PI, 0);
  ctx.arc(-8, -15, 2.2, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#F29A9A';
  ctx.beginPath();
  ctx.arc(-11, -12, 1.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawSpeakerPortrait(ctx, speaker, rpm, cx, cy, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = speaker === 'OSKAR' ? '#36231C' : '#2D3A3E';
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = '#E5B254';
  ctx.stroke();
  ctx.clip();

  if (speaker === 'OSKAR') {
    const hair = rpm === 33 ? '#7B3C22' : rpm === 45 ? '#877B72' : '#EAE4DB';
    drawGouacheRect(ctx, cx - r * 0.5, cy + r * 0.38, r, r * 0.65, '#BA6F3E', '#7A4221', INK, 1.6, 6);
    ctx.fillStyle = '#E8B692';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy + 4, r * 0.52, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eyes + spectacles
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(cx - 6, cy + 1, 2, 0, Math.PI * 2);
    ctx.arc(cx + 6, cy + 1, 2, 0, Math.PI * 2);
    ctx.fill();
    if (rpm !== 33) {
      ctx.strokeStyle = '#E5B254';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx - 6, cy + 1, 4.5, 0, Math.PI * 2);
      ctx.arc(cx + 6, cy + 1, 4.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Mustache
    ctx.fillStyle = hair;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 11, r * 0.34, r * 0.12, 0, 0, Math.PI);
    ctx.fill();
    ctx.stroke();
    // Flat cap
    drawGouacheRect(ctx, cx - r * 0.62, cy - r * 0.6, r * 1.24, r * 0.42, '#663D27', '#3E2214', INK, 1.8, 6);
  } else {
    drawGouacheRect(ctx, cx - r * 0.48, cy + r * 0.42, r * 0.96, r * 0.6, '#369791', '#1D5E5B', INK, 1.6, 6);
    ctx.fillStyle = '#231614';
    ctx.beginPath();
    ctx.arc(cx, cy + 4, r * 0.58, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F3C7A4';
    ctx.beginPath();
    ctx.arc(cx, cy + 6, r * 0.46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#231614';
    ctx.beginPath();
    ctx.arc(cx, cy - 2, r * 0.46, Math.PI * 1.05, Math.PI * 1.95);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(cx - 5, cy + 5, 2, 0, Math.PI * 2);
    ctx.arc(cx + 5, cy + 5, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy + 11, 4, 0.15, Math.PI - 0.15);
    ctx.stroke();
    drawGouacheRect(ctx, cx - r * 0.6, cy - r * 0.64, r * 1.2, r * 0.42, '#DF4732', '#9F2619', INK, 1.8, 8);
  }
  ctx.restore();
}
