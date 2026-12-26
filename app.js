/* ==========================================================================
   VIGOLO S.r.l. Homepage Redesign — Interactive Logic
   ========================================================================== */

const IMPLEMENTS = [
  {
    id: 'tk2-profi',
    name: 'TK2 & TK2 Profi Series',
    category: 'low-mulcher',
    categoryLabel: 'Low-Body Vineyard & Farm Mulcher',
    hpTiers: ['compact'],
    hpRange: '35 – 80 HP',
    width: '140 – 200 cm',
    pto: '540 RPM',
    image: 'assets/vineyard-mulcher.jpg',
    alt: 'Vigolo TK2 Low-Body Mulcher mowing cover crop between vineyard rows',
    desc: 'Compact low-profile flail mulcher engineered for vineyards, orchards, and small acreage tractors under 100 HP with hydraulic side-shift.'
  },
  {
    id: 'rsa-mu2',
    name: 'RSA & MU2 Multi-Purpose Series',
    category: 'low-mulcher',
    categoryLabel: 'Low-Body Pasture Mulcher',
    hpTiers: ['utility'],
    hpRange: '70 – 140 HP',
    width: '180 – 280 cm',
    pto: '540 / 1000 RPM',
    image: 'assets/hero-mulcher.jpg',
    alt: 'Vigolo RSA Pasture Mulcher topping thick grass in paddock',
    desc: 'Heavy-duty pasture topping and pruning mulcher handling branches up to 8 cm with self-cleaning rear levelling roller.'
  },
  {
    id: 'tdf-dt',
    name: 'TSL & TDF-DT Dual-Drive Series',
    category: 'high-mulcher',
    categoryLabel: 'High-Body Broadacre Mulcher',
    hpTiers: ['utility', 'heavy'],
    hpRange: '110 – 260 HP',
    width: '250 – 320 cm',
    pto: '1000 RPM',
    image: 'assets/hero-mulcher.jpg',
    alt: 'Vigolo TDF-DT Dual-Drive High-Body Mulcher working heavy stubble',
    desc: 'High-chamber double-skin mulcher built for rank Australian tussock, cotton/maize stalks, and heavy broadacre crop residue.'
  },
  {
    id: 'epi-harrow',
    name: 'EN & EPI Hydraulic Folding Series',
    category: 'harrow',
    categoryLabel: 'Folding Rotary Power Harrow',
    hpTiers: ['heavy'],
    hpRange: '150 – 380 HP',
    width: '400 – 700 cm',
    pto: '1000 RPM',
    image: 'assets/power-harrow.jpg',
    alt: 'Vigolo EPI Hydraulic Folding Power Harrow preparing dark seedbed soil',
    desc: 'Heavy folding rotary power harrow with multi-speed Vigolo central gearbox, stone guards, and rear packer roller for single-pass seedbeds.'
  },
  {
    id: 'mz-rotary',
    name: 'MZ Rotary Hoe & Stone Burier',
    category: 'rotary',
    categoryLabel: 'Rotary Hoe & Stone Burier',
    hpTiers: ['compact', 'utility'],
    hpRange: '50 – 160 HP',
    width: '145 – 300 cm',
    pto: '540 / 1000 RPM',
    image: 'assets/power-harrow.jpg',
    alt: 'Vigolo Gear-Driven Rotary Hoe and Stone Burier',
    desc: 'Side gear-driven rotary hoes and stone buriers that bury stones and clods beneath fine seedbed tilth in a single pass.'
  },
  {
    id: 'dig-subsoiler',
    name: 'DIG Deep Ripper & Subsoiler',
    category: 'subsoiler',
    categoryLabel: 'Deep Subsoiler',
    hpTiers: ['utility', 'heavy'],
    hpRange: '100 – 350 HP',
    width: '250 – 400 cm (5–9 Shanks)',
    pto: '3PL / Drawbar',
    image: 'assets/subsoiler.jpg',
    alt: 'Vigolo DIG Deep Subsoiler with dual rear spike rollers breaking hardpan soil',
    desc: 'Shatters deep subsoil compaction down to 55 cm without inverting topsoil, equipped with dual hydraulic spike clod-crumbling rollers.'
  }
];

const REGIONS = {
  au: {
    badge: 'Official Australian National Importer',
    title: 'Armour Group Australia (Moss Vale, NSW)',
    address: '21 Brookdale Rd, Moss Vale, NSW 2577 · Tel: +61 2 4862 9080',
    copy: 'Four generations of Australian farm machinery expertise. Full local stock of Vigolo Low-Body & High-Body Mulchers, Power Harrows, Rotary Hoes, and genuine spare parts backed across NSW, VIC, QLD, SA, and WA.',
    cta: 'Enquire via Armour Group Australia',
    email: 'webleads@armourgroup.com.au',
    defaultLocation: 'New South Wales, Australia (Armour Group Territory)'
  },
  it: {
    badge: 'Global Manufacturing Headquarters',
    title: 'VIGOLO S.r.l. Unipersonale — Alonte (Vicenza), Italy',
    address: "Via dell'Industria, 27/A — 36045 Alonte (VI), Italy · Tel: +39 0444 436247",
    copy: 'Direct factory export desk, OEM engineering collaboration, international distributor inquiries, and European agricultural trade fairs (EIMA International & Agritechnica).',
    cta: 'Contact Vigolo Italy Export Desk',
    email: 'marketing@vigolo.com',
    defaultLocation: 'Vicenza / European Union (Vigolo HQ Export Desk)'
  },
  eu: {
    badge: 'European Distribution Network',
    title: 'Authorised DACH, France & Benelux Dealers',
    address: 'Multilingual Technical & Spare Parts Logistics (DE · FR · EN · IT)',
    copy: 'Rapid factory dispatch from Northern Italy serving agricultural contractors, vineyards, and municipal fleets across Germany, Austria, Switzerland, and France.',
    cta: 'Locate Nearest European Dealer',
    email: 'info@vigolo.com',
    defaultLocation: 'Germany / France (European Dealer Network)'
  }
};

const TRANSLATIONS = {
  EN: {
    eyebrow: 'Engineered in Vicenza, Italy · Proven Across Australian & Global Farms',
    title: 'Heavy-Duty Mulchers, Power Harrows & Tillage Gear Built for Harsh Paddocks.',
    lead: 'From 35 HP vineyard tractors to 400 HP broadacre contractors—every Vigolo rotor, gearbox, and folding chassis is designed in 3D CAD/CAM and robot-welded in-house for relentless multi-season reliability.',
    cta: 'Match Implement to Tractor HP'
  },
  IT: {
    eyebrow: 'Progettato e Costruito ad Alonte (Vicenza) dal 1963 · Eccellenza Meccanica',
    title: 'Trinciatrici, Erpici Rotanti e Dissodatori per Lavorazioni Agricole Gravose.',
    lead: 'Dai trattori da vigneto da 35 CV ai grandi cantieri da 400 CV: ogni rotore, scatola ingranaggi e telaio pieghevole Vigolo è progettato in CAD/CAM 3D e saldato internamente.',
    cta: 'Trova Macchina per Potenza Trattore'
  },
  DE: {
    eyebrow: 'Entwickelt & Gefertigt in Vicenza, Italien · Seit 1963 Weltweit im Einsatz',
    title: 'Hochleistungs-Mulcher, Kreiseleggen & Tiefenlockerer für Harte Einsätze.',
    lead: 'Vom 35-PS-Weinbergtraktor bis zum 400-PS-Großbetrieb: Jedes Vigolo-Getriebe und jeder Rotor wird im eigenen 28.000 m² Werk präzise gefertigt.',
    cta: 'Maschine nach Traktor-PS wählen'
  },
  FR: {
    eyebrow: 'Conçu et Fabriqué à Vicenza, Italie · Fiabilité Agricole Depuis 1963',
    title: 'Broyeurs, Herses Rotatives et Décompacteurs pour Conditions Exigeantes.',
    lead: 'Des tracteurs vignerons de 35 ch aux exploitations de 400 ch : chaque rotor et boîtier Vigolo est conçu en CAO 3D et soudé par robot dans notre usine.',
    cta: 'Choisir selon la Puissance (ch)'
  }
};

let activeHp = 'all';
let activeRegion = 'au';

function renderProducts() {
  const category = document.getElementById('category-select').value;
  const grid = document.getElementById('product-grid');
  const counter = document.getElementById('result-counter');

  const hpLabels = {
    all: 'All (30–400 HP)',
    compact: '30–80 HP Compact',
    utility: '80–160 HP Utility',
    heavy: '160–400 HP Heavy'
  };
  document.getElementById('hp-active-label').textContent = hpLabels[activeHp];

  const filtered = IMPLEMENTS.filter((item) => {
    const hpOk = activeHp === 'all' || item.hpTiers.includes(activeHp);
    const catOk = category === 'all' || item.category === category;
    return hpOk && catOk;
  });

  counter.textContent = `Showing ${filtered.length} of ${IMPLEMENTS.length} core implement series`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 2rem; text-align: center;">
        <div style="font-weight: 700; margin-bottom: 0.35rem;">No exact series for this HP + category combination</div>
        <div style="font-size: 0.85rem; color: var(--text-secondary);">Click "Reset Filters" or select "All HP" to view the full Vigolo range.</div>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="product-card">
        <div>
          <div class="product-thumb">
            <img src="${item.image}" alt="${item.alt}" loading="lazy" />
            <span class="product-hp-tag">${item.hpRange}</span>
          </div>
          <div class="product-body">
            <div class="product-cat">${item.categoryLabel}</div>
            <h3 class="product-name">${item.name}</h3>
            <p class="product-desc">${item.desc}</p>
          </div>
        </div>
        <div class="product-footer">
          <div class="spec-row">
            <span>Width: <strong>${item.width}</strong></span>
            <span>Drive: <strong>${item.pto}</strong></span>
          </div>
          <button type="button" class="btn btn-secondary product-btn" data-quote="${item.name} (${item.hpRange})">
            View Specs &amp; Dealer Price
          </button>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-quote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-quote'));
    });
  });
}

function renderRegion(regionKey) {
  activeRegion = regionKey;
  const data = REGIONS[regionKey];
  const container = document.getElementById('region-card');

  document.querySelectorAll('.region-tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.getAttribute('data-region') === regionKey);
  });

  container.innerHTML = `
    <div>
      <div class="eyebrow" style="margin-bottom: 0.25rem;">${data.badge}</div>
      <h3 style="margin: 0; font-size: 1.3rem; font-weight: 800;">${data.title}</h3>
      <div class="region-address">${data.address}</div>
      <p style="margin: 0; font-size: 0.9rem; color: var(--text-secondary); max-width: 65ch;">${data.copy}</p>
    </div>
    <div>
      <button id="btn-region-cta" type="button" class="btn btn-primary btn-lg" style="width: 100%;">
        ${data.cta}
      </button>
      <div class="region-route-note">Direct routing: ${data.email}</div>
    </div>
  `;

  document.getElementById('btn-region-cta').addEventListener('click', () => {
    document.getElementById('input-location').value = data.defaultLocation;
    openModal(data.title);
  });
}

function openModal(subjectTitle) {
  document.getElementById('modal-heading').textContent = subjectTitle;
  document.getElementById('modal-success-msg').classList.remove('is-visible');
  document.getElementById('quote-modal').classList.add('is-open');
}

function closeModal() {
  document.getElementById('quote-modal').classList.remove('is-open');
}

document.addEventListener('DOMContentLoaded', () => {
  // Support ?clean=1 query parameter for pure client view without pitch bar
  const params = new URLSearchParams(window.location.search);
  if (params.get('clean') === '1') {
    document.getElementById('pitch-bar').classList.add('is-hidden');
  }

  // Pitch mode switching
  const btnRedesign = document.getElementById('btn-mode-redesign');
  const btnAudit = document.getElementById('btn-mode-audit');
  const viewRedesign = document.getElementById('view-redesign');
  const viewAudit = document.getElementById('view-audit');

  btnRedesign.addEventListener('click', () => {
    btnRedesign.classList.add('is-active');
    btnAudit.classList.remove('is-active');
    viewRedesign.classList.remove('is-hidden');
    viewAudit.classList.remove('is-visible');
  });

  btnAudit.addEventListener('click', () => {
    btnAudit.classList.add('is-active');
    btnRedesign.classList.remove('is-active');
    viewRedesign.classList.add('is-hidden');
    viewAudit.classList.add('is-visible');
  });

  document.getElementById('btn-hide-pitch').addEventListener('click', () => {
    document.getElementById('pitch-bar').classList.add('is-hidden');
  });

  // HP filter chips
  document.querySelectorAll('.hp-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeHp = chip.getAttribute('data-hp');
      document.querySelectorAll('.hp-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderProducts();
    });
  });

  document.getElementById('category-select').addEventListener('change', renderProducts);

  document.getElementById('btn-reset-finder').addEventListener('click', () => {
    activeHp = 'all';
    document.getElementById('category-select').value = 'all';
    document.querySelectorAll('.hp-chip').forEach((c) => {
      c.classList.toggle('is-active', c.getAttribute('data-hp') === 'all');
    });
    renderProducts();
  });

  // Region tabs
  document.querySelectorAll('.region-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      renderRegion(tab.getAttribute('data-region'));
    });
  });

  // Language switcher
  document.getElementById('lang-select').addEventListener('change', (e) => {
    const t = TRANSLATIONS[e.target.value] || TRANSLATIONS.EN;
    document.getElementById('hero-eyebrow').textContent = t.eyebrow;
    document.getElementById('hero-title').textContent = t.title;
    document.getElementById('hero-lead').textContent = t.lead;
    document.getElementById('hero-primary-cta').textContent = t.cta;
  });

  // Modal triggers
  document.getElementById('btn-header-quote').addEventListener('click', () => {
    openModal('Vigolo General Equipment & Dealer Quote');
  });

  document.getElementById('btn-catalogue-pack').addEventListener('click', () => {
    openModal('Complete Vigolo Series PDF Catalogue Pack');
  });

  document.getElementById('btn-modal-close').addEventListener('click', closeModal);
  document.getElementById('btn-modal-cancel').addEventListener('click', closeModal);

  document.getElementById('quote-modal').addEventListener('click', (e) => {
    if (e.target.id === 'quote-modal') closeModal();
  });

  document.getElementById('demo-quote-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('modal-success-msg').classList.add('is-visible');
  });

  // Initial render
  renderProducts();
  renderRegion('au');
});
