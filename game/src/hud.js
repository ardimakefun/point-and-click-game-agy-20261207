import {
  CORAL,
  CREAM,
  EMERALD,
  ERAS,
  GAME_HOOK,
  GAME_SUBTITLE,
  GAME_TITLE,
  GOLD,
  INK,
  LAYOUT,
  MUTED_CREAM,
  PANEL_BG,
  ROOMS,
  RPM_ORDER,
  TEAL,
  TRAY_BG,
} from './config.js';
import { currentObjectiveHint, memoryTags } from './dialogue.js';
import { drawSpeakerPortrait } from './characters.js';
import { drawItemIcon } from './icons.js';
import { drawFramedCard, drawGouacheRect, roundRectPath } from './painter.js';
import { HOTSPOTS, ITEMS, findCombination, hotspotDisplayState } from './story.js';

function drawPillButton(ctx, x, y, w, h, label, active, accentColor = GOLD, textColor = CREAM) {
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 8);
  ctx.fillStyle = active ? accentColor : '#281912';
  ctx.fill();
  ctx.lineWidth = active ? 2.4 : 1.8;
  ctx.strokeStyle = active ? CREAM : 'rgba(229, 178, 84, 0.45)';
  ctx.stroke();

  ctx.fillStyle = active ? '#1E130D' : textColor;
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w * 0.5, y + h * 0.5 + 1);
  ctx.restore();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function collectLayoutBoxes(state) {
  const buttons = [];
  const slots = [];
  const choices = [];
  const hotspots = [];

  if (state.mode === 'title') {
    buttons.push({ id: 'start_game', label: 'PLAY STUDIO 45', x: 44, y: 412, w: 166, h: 44 });
    buttons.push({ id: 'toggle_howto', label: 'HOW TO PLAY', x: 222, y: 412, w: 166, h: 44 });
    if (state.modal === 'howto') {
      buttons.push({ id: 'close_modal', label: 'CLOSE', x: 930, y: 118, w: 96, h: 34 });
    }
    return { buttons, slots, choices, hotspots };
  }

  if (state.mode === 'ending') {
    buttons.push({ id: 'restart_game', label: 'PLAY AGAIN', x: 416, y: 454, w: 214, h: 40 });
    buttons.push({ id: 'review_studio', label: 'EXPLORE STUDIO', x: 650, y: 454, w: 214, h: 40 });
    return { buttons, slots, choices, hotspots };
  }

  // Top HUD buttons
  buttons.push({ id: 'room_switch', label: ROOMS[state.room].name, x: 184, y: 14, w: 132, h: 36 });
  RPM_ORDER.forEach((rpm, i) => {
    buttons.push({ id: `rpm_${rpm}`, label: ERAS[rpm].short, x: 424 + i * 146, y: 12, w: 138, h: 40 });
  });
  buttons.push({ id: 'toggle_journal', label: 'NOTES', x: 1034, y: 14, w: 68, h: 36 });
  buttons.push({ id: 'toggle_mute', label: state.muted ? 'MUTE' : 'SFX', x: 1110, y: 14, w: 58, h: 36 });
  buttons.push({ id: 'toggle_menu', label: 'MENU', x: 1176, y: 14, w: 84, h: 36 });

  if (state.modal) {
    if (state.modal === 'menu') {
      buttons.push({ id: 'close_modal', label: 'RESUME', x: 510, y: 248, w: 260, h: 44 });
      buttons.push({ id: 'toggle_howto', label: 'HOW TO PLAY', x: 510, y: 306, w: 260, h: 44 });
      buttons.push({ id: 'restart_game', label: 'RESTART GAME', x: 510, y: 364, w: 260, h: 44 });
    } else {
      buttons.push({ id: 'close_modal', label: 'CLOSE', x: 930, y: 118, w: 96, h: 34 });
    }
    return { buttons, slots, choices, hotspots };
  }

  // Dialogue choices
  if (state.dialogue.choices) {
    const list = state.dialogue.choices;
    const startY = 496 - list.length * 40;
    list.forEach((ch, idx) => {
      choices.push({ index: idx, id: ch.id, label: ch.label, x: 240, y: startY + idx * 40, w: 800, h: 34 });
    });
  }

  // Inventory slots (up to 6 visible slots)
  for (let i = 0; i < state.inventory.length; i++) {
    slots.push({ index: i, x: 164 + i * 142, y: 622, w: 130, h: 86 });
  }

  // Scene hotspots
  for (const h of HOTSPOTS[state.room]) {
    const disp = hotspotDisplayState(state, h);
    const labelText = `${h.shortLabel} · ${disp.badge || disp.verb}`;
    const pillW = Math.max(130, Math.ceil(labelText.length * 7.8) + 34);
    hotspots.push({
      id: h.id,
      pinBox: { x: h.pin.x - pillW * 0.5, y: h.pin.y - 15, w: pillW, h: 30 },
      box: h.box,
    });
  }

  return { buttons, slots, choices, hotspots };
}

export function drawTopHud(ctx, state) {
  drawGouacheRect(ctx, 0, 0, 1280, LAYOUT.hud.h, '#24160F', PANEL_BG, GOLD, 2.2);

  // Left brand + room toggle
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('STUDIO 45', 22, 33);

  const otherRoom = state.room === 'booth' ? 'VAULT →' : '← BOOTH';
  drawPillButton(ctx, 184, 14, 132, 36, `${ROOMS[state.room].name}`, false, GOLD, CREAM);
  ctx.fillStyle = MUTED_CREAM;
  ctx.font = 'bold 11px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(otherRoom, 326, 33);

  // Center 33 / 45 / 78 RPM Tactile Selector
  RPM_ORDER.forEach((rpm, i) => {
    const era = ERAS[rpm];
    const x = 424 + i * 146;
    const isSel = state.rpm === rpm;
    drawPillButton(ctx, x, 12, 138, 40, era.short, isSel, era.accent, CREAM);
  });

  // Right Tracks counter + 3 vinyl dots + utility buttons
  ctx.fillStyle = CREAM;
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`TRACKS ${state.tracksCut}/3`, 882, 22);
  for (let d = 0; d < 3; d++) {
    const lit = d < state.tracksCut;
    ctx.fillStyle = lit ? GOLD : '#3A261C';
    ctx.strokeStyle = lit ? CREAM : 'rgba(229,178,84,0.4)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(898 + d * 24, 44, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  drawPillButton(ctx, 1034, 14, 68, 36, 'NOTES', state.modal === 'journal', TEAL, CREAM);
  drawPillButton(ctx, 1110, 14, 58, 36, state.muted ? 'MUTE' : 'SFX', !state.muted, '#C97B42', CREAM);
  drawPillButton(ctx, 1176, 14, 84, 36, 'MENU', state.modal === 'menu', GOLD, CREAM);
}

const ALWAYS_PINNED_BOOTH = new Set(['poster', 'lathe', 'door_vault', 'cabinet', 'radiator']);

export function drawHotspotPins(ctx, state) {
  if (state.mode !== 'playing' || state.modal) return;
  const held = state.selectedSlot !== null ? ITEMS[state.inventory[state.selectedSlot]] : null;

  for (const h of HOTSPOTS[state.room]) {
    const disp = hotspotDisplayState(state, h);
    const isHovered = state.hover.kind === 'hotspot' && state.hover.id === h.id;
    if (state.room === 'booth' && !ALWAYS_PINNED_BOOTH.has(h.id) && !isHovered) {
      continue;
    }
    if (state.room === 'vault' && !disp.active && !isHovered) {
      continue;
    }
    const showActive = disp.active || isHovered;
    const verbText = isHovered && held ? `USE ${held.short}` : disp.badge || disp.verb;
    const text = `${h.shortLabel} · ${verbText}`;

    ctx.save();
    ctx.font = 'bold 12.5px Trebuchet MS, sans-serif';
    const pillW = Math.max(130, Math.ceil(ctx.measureText(text).width) + 34);
    const pillH = 30;
    const px = h.pin.x - pillW * 0.5;
    const py = h.pin.y - pillH * 0.5;

    // Subtle hover outline on scene prop
    if (isHovered) {
      roundRectPath(ctx, h.box.x, h.box.y, h.box.w, h.box.h, 10);
      ctx.strokeStyle = held ? EMERALD : GOLD;
      ctx.lineWidth = 2.6;
      ctx.setLineDash([7, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.globalAlpha = showActive ? 0.96 : 0.78;
    roundRectPath(ctx, px, py, pillW, pillH, 14);
    ctx.fillStyle = isHovered ? (held ? EMERALD : GOLD) : PANEL_BG;
    ctx.fill();
    ctx.lineWidth = isHovered ? 2.4 : 1.8;
    ctx.strokeStyle = isHovered ? CREAM : showActive ? GOLD : 'rgba(229, 178, 84, 0.45)';
    ctx.stroke();

    // Glowing indicator dot cleanly left of text
    ctx.fillStyle = isHovered ? '#1E130D' : showActive ? TEAL : '#7D6658';
    ctx.beginPath();
    ctx.arc(px + 13, py + pillH * 0.5, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isHovered ? '#1E130D' : CREAM;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, px + 23, py + pillH * 0.5 + 1);
    ctx.restore();
  }
}

export function drawDialogueChoices(ctx, state) {
  if (state.mode !== 'playing' || state.modal || !state.dialogue.choices) return;
  const list = state.dialogue.choices;
  const boxH = list.length * 40 + 18;
  const boxY = 510 - boxH;
  drawFramedCard(ctx, 224, boxY, 832, boxH, PANEL_BG, GOLD, 12);

  const startY = 496 - list.length * 40;
  list.forEach((ch, idx) => {
    const isHover = state.hover.kind === 'choice' && state.hover.id === idx;
    const y = startY + idx * 40;
    const bg = isHover ? GOLD : ch.tone === 'accent' ? '#365A58' : '#2D1C14';
    roundRectPath(ctx, 240, y, 800, 34, 8);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = isHover ? CREAM : GOLD;
    ctx.stroke();

    ctx.fillStyle = isHover ? '#1E130D' : CREAM;
    ctx.font = 'bold 15px Trebuchet MS, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch.label, 258, y + 18);
  });
}

export function drawDialogueBar(ctx, state) {
  const { y, h } = LAYOUT.dialogue;
  drawGouacheRect(ctx, 0, y, 1280, h, PANEL_BG, '#170E09', GOLD, 2.2);

  // Speaker portrait
  drawSpeakerPortrait(ctx, state.dialogue.speaker, state.rpm, 62, y + h * 0.5, 34);

  // Speaker label & memory tags
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.dialogue.speaker, 114, y + 22);

  const tags = memoryTags(state);
  if (tags.length > 0) {
    ctx.font = 'bold 11.5px Trebuchet MS, sans-serif';
    const tagStr = `REMEMBERS: ${tags.slice(0, 4).join(' · ')}`;
    const tw = Math.min(680, ctx.measureText(tagStr).width + 26);
    roundRectPath(ctx, 196, y + 10, tw, 22, 11);
    ctx.fillStyle = '#254C49';
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = TEAL;
    ctx.stroke();
    ctx.fillStyle = CREAM;
    ctx.fillText(tagStr, 208, y + 22);
  }

  // Big readable dialogue text (21px, max 2 lines)
  ctx.fillStyle = CREAM;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const lines = wrapText(ctx, state.dialogue.line, 1126).slice(0, 2);
  lines.forEach((line, idx) => {
    ctx.fillText(line, 114, y + 37 + idx * 25);
  });
}

export function drawInventoryBar(ctx, state) {
  const { y, h } = LAYOUT.inventory;
  drawGouacheRect(ctx, 0, y, 1280, h, TRAY_BG, '#0D0705', 'rgba(229,178,84,0.45)', 1.8);

  // Left header
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 16px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(`BAG ${state.inventory.length}/6`, 20, y + 20);

  ctx.fillStyle = MUTED_CREAM;
  ctx.font = '12.5px Trebuchet MS, sans-serif';
  ctx.fillText('Click 2 items', 20, y + 46);
  ctx.fillText('to combine', 20, y + 63);

  // 6 Chunky Inventory Slots
  for (let i = 0; i < 6; i++) {
    const sx = 164 + i * 142;
    const sy = y + 10;
    const sw = 130;
    const sh = 86;
    const itemId = state.inventory[i];
    const isSel = state.selectedSlot === i;
    const isHover = state.hover.kind === 'slot' && state.hover.id === i;

    roundRectPath(ctx, sx, sy, sw, sh, 10);
    ctx.fillStyle = isSel ? '#365855' : itemId ? '#281A13' : '#1A100B';
    ctx.fill();
    ctx.lineWidth = isSel ? 2.8 : isHover ? 2.2 : 1.6;
    ctx.strokeStyle = isSel ? EMERALD : isHover ? GOLD : itemId ? 'rgba(229,178,84,0.55)' : 'rgba(229,178,84,0.18)';
    ctx.stroke();

    if (itemId) {
      const item = ITEMS[itemId];
      drawItemIcon(ctx, itemId, sx + sw * 0.5, sy + 31, 48);
      ctx.fillStyle = isSel ? '#A6F4C5' : CREAM;
      ctx.font = 'bold 14px Trebuchet MS, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.short, sx + sw * 0.5, sy + 72);
    } else {
      ctx.fillStyle = 'rgba(214, 194, 163, 0.25)';
      ctx.font = 'bold 13px Trebuchet MS, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${i + 4}`, sx + sw * 0.5, sy + sh * 0.5);
    }
  }

  // "+" combine badge between adjacent combinable items
  for (let i = 0; i < state.inventory.length - 1; i++) {
    if (findCombination(state.inventory[i], state.inventory[i + 1])) {
      const bx = 164 + i * 142 + 136;
      const by = y + 10 + 43;
      ctx.save();
      ctx.fillStyle = EMERALD;
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#140C08';
      ctx.font = 'bold 16px Trebuchet MS, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('+', bx, by + 1);
      ctx.restore();
    }
  }

  // Right Objective Hint Card
  drawFramedCard(ctx, 1030, y + 10, 232, 86, '#23160F', 'rgba(229,178,84,0.55)', 10);
  ctx.fillStyle = TEAL;
  ctx.font = 'bold 12px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('NEXT OBJECTIVE', 1046, y + 20);

  ctx.fillStyle = CREAM;
  ctx.font = 'bold 13.5px Trebuchet MS, sans-serif';
  const hintLines = wrapText(ctx, currentObjectiveHint(state), 200).slice(0, 2);
  hintLines.forEach((line, idx) => {
    ctx.fillText(line, 1046, y + 40 + idx * 18);
  });
}

export function drawTitleOverlay(ctx, state) {
  // Narrow soft vignette over left ~34% so Brass Lathe, ON AIR · 45, Nadia, and arched window stay open
  const grad = ctx.createLinearGradient(0, 0, 440, 0);
  grad.addColorStop(0, 'rgba(15, 9, 6, 0.56)');
  grad.addColorStop(0.75, 'rgba(15, 9, 6, 0.24)');
  grad.addColorStop(1, 'rgba(15, 9, 6, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 440, 720);

  // Compact Title Card (x=24..408 -> 30.0% of 1280px width) with soft semi-transparent backing
  drawFramedCard(ctx, 24, 78, 384, 418, 'rgba(30, 19, 13, 0.90)', 'rgba(229, 178, 84, 0.85)', 14);

  ctx.save();
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  ctx.fillStyle = TEAL;
  ctx.font = 'bold 11.5px Trebuchet MS, sans-serif';
  ctx.fillText('3-SPEED TIME-SHIFT ADVENTURE', 44, 98);

  ctx.fillStyle = GOLD;
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(GAME_TITLE, 44, 120);

  ctx.fillStyle = CREAM;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(GAME_SUBTITLE, 44, 170);

  // Brass divider
  ctx.strokeStyle = 'rgba(229, 178, 84, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(44, 198);
  ctx.lineTo(388, 198);
  ctx.stroke();

  // 1-sentence twist hook
  ctx.fillStyle = CREAM;
  ctx.font = '13.5px Trebuchet MS, sans-serif';
  const hookLines = wrapText(ctx, GAME_HOOK, 344).slice(0, 3);
  hookLines.forEach((line, i) => ctx.fillText(line, 44, 212 + i * 20));

  // Controls summary card inside poster
  drawFramedCard(ctx, 44, 286, 344, 104, 'rgba(20, 12, 8, 0.92)', 'rgba(229,178,84,0.45)', 10);
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 11.5px Trebuchet MS, sans-serif';
  ctx.fillText('CONTROLS (MOUSE + KEYBOARD)', 60, 302);
  ctx.fillStyle = MUTED_CREAM;
  ctx.font = '12px Trebuchet MS, sans-serif';
  ctx.fillText('Mouse: Click to walk, use & talk', 60, 326);
  ctx.fillText('Bag: Click 2 items to combine', 60, 346);
  ctx.fillText('Keys: 1-3 RPM · Tab Room · R Reset', 60, 366);

  // Buttons side by side
  drawPillButton(ctx, 44, 412, 166, 44, 'PLAY STUDIO 45', true, GOLD, PANEL_BG);
  drawPillButton(ctx, 222, 412, 166, 44, 'HOW TO PLAY', false, TEAL, CREAM);

  ctx.fillStyle = MUTED_CREAM;
  ctx.font = '11px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Enter to start · M mute · H help', 216, 470);
  ctx.restore();

  if (state.modal === 'howto') {
    drawHowToPlayModal(ctx);
  }
}

export function drawHowToPlayModal(ctx) {
  ctx.fillStyle = 'rgba(10, 6, 4, 0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  drawFramedCard(ctx, 210, 96, 860, 480, PANEL_BG, GOLD, 16);

  ctx.fillStyle = GOLD;
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('HOW TO PLAY STUDIO 45', 246, 142);

  drawPillButton(ctx, 930, 118, 96, 34, 'CLOSE', true, CORAL, CREAM);

  const lines = [
    '1. SHIFT ERAS (33 / 45 / 78 RPM or keys 1 / 2 / 3):',
    '   33 RPM = 1968 Dusk · 45 RPM = 1974 Noon · 78 RPM = 1999 Night.',
    '   Hotspots, rooms, and Oskar age & change across every speed.',
    '2. CARRY & COMBINE ITEMS (Bag slots 4–9):',
    '   Click one item then another to combine (e.g. Ruby Stylus + Copper Wire).',
    '   Select an item and click a glowing hotspot (or Oskar) to use it.',
    '3. PRESS 3/3 MASTER TRACKS:',
    '   Track 1: Fix Brass Lathe · Track 2: Splice Oskar\'s Horn · Track 3: Stamp Gold #45.',
    '4. EXTRAS: Tab switches rooms · J opens Studio Notes · M mutes · R restarts.',
  ];
  lines.forEach((line, i) => {
    const isHead = /^\d\./.test(line);
    ctx.fillStyle = isHead ? GOLD : CREAM;
    ctx.font = isHead ? 'bold 16px Trebuchet MS, sans-serif' : '15px Trebuchet MS, sans-serif';
    ctx.fillText(line, 246, 194 + i * 38);
  });
}

export function drawJournalModal(ctx, state) {
  ctx.fillStyle = 'rgba(10, 6, 4, 0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  drawFramedCard(ctx, 210, 96, 860, 480, PANEL_BG, TEAL, 16);

  ctx.fillStyle = GOLD;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('STUDIO NOTES & MEMORY LOG', 246, 142);
  drawPillButton(ctx, 930, 118, 96, 34, 'CLOSE', true, CORAL, CREAM);

  const tags = memoryTags(state);
  ctx.fillStyle = TEAL;
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.fillText(`OSKAR REMEMBERS: ${tags.length > 0 ? tags.join(' · ') : 'None yet'}`, 246, 182);

  const entries = state.journalLog.slice(-8);
  entries.forEach((entry, i) => {
    ctx.fillStyle = CREAM;
    ctx.font = '15px Trebuchet MS, sans-serif';
    ctx.fillText(`• ${entry}`, 246, 224 + i * 38);
  });
}

export function drawMenuModal(ctx) {
  ctx.fillStyle = 'rgba(10, 6, 4, 0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  drawFramedCard(ctx, 450, 178, 380, 266, PANEL_BG, GOLD, 16);
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('STUDIO MENU', 640, 218);

  drawPillButton(ctx, 510, 248, 260, 44, 'RESUME SESSION', true, GOLD, PANEL_BG);
  drawPillButton(ctx, 510, 306, 260, 44, 'HOW TO PLAY (H)', false, TEAL, CREAM);
  drawPillButton(ctx, 510, 364, 260, 44, 'RESTART GAME (R)', false, CORAL, CREAM);
}

export function drawFinaleOverlay(ctx, state) {
  ctx.fillStyle = 'rgba(14, 8, 5, 0.14)';
  ctx.fillRect(0, 64, 1280, 454);

  // Compact horizontal finale card (~20.4% of scene) leaving Brass Lathe, ON AIR · 45, Nadia, & Oskar open
  drawFramedCard(ctx, 360, 296, 560, 212, 'rgba(30, 19, 13, 0.95)', GOLD, 14);

  ctx.save();
  ctx.textBaseline = 'top';
  ctx.textAlign = 'center';

  ctx.fillStyle = EMERALD;
  ctx.font = 'bold 11.5px Trebuchet MS, sans-serif';
  ctx.fillText('PRESSING #45 COMPLETE · ON AIR', 640, 310);

  const title = state.ending ? state.ending.title : 'GOLDEN B-SIDE ENDING';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(title, 640, 327);

  const quote = state.ending ? state.ending.quote : '"Nadia, you bridged 31 years in a single groove."';
  ctx.fillStyle = CREAM;
  ctx.font = 'italic 13.5px Georgia, serif';
  const shortLine = wrapText(ctx, quote, 520)[0] ?? quote;
  ctx.fillText(shortLine, 640, 360);

  // 1-row horizontal opaque stats strip
  drawFramedCard(ctx, 382, 386, 516, 56, '#140C08', 'rgba(229,178,84,0.45)', 10);
  const mins = Math.floor(state.elapsedSec / 60);
  const secs = String(Math.floor(state.elapsedSec % 60)).padStart(2, '0');
  const memCount = memoryTags(state).length;
  const stats = [
    ['TRACKS', `${state.tracksCut}/3`],
    ['CLICKS', `${state.clicks}`],
    ['RPM SHIFTS', `${state.rpmShifts}`],
    ['MEMORIES', `${memCount}/4`],
    ['TIME', `${mins}:${secs}`],
  ];
  stats.forEach(([k, v], idx) => {
    const sx = 434 + idx * 103;
    ctx.fillStyle = MUTED_CREAM;
    ctx.font = 'bold 10.5px Trebuchet MS, sans-serif';
    ctx.fillText(k, sx, 395);
    ctx.fillStyle = GOLD;
    ctx.font = 'bold 21px Georgia, serif';
    ctx.fillText(v, sx, 412);
  });
  ctx.restore();

  drawPillButton(ctx, 416, 454, 214, 40, 'PLAY AGAIN (R)', true, GOLD, PANEL_BG);
  drawPillButton(ctx, 650, 454, 214, 40, 'EXPLORE STUDIO', false, TEAL, CREAM);
}

export function drawCustomCursor(ctx, state) {
  const { hover } = state;
  const x = hover.x;
  const y = hover.y;

  ctx.save();
  const isAction = hover.kind === 'hotspot' || hover.kind === 'slot' || hover.kind === 'button' || hover.kind === 'choice';
  if (hover.kind === 'hotspot') {
    ctx.strokeStyle = 'rgba(229, 178, 84, 0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = isAction ? GOLD : CREAM;
  ctx.fillStyle = isAction ? '#D94330' : '#241610';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 16, y + 10);
  ctx.lineTo(x + 8, y + 12);
  ctx.lineTo(x + 5, y + 19);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (hover.verb && hover.kind !== 'hotspot') {
    const tag = hover.verb;
    ctx.font = 'bold 12px Trebuchet MS, sans-serif';
    const w = ctx.measureText(tag).width + 18;
    const bx = Math.min(1268 - w, x + 18);
    const by = Math.max(70, y - 28);
    roundRectPath(ctx, bx, by, w, 22, 6);
    ctx.fillStyle = PANEL_BG;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = isAction ? GOLD : 'rgba(255,246,229,0.5)';
    ctx.stroke();
    ctx.fillStyle = isAction ? GOLD : CREAM;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tag, bx + w * 0.5, by + 12);
  }
  ctx.restore();
}
