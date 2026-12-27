/* ==========================================================================
   VIGOLO Srl - Complete 13 Original Product Lines & Interactive Controls
   ========================================================================== */

const VIGOLO_PRODUCTS = [
  {
    id: 'rotary-harrows',
    title: 'Rotary Harrows',
    group: 'harrows',
    groupLabel: 'Power Harrows',
    hpTiers: ['compact', 'medium'],
    hpText: '50 - 220 HP',
    width: '130 - 400 cm',
    pto: '540 / 1000 RPM',
    image: 'assets/erpici-fissi.webp',
    url: 'https://www.vigolo.com/en/erpici-rotary-harrows',
    summary: 'Fixed-frame rotary power harrows for horticulture, vineyards, and medium farms seeking uniform single-pass seedbed preparation.'
  },
  {
    id: 'folding-rotary-harrows',
    title: 'Folding Rotary Harrows',
    group: 'harrows',
    groupLabel: 'Folding Power Harrows',
    hpTiers: ['medium', 'heavy'],
    hpText: '140 - 400 HP',
    width: '360 - 700 cm',
    pto: '1000 RPM',
    image: 'assets/erpici-pieghevoli.webp',
    url: 'https://www.vigolo.com/en/folding-rotary-harrows',
    summary: 'Heavy hydraulic-folding rotary harrows with multi-speed central gearboxes and rear packer rollers for high-output contractors.'
  },
  {
    id: 'shredders',
    title: 'Shredders & Low-Body Mulchers',
    group: 'mulchers',
    groupLabel: 'Orchard & Pasture Mulchers',
    hpTiers: ['compact', 'medium'],
    hpText: '30 - 140 HP',
    width: '120 - 280 cm',
    pto: '540 / 1000 RPM',
    image: 'assets/trinciasarmenti.webp',
    url: 'https://www.vigolo.com/en/shredders',
    summary: 'Low-profile flail shredders and pasture mulchers designed for grass, vineyard prunings, and orchard floor maintenance.'
  },
  {
    id: 'high-body-mulchers',
    title: 'High-Body Mulchers',
    group: 'mulchers',
    groupLabel: 'Broadacre Crop Mulchers',
    hpTiers: ['medium', 'heavy'],
    hpText: '90 - 250 HP',
    width: '200 - 320 cm',
    pto: '1000 RPM',
    image: 'assets/trinciastocchi-fisso.webp',
    url: 'https://www.vigolo.com/en/high-body-mulchers',
    summary: 'High-chamber double-skin stalk choppers and mulchers built for heavy tussock, maize, cotton, and cereal stubble.'
  },
  {
    id: 'folding-high-body-mulchers',
    title: 'Folding High-Body Mulchers',
    group: 'mulchers',
    groupLabel: 'Wide Folding Mulchers',
    hpTiers: ['heavy'],
    hpText: '180 - 360 HP',
    width: '460 - 640 cm',
    pto: '1000 RPM',
    image: 'assets/trinciastocchi-pieghevoli.webp',
    url: 'https://www.vigolo.com/en/folding-high-body-mulchers',
    summary: 'Hydraulic folding broadacre mulchers combining wide daily coverage with narrow road transport width.'
  },
  {
    id: 'side-shredders',
    title: 'Side Shredders',
    group: 'mulchers',
    groupLabel: 'Verge & Embankment Mulchers',
    hpTiers: ['compact', 'medium'],
    hpText: '50 - 160 HP',
    width: '140 - 250 cm',
    pto: '540 RPM',
    image: 'assets/trinciasarmenti-laterale.webp',
    url: 'https://www.vigolo.com/en/side-shredders',
    summary: 'Offset hydraulic side mulchers for roadside verges, ditch banks, headlands, and municipal vegetation control.'
  },
  {
    id: 'forestry-shredder',
    title: 'Forestry Shredders',
    group: 'mulchers',
    groupLabel: 'Forestry & Land Clearing',
    hpTiers: ['medium', 'heavy'],
    hpText: '110 - 300 HP',
    width: '180 - 250 cm',
    pto: '1000 RPM',
    image: 'assets/forestry-mfw.webp',
    url: 'https://www.vigolo.com/en/forestry-shredder',
    summary: 'Heavy forestry mulching rotors with fixed tungsten tools or swinging hammers for scrub, timber residue, and land clearing.'
  },
  {
    id: 'rotary-hoes-stone-buriers',
    title: 'Rotary Hoes and Stone Buriers',
    group: 'tillage',
    groupLabel: 'Rotary Tillage',
    hpTiers: ['compact', 'medium'],
    hpText: '35 - 170 HP',
    width: '125 - 300 cm',
    pto: '540 / 1000 RPM',
    image: 'assets/zappatrici-interrasassi.webp',
    url: 'https://www.vigolo.com/en/rotary-hoes-and-stone-buriers',
    summary: 'Gear-driven rotary hoes and stone buriers that place stones beneath fine surface tilth for vegetable beds and turf.'
  },
  {
    id: 'subsoilers',
    title: 'Subsoilers',
    group: 'tillage',
    groupLabel: 'Deep Ripping',
    hpTiers: ['medium', 'heavy'],
    hpText: '100 - 350 HP',
    width: '250 - 400 cm',
    pto: '3-Point Hitch',
    image: 'assets/ripuntatori.webp',
    url: 'https://www.vigolo.com/en/subsoilers',
    summary: 'Heavy-duty multi-shank rippers with dual spike rollers to break deep soil compaction and improve water drainage.'
  },
  {
    id: 'seedbed-cultivators',
    title: 'Seedbed Cultivators',
    group: 'tillage',
    groupLabel: 'Secondary Tillage',
    hpTiers: ['medium', 'heavy'],
    hpText: '110 - 300 HP',
    width: '300 - 600 cm',
    pto: '3-Point / Trailed',
    image: 'assets/preparatori.webp',
    url: 'https://www.vigolo.com/en/seedbed-cultivators',
    summary: 'Spring-tine and levelling roller cultivators designed for fast seedbed finishing prior to planting.'
  },
  {
    id: 'rollers',
    title: 'Agricultural Rollers',
    group: 'tillage',
    groupLabel: 'Soil Consolidation',
    hpTiers: ['medium', 'heavy'],
    hpText: '80 - 260 HP',
    width: '300 - 630 cm',
    pto: 'Trailed / Folding',
    image: 'assets/rullo.webp',
    url: 'https://www.vigolo.com/en/hole-diggers-m-2-107',
    summary: 'Hydraulic folding Cambridge and smooth rollers for post-seeding soil consolidation and clod breakdown.'
  },
  {
    id: 'seeders',
    title: 'Seeders',
    group: 'seeding',
    groupLabel: 'Combined Seeding',
    hpTiers: ['medium', 'heavy'],
    hpText: '100 - 280 HP',
    width: '300 - 600 cm',
    pto: '1000 RPM Combo',
    image: 'assets/seeders-apv.webp',
    url: 'https://www.vigolo.com/en/seeders',
    summary: 'Pneumatic and mechanical seeding combinations paired with Vigolo power harrows for one-pass cultivation and drilling.'
  },
  {
    id: 'hole-diggers',
    title: 'Hole Diggers',
    group: 'seeding',
    groupLabel: 'Earth Augers',
    hpTiers: ['compact', 'medium'],
    hpText: '35 - 110 HP',
    width: 'Augers 15 - 80 cm',
    pto: '540 RPM',
    image: 'assets/trivelle.webp',
    url: 'https://www.vigolo.com/en/hole-diggers',
    summary: 'Tractor-mounted PTO post-hole diggers for fencing, orchard planting, vineyard posts, and tree nurseries.'
  }
];

const IMPORTERS = {
  it: {
    label: 'Global Manufacturing Headquarters',
    name: 'VIGOLO Srl Unipersonale (Alonte, Vicenza, Italy)',
    contact: "Via dell'Industria, 27/A, 36045 Alonte (VI), Italy | Tel: +39 0444 436247 | info@vigolo.com",
    text: 'Direct factory sales, international distributor inquiries, OEM technical department, and spare parts dispatch from our 28,000 m² Vicenza plant.',
    cta: 'Contact Vigolo HQ Desk',
    countryDefault: 'Italy / International Export'
  },
  au: {
    label: 'Official Australian National Importer',
    name: 'Armour Group Australia (Moss Vale, NSW)',
    contact: '21 Brookdale Rd, Moss Vale, NSW 2577 | Tel: +61 2 4862 9080 | webleads@armourgroup.com.au',
    text: 'National Australian distribution, paddock setup advice, and local spare parts support for Vigolo Low-Body Mulchers, High-Body Mulchers, Power Harrows, and Rotary Hoes.',
    cta: 'Enquire via Armour Group Australia',
    countryDefault: 'Australia (Armour Group Network)'
  },
  eu: {
    label: 'European Dealer Network',
    name: 'Authorised Dealers Across Germany, Austria, France & Europe',
    contact: 'Multilingual Export Desk (EN / IT / DE / FR) | Tel: +39 0444 436247 | marketing@vigolo.com',
    text: 'Regional sales and rapid factory parts delivery across DACH, France, Benelux, and Eastern Europe.',
    cta: 'Find Nearest European Dealer',
    countryDefault: 'Europe (DE / FR / Regional Dealer)'
  }
};

const HERO_LANG = {
  EN: {
    kicker: 'Made in Alonte (Vicenza), Italy Since 1963',
    cta: 'Explore All 13 Product Lines',
    slides: [
      {
        line1: 'Precision Rotary Harrows',
        line2: 'for Single-Pass Seedbeds.',
        subtitle: 'In-house multi-speed gearboxes and rear packer rollers built for tractors from 50 to 400 HP.',
        bullet: 'Fixed & Folding Rotary Power Harrows (50 - 400 HP)'
      },
      {
        line1: 'Italian Mulchers & Mowers',
        line2: 'Built for Farms & Orchards.',
        subtitle: 'Compact and medium flail shredders built in Vicenza for vineyard, orchard, and pasture care.',
        bullet: 'Vineyard, Orchard & Pasture Flail Mulchers'
      },
      {
        line1: 'Hydraulic Folding Implements',
        line2: 'for High-Output Contractors.',
        subtitle: 'Wide folding power harrows, stalk choppers, and deep subsoilers with safe road transport width.',
        bullet: 'Broadacre Stalk Mulchers, Rotary Hoes & Subsoilers'
      }
    ]
  },
  IT: {
    kicker: 'Costruito ad Alonte (Vicenza), Italia dal 1963',
    cta: 'Scopri Tutte le 13 Gamme',
    slides: [
      {
        line1: 'Erpici Rotanti di Precisione',
        line2: 'per Letti di Semina Uniformi.',
        subtitle: 'Scatole ingranaggi multispeed e rulli posteriori costruiti internamente per trattori da 50 a 400 CV.',
        bullet: 'Erpici Rotanti Fissi e Pieghevoli (50 - 400 CV)'
      },
      {
        line1: 'Trinciatrici e Trinciasarmenti',
        line2: 'per Vigneti, Frutteti e Prati.',
        subtitle: 'Trinciatrici compatte e medie progettate a Vicenza per una gestione pulita del verde agricolo.',
        bullet: 'Trinciasarmenti per Vigneti, Frutteti e Pascoli'
      },
      {
        line1: 'Macchine Pieghevoli Idrauliche',
        line2: 'per Grandi Aziende e Contoterzi.',
        subtitle: 'Erpici pieghevoli, trinciastocchi e ripuntatori ad alta resa con ingombro stradale ridotto.',
        bullet: 'Trinciastocchi, Zappatrici, Interrasassi e Ripuntatori'
      }
    ]
  },
  DE: {
    kicker: 'Gefertigt in Alonte (Vicenza), Italien seit 1963',
    cta: 'Alle 13 Produktlinien Ansehen',
    slides: [
      {
        line1: 'Präzise Kreiseleggen für',
        line2: 'Optimale Saatbettbereitung.',
        subtitle: 'Eigene Schaltgetriebe und Nachlaufwalzen, ausgelegt für Traktoren von 50 bis 400 PS.',
        bullet: 'Starre und Klappbare Kreiseleggen (50 - 400 PS)'
      },
      {
        line1: 'Italienische Mulchgeräte',
        line2: 'für Weinbau, Obst und Weide.',
        subtitle: 'Kompakte und mittlere Schlegelmulcher aus Vicenza für saubere Flächenpflege im Dauereinsatz.',
        bullet: 'Schlegelmulcher für Weinberge, Obstbau und Weiden'
      },
      {
        line1: 'Hydraulisch Klappbare Technik',
        line2: 'für Lohnunternehmer & Betriebe.',
        subtitle: 'Schlagkräftige Kreiseleggen, Stoppelmulcher und Tiefenlockerer mit sicherer Transportbreite.',
        bullet: 'Großflächenmulcher, Bodenfräsen und Tiefenlockerer'
      }
    ]
  },
  FR: {
    kicker: 'Fabriqué à Alonte (Vicenza), Italie depuis 1963',
    cta: 'Découvrir les 13 Gammes',
    slides: [
      {
        line1: 'Herses Rotatives Robustes',
        line2: 'pour Lits de Semences Nets.',
        subtitle: 'Boîtiers multi-vitesses et rouleaux arrière fabriqués en interne pour tracteurs de 50 à 400 ch.',
        bullet: 'Herses Rotatives Fixes et Repliables (50 - 400 ch)'
      },
      {
        line1: 'Broyeurs Agricoles Italiens',
        line2: 'pour Vignes, Vergers et Prés.',
        subtitle: 'Broyeurs à fléaux compacts et moyens conçus à Vicenza pour un entretien net et régulier.',
        bullet: 'Broyeurs pour Vignobles, Vergers et Pâturages'
      },
      {
        line1: 'Machines Repliables Larges',
        line2: 'pour Grandes Exploitations.',
        subtitle: 'Herses repliables, broyeurs de tiges et décompacteurs offrant un transport routier sûr.',
        bullet: 'Broyeurs Grande Culture, Fraises et Décompacteurs'
      }
    ]
  }
};

let activeLang = 'EN';
let selectedHp = 'all';
let currentSlide = 0;
let slideTimer = null;

function renderMachinery() {
  const group = document.getElementById('group-filter').value;
  const grid = document.getElementById('machinery-grid');

  const hpTextMap = {
    all: 'All (30-400 HP)',
    compact: '30-90 HP',
    medium: '90-180 HP',
    heavy: '180-400 HP'
  };
  document.getElementById('hp-status').textContent = hpTextMap[selectedHp];

  const list = VIGOLO_PRODUCTS.filter((item) => {
    const matchHp = selectedHp === 'all' || item.hpTiers.includes(selectedHp);
    const matchGroup = group === 'all' || item.group === group;
    return matchHp && matchGroup;
  });

  document.getElementById('product-count').textContent =
    `Showing ${list.length} of ${VIGOLO_PRODUCTS.length} product lines`;

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="machine-card">
        <div>
          <div class="machine-stage">
            <img src="${item.image}" alt="Vigolo ${item.title}" loading="lazy" />
            <span class="hp-pill">${item.hpText}</span>
          </div>
          <div class="machine-content">
            <div class="machine-group">${item.groupLabel}</div>
            <h3 class="machine-title">${item.title}</h3>
            <p class="machine-summary">${item.summary}</p>
          </div>
        </div>
        <div class="machine-meta">
          <div class="machine-specs">
            <span>Width: <strong>${item.width}</strong></span>
            <span>Drive: <strong>${item.pto}</strong></span>
          </div>
          <div class="machine-actions">
            <a href="${item.url}" target="_blank" rel="noopener" class="btn btn-outline" style="font-size: 0.78rem; padding: 0.52rem 0.6rem;">
              Models &amp; Data
            </a>
            <button type="button" class="btn btn-red" style="font-size: 0.78rem; padding: 0.52rem 0.6rem;" data-enquire="Vigolo ${item.title} (${item.hpText})">
              Request Quote
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-enquire]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openQuoteModal(btn.getAttribute('data-enquire'));
    });
  });
}

function renderImporter(key) {
  const info = IMPORTERS[key];
  document.querySelectorAll('.imp-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-imp') === key);
  });

  const panel = document.getElementById('importer-panel');
  panel.innerHTML = `
    <div>
      <div class="section-eyebrow">${info.label}</div>
      <h3 style="margin: 0.25rem 0 0.4rem; font-size: 1.28rem; font-weight: 800;">${info.name}</h3>
      <div style="font-family: var(--font-mono); font-size: 0.79rem; color: var(--text-dark); margin-bottom: 0.65rem;">
        ${info.contact}
      </div>
      <p style="margin: 0; font-size: 0.88rem; color: var(--text-body); max-width: 65ch;">${info.text}</p>
    </div>
    <div>
      <button id="btn-imp-action" type="button" class="btn btn-red btn-lg" style="width: 100%;">
        ${info.cta}
      </button>
    </div>
  `;

  document.getElementById('btn-imp-action').addEventListener('click', () => {
    document.getElementById('f-country').value = info.countryDefault;
    openQuoteModal(info.name);
  });
}

function updateHeroCopy(index, animateText) {
  const pack = HERO_LANG[activeLang] || HERO_LANG.EN;
  const slideData = pack.slides[index] || pack.slides[0];
  const headingEl = document.getElementById('hero-heading');
  const subtitleEl = document.getElementById('hero-subtitle');

  const applyCopy = () => {
    headingEl.innerHTML = `${slideData.line1}<br class="hero-br" /> ${slideData.line2}`;
    subtitleEl.textContent = slideData.subtitle;
  };

  if (animateText) {
    headingEl.classList.add('hero-copy-fade');
    subtitleEl.classList.add('hero-copy-fade');
    setTimeout(() => {
      applyCopy();
      headingEl.classList.remove('hero-copy-fade');
      subtitleEl.classList.remove('hero-copy-fade');
    }, 180);
  } else {
    applyCopy();
  }

  pack.slides.forEach((s, idx) => {
    const label = document.getElementById(`ticker-text-${idx}`);
    if (label) label.textContent = s.bullet;
  });
}

function setHeroSlide(nextIndex) {
  if (nextIndex === currentSlide) return;
  const prevIndex = currentSlide;
  currentSlide = nextIndex;

  document.querySelectorAll('.hero-slide').forEach((slide) => {
    slide.classList.toggle('is-active', Number(slide.getAttribute('data-slide')) === nextIndex);
  });

  document.querySelectorAll('.ticker-item').forEach((item) => {
    const idx = Number(item.getAttribute('data-ticker'));
    item.classList.remove('is-active', 'is-exiting');
    if (idx === prevIndex) {
      item.classList.add('is-exiting');
    } else if (idx === nextIndex) {
      item.classList.add('is-active');
    }
  });

  document.querySelectorAll('.hero-mobile-dot').forEach((dot) => {
    dot.classList.toggle('is-active', Number(dot.getAttribute('data-hero-dot')) === nextIndex);
  });

  updateHeroCopy(nextIndex, true);
}

function openQuoteModal(title) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('form-confirmation').classList.remove('is-visible');
  document.getElementById('quote-modal').classList.add('is-open');
}

function closeQuoteModal() {
  document.getElementById('quote-modal').classList.remove('is-open');
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('clean') === '1') {
    document.getElementById('review-strip').classList.add('is-hidden');
  }

  // Review strip tabs
  const tabSite = document.getElementById('tab-site');
  const tabNotes = document.getElementById('tab-notes');
  const siteWrap = document.getElementById('main-site-wrapper');
  const auditWrap = document.getElementById('audit-section');

  tabSite.addEventListener('click', () => {
    tabSite.classList.add('is-active');
    tabNotes.classList.remove('is-active');
    siteWrap.classList.remove('is-hidden');
    auditWrap.classList.remove('is-visible');
  });

  tabNotes.addEventListener('click', () => {
    tabNotes.classList.add('is-active');
    tabSite.classList.remove('is-active');
    siteWrap.classList.add('is-hidden');
    auditWrap.classList.add('is-visible');
  });

  document.getElementById('btn-hide-strip').addEventListener('click', () => {
    document.getElementById('review-strip').classList.add('is-hidden');
  });

  // Mobile off-canvas side drawer
  const mobileBtn = document.getElementById('btn-mobile-menu');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const closeDrawerBtn = document.getElementById('btn-close-drawer');
  const drawerQuoteBtn = document.getElementById('btn-drawer-quote');

  function setDrawerOpen(isOpen) {
    mobileDrawer.classList.toggle('is-open', isOpen);
    drawerBackdrop.classList.toggle('is-open', isOpen);
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  mobileBtn.addEventListener('click', () => {
    setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
  });
  closeDrawerBtn.addEventListener('click', () => setDrawerOpen(false));
  drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });
  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });
  drawerQuoteBtn.addEventListener('click', () => {
    setDrawerOpen(false);
    openQuoteModal('Vigolo Equipment Quote Request');
  });

  // Hero animated bullet ticker + mobile dots + touch swipe + auto rotation
  function restartHeroTimer() {
    if (slideTimer) clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      setHeroSlide((currentSlide + 1) % 3);
    }, 4500);
  }

  const tickerEl = document.getElementById('hero-ticker');
  if (tickerEl) {
    tickerEl.addEventListener('click', () => {
      setHeroSlide((currentSlide + 1) % 3);
      restartHeroTimer();
    });
  }

  document.querySelectorAll('.hero-mobile-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-hero-dot'));
      setHeroSlide(idx);
      restartHeroTimer();
    });
  });

  const heroSection = document.querySelector('.hero-slider');
  if (heroSection) {
    let touchStartX = 0;
    let touchStartY = 0;
    heroSection.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    heroSection.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          const next = dx < 0 ? (currentSlide + 1) % 3 : (currentSlide + 2) % 3;
          setHeroSlide(next);
          restartHeroTimer();
        }
      },
      { passive: true }
    );
  }

  restartHeroTimer();

  // Mobile single-line Factory Credentials / Metrics rotator
  let currentMetric = 0;
  const metricItems = document.querySelectorAll('.metric-item[data-metric]');
  function setMetricSlide(nextIndex) {
    if (nextIndex === currentMetric || !metricItems.length) return;
    const prevIndex = currentMetric;
    currentMetric = nextIndex;
    metricItems.forEach((item) => {
      const idx = Number(item.getAttribute('data-metric'));
      item.classList.remove('is-metric-active', 'is-metric-exiting');
      if (idx === prevIndex) {
        item.classList.add('is-metric-exiting');
      } else if (idx === nextIndex) {
        item.classList.add('is-metric-active');
      }
    });
  }

  let metricTimer = setInterval(() => {
    setMetricSlide((currentMetric + 1) % metricItems.length);
  }, 3000);

  const metricsStripEl = document.getElementById('metrics-strip');
  if (metricsStripEl) {
    metricsStripEl.addEventListener('click', () => {
      if (window.innerWidth < 820) {
        setMetricSlide((currentMetric + 1) % metricItems.length);
        clearInterval(metricTimer);
        metricTimer = setInterval(() => {
          setMetricSlide((currentMetric + 1) % metricItems.length);
        }, 3000);
      }
    });
  }

  // Language buttons (synced across desktop top bar & mobile side drawer)
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLang = btn.getAttribute('data-lang');
      document.querySelectorAll('.lang-btn').forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-lang') === activeLang);
      });
      document.documentElement.lang = activeLang.toLowerCase();
      const copy = HERO_LANG[activeLang] || HERO_LANG.EN;
      document.getElementById('hero-kicker').textContent = copy.kicker;
      document.getElementById('hero-cta-main').textContent = copy.cta;
      updateHeroCopy(currentSlide, false);
      if (btn.classList.contains('drawer-lang-btn') && mobileDrawer.classList.contains('is-open')) {
        setTimeout(() => setDrawerOpen(false), 180);
      }
    });
  });

  // HP filter buttons
  document.querySelectorAll('.hp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedHp = btn.getAttribute('data-hp');
      document.querySelectorAll('.hp-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderMachinery();
    });
  });

  // Custom Vigolo-branded Equipment Family dropdown
  const customSelect = document.getElementById('custom-group-select');
  const groupInput = document.getElementById('group-filter');
  const selectTrigger = document.getElementById('group-select-trigger');
  const selectLabel = document.getElementById('group-select-label');
  const selectBadge = document.getElementById('group-select-badge');
  const familyStatus = document.getElementById('family-status');
  const selectOptions = Array.from(customSelect.querySelectorAll('.custom-select-option'));
  let focusedOptionIndex = 0;

  function setCustomDropdownOpen(isOpen) {
    customSelect.classList.toggle('is-open', isOpen);
    selectTrigger.setAttribute('aria-expanded', String(isOpen));
    if (!isOpen) {
      selectOptions.forEach((opt) => opt.classList.remove('is-focused'));
    } else {
      const currentIdx = selectOptions.findIndex((opt) => opt.classList.contains('is-selected'));
      focusedOptionIndex = currentIdx >= 0 ? currentIdx : 0;
      selectOptions.forEach((opt, idx) => opt.classList.toggle('is-focused', idx === focusedOptionIndex));
    }
  }

  function setEquipmentFamily(val, shouldRender) {
    const target = selectOptions.find((opt) => opt.getAttribute('data-value') === val) || selectOptions[0];
    const nextVal = target.getAttribute('data-value');
    groupInput.value = nextVal;
    selectLabel.textContent = target.querySelector('.opt-title').textContent;
    selectBadge.textContent = target.getAttribute('data-badge');
    if (familyStatus) {
      familyStatus.textContent = target.getAttribute('data-status');
    }
    customSelect.classList.toggle('is-filtered', nextVal !== 'all');
    selectOptions.forEach((opt) => {
      const active = opt === target;
      opt.classList.toggle('is-selected', active);
      opt.setAttribute('aria-selected', String(active));
    });
    if (shouldRender) {
      renderMachinery();
    }
  }

  selectTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    setCustomDropdownOpen(!customSelect.classList.contains('is-open'));
  });

  selectOptions.forEach((opt) => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      setEquipmentFamily(opt.getAttribute('data-value'), true);
      setCustomDropdownOpen(false);
    });
  });

  selectTrigger.addEventListener('keydown', (e) => {
    const isOpen = customSelect.classList.contains('is-open');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setCustomDropdownOpen(true);
      } else {
        focusedOptionIndex = (focusedOptionIndex + 1) % selectOptions.length;
        selectOptions.forEach((opt, idx) => opt.classList.toggle('is-focused', idx === focusedOptionIndex));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setCustomDropdownOpen(true);
      } else {
        focusedOptionIndex = (focusedOptionIndex - 1 + selectOptions.length) % selectOptions.length;
        selectOptions.forEach((opt, idx) => opt.classList.toggle('is-focused', idx === focusedOptionIndex));
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isOpen) {
        setCustomDropdownOpen(true);
      } else {
        const chosen = selectOptions[focusedOptionIndex];
        if (chosen) {
          setEquipmentFamily(chosen.getAttribute('data-value'), true);
        }
        setCustomDropdownOpen(false);
      }
    } else if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      setCustomDropdownOpen(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (!customSelect.contains(e.target) && customSelect.classList.contains('is-open')) {
      setCustomDropdownOpen(false);
    }
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    selectedHp = 'all';
    setEquipmentFamily('all', false);
    setCustomDropdownOpen(false);
    document.querySelectorAll('.hp-btn').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-hp') === 'all');
    });
    renderMachinery();
  });

  // Company Heritage interactive 3-view photo showcase
  const heritageTabs = document.querySelectorAll('.heritage-thumb[data-heritage-tab]');
  const heritageImgs = document.querySelectorAll('.heritage-stage-img[data-heritage-img]');
  const heritageCaption = document.getElementById('heritage-caption-text');

  heritageTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetIdx = tab.getAttribute('data-heritage-tab');
      heritageTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      heritageImgs.forEach((img) => {
        img.classList.toggle('is-active', img.getAttribute('data-heritage-img') === targetIdx);
      });
      if (heritageCaption) {
        heritageCaption.textContent = tab.getAttribute('data-caption') || '';
      }
    });
  });

  // Importer tabs
  document.querySelectorAll('.imp-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      renderImporter(tab.getAttribute('data-imp'));
    });
  });

  // Modal triggers
  document.getElementById('btn-top-quote').addEventListener('click', () => {
    openQuoteModal('Vigolo Equipment Quote Request');
  });

  document.getElementById('btn-cat-request').addEventListener('click', () => {
    openQuoteModal('Vigolo Technical Spec Sheet Request');
  });

  document.getElementById('btn-close-modal').addEventListener('click', closeQuoteModal);
  document.getElementById('btn-cancel-modal').addEventListener('click', closeQuoteModal);
  document.getElementById('quote-modal').addEventListener('click', (e) => {
    if (e.target.id === 'quote-modal') closeQuoteModal();
  });

  document.getElementById('enquiry-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('form-confirmation').classList.add('is-visible');
  });

  renderMachinery();
  renderImporter('it');
});
