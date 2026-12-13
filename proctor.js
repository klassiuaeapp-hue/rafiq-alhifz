// Optional supervised recitation ("proctor"), turned on by the teacher in the rubric.
// The camera image is analysed on the device only: no video is recorded, saved, sent or captured.
// Only a short summary (the `integrity` object) is added to the result.
(() => {
  const TX = {
    ar: {
      consent: 'ستعمل الكاميرا أثناء التسميع للتأكد من أنك تسمّع من حفظك. لا يُسجَّل الفيديو ولا يُرسَل، ويصل لمعلمك تقرير مختصر فقط.',
      consentNoCam: 'هذا التسميع مراقَب: النص مخفي، والخروج من الصفحة أثناء التسجيل يُلغي التسجيل. يصل لمعلمك تقرير مختصر فقط.',
      ok: 'موافق، ابدأ',
      look: 'انظر إلى الشاشة',
      left: 'خرجت من الصفحة، ابدأ من جديد',
      leftFlag: 'خرجت من الصفحة أثناء التسجيل، وسيظهر ذلك لمعلمك',
      loading: 'جارٍ تجهيز الكاميرا…',
      denied: 'هذا التسميع يحتاج الكاميرا، ولا يمكن الإرسال بدونها. اسمح بالكاميرا ثم حاول مرة أخرى:',
      ios: 'آيفون/آيباد: الإعدادات ← Safari ← الكاميرا ← اسمح. أو اضغط «aA» بجانب العنوان ← إعدادات الموقع ← الكاميرا.',
      android: 'أندرويد: اضغط رمز القفل بجانب العنوان ← الأذونات ← الكاميرا ← اسمح، ثم أعد تحميل الصفحة.',
      desktop: 'الكمبيوتر: اضغط رمز القفل أو الكاميرا في شريط العنوان ← اسمح بالكاميرا، ثم أعد تحميل الصفحة.',
      retry: 'حاول مرة أخرى'
    },
    en: {
      consent: 'The camera will be on while you recite, to make sure you recite from memory. The video is not recorded or sent; your teacher only gets a short report.',
      consentNoCam: 'This recitation is supervised: the text is hidden, and leaving the page while recording cancels the recording. Your teacher only gets a short report.',
      ok: 'OK, start',
      look: 'Look at the screen',
      left: 'You left the page. Please start again.',
      leftFlag: 'You left the page while recording. Your teacher will see this.',
      loading: 'Preparing the camera…',
      denied: 'This recitation needs the camera and cannot be sent without it. Allow the camera, then try again:',
      ios: 'iPhone/iPad: Settings → Safari → Camera → Allow. Or tap "aA" next to the address → Website Settings → Camera.',
      android: 'Android: tap the lock icon next to the address → Permissions → Camera → Allow, then reload the page.',
      desktop: 'Computer: click the lock or camera icon in the address bar → allow the camera, then reload the page.',
      retry: 'Try again'
    }
  };
  const C = window.RAFIQ_CONFIG || {};
  const ua = navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const device = isIOS ? 'ios' : /Android/i.test(ua) ? 'android' : 'desktop';
  const browser = /EdgA?\//.test(ua) ? 'edge' : /SamsungBrowser/.test(ua) ? 'samsung' : /Firefox|FxiOS/.test(ua) ? 'firefox'
    : /CriOS|Chrome/.test(ua) ? (/; wv\)/.test(ua) ? 'android-webview' : 'chrome') : /Safari/.test(ua) ? 'safari' : (isIOS ? 'ios-webview' : 'other');
  const DEG = 180 / Math.PI;
  const YAW_MAX = 25, PITCH_MAX = 20, GAZE_MAX = 0.6, FPS = 8;

  let landmarkerP = null;
  function loadLandmarker(maxFaces) {
    if (!landmarkerP) landmarkerP = (async () => {
      const base = new URL('vendor/mediapipe/', location.href).href;
      const { FilesetResolver, FaceLandmarker } = await import(base + 'vision_bundle.mjs');
      const files = await FilesetResolver.forVisionTasks(base + 'wasm');
      const opts = d => ({
        baseOptions: { modelAssetPath: new URL(C.FACE_MODEL_URL || 'vendor/mediapipe/face_landmarker.task', location.href).href, delegate: d },
        runningMode: 'VIDEO', numFaces: maxFaces + 1, outputFaceBlendshapes: true, outputFacialTransformationMatrixes: true
      });
      try { return await FaceLandmarker.createFromOptions(files, opts('GPU')); }
      catch (e) { return await FaceLandmarker.createFromOptions(files, opts('CPU')); }
    })();
    return landmarkerP;
  }

  // Head angles from MediaPipe's 4x4 (column-major) facial transformation matrix.
  function angles(m) {
    const R = (r, c) => m[c * 4 + r];
    return { yaw: Math.asin(Math.max(-1, Math.min(1, -R(2, 0)))) * DEG, pitch: Math.atan2(R(2, 1), R(2, 2)) * DEG };
  }
  function gazeAway(shapes) {
    if (!shapes) return false;
    const s = {}; shapes.categories.forEach(c => { s[c.categoryName] = c.score; });
    const both = (a, b) => Math.min(s[a] || 0, s[b] || 0);
    return both('eyeLookDownLeft', 'eyeLookDownRight') > GAZE_MAX
      || both('eyeLookOutLeft', 'eyeLookInRight') > GAZE_MAX || both('eyeLookInLeft', 'eyeLookOutRight') > GAZE_MAX;
  }

  function create(box, cfg, lang, onLeave) {
    const T = TX[lang === 'en' ? 'en' : 'ar'];
    const wantCam = cfg.camera !== false;
    let consented = false, stream = null, video = null, lm = null, tracking = 'off', recording = false, loop = null, closed = false;
    let fsUsed = false, banner = null;
    // counters for the current (last) recording
    let st = fresh();
    const total = { left_page: 0, restarts: 0 };
    function fresh() { return { frames: 0, faceFrames: 0, awayCount: 0, awayMs: 0, awayStart: 0, awayCounted: false, multi: 0, multiOn: false, noFaceStart: 0, resizes: 0, split: false, fullscreenExit: 0 }; }

    // Block copy, cut and the context menu while supervised.
    const block = e => e.preventDefault();
    ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'].forEach(t => document.addEventListener(t, block));

    function showLook(on) {
      if (on && !banner) { banner = document.createElement('div'); banner.className = 'rc-look'; banner.textContent = T.look; document.body.appendChild(banner); }
      if (!on && banner) { banner.remove(); banner = null; }
      if (video) video.parentElement.classList.toggle('away', on);
    }

    function left(reason) {
      if (!recording || closed) return;
      total.left_page++;
      if (cfg.leave === 'restart') { total.restarts++; recording = false; stopLoop(); onLeave(reason); }
      else showMsg(T.leftFlag);
    }
    let msgEl = null;
    function showMsg(t) { if (!msgEl) { msgEl = document.createElement('p'); msgEl.className = 'rc-warn'; box.appendChild(msgEl); } msgEl.textContent = t; }
    const onVis = () => { if (document.visibilityState === 'hidden') left('hidden'); };
    const onHide = () => left('pagehide');
    const onBlur = () => left('blur');
    const onFs = () => { if (fsUsed && !document.fullscreenElement && recording) { st.fullscreenExit++; left('fullscreen_exit'); } };
    const onResize = () => {
      if (!recording) return;
      st.resizes++;
      const w = innerWidth / (screen.availWidth || screen.width || innerWidth);
      if (device !== 'desktop' ? w < 0.9 : w < 0.6) st.split = true;
    };
    document.addEventListener('visibilitychange', onVis);
    addEventListener('pagehide', onHide);
    addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFs);
    addEventListener('resize', onResize);

    function goFullscreen() {
      // Desktop and Android only; iPhone Safari has no page fullscreen, so there we only detect leaving.
      if (isIOS || document.fullscreenElement || !document.documentElement.requestFullscreen) return;
      document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(() => { fsUsed = true; }).catch(() => {});
    }

    function consentBox() {
      return new Promise(res => {
        box.innerHTML = `<div class="rc-consent"><p>${wantCam ? T.consent : T.consentNoCam}</p><button class="rc-btn" id="rcConsentOk">${T.ok}</button></div>`;
        box.querySelector('#rcConsentOk').onclick = () => { goFullscreen(); consented = true; box.innerHTML = ''; res(); };
      });
    }

    function deniedBox() {
      const order = device === 'ios' ? ['ios', 'android', 'desktop'] : device === 'android' ? ['android', 'ios', 'desktop'] : ['desktop', 'android', 'ios'];
      box.innerHTML = `<div class="rc-consent rc-denied"><p><b>${T.denied}</b></p>${order.map(k => `<p>• ${T[k]}</p>`).join('')}</div>`;
    }

    async function startCamera() {
      if (stream) return true;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 320 }, height: { ideal: 240 } }, audio: false });
      } catch (e) { stream = null; deniedBox(); return false; }
      const wrap = document.createElement('div'); wrap.className = 'rc-proc';
      video = document.createElement('video'); video.muted = true; video.playsInline = true; video.setAttribute('playsinline', ''); video.autoplay = true;
      video.srcObject = stream; wrap.appendChild(video); box.innerHTML = ''; box.appendChild(wrap);
      await video.play().catch(() => {});
      const note = document.createElement('p'); note.className = 'rc-note'; note.textContent = T.loading; box.appendChild(note);
      try { lm = await loadLandmarker(cfg.faces_max || 1); tracking = 'on'; }
      catch (e) { console.warn('face tracking unavailable', e); tracking = 'unavailable'; }
      note.remove();
      return true;
    }

    function frame() {
      if (!recording || !lm || !video || video.readyState < 2) return;
      const now = performance.now();
      let r; try { r = lm.detectForVideo(video, now); } catch (e) { return; }
      st.frames++;
      const n = r.faceLandmarks ? r.faceLandmarks.length : 0;
      let away = false;
      if (n === 0) away = true;
      else {
        st.faceFrames++;
        if (n > (cfg.faces_max || 1)) { if (!st.multiOn) { st.multi++; st.multiOn = true; } } else st.multiOn = false;
        const m = r.facialTransformationMatrixes && r.facialTransformationMatrixes[0];
        if (m) { const a = angles(m.data); if (Math.abs(a.yaw) > YAW_MAX || Math.abs(a.pitch) > PITCH_MAX) away = true; }
        if (gazeAway(r.faceBlendshapes && r.faceBlendshapes[0])) away = true;
      }
      if (away) {
        if (!st.awayStart) st.awayStart = now;
        const dur = (now - st.awayStart) / 1000;
        if (dur >= cfg.away_sec && !st.awayCounted) { st.awayCounted = true; st.awayCount++; showLook(true); }
      } else endAway(now);
    }
    function endAway(now) {
      if (st.awayStart && st.awayCounted) st.awayMs += now - st.awayStart;
      st.awayStart = 0; st.awayCounted = false; showLook(false);
    }
    function startLoop() { stopLoop(); loop = setInterval(frame, 1000 / FPS); }
    function stopLoop() { if (loop) clearInterval(loop); loop = null; if (st.awayStart) endAway(performance.now()); }

    return {
      // Called from the record button. Resolves false when recording must not start.
      async ready() {
        if (!consented) { await consentBox(); } else goFullscreen();
        if (wantCam) return await startCamera();
        return true;
      },
      startRecording() { st = fresh(); recording = true; if (msgEl) { msgEl.remove(); msgEl = null; } if (lm) startLoop(); },
      stopRecording() { recording = false; stopLoop(); },
      leftMessage() { return cfg.leave === 'restart' ? T.left : T.leftFlag; },
      report() {
        const face_pct = st.frames ? Math.round(100 * st.faceFrames / st.frames) : null;
        const rep = {
          on: true, camera: wantCam && !!stream, tracking, face_pct,
          away_count: st.awayCount, away_sec_total: Math.round(st.awayMs / 100) / 10, multi_face: st.multi,
          left_page: total.left_page, restarts: total.restarts, fullscreen: fsUsed, fullscreen_exits: st.fullscreenExit,
          resizes: st.resizes, split_screen: st.split, device, browser
        };
        const reasons = [];
        if (wantCam && tracking !== 'on') reasons.push('proctor:tracking_unavailable');
        if (st.awayCount > cfg.away_max) reasons.push('proctor:looked_away');
        if (st.multi > 0) reasons.push('proctor:multiple_faces');
        if (face_pct != null && face_pct < 80) reasons.push('proctor:face_not_visible');
        if (cfg.leave !== 'restart' && total.left_page > 0) reasons.push('proctor:left_page');
        if (st.split || st.resizes > 2) reasons.push('proctor:window_resized');
        rep.flagged = reasons.length > 0; rep.reasons = reasons;
        return rep;
      },
      close() {
        closed = true; recording = false; stopLoop(); showLook(false);
        if (stream) stream.getTracks().forEach(t => t.stop()); stream = null;
        if (video) video.parentElement.remove(); video = null;
        ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'].forEach(t => document.removeEventListener(t, block));
        document.removeEventListener('visibilitychange', onVis); removeEventListener('pagehide', onHide); removeEventListener('blur', onBlur);
        document.removeEventListener('fullscreenchange', onFs); removeEventListener('resize', onResize);
        if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      }
    };
  }
  window.RafiqProctor = { create, angles, TX };
})();
