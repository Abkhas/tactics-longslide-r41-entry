// LONGSLIDE data — every footer count is an array here.
const LAKES = ['First Ice', 'Crackwater', 'The Long Thaw', 'Mother\'s Lake'];
const MAP_WORDS = ['Gate', 'Narrows', 'Shelf', 'Crossing', 'Basin', 'Teeth', 'Mirror', 'Drain', 'Anchorfield', 'Slipway', 'Crackline', 'Throne'];
const MAPS = LAKES.flatMap((lake, li) => MAP_WORDS.map((w, i) => ({
  id: li * 12 + i + 1, lake, name: `${lake} ${w}`, stars: 3,
  boss: i === 11, cols: 8 + (i % 3), rows: 6 + (li % 2),
})));
const CLASSES = [
  ['Penguin Knight', 'slides straight, lance first'], ['Puffin Scout', 'stops on cracked ice safely'],
  ['Beaver Anchorer', 'drops stopper blocks'], ['Otter Skater', 'turns once mid-slide'],
  ['Fox Runner', 'slides +2 on fresh snow'], ['Hare Dasher', 'short slides, double chain'],
  ['Mole Digger', 'slides under ice walls'], ['Crane Fisher', 'hooks a foe into her lane'],
  ['Tortoise Barge', 'is a living stopper'], ['Heron Lancer', 'damage from the tile she left'],
  ['Mantis Cutter', 'splits one slide into two hits'], ['Goat Rammer', 'climbs pressure ridges'],
  ['Badger Breaker', 'cracks ice behind him'], ['Seal Pup', 'bounces off walls once'],
  ['Walrus Matriarch', 'boss: slides the whole row'], ['Narwhal Duelist', 'pierces the first foe, hits the second'],
].map(([name, law]) => ({ name, law }));
const VERBS = ['Long', 'Cross', 'Chain', 'Anchor', 'Crack', 'Bounce', 'Hook', 'Brake', 'Drift'];
const NOUNS = ['Slide', 'Slam', 'Turn', 'Stop', 'Wake', 'Knot', 'Lane', 'Thaw'];
const SKILLS = VERBS.flatMap(v => NOUNS.map(n => `${v} ${n}`)); // 72
const RELICS = Array.from({ length: 36 }, (_, i) => ({
  name: ['Iron Skate', 'Cork Stopper', 'Thaw Bell', 'Crack Map', 'Anchor Chain', 'Snow Shoe'][i % 6] + ' ' + (Math.floor(i / 6) + 1),
  effect: ['+1 slide tile', 'stop anywhere once', 'melt one lane', 'see cracks', 'anchor costs 0', 'snow no longer slows'][i % 6],
}));
const BOSSES = ['Mother Walrus', 'Old Crackback', 'The Thaw King', 'Auntie Narwhal', 'Captain Sealrot',
  'The Anchor Eater', 'Grandmother Orca', 'The Last Iceberg', 'Mother of All Slides']
  .map((name, i) => ({ name, hp: 40 + i * 9, slide: 5 + (i % 4) }));
const FOES = Array.from({ length: 24 }, (_, i) => ({
  name: ['Seal Pup', 'Ice Crab', 'Snow Wolf', 'Floe Imp', 'Ridge Goat', 'Melt Sprite'][i % 6] + ' ' + (Math.floor(i / 6) + 1),
  hp: 10 + (i % 7) * 3,
}));
const TERRAINS = ['fresh ice', 'cracked ice', 'open water', 'snowdrift', 'pressure ridge', 'ice wall',
  'anchor block', 'melt pool', 'frozen reeds', 'glare ice', 'thin shelf', 'deep crack', 'stone tooth',
  'wooden jetty', 'seal hole', 'wind lane', 'salt crust', 'blue ice'].map(name => ({ name }));
const SCALE = {
  lakes: LAKES.length, maps: MAPS.length, classes: CLASSES.length, skills: SKILLS.length,
  relics: RELICS.length, bosses: BOSSES.length, foes: FOES.length, terrains: TERRAINS.length,
  stars: MAPS.reduce((a, m) => a + m.stars, 0),
};
