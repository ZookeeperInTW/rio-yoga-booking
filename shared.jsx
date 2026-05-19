// shared.jsx — design data + small primitives reused across all three directions

const RIO = {
  // Member data
  member: {
    name: 'Aria Tanaka',
    initial: 'A',
    upcoming: [
      { date: 'Wed, May 22', time: '09:00', service: 'Private Pilates', teacher: 'Mai L.', branch: 'Sukhumvit', room: 'Studio 2', dur: '60 min' },
      { date: 'Fri, May 24', time: '18:30', service: 'Group Pilates', teacher: 'Nina P.', branch: 'Thonglor', room: 'Studio 1', dur: '50 min' },
      { date: 'Sun, May 26', time: '11:00', service: 'Sports Massage', teacher: 'Pim S.', branch: 'In-home', room: '—', dur: '75 min' },
    ],
    streak: 12,
    pkgRemaining: 7,
    pkgTotal: 10,
  },
  branches: [
    { id: 'sukhumvit', name: 'Sukhumvit', addr: '24 Soi 31, Watthana' },
    { id: 'thonglor', name: 'Thonglor', addr: '88 Thonglor 10, Klongton' },
    { id: 'sathorn', name: 'Sathorn', addr: '12 Naradhiwas Rd, Silom' },
  ],
  services: [
    { id: 'private', name: 'Private Pilates', dur: 60, desc: 'One-on-one, reformer or mat' },
    { id: 'group', name: 'Group Pilates', dur: 50, desc: 'Up to 6 people, mat-based' },
    { id: 'massage', name: 'Sports Massage', dur: 75, desc: 'Therapeutic, in-studio or in-home' },
  ],
  teachers: [
    { id: 't1', name: 'Mai L.', spec: ['Private Pilates'], yrs: 8 },
    { id: 't2', name: 'Nina P.', spec: ['Group Pilates', 'Private Pilates'], yrs: 5 },
    { id: 't3', name: 'Pim S.', spec: ['Sports Massage'], yrs: 12 },
    { id: 't4', name: 'Kanya R.', spec: ['Private Pilates', 'Sports Massage'], yrs: 6 },
    { id: 't5', name: 'June O.', spec: ['Group Pilates'], yrs: 3 },
  ],
};

// Time slots for the picker — Mon May 26
const RIO_SLOTS = [
  { t: '07:00', avail: true },  { t: '08:00', avail: true },
  { t: '09:00', avail: false }, { t: '10:00', avail: true },
  { t: '11:00', avail: true },  { t: '12:00', avail: false },
  { t: '13:00', avail: true },  { t: '14:00', avail: true },
  { t: '15:00', avail: false }, { t: '16:00', avail: true },
  { t: '17:00', avail: true },  { t: '18:00', avail: true },
  { t: '19:00', avail: false }, { t: '20:00', avail: true },
];

const WEEK_STRIP = [
  { d: 22, dow: 'Thu', avail: 6 },
  { d: 23, dow: 'Fri', avail: 4 },
  { d: 24, dow: 'Sat', avail: 9 },
  { d: 25, dow: 'Sun', avail: 7 },
  { d: 26, dow: 'Mon', avail: 8, sel: true },
  { d: 27, dow: 'Tue', avail: 5 },
  { d: 28, dow: 'Wed', avail: 6 },
];

// Admin master calendar matrix: rows = times, cols = studios at one branch
const ADMIN_TIMES = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00'];
const ADMIN_COLS = [
  { studio: 'Studio 1', subtitle: 'Group · Reformer' },
  { studio: 'Studio 2', subtitle: 'Private · Reformer' },
  { studio: 'Studio 3', subtitle: 'Massage Room' },
];
// Each booking: {col, startIdx, span, kind: 'private'|'group'|'massage'|'hold', teacher, client, capacity?}
const ADMIN_BOOKINGS = [
  { col: 0, startIdx: 1, span: 1, kind: 'group',   teacher: 'Nina P.',  client: 'Group · 4/6',     label: 'Group Pilates' },
  { col: 0, startIdx: 3, span: 1, kind: 'group',   teacher: 'June O.',  client: 'Group · 6/6',     label: 'Group Pilates' },
  { col: 0, startIdx: 8, span: 1, kind: 'group',   teacher: 'Nina P.',  client: 'Group · 5/6',     label: 'Group Pilates' },
  { col: 0, startIdx: 10, span: 1, kind: 'group',  teacher: 'June O.',  client: 'Group · 3/6',     label: 'Group Pilates' },
  { col: 1, startIdx: 1, span: 1, kind: 'private', teacher: 'Mai L.',   client: 'A. Tanaka',       label: 'Private Pilates' },
  { col: 1, startIdx: 2, span: 1, kind: 'private', teacher: 'Mai L.',   client: 'R. Sutton',       label: 'Private Pilates' },
  { col: 1, startIdx: 4, span: 1, kind: 'hold',    teacher: '—',        client: 'Maintenance',     label: 'Studio hold' },
  { col: 1, startIdx: 7, span: 1, kind: 'private', teacher: 'Kanya R.', client: 'J. Wong',         label: 'Private Pilates' },
  { col: 1, startIdx: 9, span: 1, kind: 'private', teacher: 'Mai L.',   client: 'E. Park',         label: 'Private Pilates' },
  { col: 2, startIdx: 0, span: 1, kind: 'massage', teacher: 'Pim S.',   client: 'C. Ortega',       label: 'Sports Massage' },
  { col: 2, startIdx: 2, span: 2, kind: 'massage', teacher: 'Pim S.',   client: 'D. Lin',          label: 'Sports Massage · 75m' },
  { col: 2, startIdx: 5, span: 1, kind: 'hold',    teacher: 'Pim S.',   client: 'Travel buffer',   label: 'In-home buffer' },
  { col: 2, startIdx: 6, span: 2, kind: 'massage', teacher: 'Pim S.',   client: 'Y. Sato (in-home)', label: 'Sports Massage · in-home' },
  { col: 2, startIdx: 9, span: 1, kind: 'hold',    teacher: 'Pim S.',   client: 'Travel buffer',   label: 'In-home buffer' },
];

// Tiny vector glyphs (always 1-color, stroke-based, friendly rounded)
function Icon({ name, size = 18, color = 'currentColor', strokeWidth = 1.6 }) {
  const p = { fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    home: <><path {...p} d="M3 11l9-8 9 8" /><path {...p} d="M5 9.5V20h14V9.5" /></>,
    calendar: <><rect {...p} x="3.5" y="5" width="17" height="15" rx="2.5" /><path {...p} d="M3.5 9.5h17M8 3v4M16 3v4" /></>,
    user: <><circle {...p} cx="12" cy="8" r="3.5" /><path {...p} d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" /></>,
    plus: <path {...p} d="M12 5v14M5 12h14" />,
    arrow: <path {...p} d="M5 12h14M13 6l6 6-6 6" />,
    back: <path {...p} d="M19 12H5M11 6l-6 6 6 6" />,
    check: <path {...p} d="M5 12.5l5 5L19 7" />,
    pin: <><path {...p} d="M12 21s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z" /><circle {...p} cx="12" cy="8" r="2.5" /></>,
    clock: <><circle {...p} cx="12" cy="12" r="8.5" /><path {...p} d="M12 7v5l3 2.5" /></>,
    chev: <path {...p} d="M9 6l6 6-6 6" />,
    chevd: <path {...p} d="M6 9l6 6 6-6" />,
    filter: <path {...p} d="M4 6h16M7 12h10M10 18h4" />,
    search: <><circle {...p} cx="11" cy="11" r="6.5" /><path {...p} d="M16 16l4 4" /></>,
    bell: <><path {...p} d="M6 16V11a6 6 0 0112 0v5l1.5 2H4.5L6 16z" /><path {...p} d="M10 20a2 2 0 004 0" /></>,
    sparkle: <path {...p} d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8L12 4z" />,
    leaf: <><path {...p} d="M4 20c8 0 16-6 16-16-8 0-16 6-16 16z" /><path {...p} d="M4 20l12-12" /></>,
    flame: <path {...p} d="M12 3c0 4-4 5-4 9a4 4 0 008 0c0-2-1-3-1-5 2 1 3 3 3 5a6 6 0 11-12 0c0-5 5-5 6-9z" />,
    cup: <><path {...p} d="M5 4h12v9a5 5 0 01-10 0V4z" /><path {...p} d="M17 6h2a2 2 0 010 4h-2" /><path {...p} d="M3 21h16" /></>,
    yoga: <><circle {...p} cx="12" cy="5" r="2" /><path {...p} d="M8 21c0-3 1-5 4-5s4 2 4 5" /><path {...p} d="M5 12h14M9 9l-4 3 4 3M15 9l4 3-4 3" /></>,
    massage: <><path {...p} d="M3 16c4-3 8-3 12-3s6 1 6 1" /><circle {...p} cx="6" cy="14" r="1" /><circle {...p} cx="11" cy="13" r="1" /><circle {...p} cx="16" cy="13" r="1" /></>,
    home2: <><path {...p} d="M3 12l9-7 9 7M5 11v9h14v-9" /></>,
    grid: <><rect {...p} x="3.5" y="3.5" width="7" height="7" rx="1" /><rect {...p} x="13.5" y="3.5" width="7" height="7" rx="1" /><rect {...p} x="3.5" y="13.5" width="7" height="7" rx="1" /><rect {...p} x="13.5" y="13.5" width="7" height="7" rx="1" /></>,
    settings: <><circle {...p} cx="12" cy="12" r="3" /><path {...p} d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" /></>,
    user2: <><circle {...p} cx="12" cy="8" r="3.5" /><path {...p} d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" /></>,
    book: <path {...p} d="M4 4h7v16H6a2 2 0 01-2-2V4zm16 0h-7v16h5a2 2 0 002-2V4z" />,
    money: <><circle {...p} cx="12" cy="12" r="8.5" /><path {...p} d="M9 14c0 1 1 2 3 2s3-1 3-2-1-1.5-3-2-3-1-3-2 1-2 3-2 3 1 3 2M12 7v10" /></>,
    dot: <circle cx="12" cy="12" r="3" fill={color} />,
    menu: <path {...p} d="M4 7h16M4 12h16M4 17h16" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24">{paths[name]}</svg>;
}

// Striped placeholder for imagery (per design-aesthetic guidance: no fake SVGs)
function StripePlaceholder({ label, color = '#999', bg = 'transparent', radius = 16, style = {} }) {
  return (
    <div style={{
      position: 'relative', overflow: 'hidden', borderRadius: radius,
      background: `repeating-linear-gradient(135deg, ${bg} 0 11px, ${color}22 11px 12px)`,
      border: `1px solid ${color}33`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      ...style,
    }}>
      <span style={{
        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
        fontSize: 10, letterSpacing: 0.4, color, opacity: 0.9,
        background: bg, padding: '2px 6px', borderRadius: 4,
      }}>{label}</span>
    </div>
  );
}

Object.assign(window, { RIO, RIO_SLOTS, WEEK_STRIP, ADMIN_TIMES, ADMIN_COLS, ADMIN_BOOKINGS, Icon, StripePlaceholder });
