// LONGSLIDE entry — static, offline. Keys: 1/2/3 decide, E end turn,
// C codex, M campaign ledger, R reset, Esc battle. ?shot=cover|resolved|codex|ledger



const cv = document.getElementById('cv');
const x = cv.getContext('2d');
const params = new URLSearchParams(location.search);
let scene = params.get('shot') || 'cover';
const state = { log: '' };
function paint() { draw(x, scene, state); }
paint();
const opts = pricedOptions();
function decide(i) {
  scene = i === 1 ? 'resolved' : 'cover';
  state.log = `${opts[i].verb}: ${opts[i].result} (price: ${opts[i].price})`;
  paint();
}
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === '1' || k === '2' || k === '3') decide(Number(k) - 1);
  else if (k === 'e') decide(0);
  else if (k === 'c') { scene = 'codex'; paint(); }
  else if (k === 'm') { scene = 'ledger'; paint(); }
  else if (k === 'r' || k === 'escape') { scene = 'cover'; state.log = ''; paint(); }
});
cv.addEventListener('click', e => {
  const r = cv.getBoundingClientRect();
  const px = (e.clientX - r.left) * 1024 / r.width, py = (e.clientY - r.top) * 640 / r.height;
  if (py > 486 && py < 590 && px > 196) decide(Math.min(2, Math.floor((px - 196) / 272)));
  else { scene = 'cover'; state.log = ''; paint(); }
});
