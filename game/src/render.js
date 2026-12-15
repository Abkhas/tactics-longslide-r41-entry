// LONGSLIDE renderer — calm ice board, big distinct silhouettes, anatomy on show:
// turn rail, coordinates, numbered slide paths, intent arrows, action verbs.



const W = 1024, H = 640;
const INK = '#12303e', PAPER = '#f4fbff', RED = '#c92a2a', TEAL = '#0e7c86', GOLD = '#e8a13a';
function rr(x, a, b, w, h, r, fill, stroke) {
  x.beginPath(); x.roundRect(a, b, w, h, r);
  if (fill) { x.fillStyle = fill; x.fill(); }
  if (stroke) { x.strokeStyle = stroke; x.lineWidth = 2; x.stroke(); }
}
function txt(x, s, a, b, size, color = INK, align = 'left', weight = 800) {
  x.fillStyle = color; x.font = `${weight} ${size}px Arial, sans-serif`;
  x.textAlign = align; x.textBaseline = 'middle'; x.fillText(s, a, b);
}
function bg(x) {
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#bfe6f2'); g.addColorStop(1, '#7fc4d8');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,255,255,.5)';
  for (let i = 0; i < 90; i++) { x.beginPath(); x.arc((i * 173) % W, (i * 97) % H, 2, 0, 7); x.fill(); }
}
// --- unit silhouettes (each a different animal, drawn large) ---
function penguin(x, cx, cy, s) { // Mira, lance knight
  x.fillStyle = '#1d3557'; x.beginPath(); x.ellipse(cx, cy, s * .42, s * .58, 0, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(cx, cy + s * .12, s * .27, s * .4, 0, 0, 7); x.fill();
  x.fillStyle = '#f4a261'; x.beginPath(); x.moveTo(cx - s * .1, cy - s * .34); x.lineTo(cx + s * .16, cy - s * .26); x.lineTo(cx - s * .1, cy - s * .18); x.fill();
  x.fillStyle = '#111'; x.beginPath(); x.arc(cx - s * .05, cy - s * .36, s * .055, 0, 7); x.fill();
  x.strokeStyle = '#8d6e63'; x.lineWidth = s * .07; x.beginPath(); x.moveTo(cx + s * .3, cy + s * .45); x.lineTo(cx + s * .95, cy - s * .5); x.stroke();
  x.fillStyle = '#cfd8dc'; x.beginPath(); x.moveTo(cx + s * .95, cy - s * .5); x.lineTo(cx + s * .72, cy - s * .42); x.lineTo(cx + s * .86, cy - s * .24); x.fill();
  x.fillStyle = RED; x.fillRect(cx - s * .3, cy - s * .62, s * .6, s * .14);
}
function puffin(x, cx, cy, s) { // Pell
  x.fillStyle = '#263238'; x.beginPath(); x.ellipse(cx, cy, s * .4, s * .52, 0, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(cx, cy + s * .14, s * .26, s * .34, 0, 0, 7); x.fill();
  x.fillStyle = '#e76f51'; x.beginPath(); x.moveTo(cx + s * .05, cy - s * .42); x.lineTo(cx + s * .62, cy - s * .2); x.lineTo(cx + s * .05, cy - s * .05); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.arc(cx - s * .08, cy - s * .3, s * .09, 0, 7); x.fill();
  x.fillStyle = '#111'; x.beginPath(); x.arc(cx - s * .08, cy - s * .3, s * .045, 0, 7); x.fill();
}
function beaver(x, cx, cy, s) { // Bram + anchor
  x.fillStyle = '#6d4c41'; x.beginPath(); x.ellipse(cx, cy, s * .46, s * .5, 0, 0, 7); x.fill();
  x.fillStyle = '#8d6e63'; x.beginPath(); x.ellipse(cx, cy - s * .34, s * .3, s * .26, 0, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.fillRect(cx - s * .09, cy - s * .22, s * .18, s * .2);
  x.fillStyle = '#111'; x.beginPath(); x.arc(cx - s * .14, cy - s * .4, s * .05, 0, 7); x.arc(cx + s * .14, cy - s * .4, s * .05, 0, 7); x.fill();
  x.strokeStyle = '#37474f'; x.lineWidth = s * .09;
  x.beginPath(); x.moveTo(cx + s * .55, cy - s * .55); x.lineTo(cx + s * .55, cy + s * .35); x.stroke();
  x.beginPath(); x.arc(cx + s * .55, cy + s * .3, s * .3, 0.2, Math.PI - 0.2); x.stroke();
  x.beginPath(); x.moveTo(cx + s * .35, cy - s * .4); x.lineTo(cx + s * .75, cy - s * .4); x.stroke();
}
function walrus(x, cx, cy, s) { // Mother Walrus, boss
  x.fillStyle = '#8d6e63'; x.beginPath(); x.ellipse(cx, cy, s * .62, s * .55, 0, 0, 7); x.fill();
  x.fillStyle = '#a1887f'; x.beginPath(); x.ellipse(cx + s * .18, cy - s * .3, s * .38, s * .34, 0, 0, 7); x.fill();
  x.fillStyle = '#fff';
  x.beginPath(); x.moveTo(cx + s * .02, cy - s * .18); x.lineTo(cx + s * .12, cy + s * .42); x.lineTo(cx + s * .24, cy - s * .18); x.fill();
  x.beginPath(); x.moveTo(cx + s * .34, cy - s * .18); x.lineTo(cx + s * .44, cy + s * .42); x.lineTo(cx + s * .56, cy - s * .18); x.fill();
  x.fillStyle = '#111'; x.beginPath(); x.arc(cx + s * .05, cy - s * .44, s * .055, 0, 7); x.arc(cx + s * .42, cy - s * .44, s * .055, 0, 7); x.fill();
  x.fillStyle = GOLD; x.beginPath();
  x.moveTo(cx - s * .1, cy - s * .58); x.lineTo(cx, cy - s * .82); x.lineTo(cx + s * .16, cy - s * .6);
  x.lineTo(cx + s * .32, cy - s * .82); x.lineTo(cx + s * .42, cy - s * .56); x.closePath(); x.fill();
}
function seal(x, cx, cy, s) {
  x.fillStyle = '#90a4ae'; x.beginPath(); x.ellipse(cx, cy, s * .55, s * .38, -0.3, 0, 7); x.fill();
  x.fillStyle = '#b0bec5'; x.beginPath(); x.arc(cx + s * .42, cy - s * .3, s * .27, 0, 7); x.fill();
  x.fillStyle = '#111'; x.beginPath(); x.arc(cx + s * .34, cy - s * .36, s * .05, 0, 7); x.arc(cx + s * .56, cy - s * .36, s * .05, 0, 7); x.fill();
  x.fillStyle = '#78909c'; x.beginPath(); x.ellipse(cx - s * .55, cy + s * .18, s * .22, s * .1, 0.7, 0, 7); x.fill();
}
function crab(x, cx, cy, s) {
  x.fillStyle = '#d84315'; x.beginPath(); x.ellipse(cx, cy, s * .45, s * .34, 0, 0, 7); x.fill();
  for (const d of [-1, 1]) {
    x.beginPath(); x.arc(cx + d * s * .58, cy - s * .34, s * .24, 0, 7); x.fill();
    x.strokeStyle = '#bf360c'; x.lineWidth = s * .08;
    for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(cx + d * s * .4, cy + s * .15); x.lineTo(cx + d * s * .75, cy + s * (.3 + i * .16)); x.stroke(); }
  }
  x.fillStyle = '#fff'; x.beginPath(); x.arc(cx - s * .16, cy - s * .3, s * .1, 0, 7); x.arc(cx + s * .16, cy - s * .3, s * .1, 0, 7); x.fill();
  x.fillStyle = '#111'; x.beginPath(); x.arc(cx - s * .16, cy - s * .3, s * .05, 0, 7); x.arc(cx + s * .16, cy - s * .3, s * .05, 0, 7); x.fill();
}
const DRAW = { mira: penguin, pell: puffin, bram: beaver, walrus, pup: seal, crab };
function nameTag(x, cx, cy, u) {
  const label = `${u.name} ${u.hp}`;
  x.font = '800 13px Arial'; const w = x.measureText(label).width + 14;
  rr(x, cx - w / 2, cy, w, 19, 9, u.side === 'hero' ? '#14532d' : '#7f1d1d');
  txt(x, label, cx, cy + 10, 13, '#fff', 'center');
}
function arrow(x, x1, y1, x2, y2, color, label) {
  x.strokeStyle = color; x.lineWidth = 5; x.setLineDash([10, 7]);
  x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); x.setLineDash([]);
  const a = Math.atan2(y2 - y1, x2 - x1);
  x.fillStyle = color; x.beginPath();
  x.moveTo(x2, y2); x.lineTo(x2 - 16 * Math.cos(a - .45), y2 - 16 * Math.sin(a - .45));
  x.lineTo(x2 - 16 * Math.cos(a + .45), y2 - 16 * Math.sin(a + .45)); x.fill();
  if (label) {
    x.font = '800 15px Arial'; const w = x.measureText(label).width + 16;
    rr(x, (x1 + x2) / 2 - w / 2, (y1 + y2) / 2 - 26, w, 22, 11, color);
    txt(x, label, (x1 + x2) / 2, (y1 + y2) / 2 - 15, 15, '#fff', 'center');
  }
}
function footer(x) {
  txt(x, `${SCALE.lakes} LAKES · ${SCALE.maps} MAPS · ${SCALE.classes} CLASSES · ${SCALE.skills} SKILLS · ${SCALE.relics} RELICS · ${SCALE.bosses} BOSSES · ${SCALE.terrains} TERRAINS · ${SCALE.stars} STARS`,
    W / 2, H - 14, 16, INK, 'center');
}
function drawCover(x, state = {}) {
  bg(x);
  txt(x, 'MOTHER WALRUS slides 7 = 14 — PELL 13 dies unless Mira becomes the wall', W / 2, 26, 25, INK, 'center');
  txt(x, 'LONGSLIDE: slide until something stops you · collision = tiles × 2 · the struck foe slides too', W / 2, 54, 16, TEAL, 'center');
  // turn rail
  const rail = [['MIRA', 'NOW — pick a lane', '#14532d'], ['MOTHER WALRUS', 'SLIDES 7 → −14', '#7f1d1d'],
    ['PELL', '13 HP · in her lane', '#334155'], ['SEAL PUP', 'SLIDES 3 → −6', '#7f1d1d'],
    ['BRAM', 'anchor ready', '#334155'], ['ICE CRAB', 'waits', '#7f1d1d']];
  txt(x, 'TURN ORDER · MAP 9/48 · R2/10', 16, 92, 13, INK);
  rail.forEach(([n, s, c], i) => {
    rr(x, 12, 104 + i * 56, 168, 48, 10, i === 0 ? '#fef9c3' : PAPER, i === 0 ? GOLD : '#9fc6d4');
    txt(x, n, 22, 120 + i * 56, 15, c); txt(x, s, 22, 140 + i * 56, 12.5, '#475569');
  });
  rr(x, 12, 446, 168, 62, 10, '#7f1d1d');
  txt(x, 'PELL 13', 96, 466, 24, '#fff', 'center'); txt(x, '→ DEAD if blind', 96, 492, 15, '#fecaca', 'center');
  // board 8x6
  const bx = 196, by = 84, tw = 100, th = 64;
  rr(x, bx - 8, by - 8, tw * 8 + 16, th * 6 + 16, 14, '#e8f7fc', '#5b93a8');
  for (let c = 0; c < 8; c++) for (let r = 0; r < 6; r++) {
    x.fillStyle = (c + r) % 2 ? '#b9e2f0' : '#d8f0f8';
    x.fillRect(bx + c * tw + 2, by + r * th + 2, tw - 4, th - 4);
    if ((c * 7 + r * 3) % 9 === 0) { // cracked ice
      x.strokeStyle = 'rgba(90,150,175,.55)'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(bx + c * tw + 18, by + r * th + 14); x.lineTo(bx + c * tw + 48, by + r * th + 34);
      x.lineTo(bx + c * tw + 78, by + r * th + 22); x.stroke();
    }
  }
  for (let c = 0; c < 8; c++) txt(x, 'ABCDEFGH'[c], bx + c * tw + tw / 2, by + 11, 12, '#7aa7ba', 'center');
  for (let r = 0; r < 6; r++) txt(x, String(r + 1), bx + 11, by + r * th + th / 2, 12, '#7aa7ba', 'center');
  const cell = (c, r) => [bx + c * tw + tw / 2, by + r * th + th / 2 + 4];
  // Mira's numbered north slide: D5 -> D2 snowdrift stopper in the walrus lane
  for (let i = 0; i < 3; i++) {
    const r = 3 - i, [cx, cy] = cell(3, r);
    x.fillStyle = 'rgba(232,161,58,.38)'; x.fillRect(bx + 3 * tw + 3, by + r * th + 3, tw - 6, th - 6);
    txt(x, String(i + 1), cx + 34, cy + 18, 16, '#92400e', 'center');
  }
  const [sx, sy] = cell(3, 1); // snowdrift stopper tile D2
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(sx, sy + 18, 42, 15, 0, 0, 7); x.fill();
  x.strokeStyle = '#9fc6d4'; x.lineWidth = 2; x.stroke();
  txt(x, 'SNOWDRIFT', sx - 58, sy + 20, 11.5, '#33657c', 'right'); txt(x, 'STOPS HER', sx - 58, sy + 36, 11.5, '#33657c', 'right');
  // terrain props so no lane reads empty: seal holes, reeds, drifts
  const props = [[2,0,'hole'],[5,0,'reeds'],[6,2,'drift'],[1,3,'reeds'],[5,3,'hole'],[2,4,'drift'],[6,4,'reeds'],[4,5,'hole'],[0,4,'drift']];
  for (const [c, r2, kind] of props) {
    const [px, py] = cell(c, r2);
    if (kind === 'hole') { x.fillStyle = '#5aa7c4'; x.beginPath(); x.ellipse(px, py + 8, 30, 13, 0, 0, 7); x.fill();
      x.fillStyle = '#2e7ea6'; x.beginPath(); x.ellipse(px, py + 8, 19, 8, 0, 0, 7); x.fill(); }
    if (kind === 'drift') { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(px, py + 14, 38, 14, 0, 0, 7); x.fill(); }
    if (kind === 'reeds') { x.strokeStyle = '#4d908e'; x.lineWidth = 4;
      for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(px + i * 11, py + 22); x.quadraticCurveTo(px + i * 13, py - 6, px + i * 17, py - 22); x.stroke(); } }
  }
  const [mx2, my2] = cell(3, 4);
  x.strokeStyle = GOLD; x.lineWidth = 4; x.setLineDash([8, 6]);
  x.strokeRect(bx + 3 * tw + 4, by + 1 * th + 4, tw - 8, th * 4 - 8); x.setLineDash([]);
  txt(x, 'MOVE RANGE', mx2 + 62, my2 - 62, 11, '#92400e', 'left');
  // units
  for (const u of UNITS) {
    const [cx, cy] = cell(u.col, u.row);
    x.fillStyle = 'rgba(18,48,62,.18)'; x.beginPath(); x.ellipse(cx, cy + 26, 34, 9, 0, 0, 7); x.fill();
    DRAW[u.id](x, cx, cy - 6, u.id === 'walrus' ? 76 : 64);
    nameTag(x, cx, cy + 30, u);
  }
  // intent + chain arrows
  const [wX, wY] = cell(0, 1), [pX, pY] = cell(7, 1), [mX, mY] = cell(3, 4);
  arrow(x, wX + 48, wY - 24, pX - 42, pY - 24, RED, 'INTENT 7 × 2 = 14');
  arrow(x, mX - 38, mY - 30, sx - 38, sy + 6, '#b45309', 'MIRA N3');
  rr(x, bx + 512, by + 330, 150, 24, 12, '#7c2d12');
  txt(x, 'CRACKS 2/3 · THAW R4', bx + 587, by + 342, 12, '#ffedd5', 'center');
  // decide panel
  const opts = pricedOptions();
  opts.forEach((o, i) => {
    const px = 196 + i * 272;
    rr(x, px, 486, 264, 104, 12, i === 1 ? '#14532d' : PAPER, i === 1 ? GOLD : '#9fc6d4');
    txt(x, `${o.key}  ${o.verb}`, px + 12, 506, 16, i === 1 ? '#fde68a' : (i === 0 ? RED : INK));
    txt(x, o.text, px + 12, 530, 13, i === 1 ? '#fff' : '#334155');
    txt(x, o.result, px + 12, 552, 15, i === 1 ? '#bbf7d0' : (i === 0 ? RED : TEAL));
    txt(x, 'price: ' + o.price, px + 12, 574, 12.5, i === 1 ? '#d1fae5' : '#64748b');
  });
  rr(x, 196, 592, 808, 20, 10, '#12303e');
  txt(x, 'VERBS: SLIDE · BRACE +8 · ANCHOR · HOOK · CRACK · MELT — cracks break on 3rd slide, thaw shrinks lanes', 600, 602, 12.5, '#e0f2fe', 'center');
  footer(x);
  if (state.log) { rr(x, 300, 300, 424, 44, 12, 'rgba(18,48,62,.92)'); txt(x, state.log, 512, 322, 17, '#fff', 'center'); }
}
function drawResolved(x) {
  bg(x);
  txt(x, 'CHAIN RESOLVED — one slide moved three bodies', W / 2, 40, 28, INK, 'center');
  const rows = [
    ['1', 'MIRA slides north 3, snowdrift stops her in lane D2', 'she is now the wall', 'PELL lane blocked'],
    ['2', 'WALRUS hits the braced lance, recoils 3 west', '2 × 2 + 8 = 12, then 3 × 2 = 6', 'MOTHER WALRUS 46 → 28'],
    ['3', 'The price: walrus collision + SEAL PUP slides 3', '4 + 3 × 2 = 10', 'MIRA 22 → 12'],
    ['4', 'PELL never gets hit', 'lane now blocked', 'PELL lives at 13 · scout keeps the star lane'],
  ];
  rows.forEach(([n, a, b, c], i) => {
    rr(x, 90, 90 + i * 104, 844, 88, 14, PAPER, '#9fc6d4');
    txt(x, n, 130, 134 + i * 104, 30, TEAL, 'center');
    txt(x, a, 175, 120 + i * 104, 21); txt(x, b, 175, 152 + i * 104, 18, '#b45309');
    txt(x, c, 920, 134 + i * 104, 19, INK, 'right');
  });
  txt(x, 'Every number was on the board before you confirmed. Blind end-turn was the only losing move.', W / 2, 540, 18, INK, 'center');
  txt(x, WHY, W / 2, 576, 16, TEAL, 'center');
  footer(x);
}
function drawCodex(x) {
  bg(x);
  txt(x, `CODEX — ${SCALE.classes} classes, each with its own slide law`, W / 2, 38, 27, INK, 'center');
  CLASSES.forEach((c, i) => {
    const px = 60 + (i % 2) * 472, py = 74 + Math.floor(i / 2) * 62;
    rr(x, px, py, 452, 52, 10, PAPER, '#9fc6d4');
    txt(x, c.name, px + 16, py + 18, 17); txt(x, c.law, px + 16, py + 39, 14, '#475569');
  });
  txt(x, `${SCALE.skills} skills · ${SCALE.relics} relics · ${SCALE.terrains} terrains — cracked ice breaks on the third slide over it`, W / 2, 586, 16, INK, 'center');
  footer(x);
}
function drawLedger(x) {
  bg(x);
  txt(x, `CAMPAIGN — ${SCALE.lakes} lakes · ${SCALE.maps} maps · ${SCALE.stars} stars`, W / 2, 38, 27, INK, 'center');
  MAPS.forEach((m, i) => {
    const px = 56 + (i % 12) * 77, py = 84 + Math.floor(i / 12) * 104;
    rr(x, px, py, 68, 92, 10, m.boss ? '#7f1d1d' : (i < 9 ? '#14532d' : PAPER), '#9fc6d4');
    txt(x, String(m.id), px + 34, py + 24, 20, m.boss || i < 9 ? '#fff' : INK, 'center');
    txt(x, m.boss ? 'BOSS' : (i < 9 ? '★★★' : '☆☆☆'), px + 34, py + 52, 14, m.boss ? '#fecaca' : (i < 9 ? '#fde68a' : '#94a3b8'), 'center');
    txt(x, m.name.split(' ').slice(-1)[0], px + 34, py + 76, 11, m.boss || i < 9 ? '#e2e8f0' : '#64748b', 'center');
  });
  txt(x, 'Boss at every lake gate (12 · 24 · 36 · 48). Stars: win / no hero lost / chain of 3.', W / 2, 540, 17, INK, 'center');
  txt(x, 'Map 9 of 48 is the cover battle: Mother Walrus holds the star lane.', W / 2, 574, 16, TEAL, 'center');
  footer(x);
}
function draw(x, scene, state) {
  ({ cover: drawCover, resolved: drawResolved, codex: drawCodex, ledger: drawLedger }[scene] || drawCover)(x, state);
}
