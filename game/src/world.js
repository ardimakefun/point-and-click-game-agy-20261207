import { ERAS, LAYOUT } from './config.js';
import { createRng } from './random.js';
import { findCombination, HOTSPOTS, ITEMS } from './story.js';
import { buildFinaleDialogue, buildOskarDialogue, computeEnding, memoryTags } from './dialogue.js';

export function createInitialState(seed = 1) {
  return {
    seed: Number(seed) || 1,
    mode: 'title', // 'title' | 'playing' | 'ending'
    modal: null, // null | 'howto' | 'journal' | 'menu'
    room: 'booth',
    rpm: 45,
    tracksCut: 0,
    clicks: 0,
    rpmShifts: 0,
    elapsedSec: 0,
    animTime: 0,
    shiftFlash: 0,
    nadia: {
      x: 425,
      y: 452,
      targetX: 425,
      targetY: 452,
      facing: 1,
      walking: false,
      actionTimer: 0,
      pending: null,
    },
    inventory: [],
    selectedSlot: null,
    dialogue: {
      speaker: 'NADIA',
      line: 'Switch 33 / 45 / 78 RPM to shift eras — let\'s restore the Brass Lathe and cut 3 tracks.',
      choices: null,
    },
    flags: {
      tookWire: false,
      tookKey: false,
      cabinetUnlocked: false,
      tookStylus: false,
      tookEspresso: false,
      tookReel: false,
      tookTape: false,
      tookWax: false,
      ampWarmed: false,
      stampedGold: false,
      vaultVisited: false,
    },
    memory: {
      sawPoster: false,
      repairedLathe: false,
      warmedOskar: false,
      cutHorn: false,
      foundDedication: false,
    },
    journalLog: [
      'Arrived at Studio 45. Master turntable shifts time across 1968, 1974, and 1999.',
    ],
    ending: null,
    hover: { kind: null, id: null, label: '', verb: '', x: 640, y: 340 },
    particles: [],
    soundWaves: [],
    rng: createRng(seed),
    isShotMode: false,
    muted: false,
  };
}

export function resetGameState(state, startPlaying = true) {
  const fresh = createInitialState(state.seed);
  fresh.muted = state.muted;
  fresh.mode = startPlaying ? 'playing' : 'title';
  Object.assign(state, fresh);
}

export function addLog(state, entry) {
  if (!state.journalLog.includes(entry)) {
    state.journalLog.push(entry);
  }
}

export function spawnBurst(state, x, y, color, count = 12) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + state.rng() * 0.35;
    const speed = 45 + state.rng() * 95;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 35,
      life: 0.75,
      maxLife: 0.75,
      size: 3 + state.rng() * 3.5,
      color,
    });
  }
}

export function spawnWave(state, x, y, color) {
  state.soundWaves.push({ x, y, r: 16, maxR: 118, life: 1.1, maxLife: 1.1, color });
}

export function say(state, speaker, line, choices = null) {
  state.dialogue = { speaker, line, choices };
}

export function addItem(state, itemId) {
  if (!state.inventory.includes(itemId)) {
    state.inventory.push(itemId);
  }
}

export function removeItem(state, itemId) {
  const idx = state.inventory.indexOf(itemId);
  if (idx >= 0) {
    state.inventory.splice(idx, 1);
  }
  state.selectedSlot = null;
}

export function shiftRpm(state, newRpm, audio) {
  if (state.mode !== 'playing' || state.rpm === newRpm) return false;
  state.rpm = newRpm;
  state.rpmShifts += 1;
  state.shiftFlash = 0.45;
  state.dialogue.choices = null;
  const era = ERAS[newRpm];
  say(state, 'NADIA', `Turntable locked at ${newRpm} RPM — ${era.year} ${era.label}.`);
  spawnWave(state, state.room === 'booth' ? 625 : 614, 290, era.accent);
  audio?.playRpmShift(newRpm);
  return true;
}

export function switchRoom(state, targetRoom, audio) {
  if (state.mode !== 'playing' || state.room === targetRoom) return;
  state.room = targetRoom;
  state.dialogue.choices = null;
  state.selectedSlot = null;
  if (targetRoom === 'vault') {
    state.flags.vaultVisited = true;
    state.nadia.x = 228;
    state.nadia.targetX = 228;
    state.nadia.facing = 1;
    say(state, 'NADIA', 'Stepped into the Reel Vault — splicing bench, wax rack, sleeve press, and tube amp.');
  } else {
    state.nadia.x = 1045;
    state.nadia.targetX = 1045;
    state.nadia.facing = -1;
    say(state, 'NADIA', 'Back in Booth 45. Oskar and the Brass Cutting Lathe await.');
  }
  state.nadia.walking = false;
  state.nadia.pending = null;
  audio?.playDoor();
}

export function selectInventorySlot(state, slotIdx, audio) {
  if (state.mode !== 'playing' || slotIdx < 0 || slotIdx >= state.inventory.length) {
    state.selectedSlot = null;
    return;
  }
  const clickedId = state.inventory[slotIdx];
  if (state.selectedSlot === null) {
    state.selectedSlot = slotIdx;
    const item = ITEMS[clickedId];
    say(state, 'NADIA', `Holding ${item.name}: ${item.desc}`);
    audio?.playClick();
    return;
  }
  if (state.selectedSlot === slotIdx) {
    state.selectedSlot = null;
    say(state, 'NADIA', 'Put item back into studio bag.');
    audio?.playClick();
    return;
  }
  const heldId = state.inventory[state.selectedSlot];
  const combo = findCombination(heldId, clickedId);
  if (combo) {
    const aIdx = state.inventory.indexOf(combo.a);
    const bIdx = state.inventory.indexOf(combo.b);
    state.inventory = state.inventory.filter((_, i) => i !== aIdx && i !== bIdx);
    state.inventory.push(combo.result);
    state.selectedSlot = null;
    say(state, combo.speaker, combo.line);
    addLog(state, `Combined ${ITEMS[combo.a].name} + ${ITEMS[combo.b].name} → ${ITEMS[combo.result].name}.`);
    spawnBurst(state, 590, 650, '#4EB87B', 16);
    audio?.playCombine();
  } else {
    state.selectedSlot = slotIdx;
    say(state, 'NADIA', `${ITEMS[heldId].name} and ${ITEMS[clickedId].name} don't fit together — switched selection.`);
    audio?.playClick();
  }
}

export function queueWalkAndInteract(state, hotspotId, audio) {
  const list = HOTSPOTS[state.room];
  const h = list.find((item) => item.id === hotspotId);
  if (!h) return;
  state.clicks += 1;
  state.dialogue.choices = null;
  const dist = Math.hypot(h.walkTo.x - state.nadia.x, h.walkTo.y - state.nadia.y);
  if (dist < 26) {
    state.nadia.facing = h.box.x + h.box.w * 0.5 >= state.nadia.x ? 1 : -1;
    resolveHotspot(state, h, audio);
  } else {
    state.nadia.targetX = h.walkTo.x;
    state.nadia.targetY = h.walkTo.y;
    state.nadia.facing = h.walkTo.x >= state.nadia.x ? 1 : -1;
    state.nadia.walking = true;
    state.nadia.pending = h.id;
    audio?.playStep();
  }
}

export function queueWalkToFloor(state, x, y, audio) {
  state.clicks += 1;
  state.dialogue.choices = null;
  const cx = Math.max(LAYOUT.walkBand.minX, Math.min(LAYOUT.walkBand.maxX, x));
  const cy = Math.max(LAYOUT.walkBand.minY, Math.min(LAYOUT.walkBand.maxY, y));
  state.nadia.targetX = cx;
  state.nadia.targetY = cy;
  state.nadia.facing = cx >= state.nadia.x ? 1 : -1;
  state.nadia.walking = true;
  state.nadia.pending = null;
  audio?.playStep();
}

function resolveHotspot(state, h, audio) {
  state.nadia.actionTimer = 0.28;
  const held = state.selectedSlot !== null ? state.inventory[state.selectedSlot] : null;
  const cx = h.box.x + h.box.w * 0.5;
  const cy = h.box.y + h.box.h * 0.45;

  if (h.id === 'door_vault') {
    switchRoom(state, 'vault', audio);
    return;
  }
  if (h.id === 'door_booth') {
    switchRoom(state, 'booth', audio);
    return;
  }

  if (h.id === 'poster') {
    state.memory.sawPoster = true;
    addLog(state, 'Read the 1968 Blue Alley Quartet poster — Oskar kept its ticket stub.');
    say(state, 'NADIA', '"Oskar Vance Quartet — Blue Alley Live, Autumn 1968." Oskar still glows when that night comes up.');
    spawnBurst(state, cx, cy, '#E5B254', 8);
    audio?.playPickup();
    return;
  }

  if (h.id === 'siphon') {
    if (state.flags.tookEspresso) {
      say(state, 'NADIA', 'The glass espresso siphon is already empty from our \'68 brew.');
      return;
    }
    if (state.rpm === 33) {
      state.flags.tookEspresso = true;
      addItem(state, 'hot_espresso');
      addLog(state, 'Poured steaming 1968 Hot Espresso from the glass siphon.');
      say(state, 'NADIA', 'Poured a steaming cup of 1968 Hot Espresso! It\'ll stay piping hot even at 78 RPM.');
      spawnBurst(state, cx, cy, '#E07B39', 12);
      audio?.playPickup();
    } else {
      say(state, 'NADIA', `In ${ERAS[state.rpm].year} the espresso siphon is cold dust. Try brewing back at 33 RPM ('68)!`);
      audio?.playClick();
    }
    return;
  }

  if (h.id === 'radiator') {
    if (state.flags.tookKey) {
      say(state, 'NADIA', 'B-Side the studio cat purrs happily on the warm radiator cushion.');
      audio?.playClick();
      return;
    }
    if (state.rpm === 33) {
      state.flags.tookKey = true;
      addItem(state, 'brass_key');
      addLog(state, 'Rescued the Brass Key from the radiator edge in 1968.');
      say(state, 'NADIA', 'Grabbed the Brass Key right before B-Side batted it behind the radiator!');
      spawnBurst(state, cx, cy, '#E5B254', 12);
      audio?.playPickup();
    } else {
      say(state, 'NADIA', 'Only scratch marks remain — Oskar says the cabinet key fell behind the grate after 1968 (33 RPM).');
      audio?.playClick();
    }
    return;
  }

  if (h.id === 'shelf') {
    if (state.flags.tookWire) {
      say(state, 'NADIA', 'Rows of Studio 45 test pressings — every sleeve neatly catalogued.');
      return;
    }
    if (state.rpm === 45) {
      state.flags.tookWire = true;
      addItem(state, 'copper_wire');
      addLog(state, 'Collected braided Copper Wire from the 1974 Archive Shelf.');
      say(state, 'NADIA', 'Found a fresh spool of braided Copper Wire tucked beside the \'74 test pressings!');
      spawnBurst(state, cx, cy, '#E07B39', 12);
      audio?.playPickup();
    } else if (state.rpm === 33) {
      say(state, 'NADIA', 'That shelf isn\'t stocked yet in 1968 — check back at 45 RPM (\'74) for tonearm wire.');
      audio?.playClick();
    } else {
      say(state, 'NADIA', 'By 1999 the copper wire spool is long gone. Spin back to 45 RPM (\'74) to take it.');
      audio?.playClick();
    }
    return;
  }

  if (h.id === 'cabinet') {
    if (state.flags.tookStylus) {
      say(state, 'NADIA', 'The brass cabinet is open and empty — the Ruby Stylus is already ours.');
      return;
    }
    if (held === 'brass_key') {
      state.selectedSlot = null;
      state.flags.cabinetUnlocked = true;
      state.flags.tookStylus = true;
      addItem(state, 'ruby_stylus');
      addLog(state, 'Unlocked the Brass Cabinet and claimed the Ruby Stylus.');
      say(state, 'NADIA', 'Clicked open! Inside velvet rests the Ruby Stylus — combine it with Copper Wire!');
      spawnBurst(state, cx, cy, '#D94350', 14);
      audio?.playCombine();
      return;
    }
    if (state.rpm === 78 && !state.flags.cabinetUnlocked) {
      say(state, 'NADIA', 'The brass lock is corroded shut in 1999! Unlock it in 33 or 45 RPM with the Brass Key.');
      audio?.playClick();
      return;
    }
    say(state, 'NADIA', 'Locked tight behind polished brass. Needs a small Brass Key (check the \'68 radiator).');
    audio?.playClick();
    return;
  }

  if (h.id === 'oskar') {
    if (held === 'hot_espresso') {
      if (state.rpm === 78) {
        removeItem(state, 'hot_espresso');
        state.memory.warmedOskar = true;
        state.flags.tookReel = true;
        addItem(state, 'torn_reel');
        addLog(state, 'Warmed Oskar in 1999 with 1968 Hot Espresso and received the Torn Reel.');
        const memNote = state.memory.sawPoster ? ' Blue Alley still lives in these notes.' : '';
        say(state, 'OSKAR', `Mmm, still hot from '68! Take my Torn Reel — mend it with Vault splicing tape.${memNote}`);
        spawnBurst(state, cx, cy, '#E5B254', 14);
        audio?.playTrackCut();
      } else {
        say(state, 'OSKAR', "Kind of you, kid, but I don't need warming up yet — bring that espresso to 78 RPM ('99)!");
        audio?.playClick();
      }
      return;
    }
    const dlg = buildOskarDialogue(state);
    say(state, dlg.speaker, dlg.line, dlg.choices);
    audio?.playClick();
    return;
  }

  if (h.id === 'lathe') {
    if (held === 'lathe_head') {
      removeItem(state, 'lathe_head');
      state.memory.repairedLathe = true;
      state.tracksCut = Math.max(state.tracksCut, 1);
      addLog(state, 'Track 1/3 Cut: Mounted the Lathe Head and etched the Bass Groove.');
      say(state, 'NADIA', 'TRACK 1/3 CUT! The Brass Lathe roars back to life — Bass Groove locked into wax!');
      spawnBurst(state, cx, cy, '#4EB87B', 18);
      spawnWave(state, cx, cy, '#E5B254');
      audio?.playTrackCut();
      return;
    }
    if (held === 'master_reel') {
      if (!state.memory.repairedLathe) {
        say(state, 'NADIA', 'The Master Reel is ready, but the Brass Lathe still needs its repaired Lathe Head first!');
        audio?.playClick();
        return;
      }
      removeItem(state, 'master_reel');
      state.memory.cutHorn = true;
      state.tracksCut = Math.max(state.tracksCut, 2);
      addLog(state, 'Track 2/3 Cut: Transferred Oskar\'s Master Reel onto the lacquer.');
      say(state, 'NADIA', 'TRACK 2/3 CUT! Oskar\'s 1999 horn solo glows right inside the groove!');
      spawnBurst(state, cx, cy, '#E5B254', 18);
      spawnWave(state, cx, cy, '#3FA7A0');
      audio?.playTrackCut();
      return;
    }
    if (held === 'gold_stamp') {
      if (!state.memory.repairedLathe || !state.memory.cutHorn) {
        say(state, 'NADIA', 'Cut Track 1 (Lathe Head) and Track 2 (Master Reel) before sealing Gold Stamp #45!');
        audio?.playClick();
        return;
      }
      const fin = buildFinaleDialogue();
      say(state, fin.speaker, fin.line, fin.choices);
      audio?.playClick();
      return;
    }
    if (!state.memory.repairedLathe) {
      say(state, 'NADIA', 'The Brass Cutting Lathe is missing its stylus head. Combine Ruby Stylus + Copper Wire!');
    } else if (!state.memory.cutHorn) {
      say(state, 'NADIA', 'Track 1 Bass is etched! Next, splice Oskar\'s \'99 horn solo into a Master Reel.');
    } else if (state.tracksCut < 3) {
      say(state, 'NADIA', '2/3 Tracks cut! Bring Gold Stamp #45 from the Reel Vault to press the secret B-Side.');
    } else {
      say(state, 'NADIA', 'All 3 tracks spin in golden harmony — Studio 45 is on the air!');
    }
    audio?.playClick();
    return;
  }

  if (h.id === 'press') {
    if (!state.flags.tookTape && state.rpm === 45 && held !== 'fresh_wax') {
      state.flags.tookTape = true;
      addItem(state, 'splicing_tape');
      addLog(state, 'Picked up turquoise Splicing Tape beside the Vault Sleeve Press.');
      say(state, 'NADIA', 'Picked up archival Splicing Tape from the press shelf!');
      spawnBurst(state, cx, cy, '#3FA7A0', 12);
      audio?.playPickup();
      return;
    }
    if (held === 'fresh_wax') {
      if (state.rpm !== 45) {
        say(state, 'NADIA', 'The Foil Press only calibrates cleanly in 45 RPM (\'74). Shift to 45 RPM!');
        audio?.playClick();
        return;
      }
      if (!state.flags.ampWarmed) {
        say(state, 'NADIA', 'Platen is stone cold! Flip ON the Tube Amplifier on the right wall first.');
        audio?.playClick();
        return;
      }
      removeItem(state, 'fresh_wax');
      state.flags.stampedGold = true;
      addItem(state, 'gold_stamp');
      addLog(state, 'Stamped Fresh Wax on the heated Foil Press → Gold Stamp #45.');
      say(state, 'NADIA', 'Pressed Gold Stamp #45! Take it back to the Brass Lathe in Booth 45.');
      spawnBurst(state, cx, cy, '#F5C44E', 18);
      audio?.playCombine();
      return;
    }
    if (state.flags.stampedGold) {
      say(state, 'NADIA', 'The heated foil platen glows softly — Gold Stamp #45 is already embossed.');
    } else if (!state.flags.tookTape) {
      say(state, 'NADIA', 'Shift to 45 RPM (\'74) to grab the fresh Splicing Tape beside the Sleeve Press.');
    } else {
      say(state, 'NADIA', 'Heated Sleeve Press: bring \'68 Fresh Wax and flip ON the \'74 Tube Amp to stamp Gold #45.');
    }
    audio?.playClick();
    return;
  }

  if (h.id === 'splicer') {
    if (held === 'torn_reel' && state.inventory.includes('splicing_tape')) {
      const tIdx = state.inventory.indexOf('splicing_tape');
      const rIdx = state.inventory.indexOf('torn_reel');
      state.inventory = state.inventory.filter((_, i) => i !== tIdx && i !== rIdx);
      addItem(state, 'master_reel');
      state.selectedSlot = state.inventory.length - 1;
      addLog(state, 'Spliced Torn Reel on the Magnetic Splicer Bench → Master Reel.');
      say(state, 'NADIA', 'Aligned on the stroboscope bench and spliced clean — Master Reel ready for Booth 45!');
      spawnBurst(state, cx, cy, '#4EB87B', 16);
      audio?.playCombine();
      return;
    }
    say(state, 'NADIA', 'Magnetic Tape Splicer Bench: you can also combine Torn Reel + Splicing Tape directly in your bag!');
    audio?.playClick();
    return;
  }

  if (h.id === 'rack') {
    if (state.flags.tookWax) {
      say(state, 'NADIA', 'The drying pegs sit empty where our \'68 Fresh Wax cured.');
      return;
    }
    if (state.rpm === 33) {
      state.flags.tookWax = true;
      addItem(state, 'fresh_wax');
      addLog(state, 'Collected unblemished 1968 Fresh Wax from the Vault Drying Rack.');
      say(state, 'NADIA', 'Took Fresh Wax from the 1968 drying rack — spotless lacquer ready for gold embossing!');
      spawnBurst(state, cx, cy, '#F2CA6B', 12);
      audio?.playPickup();
    } else {
      say(state, 'NADIA', `By ${ERAS[state.rpm].year} the acetate wax blanks have warped. Shift back to 33 RPM ('68)!`);
      audio?.playClick();
    }
    return;
  }

  if (h.id === 'amp') {
    if (state.flags.ampWarmed) {
      say(state, 'NADIA', 'Four vacuum tubes glow warm orange, feeding steady heat into the Foil Sleeve Press.');
      audio?.playClick();
      return;
    }
    if (state.rpm === 45) {
      state.flags.ampWarmed = true;
      addLog(state, 'Flipped the 1974 Brass Tube Amplifier ON to heat the Foil Sleeve Press.');
      say(state, 'NADIA', 'Click-hum! Vacuum tubes glow amber-hot — the Foil Sleeve Press is heated for Fresh Wax.');
      spawnBurst(state, cx, cy, '#FF9E44', 16);
      audio?.playCombine();
    } else {
      say(state, 'NADIA', 'The Tube Amplifier is only wired to the Sleeve Press in 45 RPM (\'74).');
      audio?.playClick();
    }
    return;
  }

  if (h.id === 'skylight') {
    if (state.rpm === 78) {
      state.memory.foundDedication = true;
      addLog(state, 'Found Oskar\'s 1999 Skylight Note: "For Nadia — keep spinning at 45."');
      say(state, 'NADIA', 'A postcard tucked by the \'99 skylight: "For Nadia — keep spinning at 45. — Oskar."');
      spawnBurst(state, cx, cy, '#FFA78F', 12);
      audio?.playPickup();
    } else {
      say(state, 'NADIA', 'Rainlight slants through the skylight alcove. Something pale glints higher up in 78 RPM (\'99)...');
      audio?.playClick();
    }
  }
}

export function chooseDialogueOption(state, choiceIdx, audio) {
  const choices = state.dialogue.choices;
  if (!choices || !choices[choiceIdx]) return;
  const choice = choices[choiceIdx];
  state.clicks += 1;
  state.dialogue.choices = null;

  if (choice.id === 'give_espresso') {
    removeItem(state, 'hot_espresso');
    state.memory.warmedOskar = true;
    state.flags.tookReel = true;
    addItem(state, 'torn_reel');
    addLog(state, 'Warmed Oskar in 1999 with 1968 Hot Espresso and received the Torn Reel.');
    const extra = state.memory.sawPoster ? ' Blue Alley still plays in my chest.' : '';
    say(state, 'OSKAR', `Still steaming from '68! Here's my Torn Reel — mend it with '74 splicing tape.${extra}`);
    spawnBurst(state, 332, 270, '#E5B254', 16);
    audio?.playTrackCut();
    return;
  }

  if (choice.id === 'ask_quartet') {
    say(state, 'OSKAR', '"Best horn tone I ever cut was that autumn night. Wait till you splice the \'99 reel onto our 45!"');
    audio?.playClick();
    return;
  }

  if (choice.id === 'ask_lathe') {
    say(state, 'OSKAR', '"Fix the Lathe first (\'68 Key + \'74 Wire), warm me in \'99 with \'68 Espresso, then stamp \'68 Wax on the \'74 Press!"');
    audio?.playClick();
    return;
  }

  if (choice.id === 'cut_45' || choice.id === 'cut_33') {
    removeItem(state, 'gold_stamp');
    addItem(state, 'gold_record');
    state.rpm = choice.id === 'cut_45' ? 45 : 33;
    state.tracksCut = 3;
    state.mode = 'ending';
    state.ending = computeEnding(state, choice.id);
    addLog(state, `Track 3/3 Cut: ${state.ending.title}.`);
    say(state, 'OSKAR', 'Drop the needle and pour the champagne, Nadia — Studio 45 stays on the air forever!');
    spawnBurst(state, 625, 270, '#F5C44E', 24);
    spawnWave(state, 625, 270, '#E5B254');
    audio?.playFinale();
    return;
  }

  say(state, 'NADIA', 'Back to the groove.');
  audio?.playClick();
}

export function stepWorld(state, dt) {
  if (state.isShotMode) return;
  const clamped = Math.min(dt, 0.05);
  state.animTime += clamped;
  if (state.mode === 'playing') {
    state.elapsedSec += clamped;
  }
  if (state.shiftFlash > 0) {
    state.shiftFlash = Math.max(0, state.shiftFlash - clamped);
  }
  if (state.nadia.actionTimer > 0) {
    state.nadia.actionTimer = Math.max(0, state.nadia.actionTimer - clamped);
  }
  if (state.nadia.walking) {
    const dx = state.nadia.targetX - state.nadia.x;
    const dy = state.nadia.targetY - state.nadia.y;
    const dist = Math.hypot(dx, dy);
    const speed = 560;
    if (dist <= speed * clamped) {
      state.nadia.x = state.nadia.targetX;
      state.nadia.y = state.nadia.targetY;
      state.nadia.walking = false;
      const pending = state.nadia.pending;
      state.nadia.pending = null;
      if (pending) {
        const h = HOTSPOTS[state.room].find((item) => item.id === pending);
        if (h) {
          state.nadia.facing = h.box.x + h.box.w * 0.5 >= state.nadia.x ? 1 : -1;
          resolveHotspot(state, h, state._audio);
        }
      }
    } else {
      state.nadia.x += (dx / dist) * speed * clamped;
      state.nadia.y += (dy / dist) * speed * clamped;
    }
  }
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx * clamped;
    p.y += p.vy * clamped;
    p.vy += 170 * clamped;
    p.life -= clamped;
    if (p.life <= 0) state.particles.splice(i, 1);
  }
  for (let i = state.soundWaves.length - 1; i >= 0; i--) {
    const w = state.soundWaves[i];
    w.life -= clamped;
    const t = 1 - w.life / w.maxLife;
    w.r = 16 + (w.maxR - 16) * t;
    if (w.life <= 0) state.soundWaves.splice(i, 1);
  }
}

export function getMemorySummaryList(state) {
  return memoryTags(state);
}
