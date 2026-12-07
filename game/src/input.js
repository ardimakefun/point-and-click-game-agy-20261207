import { GAME_HEIGHT, GAME_WIDTH, LAYOUT, RPM_ORDER } from './config.js';
import { HOTSPOTS, ITEMS, hotspotDisplayState } from './story.js';
import {
  chooseDialogueOption,
  queueWalkAndInteract,
  queueWalkToFloor,
  resetGameState,
  say,
  selectInventorySlot,
  shiftRpm,
  switchRoom,
} from './world.js';

function pointInBox(px, py, box) {
  return px >= box.x && px <= box.x + box.w && py >= box.y && py <= box.y + box.h;
}

export function bindInput(canvas, getState, getBoxes, audio) {
  function toGameCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return { x: 640, y: 360 };
    return {
      x: ((clientX - rect.left) * GAME_WIDTH) / rect.width,
      y: ((clientY - rect.top) * GAME_HEIGHT) / rect.height,
    };
  }

  function updateHover(gx, gy) {
    const state = getState();
    const boxes = getBoxes();
    let hover = { kind: null, id: null, label: '', verb: '', x: gx, y: gy };

    for (const btn of boxes.buttons) {
      if (pointInBox(gx, gy, btn)) {
        hover = { kind: 'button', id: btn.id, label: btn.label, verb: 'CLICK', x: gx, y: gy };
        state.hover = hover;
        return;
      }
    }

    if (state.mode === 'playing' && !state.modal) {
      if (state.dialogue.choices) {
        for (const ch of boxes.choices) {
          if (pointInBox(gx, gy, ch)) {
            hover = { kind: 'choice', id: ch.index, label: ch.label, verb: 'SAY', x: gx, y: gy };
            state.hover = hover;
            return;
          }
        }
      }
      for (const slot of boxes.slots) {
        if (pointInBox(gx, gy, slot)) {
          const item = ITEMS[state.inventory[slot.index]];
          const held = state.selectedSlot !== null ? ITEMS[state.inventory[state.selectedSlot]] : null;
          const verb = held && state.selectedSlot !== slot.index ? `COMBINE + ${item.short}` : `SELECT ${item.short}`;
          hover = { kind: 'slot', id: slot.index, label: item.name, verb, x: gx, y: gy };
          state.hover = hover;
          return;
        }
      }
      for (const h of HOTSPOTS[state.room]) {
        const pinBox = { x: h.pin.x - 66, y: h.pin.y - 16, w: 132, h: 32 };
        if (pointInBox(gx, gy, h.box) || pointInBox(gx, gy, pinBox)) {
          const disp = hotspotDisplayState(state, h);
          const held = state.selectedSlot !== null ? ITEMS[state.inventory[state.selectedSlot]] : null;
          const verb = held ? `USE ${held.short}` : disp.verb;
          hover = { kind: 'hotspot', id: h.id, label: h.name, verb, x: gx, y: gy };
          state.hover = hover;
          return;
        }
      }
      if (gy >= LAYOUT.scene.y && gy <= LAYOUT.scene.y + LAYOUT.scene.h) {
        hover = { kind: 'floor', id: 'floor', label: '', verb: 'WALK', x: gx, y: gy };
      }
    }
    state.hover = hover;
  }

  function handleLeftClick(gx, gy) {
    const state = getState();
    const boxes = getBoxes();

    for (const btn of boxes.buttons) {
      if (!pointInBox(gx, gy, btn)) continue;
      if (btn.id === 'start_game') {
        state.mode = 'playing';
        state.modal = null;
        audio.playRpmShift(state.rpm);
        return;
      }
      if (btn.id === 'toggle_howto') {
        state.modal = state.modal === 'howto' ? null : 'howto';
        audio.playClick();
        return;
      }
      if (btn.id === 'close_modal') {
        state.modal = null;
        audio.playClick();
        return;
      }
      if (btn.id === 'toggle_journal') {
        state.modal = state.modal === 'journal' ? null : 'journal';
        audio.playClick();
        return;
      }
      if (btn.id === 'toggle_mute') {
        state.muted = !state.muted;
        return;
      }
      if (btn.id === 'toggle_menu') {
        state.modal = state.modal === 'menu' ? null : 'menu';
        audio.playClick();
        return;
      }
      if (btn.id === 'restart_game') {
        resetGameState(state, true);
        audio.playRpmShift(45);
        return;
      }
      if (btn.id === 'review_studio') {
        state.mode = 'playing';
        state.modal = null;
        audio.playClick();
        return;
      }
      if (btn.id === 'rpm_33' || btn.id === 'rpm_45' || btn.id === 'rpm_78') {
        shiftRpm(state, Number(btn.id.slice(4)), audio);
        return;
      }
      if (btn.id === 'room_switch') {
        switchRoom(state, state.room === 'booth' ? 'vault' : 'booth', audio);
        return;
      }
    }

    if (state.mode !== 'playing' || state.modal) return;

    if (state.dialogue.choices) {
      for (const ch of boxes.choices) {
        if (pointInBox(gx, gy, ch)) {
          chooseDialogueOption(state, ch.index, audio);
          return;
        }
      }
    }

    for (const slot of boxes.slots) {
      if (pointInBox(gx, gy, slot)) {
        selectInventorySlot(state, slot.index, audio);
        return;
      }
    }

    for (const h of HOTSPOTS[state.room]) {
      const pinBox = { x: h.pin.x - 66, y: h.pin.y - 16, w: 132, h: 32 };
      if (pointInBox(gx, gy, h.box) || pointInBox(gx, gy, pinBox)) {
        queueWalkAndInteract(state, h.id, audio);
        return;
      }
    }

    if (gy >= LAYOUT.scene.y && gy <= LAYOUT.scene.y + LAYOUT.scene.h) {
      queueWalkToFloor(state, gx, gy, audio);
    }
  }

  canvas.addEventListener('mousemove', (e) => {
    const pt = toGameCoords(e.clientX, e.clientY);
    updateHover(pt.x, pt.y);
  });

  canvas.addEventListener('mousedown', (e) => {
    const pt = toGameCoords(e.clientX, e.clientY);
    updateHover(pt.x, pt.y);
    if (e.button === 2) {
      const state = getState();
      if (state.selectedSlot !== null) {
        state.selectedSlot = null;
        say(state, 'NADIA', 'Cleared held studio item.');
        audio.playClick();
      }
      return;
    }
    if (e.button === 0) {
      handleLeftClick(pt.x, pt.y);
    }
  });

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('keydown', (e) => {
    const state = getState();
    const key = e.key.toLowerCase();

    if (key === 'm') {
      state.muted = !state.muted;
      return;
    }
    if (key === 'r') {
      resetGameState(state, true);
      audio.playRpmShift(45);
      return;
    }
    if (key === 'h') {
      state.modal = state.modal === 'howto' ? null : 'howto';
      audio.playClick();
      return;
    }
    if (key === 'j' && state.mode === 'playing') {
      state.modal = state.modal === 'journal' ? null : 'journal';
      audio.playClick();
      return;
    }
    if (key === 'escape') {
      if (state.modal) {
        state.modal = null;
      } else if (state.selectedSlot !== null) {
        state.selectedSlot = null;
      } else if (state.dialogue.choices) {
        state.dialogue.choices = null;
      } else if (state.mode === 'playing') {
        state.modal = 'menu';
      }
      audio.playClick();
      return;
    }

    if (state.mode === 'title' && (key === 'enter' || key === ' ')) {
      e.preventDefault();
      state.mode = 'playing';
      state.modal = null;
      audio.playRpmShift(state.rpm);
      return;
    }

    if (state.mode !== 'playing' || state.modal) return;

    if (key === '1' || key === '2' || key === '3') {
      shiftRpm(state, RPM_ORDER[Number(key) - 1], audio);
      return;
    }
    if (key === 'tab') {
      e.preventDefault();
      switchRoom(state, state.room === 'booth' ? 'vault' : 'booth', audio);
      return;
    }
    if (key >= '4' && key <= '9') {
      selectInventorySlot(state, Number(key) - 4, audio);
      return;
    }
    if (key === 'q' || key === 'e') {
      if (state.inventory.length > 0) {
        const dir = key === 'e' ? 1 : -1;
        const cur = state.selectedSlot === null ? -1 : state.selectedSlot;
        const next = (cur + dir + state.inventory.length) % state.inventory.length;
        selectInventorySlot(state, next, audio);
      }
      return;
    }
    if (key === 'a' || key === 'arrowleft') {
      queueWalkToFloor(state, state.nadia.x - 110, state.nadia.y, audio);
      return;
    }
    if (key === 'd' || key === 'arrowright') {
      queueWalkToFloor(state, state.nadia.x + 110, state.nadia.y, audio);
      return;
    }
    if ((key === 'enter' || key === ' ') && state.dialogue.choices) {
      e.preventDefault();
      chooseDialogueOption(state, 0, audio);
      return;
    }
    if (key === 'enter' || key === ' ') {
      e.preventDefault();
      const near = HOTSPOTS[state.room].slice().sort(
        (a, b) => Math.hypot(a.walkTo.x - state.nadia.x, a.walkTo.y - state.nadia.y) -
          Math.hypot(b.walkTo.x - state.nadia.x, b.walkTo.y - state.nadia.y),
      )[0];
      if (near) queueWalkAndInteract(state, near.id, audio);
    }
  });
}
