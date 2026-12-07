export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;

export const GAME_TITLE = 'STUDIO 45';
export const GAME_SUBTITLE = 'THE GROOVE BETWEEN';
export const GAME_HOOK = 'Switch 33 / 45 / 78 RPM to shift eras, carry relics across time, and press 3/3 master tracks.';

export const LAYOUT = {
  hud: { x: 0, y: 0, w: 1280, h: 64 },
  scene: { x: 0, y: 64, w: 1280, h: 454 },
  walkBand: { minX: 128, maxX: 1144, minY: 406, maxY: 494, defaultY: 452 },
  choices: { x: 180, y: 400, w: 920, h: 114 },
  dialogue: { x: 0, y: 518, w: 1280, h: 94 },
  inventory: { x: 0, y: 612, w: 1280, h: 108 },
};

export const RPM_ORDER = [33, 45, 78];

export const ERAS = {
  33: {
    rpm: 33,
    year: '1968',
    label: 'REHEARSAL DUSK',
    short: "33 RPM · '68",
    skyTop: '#C94B28',
    skyBottom: '#F5B552',
    wallTop: '#6B3623',
    wallBottom: '#4B2518',
    floorTop: '#8C4E2B',
    floorBottom: '#572C17',
    sunbeam: 'rgba(255, 206, 112, 0.28)',
    accent: '#F59E3B',
    accentText: '#2A1207',
    badgeBg: '#E6832A',
    rim: '#FFD27D',
    windowTag: 'DUSK 1968',
  },
  45: {
    rpm: 45,
    year: '1974',
    label: 'PRESSING NOON',
    short: "45 RPM · '74",
    skyTop: '#2E869E',
    skyBottom: '#F2E5C6',
    wallTop: '#8A5130',
    wallBottom: '#653820',
    floorTop: '#B8723E',
    floorBottom: '#784221',
    sunbeam: 'rgba(255, 240, 198, 0.25)',
    accent: '#E5B254',
    accentText: '#241610',
    badgeBg: '#2C8C88',
    rim: '#FFE8AD',
    windowTag: 'NOON 1974',
  },
  78: {
    rpm: 78,
    year: '1999',
    label: 'MIDNIGHT FAREWELL',
    short: "78 RPM · '99",
    skyTop: '#4A3C82',
    skyBottom: '#C96D88',
    wallTop: '#7B526E',
    wallBottom: '#5A3A52',
    floorTop: '#A86E66',
    floorBottom: '#784A48',
    sunbeam: 'rgba(255, 198, 152, 0.34)',
    accent: '#FF7E5F',
    accentText: '#1F0C0F',
    badgeBg: '#C8544E',
    rim: '#FFA78F',
    windowTag: 'NIGHT 1999',
  },
};

export const ROOMS = {
  booth: { id: 'booth', name: 'BOOTH 45' },
  vault: { id: 'vault', name: 'REEL VAULT' },
};

export const INK = '#241610';
export const PANEL_BG = '#1E130D';
export const TRAY_BG = '#140C08';
export const CREAM = '#FFF6E5';
export const MUTED_CREAM = '#D6C2A3';
export const GOLD = '#E5B254';
export const TEAL = '#3FA7A0';
export const CORAL = '#E06043';
export const EMERALD = '#4EB87B';
