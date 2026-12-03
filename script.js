// =========================================================
// SPECIMEN DATABASE (Add new slides/projects here anytime)
// =========================================================
const SLIDES_DATA = [
  {
    id: 1,
    code: 'SLIDE #01',
    shortName: 'uMusic',
    date: 'ACTIVE_CASE // MOBILE',
    category: 'SPECIMEN #01 // FLUTTER & FRUTIGER AERO',
    status: 'STATUS: DEPLOYED / APK READY',
    title: 'uMusic — Local Frutiger Aero Music Player',
    description:
      '100% offline local music player crafted with translucent Frutiger Aero glassmorphism. Features a sleek dark mode, built-in equalizer, and seamless crossfade transitions with zero internet dependency.',
    highlights: [
      'Translucent Frutiger Aero glassmorphism & Dark Mode',
      'Built-in audio equalizer & seamless crossfade engine',
      '100% offline local library playback'
    ],
    stack: ['Dart', 'Flutter', 'Audio Engine', 'Frutiger Aero UI'],
    mediaType: 'image',
    imageSrc: 'umusic-banner.png',
    imageFallback: 'https://raw.githubusercontent.com/yungsander/yungsander/main/umusic-banner.png',
    imageAlt: 'uMusic — Local music player with Frutiger Aero aesthetics',
    actions: [
      { label: 'Inspect Code & Download APK ↗', url: 'https://github.com/yungsander/uMusic', primary: true },
      { label: 'GitHub Profile', url: 'https://github.com/yungsander', primary: false }
    ]
  },
  {
    id: 2,
    code: 'SLIDE #02',
    shortName: 'E-Commerce',
    date: 'EVIDENCE_02 // FULLSTACK',
    category: 'SPECIMEN #02 // SPRING BOOT & TESTING',
    status: 'STATUS: 70.4% TEST COVERAGE',
    title: 'Fullstack E-Commerce & Automated Test Suite',
    description:
      'Decoupled web commerce platform powered by a Java / Spring Boot backend and a modular JavaScript frontend with protected routes, session state handling, and automated unit testing.',
    highlights: [
      'Protected route guards & authentication workflows',
      '18/18 passing Jasmine & Karma unit specs (70.4% coverage)',
      'RESTful Spring Boot backend architecture'
    ],
    stack: ['Java', 'Spring Boot', 'JavaScript', 'Karma / Jasmine'],
    mediaType: 'terminal',
    terminalHeader: '> RUNNING_TEST_SUITE... [18/18 PASSED]',
    terminalTitle: 'Fullstack Architecture & Quality Assurance',
    terminalBody: `[+] BACKEND:  Spring Boot REST API (Java 21)\n[+] FRONTEND: Modular SPA + Protected Routes\n[+] COVERAGE: Statements 70.4% | Specs 18/18 OK`,
    actions: [
      { label: 'View Repositories on GitHub ↗', url: 'https://github.com/yungsander', primary: true }
    ]
  },
  {
    id: 3,
    code: 'SLIDE #03',
    shortName: 'CAPEN DB',
    date: 'EVIDENCE_03 // DATABASE',
    category: 'SPECIMEN #03 // ORACLE PL/SQL -> MONGODB',
    status: 'STATUS: MIGRATION COMPLETE',
    title: 'Project CAPEN — Oracle PL/SQL to MongoDB Migration',
    description:
      'Relational database engineering featuring custom views, performance indexes, and nested-cursor PL/SQL procedures, followed by a complete schema transformation into document collections in MongoDB.',
    highlights: [
      'Complex Oracle PL/SQL procedural blocks with nested cursors',
      'Query optimization via custom indexing and materialized views',
      'Full relational-to-document migration into MongoDB'
    ],
    stack: ['Oracle SQL', 'PL/SQL', 'MongoDB', 'JavaScript'],
    mediaType: 'terminal',
    terminalHeader: '> EXECUTING_MIGRATION_SCRIPT... [SUCCESS]',
    terminalTitle: 'Hybrid Relational & Document Data Engine',
    terminalBody: `[+] SOURCE: Oracle Database (Views, Indexes, Nested Cursors)\n[+] TARGET: MongoDB Document Collections\n[+] STATUS: Data integrity verified across all collections`,
    actions: [
      { label: 'Explore Database Work ↗', url: 'https://github.com/yungsander', primary: true }
    ]
  },
  {
    id: 4,
    code: 'SLIDE #04',
    shortName: 'Microservices',
    date: 'EVIDENCE_04 // ARCHITECTURE',
    category: 'SPECIMEN #04 // DISTRIBUTED SYSTEMS',
    status: 'STATUS: CONTAINERIZED',
    title: 'Spring Cloud Microservices Ecosystem',
    description:
      'Distributed service architecture utilizing centralized API routing, declarative inter-service communication, and reproducible multi-container local deployments.',
    highlights: [
      'Centralized edge routing with Spring Cloud Gateway',
      'Declarative REST clients via Spring Cloud OpenFeign',
      'Multi-container orchestration using Docker Compose'
    ],
    stack: ['Java', 'Spring Cloud', 'OpenFeign', 'API Gateway', 'Docker Compose'],
    mediaType: 'terminal',
    terminalHeader: '> DOCKER_COMPOSE_UP... [SERVICES HEALTHY]',
    terminalTitle: 'Distributed Gateway & Service Mesh',
    terminalBody: `[+] GATEWAY:  Spring Cloud Gateway (Port 8080)\n[+] CLIENTS:  Declarative OpenFeign Interfaces\n[+] RUNTIME:  Isolated Docker Compose Network`,
    actions: [
      { label: 'Inspect GitHub Profile ↗', url: 'https://github.com/yungsander', primary: true }
    ]
  },
  {
    id: 5,
    code: 'SLIDE #05',
    shortName: 'Subject_ID',
    date: 'BLOOD_SLIDES.txt // BIO',
    category: 'SUBJECT DOSSIER // ANDRÉS DONOSO (@yungsander)',
    status: 'LOCATION: SANTIAGO, CHILE',
    title: 'Subject Profile & Forensic Lab Stack',
    description:
      '"People fake a lot of human interactions, but I feel like I faked them all, and I fake them very well. My code, however, never lies." — IT Engineering student at Duoc UC living a double life between bright Frutiger Aero UIs and dark analog horror aesthetics.',
    highlights: [
      'Mobile & UI: Dart, Flutter, Kotlin, Frutiger Aero Glassmorphism',
      'Backend & Data: Java, Spring Boot, Oracle PL/SQL, MongoDB',
      'Web & DevOps: HTML5, CSS3, JavaScript, Docker, Git'
    ],
    stack: ['Dart', 'Flutter', 'Kotlin', 'Java', 'HTML5', 'CSS3', 'JavaScript'],
    mediaType: 'image',
    imageSrc: 'banner-profile.png',
    imageFallback: 'https://raw.githubusercontent.com/yungsander/yungsander/main/banner-profile.png',
    imageAlt: 'system_error_0x00FF — yungsander profile banner',
    actions: [
      { label: 'GitHub (@yungsander) ↗', url: 'https://github.com/yungsander', primary: true },
      { label: 'Instagram (@yungdresan) ↗', url: 'https://www.instagram.com/yungdresan/', primary: false }
    ]
  }
];

const TOTAL_BOX_SLOTS = 16; // Total physical slots rendered in the wooden box
let currentSlideId = 1;
let sfxEnabled = true;

// =========================================================
// SUBTLE GLASS & WOOD TACTILE SOUND SYNTHESIZER (WEB AUDIO)
// =========================================================
let audioCtx = null;

function playGlassSlideSound(type = 'select') {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    if (type === 'hover') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1450, now);
      osc.frequency.exponentialRampToValueAtTime(2100, now + 0.045);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    } else {
      // Crisp glass clink when locking slide into microscope stage
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(1880, now + 0.08);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    }
  } catch {
    // Ignore if browser blocks audio before gesture
  }
}

// =========================================================
// RENDER WOODEN BOX LID INDEX & GLASS SLIDE RACK
// =========================================================
const lidIndexList = document.getElementById('lidIndexList');
const slidesStack = document.getElementById('slidesStack');

function renderWoodenBox() {
  lidIndexList.innerHTML = '';
  slidesStack.innerHTML = '';

  for (let i = 1; i <= TOTAL_BOX_SLOTS; i++) {
    const numStr = String(i).padStart(2, '0');
    const slide = SLIDES_DATA.find((s) => s.id === i);

    // 1. Lid Paper Index Entry
    const li = document.createElement('li');
    li.className = `lid-index-item ${slide ? 'has-project' : 'empty-slot'} ${i === currentSlideId ? 'active' : ''}`;
    li.textContent = slide ? `${numStr}. ${slide.shortName}` : `${numStr}. [empty]`;
    if (slide) {
      li.dataset.slideId = slide.id;
      li.addEventListener('click', () => selectSlide(slide.id, true));
    }
    lidIndexList.appendChild(li);

    // 2. Physical Rack Slot
    const slot = document.createElement('div');
    if (slide) {
      slot.className = `glass-slide-slot occupied ${i === currentSlideId ? 'active' : ''}`;
      slot.setAttribute('role', 'option');
      slot.setAttribute('aria-selected', i === currentSlideId ? 'true' : 'false');
      slot.dataset.slideId = slide.id;
      slot.innerHTML = `
        <span class="slide-num">${numStr}</span>
        <span class="slide-tag-mini">${slide.shortName}</span>
      `;
      slot.addEventListener('mouseenter', () => playGlassSlideSound('hover'));
      slot.addEventListener('click', () => selectSlide(slide.id, true));
    } else {
      slot.className = 'glass-slide-slot empty';
      slot.innerHTML = `<span>${numStr}</span><span>──</span>`;
    }
    slidesStack.appendChild(slot);
  }
}

// =========================================================
// RENDER SELECTED SPECIMEN IN RIGHT ANALYZER
// =========================================================
function selectSlide(id, playSound = false) {
  const slide = SLIDES_DATA.find((s) => s.id === id);
  if (!slide) return;

  currentSlideId = id;
  if (playSound) playGlassSlideSound('select');

  // Update active states in box & lid
  document.querySelectorAll('.lid-index-item').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.slideId) === id);
  });
  document.querySelectorAll('.glass-slide-slot.occupied').forEach((el) => {
    const isActive = Number(el.dataset.slideId) === id;
    el.classList.toggle('active', isActive);
    el.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  // Update Inspector Header & Frosted Slide Label
  document.getElementById('inspectorPath').textContent = `STAGE // ${slide.code.replace(' ', '_')}.SLIDE`;
  document.getElementById('slideCodeLabel').textContent = slide.code;
  document.getElementById('slideDateLabel').textContent = slide.date;

  // Re-trigger slide insertion animation
  const stageSlide = document.querySelector('.active-glass-slide');
  stageSlide.style.animation = 'none';
  void stageSlide.offsetWidth; // trigger reflow
  stageSlide.style.animation = '';

  // Render Media inside the magnified glass slide
  const mediaContainer = document.getElementById('slideMediaContainer');
  if (slide.mediaType === 'image') {
    mediaContainer.innerHTML = `
      <img
        src="${slide.imageSrc}"
        onerror="this.onerror=null;this.src='${slide.imageFallback}';"
        alt="${slide.imageAlt}"
      />
    `;
  } else {
    mediaContainer.innerHTML = `
      <div class="specimen-visual-card">
        <div class="specimen-visual-code">${slide.terminalHeader}</div>
        <h3>${slide.terminalTitle}</h3>
        <pre>${slide.terminalBody}</pre>
      </div>
    `;
  }

  // Update Dossier Text & Metadata
  document.getElementById('dossierCategory').textContent = slide.category;
  document.getElementById('dossierStatus').textContent = slide.status;
  document.getElementById('dossierTitle').textContent = slide.title;
  document.getElementById('dossierDesc').textContent = slide.description;

  const highlightsEl = document.getElementById('dossierHighlights');
  highlightsEl.innerHTML = slide.highlights.map((item) => `<li>${item}</li>`).join('');

  const stackEl = document.getElementById('dossierStack');
  stackEl.innerHTML = slide.stack.map((tech) => `<span>${tech}</span>`).join('');

  const actionsEl = document.getElementById('dossierActions');
  actionsEl.innerHTML = slide.actions
    .map(
      (act) => `
      <a href="${act.url}" target="_blank" rel="noopener noreferrer" class="btn ${act.primary ? 'btn-primary' : 'btn-secondary'}">
        ${act.label}
      </a>
    `
    )
    .join('');

  // On mobile viewports, smoothly scroll down to the inspector when user taps a slide
  if (window.innerWidth <= 960 && playSound) {
    document.getElementById('inspectorPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// =========================================================
// STEPPER BUTTONS & KEYBOARD ARROWS
// =========================================================
function stepSlide(delta) {
  const maxId = SLIDES_DATA.length;
  let nextId = currentSlideId + delta;
  if (nextId < 1) nextId = maxId;
  if (nextId > maxId) nextId = 1;
  selectSlide(nextId, true);
}

document.getElementById('prevSlideBtn').addEventListener('click', () => stepSlide(-1));
document.getElementById('nextSlideBtn').addEventListener('click', () => stepSlide(1));

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    stepSlide(-1);
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    stepSlide(1);
  }
});

// =========================================================
// DUAL PERSONALITY THEME & SFX TOGGLES
// =========================================================
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const modeIcon = document.getElementById('modeIcon');
const modeLabel = document.getElementById('modeLabel');

function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('yungsander_theme', theme);
  if (theme === 'aero') {
    modeIcon.textContent = '🫧';
    modeLabel.textContent = 'DAYLIGHT_MASK';
  } else {
    modeIcon.textContent = '👁️';
    modeLabel.textContent = 'DARK_PASSENGER';
  }
}

applyTheme(localStorage.getItem('yungsander_theme') || 'horror');

themeToggle.addEventListener('click', () => {
  const next = htmlEl.getAttribute('data-theme') === 'horror' ? 'aero' : 'horror';
  applyTheme(next);
  playGlassSlideSound('select');
});

const sfxToggle = document.getElementById('sfxToggle');
sfxToggle.addEventListener('click', () => {
  sfxEnabled = !sfxEnabled;
  sfxToggle.textContent = sfxEnabled ? '🔊 SFX: ON' : '🔇 SFX: OFF';
  if (sfxEnabled) playGlassSlideSound('hover');
});

// Initialize Box & Load Slide #01
renderWoodenBox();
selectSlide(1, false);