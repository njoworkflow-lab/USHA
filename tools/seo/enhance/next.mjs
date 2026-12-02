// /next/: the prototype of the elevated home page and its module pages, in
// English (/next/), Russian (/ru/next/) and Arabic (/ar/next/, right to left).
// It stands on the live world: the night galaxy (next.js draws it in WebGL),
// USHA in her team's glass (usha-glass.webp) with her live eyes (pages.mjs,
// likeness.js) and her eight office leads (team/*.webp).
// Copy: next-copy.mjs. Styles: next.css. Behaviour: next.js.
//
// THE BUDGET
//   home          at most 7 screens at 390 x 844 (the footer aside) and at
//                 most 700 words visible without a tap
//   a module page at most 4 screens and 350 words
//   no pinned scroll scene; no screen of empty dark
//
// THE FOUR QUESTIONS, in this order, on every page
//   what is it          the hero line
//   what do I get       the stage and "on your desk" / "what you get"
//   why believe it      a worked example, the count, a truth label
//   what do I do now    the free week
//
// THE MODULE PATTERN (learned once, used everywhere; at 360 px one column)
//   1 number and name            mono label, 12.5 px
//   2 one-line value             display type, one bold phrase in the tone
//   3 what you get               outputs on a timeline: when, what
//   4 a worked example           one stage the visitor touches
//   5 proof and the truth label  live today / her team / being built / partner
//   6 how to start               the free week, and the next page
//   On the home page a module is 1, 2, 4, 5 and a link to its own page.
//
// THE VALUES THE VISITOR LEAVES WITH, and where each is proven
//   she runs the work, you approve     hero; the Office ("Your approval")
//   a team, not a chatbot              "Her company" stage; 15 offices, 42
//   it takes ten minutes a day         hero fact; /thread/
//   everyone around you is informed    "Around your company"; /hub/, /crm/
//   honest about what exists           truth labels; 428 of 492; /score/

import { likeness } from './pages.mjs';
import { COPY, MODULES } from './next-copy.mjs';

export { COPY, MODULES };

// ---------- the eight leads: one render, one colour, one office each ----------
// box: the body inside the 640 px render; eyes: the baked eyes (for the blink
// lids); lid: the body colour just above and below an eye.
export const TEAM = {
  strategy: { c: '#9B7BFF', size: [631, 640], box: [146, 24, 494, 606], eyes: [[266, 217, 290, 264], [356, 217, 381, 264]], lid: ['#492e9f', '#734cc8'] },
  finance: { c: '#2FD0B5', size: [630, 640], box: [103, 75, 523, 584], eyes: [[245, 224, 271, 274], [355, 224, 381, 274]], lid: ['#297c70', '#42a58a'] },
  operations: { c: '#4C97FF', size: [633, 640], box: [26, 142, 607, 535], eyes: [[243, 259, 274, 314], [365, 259, 396, 314]], lid: ['#003da4', '#0772e2'] },
  people: { c: '#FF8FA8', size: [635, 640], box: [132, 159, 510, 523], eyes: [[261, 277, 285, 321], [359, 276, 383, 321]], lid: ['#d6657f', '#f08595'] },
  growth: { c: '#B4EC3C', size: [635, 640], box: [90, 86, 537, 572], eyes: [[246, 238, 272, 288], [352, 239, 378, 288]], lid: ['#63a619', '#8ac913'] },
  sales: { c: '#F6B53F', size: [633, 640], box: [88, 96, 543, 568], eyes: [[243, 215, 272, 273], [366, 215, 395, 273]], lid: ['#a8660b', '#d7900c'] },
  tech: { c: '#D6ECF5', size: [631, 640], box: [87, 99, 548, 570], eyes: [[244, 228, 270, 278], [357, 228, 383, 278]], lid: ['#a3c7d8', '#b1d8e2'] },
  risk: { c: '#F0476A', size: [640, 622], box: [95, 58, 550, 575], eyes: [[247, 219, 274, 271], [361, 219, 388, 271]], lid: ['#59041a', '#69011a'] },
};
export const TEAM_IDS = Object.keys(TEAM);
const CAST = ['strategy', 'finance', 'sales', 'operations', 'risk'];

const BASE = { en: '/next/', ru: '/ru/next/', ar: '/ar/next/' };
export const nextUrls = (lang) => ({ home: BASE[lang], ...Object.fromEntries(MODULES.map((m) => [m, `${BASE[lang]}${m}/`])) });

const pc = (n) => `${Math.round(n * 1000) / 10}%`;
const arr = '<i class="nx-arr" aria-hidden="true">→</i>';

export function parts({ c, team, body, ask, free, u, n }) {
  // one lead: the render cropped to its body, two lids that blink, a glow in the office colour
  const L = (id, { cls = '', style = '', eager = false, i = 0 } = {}) => {
    const t = TEAM[id], [W, H] = t.size, [x0, y0, x1, y1] = t.box, bw = x1 - x0, bh = y1 - y0;
    const lids = t.eyes.map(([a, b, cc, d]) => `<i style="left:${pc((a - 3 - x0) / bw)};top:${pc((b - 4 - y0) / bh)};width:${pc((cc - a + 6) / bw)};height:${pc((d - b + 8) / bh)}"></i>`).join('');
    return `<span class="nt${cls ? ` ${cls}` : ''}" data-id="${id}" dir="ltr" style="--c:${t.c};--ar:${(bw / bh).toFixed(4)};--l1:${t.lid[0]};--l2:${t.lid[1]};--i:${i}${style ? `;${style}` : ''}"><span class="nt-g"></span><span class="nt-f"><span class="nt-b"><img src="${team[id]}" alt="" width="${W}" height="${H}" decoding="async"${eager ? '' : ' loading="lazy"'} style="width:${pc(W / bw)};left:${pc(-x0 / bw)};top:${pc(-y0 / bh)}"><span class="nt-l">${lids}</span></span></span></span>`;
  };
  // USHA: the glass body (two sizes, the browser picks) under her live eyes
  const me = (cls, sizes, eager = false) => `<span class="nx-u ${cls}" dir="ltr">${likeness('').replace(/<img [^>]*>/, `<img src="${body.s}" srcset="${body.s} 540w, ${body.l} 1080w" sizes="${sizes}" alt="" width="1080" height="756" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`)}</span>`;
  const tag = (text, kind = 'team') => `<span class="nx-tag nx-tag-${kind}"><i></i>${text}</span>`;
  const more = (href, text) => `<a class="nx-more" href="${href}">${text}${arr}</a>`;
  const cta = `<div class="nx-cta"><a class="nx-btn nx-btn-p" href="${free}">${c.freeLong}${arr}</a><a class="nx-btn nx-btn-g" href="${ask}"><span class="nx-live"></span>${c.ask}</a></div>`;
  const dot = (id) => `<i style="--c:${TEAM[id].c}"></i>`;
  return { L, me, tag, more, cta, dot, c, u, n, free, ask };
}

// ---------- the stages (each used on the home page or on its module page) ----------
function officeStage(p) {
  const { c, L, me } = p, o = c.office;
  const cast = CAST.map((id, i) => `<span class="nx-of-seat" data-who="${id}" style="--n:${i}">${L(id, { i })}<small>${c.off[id][0]}</small></span>`).join('');
  const beats = o.beats.map(([who, ch, say, num], i) => `<li class="nx-beat" data-i="${i}" data-who="${who}" style="--c:${who === 'usha' ? '#FF6A2B' : who === 'you' ? '#F3EEE8' : TEAM[who].c}"><p class="nx-beat-k"><b dir="ltr">${i + 1}/9</b>${ch}</p><p class="nx-beat-w"><i></i>${who === 'usha' ? o.who.usha : who === 'you' ? o.who.you : o.who.lead.replace('{n}', c.off[who][0])}</p><p class="nx-beat-s">${say}</p>${who === 'you' ? `<button type="button" class="nx-btn nx-btn-p nx-yes">${o.yes}${arr}</button>` : `<p class="nx-beat-n">${num}</p>`}</li>`).join('');
  return `<div class="nx-of rv" id="nxOffice" data-beat="0">
<div class="nx-of-a"><div class="nx-pips" aria-hidden="true">${o.beats.map(() => '<i><b></b></i>').join('')}</div>
<ol class="nx-beats nx-card" aria-live="polite">${beats}</ol>
<div class="nx-of-ctl"><button type="button" class="nx-step" data-d="-1" aria-label="${o.prev}"><i></i></button><button type="button" class="nx-play"><i aria-hidden="true"></i><span data-play="${o.play}" data-pause="${o.pause}" data-again="${o.again}">${o.play}</span></button><button type="button" class="nx-step nx-step-n" data-d="1" aria-label="${o.next}"><i></i></button></div></div>
<div class="nx-of-b"><div class="nx-of-stage" aria-hidden="true"><div class="nx-pool"></div><svg class="nx-of-beam" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>${me('nx-fu', '(min-width:900px) 170px, 130px')}<div class="nx-of-seats">${cast}</div></div>
<div class="nx-memo" data-open="0"><p class="nx-memo-k">${o.memoK}<span>${c.example}</span></p><p class="nx-memo-v">${o.verdict}</p>
<dl>${o.memo.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join('')}</dl>
<p class="nx-memo-st"><i></i>${o.stamp}</p></div>
<p class="nx-memo-seal"><b>${o.memoK}</b>${o.seal}</p></div>
</div>`;
}

function stages(bar, at) {
  return `<ol class="nx-stg">${bar.map((s, i) => `<li${i < at ? ' class="done"' : i === at ? ' class="on" aria-current="step"' : ''}>${s}</li>`).join('')}</ol>`;
}

function dots(c, of, alt) {
  return `<p class="nx-big" aria-live="polite"><b dir="ltr">428</b><span>${of}</span></p>
<canvas class="nx-dots" width="656" height="192" role="img" aria-label="${alt}"></canvas>`;
}

// ---------- the home page ----------
export function nextHome(ctx) {
  const p = parts(ctx), { c, L, me, tag, more, cta, dot, u, n } = p;
  const section = (id, num, s, body, foot, tone) => `<section class="nx-s" id="${id}" data-tone="${tone}" aria-labelledby="${id}-h"><div class="nx-w">
<header class="nx-sh rv"><p class="nx-k"><b>${num}</b>${s.k}</p><h2 id="${id}-h">${s.h2}</h2><p class="nx-lead">${s.lead}</p></header>
${body}
<footer class="nx-sf rv">${foot}</footer>
</div></section>`;

  // the hero: her team stands behind her in an arc (far ones smaller and dimmer)
  const ARC = [[208, 'operations'], [170, 'strategy'], [138, 'people'], [108, 'finance'], [72, 'tech'], [42, 'sales'], [10, 'growth'], [-28, 'risk']];
  const arc = ARC.map(([deg, id], i) => {
    const a = deg * Math.PI / 180, x = 50 + Math.cos(a) * 43, y = 54 - Math.sin(a) * 44, near = (1 - Math.sin(a)) / 2; // 0 far (top) .. 1 near
    return L(id, { cls: 'nx-ha', eager: true, i, style: `left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--z:${near.toFixed(2)}` });
  }).join('');
  const h = c.hero;
  const hero = `<section class="nx-hero" id="top" data-tone="ember"><div class="nx-w nx-hero-in">
<div class="nx-hv"><div class="nx-hs" aria-hidden="true"><div class="nx-pool"></div>${arc}${me('nx-hu', '(min-width:900px) 420px, 232px', true)}</div>
<p class="nx-legend"><span>${h.legend}</span>${TEAM_IDS.map((id) => `<b>${dot(id)}${c.off[id][0]}</b>`).join('')}</p></div>
<div class="nx-ht">
<p class="nx-k nx-hk"><b>${h.k[0]}</b>${h.k[1]}</p>
<h1>${h.h1}</h1>
<p class="nx-sub">${h.sub}</p>
${cta}
<ul class="nx-facts">${h.facts.map(([a, b, t]) => `<li><b dir="ltr">${a}<small>${b.startsWith('/') ? b : ''}</small></b><span>${b.startsWith('/') ? '' : `<em>${b}</em> `}${t}</span></li>`).join('')}</ul>
</div>
</div></section>`;

  // 01 her company: eight leads around her; a tap brings one forward
  const t = c.team;
  const orbit = TEAM_IDS.map((id, i) => `<button type="button" class="nx-ob" data-i="${i}" data-id="${id}" aria-label="${c.off[id][1]}">${L(id, { i })}</button>`).join('');
  const cards = TEAM_IDS.map((id, i) => `<div class="nx-oc" data-i="${i}" style="--c:${TEAM[id].c}"><h3>${c.off[id][1]}</h3><dl><div><dt>${t.reads}</dt><dd>${c.off[id][2]}</dd></div><div><dt>${t.desk}</dt><dd><ul class="nx-list">${c.off[id][3].map((x) => `<li>${x}</li>`).join('')}</ul></dd></div></dl></div>`).join('');
  const teamS = section('team', '01', t,
    `<div class="nx-orbit rv" id="nxOrbit" dir="ltr"><div class="nx-pool"></div>${me('nx-ou', '(min-width:900px) 200px, 160px')}<div class="nx-ol">${orbit}</div>
<button type="button" class="nx-arrow nx-arrow-l" data-d="-1" aria-label="${t.prev}"><i></i></button><button type="button" class="nx-arrow nx-arrow-r" data-d="1" aria-label="${t.next}"><i></i></button></div>
<div class="nx-ocs nx-card rv" aria-live="polite">${cards}</div>`,
    `${tag(t.tag)}<span class="nx-stat">${t.stat}</span>${more(u.people, t.more)}`, 'violet');

  // 02 the office: a recorded mission, playable
  const office = section('office', '02', c.office, officeStage(p), `${tag(c.office.tag, 'note')}${more(u.cases, c.office.more)}`, 'ember');

  // 03 around your company: who hears from her, and the CRM
  const r = c.reach;
  const reach = section('reach', '03', r,
    `<div class="nx-reach rv"><div class="nx-rh nx-card"><p class="nx-get-k">${r.hubK}</p>
<ul class="nx-rows">${r.rows.map(([id, name, gets], i) => `<li style="--c:${TEAM[id].c}"><span class="nx-row-a">${L(id, { i })}</span><span><b>${name}</b><small>${gets}</small></span></li>`).join('')}</ul>
<p class="nx-note">${r.sig}</p>${more(n.hub, r.hubMore)}</div>
<div class="nx-rc nx-card"><p class="nx-get-k">${r.crmK}<span class="nx-ex">${c.example}</span></p>${stages(r.stages, 1)}
<dl class="nx-kv">${r.rec.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
<p class="nx-note">${r.crmLine}</p>${more(n.crm, r.crmMore)}</div></div>`,
    `${tag(r.tag)}${tag(r.tag2, 'note')}`, 'sapphire');

  // 04 against the market
  const pr = c.proof;
  const proof = section('proof', '04', pr,
    `<div class="nx-score rv" id="nxScore">${dots(c, pr.of, pr.alt)}<p class="nx-split">${pr.split}</p></div>`,
    `${tag(pr.tag, 'note')}${more(n.score, pr.more)}`, 'ember');

  // 05 the start: the free week, and one page for each part
  const s = c.start;
  const idx = [['thread', n.thread], ['hub', n.hub], ['crm', n.crm], ['score', n.score], ['plans', n.plans], ['how', u.how], ['cases', u.cases], ['people', u.people]].map(([k, href]) => `<li><a href="${href}">${s.idx[k]}${arr}</a></li>`).join('')
    + `<li><a href="${u.brains}" dir="ltr">BRAINS${arr}</a></li><li><a href="${u.premiere}" dir="ltr">PREMIERE${arr}</a></li>`;
  const start = `<section class="nx-s nx-start" id="start" data-tone="teal" aria-labelledby="start-h"><div class="nx-w">
<div class="nx-st-a"><div class="nx-st-stage rv" aria-hidden="true"><div class="nx-pool"></div>${TEAM_IDS.map((id, i) => L(id, { cls: 'nx-sa', i })).join('')}${me('nx-su', '210px')}</div>
<header class="nx-sh rv"><p class="nx-k"><b>05</b>${s.k}</p><h2 id="start-h">${s.h2}</h2><p class="nx-lead">${s.lead}</p></header></div>
<div class="nx-st-b"><ol class="nx-week rv">${s.week.map(([d, a, b]) => `<li><b><small>${s.day}</small>${d}</b><span><strong>${a}</strong> ${b}</span></li>`).join('')}</ol>
<div class="rv">${cta}</div>
<p class="nx-fine rv">${s.fine}</p></div>
<nav class="nx-idx rv" aria-labelledby="idx-h"><p class="nx-get-k" id="idx-h">${s.idxK}</p><ul>${idx}</ul></nav>
</div></section>`;

  return hero + teamS + office + reach + proof + start;
}

// ---------- a module page: the same six steps, one stage each ----------
function example(id, p) {
  const { c, L, me, dot } = p, m = c.mod[id];
  if (id === 'thread') {
    return `<div class="nx-thread" id="nxThread">
<div class="nx-th-top"><span class="nx-th-av">${me('nx-tu', '36px')}</span><span class="nx-th-n"><b>${m.top[0]}</b><small>${m.top[1]}</small></span><span class="nx-ex">${c.example}</span></div>
<div class="nx-msg"><p class="nx-msg-k">${m.msgK}</p><ul>${m.msg.map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`).join('')}</ul></div>
<div class="nx-dc" data-state="open"><p class="nx-dc-k">${m.dcK}</p><p class="nx-dc-q">${m.q}</p><p class="nx-dc-p">${m.p}</p>
<div class="nx-dc-b"><button type="button" data-a="yes">${m.b[0]}</button><button type="button" data-a="no">${m.b[1]}</button><button type="button" data-a="ask">${m.b[2]}</button></div>
<p class="nx-dc-r" data-r="yes" hidden>${m.r.yes}</p>
<p class="nx-dc-r" data-r="no" hidden>${m.r.no}</p>
<p class="nx-dc-r" data-r="ask" hidden>${m.r.ask} <button type="button" class="nx-dc-then" data-a="yes">${m.then}</button></p>
<button type="button" class="nx-dc-again" data-a="open" hidden>${m.again}</button></div>
</div>`;
  }
  if (id === 'hub') {
    return `<div class="nx-hub" id="nxHub">${m.rows.map(([oid, name, auto, yes, never], i) => `<div class="nx-hr" style="--c:${TEAM[oid].c}"><button type="button" class="nx-hr-b" aria-expanded="false" aria-controls="nxHub${i}"><span class="nx-row-a">${L(oid, { i })}</span><span class="nx-hr-n">${name}</span><span class="nx-hr-x" aria-hidden="true"></span></button>
<div class="nx-hr-d" id="nxHub${i}"><div><dl><div class="a"><dt>${m.cols[0]}</dt><dd>${auto}</dd></div><div class="y"><dt>${m.cols[1]}</dt><dd>${yes}</dd></div><div class="n"><dt>${m.cols[2]}</dt><dd>${never}</dd></div></dl></div></div></div>`).join('')}</div>`;
  }
  if (id === 'crm') {
    const tabs = m.tabs.map((x, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-i="${i}">${x}</button>`).join('');
    return `<div class="nx-crm nx-card" id="nxCrm"><div class="nx-crm-h"><span class="nx-row-a">${L('sales', {})}</span><span><b>${m.cust[0]}</b><small>${m.cust[1]}</small></span><span class="nx-ex">${c.example}</span></div>
${stages(m.stages, 2)}
<div class="nx-tabs" role="tablist" aria-label="${m.name}">${tabs}</div>
<div class="nx-pps"><div class="nx-pp" data-i="0" role="tabpanel"><ol class="nx-tl">${m.tl.map(([when, what, note]) => `<li><time>${when}</time><b>${what}</b><span>${note}</span></li>`).join('')}</ol></div>
<div class="nx-pp" data-i="1" role="tabpanel"><dl class="nx-kv">${m.deal.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
<div class="nx-pp" data-i="2" role="tabpanel"><dl class="nx-kv">${m.see.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></div>
<p class="nx-note">${m.own}</p></div>`;
  }
  if (id === 'score') {
    const cols = ['#FF6A2B', '#B9B2C8', '#8D879A'];
    return `<div class="nx-score" id="nxScore">${dots(c, m.of, m.alt)}
<div class="nx-bars" role="radiogroup" aria-label="${m.compare}">${m.bars.map(([name, shown, nn], i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-n="${nn}" style="--c:${cols[i]};--p:${(nn / 492 * 100).toFixed(1)}%"><span>${name}</span><b>${shown}</b><i></i></button>`).join('')}</div></div>`;
  }
  // plans
  const tabs = m.plans.map(([nm], i) => `<button type="button" role="tab" aria-selected="${i === 1}" data-i="${i}" dir="ltr">${nm}</button>`).join('');
  return `<div class="nx-plans nx-card" id="nxPlans"><div class="nx-tabs" role="tablist" aria-label="${m.name}">${tabs}</div>
<div class="nx-pps">${m.plans.map(([, line, items, who], i) => `<div class="nx-pp" data-i="${i}" role="tabpanel"><h3>${line}</h3><ul class="nx-list">${items.map((x) => `<li>${x}</li>`).join('')}</ul><p class="nx-pp-w"><b>${m.for}</b>${who}</p></div>`).join('')}</div></div>`;
}

const MOD_LEAD = { thread: 'people', hub: 'strategy', crm: 'sales', score: 'risk', plans: 'finance' };
const MOD_TONE = { thread: 'gold', hub: 'sapphire', crm: 'gold', score: 'ember', plans: 'teal' };
export function nextModule(id, ctx) {
  const p = parts(ctx), { c, L, me, tag, more, cta, u, n } = p, m = c.mod[id], M = c.mod;
  const i = MODULES.indexOf(id), nextId = MODULES[(i + 1) % MODULES.length];
  const num = String(i + 1).padStart(2, '0');
  const step = (k, label, body, cls = '') => `<section class="nx-ms${cls}" aria-labelledby="m-${k}"><h2 class="nx-mk" id="m-${k}"><b>${label}</b></h2>${body}</section>`;
  return `<article class="nx-s nx-mod" id="mod" data-tone="${MOD_TONE[id]}" data-mod="${id}"><div class="nx-w">
<header class="nx-mh"><div class="nx-mv" aria-hidden="true"><div class="nx-pool"></div>${me('nx-mu', '190px', true)}${L(MOD_LEAD[id], { cls: 'nx-ml', eager: true })}</div>
<div><a class="nx-back" href="${n.home}">${arr}${M.back}</a><p class="nx-k"><b>${num}</b>${m.name}</p><h1>${m.title}</h1><p class="nx-lead">${m.lead}</p></div></header>
${step('get', M.get, `<ol class="nx-get">${m.get.map(([when, what, text]) => `<li><b>${when}</b><em>${what}</em><span>${text}</span></li>`).join('')}</ol>`, ' rv')}
${step('ex', M.ex, `<p class="nx-mp">${m.exP}</p>${example(id, p)}`, ' rv')}
${step('proof', M.proof, `<p class="nx-mp">${m.proof}</p><p class="nx-sf">${m.tags.map(([kind, text]) => tag(text, kind)).join('')}</p>`, ' rv')}
${step('start', M.start, `<p class="nx-mp">${M.startP}</p>${cta}${id === 'plans' ? more(u.plans, m.full) : ''}
<a class="nx-nextp" href="${n[nextId]}"><small>${M.next}</small><b>${c.mod[nextId].name}</b>${arr}</a>`, ' rv')}
</div></article>`;
}
