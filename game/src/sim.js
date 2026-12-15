// LONGSLIDE sim — one law, exact math, no dice.
// A unit slides until something stops it. Collision damage = tiles slid x 2.
// The struck unit then slides too (chain), and can strike a third body or a wall.
const slideDamage = tiles => tiles * 2;

const UNITS = [
  { id: 'mira', name: 'MIRA', cls: 'Penguin Knight', hp: 22, col: 3, row: 4, side: 'hero' },
  { id: 'pell', name: 'PELL', cls: 'Puffin Scout', hp: 13, col: 7, row: 1, side: 'hero' },
  { id: 'bram', name: 'BRAM', cls: 'Beaver Anchorer', hp: 18, col: 1, row: 5, side: 'hero' },
  { id: 'walrus', name: 'MOTHER WALRUS', cls: 'Walrus Matriarch', hp: 46, col: 0, row: 1, side: 'boss' },
  { id: 'pup', name: 'SEAL PUP', cls: 'Seal Pup', hp: 16, col: 7, row: 4, side: 'foe' },
  { id: 'crab', name: 'ICE CRAB', cls: 'Ice Crab', hp: 19, col: 6, row: 5, side: 'foe' },
];
const hp = id => UNITS.find(u => u.id === id).hp;

// The cover decision, priced exact. Blind end-turn is negative-EV.
function pricedOptions() {
  const blindHit = slideDamage(7);              // walrus lane A2->H2: 7 tiles to Pell
  const lanceHit = slideDamage(2) + 8;          // walrus reaches Mira at D2 after 2 tiles, braced lance +8
  const recoilHit = slideDamage(3);             // walrus recoils 3 west into the ice edge
  const walrusHit = slideDamage(2);             // price: walrus collision into Mira
  const pupHit = slideDamage(3);                // price: pup slides 3 west into Mira
  const anchorHit = slideDamage(2);             // anchor at D2 stops her after 2 tiles
  return [
    { key: '1', verb: 'END TURN (blind)', tiles: 7, damage: blindHit,
      text: `Walrus slides 7 = ${blindHit} into PELL ${hp('pell')}`,
      result: `PELL ${hp('pell')} -> DEAD`, price: 'you lose the scout' },
    { key: '2', verb: 'MIRA BECOMES THE WALL', tiles: 3, damage: lanceHit + recoilHit,
      text: `Mira N3 to D2: lance ${lanceHit} + recoil ${recoilHit}`,
      result: `WALRUS ${hp('walrus')} -> ${hp('walrus') - lanceHit - recoilHit} · PELL lives`,
      price: `walrus ${walrusHit} + pup 3=${pupHit}, Mira ${hp('mira')}->${hp('mira') - walrusHit - pupHit}` },
    { key: '3', verb: 'DROP ANCHOR', tiles: 2, damage: anchorHit,
      text: `Anchor at D2 stops her after 2 tiles = ${anchorHit}`,
      result: `PELL lives at ${hp('pell')}, walrus ${hp('walrus')}->${hp('walrus') - anchorHit}`,
      price: `Bram pays 5, ${hp('bram')}->${hp('bram') - 5}; lane blocked` },
  ];
}

// Generic slide resolver used by free play: walk until wall/unit/edge,
// damage = tiles x 2, struck unit chains in the same direction.
function resolveSlide(board, unit, dc, dr) {
  const events = [];
  let { col, row } = unit, tiles = 0, cur = unit;
  for (let hop = 0; hop < 4; hop++) {
    let c = col, r = row, t = 0;
    while (true) {
      const nc = c + dc, nr = r + dr;
      if (nc < 0 || nr < 0 || nc >= board.cols || nr >= board.rows) break;
      if (board.walls.some(w => w.col === nc && w.row === nr)) break;
      const hit = board.units.find(u => u !== cur && u.hp > 0 && u.col === nc && u.row === nr);
      if (hit) {
        const dmg = slideDamage(t + 1);
        events.push({ mover: cur.id, tiles: t + 1, target: hit.id, damage: dmg });
        cur.col = c; cur.row = r;
        col = hit.col; row = hit.row; cur = hit; tiles = t + 1;
        break;
      }
      c = nc; r = nr; t++;
    }
    if (!events.length || events[events.length - 1].target !== cur.id) {
      cur.col = c; cur.row = r;
      if (t > 0) events.push({ mover: cur.id, tiles: t, target: 'wall/edge', damage: slideDamage(t) });
      break;
    }
  }
  return events;
}
const WHY = 'WHY: no dice — distance IS damage, counted tile by tile on the board.';
