// Embed mode: one focused screen for reciting a Klassi assignment inside an iframe.
// URL: ?embed=1&surah=1-114&from=N&to=N&assignment=ID&lang=ar|en[&rubric=<base64url JSON>]
// No student data is asked for or stored. All settings come from the URL; the parent page can only acknowledge.
(function () {
  const C = window.RAFIQ_CONFIG;
  const TX = {
    ar: { errTitle: 'رابط الواجب غير صحيح', eSurah: 'رقم السورة يجب أن يكون من ١ إلى ١١٤.', eVerse: 'أرقام الآيات يجب أن تكون بين ١ و{n} في هذه السورة.',
      eOrder: 'آية البداية يجب ألا تكون بعد آية النهاية.', eMax: 'الحد الأقصى للواجب الواحد {m} آية، والمطلوب {k} آية.', ask: 'تواصل مع معلمك ليرسل الواجب مرة أخرى.', title: 'تسميع الواجب' },
    en: { errTitle: 'This assignment link is not valid', eSurah: 'The surah number must be from 1 to 114.', eVerse: 'Verse numbers must be between 1 and {n} in this surah.',
      eOrder: 'The first verse cannot come after the last verse.', eMax: 'An assignment can have at most {m} verses; this one has {k}.', ask: 'Ask your teacher to send the assignment again.', title: 'Recitation assignment' }
  };
  const inFrame = window.parent !== window;
  // Results go to Klassi only (KLASSI_ORIGIN, never "*"). The one exception is a parent page from this same site,
  // which can only be Rafiq's own test-embed.html (reading parent.location throws for any other site).
  const sameSiteParent = (() => { try { return inFrame && window.parent.location.origin === location.origin; } catch (e) { return false; } })();
  const ORIGINS = [C.KLASSI_ORIGIN].concat(sameSiteParent ? [location.origin] : []);
  function post(msg) {
    if (!inFrame || C.MOVED) return; // on the old address nothing is sent: the page is going to the new one
    for (const o of ORIGINS) { try { window.parent.postMessage(msg, o); } catch (e) {} }
  }
  const int = v => (/^\d{1,4}$/.test(v || '') ? +v : NaN);
  function validate(Q, qs) {
    const s = int(qs.get('surah')), a = int(qs.get('from')), b = int(qs.get('to'));
    if (!(s >= 1 && s <= 114)) return { err: ['eSurah', {}] };
    const n = Q[s - 1].v.length;
    if (!(a >= 1 && a <= n && b >= 1 && b <= n)) return { err: ['eVerse', { n }] };
    if (a > b) return { err: ['eOrder', {}] };
    if (b - a + 1 > C.MAX_VERSES) return { err: ['eMax', { m: C.MAX_VERSES, k: b - a + 1 }] };
    return { s, a, b };
  }

  async function start(R) {
    const qs = new URLSearchParams(location.search);
    const lang = R.P.lang === 'en' ? 'en' : 'ar', T = TX[lang];
    const tx = (k, o = {}) => T[k].replace(/\{(\w+)\}/g, (_, x) => R.num(o[x]));
    const assignment = (qs.get('assignment') || '').slice(0, 200); // kept in memory only, returned with the result
    const view = document.getElementById('view');
    // mode: task (graded, needs an assignment), practice (free, nothing sent), class (teacher shows it on the board)
    const mode = ['task', 'practice', 'class'].includes(qs.get('mode')) ? qs.get('mode') : (assignment ? 'task' : 'practice');
    if (mode === 'practice') {
      // the full app, without embed: memorize, review, record and check; progress stays on this device, nothing is sent to Klassi
      const s = +qs.get('surah'), a = +qs.get('from'), b = +qs.get('to');
      const keep = new URLSearchParams({ practice: '1' }); ['lang', 'reciter'].forEach(k => qs.get(k) && keep.set(k, qs.get(k)));
      const ok = !validate(R.Q, qs).err;
      location.replace(`./?${keep}#${ok ? `mem-${s}-${a}-${b}` : 'mem'}`);
      return;
    }
    if (mode === 'class') {
      await loadScript('class.js');
      window.RafiqClass.start(R, qs, { post, ORIGINS, validate });
      return;
    }
    document.title = T.title;
    const v = validate(R.Q, qs);
    if (v.err) {
      view.innerHTML = `<div class="rc rc-err"><h1>${T.errTitle}</h1><p>${tx(v.err[0], v.err[1])}</p><p>${T.ask}</p></div>`;
      return;
    }
    const rubric = window.RafiqTajweed.parseRubric(qs.get('rubric') || '');
    if (rubric.proctor) await loadScript('proctor.js');

    // acknowledgements from Klassi
    let pending = null;
    addEventListener('message', e => {
      if (!ORIGINS.includes(e.origin) || e.source !== window.parent) return;
      const m = e.data;
      if (m && m.type === 'klassi-ack' && (m.v === 1 || m.v === undefined) && m.assignment === assignment && pending) { pending(m.ok === true ? 'acked' : 'timeout'); pending = null; }
      // nothing else from the parent page is accepted
    });
    await window.RafiqRecite.mount(view, {
      R, s: v.s, a: v.a, b: v.b, rubric, lang, assignment,
      lessonLink: null, // nothing in the assignment screen leads elsewhere
      onSubmit: (res, blob) => new Promise(ok => {
        if (!inFrame) { ok('timeout'); return; }
        if (blob.size > 8 * 1024 * 1024) res.reasons = [...res.reasons, 'audio_too_large'];
        const t = setTimeout(() => { pending = null; ok('timeout'); }, C.ACK_TIMEOUT_MS);
        pending = st => { clearTimeout(t); ok(st); };
        post({ ...res, audio: blob.size <= 8 * 1024 * 1024 ? blob : null });
      }),
      onCancel: () => post({ type: 'rafiq-cancel', v: 1, assignment })
    });
    post({ type: 'rafiq-ready', v: 1, mode: 'task', assignment });
  }
  function loadScript(src) {
    return new Promise((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.body.append(s); });
  }
  window.RafiqEmbed = { start, validate, loadScript };
})();
