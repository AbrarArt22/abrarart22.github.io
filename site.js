'use strict';
/* ---------- the look: colours, lettering, icons and layout, all from site.design ---------- */
const spin = (n, f) => Array.from({ length: n }, (_, i) => f(i * 2 * Math.PI / n, i)).join(''), pt = (a, r) => `${(50 + r * Math.sin(a)).toFixed(1)} ${(50 - r * Math.cos(a)).toFixed(1)}`;
const SHAPES = {
  clover: '<circle cx="27" cy="27" r="27"/><circle cx="73" cy="27" r="27"/><circle cx="27" cy="73" r="27"/><circle cx="73" cy="73" r="27"/><path d="M27 27h46v46H27z"/>',
  quarter: '<path d="M0 0H100A100 100 0 0 1 0 100Z"/>',
  frame: '<path fill-rule="evenodd" d="M0 14H100V86H0ZM17 31V69H83V31Z"/>',
  burst: `<path d="M${spin(24, (a, i) => (i ? 'L' : '') + pt(a, i % 2 ? 33 : 50))}Z"/>`,
  cube: '<path d="M50 0 93 25 50 50 7 25Z"/><path opacity=".72" d="M7 31 47 54V100L7 76Z"/><path opacity=".5" d="M93 31 53 54V100L93 76Z"/>',
  camera: '<path fill-rule="evenodd" d="M4 26H28L36 12H64L72 26H96V88H4ZM50 36A20 20 0 1 0 50 76A20 20 0 1 0 50 36Z"/>',
  film: '<path fill-rule="evenodd" d="M0 10H100V90H0ZM38 29V71L74 50Z"/>',
  eye: '<path fill-rule="evenodd" d="M0 50Q50 -8 100 50Q50 108 0 50ZM50 32A18 18 0 1 0 50 68A18 18 0 1 0 50 32Z"/>',
  pencil: '<path d="M72 4 96 28 34 90 4 96 10 66Z"/>',
  bubble: '<path d="M0 8H100V74H46L22 96V74H0Z"/>',
  book: '<path d="M0 12Q28 6 47 20V92Q28 78 0 84ZM100 12Q72 6 53 20V92Q72 78 100 84Z"/>',
  circle: '<circle cx="50" cy="50" r="50"/>',
  ring: '<path fill-rule="evenodd" d="M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0ZM50 25A25 25 0 1 0 50 75A25 25 0 1 0 50 25Z"/>',
  square: '<path d="M4 4H96V96H4Z"/>',
  triangle: '<path d="M50 6 100 94H0Z"/>',
  diamond: '<path d="M50 0 100 50 50 100 0 50Z"/>',
  plus: '<path d="M34 0H66V34H100V66H66V100H34V66H0V34H34Z"/>',
  star: `<path d="M${spin(10, (a, i) => (i ? 'L' : '') + pt(a, i % 2 ? 21 : 52))}Z"/>`,
  spark: '<path d="M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z"/>',
  flower: spin(6, a => { const [x, y] = pt(a, 29).split(' '); return `<circle cx="${x}" cy="${y}" r="21"/>`; }) + '<circle cx="50" cy="50" r="20"/>',
  heart: '<path d="M50 94C18 70 0 52 0 30C0 14 12 4 26 4C37 4 46 10 50 20C54 10 63 4 74 4C88 4 100 14 100 30C100 52 82 70 50 94Z"/>',
  drop: '<path d="M50 0C70 28 86 46 86 64A36 36 0 0 1 14 64C14 46 30 28 50 0Z"/>',
  moon: '<path d="M66 3A48 48 0 1 0 97 68A42 42 0 0 1 66 3Z"/>',
  bolt: '<path d="M60 0 14 58H44L36 100 86 40H54Z"/>',
  arch: '<path d="M0 100V50A50 50 0 0 1 100 50V100H70V50A20 20 0 0 0 30 50V100Z"/>',
  steps: '<path d="M0 100V66H33V33H66V0H100V100Z"/>'
};
const FONTS = {
  anybody: ['Anybody', 'Anybody:wdth,wght@50..150,400..900', 'Letters stretch'], archivo: ['Archivo', 'Archivo:wdth,wght@62..125,400..900', 'Letters stretch'],
  bricolage: ['Bricolage Grotesque', 'Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800', 'Letters stretch a little'], unbounded: ['Unbounded', 'Unbounded:wght@400..900', 'Wide and round'],
  syne: ['Syne', 'Syne:wght@400..800', 'Gallery'], dela: ['Dela Gothic One', 'Dela+Gothic+One', 'Heavy poster'], bagel: ['Bagel Fat One', 'Bagel+Fat+One', 'Soft and chunky'],
  fraunces: ['Fraunces', 'Fraunces:opsz,wght@9..144,400..900', 'Warm serif'], dmserif: ['DM Serif Display', 'DM+Serif+Display', 'Sharp serif'], brush: ['Caveat Brush', 'Caveat+Brush', 'Hand painted'],
  lalezar: ['Lalezar', 'Lalezar', 'Arabic and English, bold'], alexandria: ['Alexandria', 'Alexandria:wght@400..900', 'Arabic and English, clean']
};
const BODY = {
  instrument: ['Instrument Sans', 'Instrument+Sans:wght@400..700'], dmsans: ['DM Sans', 'DM+Sans:wght@400..700'], figtree: ['Figtree', 'Figtree:wght@400..700'], grotesk: ['Space Grotesk', 'Space+Grotesk:wght@400..700'],
  newsreader: ['Newsreader', 'Newsreader:wght@400..700'], mono: ['JetBrains Mono', 'JetBrains+Mono:wght@400..700'], plexarabic: ['IBM Plex Sans Arabic', 'IBM+Plex+Sans+Arabic:wght@400;600;700']
};
const PLAIN = { paper: '#ffffff', ink: '#1f0a22', panel: '#1f0a22', font: 'anybody', body: 'instrument', size: 'm', gap: 'm', round: 'none', menu: 'bottom', logo: '',
  kinds: [{ id: 'art', name: 'Art', c: '#ff5a36', s: 'clover' }, { id: 'design', name: 'Design', c: '#2f4bff', s: 'quarter' }, { id: 'boards', name: 'Storyboards', c: '#ffd02e', s: 'frame' }, { id: 'ads', name: 'Ads', c: '#ff9ecb', s: 'burst' }, { id: 'three', name: '3D', c: '#2fd0bd', s: 'cube' }] };
const hex = (c, or) => /^#[0-9a-f]{6}$/i.test(c || '') ? c.toLowerCase() : or;
const lum = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
/* fills in anything missing or odd, so a half-finished design can never break the page */
function design(d = site.design) {
  d = d || {}; const o = { ...PLAIN }; for (const k of ['paper', 'ink', 'panel']) o[k] = hex(d[k], PLAIN[k]);
  if (FONTS[d.font]) o.font = d.font; if (BODY[d.body]) o.body = d.body;
  for (const [k, v] of Object.entries({ size: ['s', 'm', 'l'], gap: ['none', 's', 'm', 'l'], round: ['none', 's', 'l'], menu: ['bottom', 'top'] })) if (v.includes(d[k])) o[k] = d[k];
  if (typeof d.logo === 'string') o.logo = d.logo;
  const ks = (Array.isArray(d.kinds) ? d.kinds : []).filter(k => /^[a-z][a-z0-9]{0,15}$/.test(k?.id));
  o.kinds = (ks.length ? ks : PLAIN.kinds).slice(0, 10).map(k => ({ id: k.id, name: String(k.name || 'Untitled').slice(0, 40), c: hex(k.c, '#888888'), s: SHAPES[k.s] ? k.s : 'circle', ...(k.icon ? { icon: String(k.icon) } : {}) }));
  return o;
}
const designFiles = d => [d?.logo, ...(d?.kinds || []).map(k => k.icon)].filter(Boolean);
const fontUrl = (d, studio) => `https://fonts.googleapis.com/css2?${[...new Set([FONTS[d.font][1], BODY[d.body][1], ...(studio ? [FONTS.anybody[1], BODY.instrument[1]] : [])])].map(f => 'family=' + f).join('&')}&display=swap`; // the studio also needs its own two fonts
function lookCss(d) {
  const readable = c => [d.ink, d.paper, '#ffffff', '#141414'].find(t => contrast(t, c) >= 4.5) || (contrast('#ffffff', c) > contrast('#141414', c) ? '#ffffff' : '#141414');
  const on = readable(d.panel), v = { paper: d.paper, ink: d.ink, panel: d.panel, onpanel: on, disp: `"${FONTS[d.font][0]}","Arial Black",system-ui,sans-serif`, text: `"${BODY[d.body][0]}",system-ui,sans-serif`,
    gap: { none: '0px', s: '4px', m: '10px', l: 'clamp(14px,2vw,28px)' }[d.gap], round: { none: '0px', s: '8px', l: '22px' }[d.round] };
  for (const k of d.kinds) { v['k-' + k.id] = k.c; v['t-' + k.id] = readable(k.c); v['p-' + k.id] = contrast(k.c, d.paper) < 1.15 ? d.ink : k.c; v['d-' + k.id] = contrast(k.c, d.panel) < 1.5 ? on : k.c; }
  return `html:root{${Object.entries(v).map(([k, x]) => `--${k}:${x}`).join(';')}}`;
}
const KINDS = [];
let lookNow = '';
function look() { // puts the design on the page; cheap when nothing changed
  const d = design(), css = lookCss(d), key = css + canEdit + JSON.stringify(d); if (key === lookNow) return; lookNow = key;
  KINDS.splice(0, KINDS.length, ...d.kinds.map(k => ({ ...k, c: `var(--k-${k.id})`, k: `var(--t-${k.id})`, d: SHAPES[k.s] })));
  let s = $('#look'); if (!s) { s = document.createElement('style'); s.id = 'look'; document.head.append(s); } if (s.textContent !== css) s.textContent = css;
  const f = $('link[href^="https://fonts.googleapis.com/css2"]'), u = fontUrl(d, canEdit); if (f && f.href !== u) f.href = u;
  document.documentElement.dataset.menu = d.menu; if (filter !== 'all' && !KINDS.some(k => k.id === filter)) filter = 'all';
}

'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const VIEW = self.PORTFOLIO || null; // the saved wall, baked into the link; absent in the copy that runs on a Mac
let canEdit = !VIEW; // on the link, cloud.js turns this on for the owner only
let extra = () => '';

/* ---------- one shape and one colour per direction; look.js fills KINDS from the design ---------- */
const kind = p => (p?.kinds || []).map(id => KINDS.find(k => k.id === id)).find(Boolean) || KINDS[0];
const shape = k => k.icon ? `<span class="s own" style="--m:url('${esc(store.src({ id: 'design' }, k.icon))}')" aria-hidden="true"></span>` : `<svg class="s" viewBox="0 0 100 100" aria-hidden="true">${k.d}</svg>`;
const cols = k => `--c:${k.c};--k:${k.k}`;
const shapes = () => KINDS.map(k => `<span style="color:var(--d-${k.id})">${shape(k)}</span>`).join('');
const LAYOUTS = { wall: 'Art wall', stack: 'One big piece at a time', frames: 'Storyboard frames, numbered', strip: 'Sideways strip' };

/* ---------- data ---------- */
let site = {}, projects = [], filter = 'all', wallY = 0, lastId = null;
const uid = () => Math.random().toString(36).slice(2, 9);
async function api(method, url, body) {
  const r = await fetch(url, { method, headers: { 'X-Studio': '1' }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Error(j.error || 'The portfolio server did not answer.');
  return j;
}
/* where things are kept: this version talks to the server on the Mac; cloud.js swaps in the link's storage */
const store = {
  hint: 'Saves as you type', saved: 'Saved', help: 'Is the portfolio window still open?', after() {}, panel() {},
  src: (p, file) => `/media/${encodeURIComponent(p.id)}/${encodeURIComponent(file)}`,
  save: id => id === '/site' ? api('PUT', '/api/site', site) : api('PUT', '/api/project/' + id, byId(id)),
  remove: async p => (await api('DELETE', '/api/project/' + p.id)).removed,
  restore: (token, p) => api('POST', '/api/restore/' + token),
  upload: (pid, f, on) => send(pid, f, on)
};
const unsaved = new Set();
const byId = id => projects.find(p => p.id === id);
const current = () => byId(decodeURIComponent(location.hash.slice(1)).replace(/^edit-/, ''));
const all = p => p.sections.flatMap(s => s.pieces);
const cover = p => all(p).find(m => m.id === p.cover) || all(p)[0];
function sortProjects() { const o = site.order || []; const at = p => { const i = o.indexOf(p.id); return i < 0 ? -1 : i; }; projects.sort((a, b) => at(a) - at(b)); }
const shown = () => projects.filter(p => !p.hidden && all(p).length);

const timers = {}, waiting = {};
function flush(id) {
  clearTimeout(timers[id]); delete timers[id];
  const run = () => id === '/site' || byId(id) ? store.save(id) : null;
  if (id !== '/site' && !byId(id)) return Promise.resolve();
  return waiting[id] = (waiting[id] || Promise.resolve()).then(run).then(() => { unsaved.delete(id); status(store.saved); store.after(); }, e => { unsaved.add(id); status('Not saved'); toast(`${e.message || 'That did not save.'} ${store.help}`, { act: 'Try again', fn: () => flush(id) }); });
}
function save(id) { status('Saving'); clearTimeout(timers[id]); timers[id] = setTimeout(() => flush(id), store.wait || 400); }
function status(t) { const e = $('.st'); if (e) e.textContent = t; }
addEventListener('beforeunload', e => { if (canEdit) if (Object.keys(timers).length || busy) { Object.keys(timers).forEach(flush); e.preventDefault(); } });

/* ---------- pieces ---------- */
const src = (p, m, full) => store.src(p, full ? m.file : m.preview || m.file);
const ratio = m => Math.min(4, Math.max(.4, (m.w || 4) / (m.h || 3)));
function pic(p, m, full) {
  const alt = esc(m.caption || p.title);
  return m.kind === 'video'
    ? `<video src="${src(p, m)}" muted loop playsinline preload="metadata" aria-label="${alt}" data-auto ${calm ? 'controls' : ''}></video>`
    : `<img src="${src(p, m, full)}" alt="${alt}" width="${+m.w || 4}" height="${+m.h || 3}" loading="lazy" decoding="async">`;
}
const watcher = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { if (!calm) e.target.play().catch(() => {}); } else e.target.pause();
}), { rootMargin: '120px' });
function wake() { $$('#view img').slice(0, 8).forEach(i => { i.decoding = 'sync'; i.loading = 'eager'; }); watcher.disconnect(); $$('video[data-auto]').forEach(v => { v.muted = true; watcher.observe(v); }); }

/* Rows keep every artwork's own proportions: nothing gets cropped. */
function rows(items, one, filler) {
  const w = $('#view').clientWidth || innerWidth, zoom = { s: 1.35, m: 1, l: .7 }[design().size], want = (w < 620 ? [1.1, 1.9, 1.35] : w < 1000 ? [2.1, 3, 1.7, 2.6] : [2.7, 3.9, 2.2, 4.6, 3.2]).map(x => x * (w < 620 && zoom < 1 ? .85 : zoom));
  const out = []; let row = [], sum = 0;
  const push = () => { out.push(row); row = []; sum = 0; };
  for (const it of items) {
    const r = ratio(it.m), t = want[out.length % want.length];
    if (row.length && Math.abs(sum - t) < Math.abs(sum + r - t)) push();
    row.push(it); sum += r;
  }
  let spare = 0;
  if (row.length) { const t = want[out.length % want.length]; if (w >= 620 && sum < t * .8) spare = t - sum; push(); }
  return out.map((r, i) => `<div class="row">${r.map(one).join('')}${spare && i === out.length - 1 ? filler(spare) : ''}</div>`).join('');
}
const fillTile = k => r => k ? `<div class="tile fill" aria-hidden="true" style="--r:${r};${cols(k)}">${Array(Math.max(2, Math.round(r * 5))).fill(shape(k)).join('')}</div>` : `<div style="flex:${r * 10} 1 0"></div>`;

/* ---------- gallery ---------- */
function wallItems() {
  const ps = shown().filter(p => filter === 'all' || p.kinds?.includes(filter));
  const lists = ps.map(p => { const c = cover(p); return [c, ...all(p).filter(m => m !== c && m.wall)].map(m => ({ p, m })); });
  const out = []; for (let i = 0; lists.some(l => l[i]); i++) lists.forEach(l => l[i] && out.push(l[i]));
  return out;
}
const tile = ({ p, m }) => { const k = kind(p); return `<a class="tile" href="#${esc(p.id)}" data-m="${esc(m.id)}" style="--r:${ratio(m)}">${pic(p, m)}<span class="cap" style="${cols(k)}">${shape(k)}<span dir="auto">${esc(p.title)}</span></span></a>`; };
function wallHTML() {
  const items = wallItems(), k = KINDS.find(k => k.id === filter);
  if (!items.length) return `<div class="empty"><h2>${k ? `Nothing in ${esc(k.name)} yet` : (!canEdit ? 'New work is on its way' : 'Your wall is ready')}</h2>${!canEdit ? '' : '<p>Drop pictures, GIFs, videos or a whole project folder anywhere on this page and they go straight up.</p><a class="btn" href="#studio">Open the studio</a>'}</div>`;
  return rows(items, tile, fillTile(k || kind(items.at(-1).p)));
}
function home() {
  const name = site.name || 'Portfolio', joined = /[\u0590-\u08ff]/.test(name);
  $('#view').innerHTML = `<h1 class="word ${joined ? 'plain' : ''}" ${joined ? 'dir="auto"' : ''} aria-label="${esc(name)}">${joined ? esc(name) : [...name].map(c => `<span aria-hidden="true">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('')}</h1>
  <div class="wall" id="wall">${wallHTML()}</div>
  <footer class="foot" id="about"><div><h2 dir="auto">${esc(site.headline || 'About')}</h2><p dir="auto">${esc(site.about || '')}</p></div>
  <div class="links">${site.email ? `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>` : ''}${(site.links || '').split('\n').map(l => l.trim()).filter(l => /^https?:\/\//.test(l)).map(l => `<a href="${esc(l)}" target="_blank" rel="noopener">${esc(l.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a>`).join('')}</div>
  <div class="marks" aria-hidden="true">${shapes()}</div></footer>`;
  if (!joined) wordmark($('.word'));
  paint(filter); wake();
}
function wordmark(el) {
  const s = $$('span', el), n = s.length;
  const fit = () => { el.style.fontSize = '100px'; const w = s.reduce((a, e) => a + e.getBoundingClientRect().width, 0), cs = getComputedStyle(el);
    if (w) el.style.fontSize = Math.min(innerHeight * .34, 100 * (el.clientWidth - 2 * parseFloat(cs.paddingLeft)) / w * .985) + 'px'; };
  const bend = x => { // letters near the pointer stretch, the rest make room
    const g = s.map((_, i) => Math.exp(-(((i + .5) / n - x) ** 2) / .022)), mean = g.reduce((a, b) => a + b) / n, k = Math.min(75, 45 / Math.max(mean, .01));
    s.forEach((e, i) => e.style.setProperty('--w', Math.max(50, Math.min(150, 100 + (g[i] - mean) * k)).toFixed(0)));
  };
  fit(); document.fonts?.ready.then(() => { if (el.isConnected) { s.forEach(e => e.style.removeProperty('--w')); requestAnimationFrame(() => { s.forEach(e => e.style.transition = 'none'); fit(); s.forEach(e => e.style.transition = ''); if (!calm) bend(.2); }); } });
  if (!calm) { el.onpointermove = e => bend((e.clientX - el.offsetLeft) / el.clientWidth); el.onpointerleave = () => bend(.2); }
}
function paint(id) {
  const k = KINDS.find(k => k.id === id), st = document.documentElement.style;
  document.documentElement.classList.toggle('plain', id === undefined); st.setProperty('--bg', k ? k.c : 'var(--paper)'); st.setProperty('--on', k ? k.k : 'var(--ink)');
}
function dock() {
  const d = $('#dock');
  d.innerHTML = [{ id: 'all', name: 'All', c: 'var(--onpanel)', k: 'var(--panel)', d: '<path d="M0 0H46V46H0ZM54 0H100V46H54ZM0 54H46V100H0ZM54 54H100V100H54Z"/>' }, ...KINDS]
    .map(k => `<button data-k="${k.id}" aria-pressed="${filter === k.id}" style="${cols(k)};--i:${k.id === 'all' ? k.c : `var(--d-${k.id})`}">${shape(k)}<span dir="auto">${k.name === 'Storyboards' && innerWidth < 760 ? 'Boards' : esc(k.name)}</span></button>`).join('');
}
$('#dock').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  morph(() => { filter = b.dataset.k; dock(); bar('home'); $('#wall').innerHTML = wallHTML(); paint(filter); wake(); });
  const top = $('#wall').offsetTop - 12; if (scrollY > top) scrollTo({ top });
};
function morph(fn) {
  if (!document.startViewTransition || calm) return Promise.resolve(fn());
  const t = document.startViewTransition(fn); t.ready.catch(() => {});
  return t.finished.catch(() => {});
}

/* ---------- project ---------- */
const figure = (p, extra = '') => ({ m }) => `<figure class="piece" style="--r:${ratio(m)}"><button class="tile" data-big="${esc(m.id)}" aria-label="View larger${m.caption ? ': ' + esc(m.caption) : ''}" style="--r:${ratio(m)}">${pic(p, m)}</button>${m.kind === 'video' ? '<button class="snd">Sound on</button>' : ''}${m.caption || extra ? `<figcaption dir="auto">${esc(m.caption)}</figcaption>` : ''}</figure>`;
function project(p) {
  const hero = cover(p), secs = p.sections.filter(s => s.pieces.length || s.text), named = secs.filter(s => s.name), k = kind(p);
  const facts = [['Made for', p.for], ['Created', p.when], ['My role', p.role]].filter(f => f[1]);
  const tools = (p.tools || '').split(/[,،]/).map(t => t.trim()).filter(Boolean);
  const list = shown(), nx = list[(list.indexOf(p) + 1) % list.length];
  const lay = s => {
    const items = s.pieces.map(m => ({ m }));
    if (!items.length) return '';
    if (s.layout === 'stack') return `<div class="stack">${items.map(figure(p)).join('')}</div>`;
    if (s.layout === 'frames') return `<div class="frames">${items.map(figure(p, 1)).join('')}</div>`;
    if (s.layout === 'strip') return `<div class="strip" tabindex="0">${items.map(figure(p)).join('')}</div>`;
    return `<div class="wall">${rows(items, figure(p), fillTile())}</div>`;
  };
  const only = secs.length === 1 && secs[0].pieces.length === 1 && !secs[0].text; // a single piece is already the hero
  $('#view').innerHTML = `<div class="head"><h1 dir="auto">${esc(p.title)}</h1></div>
  ${hero ? `<div class="hero"><figure class="piece"><button class="tile" data-big="${esc(hero.id)}" aria-label="View larger" style="--r:${ratio(hero)}">${pic(p, hero, true)}</button>${hero.kind === 'video' ? '<button class="snd">Sound on</button>' : ''}</figure></div>` : ''}
  ${p.what || facts.length || tools.length ? `<div class="facts"><p class="what" dir="auto">${esc(p.what)}</p><dl>${facts.map(([a, b]) => `<div><dt>${a}</dt><dd dir="auto">${esc(b)}</dd></div>`).join('')}${tools.length ? `<div><dt>Tools</dt><dd class="chips">${tools.map(t => `<span>${esc(t)}</span>`).join('')}</dd></div>` : ''}</dl></div>` : '<div style="height:var(--gap)"></div>'}
  ${named.length > 1 ? `<div class="doors">${named.map(s => { const m = s.pieces.find(m => m !== hero) || s.pieces[0]; return `<button data-go="${esc(s.id)}">${m ? pic(p, m) : `<i class="t" dir="auto" style="font-style:normal">${esc(s.text)}</i>`}<span dir="auto">${esc(s.name)}</span></button>`; }).join('')}</div>
  <nav class="jump" aria-label="Sections">${named.map(s => `<button data-go="${esc(s.id)}" dir="auto">${esc(s.name)}</button>`).join('')}</nav>` : ''}
  ${only ? '' : secs.map(s => `<section class="sec" id="sec-${esc(s.id)}">${s.name ? `<h2 dir="auto">${esc(s.name)}</h2>` : ''}${s.text ? `<p class="txt" dir="auto">${esc(s.text)}</p>` : ''}${lay(s)}</section>`).join('')}
  ${nx && nx !== p ? `<a class="next" href="#${esc(nx.id)}" style="${cols(kind(nx))}"><div><span>Next project</span><h2 dir="auto">${esc(nx.title)}</h2>${shape(kind(nx))}</div>${pic(nx, cover(nx))}</a>` : '<div style="height:110px"></div>'}`;
  paint(k.id); wake(); spy();
}
let spyer;
function spy() {
  spyer?.disconnect(); const j = $('.jump'); if (!j) return;
  spyer = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$('button', j).forEach(b => { const on = 'sec-' + b.dataset.go === e.target.id; b.setAttribute('aria-current', on); if (on) j.scrollTo({ left: b.offsetLeft - 60, behavior: calm ? 'auto' : 'smooth' }); });
  }), { rootMargin: '-25% 0px -70% 0px' });
  $$('.sec').forEach(s => spyer.observe(s));
}
/* full view */
let bigP, bigL, bigI;
function openBig(p, id) { bigP = p; bigL = all(p); bigI = Math.max(0, bigL.findIndex(m => m.id === id)); drawBig(); $('#big').showModal(); $$('#view video').forEach(v => v.pause()); }
function drawBig() {
  const m = bigL[bigI];
  $('#big').innerHTML = `<div class="stage">${m.kind === 'video' ? `<video src="${src(bigP, m)}" controls autoplay loop playsinline></video>` : `<img src="${src(bigP, m, true)}" alt="${esc(m.caption || bigP.title)}">`}</div>
  <footer><p dir="auto">${esc(m.caption || '')}</p>${bigL.length > 1 ? '<button data-s="-1">Previous</button><button data-s="1">Next</button>' : ''}<button data-s="0">Close</button></footer>`;
}
const step = n => { bigI = (bigI + n + bigL.length) % bigL.length; drawBig(); };
$('#big').onclick = e => { const b = e.target.closest('[data-s]'); if (b) +b.dataset.s ? step(+b.dataset.s) : $('#big').close(); else if (e.target.className === 'stage') $('#big').close(); };
$('#big').onkeydown = e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
$('#big').onclose = () => { $('#big').innerHTML = ''; wake(); };

/* ---------- studio ---------- */
function studio() {
  const samples = projects.filter(p => p.sample).length;
  $('#view').innerHTML = `<div class="stu"><div class="acts" style="justify-content:space-between"><h1>Studio</h1>${store.design ? '<a class="btn" href="#design">Change the design</a>' : ''}</div>
  <button class="dropper" id="pick"><b>Drop files or a project folder here</b>Loose files become one project. In a folder, each subfolder becomes a section, like Characters or Backgrounds.</button>
  <div class="acts" style="margin-top:12px"><button class="btn go" id="pick2">Choose files</button><button class="btn" id="pickdir">Choose a folder</button><button class="btn" id="blank">Start an empty project</button></div>
  <h2>Projects</h2>${samples ? `<div class="acts" style="margin-bottom:14px"><span class="hint">${samples} sample ${samples > 1 ? 'projects are' : 'project is'} here to show how it works.</span><button class="btn sm" id="nosample">Remove samples</button></div>` : ''}
  <div class="plist">${projects.map((p, i) => { const c = cover(p), k = kind(p); return `<div class="pl" data-id="${esc(p.id)}" style="${cols(k)}"><div class="th">${c ? pic(p, c) : shape(k)}</div><div><b dir="auto">${esc(p.title)}</b><span class="hint">${esc((p.kinds || []).map(x => KINDS.find(k => k.id === x)?.name).filter(Boolean).join(', ') || 'No direction')}, ${all(p).length} ${all(p).length === 1 ? 'piece' : 'pieces'}${p.hidden ? ', hidden' : ''}</span></div>
  <div class="acts"><button class="btn sm" data-a="up" ${i ? '' : 'disabled'} aria-label="Move ${esc(p.title)} earlier">Up</button><button class="btn sm" data-a="down" ${i < projects.length - 1 ? '' : 'disabled'} aria-label="Move ${esc(p.title)} later">Down</button><button class="btn sm" data-a="hide">${p.hidden ? 'Show' : 'Hide'}</button><button class="btn sm" data-a="del">Delete</button><a class="btn sm" href="#edit-${esc(p.id)}">Edit</a></div></div>`; }).join('') || '<p>No projects yet.</p>'}</div>
  <h2>About you</h2><div class="form" id="sitef">
  <label class="f">Name on the site<input id="s-name" data-s="name" value="${esc(site.name)}" dir="auto"></label>
  <label class="f">Email<input id="s-email" type="email" data-s="email" value="${esc(site.email)}"></label>
  <label class="f w">Headline above your bio<input id="s-headline" data-s="headline" value="${esc(site.headline)}" dir="auto"></label>
  <label class="f">Bio<textarea id="s-about" data-s="about" dir="auto">${esc(site.about)}</textarea></label>
  <label class="f">Links, one per line<textarea id="s-links" data-s="links" placeholder="https://instagram.com/yourname">${esc(site.links)}</textarea></label></div><p class="hint st" style="margin-top:10px"></p></div>`;
  paint(); wake(); store.panel();
  $('#pick').onclick = $('#pick2').onclick = () => choose(false, fs => intake(fs));
  $('#pickdir').onclick = () => choose(true, fs => intake(fs));
  $('#blank').onclick = async () => { const p = make('Untitled project'); p.sections.push(section('')); await flush(p.id); location.hash = 'edit-' + p.id; };
  if ($('#nosample')) $('#nosample').onclick = () => drop(projects.filter(p => p.sample), 'Samples removed');
  $('#sitef').oninput = e => { site[e.target.dataset.s] = e.target.value; bar(); save('/site'); };
  $('.plist').onclick = e => {
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    const p = byId(e.target.closest('.pl').dataset.id), i = projects.indexOf(p);
    if (a === 'del') return drop([p], 'Project deleted');
    if (a === 'hide') { p.hidden = !p.hidden; save(p.id); }
    else { projects.splice(i, 1); projects.splice(i + (a === 'up' ? -1 : 1), 0, p); order(); }
    studio();
  };
}
function order() { site.order = projects.map(p => p.id); save('/site'); }
async function drop(list, msg) {
  try {
    const gone = [];
    for (const p of list) { clearTimeout(timers[p.id]); delete timers[p.id]; await waiting[p.id]; gone.push([p, projects.indexOf(p), await store.remove(p)]); }
    projects = projects.filter(p => !list.includes(p)); route(); store.after();
    toast(msg, { act: 'Undo', ms: 9000, fn: async () => { try { for (const [p, i, r] of gone) { await store.restore(r, p); projects.splice(i, 0, p); } order(); route(); } catch (e) { toast(e.message); } } });
  } catch (e) { toast(e.message); }
}
const section = (name, layout = 'wall') => ({ id: uid(), name, text: '', layout, pieces: [] });
const RESERVED = ['studio', 'design', 'about', 'view', 'bar', 'dock', 'toast', 'drop', 'big', 'wall', 'settings', 'sidebar', 'customize', 'upgrade', 'downloads'];
function make(title) {
  let base = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50) || 'project', id = base;
  while (byId(id) || RESERVED.includes(id) || /^(edit|comment)-/.test(id)) id = (/^(edit|comment)-/.test(base) ? 'project' : base) + '-' + uid().slice(0, 4);
  const p = { id, title, kinds: [KINDS.some(k => k.id === filter) ? filter : KINDS[0].id], what: '', for: '', when: new Date().toLocaleDateString('en', { month: 'long', year: 'numeric' }), tools: '', role: '', sections: [] };
  projects.unshift(p); order(); return p;
}
function edit(p) {
  p.kinds = (p.kinds || []).filter(x => KINDS.some(k => k.id === x)); if (!p.kinds.length) p.kinds = [KINDS[0].id];
  const y = scrollY, seg = s => `<div class="esec" data-sec="${s.id}"><div class="top">
    <label class="f">Section name<input id="n-${s.id}" data-f="name" value="${esc(s.name)}" placeholder="Characters, Backgrounds, Story" dir="auto"></label>
    <label class="f">How it's shown<select id="l-${s.id}" data-f="layout">${Object.entries(LAYOUTS).map(([v, t]) => `<option value="${v}" ${s.layout === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
    <label class="f">Text<textarea id="t-${s.id}" data-f="text" placeholder="Optional. Tell the story, or explain what this part is." dir="auto">${esc(s.text)}</textarea></label>
    <div class="pcs">${s.pieces.map(m => `<div class="pc" draggable="true" data-m="${esc(m.id)}"><div class="m">${pic(p, m)}</div><div class="in">
      <input id="c-${esc(m.id)}" data-f="caption" aria-label="Caption" placeholder="Caption" value="${esc(m.caption)}" dir="auto">
      <label class="ck"><input type="checkbox" id="w-${esc(m.id)}" data-f="wall" ${m.wall ? 'checked' : ''}>Show on the front wall</label>
      ${p.sections.length > 1 ? `<select id="v-${esc(m.id)}" data-f="move" aria-label="Section">${p.sections.map((x, i) => `<option value="${x.id}" ${x === s ? 'selected' : ''}>${esc(x.name || 'Section ' + (i + 1))}</option>`).join('')}</select>` : ''}
      <div class="acts"><button class="btn sm" data-a="cover" ${cover(p) === m ? 'disabled' : ''}>${cover(p) === m ? 'Cover' : 'Make cover'}</button><button class="btn sm" data-a="left" aria-label="Move earlier">←</button><button class="btn sm" data-a="right" aria-label="Move later">→</button><button class="btn sm" data-a="rm">Remove</button></div></div></div>`).join('')}</div>
    <button class="dropper s2" data-a="add">Drop files here, or click to choose</button>
    <div class="acts"><button class="btn sm" data-a="sup">Move section up</button><button class="btn sm" data-a="sdown">Move section down</button><button class="btn sm" data-a="sdel">Delete section</button></div></div>`;
  $('#view').innerHTML = `<div class="stu"><div class="bar2"><a class="btn" href="#studio">All projects</a><span class="st" style="padding-left:8px">${store.hint}</span><a class="btn go" href="#${esc(p.id)}">View project</a></div>
  <div class="form" id="pf"><label class="f w">Title<input class="ttl" id="p-title" data-f="title" value="${esc(p.title)}" dir="auto"></label>
  <fieldset class="w"><legend>Directions</legend><div class="kinds">${KINDS.map(k => `<label style="${cols(k)}"><input type="checkbox" id="k-${k.id}" value="${k.id}" ${p.kinds.includes(k.id) ? 'checked' : ''}>${shape(k)}${esc(k.name)}</label>`).join('')}</div><p class="hint" style="margin-top:8px">The first one you pick sets the project's colour.</p></fieldset>
  <label class="f w">What is it?<textarea id="p-what" data-f="what" dir="auto">${esc(p.what)}</textarea></label>
  <label class="f">Made for<input id="p-for" data-f="for" value="${esc(p.for)}" placeholder="Client, class or personal" dir="auto"></label>
  <label class="f">Created<input id="p-when" data-f="when" value="${esc(p.when)}" dir="auto"></label>
  <label class="f">Tools, separated by commas<input id="p-tools" data-f="tools" value="${esc(p.tools)}" placeholder="Photoshop, Blender" dir="auto"></label>
  <label class="f">Your role<input id="p-role" data-f="role" value="${esc(p.role)}" dir="auto"></label></div>
  <h2>Sections</h2><div id="secs">${p.sections.map(seg).join('')}</div><div class="acts">${['', 'Story', 'Concept art', 'Characters', 'Backgrounds'].filter(n => !n || !p.sections.some(s => s.name === n)).map(n => `<button class="btn" data-new="${n}">${n ? 'Add ' + n : 'Add a section'}</button>`).join('')}</div></div>`;
  paint(); wake(); scrollTo(0, y);
  const redo = () => { save(p.id); edit(p); };
  $('#pf').oninput = e => {
    if (e.target.type === 'checkbox') { const v = e.target.value; if (e.target.checked) p.kinds.push(v); else if (p.kinds.length > 1) p.kinds = p.kinds.filter(x => x !== v); else e.target.checked = true; }
    else p[e.target.dataset.f] = e.target.value;
    save(p.id);
  };
  $$('[data-new]').forEach(b => b.onclick = () => { const s = section(b.dataset.new); p.sections.push(s); redo(); $('#n-' + s.id).focus(); });
  const box = $('#secs'), find = t => { const s = p.sections.find(s => s.id === t.closest('.esec')?.dataset.sec), id = t.closest('.pc')?.dataset.m; return { s, m: s?.pieces.find(m => m.id === id) }; };
  box.oninput = e => {
    const f = e.target.dataset.f, { s, m } = find(e.target); if (!f) return;
    if (f === 'move') { s.pieces.splice(s.pieces.indexOf(m), 1); p.sections.find(x => x.id === e.target.value).pieces.push(m); return redo(); }
    (m || s)[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; save(p.id);
  };
  const shift = (a, x, n) => { const i = a.indexOf(x), j = i + n; if (j < 0 || j >= a.length) return; a.splice(i, 1); a.splice(j, 0, x); redo(); };
  box.onclick = e => {
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; const { s, m } = find(e.target);
    if (a === 'add') return choose(false, fs => intake(fs, p, s));
    if (a === 'cover') { p.cover = m.id; redo(); }
    if (a === 'left') shift(s.pieces, m, -1); if (a === 'right') shift(s.pieces, m, 1);
    if (a === 'sup') shift(p.sections, s, -1); if (a === 'sdown') shift(p.sections, s, 1);
    if (a === 'rm') { const i = s.pieces.indexOf(m); s.pieces.splice(i, 1); redo(); toast('Piece removed', { act: 'Undo', ms: 9000, fn: () => { s.pieces.splice(i, 0, m); save(p.id); route(); } }); }
    if (a === 'sdel') { const i = p.sections.indexOf(s); p.sections.splice(i, 1); redo(); toast('Section deleted', { act: 'Undo', ms: 9000, fn: () => { p.sections.splice(i, 0, s); save(p.id); route(); } }); }
  };
  // drag pieces to reorder or move between sections
  let held;
  box.ondragstart = e => { const c = e.target.closest?.('.pc'); if (!c || e.target.matches('input')) return; held = find(c); c.classList.add('lift'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', held.m.id); };
  box.ondragend = () => { held = null; $$('.lift,.tgt', box).forEach(x => x.classList.remove('lift', 'tgt')); };
  box.ondragover = e => { if (!held) return; e.preventDefault(); $$('.tgt', box).forEach(x => x.classList.remove('tgt')); e.target.closest('.pc')?.classList.add('tgt'); };
  box.ondrop = e => {
    if (!held) return; e.preventDefault(); const to = find(e.target); if (!to.s || to.m === held.m) return;
    const { s, m } = held, forward = s === to.s && to.m && s.pieces.indexOf(m) < s.pieces.indexOf(to.m);
    s.pieces.splice(s.pieces.indexOf(m), 1);
    to.m ? to.s.pieces.splice(to.s.pieces.indexOf(to.m) + (forward ? 1 : 0), 0, m) : to.s.pieces.push(m); redo();
  };
}

/* ---------- uploading ---------- */
let busy = false;
const SHOW = /\.(png|jpe?g|gif|webp|avif|svg|heic|heif|tiff?|psd|bmp|tga|jp2|exr|mp4|m4v|mov|webm|avi|mpe?g|3gp|pdf)$/i;
function choose(dir, fn) {
  const i = document.createElement('input'); i.type = 'file'; i.multiple = true; if (dir) i.webkitdirectory = true;
  i.onchange = () => fn([...i.files].map(f => ({ f, path: f.webkitRelativePath || f.name }))); i.click();
}
async function walk(entry, base = '') {
  if (entry.isFile) return [{ f: await new Promise((y, n) => entry.file(y, n)), path: base + entry.name }];
  const r = entry.createReader(), out = [];
  for (;;) { const b = await new Promise((y, n) => r.readEntries(y, n)); if (!b.length) break; for (const e of b) out.push(...await walk(e, base + entry.name + '/')); }
  return out;
}
const send = (pid, f, on) => new Promise((y, n) => {
  const x = new XMLHttpRequest(); x.open('POST', `/api/upload/${pid}?name=${encodeURIComponent(f.name)}`); x.setRequestHeader('X-Studio', '1');
  x.upload.onprogress = e => on(e.loaded / (e.total || 1)); x.onerror = () => n(Error('The upload was interrupted.'));
  x.onload = () => { let j = {}; try { j = JSON.parse(x.responseText); } catch {} x.status < 300 ? y(j.pieces) : n(Error(j.error || 'The upload failed.')); }; x.send(f);
});
const measure = (p, m) => new Promise(y => {
  const done = (w, h) => { clearTimeout(t); m.w = w || 1600; m.h = h || 1000; y(m); }, t = setTimeout(done, 15000);
  if (m.kind === 'video') { const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true; v.onloadedmetadata = () => done(v.videoWidth, v.videoHeight); v.onerror = () => done(); v.src = src(p, m); }
  else { const i = new Image(); i.onload = () => done(i.naturalWidth, i.naturalHeight); i.onerror = () => done(); i.src = src(p, m); }
});
const nice = s => s.replace(/\.\w+$/, '').replace(/[_-]+/g, ' ').replace(/^\s*\d+[.)\s]+(?=\S)/, '').trim();
const rank = n => { const i = [/story(?!board)|قص/i, /concept/i, /character|شخص/i, /background|environment|خلف/i].findIndex(r => r.test(n)); return i < 0 ? 9 : i; };
async function intake(files, p, sec) {
  files = files.filter(x => !/(^|\/)\./.test(x.path));
  const texts = files.filter(x => /\.(txt|md)$/i.test(x.path)), good = files.filter(x => SHOW.test(x.path)), odd = files.length - texts.length - good.length;
  if (!good.length && !texts.length) return toast(files.length ? 'None of those files can be shown. Use images, GIFs, videos or PDFs.' : 'That folder is empty.');
  if (busy) return toast('Wait for the current upload to finish first.');
  busy = true; const bad = [], sort = (a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }); good.sort(sort); texts.sort(sort);
  const made = {}; let last = p, n = 0;
  const home = path => { // which project and section a file belongs to
    const d = path.split('/').slice(0, -1); let q = p, s = sec;
    if (!q) { const key = d[0] || ''; q = made[key] ||= make(nice(key) || nice(files[0].f.name) || 'Untitled project'); last = q; }
    if (!s) { const nm = nice(d[p && d.length ? 0 : 1] || ''); s = q.sections.find(x => x.name === nm) || (!nm && p && q.sections[0]);
      if (!s) { s = section(nm, /board|frame/i.test(nm + q.title) ? 'frames' : 'wall'); q.sections.push(s); if (!p) q.sections.sort((a, b) => (a.name ? 1 : 0) - (b.name ? 1 : 0) || rank(a.name) - rank(b.name)); } }
    return [q, s];
  };
  for (const { f, path } of texts) { const [, s] = home(path); s.text = [s.text, (await f.text()).trim()].filter(Boolean).join('\n\n'); }
  for (const { f, path } of good) {
    const [q, s] = home(path);
    const tell = v => toast(v >= 1 ? `Preparing ${f.name}` : `Adding ${n + 1} of ${good.length}`, { bar: (n + Math.min(v, .95)) / good.length }); tell(0);
    try { for (const r of await store.upload(q.id, f, tell)) { const m = { id: uid(), caption: '', wall: all(q).length < 4, ...r }; await measure(q, m); s.pieces.push(m); } save(q.id); }
    catch (e) { bad.push(`${f.name}: ${e.message}`); }
    n++;
  }
  const list = p ? [p] : Object.values(made); for (const q of list) await flush(q.id);
  busy = false;
  const count = good.length - bad.length;
  toast(bad.length ? `${count} added, ${bad.length} not. ${bad[0]}` : `${count} ${count === 1 ? 'file' : 'files'} added${odd ? `, ${odd} skipped because they can't be shown` : ''}`, { ms: bad.length ? 12000 : 4000 });
  const to = p ? 'edit-' + p.id : list.length > 1 ? 'studio' : 'edit-' + last.id;
  if (location.hash === '#' + to) route(); else location.hash = to;
}
let depth = 0; const isFiles = e => canEdit && [...(e.dataTransfer?.types || [])].includes('Files');
addEventListener('dragenter', e => { if (!isFiles(e)) return; e.preventDefault(); if (!depth++ && !location.hash.startsWith('#edit-')) { const p = current(); $('#drop p').textContent = p ? `Add to ${p.title}` : 'Drop to make a new project'; $('#drop').hidden = false; } });
addEventListener('dragover', e => { if (!isFiles(e)) return; e.preventDefault(); $$('.over').forEach(x => x.classList.remove('over')); e.target.closest?.('.esec')?.classList.add('over'); });
addEventListener('dragleave', e => { if (isFiles(e) && --depth <= 0) { depth = 0; $('#drop').hidden = true; } });
addEventListener('drop', async e => {
  if (!isFiles(e)) return; e.preventDefault(); depth = 0; $('#drop').hidden = true; $$('.over').forEach(x => x.classList.remove('over'));
  const p = current(), s = p?.sections.find(s => s.id === e.target.closest?.('.esec')?.dataset.sec);
  const ents = [...e.dataTransfer.items].map(i => i.webkitGetAsEntry?.()).filter(Boolean), plain = [...e.dataTransfer.files].map(f => ({ f, path: f.name }));
  try { const fs = ents.length ? (await Promise.all(ents.map(x => walk(x)))).flat() : plain; intake(fs, p, s); } catch { toast('Those files could not be read. Try choosing them instead.'); }
});

/* ---------- shell ---------- */
let tt;
function toast(msg, { act, fn, bar, ms = 5000 } = {}) {
  const t = $('#toast'); clearTimeout(tt); t.hidden = false;
  t.innerHTML = `<span>${esc(msg)}</span>${bar != null ? `<progress max="1" value="${bar}"></progress>` : ''}${act ? `<button>${esc(act)}</button>` : ''}`;
  if (act) $('button', t).onclick = () => { t.hidden = true; fn(); };
  if (bar == null) tt = setTimeout(() => t.hidden = true, ms);
}
function bar(where) {
  const p = where === 'project' && current();
  if (where) $('#bar').dataset.w = where; const w = $('#bar').dataset.w;
  document.title = p ? `${p.title}, ${site.name || 'Portfolio'}` : site.name || 'Portfolio';
  const flat = w === 'project' || (w === 'home' && filter !== 'all'); // on a coloured page the mark takes the text colour
  $('#bar').innerHTML = `<a class="mark" href="#" aria-label="Home">${design().logo ? `<img class="logo" src="${esc(store.src({ id: 'design' }, design().logo))}" alt="">` : KINDS.map(k => `<span style="color:${flat ? 'inherit' : w === 'studio' ? k.c : `var(--p-${k.id})`}">${shape(k)}</span>`).join('')}${w === 'home' ? '' : `<b dir="auto">${esc(site.name || 'Portfolio')}</b>`}</a>${w === 'home' ? '<button id="toabout">About</button>' : '<a href="#">Work</a>'}${extra()}${!canEdit ? '' : p ? `<a href="#edit-${esc(p.id)}">Edit</a>` : w === 'studio' ? '' : '<a href="#studio">Studio</a>'}`;
  if ($('#toabout')) $('#toabout').onclick = () => $('#about').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
}
function route() {
  look();
  const h = decodeURIComponent(location.hash.slice(1)), e = canEdit && h.startsWith('edit-') && byId(h.slice(5)), p = byId(h);
  const w = canEdit && h === 'studio' ? 'studio' : e ? 'studio' : p ? 'project' : 'home';
  if (store.design) { designing = canEdit && (h === 'design' || (designing && w !== 'studio')); panel(); } // the panel stays open while you look around
  $('#dock').hidden = w !== 'home'; bar(w);
  if (canEdit && h === 'studio') studio(); else if (e) edit(e); else if (p) project(p); else { dock(); home(); }
  return w;
}
let clicked = null, prev = location.hash;
document.addEventListener('click', e => {
  const t = e.target.closest('#wall .tile'); if (t) { clicked = t; }
  const g = e.target.closest('[data-go]'); if (g) return $('#sec-' + g.dataset.go)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  const s = e.target.closest('.snd'); if (s) { const v = $('video', s.parentNode), on = v.muted; $$('video').forEach(x => x.muted = true); $$('.snd').forEach(x => x.textContent = 'Sound on'); v.muted = !on; if (on) { s.textContent = 'Sound off'; v.play().catch(() => {}); } return; }
  const b = e.target.closest('[data-big]'); if (b) openBig(current(), b.dataset.big);
});
history.scrollRestoration = 'manual';
addEventListener('scroll', () => { if ($('#wall') && location.hash === prev) wallY = scrollY; }, { passive: true });
addEventListener('hashchange', () => {
  const from = prev, y = wallY; prev = location.hash; if ($('#big').open) $('#big').close();
  if (clicked) clicked.style.viewTransitionName = 'hero';
  morph(() => {
    const w = route(); let t = null;
    if (w === 'home') { const back = byId(decodeURIComponent(from.slice(1))); scrollTo(0, back ? y : 0); wallY = scrollY; t = back && $$('#wall .tile').find(a => a.dataset.m === lastId && a.getAttribute('href') === from); }
    else { scrollTo(0, 0); if (w === 'project') { t = $('.hero .tile'); if (clicked) lastId = clicked.dataset.m; } }
    clicked = null; if (t) t.style.viewTransitionName = 'hero';
  }).then(() => $$('[style*="view-transition-name"]').forEach(x => x.style.viewTransitionName = ''));
});
let lastW = innerWidth, rt;
addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (innerWidth === lastW) return; lastW = innerWidth; const h = location.hash; if (h === '#studio' || h.startsWith('#edit-')) return; const y = scrollY; route(); scrollTo(0, y); }, 180); });

(async () => {
  try { await null; // let cloud.js finish setting up first
    const d = VIEW || await api('GET', '/api/library'); site = d.site; projects = d.projects.map(p => ({ kinds: ['art'], title: p.id, ...p, sections: (p.sections || []).map(s => ({ ...s, pieces: s.pieces || [] })) })); sortProjects(); route(); }
  catch (e) { $('#view').innerHTML = `<div class="empty"><h2>The portfolio isn't running</h2><p>Open the file called Open Portfolio, then reload this page.</p></div>`; }
})();

/* ---------- the Design panel: opens beside the real wall, so every change shows at once ---------- */
const LOOKS = [
  ['Original', { paper: '#ffffff', ink: '#1f0a22', panel: '#1f0a22', font: 'anybody', body: 'instrument' }, ['#ff5a36', '#2f4bff', '#ffd02e', '#ff9ecb', '#2fd0bd']],
  ['Night', { paper: '#0d0d12', ink: '#f4f2ff', panel: '#282733', font: 'unbounded', body: 'figtree' }, ['#ff6b4a', '#7a8bff', '#ffe066', '#ff8fcf', '#4fe3c8']],
  ['Gallery', { paper: '#f1f1f1', ink: '#111111', panel: '#111111', font: 'archivo', body: 'instrument' }, ['#111111', '#e3170a', '#b9b9b9', '#ffffff', '#6f6f6f']],
  ['Poster', { paper: '#ffe14d', ink: '#16130a', panel: '#16130a', font: 'dela', body: 'grotesk' }, ['#ff4f2e', '#1d4ed8', '#ffffff', '#ff8ad1', '#12b886']],
  ['Garden', { paper: '#e2efe0', ink: '#10281c', panel: '#10281c', font: 'bricolage', body: 'dmsans' }, ['#f26b3a', '#1f6f4a', '#f2c230', '#e79ac0', '#6cc0e5']],
  ['Deep blue', { paper: '#11225a', ink: '#eef3ff', panel: '#0a1538', font: 'syne', body: 'dmsans' }, ['#ff7a59', '#9db4ff', '#ffd84d', '#ffb3d9', '#5fe0d0']]
];
let designing = false;
const LAY = { size: ['Picture size', { s: 'Small', m: 'Medium', l: 'Large' }], gap: ['Space between pictures', { none: 'None', s: 'Thin', m: 'Medium', l: 'Wide' }], round: ['Corners', { none: 'Square', s: 'Soft', l: 'Round' }], menu: ['Menu, on computers', { bottom: 'Bottom', top: 'Top' }] };
function panel() {
  let el = $('#dz'); document.body.classList.toggle('designing', designing);
  if (!designing) { el?.remove(); return; } if (el) return; // it stays put while the wall redraws
  el = document.createElement('aside'); el.id = 'dz'; el.setAttribute('aria-label', 'Design'); document.body.append(el);
  let openIcon = null; const openSet = new Set(['Ready-made looks', 'Colours']);
  const d = () => site.design = design();
  let frame; const show = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { const y = scrollY; route(); scrollTo(0, y); }); };
  const paintOnly = () => look(); // colours are variables, so nothing needs redrawing while you drag
  const keep = () => { save('/site'); };
  const undoable = (msg, fn) => { const was = site.design ? JSON.stringify(site.design) : null; fn(); keep(); show(); draw(); toast(msg, { act: 'Undo', ms: 9000, fn: () => { if (was) site.design = JSON.parse(was); else delete site.design; keep(); show(); draw(); } }); };
  const group = (t, body) => `<details ${openSet.has(t) ? 'open' : ''} data-t="${t}"><summary>${t}</summary><div class="in">${body}</div></details>`;
  const colour = (k, t, v) => `<label class="co"><input type="color" data-c="${k}" value="${v}"><span>${t}</span></label>`;
  const warn = o => [contrast(o.paper, o.ink) < 4.5 && 'The text is hard to read on that background. Make one lighter or darker.', new Set(o.kinds.map(k => k.c)).size < o.kinds.length && 'Two directions share a colour, so they will look alike.'].filter(Boolean).join(' ');
  function draw() {
    const o = design(), y = el.querySelector('.body')?.scrollTop || 0, used = id => projects.filter(p => p.kinds?.includes(id)).length;
    el.innerHTML = `<div class="top"><h2>Design</h2><a class="btn go" href="#studio">Done</a></div><div class="body">
    ${group('Ready-made looks', `<div class="looks">${LOOKS.map(([n, l, c], i) => `<button data-look="${i}" style="background:${l.paper};color:${l.ink};font-family:'${FONTS[l.font][0]}'"><span>${n}</span><i>${c.map(x => `<b style="background:${x}"></b>`).join('')}</i></button>`).join('')}</div><p class="hint">These change colours and fonts. Your direction names and icons stay.</p>`)}
    ${group('Colours', `<div class="cos">${colour('paper', 'Background', o.paper)}${colour('ink', 'Text', o.ink)}${colour('panel', 'Menu and footer', o.panel)}</div><p class="warn" role="status">${warn(o)}</p>`)}
    ${group('Lettering', `<p class="lb">Big lettering</p><div class="fonts">${Object.entries(FONTS).map(([k, f]) => `<button data-font="${k}" aria-pressed="${o.font === k}"><b style="font-family:'${f[0]}'" dir="auto">${esc((site.name || 'Portfolio').split(' ')[0])}</b><small>${f[2]}</small></button>`).join('')}</div>
      <p class="lb">Reading text</p><div class="fonts">${Object.entries(BODY).map(([k, f]) => `<button data-body="${k}" aria-pressed="${o.body === k}"><span style="font-family:'${f[0]}'">${f[0]}</span></button>`).join('')}</div>`)}
    ${group('Directions and icons', o.kinds.map((k, i) => `<div class="dir" data-id="${k.id}"><div class="l"><button class="ic" data-a="icon" aria-expanded="${openIcon === k.id}" aria-label="Change the icon for ${esc(k.name)}" style="background:var(--k-${k.id});color:var(--t-${k.id})">${shape(KINDS.find(x => x.id === k.id) || { ...k, d: SHAPES[k.s] })}</button><input data-name value="${esc(k.name)}" aria-label="Name" maxlength="40" dir="auto"><input type="color" data-kc value="${k.c}" aria-label="Colour for ${esc(k.name)}"></div>
      ${openIcon === k.id ? `<div class="icons">${Object.entries(SHAPES).map(([n, s]) => `<button data-shape="${n}" aria-label="${n}" aria-pressed="${!k.icon && k.s === n}">${shape({ d: s })}</button>`).join('')}</div><button class="btn sm" data-a="own">Use my own icon</button><p class="hint">A simple, dark drawing on a plain or see-through background works best. It takes the direction's colour.</p>` : ''}
      <div class="l2"><span class="hint">${used(k.id)} ${used(k.id) === 1 ? 'project' : 'projects'}</span><button data-a="up" ${i ? '' : 'disabled'} aria-label="Move ${esc(k.name)} earlier">Up</button><button data-a="down" ${i < o.kinds.length - 1 ? '' : 'disabled'} aria-label="Move ${esc(k.name)} later">Down</button><button data-a="del" ${o.kinds.length > 1 ? '' : 'disabled'} aria-label="Remove ${esc(k.name)}">Remove</button></div></div>`).join('') +
      `<div class="acts">${o.kinds.length < 10 ? `${o.kinds.some(k => /photo/i.test(k.name)) ? '' : '<button class="btn sm" data-add="Photography">Add Photography</button>'}<button class="btn sm" data-add="">Add a direction</button>` : '<p class="hint">Ten is the most that fits.</p>'}</div>`)}
    ${group('Layout', Object.entries(LAY).map(([k, [t, os]]) => `<fieldset class="seg"><legend>${t}</legend>${Object.entries(os).map(([v, n]) => `<button data-lay="${k}" data-v="${v}" aria-pressed="${o[k] === v}">${n}</button>`).join('')}</fieldset>`).join(''))}
    ${group('Logo', `<p class="hint">Your logo takes the place of the small shapes in the corner.</p><div class="acts">${o.logo ? `<img src="${esc(store.src({ id: 'design' }, o.logo))}" alt="Your logo">` : ''}<button class="btn sm" data-a="logo">${o.logo ? 'Change it' : 'Add my logo'}</button>${o.logo ? '<button class="btn sm" data-a="nologo">Remove it</button>' : ''}</div>`)}
    <div class="acts end"><button class="btn sm" data-a="reset">Back to the original design</button></div></div>`;
    el.querySelector('.body').scrollTop = y;
    $$('details', el).forEach(x => x.ontoggle = () => x.open ? openSet.add(x.dataset.t) : openSet.delete(x.dataset.t));
  }
  const pickFile = fn => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = async () => { if (!i.files[0]) return; try { await fn(i.files[0]); } catch (e) { toast(e.message || 'That picture could not be used.', { ms: 9000 }); } }; i.click(); };
  async function bitmap(f, max) {
    const u = URL.createObjectURL(f), im = new Image(); im.src = u; try { await im.decode(); } catch { throw Error('That picture could not be opened. Try a PNG, SVG or JPG.'); }
    const w = im.naturalWidth || max, h = im.naturalHeight || max, k = max / Math.max(w, h), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); return c;
  }
  const upload = async (c, name) => { const b = await new Promise(y => c.toBlob(y, 'image/png')); return (await store.upload('design', new File([b], name + '.png', { type: 'image/png' }), () => {}))[0].file; };
  /* an icon becomes a stencil: see-through stays see-through, and on a solid picture the background colour drops out */
  function stencil(c) {
    const x = c.getContext('2d'), im = x.getImageData(0, 0, c.width, c.height), a = im.data, n = a.length; let clear = 0; for (let i = 3; i < n; i += 4) if (a[i] < 128) clear++;
    if (clear < n / 4 * .03) { const at = (i) => a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11, w = c.width * 4, bg = [0, w - 4, n - w, n - 4].map(at).sort((p, q) => p - q)[1]; let far = 1; for (let i = 0; i < n; i += 4) far = Math.max(far, Math.abs(at(i) - bg)); if (far < 40) throw Error('That picture has no clear shape. Try one with more contrast.'); for (let i = 0; i < n; i += 4) a[i + 3] = Math.min(255, Math.abs(at(i) - bg) / far * 330 | 0); }
    let l = c.width, t = c.height, r = 0, b = 0; for (let i = 3; i < n; i += 4) if (a[i] > 40) { const p = i >> 2, px = p % c.width, py = p / c.width | 0; l = Math.min(l, px); r = Math.max(r, px); t = Math.min(t, py); b = Math.max(b, py); }
    if (r <= l || b <= t) throw Error('That picture looks empty.'); x.putImageData(im, 0, 0); const o = document.createElement('canvas'), s = Math.max(r - l, b - t) + 1; o.width = o.height = s; o.getContext('2d').drawImage(c, l, t, r - l + 1, b - t + 1, (s - (r - l + 1)) / 2, (s - (b - t + 1)) / 2, r - l + 1, b - t + 1); return o;
  }
  el.oninput = e => {
    const t = e.target, id = t.closest('.dir')?.dataset.id;
    if (t.dataset.c) { d()[t.dataset.c] = t.value; paintOnly(); }
    else if (t.matches('[data-kc]')) { d().kinds.find(k => k.id === id).c = t.value; paintOnly(); }
    else if (t.matches('[data-name]')) { d().kinds.find(k => k.id === id).name = t.value; show(); }
    else return;
    $('.warn', el).textContent = warn(design()); keep();
  };
  el.onchange = e => { if (e.target.type === 'color') show(); };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const s = b.dataset, id = b.closest('.dir')?.dataset.id, again = () => { keep(); show(); draw(); };
    if (s.look) { const [n, l, c] = LOOKS[s.look]; return undoable(`Now trying ${n}`, () => { const o = d(); Object.assign(o, l); o.kinds.forEach((k, i) => k.c = c[i % c.length]); }); }
    if (s.font) { d().font = s.font; return again(); } if (s.body) { d().body = s.body; return again(); }
    if (s.lay) { d()[s.lay] = s.v; return again(); }
    if (s.shape) { const k = d().kinds.find(k => k.id === id); k.s = s.shape; delete k.icon; return again(); }
    if ('add' in s) { const o = d(), c = ['#8b5cf6', '#00a37a', '#ff7a00', '#0098d9', '#d6204e'].find(c => !o.kinds.some(k => k.c === c)) || '#888888', k = { id: 'k' + uid(), name: s.add || 'New direction', c, s: s.add ? 'camera' : 'circle' }; o.kinds.push(k); again(); const n = $(`.dir[data-id="${k.id}"] [data-name]`, el); n.scrollIntoView({ block: 'center' }); n.focus(); n.select(); return; }
    if (s.a === 'icon') { openIcon = openIcon === id ? null : id; return draw(); }
    if (s.a === 'up' || s.a === 'down') { const ks = d().kinds, i = ks.findIndex(k => k.id === id), [k] = ks.splice(i, 1); ks.splice(i + (s.a === 'up' ? -1 : 1), 0, k); return again(); }
    if (s.a === 'del') { const k = design().kinds.find(k => k.id === id), n = projects.filter(p => p.kinds?.includes(id)).length; return undoable(`${k.name} removed.${n ? ` Its ${n === 1 ? 'project stays' : n + ' projects stay'} on the wall.` : ''}`, () => { const o = d(); o.kinds = o.kinds.filter(k => k.id !== id); }); }
    if (s.a === 'own') return pickFile(async f => { const file = await upload(stencil(await bitmap(f, 256)), 'icon'); d().kinds.find(k => k.id === id).icon = file; again(); });
    if (s.a === 'logo') return pickFile(async f => { const file = await upload(await bitmap(f, 480), 'logo'); d().logo = file; again(); });
    if (s.a === 'nologo') return undoable('Logo removed', () => { d().logo = ''; });
    if (s.a === 'reset') return undoable('Back to the original design', () => { delete site.design; });
  };
  if (!$('#dzfonts')) { const l = document.createElement('link'); l.id = 'dzfonts'; l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?${[...Object.values(FONTS), ...Object.values(BODY)].map(f => 'family=' + f[1]).join('&')}&display=swap`; document.head.append(l); }
  draw();
}
store.design = true;

/* ---------- uploads: everything is turned into something every browser can show ---------- */
function converter(put, CAP) {
  const MB = 1048576;
  /* outside converters only run if they are exactly the files these fingerprints were taken from */
  const SAFE = {
    'https://cdn.jsdelivr.net/npm/ag-psd@28.0.0/dist/bundle.js': 'sha384-z6FvViixmaZMKf1kz1uPfprNTbsrYpXIvHTEAxRB2P3p4ah9ESdbprziOy12tWAO',
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js': 'sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e',
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js': 'sha384-SnzOobpRMLXZ52iJvZm/C0fYw0OQemTXzTjIsdsfMcrCtCEe9qgzxTd3RSklO5x2',
    'https://cdn.jsdelivr.net/npm/mediabunny@1.25.0/dist/bundles/mediabunny.min.mjs': 'sha384-R0uR609u899FsARcNl5p+amtRAYe0O9v2HpWTX10dL+mKoePvlELAN7N79dDMg/4'
  };
  const mod = async u => mod[u] ||= await import(URL.createObjectURL(new Blob([await (await fetch(u, { integrity: SAFE[u] })).text()], { type: 'text/javascript' })));
  const stem = f => f.name.replace(/\.\w+$/, ''), ext = f => (/\.(\w+)$/.exec(f.name)?.[1] || '').toLowerCase();
  const TYPES = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm' };
  const lib = u => lib[u] ||= new Promise((y, n) => { const s = document.createElement('script'); s.src = u; s.crossOrigin = 'anonymous'; s.integrity = SAFE[u]; s.onload = y; s.onerror = () => { delete lib[u]; n(Error('The converter could not load. Check your connection.')); }; document.head.append(s); });
  async function decode(f) {
    if (ext(f) === 'psd') {
      await lib('https://cdn.jsdelivr.net/npm/ag-psd@28.0.0/dist/bundle.js');
      const c = agPsd.readPsd(await f.arrayBuffer(), { skipLayerImageData: true, skipThumbnail: true }).canvas;
      if (!c) throw Error('Save the PSD with Maximize Compatibility on, or export a PNG.'); return c;
    }
    try { return await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch {}
    const i = new Image(), u = URL.createObjectURL(f); i.src = u;
    try { await i.decode(); return i; } catch { throw Error(`This browser can't open ${ext(f).toUpperCase()} files. Try Safari, or export a PNG or JPG.`); } finally { setTimeout(() => URL.revokeObjectURL(u), 5000); }
  }
  function draw(im, max) {
    const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, k = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); return c;
  }
  const clear = im => { const c = draw(im, 64), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return true; return false; };
  const blob = (c, type, q) => new Promise((y, n) => c.toBlob(b => b ? y(b) : n(Error('That picture is too large to convert.')), type, q));
  async function still(im, keep, type) { // full view, plus a lighter copy so the wall stays smooth
    const see = clear(im), out = see ? 'image/png' : 'image/jpeg', m = { kind: 'image' }; let full = keep;
    if (!full) { full = await blob(draw(im, 5000), out, .92); if (full.size > CAP) full = await blob(draw(im, 2600), out, .88); type = out; }
    m.file = await put(full, type);
    if (Math.max(im.naturalWidth || im.width, im.naturalHeight || im.height) > 2000 || full.size > 1.5 * MB) { const b = await blob(draw(im, 1800), out, .84); if (b.size < full.size) m.preview = await put(b, out); }
    return m;
  }
  async function pdf(f, on) {
    const at = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/'; await lib(at + 'pdf.min.js'); await lib(at + 'pdf.worker.min.js');
    let d; try { d = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise; } catch { throw Error('That PDF could not be read.'); }
    const out = [];
    for (let i = 1; i <= Math.min(d.numPages, 200); i++) {
      const pg = await d.getPage(i), v = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: 2000 / Math.max(v.width, v.height) }), c = document.createElement('canvas');
      c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      out.push({ kind: 'image', file: await put(await blob(c, 'image/jpeg', .9), 'image/jpeg') }); on(i / d.numPages * .94);
    }
    return out;
  }
  async function movie(f, on) { // MOV becomes MP4, and long clips are compressed to fit
    const no = Error(`This browser can't convert that video. Export it as an MP4 (H.264) under ${CAP / MB} MB.`);
    let M; try { M = await mod('https://cdn.jsdelivr.net/npm/mediabunny@1.25.0/dist/bundles/mediabunny.min.mjs'); } catch { throw Error('The converter could not load. Check your connection.'); }
    let conv, target;
    try {
      const input = new M.Input({ source: new M.BlobSource(f), formats: M.ALL_FORMATS }), secs = await input.computeDuration(), v = await input.getPrimaryVideoTrack(); if (!v) throw no;
      const video = { codec: 'avc' }, audio = { codec: 'aac' };
      if (f.size > CAP - 2 * MB) {
        const rate = (CAP - 4 * MB) * 8 / secs - 128e3; if (rate < 7e5) throw Error(`That video is too long to fit in ${CAP / MB} MB. Trim it, or show a shorter cut.`);
        video.bitrate = Math.min(8e6, Math.floor(rate)); video.forceTranscode = true; audio.bitrate = 128e3; audio.forceTranscode = true;
        if (Math.max(v.displayWidth, v.displayHeight) > 1920) { if (v.displayWidth >= v.displayHeight) video.width = 1920; else video.height = 1920; }
      }
      target = new M.BufferTarget(); conv = await M.Conversion.init({ input, output: new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target }), video, audio });
      if (!conv.isValid || conv.discardedTracks.some(t => t.track === v)) throw no;
      conv.onProgress = x => on(x * .85); await conv.execute();
    } catch (e) { throw /^(That video|This browser)/.test(e?.message) ? e : no; }
    const b = new Blob([target.buffer], { type: 'video/mp4' }); if (b.size > CAP) throw Error(`That video is still over ${CAP / MB} MB after compressing. Trim it.`);
    const m = { kind: 'video', file: await put(b, 'video/mp4') };
    if (conv.discardedTracks.some(t => t.track.type === 'audio')) setTimeout(() => toast(`${f.name} was added without its sound, which this browser couldn't convert.`, { ms: 9000 }), 4200);
    return m;
  }
  return async (pid, f, on) => {
    const x = ext(f), t = TYPES[x]; on(.1);
    if (x === 'pdf') return pdf(f, on);
    if (/^video/.test(t) && f.size <= CAP) return [{ kind: 'video', file: await put(f, t) }];
    if (/^(mp4|m4v|webm|mov|avi|mpe?g|3gp)$/.test(x)) return [await movie(f, on)];
    if (x === 'gif' && f.size > CAP) throw Error(`That GIF is over ${CAP / MB} MB. Export it as an MP4 instead.`);
    if (x === 'svg' || x === 'gif') return [{ kind: 'image', file: await put(f, t) }];
    const im = await decode(f); on(.4); return [await still(im, t && f.size <= CAP ? f : null, t)];
  };

}

/* ---------- your own site: key-locked studio, drafts in this browser, saving to GitHub ---------- */
{
  const MB = 1048576, CAP = 25 * MB, HOME = /(^|\.)localhost$|^127\./.test(location.hostname), copy = x => JSON.parse(JSON.stringify(x));
  const APPFILES = ['index.html', 'boot.js', 'site.js', 'style.css'];
  const stable = x => Array.isArray(x) ? '[' + x.map(stable) + ']' : x && typeof x === 'object' ? '{' + Object.keys(x).sort().map(k => JSON.stringify(k) + ':' + stable(x[k])) + '}' : JSON.stringify(x) ?? 'null';
  const enc = f => f.split('/').map(encodeURIComponent).join('/'), wait = t => new Promise(r => setTimeout(r, t));
  const urls = {}; let newer = false, key = '', who = '', repo = '', branch = 'main', files = null, base = null, live = '', drafts = { projects: {} };
  store.src = (p, f) => urls[f] || (HOME && base?.files['media/' + f] ? siteUrl() : '') + 'media/' + enc(f);
  store.hint = 'Drafts stay in this browser until you save to the wall'; store.saved = 'Draft kept in this browser'; store.help = '';

  /* ----- this browser's own storage: drafts and files that are not on the site yet ----- */
  const idb = new Promise((y, n) => { const r = indexedDB.open('portfolio', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => y(r.result); r.onerror = () => n(Error('This browser is blocking storage, so drafts cannot be kept. Private windows can do this.')); });
  idb.catch(() => {});
  const kv = async (mode, fn) => { const s = (await idb).transaction('kv', mode), r = fn(s.objectStore('kv')); return new Promise((y, n) => { s.oncomplete = () => y(r.result); s.onabort = s.onerror = () => n(Error('This browser is out of space for drafts. Save to the wall, then add more.')); }); };
  const get = k => kv('readonly', s => s.get(k)), set = (k, v) => kv('readwrite', s => s.put(v, k)), del = k => kv('readwrite', s => s.delete(k)), keys = () => kv('readonly', s => s.getAllKeys());
  const keep = () => set('drafts', copy(drafts));
  store.save = id => { if (id === '/site') drafts.site = copy(site); else drafts.projects[id] = copy(byId(id)); return keep(); };
  store.remove = p => { drafts.projects[p.id] = { deleted: true }; return keep(); };
  store.restore = (_, p) => { drafts.projects[p.id] = copy(p); return keep(); };
  const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp', 'image/svg+xml': 'svg', 'video/mp4': 'mp4', 'video/webm': 'webm' };
  async function put(blob, type) {
    if (blob.size > CAP) throw Error(`It is over ${CAP / MB} MB.`);
    const name = [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('') + '.' + EXT[type];
    const b = new Blob([await blob.arrayBuffer()], { type }); await set('f:' + name, b); urls[name] = URL.createObjectURL(b); return name;
  }
  store.upload = converter(put, CAP);

  /* ----- GitHub ----- */
  const bad = (m, code) => Object.assign(Error(m), { code });
  async function gh(path, { method = 'GET', body, raw, tries = 0 } = {}) {
    let r; try { r = await fetch('https://api.github.com' + path, { method, cache: 'no-store', headers: { Authorization: 'Bearer ' + key, Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }, body: body && JSON.stringify(body) }); }
    catch { if (tries < 2) { await wait(1500); return gh(path, { method, body, raw, tries: tries + 1 }); } throw bad('GitHub did not answer. Check your connection.', 0); }
    if (r.ok) return raw ? r.text() : r.status === 204 ? null : r.json();
    const m = (await r.json().catch(() => ({}))).message || '';
    if ((r.status === 429 || (r.status === 403 && /rate limit/i.test(m)) || r.status >= 500) && tries < 4) { await wait(Math.min(90, +r.headers.get('retry-after') || 5 * 2 ** tries) * 1000); return gh(path, { method, body, raw, tries: tries + 1 }); }
    if (r.status === 401) throw bad('That key is wrong or has expired. Make a new one on GitHub.', 401);
    if (r.status === 403) throw bad('That key can read but not save. Give it Contents: Read and write.', 403);
    throw bad(`GitHub said: ${m || r.status}`, r.status);
  }
  const at = p => `/repos/${repo}${p}`;
  /* the newest saved wall, straight from GitHub so it is never a minute old */
  async function pull() {
    let head; try { head = (await gh(at('/git/ref/heads/' + branch))).object.sha; } catch (e) { if (e.code !== 409 && e.code !== 404) throw e; }
    const s = { head, tree: null, files: {}, data: null };
    if (head) {
      s.tree = (await gh(at('/git/commits/' + head))).tree.sha; const t = await gh(at(`/git/trees/${s.tree}?recursive=1`)); if (t.truncated) throw bad('The site has too many files to read.');
      for (const f of t.tree) if (f.type === 'blob') s.files[f.path] = { sha: f.sha, size: f.size };
      const read = async n => s.files[n] ? JSON.parse(await gh(at('/git/blobs/' + s.files[n].sha), { raw: true })) : null;
      const [d, h] = await Promise.all([read('data.json'), read('hidden.json')]);
      if (d) s.data = { site: { ...d.site, order: h?.order || d.site.order }, projects: [...d.projects, ...(h?.projects || [])] };
    }
    s.data ||= copy(VIEW); return s;
  }
  const mend = p => ({ kinds: ['art'], title: p.id, ...p, sections: (p.sections || []).map(s => ({ ...s, pieces: s.pieces || [] })) });
  function overlay(data) { // saved wall, with this browser's drafts on top
    site = copy(data.site); projects = copy(data.projects).map(mend);
    for (const [id, d] of Object.entries(drafts.projects)) { const i = projects.findIndex(q => q.id === id); if (d.deleted) { if (i >= 0) projects.splice(i, 1); } else { const p = mend({ ...copy(d), id }); i < 0 ? projects.push(p) : projects[i] = p; } }
    if (drafts.site) site = copy(drafts.site); sortProjects();
  }
  const names = () => { const s = {}; for (const k of ['name', 'headline', 'about', 'email', 'links', 'design']) if (site[k]) s[k] = site[k]; return s; };
  const bake = () => { // hidden and empty projects never reach the public page
    const on = shown(), off = projects.filter(p => !on.includes(p));
    return { data: { site: { ...names(), order: on.map(p => p.id) }, projects: on.map(p => { const q = copy(p); delete q.hidden; return q; }) }, hidden: { order: projects.map(p => p.id), projects: copy(off) } };
  };
  const dirty = () => canEdit && (newer || !base.files['data.json'] || stable(bake()) !== live);
  extra = () => dirty() ? '<button id="live">Save to wall</button>' : '';
  store.after = () => { if (canEdit && dirty() !== !!$('#live')) bar($('#bar').dataset.w); };

  /* ----- saving: everything lands in one step, so visitors never see half a change ----- */
  const b64 = b => new Promise((y, n) => { const r = new FileReader(); r.onload = () => y(r.result.slice(r.result.indexOf(',') + 1)); r.onerror = () => n(Error('A file could not be read.')); r.readAsDataURL(b); });
  const text = s => new Blob([s]);
  async function gitSha(b) { const h = text(`blob ${b.size}\0`), d = await crypto.subtle.digest('SHA-1', await new Blob([h, b]).arrayBuffer()); return [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  const local = async f => { const r = await fetch(enc(f), { cache: 'no-store' }); if (!r.ok) throw Error(`${f.split('/').pop()} could not be found in this browser or on your site. Remove it and add it again.`); return r.blob(); };
  function head(html, d) { // what WhatsApp, Instagram and search show for the link
    const p = d.projects[0], m = p && cover(p), still = [m, ...d.projects.flatMap(all)].find(x => x?.kind === 'image'), pic = still && `https://${repo.split('/')[1]}/media/${enc(still.preview || still.file)}`;
    const t = esc(d.site.name || 'Portfolio'), about = esc(d.site.about || d.site.headline || '');
    const look = design(d.site.design), k = look.kinds[0], ico = k.icon ? '' : `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='${k.c}'>${SHAPES[k.s].replace(/"/g, "'")}</svg>`).replace(/'/g, '%27')}`;
    html = html.replace(/https:\/\/fonts\.googleapis\.com\/css2[^"]*/, () => esc(fontUrl(look))); if (ico) html = html.replace(/(<link rel="icon" href=")[^"]*/, (_, a) => a + ico);
    return html.replace(/<!--head-->[^]*<!--\/head-->/, () => `<!--head--><title>${t}</title>\n<meta name="description" content="${about}">\n<meta property="og:title" content="${t}">\n<meta property="og:description" content="${about}">${pic ? `\n<meta property="og:image" content="${esc(pic)}">\n<meta name="twitter:card" content="summary_large_image">` : ''}\n<style id="look">${lookCss(look).replace(/</g, '')}</style><!--/head-->`);
  }
  let saving = false;
  async function goLive() {
    if (busy || saving) return toast('Wait for the upload to finish, then save.');
    saving = true; const b = $('#live'); if (b) b.disabled = true; const say = (m, v) => toast(m, { bar: v }); say('Saving to your wall', .03);
    try {
      Object.keys(timers).forEach(flush); await Promise.all(Object.values(waiting)); if (unsaved.size) return;
      for (let go = 0; ; go++) try { await commit(say); break; } catch (e) { if (go || ![409, 422].includes(e.code)) throw e; } // someone saved in between: read again and retry once
      store.after(); toast('Saved. Your site updates in a minute or two.', { ms: 9000 }); watch();
    } catch (e) { toast(`${e.message || 'That did not reach the wall.'} Your drafts are safe.`, { ms: 14000 }); }
    finally { saving = false; const b = $('#live'); if (b) b.disabled = false; }
  }
  async function commit(say) {
    const now = await pull(); if (!now.head) { await gh(at('/contents/.nojekyll'), { method: 'PUT', body: { message: 'Start the site', content: '', branch } }); Object.assign(now, await pull()); }
    const sent = copy(drafts);
    if (base.head && now.head !== base.head) { overlay(now.data); base = now; const y = scrollY; route(); scrollTo(0, y); } // saved from another browser since: its changes, plus the drafts here
    const out = bake(), stamp = Date.now(), want = new Set(projects.flatMap(all).flatMap(m => [m.file, m.preview]).concat(designFiles(site.design)).filter(Boolean)), todo = [], tree = [];
    for (const f of want) if (!now.files['media/' + f]) todo.push(['media/' + f, async () => await get('f:' + f) || local('media/' + f)]);
    if (HOME) for (const f of APPFILES) if (f !== 'index.html') todo.push([f, () => local(f)]);
    if (!now.files['.nojekyll']) todo.push(['.nojekyll', async () => text('')]);
    todo.push(['index.html', async () => text(head(HOME || !now.files['index.html'] ? await (await local('index.html')).text() : await gh(at('/git/blobs/' + now.files['index.html'].sha), { raw: true }), out.data))]);
    todo.push(['data.json', async () => text(JSON.stringify({ ...out.data, saved: stamp }))], ['hidden.json', async () => text(JSON.stringify(out.hidden))]);
    let n = 0; const queue = [...todo], work = async () => { for (let t; t = queue.shift();) {
      const [path, read] = t, f = await read(), sha = await gitSha(f);
      if (now.files[path]?.sha !== sha) { await gh(at('/git/blobs'), { method: 'POST', body: { content: await b64(f), encoding: 'base64' } }); tree.push({ path, mode: '100644', type: 'blob', sha }); }
      say(`Saving ${++n} of ${todo.length} files`, .05 + .85 * n / todo.length);
    } };
    await Promise.all([work(), work()]);
    for (const f of Object.keys(now.files)) if (f.startsWith('media/') && !want.has(f.slice(6))) tree.push({ path: f, mode: '100644', type: 'blob', sha: null });
    const t = await gh(at('/git/trees'), { method: 'POST', body: { base_tree: now.tree, tree } });
    const c = await gh(at('/git/commits'), { method: 'POST', body: { message: 'Update the wall', tree: t.sha, parents: [now.head] } });
    await gh(at('/git/refs/heads/' + branch), { method: 'PATCH', body: { sha: c.sha, force: false } });
    for (const [id, d] of Object.entries(sent.projects)) if (stable(d) === stable(drafts.projects[id])) delete drafts.projects[id]; // anything edited meanwhile stays a draft
    if (sent.site && stable(sent.site) === stable(drafts.site)) delete drafts.site;
    await keep(); base = await pull().catch(() => ({ ...now, head: c.sha, files: { ...now.files, 'data.json': { sha: '', size: 0 } } })); newer = false; live = stable(out); stampNow = stamp;
  }
  const PAGES = 'Saved, but the site is not showing yet. In your GitHub repository, open Settings, then Pages, and set Branch to main.';
  let stampNow = 0;
  const siteUrl = () => `https://${repo.split('/')[1]}/`;
  async function watch() { // tell the owner when visitors can see it
    const mine = stampNow;
    for (let i = 0; i < 60 && mine === stampNow; i++) { await wait(i < 12 ? 10000 : 20000); if (HOME && i === 16 && mine === stampNow) toast(PAGES, { ms: 60000 });
      try { const d = await (await fetch((HOME ? siteUrl() : '') + 'data.json?' + Date.now(), { cache: 'no-store' })).json(); if (d.saved >= mine) { const u = siteUrl(); return toast(`Your site is up to date: ${u.slice(8, -1)}`, { ms: 15000, ...(HOME ? { act: 'Open it', fn: () => open(u + '#studio', '_blank') } : {}) }); } } catch {} }
    if (mine === stampNow) toast(HOME ? PAGES : 'Saved, but GitHub is slow to update your site. Check again in a few minutes.', { ms: 20000 });
  }
  document.addEventListener('click', e => { if (e.target.closest('#live')) goLive(); });

  store.panel = async () => {
    const used = Object.entries(base.files).filter(([f]) => f.startsWith('media/')).reduce((s, [, f]) => s + f.size, 0), box = document.createElement('div');
    box.innerHTML = `<h2>Your site</h2><div class="acts"><span>${Math.round(used / MB)} MB of about 1,000 MB used</span><button class="btn sm" id="lock">Lock the studio here</button></div><p class="hint" style="margin-top:8px">Locking removes your key from this browser. Hidden projects stay off the wall, but their files can still be found in your public GitHub repository.</p>`;
    $('.stu').append(box); $('#lock').onclick = () => { localStorage.removeItem('key'); sessionStorage.removeItem('key'); canEdit = false; location.hash = ''; location.reload(); };
  };

  /* ----- the lock. GitHub itself refuses to save for anyone without the key. ----- */
  async function unlock(k) {
    key = k; const me = (await gh('/user')).login; who = me; const name = me.toLowerCase() + '.github.io';
    if (!HOME && /\.github\.io$/.test(location.hostname) && location.hostname !== name) throw bad('That key belongs to a different GitHub account.', 1);
    repo = me + '/' + name; let r; try { r = await gh('/repos/' + repo); } catch (e) { throw e.code === 404 ? bad(`There is no public repository called ${name} yet. Create it first.`, 2) : e; }
    if (r.private) throw bad(`The repository ${name} is private. Make it public so people can see your site.`, 3);
    branch = r.default_branch || 'main'; drafts = await get('drafts') || { projects: {} }; base = await pull();
    for (const k of await keys()) if (k.startsWith('f:')) { const f = k.slice(2); // drop the local copy once the site really serves it
      if (base.files['media/' + f] && !HOME && await fetch('media/' + enc(f), { method: 'HEAD' }).then(r => r.ok, () => false)) await del(k); else urls[f] = URL.createObjectURL(await get(k)); }
    if (HOME && base.files['data.json']) for (const f of APPFILES) if (f !== 'index.html' && base.files[f]?.sha !== await gitSha(await local(f))) newer = true; // this Mac has a newer version of the site itself
    const d = drafts; drafts = { projects: {} }; overlay(base.data); live = stable(bake()); drafts = d; overlay(base.data); canEdit = true; navigator.storage?.persist?.();
  }
  const saved = () => { try { return localStorage.getItem('key') || sessionStorage.getItem('key'); } catch {} };
  const wants = () => /^#(studio|edit-|design$)/.test(location.hash);
  function gate(err) {
    $('#dock').hidden = true; paint(); bar('studio');
    const link = (id, t) => `<a class="btn sm" id="${id}" target="_blank" rel="noopener">${t}</a>`;
    $('#view').innerHTML = `<form class="stu gate"><h1>${HOME ? 'Put your portfolio online' : 'Studio'}</h1>
    ${HOME ? `<ol><li><h2>Make a free GitHub account</h2><p>Your username becomes your web address. Skip this if you have one.</p><a class="btn sm" href="https://github.com/signup" target="_blank" rel="noopener">Open GitHub sign-up</a></li>
    <li><h2>Type your GitHub username</h2><input id="g-user" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" aria-label="GitHub username"><p id="g-addr"></p></li>
    <li><h2>Create the place it lives</h2><p>The page is filled in for you. Leave it on Public and press Create repository.</p>${link('g-repo', 'Open the filled-in page')}</li>
    <li><h2>Create your key</h2><p>Under Repository access, choose <b>Only select repositories</b> and pick the one you just made. Then press Generate token and copy it.</p>${link('g-key', 'Open the filled-in page')}</li>
    <li><h2>Paste your key</h2>` : '<input name="username" autocomplete="username" value="portfolio" hidden><h2>Paste your key</h2>'}
    <input id="g-pass" type="password" name="password" autocomplete="current-password" aria-label="Your key" required><p>Treat it like a password. It stays in this browser and is only sent to GitHub.</p>
    <label class="keepme"><input type="checkbox" id="g-stay" checked> Stay unlocked on this browser</label><button class="btn go">Unlock the studio</button><p class="err" role="alert">${esc(err || '')}</p>${HOME ? '</li></ol>' : ''}</form>`;
    const f = $('.gate'), u = $('#g-user');
    if (u) { const fill = () => { const n = u.value.trim().replace(/^@/, ''), ok = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(n), a = n.toLowerCase() + '.github.io';
      $('#g-addr').textContent = ok ? `Your address will be ${a}` : n ? 'Usernames only have letters, numbers and dashes.' : ''; for (const id of ['g-repo', 'g-key']) $('#' + id).toggleAttribute('aria-disabled', !ok);
      if (ok) { $('#g-repo').href = `https://github.com/new?name=${a}&visibility=public&description=My+portfolio`; $('#g-key').href = `https://github.com/settings/personal-access-tokens/new?name=Portfolio+studio&description=Saves+my+portfolio&target_name=${n}&expires_in=366&contents=write`; localStorage.setItem('user', n); } else for (const id of ['g-repo', 'g-key']) $('#' + id).removeAttribute('href'); };
      u.value = localStorage.getItem('user') || ''; u.oninput = fill; fill(); }
    f.onsubmit = async e => { e.preventDefault(); const b = $('button.go', f), k = $('#g-pass').value.trim(), stay = $('#g-stay').checked; b.disabled = true; b.textContent = 'Checking'; $('.err').textContent = '';
      try { await unlock(k); (stay ? localStorage : sessionStorage).setItem('key', k); if (!wants()) location.hash = 'studio'; else route(); }
      catch (e) { key = ''; b.disabled = false; b.textContent = 'Unlock the studio'; $('.err').textContent = e.message; } };
  }
  let opening = null;
  const plain = route;
  route = () => { if (canEdit || !wants()) return plain(); if (!opening) gate(); else { $('#dock').hidden = true; paint(); bar('studio'); $('#view').innerHTML = '<div class="empty"><h2>Opening the studio</h2></div>'; } return 'studio'; };
  if (saved()) opening = unlock(saved()).then(() => { opening = null; const y = scrollY; route(); scrollTo(0, y); }, e => { opening = null; key = ''; canEdit = false; if (e.code === 401) { localStorage.removeItem('key'); sessionStorage.removeItem('key'); } if (wants()) gate(e.message); });
}
