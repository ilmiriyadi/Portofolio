import { ACHIEVEMENTS } from './data';
import { i18n } from './i18n';

export function initAchievementsGrid(container: HTMLElement) {
  const render = () => {
    const lang = i18n.getLang();
    container.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        ${ACHIEVEMENTS.map((ach) => `
          <div class="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between space-y-4 group">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-mono px-2 py-0.5 rounded border ${ach.badgeColor} font-semibold">
                  ${ach.badge[lang]}
                </span>
                <span class="text-xs font-mono text-slate-400 font-bold">${ach.date}</span>
              </div>

              <div>
                <h4 class="text-sm font-bold text-slate-900 font-display group-hover:text-blue-600 transition-colors">
                  ${ach.title[lang]}
                </h4>
                <div class="text-[11px] font-mono text-slate-500 mt-0.5">
                  ${ach.issuer}
                </div>
              </div>

              <p class="text-xs text-slate-600 leading-relaxed font-normal">
                ${ach.summary[lang]}
              </p>
            </div>

            <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono">
              <span class="text-blue-700 font-medium">${ach.scoreOrId || (lang === 'id' ? 'Catatan Terverifikasi' : 'Verified Record')}</span>
              <span class="text-emerald-600 font-bold">✓ ${lang === 'id' ? 'Aktif' : 'Active'}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  };

  render();
  i18n.subscribe(render);
}
