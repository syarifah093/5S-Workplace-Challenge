// OOP: class dasar WorkArea (abstrak). Menyimpan data tantangan 5S dan
// bertugas menilai jawaban pemain. Area spesifik mewarisi class ini (inheritance).
const POINTS_PER_PRINCIPLE = 20;

const CLEANING_TOOLS = {
  broom:     { id: 'broom',     icon: '🧹', name: 'Sapu' },
  rag:       { id: 'rag',       icon: '🧽', name: 'Lap basah' },
  degreaser: { id: 'degreaser', icon: '🧴', name: 'Degreaser' },
  sorbent:   { id: 'sorbent',   icon: '🧻', name: 'Kain serap' },
  vacuum:    { id: 'vacuum',    icon: '🌀', name: 'Penyedot debu' },
  bin:       { id: 'bin',       icon: '🗑️', name: 'Kantong sampah' },
};

class WorkArea {
  constructor({ key, level, name, icon, tagline, sceneIcons }) {
    if (new.target === WorkArea) throw new TypeError('WorkArea adalah class abstrak, gunakan turunannya.');
    this.key = key;
    this.level = level;
    this.name = name;
    this.icon = icon;
    this.tagline = tagline;
    this.sceneIcons = sceneIcons;
    this.challenges = this.buildChallenges(); // polymorphism: diisi oleh class turunan
  }

  // ---- Wajib di-override oleh class turunan ----
  buildChallenges() {
    throw new Error(`${this.constructor.name} harus mengimplementasikan buildChallenges()`);
  }

  // ---- Helper pembuat data (dipakai class turunan) ----
  static items(rows) {      // [icon, nama, tidakDiperlukan, alasan]
    return rows.map(([icon, name, unneeded, why], i) => ({ id: `i${i}`, icon, name, unneeded, why }));
  }
  static seiton(rows) {     // [ikonAlat, namaAlat, ikonZona, labelZona]
    return {
      zones: rows.map(([, , icon, label], i) => ({ id: `z${i}`, icon, label })),
      tools: rows.map(([icon, name], i) => ({ id: `t${i}`, icon, name, zone: `z${i}` })),
    };
  }
  static seiso(toolIds, rows) { // [icon, kondisi, kotor, idAlat, petunjuk]
    return {
      tools: toolIds.map((id) => CLEANING_TOOLS[id]),
      spots: rows.map(([icon, name, dirty, tool, hint], i) => ({ id: `s${i}`, icon, name, dirty, tool, hint })),
    };
  }
  static mcq(rows) {        // [pertanyaan, [opsi], indexJawabanBenar, penjelasan]
    return rows.map(([q, options, answer, why]) => ({ q, options, answer, why }));
  }

  // ---- Data untuk ditampilkan ----
  getSummary() {
    return { key: this.key, level: this.level, name: this.name, icon: this.icon, tagline: this.tagline };
  }
  getClientData() {
    return { key: this.key, name: this.name, icon: this.icon, challenges: this.challenges };
  }

  // ---- Penilaian: setiap prinsip maksimal 20 poin ----
  evaluate(answers = {}) {
    return {
      seiri:    this.#scoreSeiri(answers.seiri),
      seiton:   this.#scoreSeiton(answers.seiton),
      seiso:    this.#scoreSeiso(answers.seiso),
      seiketsu: this.#scoreChoices(this.challenges.seiketsu, answers.seiketsu),
      shitsuke: this.#scoreChoices(this.challenges.shitsuke, answers.shitsuke),
    };
  }

  #scoreSeiri(marked) {
    const set = new Set(Array.isArray(marked) ? marked : []);
    const items = this.challenges.seiri.items;
    const correct = items.filter((it) => set.has(it.id) === it.unneeded).length;
    return Math.round((correct * POINTS_PER_PRINCIPLE) / items.length);
  }

  #scoreSeiton(placement) {
    const p = placement && typeof placement === 'object' ? placement : {};
    const tools = this.challenges.seiton.tools;
    const correct = tools.filter((t) => p[t.id] === t.zone).length;
    return Math.round((correct * POINTS_PER_PRINCIPLE) / tools.length);
  }

  #scoreSeiso(data) {
    const d = data && typeof data === 'object' ? data : {};
    const cleaned = new Set(Array.isArray(d.cleaned) ? d.cleaned : []);
    const wrong = d.wrong && typeof d.wrong === 'object' ? d.wrong : {};
    const dirty = this.challenges.seiso.spots.filter((s) => s.dirty);
    const perSpot = POINTS_PER_PRINCIPLE / dirty.length;
    let total = 0;
    dirty.forEach((s) => {
      if (!cleaned.has(s.id)) return;
      const tries = Math.max(0, Number(wrong[s.id]) || 0);
      total += Math.max(0, perSpot - (perSpot / 2) * tries); // tiap salah alat: -50% poin spot
    });
    total -= Math.max(0, Number(d.mistakes) || 0); // membersihkan area yang sudah bersih: -1
    return Math.round(Math.min(POINTS_PER_PRINCIPLE, Math.max(0, total)));
  }

  #scoreChoices(questions, picked) {
    const arr = Array.isArray(picked) ? picked : [];
    const correct = questions.filter((q, i) => Number(arr[i]) === q.answer).length;
    return Math.round((correct * POINTS_PER_PRINCIPLE) / questions.length);
  }
}

WorkArea.POINTS_PER_PRINCIPLE = POINTS_PER_PRINCIPLE;
module.exports = WorkArea;
