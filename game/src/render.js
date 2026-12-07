import { ERAS, GAME_HEIGHT, GAME_WIDTH } from './config.js';
import { drawNadia, drawOskar, drawStudioCat } from './characters.js';
import { drawSceneGrainAndVignette } from './painter.js';
import {
  drawCustomCursor,
  drawDialogueBar,
  drawDialogueChoices,
  drawFinaleOverlay,
  drawHotspotPins,
  drawHowToPlayModal,
  drawInventoryBar,
  drawJournalModal,
  drawMenuModal,
  drawTitleOverlay,
  drawTopHud,
} from './hud.js';
import { drawBoothBackdrop, drawBoothDynamicProps } from './scene-booth.js';
import { drawVaultBackdrop, drawVaultDynamicProps } from './scene-vault.js';

export function renderFrame(ctx, state) {
  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  // 1. Painted Backdrop & Dynamic Props
  if (state.room === 'booth') {
    drawBoothBackdrop(ctx, state.rpm);
    drawBoothDynamicProps(ctx, state);
    drawStudioCat(ctx, state);
    drawOskar(ctx, state);
  } else {
    drawVaultBackdrop(ctx, state.rpm);
    drawVaultDynamicProps(ctx, state);
  }

  // 2. Ambient Sound Waves & Sparks
  for (const w of state.soundWaves) {
    const alpha = Math.max(0, w.life / w.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = w.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(w.x, w.y, w.r, w.r * 0.48, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 3. Protagonist Nadia
  drawNadia(ctx, state);

  for (const p of state.particles) {
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 4. Era Shift Warm Flash + Subtle Film Grain & Vignette
  if (state.shiftFlash > 0) {
    const era = ERAS[state.rpm];
    ctx.save();
    ctx.globalAlpha = (state.shiftFlash / 0.45) * 0.24;
    ctx.fillStyle = era.accent;
    ctx.fillRect(0, 64, GAME_WIDTH, 454);
    ctx.restore();
  }
  drawSceneGrainAndVignette(ctx);

  // 5. Scene Hotspot Pins & HUD Chrome
  drawHotspotPins(ctx, state);
  drawTopHud(ctx, state);
  drawDialogueBar(ctx, state);
  drawInventoryBar(ctx, state);
  drawDialogueChoices(ctx, state);

  // 6. Modals / Title / Finale
  if (state.mode === 'title') {
    drawTitleOverlay(ctx, state);
  } else if (state.mode === 'ending') {
    drawFinaleOverlay(ctx, state);
  } else if (state.modal === 'howto') {
    drawHowToPlayModal(ctx);
  } else if (state.modal === 'journal') {
    drawJournalModal(ctx, state);
  } else if (state.modal === 'menu') {
    drawMenuModal(ctx);
  }

  // 7. Custom Painted Cursor (always topmost)
  drawCustomCursor(ctx, state);
}
