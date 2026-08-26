import { CAPABILITIES } from './data';
import { i18n } from './i18n';

export function initCapabilitiesGrid(container: HTMLElement) {
  const render = () => {
    const lang = i18n.getLang();
    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        ${CAPABILITIES.map((group) => `
          <div class="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between space-y-6">
            <div>
              <div class="text-xs font-mono uppercase tracking-wider text-blue-700 font-bold mb-4 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-blue-600"></span>
                ${group.group[lang]}
              </div>

              <div class="space-y-4">
                ${group.items.map((item) => `
                  <div class="space-y-1">
                    <div class="text-sm font-semibold text-slate-900 font-display flex items-start gap-1.5">
                      <span class="text-blue-600 text-xs mt-0.5">▹</span>
                      <span>${item.name}</span>
                    </div>
                    <div class="text-xs text-slate-600 leading-relaxed font-normal pl-3.5">
                      ${item.desc[lang]}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="pt-4 border-t border-slate-100 text-[11px] font-mono text-slate-500 flex items-center justify-between">
              <span>${lang === 'id' ? 'Terverifikasi di Produksi' : 'Verified in Production'}</span>
              <span class="text-emerald-700 font-medium">● 100% Sound</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  };

  render();
  i18n.subscribe(render);
}
