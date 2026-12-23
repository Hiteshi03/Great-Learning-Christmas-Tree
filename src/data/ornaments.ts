import type { OrnamentDef, OrnamentId } from '../types/wish';

export const ROOM_BACKDROP_PRIMARY =
  'https://lh3.googleusercontent.com/aida/ALJJyrAjH6GiOQ-ouvjkAcwg8_UeYULOujY1rOAO37d0hpTjaff-3zDw12fnk4m3-MBtbYzrvWhsI4uSBgAqXBCc4Vt31fUZ4hYfsfaiwXv-tStTEMDwHHSavPp5RQ6eQ11kauWJLtFf3mori7m3ZBvCjV7aTvWlFBtw-tviMjFsw2zSx_sLaIsuIpH2RB3kb_Vbf11-D9PvcPQU82uqCIQJ5E7Xv6VHFQ-vQZajySSEyEcjMjSuIpdLRme8l1igjw';

export const ROOM_BACKDROP_FALLBACK = '/src/assets/images/cozy_holiday_room_1797527560488.jpg';

export const STORAGE_KEY = 'gl_christmas_wishes_v3';

export const ADMIN_PASSCODE = 'GLHR2026';

export const ORNAMENTS: OrnamentDef[] = [
  {
    id: 'bauble',
    name: 'Crimson Bauble',
    desc: 'Glossy glass & gold cap',
    color: 0xb8293d,
    icon: 'circle',
    badgeClass: 'bg-light-surface-variant text-light-primary',
  },
  {
    id: 'emerald',
    name: 'Emerald Bauble',
    desc: 'Faceted pine glass',
    color: 0x166534,
    icon: 'circle',
    badgeClass: 'bg-light-tertiary-container text-light-on-tertiary-container',
  },
  {
    id: 'star',
    name: 'Golden Star',
    desc: 'Beveled metallic gold',
    color: 0xd4a017,
    icon: 'star',
    badgeClass: 'bg-gold-container text-on-gold-container',
  },
  {
    id: 'bell',
    name: 'Holly Brass Bell',
    desc: 'Polished chime & holly',
    color: 0xeab308,
    icon: 'notifications',
    badgeClass: 'bg-gold-container text-on-gold-container',
  },
  {
    id: 'snowflake',
    name: 'GL Sapphire Globe',
    desc: 'Frosted crystal snow',
    color: 0x0e39a9,
    icon: 'ac_unit',
    badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
  },
  {
    id: 'gingerbread',
    name: 'Gingerbread Cookie',
    desc: 'Spiced cookie & icing',
    color: 0xb45309,
    icon: 'cookie',
    badgeClass: 'bg-gold-container text-on-gold-container',
  },
  {
    id: 'heart',
    name: 'Glazed Spice Heart',
    desc: 'Warmth & gratitude',
    color: 0xc85a32,
    icon: 'favorite',
    badgeClass: 'bg-light-surface-variant text-light-primary',
  },
  {
    id: 'candy',
    name: 'Candy Cane',
    desc: 'Glossy peppermint bow',
    color: 0x9e2a2b,
    icon: 'celebration',
    badgeClass: 'bg-light-surface-variant text-light-primary',
  },
  {
    id: 'stocking',
    name: 'Festive Stocking',
    desc: 'Cozy knit & fur cuff',
    color: 0x9e2a2b,
    icon: 'redeem',
    badgeClass: 'bg-light-surface-variant text-light-primary',
  },
];

export const ORNAMENT_META: Record<OrnamentId, OrnamentDef> = ORNAMENTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<OrnamentId, OrnamentDef>,
);
