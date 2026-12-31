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
    id: 'monsoon_trio_final',
    group: 'franchise',
    era: '1096 YFS · Game 10',
    title: 'The Monsoon Archipelago',
    subtitle: 'Meenakshi · Vyaghra · Beatriz',
    notes: 'Strap-free final: floor silk drape, tattered hemp strips, and linen tail removed; Meenakshi chakram added.',
    file: 'final/art/monsoon_trio_final.png',
    img: 'assets/art/monsoon_trio_final.webp',
    before: 'assets/before/monsoon_trio_final.webp',
  },
  {
    id: 'sulphur_trio_final',
    group: 'franchise',
    era: '1150 YFS',
    title: 'The Sulphur Apocalypse',
    subtitle: 'Ignatia · Countess Ilona · Chiara',
    notes: 'Strap-free final: hip drape, long black skirt, and wrap skirt replaced with fitted micro-briefs.',
    file: 'final/art/sulphur_trio_final.png',
    img: 'assets/art/sulphur_trio_final.webp',
    before: 'assets/before/sulphur_trio_final.webp',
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
