import { i18n } from './i18n';

export class ResumeViewer {
  private modal: HTMLElement | null = null;
  private contentArea: HTMLElement | null = null;
  private activeTab: 'document' | 'embed' = 'document';
  private onOpenCallback?: () => void;
  private onCloseCallback?: () => void;
  private unsubscribe?: () => void;

  constructor(options?: { onOpen?: () => void; onClose?: () => void }) {
    this.onOpenCallback = options?.onOpen;
    this.onCloseCallback = options?.onClose;
    this.createModal();
    this.bindTriggers();
    this.unsubscribe = i18n.subscribe(() => {
      this.updateLanguage();
    });
  }

  public destroy() {
    this.unsubscribe?.();
  }

  private createModal() {
    const existing = document.getElementById('resume-modal');
    if (existing) existing.remove();

    const lang = i18n.getLang();
    const t = i18n.t();

    const el = document.createElement('div');
    el.id = 'resume-modal';
    el.className = 'fixed inset-0 z-[2000] flex items-center justify-center p-2 sm:p-6 bg-slate-900/60 backdrop-blur-sm opacity-0 pointer-events-none transition-all duration-300';
    
    el.innerHTML = `
      <div class="relative w-full max-w-4xl h-[92vh] max-h-[900px] bg-white rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden transform scale-95 transition-transform duration-300">
        
        <!-- Header Bar -->
        <div class="flex items-center justify-between px-5 py-3.5 sm:px-6 sm:py-4 border-b border-slate-200 bg-slate-50 shrink-0">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-blue-600 text-white font-mono font-bold text-xs flex items-center justify-center shadow-sm">
              CV
            </div>
            <div>
              <div class="text-xs sm:text-sm font-bold text-slate-900 font-display flex items-center gap-2">
                <span>M. Riyadi Ilmi</span>
                <span id="cv-verified-tag" class="hidden sm:inline-block text-[10px] font-mono font-normal px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
                  ${t.resume.verifiedCv}
                </span>
              </div>
              <div id="cv-role-sub" class="text-[11px] font-mono text-slate-500 truncate max-w-[200px] sm:max-w-none">
                ${t.resume.roleSubtitle}
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <!-- View Mode Switcher (Interactive Document vs Native PDF) -->
            <div class="hidden sm:flex items-center bg-slate-200/80 p-0.5 rounded-lg text-xs font-mono">
              <button id="cv-tab-doc" class="px-2.5 py-1 rounded-md bg-white text-slate-900 font-semibold shadow-xs transition-all">
                ${t.resume.cleanDoc}
              </button>
              <button id="cv-tab-raw" class="px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 transition-all">
                ${t.resume.nativePdf}
              </button>
            </div>

            <!-- Download Action -->
            <a 
              href="assets/M_Riyadi_Ilmi_CV.pdf" 
              download="M_Riyadi_Ilmi_CV.pdf" 
              class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
              title="Download direct PDF copy"
            >
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
              <span id="cv-download-btn-text" class="hidden sm:inline">${t.resume.downloadPdf}</span>
            </a>

            <!-- Close Button -->
            <button 
              id="close-resume-modal" 
              class="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition-colors"
              title="Close modal (Esc)"
            >
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        <!-- Document Body Container -->
        <div class="flex-1 w-full bg-slate-100 overflow-y-auto relative p-3 sm:p-6 overscroll-contain" id="resume-content-area" data-lenis-prevent="true" data-lenis-prevent-wheel="true" data-lenis-prevent-touch="true">
          
          <!-- TAB 1: Ultra Clean Interactive Document (100% Reliable, Zero Embed Failures) -->
          <div id="cv-interactive-view" class="max-w-3xl mx-auto space-y-6">
            
            <!-- Page 1 Paper Simulation -->
            <div id="cv-paper-sheet" class="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
              ${this.renderPaperContent(lang)}
            </div>

          </div>

          <!-- TAB 2: Native PDF Embed (Fallback / Direct Raw) -->
          <div id="cv-native-view" class="w-full h-full hidden flex flex-col items-center justify-center">
            <iframe 
              src="assets/M_Riyadi_Ilmi_CV.pdf#toolbar=1" 
              class="w-full h-full min-h-[650px] rounded-2xl border border-slate-200 shadow-inner bg-white"
            ></iframe>
          </div>

        </div>

        <!-- Footer Strip -->
        <div class="px-5 py-2.5 sm:px-6 sm:py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500 shrink-0">
          <div class="flex items-center gap-2">
            <span>Contact: riyadiilmi@gmail.com</span>
          </div>
          <div class="flex items-center gap-3">
            <a 
              href="assets/M_Riyadi_Ilmi_CV.pdf" 
              target="_blank" 
              class="text-blue-700 hover:text-blue-800 hover:underline flex items-center gap-1 font-semibold"
            >
              <span id="cv-open-tab-text">${t.resume.openNewTab}</span>
              <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
          </div>
        </div>

      </div>
    `;

    document.body.appendChild(el);
    this.modal = el;
    this.contentArea = el.querySelector('#resume-content-area');

    // Enable smooth native wheel scrolling inside modal content
    this.contentArea?.addEventListener('wheel', (e) => {
      e.stopPropagation();
    }, { passive: true });

    // Switch view tabs
    const tabDoc = el.querySelector('#cv-tab-doc');
    const tabRaw = el.querySelector('#cv-tab-raw');
    const viewDoc = el.querySelector('#cv-interactive-view');
    const viewRaw = el.querySelector('#cv-native-view');

    tabDoc?.addEventListener('click', () => {
      this.activeTab = 'document';
      tabDoc.className = 'px-2.5 py-1 rounded-md bg-white text-slate-900 font-semibold shadow-xs transition-all';
      tabRaw?.classList.remove('bg-white', 'text-slate-900', 'font-semibold', 'shadow-xs');
      tabRaw?.classList.add('text-slate-600');
      viewDoc?.classList.remove('hidden');
      viewRaw?.classList.add('hidden');
    });

    tabRaw?.addEventListener('click', () => {
      this.activeTab = 'embed';
      tabRaw.className = 'px-2.5 py-1 rounded-md bg-white text-slate-900 font-semibold shadow-xs transition-all';
      tabDoc?.classList.remove('bg-white', 'text-slate-900', 'font-semibold', 'shadow-xs');
      tabDoc?.classList.add('text-slate-600');
      viewDoc?.classList.add('hidden');
      viewRaw?.classList.remove('hidden');
    });

    // Close on action
    el.querySelector('#close-resume-modal')?.addEventListener('click', () => {
      this.close();
    });

    el.addEventListener('click', (e) => {
      if (e.target === el) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });
  }

  private updateLanguage() {
    if (!this.modal) return;
    const lang = i18n.getLang();
    const t = i18n.t();

    const tag = this.modal.querySelector('#cv-verified-tag');
    if (tag) tag.textContent = t.resume.verifiedCv;

    const sub = this.modal.querySelector('#cv-role-sub');
    if (sub) sub.textContent = t.resume.roleSubtitle;

    const tabDoc = this.modal.querySelector('#cv-tab-doc');
    if (tabDoc) tabDoc.textContent = t.resume.cleanDoc;

    const tabRaw = this.modal.querySelector('#cv-tab-raw');
    if (tabRaw) tabRaw.textContent = t.resume.nativePdf;

    const dlBtn = this.modal.querySelector('#cv-download-btn-text');
    if (dlBtn) dlBtn.textContent = t.resume.downloadPdf;

    const openTab = this.modal.querySelector('#cv-open-tab-text');
    if (openTab) openTab.textContent = t.resume.openNewTab;

    const sheet = this.modal.querySelector('#cv-paper-sheet');
    if (sheet) sheet.innerHTML = this.renderPaperContent(lang);
  }

  private renderPaperContent(lang: 'en' | 'id'): string {
    const t = i18n.t();
    return `
      <!-- CV Header / Contact Strip -->
      <div class="border-b border-slate-100 pb-5">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
              M. RIYADI ILMI
            </h1>
            <p class="text-xs sm:text-sm font-semibold text-blue-700 font-mono mt-0.5">
              ${lang === 'id' ? 'Pengembang Perangkat Lunak | AI Terapan & Prototipe Hardware' : 'Software Developer | Applied AI & Hardware Prototyping'}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-mono font-bold flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              ${t.resume.openForWork}
            </span>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 text-[11px] font-mono text-slate-600">
          <div class="flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span>Banjarmasin, Indonesia</span>
          </div>
          <a href="mailto:ilmiriyadi0@gmail.com" class="flex items-center gap-1.5 hover:text-blue-700">
            <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            <span class="truncate">ilmiriyadi0@gmail.com</span>
          </a>
          <a href="https://linkedin.com/in/riyadi-ilmi" target="_blank" class="flex items-center gap-1.5 hover:text-blue-700">
            <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            <span>riyadi-ilmi</span>
          </a>
          <a href="https://github.com/ilmiriyadi" target="_blank" class="flex items-center gap-1.5 hover:text-blue-700">
            <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            <span>ilmiriyadi</span>
          </a>
        </div>
      </div>

      <!-- PROFILE SECTION -->
      <div class="space-y-2">
        <h2 class="text-xs font-bold text-blue-700 uppercase tracking-widest font-mono border-b border-blue-100 pb-1">
          ${t.resume.profileHeading}
        </h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
          ${
            lang === 'id'
              ? 'Mahasiswa tingkat akhir Teknik Informatika dengan pengalaman membangun sistem web skala produksi, perkakas geospasial, dan prototipe AI terapan pada hardware. Merancang platform arsip digital untuk staf kedewanan dan mengembangkan sistem diagnostik defisiensi unsur hara daun padi berbasis Computer Vision, Raspberry Pi, dan sasis 3D cetak khusus. Tertarik menciptakan produk rekayasa yang praktis dan berorientasi pengguna melalui kolaborasi teknologi.'
              : 'Final-year Information Technology student with experience developing production web systems, geospatial tools, and applied AI hardware prototypes. Built a digital archive platform used by administrative staff and developed a rice leaf nutrient deficiency detection system combining computer vision, Raspberry Pi, and custom 3D-modeled hardware. Interested in creating practical, human-centered products through software, design, and collaborative problem-solving.'
          }
        </p>
      </div>

      <!-- EDUCATION SECTION -->
      <div class="space-y-2">
        <h2 class="text-xs font-bold text-blue-700 uppercase tracking-widest font-mono border-b border-blue-100 pb-1">
          ${t.resume.eduHeading}
        </h2>
        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <div>
            <div class="text-xs sm:text-sm font-bold text-slate-900">POLITEKNIK NEGERI BANJARMASIN</div>
            <div class="text-xs font-mono text-slate-600">
              ${lang === 'id' ? 'Diploma III Teknik Informatika' : 'Associate Degree in Information Technology'} | <span class="font-semibold text-slate-900">IPK / GPA: 3.83 / 4.00</span>
            </div>
          </div>
          <div class="text-[11px] font-mono text-slate-500 sm:text-right">
            <div>Banjarmasin, Indonesia</div>
            <div>September 2023 – ${lang === 'id' ? 'Agustus' : 'August'} 2026</div>
          </div>
        </div>
      </div>

      <!-- EXPERIENCE SECTION -->
      <div class="space-y-3">
        <h2 class="text-xs font-bold text-blue-700 uppercase tracking-widest font-mono border-b border-blue-100 pb-1">
          ${t.resume.expHeading}
        </h2>
        
        <div>
          <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
            <div>
              <div class="text-xs sm:text-sm font-bold text-slate-900">${lang === 'id' ? 'Full-Stack Developer Magang' : 'Full-Stack Developer Intern'}</div>
              <div class="text-xs font-semibold text-slate-700">${lang === 'id' ? 'Sekretariat DPRD Provinsi Kalimantan Selatan' : 'Secretariat of the South Kalimantan Provincial DPRD'}</div>
            </div>
            <div class="text-[11px] font-mono text-slate-500 sm:text-right">
              <div>Banjarmasin, Indonesia</div>
              <div>September 2025 – ${lang === 'id' ? 'Januari' : 'January'} 2026</div>
            </div>
          </div>

          <ul class="space-y-1.5 text-xs text-slate-700 list-disc list-outside pl-4 marker:text-blue-600 leading-relaxed">
            <li>${lang === 'id' ? 'Mengidentifikasi inefisiensi pada alur surat menyurat fisik dan mengusulkan platform arsip digital untuk mempercepat pencarian data dan cadangan operasional.' : "Identified inefficiencies in the office's manual correspondence workflow and proposed a digital archive system for faster record retrieval and operational backup."}</li>
            <li>${lang === 'id' ? 'Mengembangkan dan menerapkan aplikasi berbasis Next.js 15 dan TypeScript untuk tata kelola surat masuk, surat keluar, disposisi, buku tamu, dan ekspor data.' : 'Developed and deployed a Next.js 15 and TypeScript application for incoming letters, outgoing letters, dispositions, guest records, document uploads, and data export.'}</li>
            <li>${lang === 'id' ? 'Merancang database PostgreSQL dengan sistem autentikasi, hak akses berbasis peran (RBAC), jejak audit log mutasi, dan validasi formulir ketat.' : 'Designed a PostgreSQL database and implemented authentication, role-based access, audit trails, input validation, and protected application routes.'}</li>
            <li>${lang === 'id' ? 'Melakukan iterasi bersama staf tata usaha agar skema sistem selaras dengan buku register fisik; aplikasi diadopsi resmi oleh Bagian Tata Usaha.' : 'Iterated on the product with administrative staff, aligning fields and workflows with the existing physical record book; the system was adopted by the Administration division.'}</li>
          </ul>
        </div>
      </div>

      <!-- SELECTED PROJECTS -->
      <div class="space-y-3">
        <h2 class="text-xs font-bold text-blue-700 uppercase tracking-widest font-mono border-b border-blue-100 pb-1">
          ${t.resume.projHeading}
        </h2>

        <!-- Project 1 -->
        <div>
          <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
            <div>
              <div class="text-xs sm:text-sm font-bold text-slate-900">${lang === 'id' ? 'Sistem Deteksi Defisiensi Unsur Hara Daun Padi' : 'Rice Leaf Nutrient Deficiency Detection System'}</div>
              <div class="text-xs font-mono text-slate-600">${lang === 'id' ? 'Tugas Akhir | Proyek Tim — AI, Backend & Hardware' : 'Final Project | Team Project — AI, Backend & Hardware'}</div>
            </div>
            <div class="text-[11px] font-mono text-slate-500 sm:text-right">
              <div>Politeknik Negeri Banjarmasin</div>
              <div>${lang === 'id' ? 'Februari 2026 – Juli 2026' : 'February 2026 – July 2026'}</div>
            </div>
          </div>

          <ul class="space-y-1.5 text-xs text-slate-700 list-disc list-outside pl-4 marker:text-blue-600 leading-relaxed">
            <li>${lang === 'id' ? 'Membangun prototipe end-to-end penangkap citra daun padi dan klasifikasi kekurangan unsur hara menggunakan YOLOv11n-seg, CNN, OpenCV, dan Raspberry Pi.' : 'Built an end-to-end prototype that captures rice leaf images and classifies nutrient deficiency using YOLOv11n-seg, a CNN model, OpenCV, and Raspberry Pi.'}</li>
            <li>${lang === 'id' ? 'Mengumpulkan dan mengkurasi dataset foto lapangan, melatih model segmentasi dan klasifikasi, serta mengintegrasikan inferensi edge dengan aplikasi perangkat.' : 'Collected and curated image data, trained the segmentation and classification pipeline, and integrated inference with the device application and backend service.'}</li>
            <li>${lang === 'id' ? 'Merancang sasis 3D modeling kustom untuk Raspberry Pi, webcam makro, dan modul daya, lalu merakit perangkat lapangan portabel.' : 'Designed a custom 3D enclosure for the Raspberry Pi, webcam, and power bank, then assembled a portable prototype for field testing.'}</li>
            <li>${lang === 'id' ? 'Memadukan optimasi model, kondisi pencahayaan riil di sawah, rancangan fisik, dan alur kerja pengguna ke dalam satu sistem yang berfungsi utuh.' : 'Learned to connect model performance, lighting and image-capture constraints, hardware design, and user workflow into a single working system.'}</li>
          </ul>
        </div>

        <!-- Project 2 -->
        <div class="pt-2">
          <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
            <div>
              <div class="text-xs sm:text-sm font-bold text-slate-900">${lang === 'id' ? 'Sistem Informasi Geospasial KKPR' : 'KKPR Geospatial Information System'}</div>
              <div class="text-xs font-mono text-slate-600">${lang === 'id' ? 'Project-Based Learning | Proyek Tim — Backend Developer' : 'Project-Based Learning | Team Project — Backend Developer'}</div>
            </div>
            <div class="text-[11px] font-mono text-slate-500 sm:text-right">
              <div>Politeknik Negeri Banjarmasin</div>
              <div>${lang === 'id' ? 'Februari 2025 – Juli 2025' : 'February 2025 – July 2025'}</div>
            </div>
          </div>

          <ul class="space-y-1.5 text-xs text-slate-700 list-disc list-outside pl-4 marker:text-blue-600 leading-relaxed">
            <li>${lang === 'id' ? 'Mengembangkan REST API Laravel untuk pengelolaan data kesesuaian kegiatan pemanfaatan ruang (KKPR), mencakup operasi CRUD, validasi, dan penanganan galat.' : 'Developed a Laravel REST API for managing spatial planning and land-use suitability records, including CRUD operations, validation, access control, and error handling.'}</li>
            <li>${lang === 'id' ? 'Merancang basis data relasional dan fitur impor file CSV skala besar untuk pemrosesan koordinat titik usaha pemohon.' : 'Designed and normalized the relational database and created CSV import functionality for processing large sets of business-location records.'}</li>
            <li>${lang === 'id' ? 'Menyediakan endpoint koordinat spasial untuk peta interaktif Leaflet, filter wilayah, dan detail permohonan dengan dokumentasi API lengkap.' : 'Provided endpoints for a Leaflet-based map, location markers, filters, and record details, while documenting the API for frontend integration.'}</li>
          </ul>
        </div>

      </div>

      <!-- ACTIVITIES -->
      <div class="space-y-2 pt-2">
        <h2 class="text-xs font-bold text-blue-700 uppercase tracking-widest font-mono border-b border-blue-100 pb-1">
          ${t.resume.actHeading}
        </h2>
        <div>
          <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
            <div>
              <div class="text-xs sm:text-sm font-bold text-slate-900">${lang === 'id' ? 'Peserta GenAI Pre-Hackathon' : 'GenAI Pre-Hackathon Participant'}</div>
              <div class="text-xs font-mono text-slate-600">Alibaba Cloud</div>
            </div>
            <div class="text-[11px] font-mono text-slate-500 sm:text-right">
              <div>Indonesia</div>
              <div>${lang === 'id' ? 'April 2025 – Mei 2025' : 'April 2025 – May 2025'}</div>
            </div>
          </div>
          <ul class="space-y-1.5 text-xs text-slate-700 list-disc list-outside pl-4 marker:text-blue-600 leading-relaxed">
            <li>${lang === 'id' ? 'Menyelesaikan sesi pelatihan cloud computing, Generative AI, database cloud, dan arsitektur aplikasi modern.' : 'Completed training sessions covering cloud computing, generative AI, cloud databases, and modern application architecture.'}</li>
            <li>${lang === 'id' ? 'Berkolaborasi dengan peserta lain dalam merancang konsep solusi AI dan mengevaluasi kelayakan teknis di bawah batas waktu sprint.' : 'Collaborated with other participants to analyze use cases, shape solution concepts, and evaluate their technical requirements under time constraints.'}</li>
          </ul>
        </div>
      </div>

      <!-- CERTIFICATIONS & ACHIEVEMENTS -->
      <div class="space-y-2 pt-2">
        <h2 class="text-xs font-bold text-blue-700 uppercase tracking-widest font-mono border-b border-blue-100 pb-1">
          ${t.resume.certHeading}
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div class="font-bold text-slate-900">Junior Cyber Security</div>
            <div class="text-[11px] font-mono text-slate-600">BNSP / VSGA Kominfo (2024)</div>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div class="font-bold text-slate-900">Artificial Intelligence</div>
            <div class="text-[11px] font-mono text-slate-600">Talent Scouting Academy / Kominfo (2024)</div>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div class="font-bold text-slate-900">TOEIC Official Score: 920</div>
            <div class="text-[11px] font-mono text-slate-600">ETS — Professional Working English (2024)</div>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div class="font-bold text-slate-900">${lang === 'id' ? 'Penghargaan Backend Programmer' : 'Backend Programmer Recognition'}</div>
            <div class="text-[11px] font-mono text-slate-600">Project-Based Learning Program (2025)</div>
          </div>
        </div>
      </div>

      <!-- SKILLS MATRIX -->
      <div class="space-y-2 pt-2">
        <h2 class="text-xs font-bold text-blue-700 uppercase tracking-widest font-mono border-b border-blue-100 pb-1">
          ${t.resume.skillsHeading}
        </h2>
        <div class="space-y-1.5 text-xs">
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span class="font-bold text-slate-900 font-mono w-44 shrink-0">${lang === 'id' ? 'Rekayasa Perangkat Lunak:' : 'Software Development:'}</span>
            <span class="text-slate-700">TypeScript, JavaScript, Python, PHP, Next.js, Laravel, REST APIs</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span class="font-bold text-slate-900 font-mono w-44 shrink-0">${lang === 'id' ? 'Data & Infrastruktur:' : 'Data & Infrastructure:'}</span>
            <span class="text-slate-700">PostgreSQL, Prisma ORM, Linux, Vercel, Neon DB, Supabase, Git</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span class="font-bold text-slate-900 font-mono w-44 shrink-0">AI &amp; Computer Vision:</span>
            <span class="text-slate-700">YOLOv11, CNN, OpenCV, ONNX Runtime, integrasi model &amp; inferensi</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span class="font-bold text-slate-900 font-mono w-44 shrink-0">${lang === 'id' ? 'Hardware & Desain Sasis:' : 'Hardware & Design:'}</span>
            <span class="text-slate-700">Raspberry Pi, 3D CAD modeling (Fusion 360), prototyping, 3D printing</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span class="font-bold text-slate-900 font-mono w-44 shrink-0">${lang === 'id' ? 'Bahasa:' : 'Languages:'}</span>
            <span class="text-slate-700">Bahasa Indonesia (Native), English (Professional Working Proficiency — TOEIC 920)</span>
          </div>
        </div>
      </div>
    `;
  }

  public open() {
    if (!this.modal) return;
    this.onOpenCallback?.();
    this.modal.classList.remove('pointer-events-none', 'opacity-0');
    this.modal.classList.add('opacity-100');
    const box = this.modal.firstElementChild as HTMLElement;
    if (box) {
      box.classList.remove('scale-95');
      box.classList.add('scale-100');
    }
  }

  public close() {
    if (!this.modal) return;
    this.modal.classList.add('pointer-events-none', 'opacity-0');
    this.modal.classList.remove('opacity-100');
    const box = this.modal.firstElementChild as HTMLElement;
    if (box) {
      box.classList.add('scale-95');
      box.classList.remove('scale-100');
    }
    this.onCloseCallback?.();
  }

  private bindTriggers() {
    document.querySelectorAll('.open-resume-trigger').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.open();
      });
    });
  }
}

// Lightweight toast feedback helper
export function showToast(message: string) {
  const existing = document.getElementById('app-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'app-toast';
  toast.className = 'fixed bottom-8 right-8 z-[3000] px-4 py-2.5 rounded-xl bg-slate-900 text-white font-mono text-xs font-semibold shadow-2xl flex items-center gap-2 border border-slate-700 transform translate-y-4 opacity-0 transition-all duration-300';
  toast.innerHTML = `
    <svg class="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  }, 20);

  setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}
