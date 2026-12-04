/* 2026 Impact Report, video edition. Content from the Coil-B book (Nov 30 2026).
   Revision 3 (Dec 1 2026): far less copy. Every chapter: title, one short line, one film or photo,
   then one interactive graphic. The graphics live in viz.js (p5.js sketches and small widgets).
   Revision 2 is kept in ../web-video-rev2-backup. */
const V = 'media/video/', I = 'media/img/';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

const FILMS = {
  health:   { yt: 'CfWNdUpbGCQ', t: 'Transforming the Future of Healthcare in Tororo, Uganda', d: '2:33', g: 'Health' },
  tom:      { yt: 'vcNchwJmxyE', t: 'A Special Message from Tom: Founders Day 2026', d: '1:11', g: 'Leadership' },
  founders: { yt: '61y36Hy62-o', t: 'Happy Founder’s Day from Tom!', d: '2:08', g: 'Leadership' },
  sponsor:  { yt: 'c8MKJailk94', t: 'Hope Starts with a Sponsor', d: '0:42', g: 'Sponsorship' },
  girl:     { yt: 'hvoFRIWiZt8', t: 'When You Invest in a Girl, You Invest in a Future!', d: '1:23', g: 'Sponsorship' },
  martin:   { yt: '6eyR31TwQpQ', t: 'Hope Restored: Martin’s Story', d: '1:22', g: 'Sponsorship' },
  amos:     { yt: '3NeFAaO_uOo', t: 'Shaping Steel, Shaping a Future: Amos’ Story', d: '2:21', g: 'Education' },
  emmanuel: { yt: 'xLaDuzors-E', t: 'From Student to Artisan: Meet Emmanuel!', d: '1:35', g: 'Education' },
  p1:       { yt: 'aq7KIMCIOgk', t: 'Watson Education Center: P1 Class Learning Numbers!', d: '0:55', g: 'Education' },
  p2:       { yt: 'NiTWtm4LXZM', t: 'Watson Education Center: P2 Class “Our Environment”', d: '1:06', g: 'Education' },
  build:    { yt: '7emimucuKBE', t: 'Building and Construction students at BVTI', d: '1:24', g: 'Education' },
  tailor:   { yt: 'KJCqrUAIppg', t: 'Tailoring students at BVTI', d: '1:11', g: 'Education' },
  weld:     { yt: '-R38j07JfIM', t: 'Welding students at BVTI', d: '1:32', g: 'Education' },
  hair:     { yt: 'rYlIzwEZaps', t: 'Hairdressing students at BVTI', d: '1:19', g: 'Education' },
  zhyran:   { yt: 'Idm-Awej2WI', t: 'A New Heartbeat: Zhyran’s Story of Healing', d: '2:16', g: 'Health', hq: 1 },
  isaac:    { yt: 'M542XwTtrgA', t: 'The Care That Changed Everything: Isaac’s Story', d: '2:31', g: 'Health' },
  guatemala:{ yt: 'zkHjZiq-TxU', t: 'Pure Joy in Guatemala', d: '0:34', g: 'Teams' },
  waterkids:{ yt: 'NqnJUh1B7EU', t: '“Wait, They Walk How Far?” Kids Discover the Gift of Clean Water', d: '15:57', g: 'Water' },
  whywalk:  { yt: 'Ex1-c1zVOZs', t: 'Why We Walk for Water', d: '', g: 'Water', by: 'Hope Church' },
  story:    { yt: 'Yd40_UNRHGg', t: 'Our Story: Hope 4 Kids International', d: '', g: 'Leadership' },
  masindi:  { src: 'masindi-borehole.mp4', t: 'Fresh water at Masindi', d: '0:23', g: 'Water', tall: 1, field: 1 },
  tg1:      { src: 'tororo-girls-oct09.mp4', t: 'Tororo Girls: site update, October 9', d: '0:48', g: 'Water', field: 1 },
  tg2:      { src: 'tororo-girls-oct28.mp4', t: 'Tororo Girls: site update, October 28', d: '1:13', g: 'Water', field: 1 },
  tg3:      { src: 'tororo-girls-nov12.mp4', t: 'Tororo Girls: site update, November 12', d: '1:45', g: 'Water', field: 1 },
  romania:  { src: 'romania-camp.mp4', t: 'Bible Summer Camp, Romania', d: '0:13', g: 'Teams', tall: 1, field: 1 },
  walk1:    { src: 'walk-clip1.mp4', t: 'Walk 4 Water: on the trail', d: '0:12', g: 'Water', tall: 1, field: 1 },
  walk5:    { src: 'walk-clip5.mp4', t: 'Walk 4 Water: filling up', d: '0:10', g: 'Water', tall: 1, field: 1 },
  walk2:    { src: 'walk-clip2.mp4', t: 'Walk 4 Water: the course', d: '0:08', g: 'Water', field: 1 },
  walk3:    { src: 'walk-clip3.mp4', t: 'Walk 4 Water: through the woods', d: '0:08', g: 'Water', field: 1 },
};
const YEAR = ['health', 'tom', 'sponsor', 'girl', 'amos', 'zhyran', 'isaac', 'guatemala'];

/* ---------- Data the graphics read (viz.js) ---------- */
const MS = [
  { d: 'January 27', m: 'Jan', t: ['An evening with Pastor Ruth raises over $130,000 for Food 4 Kids.'], img: 'p19-fundraiser' },
  { d: 'February 1', m: 'Feb', key: 1, t: ['A new chapter in leadership: Angie Simon begins as Executive Director.'], img: 'p02-angie' },
  { d: 'Early 2026', m: 'Early', t: ['Ground broken on the Ministry Training Center in Uganda.'] },
  { d: 'March', m: 'Mar', t: ['10 wells raised for World Water Day.', 'Saraswati Basic School phase 2 dedicated in Surkhet, Nepal.', 'BVTI graduates receive tool kits.'], img: 'p15-tools' },
  { d: 'April 10', m: 'Apr', key: 1, t: ['The Eggum Family Medical Center opens.', 'About 350 patients seen at the two day medical camp.'], img: 'p20-building' },
  { d: 'May', m: 'May', t: ['Electronic medical records launch at the medical center.'] },
  { d: 'June', m: 'Jun', t: ['ASU formalizes its partnership with H4KI.'] },
  { d: 'July', m: 'Jul', t: ['A summer team serves in Mexico.'], img: 'p08-mexico' },
  { d: 'August', m: 'Aug', key: 1, t: ['First ever Founder’s Day, for Tom’s 75th birthday, raises about $66,000.', 'Highest giving month in H4KI history, about $976,000.', 'Largest single giving day ever, $536,000+.', 'Automotive Mechanics program fully funded.'], film: 'founders' },
  { d: 'September', m: 'Sep', t: ['Tororo Girls Secondary School water project begins.', 'First H4KI team trip to Cambodia.'], img: 'p08-cambodia' },
  { d: 'October', m: 'Oct', t: ['Transitioned to a new database.'] },
  { d: 'November', m: 'Nov', t: ['Roof extension completed for the Philippines preschool.'] },
  { d: 'December', m: 'Dec', key: 1, t: ['Water 4 Kids celebrates a record year: 120 wells!', 'A Christmas distribution for every sponsored kid.'], img: 'p16-well' },
];

const SERVE = [
  { name: 'Uganda', lat: 0.69, lon: 34.18, img: 'p08-uganda', line: 'The medical center and the Ministry Training Center open on our campus. Vocational training, three village schools, wells and Food 4 Kids.' },
  { name: 'Guatemala', lat: 14.6, lon: -90.5, img: 'p08-guatemala', line: 'A home for Gustavo, 75 water filters, May and June teams. Remembering Pastor Neri.' },
  { name: 'Mexico', lat: 31.86, lon: -112.85, img: 'p08-mexico', line: 'Food boxes for 100 families, a church roof, January and July teams.' },
  { name: 'Philippines', lat: 13.18, lon: 121.28, img: 'p08-philippines', line: 'Homes and a solar power system finished, child sponsorship, an October medical team.' },
  { name: 'Cambodia', lat: 11.56, lon: 104.92, img: 'p08-cambodia', line: 'Our first official trip, and Child Sponsorship begins.' },
  { name: 'Nepal', lat: 28.6, lon: 81.63, img: 'p08-nepal', line: 'School phases 2 and 3 completed, 150 water filters, crisis support after floods.' },
  { name: 'Romania', lat: 45.9, lon: 24.97, img: 'p08-romania', line: 'The ASA Community Center and a record Bible Summer Camp.', film: 'romania' },
  { name: 'Namibia', lat: -21.37, lon: 15.4, img: 'p08-namibia', line: 'The Tanidare Soup Kitchen, plus hot water and solar at the boarding facilities.' },
  { name: 'Phoenix, USA', lat: 33.45, lon: -112.07, img: 'p08-phoenix', line: 'Our home office: leadership, resources and support for the global ministry.', home: 1 },
];

const BUILD = [
  ['Uganda', 'book', 'Ministry Training Center', 'Hope 4 Kids Campus'],
  ['Uganda', 'building', '2 latrines', 'Fairmont Secondary School'],
  ['Uganda', 'field', 'Football pitch, paved roads and 3 latrines', 'Watson Primary School'],
  ['Uganda', 'drop', 'Major sewage septic tank system', 'Fairmont Secondary School'],
  ['Uganda', 'home', '2 small homes', 'for families'],
  ['Uganda', 'school', '3 block classroom, dining shade and kitchen', 'Musana Primary School'],
  ['Uganda', 'sound', 'State of the art sound system', 'Student Chapel'],
  ['Uganda', 'truck', 'Double cabin pickup truck', 'for the WASH, Projects and Sponsorship teams'],
  ['Philippines', 'home', '8 small homes', 'for families'],
  ['Philippines', 'roof', 'Roof extension', ''],
  ['Nepal', 'school', 'Second story of a school building', 'Surkhet'],
  ['Mexico', 'church', 'Church roof replacement and extension', ''],
  ['Guatemala', 'roof', 'Roofing project', 'for a small home'],
  ['Namibia', 'bowl', 'Soup kitchen and covered eating area', ''],
];

const TEAMS = [['Guatemala', 54], ['Mexico', 33], ['Uganda', 14], ['Cambodia and Philippines', 13], ['Nepal', 9], ['Romania', 6], ['Namibia', 4]];

/* ---------- Chapter colors: the four logo dots ----------
   Program chapters follow Travis's section convention (water blue, sponsorship coral, medical mint,
   projects and education orange). The other chapters cycle the dots so neighbors differ. */
const ACC = {
  leadership: 'orange', glance: 'mint', milestones: 'coral', serve: 'blue', teams: 'mint', pastors: 'orange',
  sponsorship: 'coral', education: 'orange', water: 'blue', projects: 'orange', food: 'coral', health: 'mint',
  stories: 'mint', engagement: 'blue', stewardship: 'orange', films: 'coral', thanks: 'orange',
};
const D4 = '<span class="d4" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';

/* ---------- Icons (24px, stroke) ---------- */
const IC = {
  drop: '<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
  well: '<path d="M4 21h16M7 21V11h10v10M5 11h14M12 11V5h5l1.5 2"/>',
  child: '<circle cx="12" cy="6" r="3"/><path d="M6 21v-5a6 6 0 0 1 12 0v5"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14c2.6.2 4.5 2.3 4.5 5"/>',
  letter: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  medical: '<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3.2 2 8.8 2 12 0v-5M22 9v5"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7.5c0-1 1-1.2 1-2.5M12 7.5c0-1 1-1.2 1-2.5M16 7.5c0-1 1-1.2 1-2.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  school: '<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5"/><circle cx="12" cy="10.5" r="1.5"/>',
  roof: '<path d="M2 14 12 5l10 9"/><path d="M5 12v8h14v-8"/><path d="M9 16h6"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
  field: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M12 5v14"/><circle cx="12" cy="12" r="3"/>',
  truck: '<rect x="2" y="7" width="12" height="9" rx="1"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  sound: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
  church: '<path d="M12 2v4M10 4h4M6 21V11l6-5 6 5v10M3 21h18M10 21v-4h4v4"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2z"/><path d="M4 20V5M8 7h8"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  pill: '<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-40 12 12)"/><path d="m9.7 9.3 4.6 5.4"/>',
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
  radio: '<rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="8.5" cy="14" r="2.5"/><path d="M14 12h4M14 16h4M7 8l9-4"/>',
  lab: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
  doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  badge: '<circle cx="12" cy="9" r="5.5"/><path d="M9 14l-2 7 5-3 5 3-2-7"/>',
  screen: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  tools: '<path d="M14.5 6.5a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3z"/><path d="M5 3l4 4-2 2-4-4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l2.8 2.8M15.2 15.2 18 18M6 18l2.8-2.8M15.2 8.8 18 6"/>',
  filter: '<path d="M5 3h14l-3 8v9H8v-9z"/><path d="M7.5 9h9"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.8 1.8M17.2 17.2 19 19M5 19l1.8-1.8M17.2 6.8 19 5"/>',
  shower: '<path d="M4 21V8a4 4 0 0 1 8 0"/><path d="M9 8h6"/><path d="M10 12v1M13 12v1M16 12v1M11.5 15v1M14.5 15v1M13 18v1"/>',
  toilet: '<path d="M6 3h5v7H6z"/><path d="M4 10h16a8 8 0 0 1-8 8v3H9v-3.3A8 8 0 0 1 4 10z"/>',
  sink: '<path d="M3 12h18a8 8 0 0 1-16 0"/><path d="M12 12V5a2 2 0 0 1 4 0"/>',
  fire: '<path d="M12 21c-4 0-6-2.6-6-6 0-4 4-6 4-10 3 2 8 5.5 8 10 0 3.4-2 6-6 6z"/><path d="M12 21c-1.6 0-2.6-1.2-2.6-2.7 0-2 2.6-3.3 2.6-3.3s2.6 1.3 2.6 3.3c0 1.5-1 2.7-2.6 2.7z"/>',
  access: '<circle cx="12" cy="4.5" r="1.8"/><path d="M6 8.5l6 1.2 6-1.2M12 9.7V14l-3 7M12 14l3 7"/>',
  tank: '<rect x="5" y="5" width="14" height="11" rx="2"/><path d="M7 16v5M17 16v5M5 10h14"/>',
  pump: '<rect x="4" y="9" width="16" height="12" rx="1"/><path d="M2 11l10-7 10 7M10 21v-5h4v5"/>',
  money: '<circle cx="12" cy="12" r="9"/><path d="M15 9.2c-.5-1-1.6-1.6-3-1.6-1.7 0-3 .8-3 2.1 0 3.1 6 1.7 6 4.7 0 1.4-1.3 2.3-3 2.3-1.5 0-2.6-.6-3.1-1.6M12 6v1.6M12 16.7v1.5"/>',
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ''}</svg>`;

/* ---------- Building blocks ---------- */
const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
const thumb = (f, big) => f.yt ? `https://i.ytimg.com/vi/${f.yt}/${big && !f.hq ? 'maxresdefault' : 'hqdefault'}.jpg` : '';
function film(id, big) {
  const f = FILMS[id];
  const media = f.yt
    ? `<img loading="lazy" src="${thumb(f, big)}" alt="" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${f.yt}/hqdefault.jpg'">`
    : `<video muted playsinline preload="metadata" src="${V}${f.src}#t=1"></video>`;
  const du = f.d ? `<span class="du">${f.d}</span>` : '';
  if (big) return `<button class="film big" data-film="${id}" aria-label="Play ${f.t}"><span class="th">${media}<span class="pl">${PLAY}</span><span class="cap">${f.t}</span>${du}</span></button>`;
  return `<button class="film" data-film="${id}" aria-label="Play ${f.t}"><span class="th">${media}<span class="pl">${PLAY}</span>${du}</span><span class="tt">${f.t}</span><span class="mt">${f.by ? 'Film by ' + f.by : f.field ? 'From the field' : f.g}</span></button>`;
}
const films = (ids, label) => `<div class="blk">${label ? `<h4>${label}</h4>` : ''}<div class="films" data-rail>${ids.map(i => film(i)).join('')}</div></div>`;
/* a slim 'also watch' row for a chapter's extra film */
const also = ids => `<div class="blk also" data-rail>${ids.map(id => { const f = FILMS[id]; return `<button data-film="${id}" aria-label="Play ${f.t}"><span class="th"><img loading="lazy" src="${thumb(f)}" alt=""><span class="pl">${PLAY}</span></span><span><small>Also watch${f.d ? ' · ' + f.d : ''}</small>${f.t}</span></button>`; }).join('')}</div>`;
const photo = (n, alt) => `<div class="photo"><img loading="lazy" src="${I}${n}.jpg" alt="${alt}"></div>`;
const h4 = t => `<h4>${t}</h4>`;
const watch = id => `<button class="btn line sm" data-film="${id}">${PLAY}Watch</button>`;

/* stat tiles: [value, label, icon, link]. Values count up on view. --n (the longest value in the group)
   lets CSS size every number in the group so it always fits its tile. */
const stats = a => `<div class="stats blk" data-k="${a.length}" style="--n:${Math.max(5, ...a.map(x => x[0].length))}">${a.map(([v, l, ic, href]) => {
  const tag = href ? 'a' : 'div';
  return `<${tag} class="st"${href ? ` href="${href}" data-acc="${ACC[href.slice(1)] || ''}"` : ''}><b data-count>${v}</b><span class="sl">${ic ? icon(ic) : ''}<span>${l}</span></span></${tag}>`;
}).join('')}</div>`;

/* small icon tiles: [icon, title, sub] */
const tiles = (a, cls = '') => `<ul class="tiles ${cls}">${a.map(([ic, t, s]) => `<li>${icon(ic)}<span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></li>`).join('')}</ul>`;
const chips = a => `<ul class="chiplist">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
/* sub tabs: one panel at a time keeps long chapters short */
const tabs = (name, items) => `<div class="blk sub"><div class="seg" role="tablist" data-seg="${name}">${items.map((t, i) => `<button role="tab" aria-selected="${i === 0}" data-tab="${name}-${i}">${t[0]}</button>`).join('')}</div>${items.map((t, i) => `<div class="panel" role="tabpanel" data-panel="${name}-${i}"${i ? ' hidden' : ''}>${t[1]}</div>`).join('')}</div>`;

/* portrait picker (tabs with faces) */
const picker = (name, items) => `<div class="pick" role="tablist" data-seg="${name}">${items.map((p, i) => `<button role="tab" aria-selected="${i === 0}" data-tab="${name}-${i}"><img loading="lazy" src="${I}${p.img}.jpg" alt=""><span><b>${p.name}</b><small>${p.sub}</small></span></button>`).join('')}</div>${items.map((p, i) => `<div class="panel letter" role="tabpanel" data-panel="${name}-${i}"${i ? ' hidden' : ''}>${p.html}</div>`).join('')}`;

/* mode switch for a graphic */
const modes = (a) => `<div class="seg" role="radiogroup">${a.map((m, i) => `<button role="radio" aria-checked="${i === 0}" data-mode="${m[0]}">${m[1]}</button>`).join('')}</div>`;
const viz = (name, inner, cls = '') => `<div class="viz blk ${cls}" data-viz="${name}">${inner}</div>`;

/* SVG ring: pct 0 to 100 */
const RG = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50"/><circle class="on" cx="60" cy="60" r="50" pathLength="100"/></svg>';
const ring = (pct, big, small) => `<div class="ring" style="--p:${pct}"><div class="rg">${RG}<div class="rv"><b data-count>${big}</b></div></div><p>${small}</p></div>`;

/* horizontal bars: [label, value, shown, sub] */
const hbars = (a, max, cls = '') => `<div class="hbars ${cls}">${a.map(([l, v, shown, sub]) => `<div class="hb"><span class="hl"><b>${l}</b>${sub ? `<small>${sub}</small>` : ''}</span><span class="ht"><i style="--w:${Math.max(v / max * 100, 1.2)}%"></i></span><span class="hv">${shown || v}</span></div>`).join('')}</div>`;

/* ---------- Chapters ---------- */
const CH = [
  { part: 'The Year', id: 'leadership', n: 'Leadership', h: 'Message from Leadership', l: 'Honoring the legacy. A future of impact.', film: 'tom',
    html: `<div class="blk">${picker('lead', [
      { name: 'Tom Eggum', sub: 'Founder and President', img: 'p02-tom', html: `<p>This year has been especially meaningful as we celebrated my 75th birthday on Founder’s Day. Your faithfulness, prayers and generosity continue to encourage me and remind me that this is truly God’s ministry, not mine.</p><p>I remain excited for the future as Angie and our leadership team continue to build on this strong foundation. Together, we will keep seeking God’s direction, investing in people, and creating opportunities for more children and communities to experience a brighter future.</p><p>To God be the glory!</p>` },
      { name: 'Angie Simon', sub: 'Executive Director', img: 'p02-angie', html: `<p>This has been a remarkable year for Hope 4 Kids. We celebrated the opening of the Eggum Family Medical Center, expanded our clean water initiatives, and witnessed unprecedented generosity from our partners.</p><p>Behind every milestone are lives being changed: a mother accessing medical care for her child, a young girl obtaining an education instead of collecting water, and a pastor equipped to faithfully teach God’s Word. These are the lives behind the numbers, and they are why we do what we do.</p><p>Looking forward to impacting more people together with you.</p>` },
    ])}<p class="note">Excerpts from each message in the printed report.</p></div>` },

  { part: 'The Year', id: 'glance', n: 'At a Glance', h: '2026 at a Glance', l: 'Eight countries. One year of hope in action. Tap a number to jump to its story.',
    html: stats([
      ['120', 'wells drilled in 2026', 'drop', '#water'],
      ['1,429', 'wells since Water 4 Kids began', 'well', '#water'],
      ['2,756', 'children in our sponsorship program', 'child', '#sponsorship'],
      ['7,000+', 'letters written each year', 'letter', '#sponsorship'],
      ['525+', 'patients seen at the Eggum Family Medical Center', 'medical', '#health'],
      ['87', 'vocational technical graduates in 2026', 'cap', '#education'],
      ['9.1M+', 'meals through Food 4 Kids since 2015', 'bowl', '#food'],
      ['8', 'countries served', 'globe', '#serve'],
    ]) + `<div class="banner blk">${D4}<span class="si">${icon('heart')}</span><div><b data-count>$976,000</b><span>given in August 2026, the highest month of giving in H4KI history</span></div></div>` },

  { part: 'The Year', id: 'milestones', n: 'Milestones', h: '2026 Milestones', l: '“The LORD has done great things for us, and we are glad.” Psalm 126:3 (NKJV)',
    html: viz('timeline', `<div class="tl-track"><div class="tl-rail" role="tablist" aria-label="2026, month by month">${MS.map((m, i) => `<button role="tab" class="tl-node${m.key ? ' key' : ''}" aria-selected="${i === 0}" data-i="${i}" aria-label="${m.d}"><i></i><span>${m.m}</span></button>`).join('')}</div></div><div class="tl-card" aria-live="polite"></div>`, 'flat') },

  { part: 'Around the World', id: 'serve', n: 'Where We Serve', h: 'Where We Serve', l: 'Eight countries and one home office. Spin the globe and tap a country.',
    html: viz('globe', `<div class="globe"><div class="cv"></div><p class="hint">Drag to spin · tap a dot</p></div><div class="chips" role="tablist" aria-label="Countries">${SERVE.map((c, i) => { const d = ['orange', 'coral', 'mint', 'blue'][i % 4]; const st = c.home ? '--c:var(--navy);--con:var(--bg)' : `--c:var(--d-${d});--con:${d === 'blue' ? '#FFFFFF' : '#14275A'}`; return `<button role="tab" aria-selected="${i === 0}" data-c="${i}" style="${st}">${c.name}</button>`; }).join('')}</div><div class="place" aria-live="polite"></div>`) },

  { part: 'Around the World', id: 'teams', n: 'Mission Teams', h: 'Mission Teams', l: 'Find your mission moment. Every dot below is one team member.', film: 'guatemala',
    html: viz('teams', `<div class="vh"><p><b data-count>133</b> team members served in <b>8</b> countries</p>${modes([['country', 'By country'], ['new', 'New or returning']])}</div><div class="cv"></div>`)
      + `<p class="note">2026 mission team partners: St. John Fisher College and Chester Methodist Church Youth Group.</p>` },

  { part: 'Programs', id: 'pastors', n: 'Pastors’ Training', h: 'Pastors’ Training Program', l: 'Equipping leaders, strengthening the church, with Training Leaders International (TLI).', photo: ['p11-ken', 'A trainer teaching pastors in Uganda'],
    html: `<div class="duo blk">${stats([['46', 'trainees enrolled', 'users']])}${ring(90, '90%', 'retention through the first three courses')}</div>`
      + `<div class="steps blk"><p class="yr"><span>2026, our first year</span><span>Looking ahead to 2027</span></p><ol>${[
        ['May', 'Knowing God, Scripture and Ourselves', 1], ['August', 'Knowing The Bible’s Story', 1], ['October', 'Understanding and Communicating Narrative', 1],
        ['April', 'Understanding and Communicating The Law'], ['June', 'Understanding Poetry (Psalms)'], ['November', 'Understanding The Letters'],
      ].map(([m, t, done], i) => `<li class="${done ? 'done' : ''}"><i>${done ? icon('check') : i + 1}</i><span><small>Course ${i + 1} · ${m} ${done ? 2026 : 2027}</small>${t}</span></li>`).join('')}</ol></div>`
      + `<p class="quote blk">“The feedback from the trainees and staff has been overwhelmingly positive.”</p>` },

  { part: 'Programs', id: 'sponsorship', n: 'Child Sponsorship', h: 'Child Sponsorship', l: 'Changing lives for a brighter future. Every dot below is a child.', film: 'sponsor',
    html: viz('kids', `<div class="vh"><p><b data-count>2,756</b> kids in the program · <b class="o">217</b> added in 2026</p>${modes([['all', 'Everyone'], ['new', 'Added in 2026']])}</div><div class="cv"></div>`)
      + stats([['122', 'trade graduates', 'tools'], ['20', 'university graduates', 'cap'], ['22', 'nursing school graduates', 'medical']])
      + tabs('spon', [
        ['This year', tiles([
          ['laptop', 'New sponsor portal', 'writing letters is easier than ever'],
          ['letter', '7,000+ letters', 'between sponsors and kids each year'],
          ['clock', '375+ volunteer hours', 'in our Arizona office'],
          ['spark', 'Sponsorship in Cambodia', '50 new little ones in 2026'],
          ['heart', 'Trauma and abuse training', 'with Mending the Soul, for staff in Uganda'],
          ['pill', 'Vitamins', 'for every sponsored kid in Guatemala and the Philippines'],
        ])],
        ['Scholarships', `<div class="schol"><div class="amt"><span class="si">${icon('cap')}</span><b data-count>$51,050</b><span>raised for university for five young men and women</span></div><ul>${[
          ['p12-angel', 'Angel Sengendo', 'Gianna Santiago Scholarship', 'Engineering, Surveying and Geomatics at Kyambogo University'],
          ['p12-john', 'John Martin Owor', 'Kathryn Hildebrand Scholarship', 'Education at Uganda Christian University'],
        ].map(([im, n, s, d]) => `<li><img loading="lazy" src="${I}${im}.jpg" alt=""><span><b>${n}</b><small>${s}</small>${d}</span></li>`).join('')}</ul></div>`],
      ])
      + films(['girl', 'martin', 'emmanuel'], 'More films') },

  { part: 'Programs', id: 'education', n: 'Education', h: 'Education', l: 'Small classes and teachers who know every child by name. Tap a school to turn it over.', film: 'amos',
    html: stats([['6', 'schools around the world', 'school'], ['87', 'vocational technical graduates in 2026', 'cap']])
      + tabs('edu', [['Six schools', `<div class="flip" data-viz="flip">${[
        ['p14-row1', 'Lee Preparatory Academy', 'Nyafumba, Uganda', 'Nursery through Primary 7', 'Pay It Forward'],
        ['p14-row2', 'Fairmont Christian Secondary School', 'H4KI Campus, Tororo, Uganda', 'Boarding, Senior 1 through Senior 4', 'Strengthened by Christian Faith. Prepared for Purposeful Life'],
        ['p14-row3', 'Brandom Vocational Technical Institute', 'H4KI Campus, Tororo, Uganda', 'Building, Fashion Design, Welding, Hairdressing, Automotive (2027)', 'Love God, Love People, Make a Difference'],
        ['p14-row4', 'Musana Christian Primary School', 'Kasolo, Uganda', 'Nursery through Primary 2', 'Be the Light'],
        ['p14-row5', 'Watson Education Center', 'Pakosi, Uganda', 'Nursery through Primary 4', 'Community Excellence Through Education'],
        ['p14-row6', 'Hope 4 Kids Preschool', 'Victoria, Philippines', 'Preschool and Pre K', 'Dignity, Hope, Joy, and Love'],
      ].map(([im, n, pl, gr, mo]) => `<button class="fc" aria-pressed="false" aria-label="${n}, show details"><span class="f"><img loading="lazy" src="${I}${im}.jpg" alt=""><b>${n}</b></span><span class="b"><small>${pl}</small><b>${n}</b><span>${gr}</span><em>“${mo}”</em></span></button>`).join('')}</div>`],
      ['2026 highlights', tiles([
        ['cap', 'Exit exams', 'second Fairmont class and third LPA class sat their exams'],
        ['tools', 'Automotive Mechanics', 'launches at BVTI in 2027'],
        ['star', 'Adikini Juliet', 'will represent the district in netball nationally'],
        ['badge', 'BVTI graduates', 'busy working or employed'],
      ])]])
      + films(['p1', 'p2', 'build', 'tailor', 'weld', 'hair', 'emmanuel'], 'Step inside the classroom') },

  { part: 'Programs', id: 'water', n: 'Water', h: 'Water 4 Kids International', l: 'Pouring life into future generations with the gift of safe water. Every dot is a well.', photo: ['p16-well', 'Children celebrating at a new well'],
    html: viz('wells', `<div class="vh"><p><b data-count>1,429</b> wells since 2006 · <b class="o2">120</b> in 2026</p>${modes([['all', 'All wells'], ['new', '2026 only']])}</div><div class="cv"></div><p class="hint">Touch the water</p>`)
      + tabs('water', [
        ['By country', `${h4('Where the 120 wells were drilled')}<div class="stack" role="img" aria-label="Uganda 113, Cambodia 5, Nepal 1, Philippines 1">${[['Uganda', 113], ['Cambodia', 5], ['Nepal', 1], ['Philippines', 1]].map(([c, n], i) => `<span style="--w:${n / 120 * 100}%" class="s${i}"></span>`).join('')}</div><ul class="lg">${[['Uganda', 113], ['Cambodia', 5], ['Nepal (water project)', 1], ['Philippines', 1]].map(([c, n], i) => `<li class="s${i}"><i></i>${c} <b>${n}</b></li>`).join('')}</ul>` + stats([['22', 'wells upgraded to stainless steel', 'well'], ['278', 'water filters for Guatemala, Cambodia and Nepal', 'filter']])],
        ['Big projects', `<div class="rings">${[
          [100, 'Done', 'Buhobe Secondary School', '2,200 students'],
          [70, '70%', 'Tororo Girls Secondary School', 'Phase 1 · 2,300 students'],
          [100, 'Done', 'H4KI Campus', 'wastewater project'],
          [0, 'Dec', 'Masindi Centre for the Handicapped', 'begins in December'],
        ].map(([p, v, n, s]) => `<div class="ring sm" style="--p:${p}"><div class="rg">${RG}<div class="rv"><b>${v}</b></div></div><p><b>${n}</b>${s}</p></div>`).join('')}</div>`],
        ['How it works', `${h4('A complete solution for schools')}<div class="flow"><ol class="src">${[['well', 'Dual powered well'], ['pump', 'Pump house'], ['tank', '30,000 liter storage tanks']].map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('<li class="pipe" aria-hidden="true"></li>')}</ol><div class="down" aria-hidden="true"></div><ul class="out">${[['toilet', 'Flushing toilets'], ['shower', 'Heated showers'], ['sink', 'Sinks'], ['drop', '10 to 15 handwashing and drinking stations'], ['users', 'Teachers’ bathrooms'], ['fire', 'Incinerator'], ['filter', 'Septic system'], ['access', 'Fully accessible']].map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')}</ul></div>`],
      ])
      + films(['masindi', 'tg1', 'tg2', 'tg3', 'waterkids'], 'From the field') },

  { part: 'Programs', id: 'projects', n: 'Projects', h: 'Projects', l: 'Building facilities. Strengthening communities. Transforming lives.', photo: ['p18-home', 'A family at their new home'],
    html: viz('build', `<div class="vh"><p><b data-count>14</b> project highlights in <b>6</b> countries</p></div><div class="fil" role="radiogroup" aria-label="Filter by country"></div><ul class="bt"></ul>`, 'flat') },

  { part: 'Programs', id: 'food', n: 'Food 4 Kids', h: 'Food 4 Kids', l: 'Nourishing children for a healthier, brighter future.', photo: ['p19-fundraiser', 'The Food 4 Kids Fundraiser'],
    html: stats([
      ['600,000+', 'meals of Mannapack Mix served in 2026', 'bowl'],
      ['9.1M+', 'meals since 2015', 'heart'],
      ['$100,000+', 'raised for shipping containers to Uganda', 'truck'],
    ])
      + `<div class="blk">${h4('Weekly feeding programs · about $62,000 a year')}${hbars([
        ['Hope 4 Kids Schools', 825, 'about 825 children', 'Uganda · 5 schools'],
        ['Smile Africa', 400, 'about 400 children', 'Tororo, Uganda · lunch 6 days a week'],
        ['Mangyan School', 300, 'about 300 students', 'Mindoro, Philippines · 3 times a week'],
        ['Barea Bautista Church', 100, 'about 100 families', 'Sonoyta, Mexico · weekly'],
        ['Tanidare Soup Kitchen', 60, 'about 60 children and families', 'Okombahe, Namibia · 4 times a week'],
      ], 825)}</div>` },

  { part: 'Programs', id: 'health', n: 'Health Services', h: 'Eggum Family Medical Center', l: 'Compassionate care, lasting impact.', film: 'health',
    html: stats([['525+', 'patients seen at the medical center', 'medical'], ['350', 'patients at the two day opening camp (approx.)', 'users'], ['175', 'patients at the Sesera outreach (approx.)', 'route'], ['$66,000', 'raised by the 2026 Founder’s Day Campaign', 'heart']])
      + `<div class="blk"><div class="gal">${[['p20-team', 'Our team'], ['p20-lab', 'Lab'], ['p20-xray', 'X ray and ultrasound'], ['p20-pharmacy', 'Pharmacy'], ['p20-patient', 'Patient care']].map(([im, c]) => `<figure><img loading="lazy" src="${I}${im}.jpg" alt="${c} at the Eggum Family Medical Center"><figcaption>${c}</figcaption></figure>`).join('')}</div></div>`
      + tabs('clinic', [
        ['This year', tiles([
          ['badge', 'Licensed to operate'], ['child', 'Screenings for every LPA child'], ['radio', 'Weekly health radio, 2 stations'], ['lab', 'Lab services for local clinics'],
          ['doc', 'Electronic medical records'], ['screen', 'Full time radiographer'], ['heart', 'Phototherapy bed for newborns'], ['users', 'Runjin gold mining healthcare MOU'],
        ], 'compact')],
        ['Funding', `<div class="fund" role="img" aria-label="Founder’s Day $66,000, partner family $50,000, sponsorship support $40,000, staff fundraiser almost $7,000">${[66, 50, 40, 7].map((v, i) => `<span class="s${i}" style="--w:${v}"></span>`).join('')}</div><ul class="lg">${[['Founder’s Day Campaign', '$66,000'], ['Partner family', '$50,000'], ['Sponsorship support', '$40,000'], ['Staff led fundraiser', 'almost $7,000']].map(([l, v], i) => `<li class="s${i}"><i></i>${l} <b>${v}</b></li>`).join('')}</ul>`],
        ['2027', chips(['Community outreach', 'Referral partnerships', 'Immunization site registration', 'Screenings at more schools', 'More staff and specialty services'])],
      ])
      + also(['isaac']) },

  { part: 'Programs', id: 'stories', n: 'Medical Urgent Needs', h: 'Medical Urgent Needs', l: 'Real help. Lasting impact. Because every child deserves a healthy tomorrow.', film: 'zhyran',
    html: stats([['47', 'kids’ urgent medical needs funded', 'heart'], ['$18,124.50', 'total for urgent medical needs', 'money'], ['388', 'patients served on trips in Guatemala', 'medical'], ['521', 'patients served on trips in the Philippines', 'medical']])
      + `<div class="blk">${picker('story', [
        { name: 'Zhyran', sub: 'Philippines', img: 'p21-zhyran', html: `<p>At 8, Zhyran needed heart surgery his family could never afford. After three years of advocacy by H4KI and his sponsor, he had open heart surgery on May 6, 2026, at no cost to his family. He is recovering beautifully.</p>` },
        { name: 'Jesca', sub: 'Uganda', img: 'p21-jesca', html: `<p>A mental health crisis forced Jesca to leave high school in 2024. H4KI covered her treatment and medication. Eight months later she enrolled in nursing school, and she is now in her second year.</p><p class="quote">“You came in when everything had become stuck.”</p>` },
        { name: 'Julius', sub: 'Uganda', img: 'p21-julius', html: `<p>Julius fractured a bone playing football. He was x rayed at the Eggum Family Medical Center and sent for a cast. Now in his 4th year at Fairmont, he is back on the field!</p>` },
      ])}</div>` },

  { part: 'Partners', id: 'engagement', n: 'Global Engagement', h: 'Global Engagement', l: 'Connecting people, creating opportunities, transforming lives.', photo: ['p22-walk', 'Walkers carrying water at a Walk 4 Water'],
    html: stats([
      ['12', 'Walk 4 Waters, 3 of them new', 'route'], ['1,400+', 'Walk 4 Water participants', 'users'], ['$400K', 'raised (approx.), funding 35 wells plus filtration for Guatemala', 'drop'], ['41', 'new Ambassadors', 'star'],
    ])
      + `<ul class="minis blk">${[['chat', 30, 'speaking engagements'], ['calendar', 11, 'ministry fair events'], ['users', 10, 'networking meetings'], ['mic', 3, 'podcasts']].map(([ic, n, l]) => `<li>${icon(ic)}<b>${n}</b>${l}</li>`).join('')}</ul>`
      + tabs('eng', [['24 hour run', `<div class="run"><div class="clock" style="--n:24"><svg viewBox="0 0 120 120" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<line x1="60" y1="6" x2="60" y2="16" transform="rotate(${i * 15} 60 60)" style="--i:${i}"/>`).join('')}</svg><img loading="lazy" src="${I}p22-steele.jpg" alt="Steele McGonegal"></div><div><b class="big">55 miles</b><span>in 24 straight hours. Steele McGonegal ran for clean water.</span></div></div>`], ['New partners', chips(['Arizona State University', 'Scholars Academy', 'First Christian Church, Chandler, OK', 'Luther First Christian, Luther, OK', 'First Reformed Church of Walden, NY', 'St. John’s Lutheran Church of Orange, CA', 'Zootown Church, Missoula, MT', 'Corporate Sponsorship Program launched'])]])
      + films(['whywalk', 'walk2', 'walk3'], 'Walk 4 Water on film') },

  { part: 'Partners', id: 'stewardship', n: 'Stewardship', h: 'Financial Stewardship', l: '“As each one has received a gift, minister it to one another, as good stewards of the manifold grace of God.” 1 Peter 4:10 (NKJV)',
    html: viz('money', `<div class="vh"><p>January to October, plan and actual</p>${modes([['actual', 'Actual'], ['plan', 'Plan']])}</div><div class="mrow"><p><b>Contribution income</b><span class="delta">19.1% over budget</span></p><div class="mbar" style="--pw:${4.23 / 5.05 * 100}%;--aw:100%"><i class="ac"></i><i class="pm"></i></div><p class="mv"><span class="a">$5.05M</span><span class="p">$4.23M</span></p></div><div class="mrow"><p><b>Net income</b><span class="delta">$636,389 ahead of plan</span></p><div class="mbar" style="--pw:${72470 / 708859 * 100}%;--aw:100%"><i class="ac"></i><i class="pm"></i></div><p class="mv"><span class="a">$708,859</span><span class="p">$72,470</span></p></div>`, 'flat')
      + `<div class="blk">${h4('Balance sheet, October 31, 2026')}<div class="bal" role="img" aria-label="Total assets $2.39M: liabilities $185,107 and net assets $2.20M"><span class="li" style="--w:${185107 / 2390000 * 100}%"></span><span class="na"></span></div><ul class="lg">${[['li', 'Liabilities, mostly the office lease', '$185,107'], ['na', 'Net assets, up 78% from a year earlier', '$2.20M']].map(([c, l, v]) => `<li class="${c}"><i></i>${l} <b>${v}</b></li>`).join('')}</ul><p class="tot"><b>$2.39M</b> total assets, up 65% from a year earlier · <b>$761,930</b> endowed at the Arizona Community Foundation</p></div>`
      + `<p class="note">Interim and unaudited. Balance sheet as of October 31, 2026. Year end figures follow once the 2026 books close, then the audit and Form 990.</p>` },
];

/* ---------- Render ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
$('#chapters').innerHTML = CH.map(c => `<section class="ch" id="${c.id}" data-acc="${ACC[c.id]}">
  <p class="part">${c.part}</p><h2>${c.h}</h2><p class="lede">${c.l}</p>
  ${c.film ? `<div class="media blk">${film(c.film, 1)}</div>` : c.photo ? `<div class="media blk">${photo(c.photo[0], c.photo[1])}</div>` : ''}
  ${c.html || ''}
</section>`).join('') + `<section class="ch" id="films" data-acc="${ACC.films}"><p class="part">Closing</p><h2>All Films</h2><p class="lede">Every film and field clip in this report. Swipe the row, or play them all.</p><div class="blk"><button class="btn fill sm" data-queue="all">${PLAY}Play all ${Object.keys(FILMS).length} films</button></div>${films(Object.keys(FILMS))}</section>`;

$('#thanks').innerHTML = `<div class="bgi"><img loading="lazy" src="${I}p24-foot.jpg" alt=""></div><div class="w">
  <h2>Thank You!${D4}</h2>
  <p class="beats"><span>Every well.</span><span>Every tuition paid.</span><span>Every meal.</span><span>Every life touched.</span></p>
  <p>You helped make it possible. Different countries. Different stories. One extraordinary impact.</p>
  <div class="media">${film('story', 1)}</div>
  <p class="quote">“Let all that you do be done with love.”<cite>1 Corinthians 16:14 (NKJV)</cite></p>
  <a class="btn fill" href="https://hope4kidsinternational.org/" target="_blank" rel="noopener">Give hope today</a></div>`;

const NAV = [...CH.map(c => [c.part, c.id, c.n]), ['Closing', 'films', 'All Films'], ['Closing', 'thanks', 'Thank You']];
const navHtml = NAV.map((n, i) => (i === 0 || NAV[i - 1][0] !== n[0] ? `<h3>${n[0]}</h3>` : '') + `<a href="#${n[1]}" data-acc="${ACC[n[1]]}">${n[2]}</a>`).join('');
$('#toc').innerHTML = navHtml; $('#sheetNav').innerHTML = navHtml;

/* ---------- Tabs (letters, stories) ---------- */
document.addEventListener('click', e => {
  const tab = e.target.closest('[data-tab]'); if (!tab) return;
  const group = tab.closest('[data-seg]'), name = group.dataset.seg;
  $$('[data-tab]', group).forEach(b => b.setAttribute('aria-selected', b === tab));
  $$(`[data-panel^="${name}-"]`).forEach(p => p.hidden = p.dataset.panel !== tab.dataset.tab);
});

/* ---------- Scroll: top bar and current chapter ---------- */
const bar = $('#appbar'), hero = $('.hero'), secs = $$('.ch, .thanks'); let cur = null;
function onScroll() {
  bar.classList.toggle('over', scrollY < hero.offsetHeight - 80);
  let id = ''; for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * .4) id = s.id;
  if (id === cur) return; cur = id;
  $$('#toc a, #sheetNav a').forEach(a => a.setAttribute('aria-current', a.hash === '#' + id));
  const on = $('#toc a[aria-current="true"]'); if (on) on.scrollIntoView({ block: 'nearest' });
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- Chapters sheet (phone) ---------- */
const sheet = $('#sheet'), scrim = $('#scrim');
const setSheet = on => { sheet.classList.toggle('on', on); scrim.classList.toggle('on', on); };
$('#menuBtn').onclick = () => setSheet(true);
scrim.onclick = () => setSheet(false); sheet.addEventListener('click', e => { if (e.target.closest('a')) setSheet(false); });

/* ---------- Player ---------- */
const player = $('#player'), stage = $('#stage'), queueEl = $('#queue');
let Q = [], qi = 0, yt = null, ytApi = null, lastFocus = null;
function loadYT() { return ytApi || (ytApi = new Promise(res => { const done = () => res(window.YT && window.YT.Player ? window.YT : null); window.onYouTubeIframeAPIReady = done; const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => res(null); document.head.append(s); setTimeout(done, 4000); })); }
function openPlayer(ids, i) { Q = ids; lastFocus = document.activeElement; player.classList.add('on'); document.body.style.overflow = 'hidden';
  queueEl.innerHTML = Q.length < 2 ? '' : Q.map((id, n) => { const f = FILMS[id]; return `<button data-q="${n}">${f.yt ? `<img src="${thumb(f)}" alt="">` : `<video class="ph" muted preload="metadata" src="${V}${f.src}#t=1"></video>`}<span>${f.t}<small>${[f.d, f.by ? 'Film by ' + f.by : f.field ? 'From the field' : f.g].filter(Boolean).join(' · ')}</small></span></button>`; }).join('');
  $('#plPrev').hidden = $('#plNext').hidden = Q.length < 2;
  play(i); $('#plClose').focus(); }
async function play(i) { qi = (i + Q.length) % Q.length; const f = FILMS[Q[qi]];
  if (yt && yt.destroy) { try { yt.destroy(); } catch (e) {} } yt = null; stage.innerHTML = ''; stage.classList.toggle('tall', !!f.tall);
  $('#plTitle').innerHTML = (Q.length > 1 ? `<small>${qi + 1} of ${Q.length}</small>` : '') + f.t;
  $$('button', queueEl).forEach((b, n) => { b.setAttribute('aria-current', n === qi); if (n === qi) b.scrollIntoView({ block: 'nearest' }); });
  if (f.src) { const v = document.createElement('video'); v.src = V + f.src; v.controls = true; v.autoplay = true; v.playsInline = true; v.onended = () => qi < Q.length - 1 && play(qi + 1); stage.append(v); return; }
  const want = qi, api = await loadYT(); if (want !== qi || !player.classList.contains('on')) return;
  if (api) { const d = document.createElement('div'); stage.append(d); yt = new api.Player(d, { videoId: f.yt, host: 'https://www.youtube-nocookie.com', playerVars: { autoplay: 1, rel: 0, playsinline: 1 }, events: { onStateChange: e => { if (e.data === 0 && qi < Q.length - 1) play(qi + 1); } } }); }
  else stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${f.yt}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="${f.t}"></iframe>`;
}
function closePlayer() { if (yt && yt.destroy) { try { yt.destroy(); } catch (e) {} } yt = null; stage.innerHTML = ''; player.classList.remove('on'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
document.addEventListener('click', e => {
  const q = e.target.closest('[data-queue]'); if (q) return openPlayer(q.dataset.queue === 'all' ? Object.keys(FILMS) : YEAR, 0);
  const f = e.target.closest('[data-film]'); if (f) { const r = f.closest('[data-rail]'); const ids = r ? $$('[data-film]', r).map(b => b.dataset.film) : [f.dataset.film]; return openPlayer(ids, ids.indexOf(f.dataset.film)); }
  const n = e.target.closest('[data-q]'); if (n) play(+n.dataset.q);
});
$('#plClose').onclick = closePlayer; $('#plNext').onclick = () => play(qi + 1); $('#plPrev').onclick = () => play(qi - 1);
addEventListener('keydown', e => { if (e.key === 'Escape') { if (player.classList.contains('on')) closePlayer(); else setSheet(false); } });
