export const ITEMS = {
  copper_wire: {
    id: 'copper_wire',
    name: 'Copper Wire',
    short: 'WIRE',
    desc: 'Fresh 1974 tonearm coil wire pulled from the archive shelf.',
    color: '#E07B39',
  },
  brass_key: {
    id: 'brass_key',
    name: 'Brass Key',
    short: 'KEY',
    desc: 'Tiny 1968 cabinet key rescued before it slipped behind the radiator.',
    color: '#E5B254',
  },
  ruby_stylus: {
    id: 'ruby_stylus',
    name: 'Ruby Stylus',
    short: 'STYLUS',
    desc: 'Precision diamond-ruby cutting needle kept in the brass cabinet.',
    color: '#D94350',
  },
  lathe_head: {
    id: 'lathe_head',
    name: 'Lathe Head',
    short: 'HEAD',
    desc: 'Ruby Stylus wired with Copper Coil — ready to mount on the Brass Lathe.',
    color: '#4EB87B',
  },
  hot_espresso: {
    id: 'hot_espresso',
    name: 'Hot Espresso',
    short: 'ESPRESSO',
    desc: 'Steaming 1968 double espresso — keeps its heat across any RPM.',
    color: '#C76938',
  },
  torn_reel: {
    id: 'torn_reel',
    name: 'Torn Reel',
    short: 'TORN REEL',
    desc: 'Oskar\'s 1999 horn solo master tape, snapped clean near the leader.',
    color: '#D48148',
  },
  splicing_tape: {
    id: 'splicing_tape',
    name: 'Splicing Tape',
    short: 'TAPE',
    desc: 'Turquoise archival splicing tape from the Reel Vault bench.',
    color: '#3FA7A0',
  },
  master_reel: {
    id: 'master_reel',
    name: 'Master Reel',
    short: 'MASTER REEL',
    desc: 'Repaired 1999 saxophone solo reel ready to transfer to lacquer.',
    color: '#4EB87B',
  },
  fresh_wax: {
    id: 'fresh_wax',
    name: 'Fresh Wax',
    short: 'WAX',
    desc: 'Unblemished 1968 lacquer blank from the drying rack.',
    color: '#F2CA6B',
  },
  gold_stamp: {
    id: 'gold_stamp',
    name: 'Gold Stamp #45',
    short: 'GOLD #45',
    desc: 'Foil-stamped B-side stamper embossed on the heated vault press.',
    color: '#F5C44E',
  },
  gold_record: {
    id: 'gold_record',
    name: 'Gold Record #45',
    short: 'GOLD #45 LP',
    desc: 'The finished Studio 45 master pressing — three decades spun into gold.',
    color: '#F5C44E',
  },
};

export const COMBINATIONS = [
  {
    a: 'ruby_stylus',
    b: 'copper_wire',
    result: 'lathe_head',
    speaker: 'NADIA',
    line: 'Wired the Ruby Stylus into a working Lathe Head — ready for the Brass Lathe!',
  },
  {
    a: 'torn_reel',
    b: 'splicing_tape',
    result: 'master_reel',
    speaker: 'NADIA',
    line: 'Spliced Oskar\'s horn solo clean across the tear — Master Reel restored!',
  },
];

export function findCombination(itemA, itemB) {
  return COMBINATIONS.find(
    (c) => (c.a === itemA && c.b === itemB) || (c.a === itemB && c.b === itemA),
  ) || null;
}

export const HOTSPOTS = {
  booth: [
    {
      id: 'poster',
      name: '1968 Quartet Poster',
      shortLabel: 'POSTER',
      verb: 'READ',
      box: { x: 34, y: 112, w: 134, h: 140 },
      pin: { x: 100, y: 96 },
      walkTo: { x: 148, y: 446 },
    },
    {
      id: 'siphon',
      name: 'Espresso Siphon',
      shortLabel: 'SIPHON',
      verb: 'TAKE',
      box: { x: 174, y: 244, w: 84, h: 102 },
      pin: { x: 216, y: 222 },
      walkTo: { x: 226, y: 448 },
    },
    {
      id: 'oskar',
      name: 'Oskar',
      shortLabel: 'OSKAR',
      verb: 'TALK',
      box: { x: 266, y: 190, w: 124, h: 218 },
      pin: { x: 332, y: 168 },
      walkTo: { x: 396, y: 448 },
    },
    {
      id: 'lathe',
      name: 'Brass Lathe',
      shortLabel: 'BRASS LATHE',
      verb: 'USE',
      box: { x: 500, y: 174, w: 250, h: 222 },
      pin: { x: 625, y: 152 },
      walkTo: { x: 472, y: 448 },
    },
    {
      id: 'shelf',
      name: 'Archive Shelf',
      shortLabel: 'LP SHELF',
      verb: 'TAKE',
      box: { x: 778, y: 122, w: 126, h: 172 },
      pin: { x: 840, y: 102 },
      walkTo: { x: 806, y: 448 },
    },
    {
      id: 'cabinet',
      name: 'Brass Cabinet',
      shortLabel: 'CABINET',
      verb: 'OPEN',
      box: { x: 780, y: 302, w: 132, h: 116 },
      pin: { x: 834, y: 304 },
      walkTo: { x: 814, y: 454 },
    },
    {
      id: 'radiator',
      name: 'Radiator Grate',
      shortLabel: 'RADIATOR',
      verb: 'TAKE',
      box: { x: 930, y: 320, w: 124, h: 126 },
      pin: { x: 1006, y: 296 },
      walkTo: { x: 956, y: 456 },
    },
    {
      id: 'door_vault',
      name: 'Reel Vault Door',
      shortLabel: 'VAULT',
      verb: 'ENTER',
      box: { x: 1122, y: 146, w: 132, h: 300 },
      pin: { x: 1188, y: 126 },
      walkTo: { x: 1114, y: 448 },
    },
  ],
  vault: [
    {
      id: 'door_booth',
      name: 'Booth 45 Door',
      shortLabel: 'BOOTH 45',
      verb: 'ENTER',
      box: { x: 26, y: 146, w: 132, h: 300 },
      pin: { x: 92, y: 126 },
      walkTo: { x: 164, y: 448 },
    },
    {
      id: 'press',
      name: 'Foil Sleeve Press',
      shortLabel: 'SLEEVE PRESS',
      verb: 'USE',
      box: { x: 204, y: 196, w: 190, h: 218 },
      pin: { x: 298, y: 174 },
      walkTo: { x: 392, y: 448 },
    },
    {
      id: 'splicer',
      name: 'Tape Splicer',
      shortLabel: 'SPLICER',
      verb: 'USE',
      box: { x: 492, y: 204, w: 244, h: 200 },
      pin: { x: 614, y: 182 },
      walkTo: { x: 522, y: 448 },
    },
    {
      id: 'skylight',
      name: 'Skylight Alcove',
      shortLabel: 'SKYLIGHT',
      verb: 'READ',
      box: { x: 778, y: 80, w: 194, h: 96 },
      pin: { x: 875, y: 114 },
      walkTo: { x: 856, y: 446 },
    },
    {
      id: 'rack',
      name: 'Wax Drying Rack',
      shortLabel: 'WAX RACK',
      verb: 'TAKE',
      box: { x: 786, y: 236, w: 174, h: 176 },
      pin: { x: 874, y: 224 },
      walkTo: { x: 804, y: 452 },
    },
    {
      id: 'amp',
      name: 'Tube Amplifier',
      shortLabel: 'TUBE AMP',
      verb: 'HEAT',
      box: { x: 1032, y: 186, w: 202, h: 234 },
      pin: { x: 1133, y: 166 },
      walkTo: { x: 1038, y: 452 },
    },
  ],
};

export function hotspotDisplayState(state, h) {
  if (h.id === 'siphon') {
    if (state.flags.tookEspresso) return { verb: 'LOOK', active: false, badge: 'BREWED' };
    return state.rpm === 33 ? { verb: 'TAKE', active: true } : { verb: 'CHECK', active: true };
  }
  if (h.id === 'radiator') {
    if (state.flags.tookKey) return { verb: 'PET CAT', active: false, badge: 'FOUND' };
    return state.rpm === 33 ? { verb: 'TAKE', active: true } : { verb: 'LOOK', active: true };
  }
  if (h.id === 'shelf') {
    if (state.flags.tookWire) return { verb: 'LOOK', active: false, badge: 'TAKEN' };
    return state.rpm === 45 ? { verb: 'TAKE', active: true } : { verb: 'LOOK', active: true };
  }
  if (h.id === 'cabinet') {
    if (state.flags.tookStylus) return { verb: 'LOOK', active: false, badge: 'OPEN' };
    if (state.flags.cabinetUnlocked) return { verb: 'TAKE', active: true };
    return { verb: 'UNLOCK', active: true };
  }
  if (h.id === 'lathe') {
    if (state.tracksCut >= 3) return { verb: 'PLAYING', active: false, badge: '3/3' };
    return { verb: state.selectedSlot !== null ? 'USE' : 'INSPECT', active: true };
  }
  if (h.id === 'press') {
    if (!state.flags.tookTape && state.rpm === 45) return { verb: 'TAKE TAPE', active: true };
    if (state.flags.stampedGold) return { verb: 'LOOK', active: false, badge: 'STAMPED' };
    return { verb: state.selectedSlot !== null ? 'STAMP' : 'USE', active: true };
  }
  if (h.id === 'rack') {
    if (state.flags.tookWax) return { verb: 'LOOK', active: false, badge: 'TAKEN' };
    return state.rpm === 33 ? { verb: 'TAKE', active: true } : { verb: 'LOOK', active: true };
  }
  if (h.id === 'amp') {
    if (state.flags.ampWarmed) return { verb: 'WARMED', active: false, badge: 'HOT' };
    return state.rpm === 45 ? { verb: 'FLIP ON', active: true } : { verb: 'CHECK', active: true };
  }
  if (h.id === 'skylight') {
    if (state.memory.foundDedication) return { verb: 'READ', active: false, badge: 'NOTED' };
    return { verb: 'READ', active: true };
  }
  return { verb: h.verb, active: true };
}
