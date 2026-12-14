// Linking the normal app with a student's Klassi account.
// Klassi opens  https://…/rafiq-alhifz/#klassi=<token>  ; the token is kept on this device only (localStorage "rafiq-klassi")
// and is sent to KLASSI_URL only. It is never used in embed mode.
(() => {
  const C = window.RAFIQ_CONFIG || {};
  const KEY = 'rafiq-klassi';
  const EMBED = new URLSearchParams(location.search).get('embed') === '1';
  const TX = {
    ar: {
      linked: '✓ مربوط بكلاسي', unlink: 'فك الربط', unlinkQ: 'فك الربط مع كلاسي على هذا الجهاز؟',
      tasks: '📚 واجباتي من المعلم', loading: 'جارٍ تحميل الواجبات…', none: 'لا توجد واجبات الآن.',
      expired: 'الربط انتهى، افتح رفيق الحفظ من صفحتك في كلاسي مرة أخرى',
      offline: 'تعذّر الاتصال بكلاسي. تأكد من الإنترنت ثم حاول مرة أخرى.', retry: 'إعادة المحاولة',
      due: 'التسليم', late: 'متأخر', teacher: 'المعلم', st: { new: 'جديد', sent: 'أُرسل', done: 'تم التصحيح' },
      back: 'واجباتي', notFound: 'لم أجد هذا الواجب. ارجع لقائمة الواجبات.', bad: 'بيانات هذا الواجب غير صحيحة، تواصل مع معلمك.',
      queued: 'تسجيلات في انتظار الإنترنت: {n}', sentQueued: '✓ أُرسل تسجيل كان في الانتظار', noKey: 'إعداد كلاسي ناقص: ضع KLASSI_KEY في config.js', noStorage: 'تسجيل الصوت غير مفعّل في اشتراك مدرستك أو المساحة ممتلئة. أخبر معلمك.', rateLimit: 'أرسلت تسميعات كثيرة، حاول بعد ساعة', wrongTask: 'هذا التسميع ليس لهذا الواجب', mock: 'وضع تجريبي (MOCK): هذه واجبات وهمية ولا يُرسل شيء.'
    },
    en: {
      linked: '✓ Linked with Klassi', unlink: 'Unlink', unlinkQ: 'Unlink Klassi on this device?',
      tasks: '📚 My assignments', loading: 'Loading assignments…', none: 'No assignments right now.',
      expired: 'The link has expired. Open Rafiq al-Hifz again from your Klassi page.',
      offline: 'Could not reach Klassi. Check the internet and try again.', retry: 'Try again',
      due: 'Due', late: 'Late', teacher: 'Teacher', st: { new: 'New', sent: 'Sent', done: 'Marked' },
      back: 'My assignments', notFound: 'Assignment not found. Go back to the list.', bad: 'This assignment has invalid data. Please contact your teacher.',
      queued: 'Recordings waiting for internet: {n}', sentQueued: '✓ A waiting recording was sent', noKey: 'Klassi setup missing: put KLASSI_KEY in config.js', noStorage: 'Voice recording is not enabled in your school’s plan, or the storage is full. Tell your teacher.', rateLimit: 'You sent many recitations. Try again in an hour.', wrongTask: 'This recitation is not for this assignment.', mock: 'Test mode (MOCK): sample assignments, nothing is sent.'
    }
  };
  let R = null, tasks = null;
  const T = () => TX[R && R.P.lang === 'en' ? 'en' : 'ar'];
  const token = () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  const keyOk = () => C.MOCK || (C.KLASSI_KEY && !/PUT_YOUR_KEY/.test(C.KLASSI_KEY));
  const headers = extra => ({ apikey: C.KLASSI_KEY, Authorization: 'Bearer ' + C.KLASSI_KEY, ...extra });
  class Expired extends Error {}
  // Klassi refused for a reason that a retry will not fix: shown to the student, not queued again
  class Refused extends Error { constructor(key) { super(key); this.key = key; } }
  async function errBody(r) { try { const t = await r.text(); return t ? JSON.parse(t) : {}; } catch (e) { return {}; } }
  function classify(status, body, isUpload) {
    const code = String(body.code || body.statusCode || ''), msg = `${body.message || ''} ${body.error || ''} ${body.details || ''} ${body.hint || ''}`.toLowerCase();
    if (/rate_limit/.test(msg)) return new Refused('rateLimit');
    if (/wrong_ayahs|bad_task/.test(msg)) return new Refused('wrongTask');
    if (status === 401 || code === '42501' || code === 'PGRST301' || (!isUpload && /invalid token|jwt/.test(msg))) return new Expired();
    if (isUpload && (status === 403 || code === '403' || /row-level security|row level security|unauthorized|quota|exceeded|too large/.test(msg))) return new Refused('noStorage');
    return null;
  }

  // Read #klassi=<token> before the router runs, then remove it from the address bar and history.
  function init(api) {
    if (EMBED || C.MOVED) return; // on the old address: no call to Klassi (the page is going to the new one)
    R = api;
    const m = location.hash.match(/^#klassi=([A-Za-z0-9._~-]{8,400})$/);
    if (m) {
      try { localStorage.setItem(KEY, m[1]); } catch (e) {}
      history.replaceState(null, '', location.pathname + location.search + '#home');
    }
    if (token()) { addEventListener('online', flush); setTimeout(flush, 3000); setInterval(flush, 60000); }
  }

  async function rpc(name, body) {
    if (C.MOVED) throw new Error('moved');
    const r = await fetch(`${C.KLASSI_URL}/rest/v1/rpc/${name}`, { method: 'POST', headers: headers({ 'Content-Type': 'application/json' }), body: JSON.stringify(body) });
    if (!r.ok) { const e = classify(r.status, await errBody(r), false); throw e || new Error('http ' + r.status); }
    const txt = await r.text();
    return txt ? JSON.parse(txt) : null;
  }

  const MOCK_TASKS = () => {
    const d = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
    return [
      { id: 'mock-1', surah: 112, from: 1, to: 4, title: 'تسميع سورة الإخلاص', due: d(-1), teacher: 'أ. أحمد', status: 'new', score: null, out_of: 10,
        rubric: { v: 1, out_of: 10, weights: { hifz: 70, tajweed: 30 }, rules: ['qalqalah', 'madd_tabii'], pass: 6 } },
      { id: 'mock-2', surah: 1, from: 1, to: 7, title: 'الفاتحة مع التجويد', due: d(3), teacher: 'أ. أحمد', status: 'done', score: 9.5, out_of: 10,
        rubric: { v: 1, out_of: 10, weights: { hifz: 100, tajweed: 0 }, rules: [] } }
    ];
  };
  async function loadTasks() {
    if (C.MOCK) return (tasks = MOCK_TASKS());
    if (!token()) throw new Expired();
    const list = await rpc('rafiq_tasks', { p_token: token() });
    if (!Array.isArray(list)) throw new Error('bad response');
    return (tasks = list);
  }

  const today = () => new Date().toISOString().slice(0, 10);
  const isLate = t => t.due && t.status === 'new' && String(t.due).slice(0, 10) < today();
  function sorted(list) { return [...list].sort((x, y) => String(x.due || '9999').localeCompare(String(y.due || '9999'))); }
  function validTask(t) {
    const Q = R.Q, s = +t.surah, a = +t.from, b = +t.to;
    if (!(s >= 1 && s <= 114)) return null;
    const n = Q[s - 1].v.length;
    if (!(a >= 1 && b >= a && b <= n && b - a + 1 <= (C.MAX_VERSES || 40))) return null;
    return { s, a, b };
  }
  function taskCard(t) {
    const tx = T(), late = isLate(t);
    const range = `${R.sname(t.surah)} ${R.num(t.from)}${t.to > t.from ? '–' + R.num(t.to) : ''}`;
    const st = tx.st[t.status] || t.status || '';
    const done = t.status === 'done';
    const score = t.score != null && t.score !== '' ? ` · ${R.num(t.score)} / ${R.num(t.out_of || 100)}` : '';
    return `<a class="card k-task${late ? ' late' : ''}${done ? ' done' : ''}" href="#task-${encodeURIComponent(t.id)}">
      <b>${done ? '<span class="k-done">✓</span> ' : ''}${R.esc(t.title || range)}</b><small>${R.esc(range)}${t.teacher ? ` · ${tx.teacher}: ${R.esc(t.teacher)}` : ''}</small>
      <small>${t.due ? `${tx.due}: ${R.esc(String(t.due).slice(0, 10))}` : ''}${late ? ` · <span class="k-late">${tx.late}</span>` : ''} · <span class="k-st ${R.esc(t.status || '')}">${R.esc(st)}${score}</span></small></a>`;
  }

  // Home section: shown only when linked (or in MOCK mode).
  async function home(box) {
    if (EMBED || !box || !(token() || C.MOCK)) return;
    const tx = T();
    const head = `<div class="k-head"><h2>${tx.tasks}</h2><span class="k-linked">${tx.linked}</span>${C.MOCK ? '' : `<button class="k-unlink" id="kUnlink">${tx.unlink}</button>`}</div>`;
    box.innerHTML = `${head}${C.MOCK ? `<p class="note">${tx.mock}</p>` : ''}<p class="note">${tx.loading}</p>`;
    const wire = () => { const u = box.querySelector('#kUnlink'); if (u) u.onclick = () => { if (confirm(tx.unlinkQ)) { try { localStorage.removeItem(KEY); } catch (e) {} box.innerHTML = ''; } }; };
    wire();
    if (!keyOk()) { box.innerHTML = head + `<p class="rc-warn">${tx.noKey}</p>`; wire(); return; }
    try {
      const list = sorted(await loadTasks());
      const q = await queueCount();
      box.innerHTML = head + (C.MOCK ? `<p class="note">${tx.mock}</p>` : '') + (q ? `<p class="note">${tx.queued.replace('{n}', R.num(q))}</p>` : '')
        + (list.length ? `<div class="cards">${list.map(taskCard).join('')}</div>` : `<p class="note">${tx.none}</p>`);
    } catch (e) {
      box.innerHTML = head + (e instanceof Expired ? `<p class="rc-warn">${tx.expired}</p>` : `<p class="rc-warn">${tx.offline}</p><button class="btn" id="kRetry">${tx.retry}</button>`);
      const b = box.querySelector('#kRetry'); if (b) b.onclick = () => home(box);
    }
    wire();
  }

  // One assignment: the same recite-and-check screen as in Klassi's iframe.
  async function task(view, id) {
    const tx = T();
    const back = `<a href="#home" class="note">${R.P.lang === 'ar' ? '→' : '←'} ${tx.back}</a>`;
    view.innerHTML = back + `<p class="note">${tx.loading}</p>`;
    let t;
    try { t = (tasks || await loadTasks()).find(x => String(x.id) === id); }
    catch (e) { view.innerHTML = back + `<p class="rc-warn">${e instanceof Expired ? tx.expired : tx.offline}</p>`; return; }
    if (!t) { view.innerHTML = back + `<p class="rc-warn">${tx.notFound}</p>`; return; }
    const v = validTask(t);
    if (!v) { view.innerHTML = back + `<p class="rc-warn">${tx.bad}</p>`; return; }
    await R.loadRecite();
    const rubric = window.RafiqTajweed.parseRubric(t.rubric || '');
    if (rubric.proctor) await R.loadScripts(['proctor.js']);
    view.innerHTML = back + '<div id="kRecite"></div>';
    await window.RafiqRecite.mount(view.querySelector('#kRecite'), {
      R, s: v.s, a: v.a, b: v.b, rubric, lang: R.P.lang === 'en' ? 'en' : 'ar', assignment: '',
      lessonLink: lid => `#lesson-${lid}`,
      onSubmit: (res, blob) => submit(t.id, res, blob)
    });
  }

  function cleanResult(res) {
    const r = { ...res }; delete r.type; delete r.assignment; delete r.audio;
    return r;
  }
  async function upload(path, blob, mime) {
    if (C.MOVED) throw new Error('moved');
    const r = await fetch(`${C.KLASSI_URL}/storage/v1/object/recs/${path}`, {
      method: 'POST', headers: headers({ 'Content-Type': mime, 'x-upsert': 'false' }), body: blob
    });
    if (r.status === 409) return; // already uploaded on an earlier try
    if (!r.ok) { const e = classify(r.status, await errBody(r), true); throw e || new Error('upload ' + r.status); }
  }
  async function send(job) {
    if (!job.uploaded) { await upload(job.path, job.blob, job.mime); job.uploaded = true; }
    await rpc('rafiq_submit', { p_token: token(), p_task_id: job.taskId, p_path: job.path, p_mime: job.mime, p_seconds: job.seconds, p_auto: job.auto });
  }
  async function submit(taskId, res, blob) {
    const tx = T();
    // Klassi accepts exactly audio/webm or audio/mp4, and file names of [A-Za-z0-9._-] up to 120 characters
    const mime = /mp4|m4a|aac/.test(blob.type || '') ? 'audio/mp4' : 'audio/webm';
    const ext = mime === 'audio/mp4' ? 'm4a' : 'webm';
    const rand = Array.from(crypto.getRandomValues(new Uint8Array(3)), b => b.toString(16).padStart(2, '0')).join('');
    const name = `${new Date().toISOString().replace(/[:.]/g, '-')}-${rand}.${ext}`;
    const seconds = Math.max(1, Math.min(330, Math.round(+res.seconds || 1)));
    const auto = cleanResult({ ...res, seconds, mime });
    const job = { id: Date.now() + '-' + rand, taskId, path: `${token()}/${name}`, mime, seconds, auto, blob: mime === blob.type ? blob : new Blob([blob], { type: mime }), uploaded: false };
    if (C.MOCK) { console.log('[MOCK] rafiq_submit', { ...job, blob: `<Blob ${blob.size}>` }); await new Promise(r => setTimeout(r, 600)); return 'sent'; }
    try {
      await send(job);
      if (tasks) { const t = tasks.find(x => x.id === taskId); if (t) t.status = 'sent'; }
      return 'sent';
    } catch (e) {
      if (e instanceof Expired) return { msg: tx.expired };
      if (e instanceof Refused) return { msg: tx[e.key] };
      await queuePut(job);
      return 'queued';
    }
  }

  // ---------- offline queue (IndexedDB "rafiq-klassi-queue") ----------
  function db() {
    return new Promise((ok, no) => {
      const q = indexedDB.open('rafiq-klassi-queue', 1);
      q.onupgradeneeded = () => q.result.createObjectStore('jobs', { keyPath: 'id' });
      q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error);
    });
  }
  async function idb(mode, fn) {
    const d = await db();
    return new Promise((ok, no) => { const t = d.transaction('jobs', mode); const r = fn(t.objectStore('jobs')); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); });
  }
  const queuePut = job => idb('readwrite', s => s.put(job));
  const queueAll = () => idb('readonly', s => s.getAll());
  const queueDel = id => idb('readwrite', s => s.delete(id));
  const queueCount = () => idb('readonly', s => s.count()).catch(() => 0);
  let flushing = false;
  async function flush() {
    if (flushing || !navigator.onLine || !token() || C.MOCK || !keyOk()) return;
    flushing = true;
    try {
      for (const job of await queueAll()) {
        try { await send(job); await queueDel(job.id); R.toast(T().sentQueued); }
        catch (e) {
          if (e instanceof Expired) break;
          if (e instanceof Refused) { await queueDel(job.id); R.toast(T()[e.key]); continue; } // a retry will not help
          await queuePut(job); break; // keep "uploaded" progress, try again later
        }
      }
    } catch (e) {} finally { flushing = false; }
  }

  window.RafiqKlassi = { init, home, task, flush, isLinked: () => !!token() };
})();
