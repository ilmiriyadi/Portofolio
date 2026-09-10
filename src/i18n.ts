export type Lang = 'en' | 'id';

export interface Translations {
  nav: {
    about: string;
    projects: string;
    achievements: string;
    capabilities: string;
    trajectory: string;
    contact: string;
    availableBadge: string;
    roleSubtitle: string;
  };
  hero: {
    thesis: string;
    introLine: string;
    openToRoles: string;
    exploreCases: string;
    contactBtn: string;
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    p1: string;
    p2: string;
    p2Quote: string;
    collabAvailable: string;
    domain1Title: string;
    domain1Desc: string;
    domain2Title: string;
    domain2Desc: string;
    domain3Title: string;
    domain3Desc: string;
  };
  projects: {
    badge: string;
    title: string;
    subtitle: string;
    viewDetails: string;
    interactiveSpecimen: string;
    runSimulation: string;
    architectureTitle: string;
    problemTitle: string;
    solutionTitle: string;
    metricsTitle: string;
  };
  achievements: {
    badge: string;
    title: string;
    subtitle: string;
  };
  capabilities: {
    badge: string;
    title: string;
    subtitle: string;
  };
  trajectory: {
    badge: string;
    title: string;
    subtitle: string;
  };
  contact: {
    pill: string;
    heading: string;
    desc: string;
    copyEmail: string;
    emailCopied: string;
    viewResume: string;
    connectLinkedIn: string;
  };
  footer: {
    tagline: string;
    backToTop: string;
    downloadPdf: string;
  };
  resume: {
    modalTitle: string;
    verifiedCv: string;
    roleSubtitle: string;
    cleanDoc: string;
    nativePdf: string;
    downloadPdf: string;
    openNewTab: string;
    openForWork: string;
    profileHeading: string;
    eduHeading: string;
    expHeading: string;
    projHeading: string;
    actHeading: string;
    certHeading: string;
    skillsHeading: string;
  };
}

export const DICTIONARY: Record<Lang, Translations> = {
  en: {
    nav: {
      about: 'About',
      projects: 'Selected Work',
      achievements: 'Achievements',
      capabilities: 'Capabilities',
      trajectory: 'Experience',
      contact: 'Contact',
      availableBadge: 'AVAILABLE FOR COLLABORATION',
      roleSubtitle: 'AI • IoT • Backend Engineer'
    },
    hero: {
      thesis: 'BRIDGING MACHINE LEARNING, PHYSICAL HARDWARE & SCALABLE BACKENDS',
      introLine: "HI, I'M RIYADI. I ARCHITECT SYSTEMS POWERED BY MACHINE INTELLIGENCE.",
      openToRoles: 'OPEN TO HIGH-IMPACT ROLES IN FULL-STACK, EMBEDDED COMPUTER VISION & AI AGENTS.',
      exploreCases: 'Explore 5 Case Studies',
      contactBtn: 'Contact Me'
    },
    about: {
      badge: '01 / IDENTITY & CORE FOCUS',
      title: 'Where Machine Learning meets Physical Consequence.',
      subtitle: 'Politeknik Negeri Banjarmasin • Informatics Eng.',
      p1: 'I build software that bridges computational intelligence with real-world operations — from <strong class="text-slate-900 font-semibold">portable embedded AI sensors in agricultural fields</strong> to <strong class="text-slate-900 font-semibold">high-security legislative correspondence platforms</strong> and <strong class="text-slate-900 font-semibold">autonomous edge agents</strong>.',
      p2: 'My engineering philosophy is rooted in ',
      p2Quote: '"Useful beats impressive."',
      collabAvailable: 'I focus on type-sound architectures, defensive security boundaries, sub-second latency, and intuitive interfaces that make complex data actionable.',
      domain1Title: 'Applied AI & Edge Vision',
      domain1Desc: 'YOLOv11 segmentation, ONNX INT8 model quantization, and in-browser tensor mathematics (Human.js) running with zero cloud image transmission.',
      domain2Title: 'Embedded IoT & Hardware',
      domain2Desc: 'Raspberry Pi Linux integration, camera pipeline calibration, V4L2 macro capture, and 3D CAD ergonomic chassis prototyping in Autodesk Fusion 360.',
      domain3Title: 'Scalable Backends & Spatial GIS',
      domain3Desc: 'Next.js 15 App Router, Prisma ORM, MySQL Spatial WKT polygon processing, and serverless Cloudflare Workers with D1 persistent SQL memory.'
    },
    projects: {
      badge: '02 / PRODUCTION CASE STUDIES',
      title: 'Proven architectures. Measurable outcomes.',
      subtitle: 'Select any project below to inspect specs, architecture & live simulation',
      viewDetails: 'System Breakdown & Metrics',
      interactiveSpecimen: 'Interactive Specimen',
      runSimulation: 'Run Specimen Test',
      architectureTitle: 'ENGINEERING ARCHITECTURE',
      problemTitle: 'The Problem & Bottleneck',
      solutionTitle: 'Engineered Solution',
      metricsTitle: 'KEY SYSTEM METRICS'
    },
    achievements: {
      badge: '03 / CERTIFICATIONS & CREDENTIALS',
      title: 'Verified Competency Milestones',
      subtitle: 'State-certified cybersecurity, AI competency & international benchmarks'
    },
    capabilities: {
      badge: '04 / COMPETENCY MATRIX',
      title: 'Across the stack, without losing the plot.',
      subtitle: 'Modern TypeScript ecosystems, edge computer vision models, and robust hardware'
    },
    trajectory: {
      badge: '05 / PROFESSIONAL SEQUENCE',
      title: 'Engineering Trajectory',
      subtitle: 'Chronological track of capstone research, enterprise internships, and academic milestones'
    },
    contact: {
      pill: "LET'S BUILD SOMETHING EXTRAORDINARY",
      heading: 'Ready to turn ambitious ideas into production-ready software?',
      desc: 'Open to full-time engineering roles, high-impact freelance initiatives, and applied research collaborations across AI, IoT, and backend systems.',
      copyEmail: 'Copy',
      emailCopied: 'Email copied: ilmiriyadi0@gmail.com',
      viewResume: 'View CV & Resume',
      connectLinkedIn: 'Connect on LinkedIn'
    },
    footer: {
      tagline: 'Useful beats impressive.',
      backToTop: 'Back to top ↑',
      downloadPdf: 'Download CV (PDF)'
    },
    resume: {
      modalTitle: 'M. Riyadi Ilmi — Curriculum Vitae',
      verifiedCv: 'Verified Curriculum Vitae',
      roleSubtitle: 'Applied AI • IoT & Hardware • Full-Stack Backend',
      cleanDoc: 'Clean Document',
      nativePdf: 'Native PDF',
      downloadPdf: 'Download PDF',
      openNewTab: 'Open in New Tab',
      openForWork: 'Open for Work',
      profileHeading: 'PROFILE',
      eduHeading: 'EDUCATION',
      expHeading: 'EXPERIENCE',
      projHeading: 'SELECTED PROJECTS',
      actHeading: 'ACTIVITIES',
      certHeading: 'CERTIFICATIONS & ACHIEVEMENTS',
      skillsHeading: 'TECHNICAL SKILLS'
    }
  },
  id: {
    nav: {
      about: 'Tentang',
      projects: 'Karya Pilihan',
      achievements: 'Sertifikasi',
      capabilities: 'Keahlian',
      trajectory: 'Pengalaman',
      contact: 'Kontak',
      availableBadge: 'TERBUKA UNTUK KOLABORASI',
      roleSubtitle: 'AI • IoT • Backend Engineer'
    },
    hero: {
      thesis: 'MENJEMBATANI MACHINE LEARNING, PERANGKAT KERAS FISIK & BACKEND SKALABEL',
      introLine: 'HALO, SAYA RIYADI. SAYA MERANCANG SISTEM BERBASIS KECERDASAN BUATAN.',
      openToRoles: 'TERBUKA UNTUK PERAN FULL-STACK, EMBEDDED COMPUTER VISION & AI AGENTS.',
      exploreCases: 'Jelajahi 5 Studi Kasus',
      contactBtn: 'Hubungi Saya'
    },
    about: {
      badge: '01 / IDENTITAS & FOKUS UTAMA',
      title: 'Titik Temu Machine Learning & Eksekusi Nyata.',
      subtitle: 'Politeknik Negeri Banjarmasin • Teknik Informatika',
      p1: 'Saya membangun perangkat lunak yang menghubungkan kecerdasan komputasi dengan operasional dunia nyata — mulai dari <strong class="text-slate-900 font-semibold">sensor AI edge portabel di lahan pertanian</strong> hingga <strong class="text-slate-900 font-semibold">platform arsip legislatif dengan audit ketat</strong> dan <strong class="text-slate-900 font-semibold">autonomous AI agent serverless</strong>.',
      p2: 'Prinsip rekayasa saya berakar pada ',
      p2Quote: '"Bermanfaat mengalahkan sekadar memukau."',
      collabAvailable: 'Saya berfokus pada arsitektur bertipe ketat (type-sound), keamanan defensif, latensi sub-detik, dan antarmuka intuitif yang membuat data kompleks mudah dieksekusi.',
      domain1Title: 'AI Terapan & Edge Vision',
      domain1Desc: 'Segmentasi citra YOLOv11, kuantisasi model ONNX INT8, dan komputasi tensor langsung di browser (Human.js) tanpa transfer gambar ke cloud.',
      domain2Title: 'IoT Tertanam & Hardware',
      domain2Desc: 'Integrasi Linux Raspberry Pi, kalibrasi pipeline kamera, makro V4L2, dan desain sasis ergonomis 3D CAD di Autodesk Fusion 360.',
      domain3Title: 'Backend Skalabel & GIS Spasial',
      domain3Desc: 'Next.js 15 App Router, Prisma ORM, pengolahan poligon spasial MySQL WKT, dan serverless Cloudflare Workers dengan database SQL D1.'
    },
    projects: {
      badge: '02 / STUDI KASUS PRODUKSI',
      title: 'Arsitektur Teruji. Hasil Nyata Terukur.',
      subtitle: 'Pilih proyek di bawah untuk melihat spesifikasi, alur arsitektur & simulasi interaktif',
      viewDetails: 'Spesifikasi & Metrik Sistem',
      interactiveSpecimen: 'Spesimen Interaktif',
      runSimulation: 'Jalankan Pengujian',
      architectureTitle: 'ARSITEKTUR REKAYASA',
      problemTitle: 'Tantangan & Hambatan',
      solutionTitle: 'Solusi Terancang',
      metricsTitle: 'METRIK UTAMA SISTEM'
    },
    achievements: {
      badge: '03 / SERTIFIKASI & KOMPETENSI',
      title: 'Pencapaian & Standar Kompetensi Terverifikasi',
      subtitle: 'Sertifikasi nasional keamanan siber, kecerdasan buatan & standar internasional'
    },
    capabilities: {
      badge: '04 / MATRIKS KOMPETENSI',
      title: 'Keahlian Lintas Stack, Berorientasi Solusi.',
      subtitle: 'Ekosistem modern TypeScript, model computer vision edge, dan integrasi hardware'
    },
    trajectory: {
      badge: '05 / REKAM JEJAK PROFESIONAL',
      title: 'Trajektori Rekayasa',
      subtitle: 'Urutan kronologis riset tugas akhir, magang instansi pemerintah, dan pencapaian akademik'
    },
    contact: {
      pill: 'MARI BANGUN SESUATU YANG LUAR BIASA',
      heading: 'Siap mengubah ide ambisius menjadi perangkat lunak siap produksi?',
      desc: 'Terbuka untuk posisi rekayasa penuh waktu, inisiatif freelance berdampak tinggi, dan kolaborasi riset terapan di bidang AI, IoT, serta sistem backend.',
      copyEmail: 'Salin',
      emailCopied: 'Email tersalin: ilmiriyadi0@gmail.com',
      viewResume: 'Lihat CV & Resume',
      connectLinkedIn: 'Terhubung di LinkedIn'
    },
    footer: {
      tagline: 'Bermanfaat mengalahkan sekadar memukau.',
      backToTop: 'Kembali ke atas ↑',
      downloadPdf: 'Unduh CV (PDF)'
    },
    resume: {
      modalTitle: 'M. Riyadi Ilmi — Riwayat Hidup / CV',
      verifiedCv: 'Curriculum Vitae Terverifikasi',
      roleSubtitle: 'Applied AI • IoT & Hardware • Full-Stack Backend',
      cleanDoc: 'Dokumen Bersih',
      nativePdf: 'PDF Asli',
      downloadPdf: 'Unduh PDF',
      openNewTab: 'Buka di Tab Baru',
      openForWork: 'Siap Bekerja',
      profileHeading: 'PROFIL',
      eduHeading: 'PENDIDIKAN',
      expHeading: 'PENGALAMAN',
      projHeading: 'PROYEK PILIHAN',
      actHeading: 'AKTIVITAS & RISET',
      certHeading: 'SERTIFIKASI & PENGHARGAAN',
      skillsHeading: 'KEAHLIAN TEKNIS'
    }
  }
};

class I18nManager {
  private currentLang: Lang = 'en';
  private listeners: ((lang: Lang) => void)[] = [];

  constructor() {
    const saved = localStorage.getItem('site_lang') as Lang;
    if (saved === 'en' || saved === 'id') {
      this.currentLang = saved;
    }
    document.documentElement.lang = this.currentLang;
  }

  public getLang(): Lang {
    return this.currentLang;
  }

  public setLang(lang: Lang) {
    if (this.currentLang === lang) return;
    this.currentLang = lang;
    localStorage.setItem('site_lang', lang);
    document.documentElement.lang = lang;
    this.listeners.forEach((fn) => fn(lang));
    this.updateStaticDom();
  }

  public toggleLang(): Lang {
    const next: Lang = this.currentLang === 'en' ? 'id' : 'en';
    this.setLang(next);
    return next;
  }

  public t(): Translations {
    return DICTIONARY[this.currentLang];
  }

  public subscribe(fn: (lang: Lang) => void) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== fn);
    };
  }

  public updateStaticDom() {
    const t = this.t();
    
    // Update data-i18n attributes in HTML if present
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      
      const value = key.split('.').reduce((acc: any, part) => acc?.[part], t);
      if (value && typeof value === 'string') {
        if (el.getAttribute('data-i18n-html') === 'true') {
          el.innerHTML = value;
        } else {
          el.textContent = value;
        }
      }
    });

    // Update language toggle button label
    const toggleBtn = document.getElementById('lang-toggle-btn');
    if (toggleBtn) {
      toggleBtn.innerHTML = `
        <span class="text-[11px] font-bold font-mono ${this.currentLang === 'en' ? 'text-blue-700 font-black' : 'text-slate-400'}">EN</span>
        <span class="text-[10px] text-slate-300">/</span>
        <span class="text-[11px] font-bold font-mono ${this.currentLang === 'id' ? 'text-blue-700 font-black' : 'text-slate-400'}">ID</span>
      `;
      toggleBtn.title = this.currentLang === 'en' ? 'Ubah ke Bahasa Indonesia' : 'Switch to English';
    }
  }
}

export const i18n = new I18nManager();
