/* THE OECUMENE — Art & Reference Board */

const FINAL_PLATES = [
  {
    id: 'oecumene_trio_final',
    group: 'desert',
    era: 'Desert Trio',
    title: 'Desert Trio Lineup',
    subtitle: 'Varya · Nefer-Sira · Vaelith',
    notes: 'Strap-free final: Varya jagged flaps & Vaelith trailing cloth removed into clean fitted high-cut briefs.',
    file: 'final/art/oecumene_trio_final.png',
    img: 'assets/art/oecumene_trio_final.webp',
    before: 'assets/before/oecumene_trio_final.webp',
  },
  {
    id: 'oecumene_camp_final',
    group: 'desert',
    era: 'Desert Camp',
    title: 'Evening Camp at the Panther Ruins',
    subtitle: 'Varya · Nefer-Sira · Vaelith · Ghoul',
    notes: 'Strap-free final: Varya dangling thigh strap removed; all three clean and fitted.',
    file: 'final/art/oecumene_camp_final.png',
    img: 'assets/art/oecumene_camp_final.webp',
    before: 'assets/before/oecumene_camp_final.webp',
  },
  {
    id: 'oecumene_panther_final',
    group: 'desert',
    era: 'Panther Ruins',
    title: 'Panther-Sphinx Ruins Vignette',
    subtitle: 'Varya · Vaelith (sleeping) · Nefer-Sira · Ghoul',
    notes: 'Strap-free final: Nefer-Sira hanging saffron skirt replaced with a clean fitted gold V-brief.',
    file: 'final/art/oecumene_panther_final.png',
    img: 'assets/art/oecumene_panther_final.webp',
    before: 'assets/before/oecumene_panther_final.webp',
  },
  {
    id: 'salt_bleed_trio_final',
    group: 'franchise',
    era: '942 YFS · Game 1',
    title: 'The Salt & The Bleed',
    subtitle: 'Rhiannon · Giovanna Contarini · Aelwen',
    notes: 'Strap-free final: tattered flaps, floor skirt, and back fur cape removed into fitted micro-briefs.',
    file: 'final/art/salt_bleed_trio_final.png',
    img: 'assets/art/salt_bleed_trio_final.webp',
    before: 'assets/before/salt_bleed_trio_final.webp',
  },
  {
    id: 'abbey_blinded_lens_trio_final',
    group: 'franchise',
    era: '950 YFS · Game 3',
    title: 'The Abbey of the Blinded Lens',
    subtitle: 'Irini (Optical-Scribe) · Milena (Alchemical Witcheress) · Zora (Kar-Kyr Horse-Archer)',
    notes: 'Kyrion & Slavic Marches — crystal refraction prism & Byzantine dagger, silver-inlaid notched longsword, recurved steppe bow & arrow.',
    file: 'final/art/abbey_blinded_lens_trio_final.png',
    img: 'assets/art/abbey_blinded_lens_trio_final.webp',
  },
  {
    id: 'choked_siphon_trio_final',
    group: 'franchise',
    era: '975 YFS · Game 4',
    title: 'The Choked Siphon',
    subtitle: 'Lady Calanthe (High-Alfar) · Nerissa (Pelagic Scale-Kin) · Caterina (Salvage Corsair)',
    notes: 'Sunken Sea & Drowned Arcalot lineup — curved saber & sea-chart, bronze sea-trident, notched cutlass & salvage-hook rope.',
    file: 'final/art/choked_siphon_trio_final.png',
    img: 'assets/art/choked_siphon_trio_final.webp',
  },
  {
    id: 'lead_road_wave_trio_final',
    group: 'franchise',
    era: '986 YFS · Game 5',
    title: 'The Lead Road Under the Wave',
    subtitle: 'Inés (Solernan Duelist) · Britta (Delver Sapper) · Kassandra (Ghaia Reef Diver)',
    notes: 'Seabed Under-Road & Ghaia Reefs — Solernan broadsword & buckler, iron siege war-pick & lit brass oil-lamp, serpent-braids & bronze harpoon.',
    file: 'final/art/lead_road_wave_trio_final.png',
    img: 'assets/art/lead_road_wave_trio_final.webp',
  },
  {
    id: 'third_rot_tide_trio_final',
    group: 'franchise',
    era: '1012 YFS · Game 6',
    title: 'The Third Rot-Tide',
    subtitle: 'Sigrid (Ash-Sworn Warden) · Talia (Bull-Fury Warrior) · Shirin (Atash-Born Fire-Chemist)',
    notes: 'Iron Spine & Alpine War — cruciform bastard sword & lead Warden seal, double-headed labyrinth axe, smoking brass matchlock hand-culverin.',
    file: 'final/art/third_rot_tide_trio_final.png',
    img: 'assets/art/third_rot_tide_trio_final.webp',
  },
  {
    id: 'southern_wall_trio_final',
    group: 'franchise',
    era: '1015 YFS · Game 7',
    title: 'The Southern Wall',
    subtitle: 'Nandi (Impi Spear-Maiden) · Makena (Titan\'s Breath Shamaness) · Sera-Vel (Syron Warden)',
    notes: 'Sovereign African Frontier & Sub-African Vaults — iklwa & war-shield, smoking wood censer & bone staff, bronze-and-stone tuning spear.',
    file: 'final/art/southern_wall_trio_final.png',
    img: 'assets/art/southern_wall_trio_final.webp',
  },
  {
    id: 'bitter_inheritance_trio_final',
    group: 'franchise',
    era: '1050 YFS · Game 8',
    title: 'The Bitter Inheritance',
    subtitle: 'Maren (Hearth-Kin Rogue) · Veshka (Coexister Scale-Kin) · Katja (Bohemian Rebel)',
    notes: 'Post-Rot Valmark & United Cities — hand-crossbow & guild-key, barbed bronze marsh-glaive & wax-sealed treaty, iron-spiked war-flail.',
    file: 'final/art/bitter_inheritance_trio_final.png',
    img: 'assets/art/bitter_inheritance_trio_final.webp',
  },
  {
    id: 'storm_from_below_trio_final',
    group: 'franchise',
    era: '1072 YFS · Game 9',
    title: 'The Storm From Below',
    subtitle: 'Astrid Snow-Vein (Frost-Born) · Sylva (Canopy-Alfar) · Skadi (Frostling)',
    notes: 'Vardenmark Fjords & Frost-Crags — bearded battle-axe, yew longbow & iron-tipped arrow, frost-iron hunting spear & cold breath mist.',
    file: 'final/art/storm_from_below_trio_final.png',
    img: 'assets/art/storm_from_below_trio_final.webp',
  },
  {
    id: 'monsoon_trio_final',
    group: 'franchise',
    era: '1096 YFS · Game 10',
    title: 'The Monsoon Archipelago',
    subtitle: 'Meenakshi · Vyaghra · Beatriz',
    notes: 'Strap-free final: floor silk drape, tattered hemp strips, and linen tail removed; Meenakshi chakram added; Beatriz arm fixed.',
    file: 'final/art/monsoon_trio_final.png',
    img: 'assets/art/monsoon_trio_final.webp',
    before: 'assets/before/monsoon_trio_final.webp',
  },
  {
    id: 'drifting_orchards_trio_final',
    group: 'franchise',
    era: '1112 YFS · Game 11',
    title: 'Beyond the Drifting Orchards',
    subtitle: 'Solange (Tide-Cays Seeress) · Citlali (Obsidian Step) · Kiona (Red Pine Scout)',
    notes: 'Caribbean Spirit-Isles & Outer-West Continents — smoking gourd & bone dagger, obsidian macuahuitl, hunting bow & frontier tomahawk.',
    file: 'final/art/drifting_orchards_trio_final.png',
    img: 'assets/art/drifting_orchards_trio_final.webp',
  },
  {
    id: 'sulphur_trio_final',
    group: 'franchise',
    era: '1150 YFS · Game 12',
    title: 'The Sulphur Apocalypse',
    subtitle: 'Ignatia · Countess Ilona · Chiara',
    notes: 'Strap-free final: hip drape, long black skirt/cloak/sleeves, and wrap skirt replaced with fitted micro-briefs.',
    file: 'final/art/sulphur_trio_final.png',
    img: 'assets/art/sulphur_trio_final.webp',
    before: 'assets/before/sulphur_trio_final.webp',
  },
  {
    id: 'iron_truce_trio_final',
    group: 'franchise',
    era: '1160 YFS · Game 13',
    title: 'The Iron Truce',
    subtitle: 'Theodora (Cataphract-Lancer) · Mireille (Crusader-Marshal) · Layla (Qadisian Artillery)',
    notes: 'Eastern Chokepoints — war-lance & saber, cruciform arming sword & treaty-cylinder, curved shamshir & smoking brass linstock.',
    file: 'final/art/iron_truce_trio_final.png',
    img: 'assets/art/iron_truce_trio_final.webp',
  },
  {
    id: 'crimson_tear_trio_final',
    group: 'franchise',
    era: '1210 YFS · Game 14',
    title: 'Under the Crimson Tear',
    subtitle: 'Svetlana (Boyar-Scout) · Kael-Rha (Crag-Walker Shamaness) · Pippa (Rime-Tinker)',
    notes: 'Khor Steppes & The Rent — early flintlock rifle, flanged bronze war-mace & shaman drum, steam-piston wrench-hammer & clockwork sphere.',
    file: 'final/art/crimson_tear_trio_final.png',
    img: 'assets/art/crimson_tear_trio_final.webp',
  },
  {
    id: 'seam_walkers_trio_final',
    group: 'franchise',
    era: '1222 YFS · Game 15',
    title: 'The Seam-Walkers',
    subtitle: 'Morwenna (Seam-Witness) · Rivka (Ledger-Keeper) · Vesna (Otherworld Bargainer)',
    notes: 'Wall of the Unremembered — brass hand-astrolabe & cold-iron shortsword, Name-Ledger & stylus-dagger, ashwood iron sickle & memory-bottle.',
    file: 'final/art/seam_walkers_trio_final.png',
    img: 'assets/art/seam_walkers_trio_final.webp',
  },
  {
    id: 'red_bastion_trio_final',
    group: 'franchise',
    era: '1232 YFS · Game 16',
    title: 'The Red Bastion',
    subtitle: 'Aurelia-Vex (Syron Pilot) · Qamar (Dune-Alfar Sniper) · Malika (Cinder-Blood Scout)',
    notes: 'Off-World Martian Frontier — bronze helm-spear & brass orrery, optical-lens sniper-arbalest, notched machete-saber & relic visor-fragment.',
    file: 'final/art/red_bastion_trio_final.png',
    img: 'assets/art/red_bastion_trio_final.webp',
  },
  {
    id: 'turning_wheel_trio_final',
    group: 'franchise',
    era: '1239–1242 YFS · Game 17 Finale',
    title: 'The Turning Wheel',
    subtitle: 'Helena (Brass Wheel Artificer) · High-Lady Elenwe (Last Tide) · Ssarai (Free Delta Champion)',
    notes: 'Continental Finale at the Pin-Ring Nexus — multi-barreled percussion revolver & ring blueprint, ancestral High-Alfar greatsword, gold-inlaid halberd-spear.',
    file: 'final/art/turning_wheel_trio_final.png',
    img: 'assets/art/turning_wheel_trio_final.webp',
  },
];

let galleryData = null;
let activeBatch = 'all';
let activeRefCat = 'All';

/* ---------- Navigation ---------- */
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`view-${btn.dataset.view}`).classList.add('active');
  });
});

/* ---------- Lightbox (universal across all tabs) ---------- */
let lbItems = [];
let lbIndex = 0;
let lbMode = 'final';

const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbSub = document.getElementById('lb-subtitle');
const lbNotes = document.getElementById('lb-notes');
const lbFile = document.getElementById('lb-file');
const lbOpenRaw = document.getElementById('lb-open-raw');
const lbModeFinal = document.getElementById('lb-mode-final');
const lbModeBefore = document.getElementById('lb-mode-before');

function updateLightbox() {
  const item = lbItems[lbIndex];
  const hasBefore = Boolean(item.before);
  lbModeFinal.style.display = hasBefore ? '' : 'none';
  lbModeBefore.style.display = hasBefore ? '' : 'none';
  const showBefore = hasBefore && lbMode === 'before';
  const src = showBefore ? item.before : item.img;
  lbImg.src = src;
  lbTitle.textContent = item.title;
  lbSub.textContent = item.subtitle || item.cat || item.tag || '';
  lbNotes.textContent = showBefore
    ? 'Archived 2026-12-31 version (prior to strap/skirt removal).'
    : (item.notes || `${lbIndex + 1} / ${lbItems.length}`);
  lbFile.textContent = showBefore
    ? `archive/images/2026-12-31/${item.id.replace('_final', '_v1')}.png`
    : item.file;
  lbOpenRaw.href = src;
  lbModeFinal.classList.toggle('active', !showBefore);
  lbModeBefore.classList.toggle('active', showBefore);
}

function openLightbox(items, idx) {
  lbItems = items;
  lbIndex = idx;
  lbMode = 'final';
  updateLightbox();
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

lbModeFinal.addEventListener('click', () => { lbMode = 'final'; updateLightbox(); });
lbModeBefore.addEventListener('click', () => { lbMode = 'before'; updateLightbox(); });
document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; updateLightbox(); });
document.getElementById('lb-next').addEventListener('click', () => { lbIndex = (lbIndex + 1) % lbItems.length; updateLightbox(); });
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; updateLightbox(); }
  if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbItems.length; updateLightbox(); }
});

/* ---------- Final Art ---------- */
function renderFinalArt() {
  const gDesert = document.getElementById('grid-desert');
  const gFranchise = document.getElementById('grid-franchise');
  FINAL_PLATES.forEach((p, idx) => {
    const card = document.createElement('article');
    card.className = 'art-card';
    card.innerHTML = `
      <div class="art-thumb-wrap">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <span class="art-era-tag">${p.era}</span>
      </div>
      <div class="art-meta">
        <h3>${p.title}</h3>
        <p class="art-cast">${p.subtitle}</p>
        <div class="mono">${p.file}</div>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(FINAL_PLATES, idx));
    (p.group === 'desert' ? gDesert : gFranchise).appendChild(card);
  });
}

/* ---------- Created Here (G3 solos, G2c, G2) ---------- */
function renderCreated() {
  if (!galleryData) return;
  const container = document.getElementById('created-container');
  container.innerHTML = '';
  const batches = activeBatch === 'all'
    ? galleryData.generated
    : galleryData.generated.filter(b => b.id === activeBatch);

  batches.forEach(batch => {
    const sec = document.createElement('div');
    sec.className = 'batch-section';
    sec.innerHTML = `<h3 class="batch-title">${batch.label} (${batch.items.length})</h3>`;
    const grid = document.createElement('div');
    grid.className = 'gen-grid';
    batch.items.forEach((item, idx) => {
      const card = document.createElement('article');
      const isPortrait = item.h > item.w;
      card.className = `gen-card${isPortrait ? ' portrait' : ''}`;
      card.innerHTML = `
        <div class="gen-img-wrap">
          <img src="${item.img}" alt="${item.title}" width="${item.w}" height="${item.h}" decoding="async" />
        </div>
        <div class="gen-meta">
          <h4 title="${item.title}">${item.title}</h4>
          <span class="pill-tag${item.tag === 'Latest Revised' ? ' latest' : ''}">${item.tag}</span>
        </div>
      `;
      card.addEventListener('click', () => openLightbox(batch.items, idx));
      grid.appendChild(card);
    });
    sec.appendChild(grid);
    container.appendChild(sec);
  });
}

document.querySelectorAll('#created-filters .filter-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#created-filters .filter-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeBatch = btn.dataset.batch;
    renderCreated();
  });
});

/* ---------- References (art/reference + artchart) ---------- */
function renderCoreRefs() {
  const grid = document.getElementById('grid-core-refs');
  grid.innerHTML = '';
  galleryData.coreRefs.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'ref-card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" width="${item.w}" height="${item.h}" decoding="async" />
      <div class="ref-cap">
        <span title="${item.title}">${item.title}</span>
        <span class="pill-tag">Core Ref</span>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(galleryData.coreRefs, idx));
    grid.appendChild(card);
  });
}

function renderArtchart() {
  const grid = document.getElementById('grid-artchart');
  const q = document.getElementById('ref-search').value.trim().toLowerCase();
  const list = galleryData.artchart.filter(r => {
    if (activeRefCat !== 'All' && r.cat !== activeRefCat) return false;
    if (q && !r.title.toLowerCase().includes(q) && !r.file.toLowerCase().includes(q)) return false;
    return true;
  });

  grid.innerHTML = '';
  list.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'ref-card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" width="${item.w}" height="${item.h}" decoding="async" />
      <div class="ref-cap">
        <span title="${item.title}">${item.title}</span>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(list, idx));
    grid.appendChild(card);
  });
}

function initRefFilters() {
  const counts = {};
  galleryData.artchart.forEach(r => { counts[r.cat] = (counts[r.cat] || 0) + 1; });
  const cats = ['All', ...Object.keys(counts).sort()];
  const bar = document.getElementById('ref-filters');
  bar.innerHTML = '';
  cats.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `filter-pill${cat === 'All' ? ' active' : ''}`;
    const n = cat === 'All' ? galleryData.artchart.length : counts[cat];
    btn.textContent = `${cat} (${n})`;
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeRefCat = cat;
      renderArtchart();
    });
    bar.appendChild(btn);
  });
  document.getElementById('ref-search').addEventListener('input', renderArtchart);
}

/* ---------- Boot ---------- */
renderFinalArt();
fetch('data/gallery.json')
  .then(r => r.json())
  .then(data => {
    galleryData = data;
    renderCreated();
    renderCoreRefs();
    initRefFilters();
    renderArtchart();
  });
