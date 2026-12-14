// Tajweed rule -> the chapters of the poems (Tuhfat al-Atfal, al-Jazariyyah) that state it.
// Only an index into matn.js: the verses are quoted as they are and nothing is authored here.
window.RafiqRules = (() => {
  const MAP = {
    madda_necessary: [['tuhfah', 'أحكام المد'], ['tuhfah', 'أقسام المد اللازم']], madda_obligatory_mottasel: [['tuhfah', 'أحكام المد']],
    madda_obligatory_monfasel: [['tuhfah', 'أحكام المد']], madda_permissible: [['tuhfah', 'أحكام المد']], madda_normal: [['tuhfah', 'أقسام المد']],
    ghunnah: [['tuhfah', 'الميم والنون المشددتين']], ikhafa: [['tuhfah', 'النون الساكنة والتنوين']], iqlab: [['tuhfah', 'النون الساكنة والتنوين']],
    idgham_ghunnah: [['tuhfah', 'النون الساكنة والتنوين']], idgham_wo_ghunnah: [['tuhfah', 'النون الساكنة والتنوين']],
    ikhafa_shafawi: [['tuhfah', 'الميم الساكنة']], idgham_shafawi: [['tuhfah', 'الميم الساكنة']],
    idgham_mutajanisayn: [['tuhfah', 'المثلين والمتقاربين والمتجانسين']], idgham_mutaqaribayn: [['tuhfah', 'المثلين والمتقاربين والمتجانسين']],
    qalaqah: [['jazariyyah', 'صفات الحروف']], laam_shamsiyah: [['tuhfah', 'لام آل ولام الفعل']], ham_wasl: [['jazariyyah', 'باب همز الوصل']]
  };
  const NAME = { tuhfah: ['تحفة الأطفال (الجمزوري)', 'Tuhfat al-Atfal (al-Jamzuri)'], jazariyyah: ['المقدمة الجزرية (ابن الجزري)', 'al-Muqaddimah al-Jazariyyah (Ibn al-Jazari)'] };
  // [{ m, name:[ar,en], sec:{t, l:[[n, first half, second half]]} }]
  const sections = cls => (MAP[cls] || []).map(([m, t]) => { const sec = ((window.MATN || {})[m] || []).find(x => x.t === t); return sec ? { m, name: NAME[m], sec } : null; }).filter(Boolean);
  // the rule classes used in some tajweed html
  const used = html => { const t = document.createElement('span'), u = new Set(); t.innerHTML = html; t.querySelectorAll('[class^="t-"]').forEach(x => u.add(x.className.slice(2))); return u; };
  return { MAP, sections, used };
})();
