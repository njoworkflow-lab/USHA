// /next/: the prototype of the elevated home page (English first).
// One short overview page on the live world: the night galaxy (next.js draws
// it in WebGL), USHA's real likeness (pages.mjs, likeness.js) and her eight
// office leads (team/*.webp). Every section follows one pattern the visitor
// learns once: number and name, one-line value, a stage that explains by
// being touched, what you get, a truth label and the way deeper.
// Copy: model v4 (control-room/next/work/model-v4.md). Styles: next.css.
//
// The budget this page is held to:
//   at most 12 screens of content at 390 x 844 (the footer aside), at most
//   1,100 words visible without a tap. Depth lives on the pages it links to.

import { likeness } from './pages.mjs';

// ---------- the eight leads: one render, one colour, one office each ----------
// box: the body inside the 640 px render; eyes: the baked eyes (for the blink
// lids); lid: the body colour just above and below an eye.
export const TEAM = {
  strategy: { name: 'Strategy', c: '#9B7BFF', size: [631, 640], box: [146, 24, 494, 606], eyes: [[266, 217, 290, 264], [356, 217, 381, 264]], lid: ['#492e9f', '#734cc8'] },
  finance: { name: 'Finance', c: '#2FD0B5', size: [630, 640], box: [103, 75, 523, 584], eyes: [[245, 224, 271, 274], [355, 224, 381, 274]], lid: ['#297c70', '#42a58a'] },
  operations: { name: 'Operations', c: '#4C97FF', size: [633, 640], box: [26, 142, 607, 535], eyes: [[243, 259, 274, 314], [365, 259, 396, 314]], lid: ['#003da4', '#0772e2'] },
  people: { name: 'People', c: '#FF8FA8', size: [635, 640], box: [132, 159, 510, 523], eyes: [[261, 277, 285, 321], [359, 276, 383, 321]], lid: ['#d6657f', '#f08595'] },
  growth: { name: 'Growth', c: '#B4EC3C', size: [635, 640], box: [90, 86, 537, 572], eyes: [[246, 238, 272, 288], [352, 239, 378, 288]], lid: ['#63a619', '#8ac913'] },
  sales: { name: 'Sales', c: '#F6B53F', size: [633, 640], box: [88, 96, 543, 568], eyes: [[243, 215, 272, 273], [366, 215, 395, 273]], lid: ['#a8660b', '#d7900c'] },
  tech: { name: 'Technology', c: '#D6ECF5', size: [631, 640], box: [87, 99, 548, 570], eyes: [[244, 228, 270, 278], [357, 228, 383, 278]], lid: ['#a3c7d8', '#b1d8e2'] },
  risk: { name: 'Risk', c: '#F0476A', size: [640, 622], box: [95, 58, 550, 575], eyes: [[247, 219, 274, 271], [361, 219, 388, 271]], lid: ['#59041a', '#69011a'] },
};
export const TEAM_IDS = Object.keys(TEAM);

const pc = (n) => `${Math.round(n * 1000) / 10}%`;
// one lead: the render cropped to its body, two lids that blink, a glow in the office colour
function lead(id, url, { cls = '', style = '', eager = false, i = 0 } = {}) {
  const t = TEAM[id], [W, H] = t.size, [x0, y0, x1, y1] = t.box, bw = x1 - x0, bh = y1 - y0;
  const lids = t.eyes.map(([a, b, c, d]) => `<i style="left:${pc((a - 3 - x0) / bw)};top:${pc((b - 4 - y0) / bh)};width:${pc((c - a + 6) / bw)};height:${pc((d - b + 8) / bh)}"></i>`).join('');
  return `<span class="nt nt-${id}${cls ? ` ${cls}` : ''}" data-id="${id}" style="--c:${t.c};--ar:${(bw / bh).toFixed(4)};--l1:${t.lid[0]};--l2:${t.lid[1]};--i:${i}${style ? `;${style}` : ''}"><span class="nt-g"></span><span class="nt-f"><span class="nt-b"><img src="${url[id]}" alt="" width="${W}" height="${H}" decoding="async"${eager ? '' : ' loading="lazy"'} style="width:${pc(W / bw)};left:${pc(-x0 / bw)};top:${pc(-y0 / bh)}"><span class="nt-l">${lids}</span></span></span></span>`;
}

// ---------- copy ----------
export const NEXT_META = {
  title: 'USHA by NJO · The algorithm that understands algorithms',
  description: 'USHA is the CEO of the team that runs your company\'s work: finance, supply, people, sales, growth, technology and risk under one head. One thread, about ten minutes of your day. You stay the boss.',
};

const READS = [
  ['feed', 'The feed', 'Feed', 'growth', 'Whether your brand is shown to people who were not looking.', 'Content and creator money that nobody sees.'],
  ['search', 'Search', 'Search', 'growth', 'Whether you are found when they are looking: Google, Yandex, marketplaces, maps, AI answers.', 'Orders that go to whoever is on page one.'],
  ['auction', 'The auction', 'Auction', 'finance', 'What each visitor costs you, against every rival bidding for him.', 'Ads that sell at a loss.'],
  ['buyer', 'The buyer\'s seconds', 'Buyer', 'sales', 'Whether your photo, price, reviews and reply win in the few seconds he gives you.', 'Paid traffic that leaves without buying.'],
  ['promises', 'Promises', 'Promises', 'risk', 'What you promised customers, suppliers, banks and shareholders, and whether you keep it.', 'A lost supplier, a called loan, a public complaint.'],
  ['people', 'People', 'People', 'people', 'Who decides what, and whether the right person is in the seat.', 'Decisions that wait on you, and good staff who leave.'],
  ['stock', 'Stock and supply', 'Stock', 'operations', 'Whether you can deliver what you are about to sell, at a cost that leaves a margin.', 'An empty shelf in your best week.'],
  ['cash', 'Cash', 'Cash', 'finance', 'How many weeks you can run, and what each decision does to that number.', 'A profitable company that cannot pay on Thursday.'],
];

const OFFICES = {
  strategy: ['Strategy and Pricing', 'Also runs Intelligence and the Research Lab', ['A strategy each quarter, with trigger numbers', 'Your price architecture and the product cut list', 'A weekly note on every rival move: respond, ignore or exploit']],
  finance: ['Finance', 'Also runs Investor and Board Relations', ['A 13-week cash plan, week by week', 'Profit per product and channel, after fees and ads', 'The board pack and the bank file']],
  operations: ['Operations and Supply', 'Stock, purchasing, suppliers, branches', ['A scorecard for every supplier, each month', 'A should-cost file before any negotiation', 'A stock plan and written procedures']],
  people: ['People and Organisation', 'Roles, hiring, executive search', ['Your organisation chart, with who decides what', 'A shortlist with interview notes for each senior hire', 'A pay benchmark and a 90-day onboarding plan']],
  growth: ['Growth and Media', 'Also runs the Content Studio and Marketplaces', ['A media plan with a kill line on every channel', 'A weekly verdict per channel: keep, fix or pause', 'A month of content, shot and localised']],
  sales: ['Sales and Revenue', 'Also runs Customer Service', ['Your CRM, built and run', 'A weekly pipeline review with your sales manager', 'Scripts, a quote table and a reason for every lost deal']],
  tech: ['Technology, Web and Data', 'Sites, stores, automations, tracking', ['Your site and store, built and kept fast', 'Automations between your systems', 'Tracking you can trust, and a security review']],
  risk: ['Legal-Risk and Risk Review', 'Every exposure priced in money', ['Every figure recomputed before it reaches you', 'A register of contracts, deadlines and risks', 'The file prepared for your licensed lawyer']],
};

const BEATS = [
  ['usha', 'The brief', 'A rival dropped his gift box from AED 85 to 69. Ours is 89. I want the cost of matching him, tonight.', 'Signal: rival price down 19%'],
  ['strategy', 'The digging', 'Two other rivals did not move: 84 and 92. He holds deep stock and is pushing ads. We respond, but not on price alone.', 'AED 69 against 84 and 92'],
  ['finance', 'The digging', 'Matched at AED 71.20, a box earns 20.48 instead of 35.47. We would need 73% more boxes to earn the same.', '+73% units to stand still'],
  ['sales', 'The argument', 'Buyers compare on price first. Hold at 89 and we lose the price buyer. Match him for two weeks.', 'Proposal: match for 14 days'],
  ['operations', 'The argument', 'We cannot serve that. 38 days of stock today, 22 at that pace. The supplier needs 30.', '22 days of stock, 30 to restock'],
  ['risk', 'The risk objection', 'I recomputed both. Matching ends in an empty shelf and a lost rank. Holding still earns in the worst case.', 'Stress test: holding stays positive'],
  ['usha', 'Her decision', 'Hold AED 89. Do not match. He is buying volume he cannot keep. We answer with a 12-piece box under AED 50.', 'One verdict, never a menu'],
  ['you', 'Your approval', 'One thing needs your yes: the 12-piece box and its price. Everything else is inside limits you already set.', ''],
  ['usha', 'The memo', 'Filed. The memo is in your thread and in your record: the verdict, the arithmetic, the stop list and the kill line.', 'In your record, misses included'],
];
const CAST = ['strategy', 'finance', 'sales', 'operations', 'risk'];

const HUB = [
  ['people', 'Your team', 'The weekly management brief: numbers, exceptions, proposed tasks.', 'Drafts, analysis and reminders of their own deadlines.', 'Nothing. Your managers assign the tasks, she never does.', 'An instruction to staff that goes around their manager.'],
  ['operations', 'Your suppliers', 'A monthly scorecard, quotation requests, order follow-ups.', 'Routine follow-ups from templates you approved.', 'First contact with a new supplier, every negotiation range, any commitment.', 'Signing a contract or committing a volume.'],
  ['sales', 'Your customers', 'Replies, order updates, quotes from your price table, review answers.', 'Replies inside your approved rules, order updates.', 'Every refund and discount, and the first message of a campaign.', 'A message without consent, or a robot posing as a person.'],
  ['strategy', 'Your shareholders', 'A one-page letter each quarter, the board pack, the annual meeting pack.', 'Building the pack from the month-end close.', 'Everything that goes to a shareholder, and who is in the room.', 'Taking a side between shareholders.'],
  ['finance', 'Your bank', 'The bank file, the covenant report, the forecast.', 'The model, the drafts, the covenant calculation.', 'The amount, your red lines, every document that leaves.', 'Calling the pack an audit or a valuation.'],
];

const PLANS = [
  ['Core', 'USHA leads your growth.', ['Your marketing and marketplaces, run daily', 'A margin check from Finance on every spend', 'A report each day, a plan each week'], 'A business that first needs its sales engine run properly.'],
  ['Pro', 'USHA leads your growth and your customers.', ['Everything in Core', 'Your CRM, built and run', 'Customer replies, and the hub for customers and suppliers'], 'A business with a sales team and real order flow.'],
  ['Enterprise', 'USHA leads the company\'s work.', ['Everything in Pro', 'The finance, supply, people, risk, investor and technology offices', 'The full hub: your shareholders and your bank'], 'A company that wants the management team itself.'],
];

const DEEPER = (u) => [
  [u.how, 'How she works', 'Approvals, the risk ladder and a month with her.'],
  [u.cases, 'Cases', 'Twelve worked examples, each with its numbers.'],
  [u.people, 'The people', 'NJO\'s senior team and the 700 projects behind her.'],
  [u.plans, 'Plans', 'What each plan covers, and the free week day by day.'],
  [u.brains, 'BRAINS', 'One senior consultant for one hard question.'],
  [u.premiere, 'PREMIERE', 'Test a price or a video on a simulated local audience.'],
];

// ---------- the pattern every section shares ----------
const tag = (text, kind = 'team') => `<span class="nx-tag nx-tag-${kind}"><i></i>${text}</span>`;
const more = (href, text) => `<a class="nx-more" href="${href}">${text}<i aria-hidden="true">→</i></a>`;
function section(id, n, name, h2, lead, body, foot, tone) {
  return `<section class="nx-s" id="${id}" data-tone="${tone}" aria-labelledby="${id}-h"><div class="nx-w">
<header class="nx-sh rv"><p class="nx-k"><b>${n}</b>${name}</p><h2 id="${id}-h">${h2}</h2><p class="nx-lead">${lead}</p></header>
${body}
<footer class="nx-sf rv">${foot}</footer>
</div></section>`;
}

export function nextBody({ team, body, ask, free, u }) {
  // her likeness, plus a gloss layer cut to her own outline (the team's material)
  const me = (cls = '') => `<span class="nx-u ${cls}">${likeness('').replace('{{USHA_BODY}}', body).replace('<span class="xu-ch">', `<span class="nx-gloss" style="-webkit-mask-image:url(${body});mask-image:url(${body})"></span><span class="xu-ch">`)}</span>`;
  const L = (id, o) => lead(id, team, o);

  // the hero: her team stands behind her in an arc (far ones smaller and dimmer)
  const ARC = [[208, 'operations'], [170, 'strategy'], [138, 'people'], [108, 'finance'], [72, 'tech'], [42, 'sales'], [10, 'growth'], [-28, 'risk']];
  const arc = ARC.map(([deg, id], i) => {
    const a = deg * Math.PI / 180, x = 50 + Math.cos(a) * 43, y = 54 - Math.sin(a) * 44, near = (1 - Math.sin(a)) / 2; // 0 far (top) .. 1 near
    return L(id, { cls: 'nx-ha', eager: true, i, style: `left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--z:${near.toFixed(2)}` });
  }).join('');

  const hero = `<section class="nx-hero" id="top" data-tone="ember"><div class="nx-w nx-hero-in">
<div class="nx-hs" id="nxHero" aria-hidden="true"><div class="nx-pool"></div>${arc}${me('nx-hu')}</div>
<div class="nx-ht">
<p class="nx-k nx-hk"><b>USHA</b>by NJO · Gulf, Egypt, Russia</p>
<h1><span>The algorithm</span> <span>that <em>understands</em></span> <span>algorithms.</span></h1>
<p class="nx-sub">Meet USHA: the CEO of the team that runs your company's work. Finance, supply, people, sales, growth, technology and risk under one head. <b>You stay the boss.</b></p>
<div class="nx-cta"><a class="nx-btn nx-btn-p" href="${free}">Start your free week<i aria-hidden="true">→</i></a><a class="nx-btn nx-btn-g" href="${ask}"><span class="nx-live"></span>Ask USHA live</a></div>
<ul class="nx-facts"><li><b>428<small>/492</small></b><span>market capabilities, from day one</span></li><li><b>10<small>min</small></b><span>of your day, in your own messenger</span></li><li><b>Your yes</b><span>on anything that spends, speaks or binds</span></li></ul>
</div>
</div></section>`;

  // 01 what she reads: four forces outside, four gauges inside
  const seg = READS.map(([id, , short, office], i) => {
    const a0 = (-180 + i * 45 + 3) * Math.PI / 180, a1 = (-180 + (i + 1) * 45 - 3) * Math.PI / 180, am = (-180 + i * 45 + 22.5) * Math.PI / 180, R = 92, RL = 126;
    const p = (r, a) => `${(160 + r * Math.cos(a)).toFixed(1)} ${(160 + r * Math.sin(a)).toFixed(1)}`;
    return `<g class="nx-rg" data-i="${i}" style="--c:${TEAM[office].c}"><path class="nx-rh" d="M${p(52, a0)} L${p(158, a0)} A158 158 0 0 1 ${p(158, a1)} L${p(52, a1)} A52 52 0 0 0 ${p(52, a0)}Z"/><path class="nx-ra" d="M${p(R, a0)} A${R} ${R} 0 0 1 ${p(R, a1)}"/><circle class="nx-rd" r="4" cx="${p(R, am).split(' ')[0]}" cy="${p(R, am).split(' ')[1]}" style="--tx:${(-R * Math.cos(am)).toFixed(1)}px;--ty:${(-R * Math.sin(am)).toFixed(1)}px"/><text x="${p(RL, am).split(' ')[0]}" y="${(+p(RL, am).split(' ')[1] + 4).toFixed(1)}" text-anchor="middle">${short}</text></g>`;
  }).join('');
  const readPanels = READS.map(([id, name, , office, decides, costs], i) => `<div class="nx-rp" data-i="${i}" role="tabpanel" style="--c:${TEAM[office].c}"><h3>${name}</h3><dl><div><dt>It decides</dt><dd>${decides}</dd></div><div><dt>Misread, it costs</dt><dd>${costs}</dd></div></dl><p class="nx-rby"><i></i>Read by her ${TEAM[office].name} office</p></div>`).join('');
  const reads = section('reads', '01', 'Her mind', 'Eight readings in. <em>One decision out.</em>',
    'Four algorithms decide whether money comes in. Four gauges decide whether it stays. She reads all eight. Tap one.',
    `<div class="nx-ring rv" id="nxRing"><div class="nx-ring-in"><span class="nx-rcap nx-rcap-a">The market</span><span class="nx-rcap nx-rcap-b">Your company</span>
<svg viewBox="0 0 320 320" role="group" aria-label="The eight readings"><circle class="nx-rr" cx="160" cy="160" r="92"/><line class="nx-rx" x1="34" y1="160" x2="286" y2="160"/>${seg}</svg>
${me('nx-ru')}</div></div>
<div class="nx-rps nx-card rv">${readPanels}</div>`,
    `${tag('Market answers: live today. Company gauges: her team', 'live')}${more(`${u.how}`, 'How she decides')}`, 'ember');

  // 02 her team: the orbit
  const orbit = TEAM_IDS.map((id, i) => `<button type="button" class="nx-ob" data-i="${i}" data-id="${id}" aria-label="${OFFICES[id][0]}">${L(id, { i })}</button>`).join('');
  const cards = TEAM_IDS.map((id, i) => `<div class="nx-oc" data-i="${i}" style="--c:${TEAM[id].c}"><h3>${OFFICES[id][0]}</h3><p class="nx-oc-s">${OFFICES[id][1]}</p><p class="nx-get-k">On your desk</p><ul class="nx-list">${OFFICES[id][2].map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('');
  const teamS = section('team', '02', 'Her team', 'Her company <em>works for yours.</em>',
    'Fifteen offices, each with a senior human lead and its own AI agents. Eight leads sit at her table.',
    `<div class="nx-orbit rv" id="nxOrbit"><div class="nx-pool"></div>${me('nx-ou')}<div class="nx-ol">${orbit}</div>
<button type="button" class="nx-arrow nx-arrow-l" data-d="-1" aria-label="Previous office"><i></i></button><button type="button" class="nx-arrow nx-arrow-r" data-d="1" aria-label="Next office"><i></i></button></div>
<div class="nx-ocs nx-card rv" aria-live="polite">${cards}</div>`,
    `${tag('Her team, from day one')}<span class="nx-stat">15 offices · 42 senior consultants on the bench</span>${more(u.people, 'Meet the people')}`, 'violet');

  // 03 working with her: one thread
  const ease = section('ease', '03', 'Working with her', 'One thread. <em>Ten minutes a day.</em>',
    'She works in the messenger you already use. Nothing to install, nothing to learn. Speak or type, in Arabic, Russian or English.',
    `<div class="nx-thread rv" id="nxThread">
<div class="nx-th-top"><span class="nx-th-av">${me('nx-tu')}</span><span class="nx-th-n"><b>USHA</b><small>Your company · today</small></span><span class="nx-th-ex">Example</span></div>
<div class="nx-msg"><p class="nx-msg-k">Daily report · 08:10</p><ul><li><span>Sales yesterday</span><b>AED 41,200</b></li><li><span>Cash cover</span><b>9 weeks</b></li><li><span>Waiting for you</span><b>1 decision</b></li></ul></div>
<div class="nx-dc" data-state="open"><p class="nx-dc-k">Decision · needs your yes</p><p class="nx-dc-q">Stop the weekend 15% code?</p><p class="nx-dc-p">It gave away AED 3,100 last month on orders that were coming anyway. Waiting costs about AED 780 a week.</p>
<div class="nx-dc-b"><button type="button" data-a="yes">Yes</button><button type="button" data-a="no">No</button><button type="button" data-a="ask">Ask</button></div>
<p class="nx-dc-r" data-r="yes" hidden><b>Approved by you · 08:14.</b> Code stopped. Growth moved that budget to search. I report on Friday.</p>
<p class="nx-dc-r" data-r="no" hidden><b>Kept, and logged.</b> I will not raise it again unless the loss doubles.</p>
<p class="nx-dc-r" data-r="ask" hidden><b>Why now?</b> Seven in ten weekend orders added the code after the basket was already full. <button type="button" class="nx-dc-again" data-a="yes">Then yes</button></p></div>
</div>
<ul class="nx-time rv"><li><b>30<small>min</small></b><span>on day one</span></li><li><b>10<small>min</small></b><span>each working day</span></li><li><b>20<small>min</small></b><span>every Monday</span></li><li><b>45<small>min</small></b><span>at month end</span></li></ul>`,
    `${tag('Your project manager runs the thread, from day one')}${tag('Tap-to-answer cards: being built', 'build')}${more(`${u.how}#month`, 'A month with her')}`, 'gold');

  // 04 the office: a recorded mission, playable
  const cast = CAST.map((id, i) => `<span class="nx-of-seat" data-who="${id}" style="--n:${i}">${L(id, { i })}<small>${TEAM[id].name}</small></span>`).join('');
  const beats = BEATS.map(([who, ch, say, num], i) => `<li class="nx-beat" data-i="${i}" data-who="${who}" style="--c:${who === 'usha' ? '#FF6A2B' : who === 'you' ? '#F3EEE8' : TEAM[who].c}"><p class="nx-beat-k"><b>${i + 1}/9</b>${ch}</p><p class="nx-beat-w"><i></i>${who === 'usha' ? 'USHA' : who === 'you' ? 'You' : `${TEAM[who].name} lead`}</p><p class="nx-beat-s">${say}</p>${who === 'you' ? '<button type="button" class="nx-btn nx-btn-p nx-yes">Yes, go<i aria-hidden="true">→</i></button>' : `<p class="nx-beat-n">${num}</p>`}</li>`).join('');
  const office = section('office', '04', 'The Office', 'Watch her <em>run one decision.</em>',
    'A recorded example. A rival cuts his price from AED 85 to 69. Nine moments, about a minute, and one of them is yours.',
    `<div class="nx-of rv" id="nxOffice" data-beat="-1">
<div class="nx-of-stage" aria-hidden="true"><div class="nx-pool"></div><svg class="nx-of-beam" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="50" y1="34" x2="50" y2="80"/></svg>${me('nx-fu')}<div class="nx-of-seats">${cast}</div></div>
<ol class="nx-beats nx-card" aria-live="polite">${beats}</ol>
<div class="nx-pips" aria-hidden="true">${BEATS.map(() => '<i><b></b></i>').join('')}</div>
<div class="nx-of-ctl"><button type="button" class="nx-step" data-d="-1" aria-label="Previous moment"><i></i></button><button type="button" class="nx-play"><i aria-hidden="true"></i><span data-play="Play the mission" data-pause="Pause" data-again="Play it again">Play the mission</span></button><button type="button" class="nx-step nx-step-n" data-d="1" aria-label="Next moment"><i></i></button></div>
<div class="nx-memo" data-open="0"><p class="nx-memo-k">The memo you receive<span>Example</span></p>
<p class="nx-memo-seal">Sealed until she rules. It is written at moment 7.</p><div class="nx-memo-in"><div><p class="nx-memo-v">Hold AED 89. Do not match.</p>
<dl><div><dt>Do</dt><dd>Fix photo 1 and the Arabic page. Launch a 12-piece box under AED 50. Cut every ad term above AED 1.33 a click.</dd></div><div><dt>Stop</dt><dd>The brand-term campaign and the weekend 15% code.</dd></div><div><dt>Kill line</dt><dd>If the box sells 42% below baseline for 14 days, we re-open this.</dd></div><div><dt>Confidence</dt><dd>Medium. Your costs are yours; his stock depth is her estimate.</dd></div></dl>
<p class="nx-memo-st"><i></i>Approved by you · filed in your record</p></div></div></div>
</div>`,
    `${tag('Illustrative figures. No client is implied', 'note')}${more(u.cases, 'Twelve worked cases')}`, 'ember');

  // 05 the hub
  const rows = HUB.map(([id, name, gets, auto, yes, never], i) => `<div class="nx-hr" data-i="${i}" style="--c:${TEAM[id].c}"><button type="button" class="nx-hr-b" aria-expanded="false" aria-controls="nxHub${i}"><span class="nx-hr-a">${L(id, { i })}</span><span class="nx-hr-t" aria-hidden="true"><i class="nx-hr-m"></i><i class="nx-hr-g"></i></span><span class="nx-hr-n">${name}</span><span class="nx-hr-x" aria-hidden="true"></span></button>
<div class="nx-hr-d" id="nxHub${i}"><div><p class="nx-hr-gets">${gets}</p><dl><div class="a"><dt>Goes by itself</dt><dd>${auto}</dd></div><div class="y"><dt>Waits for your yes</dt><dd>${yes}</dd></div><div class="n"><dt>Never</dt><dd>${never}</dd></div></dl></div></div></div>`).join('');
  const hub = section('hub', '05', 'The hub', 'She keeps everyone informed, <em>in your name.</em>',
    'The right document to the right person on the right day. Anything new stops at your gate.',
    `<div class="nx-hub rv" id="nxHub"><div class="nx-hub-top" aria-hidden="true">${me('nx-bu')}<span class="nx-hub-sig">Signed "NJO, for your company"</span></div><div class="nx-hub-rows">${rows}</div></div>`,
    `${tag('Her team, from day one')}${tag('Searchable message log: being built', 'build')}${more(`${u.how}#control`, 'Your yes, her move')}`, 'sapphire');

  // 06 the CRM
  const SRC = [['WhatsApp chat', 'l', 0, 4], ['Instagram message', 'r', 0, 0], ['Phone call', 'l', 10, 38], ['Marketplace order', 'r', 2, 36], ['Quote', 'l', 2, 74], ['Invoice', 'r', 12, 72]];
  const crm = section('crm', '06', 'Your CRM', 'She builds your CRM and runs it. <em>It is yours to keep.</em>',
    'Today your customers live in seven phones. Her team puts every conversation, order and deal on one record, tied to your books and stock.',
    `<div class="nx-crm rv" id="nxCrm" data-on="0"><div class="nx-crm-st">${SRC.map(([t, side, x, y], i) => `<span class="nx-chip" style="${side === 'l' ? 'left' : 'right'}:${x}%;top:${y}%;--i:${i}"><i></i>${t}</span>`).join('')}
<div class="nx-rec"><span class="nx-rec-a" aria-hidden="true">${L('sales', {})}</span><p class="nx-rec-k">One customer · one record</p><ul><li><span>Conversations</span><b>3</b></li><li><span>Orders</span><b>2</b></li><li><span>Open quote</span><b>1</b></li><li><span>Next step</span><b>Thursday</b></li></ul><p class="nx-rec-o">Owned by your company, not by a seller's phone.</p></div></div>
<button type="button" class="nx-btn nx-btn-g nx-crm-t"><span data-0="Gather them" data-1="Scatter again"></span></button></div>
<ol class="nx-steps rv"><li><b>Week 1</b><span>We walk your sale with your sellers</span></li><li><b>Week 5</b><span>One inbox for every channel</span></li><li><b>Week 10</b><span>Your team switches over</span></li><li><b>Day 90</b><span>A one-page look-back against day 0</span></li></ol>`,
    `${tag('Built by her team; licence in your name. Phone lines and payments: licensed partners', 'partner')}${more(u.plans, 'Included from Pro')}`, 'gold');

  // 07 against the market
  const score = section('score', '07', 'Against the market', 'We counted the market. <em>Then her.</em>',
    'Everything 114 AI and agency providers say they offer adds up to 492 capabilities. Tap a row to see who covers how many.',
    `<div class="nx-score rv" id="nxScore"><p class="nx-big" aria-live="polite"><b>428</b><span>of 492</span></p>
<canvas class="nx-dots" width="656" height="192" role="img" aria-label="492 dots, one per capability"></canvas>
<div class="nx-bars" role="radiogroup" aria-label="Compare">
<button type="button" role="radio" aria-checked="true" data-n="428" style="--c:#FF6A2B;--p:${(428 / 492 * 100).toFixed(1)}%"><span>USHA and her team</span><b>428</b><i></i></button>
<button type="button" role="radio" aria-checked="false" data-n="301" style="--c:#B9B2C8;--p:${(301 / 492 * 100).toFixed(1)}%"><span>The five strongest, hired together</span><b>about 301</b><i></i></button>
<button type="button" role="radio" aria-checked="false" data-n="120" style="--c:#8D879A;--p:${(120 / 492 * 100).toFixed(1)}%"><span>The strongest single provider</span><b>about 120</b><i></i></button></div>
<p class="nx-split">Of her 428: <b>35</b> she does herself, live today, and <b>393</b> her team delivers. The other 64: <b>28</b> being built, <b>36</b> with a licensed partner.</p></div>`,
    `${tag('Our review of public materials, December 2026. Both sides are stated capability, not audited results', 'note')}`, 'ember');

  // 08 plans and the free week
  const tabs = PLANS.map(([n], i) => `<button type="button" role="tab" aria-selected="${i === 1}" data-i="${i}">${n}</button>`).join('');
  const panels = PLANS.map(([n, line, items, who], i) => `<div class="nx-pp" data-i="${i}" role="tabpanel"><h3>${line}</h3><ul class="nx-list">${items.map((x) => `<li>${x}</li>`).join('')}</ul><p class="nx-pp-w"><b>For</b>${who}</p></div>`).join('');
  const plans = section('plans', '08', 'Plans', 'Start free. <em>Then choose how much she runs.</em>',
    'The first week costs nothing and needs no contract. You see her work on your own numbers before you decide.',
    `<ol class="nx-week rv"><li><b>1</b><span><strong>The brief.</strong> Under 30 minutes of your time.</span></li><li><b>4</b><span><strong>The checkpoint.</strong> Her first findings, your corrections.</span></li><li><b>7</b><span><strong>In your hands.</strong> A strategy with priorities, four ready posts, and the first reading of your cash, stock, people and promises.</span></li></ol>
<div class="nx-plans nx-card rv" id="nxPlans"><div class="nx-tabs" role="tablist" aria-label="Plans">${tabs}</div>${panels}</div>
<p class="nx-terms rv">A fixed fee, never a share of your ad spend. If we are wrong: a re-check the same day, a senior fix within one working day, then your money back, in writing.</p>`,
    `${tag('Free week: her team, from day one')}${more(u.plans, 'Plans in full')}`, 'teal');

  // 09 the modules: one page each
  const deeper = `<section class="nx-s nx-deep" id="deeper" data-tone="ember" aria-labelledby="deeper-h"><div class="nx-w">
<header class="nx-sh rv"><p class="nx-k"><b>09</b>Go deeper</p><h2 id="deeper-h">One page <em>for each part.</em></h2></header>
<ul class="nx-idx rv">${DEEPER(u).map(([href, n, p]) => `<li><a href="${href}"><b>${n}</b><span>${p}</span><i aria-hidden="true">→</i></a></li>`).join('')}</ul>
</div></section>`;

  // the start
  const start = `<section class="nx-s nx-start" id="start" data-tone="ember" aria-labelledby="start-h"><div class="nx-w">
<div class="nx-st-stage rv" aria-hidden="true"><div class="nx-pool"></div>${TEAM_IDS.map((id, i) => L(id, { cls: 'nx-sa', i })).join('')}${me('nx-su')}</div>
<h2 id="start-h" class="rv">Give her <em>one week.</em></h2>
<p class="nx-lead rv">Thirty minutes of your time on day one. On day seven you hold a strategy, and you know what she would stop.</p>
<div class="nx-cta rv"><a class="nx-btn nx-btn-p" href="${free}">Start your free week<i aria-hidden="true">→</i></a><a class="nx-btn nx-btn-g" href="${ask}"><span class="nx-live"></span>Ask USHA live</a></div>
<p class="nx-fine rv">No payment. No contract. She never signs for you and never touches your bank.</p>
</div></section>`;

  return hero + reads + teamS + ease + office + hub + crm + score + plans + deeper + start;
}
