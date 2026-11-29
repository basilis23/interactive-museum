/* =========================================================
   app.js — data + logic (plain JavaScript, no framework, no database)
   ========================================================= */

/* ---------------------------------------------------------
   1. DATA: museums, rooms, exhibits.
   --------------------------------------------------------- */
const MUSEUMS = [
  { id: 'sculpture', live: true, openNow: true,
    name: 'Museum of Ancient Sculpture', short: 'Ancient Sculpture',
    city: 'Greek & Roman sculpture', hours: '08:00–20:00', floors: ['Ground floor', 'Top floor'] },
  { id: 'maritime', live: false, openNow: true,
    name: 'Harbour Maritime Museum',
    city: 'Ships and navigation', hours: '09:00–19:00' },
  { id: 'byzantine', live: false, openNow: true,
    name: 'Museum of Byzantine Icons',
    city: 'Icons and mosaics', hours: '08:30–18:00' },
  { id: 'modern', live: false, openNow: false,
    name: 'City Museum of Modern Art',
    city: 'Painting and sculpture, 1900–today', statusNote: 'Closed today · Opens Thu 10:00' },
  { id: 'nature', live: false, openNow: false,
    name: 'Natural History Museum',
    city: 'Fossils, minerals and animals', statusNote: 'Closed · Opens 17:00' },
  { id: 'science', live: false, openNow: false,
    name: 'Museum of Science & Technology',
    city: 'Machines and inventions', statusNote: 'Closed for renovation' },
  { id: 'cycladic', live: false, openNow: false,
    name: 'Cycladic & Aegean Art Collection',
    city: 'Marble figurines & Bronze Age pottery', statusNote: 'Opens tomorrow 09:00' }
];
const MUSEUM = MUSEUMS[0];

const ROOMS = [
  { id: 'A', floor: 0, wing: 'W', period: 'Archaic',       dates: 'c. 700–480 BC',
    text: 'The first life-size marble figures in Greece: standing youths (kouroi) and maidens (korai), set up in sanctuaries or on graves. Look for the frontal pose and the “Archaic smile”.' },
  { id: 'B', floor: 0, wing: 'N', period: 'Classical',     dates: '480–323 BC',
    text: 'Sculptors break the Archaic stiffness. Bodies shift their weight, move through space and follow ideal proportions. Many bronze originals survive only as Roman marble copies.' },
  { id: 'C', floor: 0, wing: 'E', period: 'Hellenistic',   dates: '323–31 BC',
    text: 'After Alexander the Great, Greek art chooses drama over calm: twisting bodies, suffering faces and wind-blown drapery.' },
  { id: 'D', floor: 1, wing: 'W', period: 'Late Republic', dates: 'c. 133–27 BC',
    text: 'Roman leaders want portraits that look real. “Veristic” heads show age and wrinkles as signs of experience and service to the state.' },
  { id: 'E', floor: 1, wing: 'N', period: 'Early Empire',  dates: '27 BC – AD 68',
    text: 'Augustus becomes Rome’s first emperor. Imperial portraits turn calm and youthful again, borrowing Greek Classical ideals.' },
  { id: 'F', floor: 1, wing: 'E', period: 'High Empire',   dates: 'AD 96–192',
    text: 'The empire at its height. After Hadrian, emperors wear beards, and sculptors drill hair and beards into deep curls.' }
];

const M = 'https://media.sketchfab.com/models/';
const EXHIBITS = [
  { id: 'kouros', room: 'A', name: 'Kouros of Sounion', aka: 'youth', date: 'c. 600–590 BC', century: [-6], region: 'Attica',
    artist: 'Unknown', material: 'Naxian marble', found: 'Sanctuary of Poseidon, Sounion', original: 'National Archaeological Museum, Athens',
    uid: 'f3742ed3f3c1477bacaea8dfc5528a08', thumb: M + 'f3742ed3f3c1477bacaea8dfc5528a08/thumbnails/1ec33cd2e1ac4b1196adf4e21495a860/3eae9a285fc44bff8eb1ad5b9395e3b7.jpeg', credit: 'Arqueomodel3D',
    text: 'One of the earliest colossal kouroi, about 3 m tall, offered to Poseidon in front of his temple. The patterned knees, ears and hair show sculptors still learning from Egyptian models.' },
  { id: 'phrasikleia', room: 'A', name: 'Phrasikleia Kore', aka: 'maiden grave marker', date: 'c. 550–540 BC', century: [-6], region: 'Attica',
    artist: 'Aristion of Paros', material: 'Parian marble', found: 'Merenda (ancient Myrrhinous), Attica', original: 'National Archaeological Museum, Athens',
    uid: '113874e377184af2aff9fa9b171d56e0', thumb: M + '113874e377184af2aff9fa9b171d56e0/thumbnails/53c37c22af4a4b3494eae1d3056d0c9d/bd64a5ac18bc4f97bfada1495496b1ec.jpeg', credit: 'Arqueomodel3D',
    text: 'A grave marker for a young woman who died unmarried; the inscription says she will be called a maiden forever. Paint survives on her red dress with rosettes, stars and meanders.' },
  { id: 'kore', room: 'A', name: 'Kore in Chiton and Cape', aka: 'maiden epiblema', date: 'c. 530 BC', century: [-6], region: 'Unknown',
    artist: 'Unknown', material: 'Marble (3D model of a plaster cast)', found: 'Unknown', original: 'Cast: Royal Cast Collection, SMK Copenhagen',
    uid: '185f351f4d1249749b4c88b0d2c27511', thumb: M + '185f351f4d1249749b4c88b0d2c27511/thumbnails/e803c1582d694a318978a3277ef6f615/1024x576.jpeg', credit: 'SMK – National Gallery of Denmark (CC0)',
    text: 'A light cape (epiblema) over a thin chiton lets the sculptor contrast heavy and fine folds. Korai like this were offered to the gods, often holding out a small gift.' },

  { id: 'artemision', room: 'B', popular: true, name: 'Artemision Bronze', aka: 'Zeus Poseidon', date: 'c. 460 BC', century: [-5], region: 'Euboea',
    artist: 'Unknown', material: 'Bronze', found: 'Seabed off Cape Artemision, 1926–28', original: 'National Archaeological Museum, Athens',
    uid: 'd4876aa609304682945145debedfc77e', thumb: M + 'd4876aa609304682945145debedfc77e/thumbnails/0c6af9812a064b7e9a4f981ac5166fa1/1024x576.jpeg', credit: 'SMK – National Gallery of Denmark (CC0)',
    text: 'A god, Zeus with a thunderbolt or Poseidon with a trident, caught just before the throw. With arms spanning over 2 m, it is one of the few large Greek bronzes to survive, recovered from a shipwreck.' },
  { id: 'discobolus', room: 'B', popular: true, name: 'Discobolus', aka: 'Discus Thrower athlete', date: 'c. 460–450 BC (original)', century: [-5], region: 'Rome & Latium',
    artist: 'Myron', material: 'Bronze original lost; Roman marble copies', found: 'Copies found in Rome', original: 'Copies in Rome and London',
    uid: '50f50abf45414ad8a658325df7a5fcb3', thumb: M + '50f50abf45414ad8a658325df7a5fcb3/thumbnails/fbd4fbc3dd224e98a0a28440cd10009b/1024x576.jpeg', credit: 'SMK – National Gallery of Denmark (CC0)',
    text: 'Myron froze an athlete at the top of his swing, the body coiled like a spring. The bronze original is lost; we know it through Roman marble copies.' },
  { id: 'doryphoros', room: 'B', name: 'Doryphoros', aka: 'Spear Bearer canon Polyclitus', date: 'c. 440 BC (original)', century: [-5], region: 'Campania',
    artist: 'Polykleitos', material: 'Bronze original lost; Roman marble copies', found: 'Best copy found at Pompeii', original: 'National Archaeological Museum, Naples (copy)',
    uid: '2b213f98afa742a5880af130b4d4eddc', thumb: M + '2b213f98afa742a5880af130b4d4eddc/thumbnails/4cbdcb530eee457aa834c187e26789ad/1024x576.jpeg', credit: 'SMK – National Gallery of Denmark (CC0)',
    text: 'Made to demonstrate Polykleitos’s Canon of ideal proportions. The weight rests on one leg, so hips and shoulders tilt in balance: the classic contrapposto.' },
  { id: 'apollo', room: 'B', name: 'Apollo Belvedere', aka: 'Leochares', date: 'c. 330–320 BC (original)', century: [-4], region: 'Rome & Latium',
    artist: 'After Leochares', material: 'Marble (Roman copy of a bronze)', found: 'Rome, late 15th century', original: 'Vatican Museums',
    uid: 'fe5c0cffdc2a4f3985872212c692af0c', thumb: M + 'fe5c0cffdc2a4f3985872212c692af0c/thumbnails/230d47680844451bbca457a07fbc815d/1024x576.jpeg', credit: 'SMK – National Gallery of Denmark (CC0)',
    text: 'The god has just loosed an arrow and follows its flight. Rediscovered in the Renaissance, it was for centuries Europe’s model of ideal male beauty.' },

  { id: 'venus', room: 'C', popular: true, name: 'Venus de Milo', aka: 'Aphrodite of Milos', date: 'c. 150–125 BC', century: [-2], region: 'Aegean islands',
    artist: 'Alexandros of Antioch (attributed)', material: 'Parian marble', found: 'Island of Milos, 1820', original: 'Louvre, Paris',
    uid: '53082b5d6cef4c34a9701a2a24f58075', thumb: M + '53082b5d6cef4c34a9701a2a24f58075/thumbnails/690d5fad74ac48c0abce493e40eec577/1024x576.jpeg', credit: 'SMK – National Gallery of Denmark (CC0)',
    text: 'Found on Milos in 1820 and famous for her missing arms. The spiral pose and drapery slipping from the hips show the Hellenistic taste for movement.' },
  { id: 'nike', room: 'C', popular: true, name: 'Winged Victory of Samothrace', aka: 'Nike of Samothrace', date: 'c. 200–190 BC', century: [-2], region: 'Aegean islands',
    artist: 'Unknown', material: 'Parian marble on a grey marble ship’s prow', found: 'Samothrace, 1863', original: 'Louvre, Paris',
    uid: '0ba90c17bcc342b5bf6f08ea766662dd', thumb: M + '0ba90c17bcc342b5bf6f08ea766662dd/thumbnails/d85fd36061fd428ab99fa4937d1c523a/a356b7e6ecdc4ea1b232e4cd01f2ad96.jpeg', credit: 'p_moraiti (CC BY 4.0)',
    text: 'Victory lands on the prow of a warship, wings spread and dress pressed against her body by the sea wind. It celebrated a naval victory.' },
  { id: 'laocoon', room: 'C', popular: true, name: 'Laocoön and His Sons', aka: 'Laocoon serpents Troy Rhodes', date: 'c. 200 BC – AD 70 (debated)', century: [-2, -1, 1], region: 'Rome & Latium',
    artist: 'Agesander, Athenodoros and Polydorus of Rhodes', material: 'Marble', found: 'Rome, 1506', original: 'Vatican Museums',
    uid: '649111a9a7b74ddab3937292be5545fc', thumb: M + '649111a9a7b74ddab3937292be5545fc/thumbnails/56a3b205b42e4e38ac1820893716fae4/06523aa0a8d3434296c0713a003ff295.jpeg', credit: 'Rigsters (CC BY 4.0)',
    text: 'The Trojan priest and his sons are crushed by sea serpents. Unearthed in Rome in 1506 and seen by Michelangelo, its agony shaped Renaissance and Baroque art.' },
  { id: 'gaul', room: 'C', name: 'Dying Gaul', aka: 'Galatian Pergamon warrior', date: 'c. 230–220 BC (original)', century: [-3], region: 'Rome & Latium',
    artist: 'Unknown (Pergamon)', material: 'Marble (Roman copy of a bronze)', found: 'Rome, 17th century', original: 'Capitoline Museums, Rome',
    uid: 'a5f7d0f2934344e68a4e0734359d069e', thumb: M + 'a5f7d0f2934344e68a4e0734359d069e/thumbnails/a990810efa0f43d28dee7b756d4f2ddd/4f2b59eee52a45818e74c69dafccbf08.jpeg', credit: 'Geoffrey Marchal',
    text: 'A wounded Celtic warrior, recognisable by his neck torque and moustache, sinks onto his shield. Made for the kings of Pergamon, it gives the defeated enemy dignity.' },

  { id: 'caesar', room: 'D', name: 'Julius Caesar (Arles bust)', aka: 'Caesar Arles Rhone', date: 'c. 46 BC', century: [-1], region: 'Southern Gaul',
    artist: 'Unknown', material: 'Marble', found: 'River Rhône at Arles, 2007', original: 'Musée départemental Arles antique',
    uid: 'b7ac28da27d0474dbf4e2bf6bfbb5f8e', thumb: M + 'b7ac28da27d0474dbf4e2bf6bfbb5f8e/thumbnails/59978f29169341169dcdbf6b0fa01256/blob.jpeg', credit: 'archimore',
    text: 'Pulled from the river Rhône in 2007, this head may be one of the few portraits of Caesar made in his lifetime; the identification is debated. The lined face is not idealised.' },
  { id: 'cicero', room: 'D', name: 'Cicero', aka: 'Marcus Tullius Cicero orator', date: 'Mid-1st century BC', century: [-1], region: 'Campania',
    artist: 'Unknown', material: 'Marble (3D model of a plaster cast)', found: 'Known from Roman copies in Campania & Rome', original: 'Cast: Skulpturhalle Basel',
    uid: '7a2188e7446c47188735b79fb30d1dea', thumb: M + '7a2188e7446c47188735b79fb30d1dea/thumbnails/c51e407fb3df4594a92d458c42f9d892/d5dee6428da54b58a7f0c6e881399a80.jpeg', credit: 'Flyover Zone',
    text: 'Rome’s great orator and statesman. His portraits show a broad forehead and a thoughtful, slightly tense face: a man of words rather than of war.' },

  { id: 'augustus', room: 'E', popular: true, name: 'Augustus of Prima Porta', aka: 'Octavian emperor breastplate', date: 'Early 1st century AD', century: [1], region: 'Rome & Latium',
    artist: 'Unknown', material: 'Marble', found: 'Villa of Livia, Prima Porta, 1863', original: 'Vatican Museums',
    uid: '9d646a47625145cfa59ce2a56482af58', thumb: M + '9d646a47625145cfa59ce2a56482af58/thumbnails/987b2aea09e04971bf67b64da7b5250c/ff7b6b4fc91e456db95a03c2dd8c2fef.jpeg', credit: 'Arqueomodel3D',
    text: 'The emperor raises his arm to address his troops. His breastplate shows Roman standards returned by the Parthians in 20 BC; the Cupid on a dolphin recalls the family’s claimed descent from Venus.' },
  { id: 'tiberius', room: 'E', name: 'Tiberius', aka: 'emperor Julio-Claudian', date: 'AD 14–37', century: [1], region: 'Campania',
    artist: 'Unknown', material: 'Marble', found: 'Imperial villa complex, Capri / Campania', original: 'Michael C. Carlos Museum, Atlanta',
    uid: 'f3e8832f73884d1285dcc68504a39402', thumb: M + 'f3e8832f73884d1285dcc68504a39402/thumbnails/d54e2a1e68b644948b302fa253039eaf/50fe18a7c8644ecd87700557ab943a9f.jpeg', credit: 'Flyover Zone',
    text: 'Augustus’s stepson and successor. His portrait keeps Augustus’s calm, youthful features and comma-shaped locks, so the new ruler looks like the old one.' },

  { id: 'hadrian', room: 'F', name: 'Hadrian', aka: 'emperor beard Tivoli philhellene', date: 'c. AD 118–120', century: [2], region: 'Rome & Latium',
    artist: 'Unknown', material: 'Marble', found: 'Said to come from Hadrian’s Villa, Tivoli', original: 'Shelby White and Leon Levy Collection',
    uid: 'c8387892a06343a3ac40f914e36e79c3', thumb: M + 'c8387892a06343a3ac40f914e36e79c3/thumbnails/9eaaee0258ba4a419631f2c5cebff56a/509c87b3ff8e427abd80eaa9046cef32.jpeg', credit: 'Amiri Arts',
    text: 'The first emperor to wear a full beard, a sign of his love of Greek culture. Here he is early in his reign, with a short beard and a calm expression.' },
  { id: 'marcus', room: 'F', name: 'Marcus Aurelius', aka: 'philosopher Meditations Antonine Athens', date: '2nd century AD', century: [2], region: 'Attica',
    artist: 'Unknown', material: 'Parian marble', found: 'Dedicated in Athens (Attica) during the Antonine era', original: 'Fitzwilliam Museum, Cambridge',
    uid: 'dba064e7f177442c9e20f755042bf662', thumb: M + 'dba064e7f177442c9e20f755042bf662/thumbnails/79219d0b0472448f9ca21db60397a887/488fc2bce22c48c3bb7db51a87e21277.jpeg', credit: 'Fitzwilliam Museum (CC BY 4.0)',
    text: 'The philosopher-emperor, author of the Meditations. Curls and beard carved with a drill create the strong light and shadow typical of Antonine portraits.' }
];

/* ---------------------------------------------------------
   2. STATE
   --------------------------------------------------------- */
const state = {
  screen: 'home',
  museum: null,
  tour: 'full',                       // full | must | custom (controlled from Rooms)
  eras: new Set(), regions: new Set(),
  floor: 0,
  stepFree: false,
  exhibit: null,
  prevRoom: null,                     // tracks previous room for room-change banner
  show3d: false,
  focusRoom: null,
  query: '',                          // Home museum search query
  homeOnlyOpen: true,                 // Home filter pill: Open now vs All museums
  exhibitQuery: ''                    // List direct exhibit search query
};
const seenGuide = {};

const $ = (s, el = document) => el.querySelector(s);
const room = id => ROOMS.find(r => r.id === id);
const exhibit = id => EXHIBITS.find(e => e.id === id);
const exhibitsIn = r => EXHIBITS.filter(e => e.room === r);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
const centuryLabel = c => c < 0 ? `${ord(-c)} c. BC` : `${ord(c)} c. AD`;
const imgTag = (e, cls = '') =>
  `<img class="${cls}" src="${e.thumb}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph'}))">`;

const ICON = {
  access: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M12 7v6h5l2 5"/><path d="M9 10a5 5 0 1 0 6 8"/></svg>',
  chev: '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  cube: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/></svg>',
  column: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-5 9 5"/><path d="M4 9h16M6 9v9M10 9v9M14 9v9M18 9v9M3 20h18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
  walk: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
};

/* ---------------------------------------------------------
   3. TOURS — Whole, Must-see, Custom (kept purely on Rooms)
   --------------------------------------------------------- */
const TOURS = {
  full:   'Whole tour — every exhibit',
  must:   'Must-see — 6 most popular',
  custom: 'Custom — by era & region'
};
const ERAS = [...new Set(EXHIBITS.flatMap(e => e.century))].sort((a, b) => a - b);
const REGIONS = [...new Set(EXHIBITS.map(e => e.region))].filter(r => r !== 'Unknown').sort();

function matchesCustom(e, eras = state.eras, regions = state.regions) {
  if (!eras.size && !regions.size) return false;
  return (!eras.size || e.century.some(c => eras.has(c))) && (!regions.size || regions.has(e.region));
}
function tourExhibits(r) {
  const list = exhibitsIn(r);
  if (state.tour === 'must') return list.filter(e => e.popular);
  if (state.tour === 'custom') return list.filter(e => matchesCustom(e));
  return list;
}
function tourRooms() { return ROOMS.map(r => r.id).filter(r => tourExhibits(r).length); }
function floorExhibitCount(f) {
  return ROOMS.filter(r => r.floor === f).reduce((n, r) => n + tourExhibits(r.id).length, 0);
}
function statsFor(rooms, count) {
  const twoFloors = rooms.some(r => room(r).floor === 1);
  const minutes = count * (state.tour === 'must' ? 6 : 5) + rooms.length * 2 + (twoFloors ? (state.stepFree ? 6 : 4) : 0);
  return { rooms, count, minutes, twoFloors };
}
function tourStats() {
  const rooms = tourRooms();
  return statsFor(rooms, rooms.reduce((n, r) => n + tourExhibits(r).length, 0));
}
function sequence() {
  const seq = tourRooms().flatMap(r => tourExhibits(r).map(e => e.id));
  return seq.length ? seq : EXHIBITS.map(e => e.id);
}
function customSummary() {
  const eras = [...state.eras].sort((a, b) => a - b).map(centuryLabel);
  const regs = [...state.regions];
  const short = arr => !arr.length ? 'Any' : arr.length <= 2 ? arr.join(', ') : `${arr.slice(0, 2).join(', ')} +${arr.length - 2}`;
  return `<span class="lines"><span><b>Era:</b> ${short(eras)}</span><span><b>Region:</b> ${short(regs)}</span></span>`;
}

/* ---------------------------------------------------------
   4. NAVIGATION
   --------------------------------------------------------- */
let depth = 0;
function go(screen, opts = {}, push = true) {
  if (screen !== 'home' && !state.museum) screen = 'home';
  if (opts.exhibit !== undefined && opts.exhibit !== state.exhibit) {
    const oldEx = exhibit(state.exhibit);
    state.prevRoom = oldEx ? oldEx.room : null;
    state.exhibit = opts.exhibit;
    state.show3d = false;
  }
  if (screen === 'info' && !state.exhibit) {
    const seq = sequence();
    if (seq.length) {
      state.prevRoom = null;
      state.exhibit = seq[0];
    }
  }
  if (opts.room !== undefined) state.focusRoom = opts.room;
  state.screen = screen;
  document.querySelectorAll('.screen').forEach(s => { s.hidden = s.id !== screen; });
  document.querySelectorAll('#tabs .tab').forEach(b => {
    b.hidden = !state.museum || screen === 'home';
    if (b.dataset.go === screen) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  $('#title').textContent = screen === 'home' || !state.museum ? 'Museum Guide' : MUSEUM.short;
  $('#backBtn').style.visibility = screen === 'home' ? 'hidden' : 'visible';
  $('#museumInfoBtn').hidden = !state.museum || screen === 'home';
  if (screen === 'home') renderHome();
  if (screen === 'rooms') renderPlan();
  if (screen === 'list') renderList();
  if (screen === 'info') renderInfo();
  if (!opts.keepScroll) document.getElementById(screen).scrollTop = 0;
  if (push) { depth++; history.pushState({ screen, exhibit: state.exhibit, room: state.focusRoom, depth }, '', '#' + screen + (screen === 'info' && state.exhibit ? '-' + state.exhibit : '')); }
  if (state.museum && screen !== 'home' && !seenGuide[screen] && tutIndex < 0) setTimeout(() => startGuide(screen), 250);
}
window.addEventListener('popstate', e => {
  const s = e.state || { screen: 'home', depth: 0 };
  depth = s.depth || 0;
  closeGuide(true);
  go(s.screen, { exhibit: s.exhibit ?? state.exhibit, room: s.room ?? null }, false);
});
function back() { if (depth > 0) history.back(); else go('home'); }

/* ---------------------------------------------------------
   5. HOME — predictable search + Open now / All pills
   --------------------------------------------------------- */
const normalize = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function searchMuseums(query) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return MUSEUMS.filter(m => words.every(w => normalize(m.name + ' ' + m.city).includes(w)));
}
function museumCardHTML(m) {
  const statusTag = m.openNow
    ? `<span class="badge-open">Open now · ${esc(m.hours)}</span>`
    : `<span class="badge-closed">${esc(m.statusNote || 'Closed')}</span>`;
  return `<li><button class="mcard ${m.live ? 'live' : 'demo'}" data-museum="${m.id}">
    <span class="mi" aria-hidden="true">${ICON.column}</span>
    <span style="min-width:0;flex:1">
      <span class="t">${esc(m.name)}</span>
      <span class="s">${esc(m.city)}</span>
      <span class="meta-tags">${statusTag}</span>
    </span>
    ${m.live ? ICON.chev : '<span class="badge-demo">Demo</span>'}
  </button></li>`;
}
function renderHome() {
  const hasQuery = state.query.trim().length > 0;
  $('#clearMuseumQ').hidden = !hasQuery;

  const openCount = MUSEUMS.filter(m => m.openNow).length;
  $('#homeFilterPills').innerHTML = `
    <button type="button" class="fpill" id="pillOpen" aria-pressed="${state.homeOnlyOpen}">Open now (${openCount})</button>
    <button type="button" class="fpill" id="pillAll" aria-pressed="${!state.homeOnlyOpen}">All museums (${MUSEUMS.length})</button>
  `;

  let res = searchMuseums(state.query);
  if (state.homeOnlyOpen && !hasQuery) {
    res = res.filter(m => m.openNow);
  }

  if (!res.length) {
    $('#museumResults').innerHTML = `<div class="empty" role="status"><b>No museum found</b><span class="muted small">Try another keyword or clear the search.</span></div>`;
    return;
  }

  $('#museumResults').innerHTML = `<ul class="museums">${res.map(museumCardHTML).join('')}</ul>`;
}
function chooseMuseum(id) {
  const m = MUSEUMS.find(x => x.id === id);
  if (!m.live) return toast(m.openNow ? 'Demo only: this open museum has no map data yet.' : 'Demo only: this museum is currently closed.');
  state.museum = id;
  go('rooms');
}

/* ---------------------------------------------------------
   6. ROOMS — floor plan (original tour filters untouched)
   --------------------------------------------------------- */
const RECT = { W: [10, 10, 90, 280], N: [100, 10, 140, 90], E: [240, 10, 90, 280] };
const CENTER = { W: [55, 160], N: [170, 52], E: [285, 160] };
const NODE = { ENT: [170, 366], LOB: [170, 338], SW: [105, 296], NW: [105, 104], NE: [235, 104], SE: [235, 296], ST: [47, 340], LF: [293, 340] };

let planK = 1;
const scaleY = (pt, k) => [pt[0], +(pt[1] * k).toFixed(1)];

function routePoints(floor, rooms, k) {
  const onFloor = rooms.filter(r => room(r).floor === floor);
  const goesUp = rooms.some(r => room(r).floor === 1);
  const lift = state.stepFree ? NODE.LF : NODE.ST;
  const wings = ROOMS.filter(r => r.floor === floor);
  const loop = pts => {
    pts.push(NODE.SW);
    wings.forEach(r => {
      if (r.wing === 'W') { if (onFloor.includes(r.id)) pts.push(CENTER.W); pts.push(NODE.NW); }
      if (r.wing === 'N') { if (onFloor.includes(r.id)) pts.push(CENTER.N); pts.push(NODE.NE); }
      if (r.wing === 'E') { if (onFloor.includes(r.id)) pts.push(CENTER.E); pts.push(NODE.SE); }
    });
  };
  const pts = [];
  if (floor === 0) {
    if (!rooms.length) return '';
    pts.push(NODE.ENT, NODE.LOB);
    if (onFloor.length) { loop(pts); pts.push(goesUp && state.stepFree ? NODE.SE : NODE.LOB); }
    if (goesUp) pts.push(lift); else pts.push(NODE.ENT);
  } else {
    if (!onFloor.length) return '';
    pts.push(lift, NODE.LOB); loop(pts); pts.push(NODE.LOB, lift);
  }
  return pts.map(p => scaleY(p, k).join(',')).join(' ');
}

function planSVG(floor, k = 1) {
  const Y = v => +(v * k).toFixed(1);
  const rooms = tourRooms();
  const goesUp = rooms.some(r => room(r).floor === 1);
  const used = goesUp ? (state.stepFree ? 'LF' : 'ST') : '';
  let bg = '', hits = '';
  ROOMS.filter(r => r.floor === floor).forEach(r => {
    const [x, y, w, h] = RECT[r.wing], cx = CENTER[r.wing][0], cy = Y(CENTER[r.wing][1]);
    const on = rooms.includes(r.id), step = rooms.indexOf(r.id) + 1;
    const pulse = state.focusRoom === r.id ? ' pulse' : '';
    bg += `<rect class="p-room${on ? ' on' : ''}" x="${x}" y="${Y(y)}" width="${w}" height="${Y(h)}" stroke-width="1"/>`;
    const label = `Room ${r.id}, ${r.period}${on ? `, stop ${step} of your tour` : ', not on your tour'}. Open exhibits`;
    hits += `<g class="hit" role="button" tabindex="0" data-room="${r.id}" aria-label="${label}">
      <rect x="${x}" y="${Y(y)}" width="${w}" height="${Y(h)}" fill="transparent"/>
      <circle class="mk${on ? '' : ' off'}${pulse}" cx="${cx}" cy="${cy}" r="15" stroke-width="1.5" ${on ? '' : 'stroke-dasharray="4 3"'}/>
      <text class="mk-t${on ? '' : ' off'}" x="${cx}" y="${cy + 5}" text-anchor="middle" font-weight="600" font-size="14">${r.id}</text>
      <text class="p-text ${on ? 'halo-on' : 'halo-off'}" x="${cx}" y="${cy + 30}" text-anchor="middle" font-size="11">${r.period}</text>
      ${on ? `<circle class="stop" cx="${cx + 13}" cy="${cy - 13}" r="8"/><text class="stop-t" x="${cx + 13}" y="${cy - 10}" text-anchor="middle" font-weight="600" font-size="10">${step}</text>` : ''}
      ${state.stepFree && on ? `<rect class="seat" x="${cx - 17}" y="${cy + 38}" width="34" height="15" rx="1"/><text class="seat-t" x="${cx}" y="${cy + 49}" text-anchor="middle" font-size="9" font-weight="600">SEAT</text>` : ''}
    </g>`;
  });
  let cols = '';
  const rowsN = Math.max(5, Math.round(Y(176) / 30));
  for (let i = 0; i < 5; i++) cols += `<circle class="p-col" cx="${118 + i * 26}" cy="${Y(118)}" r="3"/><circle class="p-col" cx="${118 + i * 26}" cy="${Y(272)}" r="3"/>`;
  for (let j = 1; j < rowsN; j++) { const cy = Y(118) + (Y(272) - Y(118)) * j / rowsN; cols += `<circle class="p-col" cx="118" cy="${cy.toFixed(1)}" r="3"/><circle class="p-col" cx="222" cy="${cy.toFixed(1)}" r="3"/>`; }
  const vb = Y(300), vh = Y(344) - Y(300);
  const vbox = (x, label, key) => `<rect class="vbox${used === key ? ' use' : ''}" x="${x}" y="${vb}" width="58" height="${vh}" stroke-width="${used === key ? 1.5 : 1}"/>
    <text class="vbox-t${used === key ? ' use' : ''}" x="${x + 29}" y="${vb + 17}" text-anchor="middle" font-size="11">${label}</text>`;
  const route = routePoints(floor, rooms, k);
  const mid = (Y(110) + Y(286)) / 2;
  return `<svg viewBox="0 0 340 ${Y(380)}" preserveAspectRatio="xMidYMin meet" role="group" aria-label="${MUSEUM.floors[floor]} plan. Atrium in the centre, rooms around it.">
    <rect class="p-bg" x="6" y="6" width="328" height="${Y(374) - 6}" stroke-width="1.5"/>
    ${bg}
    <rect class="p-atrium" x="110" y="${Y(110)}" width="120" height="${Y(286) - Y(110)}" stroke-width="1" ${floor ? 'stroke-dasharray="5 4"' : ''}/>
    ${cols}
    <text class="p-serif" x="170" y="${mid}" text-anchor="middle" font-size="13">Atrium</text>
    <text class="p-muted" x="170" y="${mid + 15}" text-anchor="middle" font-size="10">${floor ? 'open to below' : 'open courtyard'}</text>
    <rect class="p-lobby" x="10" y="${Y(292)}" width="320" height="${Y(370) - Y(292)}" stroke-width="1"/>
    ${vbox(18, 'Stairs', 'ST')}${vbox(264, 'Lift', 'LF')}
    <text class="p-muted" x="112" y="${Y(366) - 2}" text-anchor="middle" font-size="11">${floor ? 'Landing · Café' : 'Entrance hall'}</text>
    ${route ? `<polyline class="p-route" points="${route}" stroke-width="2" stroke-dasharray="6 4"/>` : ''}
    ${hits}
    ${floor === 0 ? `<circle class="you" cx="170" cy="${Y(366) - 4}" r="6" stroke-width="2"/><text class="you-t" x="181" y="${Y(366)}" font-size="10" font-weight="600">You are here</text>` : ''}
  </svg>`;
}

function fitPlan() {
  const sec = $('#rooms'), box = $('#planBox');
  if (!sec || sec.hidden || !box) return;
  const cs = getComputedStyle(sec);
  const used = [...sec.children].filter(c => c !== box).reduce((n, c) => n + c.offsetHeight, 0);
  const gaps = parseFloat(cs.rowGap || 0) * (sec.children.length - 1);
  const free = sec.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - used - gaps;
  const naturalH = box.clientWidth * 380 / 340;
  const k = Math.min(1.6, Math.max(1, free / naturalH));
  if (Math.abs(k - planK) > 0.02) { planK = k; box.innerHTML = planSVG(state.floor, planK); }
}

function renderPlan() {
  const st = tourStats();
  const empty = !st.rooms.length;
  const firstEx = empty ? '' : tourExhibits(st.rooms[0])[0].id;
  const f0 = floorExhibitCount(0), f1 = floorExhibitCount(1);
  const summary = state.tour === 'custom' && empty
    ? 'Choose an era or region to build your tour.'
    : `${st.rooms.length} room${st.rooms.length > 1 ? 's' : ''} · ${st.count} exhibit${st.count > 1 ? 's' : ''} · ≈ ${st.minutes} min`;
  $('#rooms').innerHTML = `
    <div class="controls">
      <label class="sr" for="tourSel">Tour</label>
      <select class="select" id="tourSel">${Object.entries(TOURS).map(([k, v]) => `<option value="${k}" ${state.tour === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <button class="toggle-icon" id="accessBtn" aria-pressed="${state.stepFree}" aria-label="Step-free route (lift and ramps)" title="Step-free route">${ICON.access}</button>
    </div>
    ${state.tour === 'custom' ? `<button class="chipline" id="customBtn" aria-label="Edit custom tour">${customSummary()}<span class="edit">Edit</span></button>` : ''}
    <button class="switch2" id="floorSw" role="switch" aria-checked="${state.floor === 1}" aria-label="Switch floor: Ground Greek or Top Roman">
      <span>Ground · Greek${f0 ? `<span class="fbadge" aria-label="${f0} exhibits on ground floor">${f0}</span>` : ''}</span>
      <span>Top · Roman${f1 ? `<span class="fbadge" aria-label="${f1} exhibits on top floor">${f1}</span>` : ''}</span>
    </button>
    <div class="plan" id="planBox">${planSVG(state.floor, planK)}</div>
    <div class="summary" id="summary"><p role="status">${summary}</p>
      <button class="btn btn-primary" id="startTourBtn" ${empty ? '' : `data-ex="${firstEx}"`} ${empty ? 'disabled' : ''}>Start tour ›</button></div>`;
  planK = 1; requestAnimationFrame(fitPlan);
  state.focusRoom = null;
}

/* Custom tour sheet */
function openCustom() {
  $('#customSheet').hidden = false;
  renderCustom();
  setTimeout(() => $('#csDone').focus(), 30);
}
function renderCustom() {
  $('#eraChips').innerHTML = ERAS.map(c => `<button class="chip" data-era="${c}" aria-pressed="${state.eras.has(c)}">${centuryLabel(c)}</button>`).join('');
  $('#regionChips').innerHTML = REGIONS.map(r => `<button class="chip" data-region="${esc(r)}" aria-pressed="${state.regions.has(r)}">${esc(r)}</button>`).join('');
  const all = EXHIBITS.filter(e => matchesCustom(e));
  const rooms = [...new Set(all.map(e => e.room))];
  $('#csCount').textContent = !state.eras.size && !state.regions.size ? 'Nothing chosen yet.'
    : all.length ? `${all.length} exhibit${all.length > 1 ? 's' : ''} in ${rooms.length} room${rooms.length > 1 ? 's' : ''}` : 'No exhibits match. Try another era or region.';
  $('#csDone').disabled = !all.length;
}
function closeCustom() {
  $('#customSheet').hidden = true;
  renderPlan();
  const b = $('#customBtn'); b && b.focus();
}

/* ---------------------------------------------------------
   7. LIST — Tour room-by-room + direct Exhibit Search Bar
   --------------------------------------------------------- */
function rowHTML(e, sub, hint = '') {
  return `<li><button class="row" data-ex="${e.id}">${imgTag(e)}
    <span style="min-width:0"><span class="t">${esc(e.name)}${e.popular ? '<span class="pop">Popular</span>' : ''}</span><span class="s">${esc(sub)}</span></span>
    ${hint ? `<span class="hint">${hint}</span>` : ICON.chev}</button></li>`;
}
function matchesExhibitQuery(e, words) {
  const r = room(e.room);
  const hay = normalize([e.name, e.aka, e.date, e.artist, e.material, e.region, e.found, r ? r.period : '', 'room ' + e.room].join(' '));
  return words.every(w => hay.includes(w));
}
function renderList(preserveSearchFocus = false) {
  const q = state.exhibitQuery;
  const words = normalize(q).split(/\s+/).filter(Boolean);
  const isSearching = words.length > 0;

  const searchBarHTML = `
    <form class="field list-search" id="exhibitSearchForm" role="search" onsubmit="return false">
      ${ICON.search}
      <label for="exhibitQ" class="sr">Search exhibits</label>
      <input id="exhibitQ" type="search" value="${esc(q)}" placeholder="Find exhibit, artist, room..." autocomplete="off">
      <button type="button" class="clear-x" id="clearExhibitQ" aria-label="Clear exhibit search" ${isSearching ? '' : 'hidden'}>×</button>
    </form>`;

  let bodyHTML = '';

  if (isSearching) {
    // Direct search across ALL museum exhibits so visitors can jump straight to any artwork
    const matches = EXHIBITS.filter(e => matchesExhibitQuery(e, words));
    bodyHTML = `<div class="list-sub"><span>${matches.length} matching exhibit${matches.length === 1 ? '' : 's'} across all rooms</span></div>`;
    if (!matches.length) {
      bodyHTML += `<div class="empty" role="status"><b>No exhibit found</b><span class="muted small">Try searching by statue name (e.g. Venus, Kouros), artist, or room.</span></div>`;
    } else {
      bodyHTML += `<ul class="rows">${matches.map(e => {
        const r = room(e.room);
        return rowHTML(e, `Room ${e.room} · ${r.period} · ${e.date}`);
      }).join('')}</ul>`;
    }
  } else {
    // Standard room-by-room tour view
    const rooms = tourRooms();
    let hintUsed = false;
    const group = (rid, inTour) => {
      const r = room(rid), list = inTour ? tourExhibits(rid) : exhibitsIn(rid);
      return `<section class="group" id="g-${rid}">
        <h2><span class="tag${inTour ? '' : ' off'}" aria-hidden="true">${rid}</span>Room ${rid} · ${r.period}
          <span class="muted small" style="margin-left:auto;font-weight:600">${MUSEUM.floors[r.floor].split(' ')[0]}</span></h2>
        <ul class="rows">${list.map(e => { const h = !hintUsed ? (hintUsed = true, 'Tap for more info') : ''; return rowHTML(e, e.date, h); }).join('')}</ul>
      </section>`;
    };
    const others = ROOMS.map(r => r.id).filter(r => !rooms.includes(r));
    bodyHTML = `<div class="list-sub"><span>${TOURS[state.tour].split(' — ')[0]} · in route order</span></div>`
      + (rooms.length
        ? rooms.map(r => group(r, true)).join('')
        : `<div class="empty"><b>Your custom tour is empty</b><span class="muted small">Pick an era or region in Rooms first.</span><button class="btn btn-primary" data-go="rooms">Go to Rooms</button></div>`)
      + (others.length ? `<details class="others"${state.focusRoom && others.includes(state.focusRoom) ? ' open' : ''}><summary>Other rooms (${others.length})</summary>${others.map(r => group(r, false)).join('')}</details>` : '');
  }

  $('#list').innerHTML = searchBarHTML + bodyHTML;

  if (preserveSearchFocus) {
    const inp = $('#exhibitQ');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  } else if (state.focusRoom && !isSearching) {
    const g = document.getElementById('g-' + state.focusRoom);
    if (g) setTimeout(() => { g.scrollIntoView({ block: 'start' }); g.classList.add('flash'); setTimeout(() => g.classList.remove('flash'), 1200); }, 30);
    state.focusRoom = null;
  }
}

/* ---------------------------------------------------------
   8. EXHIBIT (INFO) — exhibit view + room change indicator
   --------------------------------------------------------- */
function renderInfo() {
  const e = exhibit(state.exhibit);
  if (!e) {
    $('#info').innerHTML = `<div class="empty"><span class="muted">Pick an exhibit to see it here in 3D.</span><button class="btn btn-primary" data-go="list">Open the list</button></div>`;
    return;
  }
  const r = room(e.room), seq = sequence(), i = seq.indexOf(e.id);
  const prevId = i > 0 ? seq[i - 1] : null;
  const nextId = i >= 0 && i < seq.length - 1 ? seq[i + 1] : null;
  const nextEx = nextId ? exhibit(nextId) : null;
  const nextRoom = nextEx && nextEx.room !== e.room ? room(nextEx.room) : null;

  let roomChangeBanner = '';
  if (state.prevRoom && state.prevRoom !== e.room) {
    const prevR = room(state.prevRoom);
    const floorChanged = prevR && prevR.floor !== r.floor;
    const accessHint = floorChanged
      ? (state.stepFree ? `Take the Lift to ${MUSEUM.floors[r.floor]}` : `Take the Stairs to ${MUSEUM.floors[r.floor]}`)
      : `${MUSEUM.floors[r.floor]} · ${r.dates}`;
    roomChangeBanner = `
      <div class="room-banner" role="status" aria-live="polite">
        ${ICON.walk}
        <div>
          <span>Entered Room ${r.id} · ${r.period}</span>
          <span class="rb-sub">${accessHint}</span>
        </div>
      </div>`;
  }

  const nextLabel = nextEx
    ? (nextRoom ? `Next: Room ${nextRoom.id} (${nextRoom.period}) ›` : 'Next exhibit ›')
    : 'Finish tour · Back to list';

  const media = state.show3d
    ? `<div class="loading" id="v-loading"><div class="spinner"></div>Loading 3D model…</div>
       <iframe title="3D model of ${esc(e.name)}" src="https://sketchfab.com/models/${e.uid}/embed?autostart=1&preload=1&ui_infos=0&ui_inspector=0&ui_settings=0&ui_help=0&ui_vr=0&ui_ar=0&ui_annotations=0&ui_theme=dark&dnt=1"
         allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen onload="var l=document.getElementById('v-loading'); if(l) l.remove()"></iframe>`
    : `${imgTag(e)}<button class="poster" id="load3d" aria-label="View ${esc(e.name)} in 3D"><span class="cta">${ICON.cube} View in 3D</span></button>`;

  $('#info').innerHTML = `
    ${roomChangeBanner}
    <div><h2 class="h1">${esc(e.name)}</h2>
      <p class="meta-line"><span>${esc(e.date)}</span>
        <button class="room-pill" data-maproom="${r.id}" aria-label="Show Room ${r.id} on map">Room ${r.id} · ${r.period} (${MUSEUM.floors[r.floor].split(' ')[0]})</button>
      </p></div>
    <div class="media" id="media">${media}</div>
    <p class="desc">${esc(e.text)}</p>
    <details class="more" open><summary>Archaeological details</summary>
      <dl class="facts">
        <dt>Artist</dt><dd>${esc(e.artist)}</dd>
        <dt>Material</dt><dd>${esc(e.material)}</dd>
        <dt>Found</dt><dd>${esc(e.found)}</dd>
        <dt>Region</dt><dd>${esc(e.region)}</dd>
        <dt>Original</dt><dd>${esc(e.original)}</dd>
        <dt>3D model</dt><dd>${esc(e.credit)}, Sketchfab</dd>
      </dl></details>
    <div class="nav2">
      <button class="btn btn-ghost" ${prevId ? `data-ex="${prevId}"` : 'disabled'} aria-label="Previous exhibit">‹ Prev</button>
      <button class="btn btn-primary" style="flex:1" ${nextId ? `data-ex="${nextId}"` : 'data-go="list"'}>${nextLabel}</button>
    </div>`;
}

/* ---------------------------------------------------------
   9. TOAST
   --------------------------------------------------------- */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------------------------------------------------------
   10. THEME
   --------------------------------------------------------- */
function setTheme(t, announce) {
  document.documentElement.dataset.theme = t;
  $('#themeBtn').innerHTML = t === 'dark' ? ICON.sun : ICON.moon;
  $('#themeBtn').setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  try { localStorage.setItem('theme', t); } catch (e) {}
  if (announce) toast(t === 'dark' ? 'Dark mode on' : 'Light mode on');
}

/* ---------------------------------------------------------
   11. PAGE GUIDE BOT
   --------------------------------------------------------- */
const PAGE_NAME = { home: 'Home', rooms: 'Rooms', list: 'List', info: 'Exhibit' };
const GUIDES = {
  home: [
    { sel: '#museumSearch', title: 'Search museums', text: 'Type a museum name or topic to search across all museums.' },
    { sel: '#homeFilterPills', title: 'Open now or All', text: 'Switch between museums that are open right now and the full museum directory.' },
    { sel: '#museumResults .mcard', title: 'Start your visit', text: 'Tap the first museum to see its floor plan and exhibits.' },
    { sel: '#botBtn', title: 'I am your guide', text: 'Tap me on any page and I will explain that page.' }
  ],
  rooms: [
    { sel: '#tourSel', title: 'Choose your tour', text: 'Whole tour: every exhibit. Must-see: the 6 most popular. Custom: by era and region.' },
    { sel: '#customBtn', title: 'Your custom choices', text: 'Tap here to change the eras and regions of your custom tour.' },
    { sel: '#accessBtn', title: 'Step-free route', text: 'Uses the lift and ramps instead of stairs, and marks rooms with seating.' },
    { sel: '#floorSw', title: 'Floors & stop counts', text: 'Switch between the Ground floor (Greek) and the Top floor (Roman).' },
    { sel: '#planBox', title: 'The map', text: 'Rooms surround the central atrium. Numbers show the order of your route. Tap a room to see its exhibits.' },
    { sel: '#startTourBtn', title: 'Start your tour', text: 'See the total duration and tap Start tour to jump straight to the first exhibit.' }
  ],
  list: [
    { sel: '#exhibitSearchForm', title: 'Find an exhibit directly', text: 'Type a statue name, artist, or room to jump straight to any exhibit in the museum.' },
    { sel: '#list .group h2', title: 'Rooms in order', text: 'Your tour, room by room, in the order of the route.' },
    { sel: '#list .row', title: 'Exhibits', text: 'Tap an exhibit to view its 3D model and archaeological details.' },
    { sel: '#tabs', title: 'Always here', text: 'Rooms, List and Exhibit stay at the bottom so you can switch views anytime.' }
  ],
  info: [
    { sel: '#media', title: '3D view', text: 'Tap View in 3D to load the interactive statue. Drag to rotate, pinch to zoom.' },
    { sel: 'details.more', title: 'Archaeological details', text: 'Artist, material, findspot, region and current collection are displayed right below.' },
    { sel: '.nav2', title: 'Room-by-room navigation', text: 'Step through exhibits; when the next exhibit is in another room, the button warns you before moving.' },
    { sel: '#museumInfoBtn', title: 'Museum visitor info', text: 'Tap the info icon at the top anytime for opening hours and accessibility details.' }
  ]
};
let tutIndex = -1, tutSteps = [], tutPage = '';
function startGuide(page = state.screen) {
  seenGuide[page] = true;
  tutSteps = GUIDES[page].filter(s => { const el = $(s.sel); return el && el.offsetParent !== null; });
  if (!tutSteps.length) return;
  tutPage = page; tutIndex = 0;
  $('#tutorial').hidden = false;
  showStep();
}
function closeGuide(silent) {
  if (tutIndex < 0) return;
  $('#tutorial').hidden = true; tutIndex = -1;
  if (!silent) $('#botBtn').focus();
}
function showStep() {
  const s = tutSteps[tutIndex];
  $('#tutPage').textContent = `Page guide · ${PAGE_NAME[tutPage]}`;
  $('#tutTitle').textContent = s.title;
  $('#tutText').textContent = s.text;
  $('#tutSteps').textContent = `${tutIndex + 1} / ${tutSteps.length}`;
  $('#tutBack').hidden = tutIndex === 0;
  $('#tutNext').textContent = tutIndex === tutSteps.length - 1 ? 'Got it' : 'Next';
  requestAnimationFrame(() => {
    const el = $(s.sel), devEl = $('#device'), dev = devEl.getBoundingClientRect();
    if (!el) return;
    el.scrollIntoView({ block: 'nearest' });
    const r = el.getBoundingClientRect(), pad = 6, bw = parseFloat(getComputedStyle(devEl).borderTopWidth) || 0;
    const ring = $('#tutRing');
    ring.style.left = (r.left - dev.left - bw - pad) + 'px';
    ring.style.top = (r.top - dev.top - bw - pad) + 'px';
    ring.style.width = (r.width + pad * 2) + 'px';
    ring.style.height = (r.height + pad * 2) + 'px';
    const card = $('#tutCard'), cardH = card.offsetHeight, inner = dev.height - bw * 2;
    const below = r.bottom - dev.top - bw + 14, above = r.top - dev.top - bw - 14 - cardH;
    card.style.top = (below + cardH < inner - 8 ? below : Math.max(8, above)) + 'px';
    $('#tutNext').focus();
  });
}

/* ---------------------------------------------------------
   12. EVENTS
   --------------------------------------------------------- */
document.addEventListener('click', ev => {
  const t = ev.target.closest('button, [data-room]');
  if (!t || t.disabled) return;
  if (t.dataset.museum) return chooseMuseum(t.dataset.museum);
  if (t.dataset.go) return go(t.dataset.go);
  if (t.dataset.ex) return go('info', { exhibit: t.dataset.ex });
  if (t.dataset.maproom) { state.floor = room(t.dataset.maproom).floor; return go('rooms', { room: t.dataset.maproom }); }
  if (t.dataset.room) return go('list', { room: t.dataset.room });
  if (t.dataset.era) { const c = +t.dataset.era; state.eras.has(c) ? state.eras.delete(c) : state.eras.add(c); renderCustom(); $(`[data-era="${c}"]`).focus(); return; }
  if (t.dataset.region) { const r = t.dataset.region; state.regions.has(r) ? state.regions.delete(r) : state.regions.add(r); renderCustom(); $(`[data-region="${CSS.escape(r)}"]`).focus(); return; }
  switch (t.id) {
    case 'pillOpen':
      state.homeOnlyOpen = true;
      renderHome();
      $('#pillOpen').focus();
      return;
    case 'pillAll':
      state.homeOnlyOpen = false;
      renderHome();
      $('#pillAll').focus();
      return;
    case 'clearMuseumQ':
      state.query = '';
      $('#q').value = '';
      renderHome();
      $('#q').focus();
      return;
    case 'clearExhibitQ':
      state.exhibitQuery = '';
      renderList(true);
      return;
    case 'backBtn': return back();
    case 'homeBtn':
      state.query = '';
      $('#q').value = '';
      return go('home');
    case 'museumInfoBtn':
      $('#museumInfoSheet').hidden = false;
      setTimeout(() => $('#miClose').focus(), 30);
      return;
    case 'miClose':
      $('#museumInfoSheet').hidden = true;
      $('#museumInfoBtn').focus();
      return;
    case 'botBtn': return startGuide(state.screen);
    case 'themeBtn': return setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
    case 'customBtn': return openCustom();
    case 'csClear': state.eras.clear(); state.regions.clear(); renderCustom(); return;
    case 'csDone': {
      state.tour = 'custom';
      const seq = sequence();
      if (seq.length && !seq.includes(state.exhibit)) state.exhibit = seq[0];
      closeCustom();
      const st = tourStats();
      toast(`Custom tour: ${st.count} exhibits, ≈ ${st.minutes} min`);
      return;
    }
    case 'accessBtn':
      state.stepFree = !state.stepFree;
      toast(state.stepFree ? 'Step-free route on: lift, ramps and seating' : 'Step-free route off');
      renderPlan(); $('#accessBtn').focus(); return;
    case 'floorSw':
      state.floor = state.floor ? 0 : 1;
      renderPlan(); $('#floorSw').focus(); return;
    case 'load3d':
      state.show3d = true; renderInfo(); return;
    case 'tutNext': tutIndex < tutSteps.length - 1 ? (tutIndex++, showStep()) : closeGuide(); return;
    case 'tutBack': if (tutIndex > 0) { tutIndex--; showStep(); } return;
    case 'tutSkip': closeGuide(); return;
  }
});
$('#customSheet').addEventListener('click', ev => { if (ev.target.id === 'customSheet') closeCustom(); });
$('#museumInfoSheet').addEventListener('click', ev => { if (ev.target.id === 'museumInfoSheet') { $('#museumInfoSheet').hidden = true; $('#museumInfoBtn').focus(); } });
document.addEventListener('change', ev => {
  if (ev.target.id === 'tourSel') {
    state.tour = ev.target.value;
    if (state.tour === 'custom') { renderPlan(); return openCustom(); }
    const seq = sequence();
    if (seq.length && !seq.includes(state.exhibit)) state.exhibit = seq[0];
    const st = tourStats();
    toast(`${TOURS[state.tour].split(' — ')[0]}: ${st.rooms.length} rooms, ≈ ${st.minutes} min`);
    renderPlan(); $('#tourSel').focus();
  }
  if (ev.target.id === 'deviceSel') {
    const [w, h] = ev.target.value.split('x');
    $('#device').style.setProperty('--dw', w); $('#device').style.setProperty('--dh', h);
    if (state.screen === 'rooms') renderPlan();
    if (tutIndex >= 0) showStep();
  }
});
document.addEventListener('input', ev => {
  if (ev.target.id === 'q') {
    state.query = ev.target.value;
    renderHome();
  }
  if (ev.target.id === 'exhibitQ') {
    state.exhibitQuery = ev.target.value;
    renderList(true);
  }
});
document.addEventListener('keydown', ev => {
  if (!$('#tutorial').hidden) {
    if (ev.key === 'Escape') closeGuide();
    if (ev.key === 'ArrowRight') $('#tutNext').click();
    if (ev.key === 'ArrowLeft' && tutIndex > 0) $('#tutBack').click();
    return;
  }
  if (!$('#customSheet').hidden && ev.key === 'Escape') return closeCustom();
  if (!$('#museumInfoSheet').hidden && ev.key === 'Escape') { $('#museumInfoSheet').hidden = true; $('#museumInfoBtn').focus(); return; }
  const t = ev.target.closest && ev.target.closest('[role="button"][data-room]');
  if (t && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
});
window.addEventListener('resize', () => { if (state.screen === 'rooms') renderPlan(); if (tutIndex >= 0) showStep(); });

/* ---------------------------------------------------------
   13. START
   --------------------------------------------------------- */
let saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'), false);
go('home', {}, false);
history.replaceState({ screen: 'home', depth: 0 }, '', '#home');
setTimeout(() => $('#botBtn').classList.add('wave'), 600);
