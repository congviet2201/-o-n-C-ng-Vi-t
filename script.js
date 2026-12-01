/* ------------------------------------------------------------------
   THEME TOGGLE (Dark / Light)
------------------------------------------------------------------ */
const toggleBtn = document.getElementById('theme-toggle');
const html = document.documentElement;

function setTheme(dark) {
  html.setAttribute('data-theme', dark ? 'dark' : 'light');
  toggleBtn.textContent = dark ? '\u2600\uFE0F' : '\uD83C\uDF19';
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

const savedTheme = localStorage.getItem('theme');
setTheme(savedTheme === 'dark');

toggleBtn.addEventListener('click', () => {
  setTheme(html.getAttribute('data-theme') !== 'dark');
});

/* ------------------------------------------------------------------
   NAVBAR SCROLL EFFECT & ACTIVE SECTION HIGHLIGHT
------------------------------------------------------------------ */
const navbar = document.getElementById('navbar');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const trackedSections = Array.from(navAnchors)
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

function updateNavbarState() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  const scrollPos = window.scrollY + 140;
  let currentId = '';
  for (const sec of trackedSections) {
    if (sec.offsetTop <= scrollPos) {
      currentId = sec.id;
    }
  }
  navAnchors.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', updateNavbarState, { passive: true });
updateNavbarState();

/* ------------------------------------------------------------------
   MOBILE MENU
------------------------------------------------------------------ */
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('nav-mobile');
const navClose  = document.getElementById('nav-close');

function closeMobileMenu() {
  navMobile.classList.remove('open');
  navMobile.setAttribute('aria-hidden', 'true');
  hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', () => {
  navMobile.classList.add('open');
  navMobile.setAttribute('aria-hidden', 'false');
  hamburger.setAttribute('aria-expanded', 'true');
});

navClose.addEventListener('click', closeMobileMenu);
navMobile.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', closeMobileMenu);
});

/* ------------------------------------------------------------------
   TYPING EFFECT (Sub-tagline beside static IT Business Analyst Intern)
------------------------------------------------------------------ */
const rolePhrases = [
  'Bridging Business Needs and Technology',
  'Requirements Analysis & BRD / SRS Modeling',
  'Turning User Needs into Practical Software'
];

const typingEl = document.getElementById('typing-text');
if (typingEl) {
  let phraseIdx = 0;
  let charIdx = rolePhrases[0].length;
  let deleting = true;

  function typeLoop() {
    const current = rolePhrases[phraseIdx];
    if (!deleting) {
      typingEl.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(typeLoop, 2400);
        return;
      }
    } else {
      typingEl.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % rolePhrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 38 : 65);
  }

  // Keep the primary title fully readable on initial load before cycling
  setTimeout(typeLoop, 2800);
}

/* ------------------------------------------------------------------
   SCROLL REVEAL
------------------------------------------------------------------ */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
);
reveals.forEach((el) => revealObserver.observe(el));

/* ------------------------------------------------------------------
   PDF DOCUMENT PREVIEW MODAL
------------------------------------------------------------------ */
const docModal       = document.getElementById('doc-modal');
const docModalTitle  = document.getElementById('doc-modal-title');
const docModalIframe = document.getElementById('doc-modal-iframe');
const docModalOpen   = document.getElementById('doc-modal-open');
const docModalDocx   = document.getElementById('doc-modal-docx');

function openDocModal(pdfUrl, docxUrl, title) {
  docModalTitle.textContent = title || 'Document Preview';
  docModalIframe.src = pdfUrl;
  docModalOpen.href = pdfUrl;
  if (docxUrl) {
    docModalDocx.href = docxUrl;
    docModalDocx.hidden = false;
  } else {
    docModalDocx.hidden = true;
  }
  docModal.hidden = false;
  document.body.classList.add('modal-open');
}

function closeAllModals() {
  if (docModal && !docModal.hidden) {
    docModal.hidden = true;
    docModalIframe.src = 'about:blank';
  }
  if (lightboxModal && !lightboxModal.hidden) {
    lightboxModal.hidden = true;
  }
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('.doc-preview-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    openDocModal(btn.dataset.pdf, btn.dataset.docx, btn.dataset.title);
  });
});

/* ------------------------------------------------------------------
   DIAGRAM / WIREFRAME LIGHTBOX MODAL
------------------------------------------------------------------ */
const lightboxModal   = document.getElementById('lightbox-modal');
const lightboxImg     = document.getElementById('lightbox-img');
const lightboxTitle   = document.getElementById('lightbox-title');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxPrev    = document.getElementById('lightbox-prev');
const lightboxNext    = document.getElementById('lightbox-next');

const diagramTriggers = Array.from(document.querySelectorAll('.diagram-thumb'));
let currentDiagramIdx = 0;

function showDiagramAt(index) {
  if (!diagramTriggers.length) return;
  currentDiagramIdx = (index + diagramTriggers.length) % diagramTriggers.length;
  const trigger = diagramTriggers[currentDiagramIdx];
  lightboxImg.src = trigger.dataset.src;
  lightboxImg.alt = trigger.dataset.title || 'BA Diagram Preview';
  lightboxTitle.textContent = trigger.dataset.title || 'Artifact Preview';
  lightboxCaption.textContent = trigger.dataset.caption || '';
  lightboxCounter.textContent = `${currentDiagramIdx + 1} / ${diagramTriggers.length}`;
}

diagramTriggers.forEach((trigger, idx) => {
  trigger.addEventListener('click', () => {
    showDiagramAt(idx);
    lightboxModal.hidden = false;
    document.body.classList.add('modal-open');
  });
});

if (lightboxPrev) {
  lightboxPrev.addEventListener('click', () => showDiagramAt(currentDiagramIdx - 1));
}
if (lightboxNext) {
  lightboxNext.addEventListener('click', () => showDiagramAt(currentDiagramIdx + 1));
}

/* Shared Modal Close Handlers (Backdrop, Close Button, Keyboard) */
document.querySelectorAll('[data-modal-close]').forEach((btn) => {
  btn.addEventListener('click', closeAllModals);
});

[docModal, lightboxModal].forEach((overlay) => {
  if (!overlay) return;
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeAllModals();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu();
    closeAllModals();
  }
  if (lightboxModal && !lightboxModal.hidden) {
    if (e.key === 'ArrowLeft')  showDiagramAt(currentDiagramIdx - 1);
    if (e.key === 'ArrowRight') showDiagramAt(currentDiagramIdx + 1);
  }
});
