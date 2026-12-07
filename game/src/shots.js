import { createInitialState } from './world.js';

export function applyShotPreset(shotName, seed = 1) {
  const s = createInitialState(seed);
  s.isShotMode = true;

  if (shotName === 'cover') {
    s.mode = 'playing';
    s.room = 'booth';
    s.rpm = 45;
    s.tracksCut = 1;
    s.clicks = 9;
    s.rpmShifts = 2;
    s.elapsedSec = 74;
    s.animTime = 1.4;
    s.nadia.x = 472;
    s.nadia.y = 452;
    s.nadia.facing = 1;
    s.flags.tookKey = true;
    s.flags.cabinetUnlocked = true;
    s.flags.tookStylus = true;
    s.flags.tookWire = true;
    s.flags.tookEspresso = true;
    s.flags.tookReel = true;
    s.flags.tookTape = true;
    s.memory.sawPoster = true;
    s.memory.repairedLathe = true;
    s.inventory = ['torn_reel', 'splicing_tape'];
    s.selectedSlot = null;
    s.dialogue = {
      speaker: 'OSKAR',
      line: '"Good ear, Nadia — splice that Torn Reel with Vault tape while the wax is warm!"',
      choices: null,
    };
    s.soundWaves = [{ x: 672, y: 246, r: 54, maxR: 118, life: 0.65, maxLife: 1.1, color: '#E5B254' }];
    s.hover = { kind: 'hotspot', id: 'lathe', label: 'Brass Lathe', verb: 'INSPECT', x: 650, y: 294 };
    return s;
  }

  if (shotName === 'title') {
    s.mode = 'title';
    s.room = 'booth';
    s.rpm = 33;
    s.animTime = 2.2;
    s.nadia.x = 760;
    s.nadia.y = 454;
    s.nadia.facing = -1;
    s.hover = { kind: 'button', id: 'start_game', label: 'PLAY STUDIO 45', verb: '', x: 186, y: 440 };
    return s;
  }

  if (shotName === 'action' || shotName === 'play') {
    s.mode = 'playing';
    s.room = 'vault';
    s.rpm = 78;
    s.tracksCut = 2;
    s.clicks = 15;
    s.rpmShifts = 5;
    s.elapsedSec = 132;
    s.animTime = 3.1;
    s.nadia.x = 396;
    s.nadia.y = 452;
    s.nadia.facing = -1;
    s.nadia.actionTimer = 0.25;
    s.flags.tookKey = true;
    s.flags.cabinetUnlocked = true;
    s.flags.tookStylus = true;
    s.flags.tookWire = true;
    s.flags.tookEspresso = true;
    s.flags.tookReel = true;
    s.flags.tookTape = true;
    s.flags.tookWax = true;
    s.flags.ampWarmed = true;
    s.memory.sawPoster = true;
    s.memory.repairedLathe = true;
    s.memory.warmedOskar = true;
    s.memory.cutHorn = true;
    s.inventory = ['fresh_wax', 'brass_key'];
    s.selectedSlot = 0;
    s.dialogue = {
      speaker: 'OSKAR',
      line: '"That \'68 espresso woke my fingers — tape spliced clean! Stamp Fresh Wax at 45 RPM."',
      choices: null,
    };
    s.particles = [
      { x: 292, y: 256, vx: -30, vy: -40, life: 0.55, maxLife: 0.75, size: 5, color: '#4EB87B' },
      { x: 312, y: 246, vx: 25, vy: -55, life: 0.55, maxLife: 0.75, size: 4.5, color: '#E5B254' },
      { x: 280, y: 270, vx: -40, vy: -20, life: 0.5, maxLife: 0.75, size: 4, color: '#FFA78F' },
    ];
    s.hover = { kind: 'hotspot', id: 'press', label: 'Foil Sleeve Press', verb: 'USE WAX', x: 318, y: 284 };
    return s;
  }

  if (shotName === 'end') {
    s.mode = 'ending';
    s.room = 'booth';
    s.rpm = 45;
    s.tracksCut = 3;
    s.clicks = 19;
    s.rpmShifts = 6;
    s.elapsedSec = 168;
    s.animTime = 4.6;
    s.nadia.x = 264;
    s.nadia.y = 454;
    s.nadia.facing = 1;
    s.soundWaves = [
      { x: 672, y: 246, r: 110, maxR: 220, life: 0.78, maxLife: 1.1, color: '#E5B254' },
      { x: 672, y: 246, r: 165, maxR: 260, life: 0.5, maxLife: 1.1, color: '#4EB87B' },
    ];
    s.flags.tookKey = true;
    s.flags.cabinetUnlocked = true;
    s.flags.tookStylus = true;
    s.flags.tookWire = true;
    s.flags.tookEspresso = true;
    s.flags.tookReel = true;
    s.flags.tookTape = true;
    s.flags.tookWax = true;
    s.flags.ampWarmed = true;
    s.flags.stampedGold = true;
    s.memory.sawPoster = true;
    s.memory.repairedLathe = true;
    s.memory.warmedOskar = true;
    s.memory.cutHorn = true;
    s.memory.foundDedication = true;
    s.inventory = ['gold_record'];
    s.selectedSlot = 0;
    s.ending = {
      id: 'golden',
      title: 'GOLDEN B-SIDE ENDING',
      quote: '"Nadia, you bridged 31 years in a single groove."',
    };
    s.dialogue = {
      speaker: 'OSKAR',
      line: '"Drop the needle and pour the champagne, Nadia — Studio 45 stays on the air forever!"',
      choices: null,
    };
    s.hover = { kind: 'button', id: 'restart_game', label: 'PLAY AGAIN', verb: '', x: 584, y: 474 };
    return s;
  }

  return s;
}
