import { createAudioEngine } from './audio.js';
import { GAME_HEIGHT, GAME_WIDTH } from './config.js';
import { collectLayoutBoxes } from './hud.js';
import { bindInput } from './input.js';
import { renderFrame } from './render.js';
import { applyShotPreset } from './shots.js';
import { createInitialState, stepWorld } from './world.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const seed = Number(params.get('seed') ?? '1') || 1;

const state = shotName ? applyShotPreset(shotName, seed) : createInitialState(seed);
const audio = createAudioEngine(() => state.muted);
state._audio = audio;

if (!shotName) {
  bindInput(canvas, () => state, () => collectLayoutBoxes(state), audio);
}

window.__STUDIO45_DEBUG = {
  getState: () => ({
    mode: state.mode,
    modal: state.modal,
    room: state.room,
    rpm: state.rpm,
    tracksCut: state.tracksCut,
    inventory: [...state.inventory],
    selectedSlot: state.selectedSlot,
    flags: { ...state.flags },
    memory: { ...state.memory },
    dialogue: { ...state.dialogue },
    clicks: state.clicks,
    rpmShifts: state.rpmShifts,
    muted: state.muted,
    ending: state.ending,
  }),
  getLayoutBoxes: () => collectLayoutBoxes(state),
  getHotspotCenter: (id) => {
    const b = collectLayoutBoxes(state).hotspots.find((h) => h.id === id);
    if (!b) return null;
    return { x: b.box.x + b.box.w * 0.5, y: b.box.y + b.box.h * 0.5 };
  },
  getSlotCenter: (idx) => {
    const s = collectLayoutBoxes(state).slots.find((item) => item.index === idx);
    if (!s) return null;
    return { x: s.x + s.w * 0.5, y: s.y + s.h * 0.5 };
  },
  getHudButton: (id) => {
    const b = collectLayoutBoxes(state).buttons.find((item) => item.id === id);
    if (!b) return null;
    return { x: b.x + b.w * 0.5, y: b.y + b.h * 0.5 };
  },
  getChoiceCenter: (idx) => {
    const c = collectLayoutBoxes(state).choices.find((item) => item.index === idx);
    if (!c) return null;
    return { x: c.x + c.w * 0.5, y: c.y + c.h * 0.5 };
  },
};

if (shotName) {
  renderFrame(ctx, state);
  window.__STUDIO45_READY = true;
} else {
  let lastTs = performance.now();
  function loop(now) {
    const dt = (now - lastTs) / 1000;
    lastTs = now;
    stepWorld(state, dt);
    renderFrame(ctx, state);
    window.__STUDIO45_READY = true;
    requestAnimationFrame(loop);
  }
  renderFrame(ctx, state);
  window.__STUDIO45_READY = true;
  requestAnimationFrame(loop);
}
