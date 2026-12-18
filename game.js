// Logika interaksi game 5S di sisi browser.
// Nilai akhir tetap dihitung ulang dan divalidasi oleh server (AuditCalculator).
(() => {
  const G = window.GAME;
  const C = G.challenges;
  const MAX = 20;
  const STAGES = [
    { key: 'seiri',    name: 'Seiri',    sub: 'Ringkas', icon: '🗂️' },
    { key: 'seiton',   name: 'Seiton',   sub: 'Rapi',    icon: '🏷️' },
    { key: 'seiso',    name: 'Seiso',    sub: 'Resik',   icon: '🧹' },
    { key: 'seiketsu', name: 'Seiketsu', sub: 'Rawat',   icon: '📋' },
    { key: 'shitsuke', name: 'Shitsuke', sub: 'Rajin',   icon: '🔁' },
  ];
  const state = {
    stage: 0,
    scores: { seiri: 0, seiton: 0, seiso: 0, seiketsu: 0, shitsuke: 0 },
    answers: { seiri: [], seiton: {}, seiso: { cleaned: [], wrong: {}, mistakes: 0 }, seiketsu: [], shitsuke: [] },
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stageEl = $('#stage');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  let toastTimer;
  function toast(msg, kind = '') {
    const t = $('#toast');
    t.textContent = msg; t.className = `toast show ${kind}`;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.className = 'toast'; }, 2600);
  }

  // ---------- HUD ----------
  function updateHud(finishedCurrent = false) {
    const total = Object.values(state.scores).reduce((a, b) => a + b, 0);
    $('#points').textContent = total;
    STAGES.forEach((s, i) => {
      $(`#sc-${s.key}`).textContent = `${state.scores[s.key]}/${MAX}`;
      const li = $(`#steps li[data-step="${i}"]`);
      li.classList.toggle('active', i === state.stage);
      li.classList.toggle('done', i < state.stage);
    });
    const pct = ((state.stage + (finishedCurrent ? 1 : 0)) / STAGES.length) * 100;
    $('#barFill').style.width = `${pct}%`;
    $('#bar').setAttribute('aria-valuenow', Math.round(pct));
  }

  const head = (title, text) => `<div class="stage-head"><h2>${STAGES[state.stage].icon} ${title}</h2><p>${text}</p></div>`;

  function offerNext(actionsEl) {
    const last = state.stage === STAGES.length - 1;
    actionsEl.innerHTML = `<button class="btn primary big" id="next">${last ? 'Selesai dan lihat hasil audit' : `Lanjut ke ${STAGES[state.stage + 1].name}`}</button>`;
    $('#next', actionsEl).addEventListener('click', last ? submit : () => { state.stage += 1; render(); });
    $('#next', actionsEl).focus();
  }

  function render() {
    updateHud();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    ({ seiri, seiton, seiso, seiketsu: () => mcq('seiketsu'), shitsuke: () => mcq('shitsuke') })[STAGES[state.stage].key]();
  }

  // ---------- 1. SEIRI ----------
  function seiri() {
    const items = C.seiri.items;
    const marked = new Set();
    let checked = false;
    stageEl.innerHTML = head('Seiri: pilah barang', 'Ketuk benda yang <b>tidak diperlukan</b> untuk diberi tag merah. Biarkan benda yang masih dipakai.')
      + `<div class="item-grid" id="play">${items.map((i) => `<button type="button" class="item" data-id="${i.id}"><span class="ico">${i.icon}</span><span class="nm">${esc(i.name)}</span><span class="tag">Singkirkan</span></button>`).join('')}</div>
         <div class="feedback" id="fb"></div><div class="actions"><button class="btn primary big" id="check">Periksa hasil</button></div>`;
    const play = $('#play');
    play.addEventListener('click', (e) => {
      const b = e.target.closest('.item'); if (!b || checked) return;
      const id = b.dataset.id;
      marked.has(id) ? marked.delete(id) : marked.add(id);
      b.classList.toggle('tagged', marked.has(id));
    });
    $('#check').addEventListener('click', () => {
      checked = true;
      let correct = 0; const wrong = [];
      items.forEach((it) => {
        const ok = marked.has(it.id) === it.unneeded;
        const el = $(`.item[data-id="${it.id}"]`);
        el.classList.add(ok ? 'ok' : 'bad');
        if (ok) correct += 1; else wrong.push(it);
      });
      state.answers.seiri = [...marked];
      state.scores.seiri = Math.round((correct * MAX) / items.length);
      $('#fb').innerHTML = `<p class="alert ${wrong.length ? 'warn' : 'good'}"><b>${correct} dari ${items.length} benar.</b> ${wrong.length ? 'Periksa catatan di bawah.' : 'Pemilahan sempurna.'}</p>`
        + (wrong.length ? `<ul class="why">${wrong.map((w) => `<li>${w.icon} <b>${esc(w.name)}</b>: ${w.unneeded ? 'seharusnya disingkirkan. ' : 'seharusnya tetap dipakai. '}${esc(w.why)}</li>`).join('')}</ul>` : '');
      updateHud(true);
      offerNext($('.actions', stageEl));
    });
  }

  // ---------- 2. SEITON ----------
  function seiton() {
    const d = C.seiton;
    const place = state.answers.seiton = {};
    const zones = shuffle(d.zones);
    const tools = shuffle(d.tools);
    let sel = null; let checked = false;
    const chip = (t, cls = '') => `<button type="button" class="chip ${cls} ${sel === t.id ? 'sel' : ''}" draggable="${!checked}" data-tool="${t.id}">${t.icon} ${esc(t.name)}</button>`;
    stageEl.innerHTML = head('Seiton: tempatkan alat', 'Pilih sebuah alat, lalu ketuk lokasi yang sesuai labelnya. Di komputer, alat juga bisa diseret.')
      + `<div id="play"><div class="tray" id="tray"></div>
         <div class="zones">${zones.map((z) => `<div class="zone" data-zone="${z.id}"><div class="zone-label">${z.icon} ${esc(z.label)}</div><div class="slot"></div></div>`).join('')}</div></div>
         <div class="feedback" id="fb"></div><div class="actions"><button class="btn primary big" id="check" disabled>Periksa penataan</button></div>`;
    const draw = () => {
      $('#tray').innerHTML = tools.filter((t) => !place[t.id]).map((t) => chip(t)).join('') || '<span class="muted">Semua alat sudah ditempatkan.</span>';
      $$('.zone').forEach((zel) => {
        const z = zel.dataset.zone;
        $('.slot', zel).innerHTML = tools.filter((t) => place[t.id] === z).map((t) => chip(t, checked ? (t.zone === z ? 'ok' : 'bad') : '')).join('');
      });
      $('#check').disabled = checked || Object.keys(place).length < tools.length;
    };
    const putIn = (toolId, zoneId) => { place[toolId] = zoneId; sel = null; draw(); };
    const play = $('#play');
    play.addEventListener('click', (e) => {
      if (checked) return;
      const c = e.target.closest('.chip');
      if (c) {
        const id = c.dataset.tool;
        if (place[id]) { delete place[id]; sel = null; } else sel = sel === id ? null : id;
        return draw();
      }
      const z = e.target.closest('.zone');
      if (z && sel) putIn(sel, z.dataset.zone);
      else if (z) toast('Pilih alat dulu, lalu ketuk lokasinya.');
    });
    play.addEventListener('dragstart', (e) => { const c = e.target.closest('.chip'); if (c && !checked) e.dataTransfer.setData('text/plain', c.dataset.tool); });
    play.addEventListener('dragover', (e) => { if (e.target.closest('.zone')) e.preventDefault(); });
    play.addEventListener('drop', (e) => {
      const z = e.target.closest('.zone'); if (!z || checked) return;
      e.preventDefault();
      const id = e.dataTransfer.getData('text/plain');
      if (tools.some((t) => t.id === id)) putIn(id, z.dataset.zone);
    });
    $('#check').addEventListener('click', () => {
      checked = true; sel = null;
      const wrong = tools.filter((t) => place[t.id] !== t.zone);
      const correct = tools.length - wrong.length;
      state.scores.seiton = Math.round((correct * MAX) / tools.length);
      draw();
      $('#fb').innerHTML = `<p class="alert ${wrong.length ? 'warn' : 'good'}"><b>${correct} dari ${tools.length} alat tepat.</b> ${wrong.length ? 'Tempat yang benar:' : 'Semua alat sudah di lokasi yang sesuai.'}</p>`
        + (wrong.length ? `<ul class="why">${wrong.map((t) => { const z = d.zones.find((x) => x.id === t.zone); return `<li>${t.icon} <b>${esc(t.name)}</b> seharusnya di ${z.icon} ${esc(z.label)}.</li>`; }).join('')}</ul>` : '');
      updateHud(true);
      offerNext($('.actions', stageEl));
    });
    draw();
  }

  // ---------- 3. SEISO ----------
  function seiso() {
    const d = C.seiso;
    const a = state.answers.seiso = { cleaned: [], wrong: {}, mistakes: 0 };
    const dirty = d.spots.filter((s) => s.dirty);
    const per = MAX / dirty.length;
    let tool = null;
    const calc = () => {
      let t = 0;
      dirty.forEach((s) => { if (a.cleaned.includes(s.id)) t += Math.max(0, per - (per / 2) * (a.wrong[s.id] || 0)); });
      t -= a.mistakes;
      return Math.round(Math.min(MAX, Math.max(0, t)));
    };
    stageEl.innerHTML = head('Seiso: bersihkan area', 'Cari bagian yang <b>kotor</b>. Pilih alat pembersih yang cocok, lalu ketuk bagian itu. Jangan membersihkan yang sudah bersih.')
      + `<div class="toolbar" id="toolbar">${d.tools.map((t) => `<button type="button" class="tool-btn" data-tool="${t.id}"><span>${t.icon}</span>${esc(t.name)}</button>`).join('')}</div>
         <div class="spot-grid" id="play">${d.spots.map((s) => `<button type="button" class="spot" data-spot="${s.id}"><span class="ico">${s.icon}</span><span class="nm">${esc(s.name)}</span><span class="state"></span></button>`).join('')}</div>
         <p class="muted" id="left"></p><div class="feedback" id="fb"></div><div class="actions"></div>`;
    const refresh = () => {
      const left = dirty.length - a.cleaned.length;
      $('#left').textContent = left ? `Masih ada ${left} bagian kotor.` : '';
      state.scores.seiso = calc(); updateHud();
    };
    $('#toolbar').addEventListener('click', (e) => {
      const b = e.target.closest('.tool-btn'); if (!b) return;
      tool = b.dataset.tool;
      $$('.tool-btn').forEach((x) => x.classList.toggle('sel', x === b));
    });
    $('#play').addEventListener('click', (e) => {
      const el = e.target.closest('.spot'); if (!el || el.classList.contains('cleaned') || a.cleaned.length === dirty.length) return;
      if (!tool) return toast('Pilih alat pembersih dulu.', 'warn');
      const s = d.spots.find((x) => x.id === el.dataset.spot);
      if (!s.dirty) {
        a.mistakes += 1; el.classList.add('shake');
        setTimeout(() => el.classList.remove('shake'), 400);
        toast('Bagian ini sudah bersih, tidak perlu dibersihkan. Poin berkurang 1.', 'bad');
      } else if (s.tool === tool) {
        a.cleaned.push(s.id); el.classList.add('cleaned'); $('.state', el).textContent = 'Bersih';
        toast(`Tepat. ${s.hint}`, 'good');
      } else {
        a.wrong[s.id] = (a.wrong[s.id] || 0) + 1; el.classList.add('shake');
        setTimeout(() => el.classList.remove('shake'), 400);
        toast(`Alat kurang tepat. Petunjuk: ${s.hint}`, 'bad');
      }
      refresh();
      if (a.cleaned.length === dirty.length) {
        $('#fb').innerHTML = `<p class="alert good"><b>Semua bagian kotor sudah bersih.</b> Nilai Seiso: ${state.scores.seiso}/${MAX}.</p>`;
        updateHud(true);
        offerNext($('.actions', stageEl));
      }
    });
    refresh();
  }

  // ---------- 4 & 5. SEIKETSU, SHITSUKE (pilihan ganda) ----------
  function mcq(key) {
    const qs = C[key];
    const picks = state.answers[key] = [];
    let i = 0; let right = 0;
    const intro = key === 'seiketsu' ? 'Pilih standar penataan dan kebersihan yang paling tepat.' : 'Pilih tindakan yang menunjukkan kedisiplinan menerapkan 5S.';
    const title = key === 'seiketsu' ? 'Seiketsu: tetapkan standar' : 'Shitsuke: pertahankan kebiasaan';
    const show = () => {
      const q = qs[i]; let answered = false;
      stageEl.innerHTML = head(title, intro)
        + `<p class="qcount">Pertanyaan ${i + 1} dari ${qs.length}</p><h3 class="q">${esc(q.q)}</h3>
           <div class="opts" id="play">${q.options.map((o, k) => `<button type="button" class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
           <div class="feedback" id="fb"></div><div class="actions"></div>`;
      $('#play').addEventListener('click', (e) => {
        const b = e.target.closest('.opt'); if (!b || answered) return;
        answered = true;
        const k = Number(b.dataset.k); picks[i] = k;
        const ok = k === q.answer; if (ok) right += 1;
        $$('.opt').forEach((o) => { o.disabled = true; if (Number(o.dataset.k) === q.answer) o.classList.add('ok'); });
        if (!ok) b.classList.add('bad');
        state.scores[key] = Math.round((right * MAX) / qs.length);
        $('#fb').innerHTML = `<p class="alert ${ok ? 'good' : 'warn'}"><b>${ok ? 'Benar.' : 'Kurang tepat.'}</b> ${esc(q.why)}</p>`;
        const actions = $('.actions', stageEl);
        if (i < qs.length - 1) {
          actions.innerHTML = '<button class="btn primary big" id="nq">Pertanyaan berikutnya</button>';
          $('#nq').addEventListener('click', () => { i += 1; show(); updateHud(); });
          $('#nq').focus();
        } else { updateHud(true); offerNext(actions); }
        updateHud(i === qs.length - 1 && answered);
      });
    };
    show();
  }

  // ---------- Kirim hasil ke server ----------
  async function submit() {
    stageEl.innerHTML = '<div class="saving"><div class="spinner"></div><p>Menghitung nilai audit dan menyimpan hasil...</p></div>';
    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ areaKey: G.key, answers: state.answers }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.message || 'Gagal menyimpan hasil.');
      window.location.href = data.redirect;
    } catch (err) {
      stageEl.innerHTML = `<div class="saving"><p class="alert bad">${esc(err.message)}</p><button class="btn primary big" id="retry">Kirim ulang</button></div>`;
      $('#retry').addEventListener('click', submit);
    }
  }

  render();
})();
