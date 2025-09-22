/* ========= 1) Countries array ========= */
const countries = [
  'Albania','Algeria','Andorra','Angola','Argentina','Armenia','Australia','Austria',
  'Bangladesh','Belarus','Belgium','Belize','Benin','Bhutan','Bolivia','Bosnia and Herzegovina','Brazil',
  'Bulgaria','Cambodia','Cameroon','Canada','Chile','China','Colombia','Costa Rica','Croatia','Cuba',
  'Cyprus','Czech Republic','Denmark','Dominican Republic','Ecuador','Egypt','El Salvador','Estonia',
  'Ethiopia','Finland','France','Gabon','Gambia','Georgia','Germany','Ghana','Greece','Guatemala',
  'Honduras','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Jamaica',
  'Japan','Jordan','Kazakhstan','Kenya','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho',
  'Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Madagascar','Malawi','Malaysia','Maldives',
  'Mali','Malta','Mauritania','Mauritius','Mexico','Moldova','Mongolia','Montenegro','Morocco','Mozambique',
  'Myanmar','Namibia','Nepal','Netherlands','New Zealand','Nicaragua','Niger','Nigeria','North Macedonia',
  'Norway','Oman','Pakistan','Panama','Papua New Guinea','Paraguay','Peru','Philippines','Poland','Portugal',
  'Qatar','Romania','Russia','Rwanda','Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore',
  'Slovakia','Slovenia','Somalia','South Africa','South Korea','Spain','Sri Lanka','Sudan','Sweden','Switzerland',
  'Syria','Taiwan','Tajikistan','Tanzania','Thailand','Togo','Tunisia','Turkey','Turkmenistan','Uganda','Ukraine',
  'United Arab Emirates','United Kingdom','United States','Uruguay','Uzbekistan','Venezuela','Vietnam','Yemen','Zambia','Zimbabwe'
];

/* ========= 2) State ========= */
let mode = 'startsWith';
let sortAsc = true;

/* ========= 3) Helpers ========= */
const el = id => document.getElementById(id);
const grid = el('grid');
const search = el('search');
const totalChip = el('totalChip');
const foundChip = el('foundChip');
const hint = el('hint');
const startsWithBtn = el('startsWithBtn');
const containsBtn = el('containsBtn');
const sortBtn = el('sortBtn');
const sortArrow = el('sortArrow');

totalChip.textContent = `Total countries: ${countries.length}`;

function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

function highlight(name, query) {
  if (!query) return name.toUpperCase();
  const q = escapeRegex(query);
  const re = mode === 'startsWith'
    ? new RegExp(`^(${q})`, 'i')
    : new RegExp(`(${q})`, 'i');
  return name.toUpperCase().replace(re, '<mark>$1</mark>');
}

function render() {
  const q = search.value.trim();
  let list = countries.slice();

  // sort
  list.sort((a,b)=> a.localeCompare(b, undefined, {sensitivity:'base'}));
  if (!sortAsc) list.reverse();

  // filter
  const filtered = q
    ? list.filter(name => {
        const n = name.toLowerCase();
        const s = q.toLowerCase();
        return mode === 'startsWith' ? n.startsWith(s) : n.includes(s);
      })
    : list;

  // update chips & hint
  foundChip.textContent = `Found: ${filtered.length}`;
  hint.textContent = q
    ? (filtered.length ? `Matches for “${q}”` : `No matches for “${q}”`)
    : 'Type to filter…';

  // paint tiles
  grid.innerHTML = '';
  filtered.forEach(name => {
    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.innerHTML = highlight(name, q);
    grid.appendChild(tile);
  });
}

/* ========= 4) Wire up UI ========= */
search.addEventListener('input', render);

startsWithBtn.addEventListener('click', () => {
  mode = 'startsWith';
  startsWithBtn.classList.add('active');
  containsBtn.classList.remove('active');
  render();
});

containsBtn.addEventListener('click', () => {
  mode = 'contains';
  containsBtn.classList.add('active');
  startsWithBtn.classList.remove('active');
  render();
});

sortBtn.addEventListener('click', () => {
  sortAsc = !sortAsc;
  sortBtn.setAttribute('aria-pressed', String(!sortAsc));
  sortArrow.textContent = sortAsc ? '↑' : '↓';
  sortBtn.firstChild.nodeValue = sortAsc ? 'Sort A–Z ' : 'Sort Z–A ';
  render();
});

/* ========= 5) First paint ========= */
render();
