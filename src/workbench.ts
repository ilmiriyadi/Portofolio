import { PROJECTS, Project } from './data';
import { i18n } from './i18n';

export class ProjectWorkbench {
  private container: HTMLElement;
  private currentProjectId: string = 'dprd-archive';
  private unsubscribe?: () => void;

  constructor(container: HTMLElement) {
    this.container = container;
    this.init();
  }

  private init() {
    this.render();
    this.unsubscribe = i18n.subscribe(() => {
      this.render();
    });
  }

  public destroy() {
    this.unsubscribe?.();
  }

  public setProject(id: string) {
    if (this.currentProjectId !== id) {
      this.currentProjectId = id;
      this.render();
    }
  }

  private render() {
    const lang = i18n.getLang();
    const t = i18n.t();
    const project = PROJECTS.find((p) => p.id === this.currentProjectId) || PROJECTS[0];

    this.container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <!-- Left: Project Selector List (Sticky & Tactile) -->
        <div class="lg:col-span-4 space-y-2">
          <div class="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold px-2 mb-2 flex items-center justify-between">
            <span>${lang === 'id' ? 'Karya Pilihan' : 'Selected Projects'}</span>
            <span class="text-slate-400">${PROJECTS.length} ${lang === 'id' ? 'Studi Kasus' : 'Case Studies'}</span>
          </div>

          <div class="space-y-1.5" role="tablist">
            ${PROJECTS.map((p) => {
              const isSelected = p.id === project.id;
              return `
                <button 
                  role="tab"
                  aria-selected="${isSelected}"
                  class="project-tab-btn w-full text-left p-3.5 rounded-xl border transition-all relative ${
                    isSelected
                      ? 'bg-white border-blue-400 shadow-md shadow-blue-500/5 ring-1 ring-blue-500/20'
                      : 'bg-slate-50/80 border-slate-200/90 hover:bg-white hover:border-slate-300 text-slate-600'
                  }" 
                  data-project-id="${p.id}"
                >
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-mono px-2 py-0.5 rounded border ${p.badgeColor} font-medium">
                      ${p.badge[lang]}
                    </span>
                    <span class="text-[11px] font-mono text-slate-400">${p.timeline[lang].split(' – ')[0]}</span>
                  </div>

                  <div class="text-sm font-semibold text-slate-900 mt-2 font-display">
                    ${p.title[lang]}
                  </div>

                  <div class="text-xs text-slate-500 line-clamp-1 mt-0.5">
                    ${p.summary[lang]}
                  </div>

                  ${
                    isSelected
                      ? `<div class="absolute left-0 top-3 bottom-3 w-1 bg-blue-600 rounded-r"></div>`
                      : ''
                  }
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Right: Active Project Deep Dive & Interactive Specimen Panel -->
        <div class="lg:col-span-8 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-8 shadow-sm relative overflow-hidden">
          
          <!-- Header Area -->
          <div class="space-y-3 border-b border-slate-100 pb-6">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-mono px-2.5 py-1 rounded-md border ${project.badgeColor} font-medium">
                ${project.badge[lang]}
              </span>
              <div class="text-xs font-mono text-slate-500">
                <span>${lang === 'id' ? 'Peran: ' : 'Role: '}</span><strong class="text-slate-800 font-semibold">${project.role[lang]}</strong>
                <span class="text-slate-300 mx-1">•</span>
                <span class="text-slate-500">${project.context[lang]}</span>
              </div>
            </div>

            <h3 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
              ${project.title[lang]}
            </h3>

            <p class="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              ${project.summary[lang]}
            </p>

            <!-- Tech Stack Badges -->
            <div class="flex flex-wrap gap-1.5 pt-2">
              ${project.stack
                .map(
                  (s) => `
                <span class="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-mono text-xs font-medium border border-slate-200">
                  ${s}
                </span>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Problem vs Solution Comparison Card -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
              <div class="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                <span class="w-2 h-2 rounded-full bg-rose-500"></span>
                <span>${t.projects.problemTitle}</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                ${project.problem[lang]}
              </p>
            </div>

            <div class="p-4 sm:p-5 rounded-xl bg-blue-50/50 border border-blue-100 space-y-2">
              <div class="flex items-center gap-2 text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
                <span class="w-2 h-2 rounded-full bg-blue-600"></span>
                <span>${t.projects.solutionTitle}</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                ${project.solution[lang]}
              </p>
            </div>
          </div>

          <!-- Key Metrics Grid -->
          <div class="space-y-3">
            <div class="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
              ${t.projects.metricsTitle}
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${project.metrics
                .map(
                  (m) => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div class="text-lg sm:text-xl font-bold font-mono text-slate-900">${m.value}</div>
                  <div class="text-xs font-semibold text-slate-800 mt-0.5">${m.label[lang]}</div>
                  <div class="text-[10px] font-mono text-slate-500 mt-1 leading-tight">${m.hint[lang]}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Architecture Execution Steps -->
          <div class="space-y-3">
            <div class="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
              ${t.projects.architectureTitle}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${project.architecture
                .map(
                  (arch) => `
                <div class="p-4 rounded-xl bg-white border border-slate-200/90 shadow-xs space-y-1.5 hover:border-slate-300 transition-colors">
                  <div class="flex items-center gap-2">
                    <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10px] font-bold border border-slate-200">
                      ${arch.step}
                    </span>
                    <span class="text-xs font-bold text-slate-900 font-display">${arch.title[lang]}</span>
                  </div>
                  <p class="text-xs text-slate-600 leading-relaxed font-normal">${arch.detail[lang]}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Real Prototype Images (If Available) -->
          ${
            project.images && project.images.length > 0
              ? `
            <div class="space-y-3">
              <div class="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                ${lang === 'id' ? 'DOKUMENTASI PRODUKSI & PERANGKAT KERAS' : 'PRODUCTION & PROTOTYPE EVIDENCE'}
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${project.images
                  .map(
                    (img) => `
                  <div class="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 group">
                    <div class="aspect-video relative overflow-hidden bg-slate-100">
                      <img 
                        src="${img.url}" 
                        alt="${img.alt}" 
                        loading="lazy"
                        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                    <div class="p-3 bg-white border-t border-slate-100">
                      <div class="text-xs font-mono text-slate-600 leading-snug font-medium">
                        ${img.caption[lang]}
                      </div>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          <!-- Interactive Simulator Specimen Console -->
          <div class="p-5 rounded-2xl bg-slate-900 text-white space-y-4 shadow-xl border border-slate-800">
            <div class="flex items-center justify-between border-b border-slate-800 pb-3">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span class="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
                  ${t.projects.interactiveSpecimen}: ${project.interactiveKind.toUpperCase()} SIMULATOR
                </span>
              </div>
              <span class="font-mono text-[10px] text-slate-400">Deterministic Edge Specimen</span>
            </div>

            <!-- Specimen interactive output viewport -->
            <div id="specimen-output" class="min-h-[120px] font-mono text-xs p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 space-y-2">
              ${this.getInitialSpecimenContent(project.interactiveKind, lang)}
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button 
                id="run-sim-btn"
                class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>${t.projects.runSimulation}</span>
              </button>

              ${
                project.externalUrl && project.externalLabel
                  ? `
                <a 
                  href="${project.externalUrl}" 
                  target="_blank" 
                  rel="noreferrer"
                  class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <span>${project.externalLabel[lang]}</span>
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                </a>
              `
                  : ''
              }
            </div>
          </div>

        </div>

      </div>
    `;

    this.bindEvents();
  }

  private getInitialSpecimenContent(kind: Project['interactiveKind'], lang: 'en' | 'id'): string {
    switch (kind) {
      case 'dprd':
        return `
          <div class="text-slate-400">// ${lang === 'id' ? 'Status: Siap menerima surat baru' : 'Status: Ready to ingest new correspondence'}</div>
          <div class="text-blue-400">[INCOMING_DOC] Id: DOC-2025-0984 | Type: Citizen Petition (Aspirasi)</div>
          <div class="text-slate-500">${lang === 'id' ? 'Klik tombol di bawah untuk menyimulasikan alur verifikasi & disposisi komisi.' : 'Click button below to simulate RBAC verification & commission disposition.'}</div>
        `;
      case 'rice':
        return `
          <div class="text-slate-400">// ${lang === 'id' ? 'V4L2 Kamera: 1080p Macro Ready' : 'V4L2 Camera: 1080p Macro Ready'}</div>
          <div class="text-emerald-400">[YOLOv11n-seg] Leaf segmentation mask: Ready</div>
          <div class="text-slate-500">${lang === 'id' ? 'Klik tombol di bawah untuk menyimulasikan inferensi offline defisiensi N-P-K.' : 'Click button below to execute edge inference on sampled rice leaf ROI.'}</div>
        `;
      case 'kkpr':
        return `
          <div class="text-slate-400">// ${lang === 'id' ? 'MySQL Spatial: Indeks R-Tree aktif' : 'MySQL Spatial: R-Tree spatial indexing enabled'}</div>
          <div class="text-amber-400">[WKT_PARSER] Batch ingestion ready: 1,420 polygons loaded</div>
          <div class="text-slate-500">${lang === 'id' ? 'Klik tombol di bawah untuk menyimulasikan validasi poligon koordinat spasial.' : 'Click button below to run topology validation and GeoJSON rendering.'}</div>
        `;
      case 'facecheck':
        return `
          <div class="text-slate-400">// ${lang === 'id' ? 'WebGL Shader: 128D Embedding Pipeline Siap' : 'WebGL Shader: 128D Embedding Pipeline Ready'}</div>
          <div class="text-violet-400">[Human.js] Liveness check: BLINK_DETECTED</div>
          <div class="text-slate-500">${lang === 'id' ? 'Klik tombol di bawah untuk menyimulasikan verifikasi absensi biometrik lokal.' : 'Click button below to compute vector cosine distance on-device.'}</div>
        `;
      case 'poline':
        return `
          <div class="text-slate-400">// ${lang === 'id' ? 'Cloudflare Workers: Edge Point Global Aktif' : 'Cloudflare Workers: Global Edge Point Online'}</div>
          <div class="text-sky-400">[D1_SQL] Dialogue context hydrated | Tools: [WebSearch, Calendar, Gmail]</div>
          <div class="text-slate-500">${lang === 'id' ? 'Klik tombol di bawah untuk menyimulasikan pemanggilan tool otomatis.' : 'Click button below to simulate multi-modal agent tool calling loop.'}</div>
        `;
    }
  }

  private bindEvents() {
    this.container.querySelectorAll('.project-tab-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const id = (e.currentTarget as HTMLElement).getAttribute('data-project-id');
        if (id) this.setProject(id);
      });
    });

    const simBtn = this.container.querySelector('#run-sim-btn');
    simBtn?.addEventListener('click', () => {
      this.runSimulation();
    });
  }

  private runSimulation() {
    const output = this.container.querySelector('#specimen-output');
    if (!output) return;

    const project = PROJECTS.find((p) => p.id === this.currentProjectId) || PROJECTS[0];
    const lang = i18n.getLang();
    output.innerHTML = `<div class="text-blue-400 animate-pulse font-mono">> ${lang === 'id' ? 'Mengeksekusi spesimen simulasi...' : 'Executing specimen pipeline simulation...'}</div>`;

    setTimeout(() => {
      switch (project.interactiveKind) {
        case 'dprd':
          output.innerHTML = `
            <div class="text-emerald-400 font-bold font-mono">✓ [VERIFIED_RBAC] Access Clearance: Level 2 (Legislative Specialist)</div>
            <div class="text-slate-300 font-mono">→ Disposition Machine: Routed to Commission III (Infrastructure)</div>
            <div class="text-slate-400 text-[11px] font-mono">→ Audit Trail Logged: SHA-256 state transition recorded with immutable timestamp.</div>
          `;
          break;
        case 'rice':
          output.innerHTML = `
            <div class="text-emerald-400 font-bold font-mono">✓ [EDGE_INFERENCE_DONE] Latency: 184ms on Raspberry Pi 4</div>
            <div class="text-amber-300 font-mono">→ Diagnosis: Nitrogen (N) Deficiency (Confidence: 94.2%)</div>
            <div class="text-slate-300 text-[11px] font-mono">→ Remedy: Recommended Urea top-dressing at 50kg/ha within 48h.</div>
          `;
          break;
        case 'kkpr':
          output.innerHTML = `
            <div class="text-emerald-400 font-bold font-mono">✓ [WKT_VALIDATION_PASS] 1,420 Polygon Rows Verified</div>
            <div class="text-slate-300 font-mono">→ Zero Topology Overlaps | Spatial Bounding Box Indexed in MySQL</div>
            <div class="text-slate-400 text-[11px] font-mono">→ Leaflet Layer Rendered: Dynamic GeoJSON dispatched to UI.</div>
          `;
          break;
        case 'facecheck':
          output.innerHTML = `
            <div class="text-violet-400 font-bold font-mono">✓ [VECTOR_COMPUTED] 128D Tensor Cosine Similarity: 0.968</div>
            <div class="text-emerald-400 font-mono">→ Identity Verified: M. Riyadi Ilmi (Match Threshold > 0.85)</div>
            <div class="text-slate-400 text-[11px] font-mono">→ Privacy Guarantee: 0 raw image bytes uploaded. Single daily check-in saved.</div>
          `;
          break;
        case 'poline':
          output.innerHTML = `
            <div class="text-sky-400 font-bold font-mono">✓ [EDGE_WORKER_ROUTED] Cloudflare D1 Context Retrieved</div>
            <div class="text-slate-300 font-mono">→ Tool Invoked: Google Calendar API (Found 2 meetings today)</div>
            <div class="text-emerald-400 text-[11px] font-mono">→ Dispatched interactive confirmation card to Telegram chat.</div>
          `;
          break;
      }
    }, 450);
  }
}
