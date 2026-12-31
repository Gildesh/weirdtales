/* THE OECUMENE — Final Showcase App */

const PLATES = [
  {
    id: 'oecumene_trio_final',
    group: 'desert',
    era: '942 YFS · Desert Trio',
    title: 'Desert Trio Lineup',
    cast: 'Varya (Steppe Sworn Daughter) · Nefer-Sira (Azrac) · Vaelith (Dark Elf)',
    notes: 'All three cleaned to fitted high-cut micro-briefs: Varya jagged thigh flaps removed, Vaelith trailing cloth tail removed, Nefer-Sira sleek gold chain cut preserved.',
    file: 'final/art/oecumene_trio_final.png',
    img: 'assets/art/oecumene_trio_final.webp',
    before: 'assets/before/oecumene_trio_final.webp',
  },
  {
    id: 'oecumene_camp_final',
    group: 'desert',
    era: '942 YFS · Desert Camp',
    title: 'Evening Camp at the Panther Ruins',
    cast: 'Varya · Nefer-Sira · Vaelith · Peeking Graveyard Ghoul',
    notes: 'Candid campfire scene beneath the collapsed stone panther-sphinx; Varya thigh strap removed and all three outfits kept clean and fitted.',
    file: 'final/art/oecumene_camp_final.png',
    img: 'assets/art/oecumene_camp_final.webp',
    before: 'assets/before/oecumene_camp_final.webp',
  },
  {
    id: 'oecumene_panther_final',
    group: 'desert',
    era: '942 YFS · Daylight Ruins',
    title: 'Panther-Sphinx Ruins Vignette',
    cast: 'Varya · Vaelith (sleeping) · Nefer-Sira · Lurking Ghoul',
    notes: 'Nefer-Sira hanging saffron skirt replaced with a clean fitted gold high-cut V-brief matching Varya and Vaelith.',
    file: 'final/art/oecumene_panther_final.png',
    img: 'assets/art/oecumene_panther_final.webp',
    before: 'assets/before/oecumene_panther_final.webp',
  },
  {
    id: 'salt_bleed_trio_final',
    group: 'franchise',
    era: '942 YFS · Game 1',
    title: 'The Salt & The Bleed',
    cast: 'Rhiannon (Velini Huntress) · Magistra Giovanna Contarini · Aelwen (Fell-Alfar)',
    notes: 'Rhiannon tattered flaps, Giovanna floor-length skirt, and Aelwen hanging back fur cape all removed into clean high-cut micro-brief bottoms.',
    file: 'final/art/salt_bleed_trio_final.png',
    img: 'assets/art/salt_bleed_trio_final.webp',
    before: 'assets/before/salt_bleed_trio_final.webp',
  },
  {
    id: 'monsoon_trio_final',
    group: 'franchise',
    era: '1096 YFS · Game 10',
    title: 'The Monsoon Archipelago',
    cast: 'Meenakshi (Chola Duelist) · Vyaghra (Were-Tiger) · Beatriz (Valmarian Corsair)',
    notes: 'Floor silk drape, tattered hemp strips, and trailing white linen removed into sleek high-cut micro-briefs; Meenakshi now carries her steel chakram ring.',
    file: 'final/art/monsoon_trio_final.png',
    img: 'assets/art/monsoon_trio_final.webp',
    before: 'assets/before/monsoon_trio_final.webp',
  },
  {
    id: 'sulphur_trio_final',
    group: 'franchise',
    era: '1150 YFS · Apocalypse Arc',
    title: 'The Sulphur Apocalypse',
    cast: 'Ignatia (Infernal) · Countess Ilona (Vampire) · Chiara (Gunner)',
    notes: 'Ignatia black hip drape, Ilona long skirt, and Chiara loose wrap skirt all replaced with fitted minimal high-cut micro-briefs.',
    file: 'final/art/sulphur_trio_final.png',
    img: 'assets/art/sulphur_trio_final.webp',
    before: 'assets/before/sulphur_trio_final.webp',
  },
];

const MAPS = [
  {
    id: 'salt_bleed',
    title: 'The Salt & The Bleed Theater (v5.1)',
    subtitle: '942 YFS Mainland & Core Theater · 3840 × 2160',
    file: 'ocumene/the_salt_and_the_bleed_theater_v5_1_4k.png',
    full: 'assets/maps/salt_bleed_theater_v5_1_4k.webp',
    thumb: 'assets/maps/salt_bleed_theater_v5_1_thumb.webp',
  },
  {
    id: 'subterranean',
    title: 'The Oecumene Subterranean Multilayer (v5.1)',
    subtitle: 'Under-Roads, Lead Vaults & Dungeon Axes · 3840 × 2160',
    file: 'ocumene/the_oecumene_subterranean_multilayer_v5_1_4k.png',
    full: 'assets/maps/subterranean_multilayer_v5_1_4k.webp',
    thumb: 'assets/maps/subterranean_multilayer_v5_1_thumb.webp',
  },
  {
    id: 'monsoon',
    title: 'The Monsoon Archipelago (G10 v3)',
    subtitle: '1096 YFS Distant Eastern Horizon · 3840 × 2160',
    file: 'ocumene/monsoon_archipelago_g10_v3_4k.png',
    full: 'assets/maps/monsoon_archipelago_g10_v3_4k.webp',
    thumb: 'assets/maps/monsoon_archipelago_g10_v3_thumb.webp',
  },
];

/* ---------- Navigation ---------- */
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.view;
    document.getElementById(`view-${target}`).classList.add('active');
    if (target === 'maps' && !mapInitialized) initMapStudio();
    if (target === 'canon' && !canonLoaded) loadCanon();
  });
});

/* ---------- Art Gallery & Lightbox ---------- */
function renderArt() {
  const gDesert = document.getElementById('grid-desert');
  const gFranchise = document.getElementById('grid-franchise');
  PLATES.forEach((p, idx) => {
    const card = document.createElement('article');
    card.className = 'art-card';
    card.innerHTML = `
      <div class="art-thumb-wrap">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <span class="art-era-tag">${p.era}</span>
      </div>
      <div class="art-meta">
        <h3>${p.title}</h3>
        <p class="art-cast">${p.cast}</p>
        <div class="art-file">${p.file}</div>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(idx));
    (p.group === 'desert' ? gDesert : gFranchise).appendChild(card);
  });
}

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
  const p = PLATES[lbIndex];
  const src = lbMode === 'final' ? p.img : p.before;
  lbImg.src = src;
  lbTitle.textContent = p.title;
  lbSub.textContent = `${p.era} — ${p.cast}`;
  lbNotes.textContent = lbMode === 'final'
    ? p.notes
    : 'Archived 2026-12-31 version (prior to strap/skirt cleanup).';
  lbFile.textContent = lbMode === 'final' ? p.file : `archive/images/2026-12-31/${p.id.replace('_final', '_v1')}.png`;
  lbOpenRaw.href = src;
  lbModeFinal.classList.toggle('active', lbMode === 'final');
  lbModeBefore.classList.toggle('active', lbMode === 'before');
}

function openLightbox(idx) {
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
document.getElementById('lb-prev').addEventListener('click', () => { lbIndex = (lbIndex - 1 + PLATES.length) % PLATES.length; updateLightbox(); });
document.getElementById('lb-next').addEventListener('click', () => { lbIndex = (lbIndex + 1) % PLATES.length; updateLightbox(); });
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + PLATES.length) % PLATES.length; updateLightbox(); }
  if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % PLATES.length; updateLightbox(); }
});

/* ---------- 4K Map Pan & Zoom Studio ---------- */
let mapInitialized = false;
let activeMapIdx = 0;
let scale = 1, tx = 0, ty = 0;
let dragging = false, startX = 0, startY = 0;

const mapViewport = document.getElementById('map-viewport');
const mapImg = document.getElementById('map-img');
const zoomReadout = document.getElementById('zoom-readout');

function applyMapTransform() {
  mapImg.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
  zoomReadout.textContent = `${Math.round(scale * 100)}%`;
}

function fitMap() {
  if (!mapImg.naturalWidth) return;
  const vw = mapViewport.clientWidth;
  const vh = mapViewport.clientHeight;
  scale = Math.min(vw / mapImg.naturalWidth, vh / mapImg.naturalHeight);
  tx = (vw - mapImg.naturalWidth * scale) / 2;
  ty = (vh - mapImg.naturalHeight * scale) / 2;
  applyMapTransform();
}

function zoomAt(factor, cx, cy) {
  const nextScale = Math.min(3.5, Math.max(0.15, scale * factor));
  const ratio = nextScale / scale;
  tx = cx - (cx - tx) * ratio;
  ty = cy - (cy - ty) * ratio;
  scale = nextScale;
  applyMapTransform();
}

function selectMap(idx) {
  activeMapIdx = idx;
  const m = MAPS[idx];
  document.querySelectorAll('.map-pick').forEach((el, i) => el.classList.toggle('active', i === idx));
  document.getElementById('map-active-title').textContent = m.title;
  document.getElementById('map-active-meta').textContent = m.file;
  document.getElementById('btn-open-map').href = m.full;
  mapImg.onload = fitMap;
  mapImg.src = m.full;
  if (mapImg.complete && mapImg.naturalWidth) fitMap();
}

function initMapStudio() {
  mapInitialized = true;
  const sel = document.getElementById('map-selector');
  MAPS.forEach((m, idx) => {
    const btn = document.createElement('button');
    btn.className = 'map-pick';
    btn.innerHTML = `
      <img src="${m.thumb}" alt="${m.title}" />
      <div>
        <h4>${m.title}</h4>
        <span>${m.subtitle}</span>
      </div>
    `;
    btn.addEventListener('click', () => selectMap(idx));
    sel.appendChild(btn);
  });

  mapViewport.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = mapViewport.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    zoomAt(e.deltaY < 0 ? 1.18 : 1 / 1.18, cx, cy);
  }, { passive: false });

  mapViewport.addEventListener('mousedown', e => {
    dragging = true;
    startX = e.clientX - tx;
    startY = e.clientY - ty;
    mapViewport.classList.add('dragging');
  });

  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    tx = e.clientX - startX;
    ty = e.clientY - startY;
    applyMapTransform();
  });

  window.addEventListener('mouseup', () => {
    dragging = false;
    mapViewport.classList.remove('dragging');
  });

  mapViewport.addEventListener('dblclick', e => {
    const rect = mapViewport.getBoundingClientRect();
    zoomAt(1.6, e.clientX - rect.left, e.clientY - rect.top);
  });

  document.getElementById('btn-zoom-in').addEventListener('click', () => {
    zoomAt(1.3, mapViewport.clientWidth / 2, mapViewport.clientHeight / 2);
  });
  document.getElementById('btn-zoom-out').addEventListener('click', () => {
    zoomAt(1 / 1.3, mapViewport.clientWidth / 2, mapViewport.clientHeight / 2);
  });
  document.getElementById('btn-zoom-fit').addEventListener('click', fitMap);
  document.getElementById('btn-zoom-100').addEventListener('click', () => {
    const vw = mapViewport.clientWidth;
    const vh = mapViewport.clientHeight;
    scale = 1;
    tx = (vw - mapImg.naturalWidth) / 2;
    ty = (vh - mapImg.naturalHeight) / 2;
    applyMapTransform();
  });

  selectMap(0);
}

/* ---------- Canon Bible Reader ---------- */
let canonLoaded = false;
let canonDocs = [];
let activeDocId = null;

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderSegments(segs) {
  return segs.map(seg => {
    let t = escapeHtml(seg.t);
    if (seg.b) t = `<strong>${t}</strong>`;
    if (seg.i) t = `<em>${t}</em>`;
    return t;
  }).join('');
}

function renderDoc(docId, jumpBlockIdx = null) {
  activeDocId = docId;
  const doc = canonDocs.find(d => d.id === docId) || canonDocs[0];
  document.querySelectorAll('.doc-pill').forEach(p => p.classList.toggle('active', p.dataset.id === doc.id));
  document.getElementById('doc-title').textContent = `${doc.code} — ${doc.title}`;
  document.getElementById('doc-summary').textContent = doc.summary;
  document.getElementById('doc-stats').textContent = `${doc.version} · ${doc.wordCount.toLocaleString()} words`;

  const tocList = document.getElementById('toc-list');
  tocList.innerHTML = '';
  if (doc.toc.length === 0) {
    tocList.innerHTML = '<li style="color:var(--text-dim);font-size:0.8rem">Use search above to jump inside this document.</li>';
  } else {
    doc.toc.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `<a class="toc-link toc-l${item.level}" href="#${item.id}">${escapeHtml(item.text)}</a>`;
      tocList.appendChild(li);
    });
  }

  const content = document.getElementById('doc-content');
  const html = [];
  let inList = false;

  doc.blocks.forEach((b, idx) => {
    if (b.type !== 'list_item' && inList) {
      html.push('</ul>');
      inList = false;
    }
    if (b.type === 'heading') {
      const tag = `h${Math.min(4, Math.max(1, b.level))}`;
      html.push(`<${tag} id="${b.id}" data-bidx="${idx}">${escapeHtml(b.text)}</${tag}>`);
    } else if (b.type === 'list_item') {
      if (!inList) { html.push('<ul>'); inList = true; }
      html.push(`<li data-bidx="${idx}">${renderSegments(b.segments)}</li>`);
    } else if (b.type === 'paragraph') {
      html.push(`<p data-bidx="${idx}">${renderSegments(b.segments)}</p>`);
    } else if (b.type === 'table') {
      const [head, ...rows] = b.rows;
      html.push(`<div class="doc-table-wrap" data-bidx="${idx}"><table><thead><tr>${head.map(c => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead><tbody>`);
      rows.forEach(r => {
        html.push(`<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`);
      });
      html.push('</tbody></table></div>');
    }
  });
  if (inList) html.push('</ul>');
  content.innerHTML = html.join('');

  if (jumpBlockIdx !== null) {
    const el = content.querySelector(`[data-bidx="${jumpBlockIdx}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('flash-hit');
      setTimeout(() => el.classList.remove('flash-hit'), 2600);
    }
  }
}

async function loadCanon() {
  canonLoaded = true;
  try {
    const res = await fetch('data/canon.json');
    canonDocs = await res.json();
    const pills = document.getElementById('doc-pills');
    canonDocs.forEach(d => {
      const b = document.createElement('button');
      b.className = 'doc-pill';
      b.dataset.id = d.id;
      b.textContent = `${d.code} · ${d.title}`;
      b.addEventListener('click', () => renderDoc(d.id));
      pills.appendChild(b);
    });
    renderDoc(canonDocs[0].id);
  } catch (err) {
    document.getElementById('doc-title').textContent = 'Could not load canon.json';
    document.getElementById('doc-content').innerHTML = `<p>Serve this folder over HTTP (e.g. GitHub Pages or <code>python -m http.server -d docs</code>) so the browser can fetch <code>data/canon.json</code>.</p>`;
  }
}

const searchInput = document.getElementById('canon-search');
const searchResults = document.getElementById('search-results');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim();
  if (q.length < 2) {
    searchResults.classList.remove('open');
    searchResults.innerHTML = '';
    return;
  }
  const ql = q.toLowerCase();
  const hits = [];
  for (const doc of canonDocs) {
    for (let i = 0; i < doc.blocks.length; i++) {
      const b = doc.blocks[i];
      const text = b.type === 'table' ? b.rows.flat().join(' · ') : (b.text || '');
      const pos = text.toLowerCase().indexOf(ql);
      if (pos !== -1) {
        const start = Math.max(0, pos - 60);
        const end = Math.min(text.length, pos + q.length + 100);
        const snippet = (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
        hits.push({ docId: doc.id, docLabel: `${doc.code} ${doc.title}`, bidx: i, snippet });
        if (hits.length >= 25) break;
      }
    }
    if (hits.length >= 25) break;
  }

  if (hits.length === 0) {
    searchResults.innerHTML = `<div style="color:var(--text-muted);font-size:0.86rem">No matches for "${escapeHtml(q)}" across the 6 canon documents.</div>`;
  } else {
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    searchResults.innerHTML = `<div style="font-size:0.78rem;color:var(--text-dim);margin-bottom:8px">${hits.length}${hits.length === 25 ? '+' : ''} matches — click to jump</div>` +
      hits.map((h, idx) => `
        <div class="search-hit" data-hidx="${idx}">
          <div class="search-hit-doc">${escapeHtml(h.docLabel)}</div>
          <div class="search-hit-text">${escapeHtml(h.snippet).replace(re, '<mark>$1</mark>')}</div>
        </div>
      `).join('');
    searchResults.querySelectorAll('.search-hit').forEach(el => {
      el.addEventListener('click', () => {
        const h = hits[Number(el.dataset.hidx)];
        searchResults.classList.remove('open');
        renderDoc(h.docId, h.bidx);
      });
    });
  }
  searchResults.classList.add('open');
});

/* Init */
renderArt();
