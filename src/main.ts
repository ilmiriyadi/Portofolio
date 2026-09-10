import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ProjectWorkbench } from './workbench';
import { initCapabilitiesGrid } from './capabilities-view';
import { initAchievementsGrid } from './achievements-view';
import { ResumeViewer, showToast } from './resume-viewer';
import { TIMELINE } from './data';
import { i18n } from './i18n';

// Initialize Lenis Smooth Scrolling with GSAP Integration
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

document.addEventListener('DOMContentLoaded', () => {
  // Handle Preloader Dismissal
  handlePreloader();

  // Initialize Static i18n DOM translation
  i18n.updateStaticDom();
  setupLanguageToggle();

  // Initialize Project Workbench
  const workbenchContainer = document.getElementById('project-workbench-container');
  if (workbenchContainer) {
    new ProjectWorkbench(workbenchContainer);
  }

  // Initialize Capabilities Grid
  const capabilitiesContainer = document.getElementById('capabilities-container');
  if (capabilitiesContainer) {
    initCapabilitiesGrid(capabilitiesContainer);
  }

  // Initialize Achievements Grid
  const achievementsContainer = document.getElementById('achievements-container');
  if (achievementsContainer) {
    initAchievementsGrid(achievementsContainer);
  }

  // Initialize Resume Viewer Modal (Only opens on click)
  new ResumeViewer({
    onOpen: () => {
      lenis.stop();
    },
    onClose: () => {
      lenis.start();
    }
  });

  // Setup 1-Click Email Copy Trigger
  setupEmailCopy();

  // Render Timeline
  renderTimeline();
  i18n.subscribe(() => {
    renderTimeline();
  });

  // Initialize Cursor Glow
  initCursorGlow();

  // Setup GSAP Entrance Animations
  setupScrollAnimations();
});

function setupLanguageToggle() {
  const btn = document.getElementById('lang-toggle-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const nextLang = i18n.toggleLang();
    showToast(nextLang === 'id' ? 'Bahasa: Indonesia' : 'Language: English');
  });
}

function setupEmailCopy() {
  const btn = document.getElementById('copy-email-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const t = i18n.t();
    navigator.clipboard.writeText('ilmiriyadi0@gmail.com').then(() => {
      showToast(t.contact.emailCopied);
    });
  });
}

function handlePreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  // Signal to the inline fallback script that the app booted successfully.
  (window as unknown as { __riBooted?: boolean }).__riBooted = true;

  setTimeout(() => {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
      gsap.from('main#top', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
      });
    }, 700);
  }, 2000);
}

function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('opacity-100', 'translate-y-0');
        entry.target.classList.remove('opacity-0', 'translate-y-6');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('section').forEach((sec) => {
    sec.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-6');
    observer.observe(sec);
  });
}

function renderTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container) return;
  const lang = i18n.getLang();

  container.innerHTML = TIMELINE.map((item) => {
    const periodStr = typeof item.period === 'string' ? item.period : item.period[lang];
    const roleStr = typeof item.role === 'string' ? item.role : item.role[lang];
    const orgStr = typeof item.org === 'string' ? item.org : item.org[lang];
    const highlightStr = typeof item.highlight === 'string' ? item.highlight : item.highlight[lang];

    return `
      <div class="relative pl-6 pb-6 border-l border-slate-200 last:pb-0 group">
        <div class="absolute -left-1 top-1.5 w-2 h-2 rounded-full bg-blue-600 group-hover:scale-125 transition-transform"></div>
        <div class="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 mb-1">
          <span class="text-blue-700 font-bold">${periodStr}</span>
          <span>${orgStr}</span>
        </div>
        <div class="text-sm font-semibold text-slate-900 font-display">${roleStr}</div>
        <div class="text-xs text-slate-600 mt-1 leading-relaxed">${highlightStr}</div>
      </div>
    `;
  }).join('');
}

function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;

  window.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
}
