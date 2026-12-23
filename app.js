// The map, the plan for each job, and the links for each topic.
// Data: topics.json holds the topics, how they join, the steps of each plan and the certifications. links/<area>.md holds the links, one table per topic.
{
const REPO = '';   // For a custom domain, put the project's address here, such as https://github.com/you/cybersecurity-skill-tree

const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const soft = s => esc(s).replace('Cryptocurrency', 'Crypto&shy;currency').replace('Reconnaissance', 'Reconnais&shy;sance');   // may break on the smallest phones
const LEVEL = ['', 'Basic', 'Intermediate', 'Advanced'];
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const wide = matchMedia('(min-width:1100px)'), small = matchMedia('(max-width:699px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
const T = {}, A = {}, J = {};             // topics, areas, joins between areas
let JOBS = [], EXAMS = [], ids = [], counted = '', adsRead = 0, area = 'base', job = '', cert = '', sel = '', list = [], shown = new Set(), every = false, freeOnly = false, ready = false;

// On GitHub Pages the project's address follows from the page's own address
const repo = REPO || (/^([\w-]+)\.github\.io$/.test(location.hostname) ? `https://github.com/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1] || location.hostname}` : '');

// One area's Markdown file, as {topic name: its links}. The one to start with also gets a reason, why.
function parseLinks(md) {
  const out = {}; let now, start;
  for (const line of md.split('\n')) {
    if (line.startsWith('## ')) { now = out[line.slice(3).trim()] = []; start = null; }
    start = line.match(/^\*\*Start with this:\*\* \[.+?\]\((https?:\/\/[^\s)]+)\)\. (.+)$/) || start;
    const m = now && line.match(/^\|\s*\[(.+?)\]\((https?:\/\/[^\s)]+)\)\s*\|([^|]*)\|([^|]*)\|([^|]*)\|([^|]*)\|\s*$/);
    if (m) { const [title, url, by, type, price, time] = m.slice(1).map(s => s.trim()); now.push({title, url, by, type, price, time, free: /^free/i.test(price), why: start?.[1] === url ? start[2].trim() : ''}); }
  }
  return out;
}

function setup(data) {
  JOBS = data.jobs; EXAMS = data.certs; adsRead = data.adsRead; counted = new Date(data.counted).toLocaleDateString('en-US', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
  for (const a of data.areas) A[a.id] = {...a, ids: [], from: {}, to: {}, side: a.group === 'defend' || a.group === 'govern' ? 'left' : 'right'};
  for (const t of data.topics) { T[t.id] = {...t, opens: [], links: []}; A[t.area].ids.push(t.id); }
  ids = Object.keys(T);
  for (const id of ids) for (const n of T[id].needs) {
    T[n].opens.push(id);
    const a = T[n].area, b = T[id].area;
    if (a !== b) { (A[b].from[a] ??= []).push([n, id]); (A[a].to[b] ??= []).push([n, id]); if (A[a].group !== 'start' && A[b].group !== 'start') J[a + ' ' + b] = (J[a + ' ' + b] || 0) + 1; }
  }
  const deep = id => T[id].deep ??= 1 + Math.max(0, ...T[id].needs.map(deep));
  ids.forEach(deep);
  for (const j of JOBS) j.set = new Set(j.steps);
  $('count').textContent = `${ids.length} topics in ${data.areas.length} areas`;

  // The whole map
  $('wait').remove();
  for (const a of Object.values(A)) $('g-' + a.group).insertAdjacentHTML('beforeend', `<button type="button" class="box v${Math.min(...a.ids.map(i => T[i].level))}" data-k="${a.id}" title="${esc(a.about)}"><span>${esc(a.name)}</span><i></i></button>`);
  // One graph per area
  $('areas').innerHTML = Object.values(A).map(a => {
    const rows = Math.max(...a.ids.map(i => T[i].row)), n = Math.max(...a.ids.map(i => T[i].col));
    const port = (dir, joins, k) => {
      let keys = Object.keys(joins); const row = b => { const r = joins[b].map(p => T[p[k]].row); return r.reduce((x, y) => x + y, 0) / r.length; };
      const names = b => [...new Set(joins[b].map(p => T[p[k ? 0 : 1]].name))];   // the topics on the other side
      let more = 0;
      if (dir === 'out' && keys.length > 14) { keys = keys.sort((x, y) => (A[y].group === 'start') - (A[x].group === 'start') || joins[y].length - joins[x].length); more = keys.length - 11; keys = keys.slice(0, 11); }
      keys.sort((x, y) => row(x) - row(y));
      return `<div class="ports ${dir}"><h3>${dir === 'in' ? 'Comes from' : 'Leads into'}</h3>${keys.map(b => `<button type="button" class="port" data-k="${b}" title="${esc(names(b).join(', '))}">${esc(A[b].name)}<small>${esc(names(b).slice(0, 2).join(', '))}${names(b).length > 2 ? ` and ${names(b).length - 2} more` : ''}</small></button>`).join('') || `<p>${dir === 'in' ? 'Nothing. Start here.' : 'Nothing further.'}</p>`}${more ? `<p>and ${more} more areas</p>` : ''}</div>`;
    };
    return `<section class="area" id="a-${a.id}" style="--rows:${rows};--n:${n}" hidden><div class="wrap"><div class="head"><div><h2>${esc(a.name)}</h2><p>${esc(a.about)}</p></div><p class="key" aria-hidden="true">${[1, 2, 3].map(v => `<span><i class="v${v}"></i>${LEVEL[v]}</span>`).join('')}</p></div><div class="net">
      <svg class="wires" aria-hidden="true"><g class="joins"></g><g class="mid"></g><g class="case"></g><g class="core"></g></svg>${port('in', a.from, 1)}${
      a.ids.map(i => `<button type="button" class="node v${T[i].level}" id="t-${i}" data-t="${i}" style="--c:${T[i].col};--r:${T[i].row}" aria-pressed="false">${soft(T[i].name)}</button>`).join('')}${port('out', a.to, 0)}</div></div></section>`;
  }).join('');
  $('job').insertAdjacentHTML('beforeend', JOBS.map(j => `<option value="${j.id}">${esc(j.name)}</option>`).join(''));
  $('cert').insertAdjacentHTML('beforeend', EXAMS.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join(''));
  if (repo) $('source').innerHTML = `This roadmap is open source. <a href="${esc(repo)}">See the project or add a link on GitHub</a>.`;
  $('bar').hidden = false; ready = true;
}

// The links arrive after the map, one small file per area, the open area first
async function loadLinks() {
  await Promise.all(Object.values(A).sort((a, b) => (b.id === area) - (a.id === area)).map(async a => {
    const r = await fetch(`links/${a.id}.md`); if (!r.ok) throw new Error(`${a.id} ${r.status}`);
    const by = parseLinks(await r.text());
    for (const i of a.ids) { T[i].links = by[T[i].name] || []; T[i].first = T[i].links.find(l => l.why); }
    a.got = true; if (T[sel]?.area === a.id) paint();
  }));
  const all = ids.flatMap(i => T[i].links);
  $('total').textContent = `${all.length.toLocaleString('en')} links, ${all.filter(l => l.free).length.toLocaleString('en')} of them free.`;
}

// The way to one topic: the start areas first, then each branch just before it is needed. Plans have their own order, made by tools/build.py.
function route(ends) {
  const all = new Set(), up = id => { if (!all.has(id)) { all.add(id); T[id].needs.forEach(up); } };
  ends.forEach(up);
  const keys = Object.keys(A), spot = id => keys.indexOf(T[id].area) * 100 + T[id].col * 10 + T[id].row;
  const out = [...all].filter(id => A[T[id].area].group === 'start').sort((a, b) => spot(a) - spot(b)), seen = new Set(out);
  const go = id => { if (seen.has(id)) return; seen.add(id); [...T[id].needs].sort((a, b) => T[a].deep - T[b].deep).forEach(go); out.push(id); };
  ends.forEach(go);
  return out;
}

// Lines on the whole map
function drawMap() {
  const f = $('field'), o = f.getBoundingClientRect(), P = {}, svg = f.querySelector('svg'), put = (c, h) => { svg.querySelector('.' + c).innerHTML = h; };
  for (const b of f.querySelectorAll('.box')) { const r = b.getBoundingClientRect(); P[b.dataset.k] = {l: r.left - o.left, r: r.right - o.left, y: r.top - o.top + r.height / 2}; }
  const x = o.width / 2, top = f.querySelector('.start').getBoundingClientRect().bottom - o.top, out = P.netsec.l;
  $('map').style.setProperty('--trunk', top + 'px');
  const curve = (a, b) => {
    const p = P[a], q = P[b], s = A[a].side, u = A[b].side;
    if (s !== u) { const m = s === 'left' ? p.r : p.l, n = u === 'left' ? q.r : q.l; return `M${m} ${p.y}C${x} ${p.y} ${x} ${q.y} ${n} ${q.y}`; }
    const e = s === 'left' ? 'l' : 'r', k = (s === 'left' ? -1 : 1) * Math.min(out * 1.26, 18 + Math.abs(p.y - q.y) * .24);
    return `M${p[e]} ${p.y}C${p[e] + k} ${p.y} ${q[e] + k} ${q.y} ${q[e]} ${q.y}`;
  };
  let rest = '', hot = '';
  for (const k in J) { const [a, b] = k.split(' '), w = Math.min(J[k], 6), near = a === area || b === area; if (near) hot += `<path d="${curve(a, b)}" style="stroke-width:${1.3 + w * .35}" marker-end="url(#tiphot)"/>`; else rest += `<path d="${curve(a, b)}" style="stroke-width:${.7 + w * .3}"/>`; }
  const side = Object.values(A).filter(a => a.group !== 'start'), picked = side.filter(a => list.length ? a.ids.some(i => shown.has(i)) : a.id === area);
  const stub = a => `<path d="M${x} ${P[a.id].y}H${a.side === 'left' ? P[a.id].r : P[a.id].l}"/>`, last = l => Math.max(top, ...l.map(a => P[a.id].y));
  put('rest', side.map(stub).join('') + rest); put('hot', hot);
  put('back', `<path class="spine" d="M${x} ${top}V${last(side)}"/>`);
  const road = picked.length ? picked.map(stub).join('') + `<path d="M${x} ${top}V${last(picked)}"/>` : '';
  put('case', road); put('core', road);
}

// Lines inside one area, and out to the areas it joins
function drawArea(a) {
  const net = $('a-' + a.id).querySelector('.net'), o = net.getBoundingClientRect(), svg = net.querySelector('svg');
  const spot = e => { const r = e.getBoundingClientRect(); return {l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, y: r.top - o.top + r.height / 2}; };
  const N = {}, C = {}, R = {}, taken = new Set();
  for (const i of a.ids) {
    const t = T[i], p = N[i] = {...spot($('t-' + i)), c: t.col, w: t.row};
    C[p.c] ??= {l: p.l, r: p.r}; R[p.w] = {t: Math.min(p.t, R[p.w]?.t ?? 1e9), b: Math.max(p.b, R[p.w]?.b ?? 0), y: p.y}; taken.add(p.c + '.' + p.w);
  }
  const last = Math.max(...Object.keys(C)), bend = (p, q, u, v) => `C${(p + u) / 2} ${q} ${(p + u) / 2} ${v} ${u} ${v}`;
  // Go from (x1,y1) to (x2,y2) past columns i..j, along row w if it is empty there, else through the gap beside it
  const run = (x1, y1, x2, y2, i, j, w, off) => {
    if (i > j) return `M${x1} ${y1}${bend(x1, y1, x2, y2)}`;
    let free = true; for (let c = i; c <= j; c++) if (taken.has(c + '.' + w)) free = false;
    const y = free ? R[w].y : off < 0 ? R[w].t + off : R[w].b + off;
    return `M${x1} ${y1}${bend(x1, y1, C[i].l, y)}H${C[j].r}${bend(C[j].r, y, x2, y2)}`;
  };
  let mid = '', joins = '', road = '', next = '';
  const add = (d, on, after) => { if (on) road += `<path d="${d}"/>`; if (after) next += `<path class="hot" d="${d}" marker-end="url(#tiphot)"/>`; return on || after; };
  for (const i of a.ids) for (const n of T[i].needs) if (N[n]) {
    const p = N[n], q = N[i], w = !taken.has('2.' + p.w) ? p.w : q.w, d = run(p.r, p.y, q.l, q.y, p.c + 1, q.c - 1, w, q.w > p.w ? -10 : q.w < p.w ? 10 : -10);
    if (!add(d, shown.has(i) && shown.has(n), n === sel)) mid += `<path d="${d}" marker-end="url(#tip)" data-a="${n}" data-b="${i}"/>`;
  }
  if (!small.matches) for (const port of net.querySelectorAll('.port')) {
    const k = port.dataset.k, p = spot(port), inn = port.parentNode.classList.contains('in');
    const done = new Set();
    for (const [n, i] of (inn ? a.from : a.to)[k]) {
      const id = inn ? i : n; if (done.has(id)) continue; done.add(id);
      const q = N[id], pairs = (inn ? a.from : a.to)[k].filter(z => z[inn ? 1 : 0] === id);
      const d = inn ? run(p.r, p.y, q.l, q.y, 1, q.c - 1, q.w, -5) : run(q.r, q.y, p.l, p.y, q.c + 1, last, q.w, 5);
      if (!add(d, pairs.some(z => shown.has(z[0]) && shown.has(z[1])), !inn && id === sel)) joins += `<path d="${d}" data-k="${k}" data-d="${inn ? 'in' : 'out'}" data-n="${id}"/>`;
    }
  }
  const put = (c, h) => { svg.querySelector('.' + c).innerHTML = h; };
  put('joins', joins); put('mid', mid + next); put('case', road); put('core', road);
}
const open = () => every ? Object.values(A) : [A[area]];
function draw() { if (!ready) return; drawMap(); open().forEach(drawArea); }

// Show the current state
function paint() {
  const plan = JOBS.find(j => j.id === job), exam = EXAMS.find(c => c.id === cert), ends = sel ? [sel] : plan && !exam ? plan.ends.filter(i => T[i].area !== 'work') : [];
  list = sel ? route([sel]) : exam ? exam.topics : plan ? plan.steps : []; shown = new Set(list);
  for (const id of ids) {
    const b = $('t-' + id), i = list.indexOf(id);
    b.classList.toggle('on', i >= 0); b.classList.toggle('end', ends.includes(id));
    if (i >= 0 && (sel || !exam)) b.dataset.n = i + 1; else delete b.dataset.n;   // an exam has no order
    b.setAttribute('aria-pressed', String(id === sel));
  }
  for (const b of document.querySelectorAll('.box')) {
    const a = A[b.dataset.k], got = a.ids.filter(i => shown.has(i)).length;
    b.classList.toggle('on', list.length ? got > 0 : a.id === area); b.classList.toggle('open', a.id === area);
    b.lastElementChild.textContent = got ? `${got}/${a.ids.length}` : a.ids.length;
  }
  for (const a of Object.values(A)) {
    const s = $('a-' + a.id); s.hidden = !every && a.id !== area;
    for (const p of s.querySelectorAll('.port')) { const inn = p.parentNode.classList.contains('in'), pairs = (inn ? a.from : a.to)[p.dataset.k]; p.classList.toggle('on', pairs.some(z => shown.has(z[0]) && shown.has(z[1]))); }
  }
  $('job').value = job; $('cert').value = cert; if (planned !== job) fillPlan();
  $('every').setAttribute('aria-pressed', String(every)); $('every').textContent = every ? 'Show one area' : 'Show every area';
  dock(plan, exam); draw();
}

const editUrl = a => `${repo}/edit/main/links/${a}.md`;
const anchor = l => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.title)}</a>`;
const item = l => `<li class="${l.free ? 'free' : 'paid'}"><div>${anchor(l)}<span>${esc(l.by)}, ${esc(l.type.toLowerCase())}</span></div><span>${esc(l.by)}, ${esc(l.type.toLowerCase())}</span><b>${esc(l.price)}</b><i>${esc(l.time)}</i></li>`;
const onGitHub = (t, text) => repo ? ` <a class="more" href="${esc(editUrl(t.area))}" target="_blank" rel="noopener noreferrer">${text}</a>` : '';
function linkList(t) {
  if (!A[t.area].got) return `<div class="links"><p class="none">${failed ? "The links didn't load. Reload the page to try again." : 'Loading the links…'}</p></div>`;
  if (!t.links.length) return `<div class="links"><p class="none">No links here yet.${onGitHub(t, 'Add one on GitHub')}</p></div>`;
  const first = t.first && (t.first.free || !freeOnly) ? t.first : null, rest = t.links.filter(l => l !== first && (l.free || !freeOnly));
  return `<div class="links">${first ? `<h4 class="tag">Start with this</h4><ul class="res">${item(first)}</ul><p class="why">${esc(first.why)}</p>` : t.first ? '' : `<p class="none">Nobody has picked a link to start with yet.${onGitHub(t, 'Pick one on GitHub')}</p>`}${
    rest.length ? `${first ? '<h4>More links</h4>' : ''}<ul class="res">${rest.map(item).join('')}</ul>` : ''}</div>`;
}
let loaded = false, failed = false;
function dock(plan, exam) {
  const d = $('dock'); d.hidden = !sel && !exam && (!plan || near); if (!sel && !exam && !plan) { d.innerHTML = ''; return; }
  const hop = (id, text) => `<button type="button" data-go="${id}">${esc(text)}</button>`;
  const hops = (title, a, none) => `<div><h3>${title}</h3><div class="hops">${a.join('') || none}</div></div>`;
  if (!sel && exam) d.innerHTML = examPanel(exam, plan);
  else if (!sel) d.innerHTML = `<div class="wrap slim"><h2>${esc(plan.name)}</h2><p class="meta">Everything in the plan is yellow. The number on a topic is its step.</p><button type="button" data-plan="">Open the plan</button><button type="button" id="leave">Close the plan</button></div>`;
  else {
    const t = T[sel], jobs = JOBS.filter(j => j.set.has(sel)).length, before = list.length - 1, n = plan ? plan.steps.indexOf(sel) + 1 : 0;
    d.innerHTML = `<div class="wrap"><div class="what"><h2>${esc(t.name)}</h2><p class="meta">${esc(t.about)}.</p>${n ? `<button type="button" data-plan="s-${sel}">Step ${n} of ${plan.steps.length} in the plan for ${esc(plan.name)}</button>` : ''}</div>
      <div class="got"><div class="pick"><h3>${LEVEL[t.level]} topic${jobs ? `, on the way to ${jobs} of ${JOBS.length} jobs` : ''}</h3>${t.links.some(l => !l.free) ? `<label><input type="checkbox" id="free"${freeOnly ? ' checked' : ''}>Free only</label>` : ''}</div>${linkList(t)}</div>
      <div class="joins">${hops(before > t.needs.length ? `Learn just before (${before} in all)` : 'Learn just before', t.needs.map(i => hop(i, T[i].name)), 'Nothing. You can start here.')}${hops('Leads to', t.opens.map(i => hop(i, T[i].name)), 'The end of this road.')}</div><button id="clear" class="text" type="button">Clear route</button></div>`;
  }
  d.scrollTop = 0;
}

// Certifications: what one costs, how many job ads name it, and which topics its exam covers
const MARK = {'*': '<b class="tag">Start with this</b>', '+': '<small>Often recommended</small>', '~': '<small>Covers a lot of this plan</small>'};
const detail = s => { const m = s.match(/^(.+?) \((.+)\)$/); return m ? `${esc(m[1])} <small>${esc(m[2])}</small>` : esc(s); };
const share = (n, read) => { const x = (n || 1) / read * 100; return x >= (n ? 1 : .5) ? `${n ? '' : 'At most '}${Math.round(x)}%` : 'Under 1%'; };   // what only one ad names is not in the count, so 0 means one ad or none
const meter = (n, read) => n ? `<i class="meter" aria-hidden="true"><i style="width:${n / read * 100}%"></i></i>` : '';
const upper = s => s[0].toUpperCase() + s.slice(1);
const fact = (name, value) => `<div><dt>${name}</dt><dd>${value}</dd></div>`;
const facts = c => fact('Exam price', detail(c.price)) + fact('Study time', detail(c.time)) + fact('To keep it, per year', detail(c.keep)) + fact('Experience', detail(c.years));
function examPanel(c, plan) {
  const jobs = JOBS.map(j => ({j, n: j.certs.find(x => x[0] === c.id)?.[2], few: j.ads.few})).filter(x => x.n !== undefined).sort((a, b) => a.few - b.few || (a.few ? 0 : b.n / b.j.ads.read - a.n / a.j.ads.read));
  const lines = l => `<ul>${l.map(({j, n, few}) => `<li><button type="button" data-job="${j.id}">${esc(j.name)}</button>${few ? '' : meter(n, j.ads.read)}<span>${few ? 'Too few ads' : share(n, j.ads.read)}</span></li>`).join('')}</ul>`;
  const top = jobs.length > 9 ? 8 : 9, more = jobs.slice(top);
  return `<div class="wrap"><div class="what"><h2>${esc(c.name)}</h2><p class="meta">${esc(c.by)}. ${c.note ? `${esc(upper(c.note))}. ` : ''}The exam covers ${c.topics.length} of the ${ids.length} topics, in ${count(new Set(c.topics.map(i => T[i].area)).size, 'area')}. They are yellow on the map.</p><p class="hops"><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">The exam's own page</a>${plan ? `<button type="button" data-plan="${plan.certs.some(x => x[0] === c.id) ? 'r-' + c.id : 'certs'}">Back to the plan for ${esc(plan.name)}</button>` : ''}</p></div>
    <div class="got exam"><dl>${fact('All job ads', share(c.ads, adsRead) + ' name it')}${facts(c)}</dl><h3>Job ads that name it, by job</h3>${lines(jobs.slice(0, top))}${more.length ? `<details><summary>${count(more.length, 'more job')}</summary>${lines(more)}</details>` : ''}</div>
    <button id="clear" class="text" type="button">Clear</button></div>`;
}
function fillExams(plan) {
  const {read, none, companies, few, rest} = plan.ads, some = read - none, list = plan.certs.map(([id, marks, n]) => ({c: EXAMS.find(c => c.id === id), marks, n}));
  const others = rest.map(([name, n, note]) => `${esc(name)}${few ? '' : ' ' + share(n, read)}${note ? ` (${esc(note)})` : ''}`).join(', ');
  $('exams').hidden = !list.length;
  if (!list.length) {
    $('certs').innerHTML = `<section class="stage"><h3><span>Certifications</span></h3><p>${read} open ads for this job were read on ${counted}, and ${some ? `only ${some} of them name` : 'none of them names'} a certification, so there is no list here.${others ? ` Named: ${others}.` : ''}</p></section>`; return;
  }
  const text = [few ? `Only ${read} open ads for this job turned up on ${counted}, too few for percentages. ${some ? `${none} of them name no certification.` : 'None of them names a certification.'}` : `Counted on ${counted} in ${read} open ads for this job, from ${companies} companies. ${share(none, read)} of the ads name no certification.`];
  if (list.some(x => x.marks.includes('+'))) text.push('Often recommended: in surveys, forums and career guides for this job.');
  if (list.some(x => /^(ISC2|ISACA)$/.test(x.c.by) && /^\d/.test(x.c.years))) text.push('ISC2 and ISACA let you pass an exam first and get the certificate once you have the years.');
  const hidden = list.filter((x, i) => i > 4 && !x.marks.includes('*')).length;   // on a phone, the rest waits behind a button
  $('certs').innerHTML = `<section class="stage${hidden > 1 ? ' short' : ''}${few ? ' few' : ''}"><h3><span>Certifications</span> Optional, and not part of the steps or hours above</h3>
    <p class="cols" aria-hidden="true"><span>Certification</span>${few ? '' : '<span>Job ads that name it</span>'}<span>Exam price</span><span>Study time</span><span>To keep it, per year</span><span>Experience</span><span>Steps on the exam</span></p>
    <ol>${list.map(({c, marks, n}) => `<li id="r-${c.id}" class="cert${marks.includes('*') ? ' first' : ''}"><div class="who"><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.name)}</a> <span>${esc(c.by)}${c.note ? `. ${esc(upper(c.note))}` : ''}</span>${marks ? `<p>${[...marks].map(m => MARK[m]).join(' ')}</p>` : ''}</div><dl>${few ? '' : fact('Job ads that name it', share(n, read) + meter(n, read))}${facts(c)}</dl><button type="button" class="text" data-cert="${c.id}"><small>Steps on the exam</small> ${c.topics.filter(t => plan.set.has(t)).length} of ${plan.steps.length}</button></li>`).join('')}</ol>${hidden > 1 ? `<button type="button" class="text" id="more">Show ${hidden} more certifications</button>` : ''}
    ${others ? `<p>Also named${few ? '' : ', but rarely or for other topics'}: ${others}.</p>` : ''}<p>${text.join(' ')}</p></section>`;
}

// The plan for a job: its steps in order, each with a box to tick and the link to start with
const DONE = 'cybersecurity-skill-tree-done';
const mins = l => { const m = l && l.time.match(/^~?(?:(\d+) h)? ?(?:(\d+) min)?$/); return m ? (m[1] || 0) * 60 + +(m[2] || 0) : 0; };
const clock = m => m < 60 ? [m, 'min'] : [Math.round(m / 30) / 2, 'h'];
// The price and time of a topic's links together, for a step where nobody has picked the one to start with
function spread(links) {
  const free = links.filter(l => l.free).length, price = free === links.length ? 'Free' : free ? 'Free and paid' : 'Paid';
  const timed = links.filter(mins).sort((a, b) => mins(a) - mins(b)), ends = [timed[0], timed.at(-1)]; if (!timed.length) return {price, time: 'as needed'};
  const [[a, u], [b, v]] = ends.map(l => clock(mins(l)));
  return {price, time: (ends.some(l => l.time[0] === '~') ? '~' : '') + (u !== v ? `${a} ${u}–` : a !== b ? `${a}–` : '') + `${b} ${v}`};
}
const about = n => n >= 90 ? `about ${Math.round(n / 60)} hours` : `about ${Math.max(5, 5 * Math.round(n / 5))} minutes`;
let planned = '', near = false, done = new Set(), opened = new Set();
const ticks = () => { try { done = new Set(JSON.parse(localStorage.getItem(DONE) || '[]')); } catch {} };
const keep = () => { try { localStorage.setItem(DONE, JSON.stringify([...done])); return true; } catch { return false; } };
ticks();
const sum = l => l.reduce((n, t) => n + mins(t.first), 0);

function fillPlan() {
  const plan = JOBS.find(j => j.id === job); planned = job; $('plan').hidden = !plan; if (!plan) { opened.clear(); return; }
  const steps = plan.steps.map(i => T[i]), none = steps.filter(t => !t.first).length, loose = steps.filter(t => t.first && !mins(t.first)).length;
  const gaps = [none && `${count(none, 'step')} where you choose the link`, loose && `${count(loose, 'step')} with no set time`].filter(Boolean).join(' and ');
  $('plan-name').textContent = plan.name;
  $('plan-size').textContent = `${count(steps.length, 'step')}.${loaded ? ` As a first pass, the start links take ${about(sum(steps))}.` : ''}${loaded && gaps ? ` That leaves out ${gaps}.` : ''} A step only needs the steps above it.`;
  $('steps').innerHTML = [1, 2, 3].map(v => {
    const mine = steps.filter(t => t.level === v), time = sum(mine); if (!mine.length) return '';
    let was = '', out = `<section class="stage"><h3><span class="v${v}">${LEVEL[v]} topics</span> ${count(mine.length, 'step')}${time ? `, ${about(time)}` : ''}</h3><p class="cols" aria-hidden="true"><span>Topic</span><span>Start with this</span><span>Price</span><span>Time</span></p>`;
    for (const t of mine) { if (t.area !== was) { out += `${was ? '</ol>' : ''}<h4>${esc(A[t.area].name)}</h4><ol start="${plan.steps.indexOf(t.id) + 1}">`; was = t.area; } out += stepRow(t, plan.steps.indexOf(t.id) + 1); }
    return out + '</ol></section>';
  }).join('');
  fillExams(plan);
  $('kept').innerHTML = `${keep() ? 'Your ticks are kept in this browser only.' : 'This browser drops your ticks when you close the page.'} A topic that you tick here is ticked in every plan that has it.${repo ? ` <a href="${esc(`${repo}/blob/main/plans/${job.slice(4)}.md`)}" target="_blank" rel="noopener noreferrer">This plan is also a file on GitHub</a>.` : ''}`;
  tally();
}
function stepRow(t, n) {
  const l = t.first, rest = t.links.length - (l ? 1 : 0), on = opened.has(t.id), got = A[t.area].got;
  const more = (text, kind = '') => `<button type="button" class="text${kind}" data-more="${t.id}" aria-expanded="${on}">${text}</button>`;
  const begin = l ? `<div class="begin"><small>Start with</small> ${anchor(l)} <span>${esc(l.by)}, ${esc(l.type.toLowerCase())}</span></div><b class="${l.free ? 'free' : ''}">${esc(l.price)}</b><i>${esc(l.time)}</i>`
    : got && rest ? `${more(rest > 1 ? `Choose from ${rest} links` : 'See the link', ' begin')}<b class="${spread(t.links).price === 'Free' ? 'free' : ''}">${spread(t.links).price}</b><i>${spread(t.links).time}</i>`
    : `<p class="begin none">${got ? 'No links yet' : failed ? "The link didn't load" : 'Loading the link…'}</p>`;
  return `<li id="s-${t.id}" class="step${done.has(t.id) ? ' done' : ''}"><label><input type="checkbox" data-done="${t.id}"${done.has(t.id) ? ' checked' : ''}><b>${n}</b><span>${esc(t.name)}</span></label>${begin}${
    l ? more(rest ? count(rest, 'more link') : 'Why this one') : ''}${on && got ? stepMore(t) : ''}</li>`;
}
const stepMore = t => `<div class="rest">${t.first ? `<p>${esc(t.first.why)}</p>` : repo ? `<p>${onGitHub(t, 'Pick one on GitHub')}</p>` : ''}<ul class="res">${t.links.filter(l => l !== t.first).map(item).join('')}</ul><button type="button" class="text" data-go="${t.id}">See this topic on the map</button></div>`;
function tally() {
  const plan = JOBS.find(j => j.id === job), got = plan.steps.filter(i => done.has(i)).length, all = plan.steps.length, left = sum(plan.steps.filter(i => !done.has(i)).map(i => T[i]));
  $('road').hidden = !got; $('road').style.width = got / all * 100 + '%';
  $('left').textContent = got === all ? `All ${all} steps done.` : got ? `${got} of ${all} done${left ? `, ${about(left)} left` : ''}.` : 'Tick a box when you finish a step.';
}
$('steps').addEventListener('change', e => {
  const i = e.target.dataset.done; if (!i) return;
  e.target.checked ? done.add(i) : done.delete(i); keep(); $('s-' + i).classList.toggle('done', e.target.checked); tally();
});
addEventListener('storage', e => { if (e.key === DONE) { ticks(); if (job) fillPlan(); } });   // ticked in another tab
new IntersectionObserver(l => { near = l.at(-1).isIntersecting; if (job && !cert && !sel) $('dock').hidden = near; }, {rootMargin: '-90px 0px'}).observe($('plan'));   // while the plan is on the screen, the bar below stays away

// Moving around. The address holds the area, topic or job, so Back works.
const glide = calm.matches ? 'auto' : 'smooth';
const address = key => { if (location.hash.slice(1) !== key) try { key ? location.hash = key : history.pushState(null, '', location.pathname + location.search); } catch {} };
function go(key, move) {
  if (T[key]) { sel = key; area = T[key].area; }
  else if (A[key]) area = key;
  else if (EXAMS.some(c => c.id === key)) { sel = ''; cert = key; const on = EXAMS.find(c => c.id === key).topics, n = a => on.filter(i => T[i].area === a).length; area = Object.keys(A).reduce((a, b) => n(b) > n(a) ? b : a); }   // open the area that it covers most
  else { const plan = JOBS.find(j => j.id === key); sel = cert = ''; job = plan ? key : ''; if (plan) area = T[plan.ends.at(-1)].area; }
  paint(); address(key);
  if (move === 'map') $('map').scrollIntoView({block: 'start', behavior: glide});
  if (move === 'area') $('a-' + area).scrollIntoView({block: 'start', behavior: glide});
  if (move === 'topic' && T[key]) $('t-' + key).scrollIntoView({block: 'center', behavior: glide});
  if ((move === 'near' || move === 'topic') && T[key]) { const r = $('t-' + key).getBoundingClientRect(), low = $('dock').getBoundingClientRect().top - 14; if (move === 'near' && r.bottom > low) scrollBy({top: r.bottom - low, behavior: glide}); }
}
function clear() { if (sel) sel = ''; else cert = ''; paint(); address(cert || job); }
const showAll = () => { $('more')?.remove(); document.querySelector('.short')?.classList.remove('short'); };   // the certifications that a phone leaves out at first
function toPlan(at) {
  const e = $(at || 'plan'); sel = cert = ''; paint(); address(job); if (at && !e.offsetParent) showAll();
  e.scrollIntoView({block: at && at !== 'certs' ? 'center' : 'start', behavior: glide});
}
function closePlan(stay) {   // the map stays where it is on the screen, or the page goes back to the top
  const y = $('map').getBoundingClientRect().top; go('');
  if (stay) scrollBy(0, $('map').getBoundingClientRect().top - y); else { scrollTo({top: 0}); $('job').focus({preventScroll: true}); }
}
addEventListener('hashchange', () => { const k = location.hash.slice(1); if (!ready || (T[k] ? k === sel && area === T[k].area : A[k] ? k === area : k === (cert || job) && !sel)) return; go(k, T[k] ? 'topic' : A[k] ? 'area' : ''); });
document.querySelector('main').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'clear') clear();
  else if (b.id === 'shut' || b.id === 'leave') closePlan(b.id === 'leave');
  else if (b.id === 'see') $('map').scrollIntoView({block: 'start', behavior: glide});
  else if (b.id === 'more') { const l = b.previousElementSibling; showAll(); l.children[5].querySelector('a').focus({preventScroll: true}); }
  else if (b.id === 'exams') $('certs').scrollIntoView({block: 'start', behavior: glide});
  else if (b.dataset.cert) go(b.dataset.cert, 'map');
  else if (b.dataset.job) { go(b.dataset.job); toPlan(); }
  else if (b.dataset.plan !== undefined) toPlan(b.dataset.plan);
  else if (b.dataset.more) { const i = b.dataset.more, on = !opened.delete(i); if (on) opened.add(i); b.setAttribute('aria-expanded', String(on)); const step = b.closest('.step'); if (on) step.insertAdjacentHTML('beforeend', stepMore(T[i])); else step.querySelector('.rest').remove(); }
  else if (b.dataset.go) go(b.dataset.go, T[b.dataset.go] ? 'topic' : 'area');
  else if (b.dataset.k) go(b.dataset.k, 'area');
  else if (b.dataset.t) b.dataset.t === sel ? clear() : go(b.dataset.t, 'near');
  else if (b.id === 'top') job ? $('map').scrollIntoView({block: 'start', behavior: glide}) : scrollTo({top: 0, behavior: glide});
  else if (b.id === 'every') { every = !every; paint(); if (!every) $('a-' + area).scrollIntoView({block: 'start'}); }
  else if (b.id === 'prev' || b.id === 'next') { const k = Object.keys(A), i = k.indexOf(area) + (b.id === 'next' ? 1 : -1); go(k[(i + k.length) % k.length], 'area'); }
});
$('dock').addEventListener('change', e => { if (e.target.id !== 'free') return; freeOnly = e.target.checked; $('dock').querySelector('.links').outerHTML = linkList(T[sel]); });
// Point at a box or a link to see just its lines
for (const kind of ['mouseover', 'focusin']) $('areas').addEventListener(kind, e => {
  const b = e.target.closest('.node,.port'), net = e.target.closest('.net'); if (!net) return;
  for (const p of net.querySelectorAll('.joins path,.mid path[data-a]')) p.classList.toggle('hot', !!b && (b.dataset.k ? p.dataset.k === b.dataset.k && b.parentNode.classList.contains(p.dataset.d) : [p.dataset.n, p.dataset.a, p.dataset.b].includes(b.dataset.t)));
});
$('job').addEventListener('change', e => go(e.target.value));
$('cert').addEventListener('change', e => {
  if (!e.target.value) { sel = cert = ''; paint(); address(job); return; }
  go(e.target.value); const y = id => $(id).getBoundingClientRect().top;
  if (y('dock') - y('map') < 260) $('map').scrollIntoView({block: 'start', behavior: glide});   // the yellow topics should be in sight
});

function search() {
  const words = $('q').value.toLowerCase().split(/\s+/).filter(Boolean), box = $('hits');
  box.hidden = !words.length; if (!words.length || !ready) return;
  const has = s => words.every(w => s.toLowerCase().includes(w)), hit = t => t.links.find(l => has(`${l.title} ${l.by}`));
  const score = t => t.name.toLowerCase().startsWith(words[0]) ? 0 : has(t.name) ? 1 : has(t.about) ? 2 : has(`${t.name} ${t.about} ${A[t.area].name}`) ? 3 : hit(t) ? 4 : 9;
  const hits = ids.map(i => [score(T[i]), T[i]]).filter(h => h[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 9);
  const exams = EXAMS.filter(c => has(`${c.name} ${c.by} ${c.note || ''} certification`)).slice(0, 6);
  box.innerHTML = exams.map(c => `<button type="button" data-cert="${c.id}">${esc(c.name)}<span>Certification from ${esc(c.by)}. See what its exam covers</span></button>`).join('') + hits.map(([s, t]) => `<button type="button" data-t="${t.id}">${esc(t.name)}<span>${esc(A[t.area].name)}. ${s === 4 ? 'Link: ' + esc(hit(t).title) : esc(t.about)}</span></button>`).join('') || (exams.length ? '' : '<p>Nothing on the map mentions that yet.</p>');
}
const closeHits = () => { $('hits').hidden = true; };
$('q').addEventListener('input', search); $('q').addEventListener('focus', search);
$('hits').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { closeHits(); $('q').value = ''; if (b.dataset.cert) return go(b.dataset.cert, 'map'); go(b.dataset.t, 'topic'); $('t-' + b.dataset.t).focus({preventScroll: true}); } });
document.querySelector('.find').addEventListener('keydown', e => {
  const all = [...$('hits').querySelectorAll('button')], i = all.indexOf(document.activeElement);
  if (e.key === 'Escape') { $('q').focus(); closeHits(); }
  if ($('hits').hidden || !all.length) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); all[Math.min(i + 1, all.length - 1)].focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); (all[i - 1] || $('q')).focus(); }
  if (e.key === 'Enter' && i < 0) { e.preventDefault(); all[0].click(); }
});
document.addEventListener('pointerdown', e => { if (!e.target.closest('.find')) closeHits(); });

// Everything as a list, built the first time it is opened
function fillList() {
  if (!$('all').open || !loaded || $('list').childElementCount) return;
  const line = l => `${anchor(l)} <i>${esc(l.by)}, ${esc(l.price)}, ${esc(l.time)}</i>`;
  const lines = t => (t.first ? `<li><b>Start with this:</b> ${line(t.first)}<i class="why">${esc(t.first.why)}</i></li>` : '') + t.links.filter(l => l !== t.first).map(l => `<li>${line(l)}</li>`).join('');
  $('list').innerHTML = Object.values(A).map(a => `<h3>${esc(a.name)}</h3>${a.ids.map(i => `<h4>${esc(T[i].name)}</h4><ul>${lines(T[i]) || '<li><i>No links here yet.</i></li>'}</ul>`).join('')}`).join('');
}
$('all').addEventListener('toggle', fillList);

fetch('topics.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(data => {
  setup(data);
  const k = location.hash.slice(1);
  if (T[k] || A[k] || JOBS.some(j => j.id === k) || EXAMS.some(c => c.id === k)) go(k, T[k] ? 'topic' : A[k] ? 'area' : ''); else paint();
  const watch = new ResizeObserver(draw); watch.observe($('field')); watch.observe($('areas'));
  document.fonts?.ready.then(draw);
  const links = loadLinks().then(() => { loaded = true; fillList(); }, () => { failed = true; }).then(() => { if (job) fillPlan(); if (sel) paint(); });
  if (job && performance.getEntriesByType('navigation')[0]?.type !== 'reload') {   // a link to a plan: open the page there, and hold it there while the font and the links arrive
    let still = true; for (const k of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(k, () => { still = false; }, {once: true, passive: true});
    const land = () => { if (still && job) $('plan').scrollIntoView(); };
    land(); Promise.all([document.fonts?.ready, links]).then(land);
  }
}).catch(() => { const w = $('wait'); if (w) w.textContent = "The topics didn't load. Reload the page to try again."; });
}
