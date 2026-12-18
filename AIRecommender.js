// AI (rule-based): menganalisis nilai tiap prinsip 5S, mencari yang terendah,
// lalu menyusun rekomendasi. Tidak membutuhkan API key atau koneksi internet.
const KNOWLEDGE = {
  seiri: {
    name: 'Seiri (Ringkas)',
    advice: 'Pisahkan benda yang tidak diperlukan agar area kerja lebih efisien.',
    action: 'Lakukan red tag: tandai barang yang jarang dipakai atau rusak, lalu putuskan disimpan, dipindahkan, atau dibuang.',
  },
  seiton: {
    name: 'Seiton (Rapi)',
    advice: 'Terapkan label dan lokasi khusus untuk setiap peralatan.',
    action: 'Buat shadow board dan tentukan satu tempat tetap untuk setiap alat, dekat dengan tempat pemakaiannya.',
  },
  seiso: {
    name: 'Seiso (Resik)',
    advice: 'Tingkatkan pemeriksaan dan kebersihan area kerja.',
    action: 'Cocokkan jenis kotoran dengan alat pembersih yang tepat dan cari sumber kotoran agar bisa dicegah.',
  },
  seiketsu: {
    name: 'Seiketsu (Rawat)',
    advice: 'Buat standar visual untuk menjaga konsistensi penataan.',
    action: 'Pasang foto kondisi ideal, kode warna, garis area, dan checklist kebersihan di setiap area.',
  },
  shitsuke: {
    name: 'Shitsuke (Rajin)',
    advice: 'Terapkan pemeriksaan rutin untuk membangun kedisiplinan.',
    action: 'Jadwalkan 5 menit 5S di akhir shift dan lakukan audit mandiri mingguan secara bergilir.',
  },
};

class AIRecommender {
  static priorityOf(percent) {
    if (percent < 50) return { key: 'high', label: 'Prioritas tinggi' };
    if (percent < 75) return { key: 'medium', label: 'Perlu ditingkatkan' };
    return { key: 'low', label: 'Pertahankan' };
  }

  // scores: { seiri, seiton, seiso, seiketsu, shitsuke } (0..20)
  analyze(scores, max = 20) {
    const ranking = Object.keys(KNOWLEDGE)
      .map((key) => ({ key, value: scores[key], percent: Math.round((scores[key] / max) * 100) }))
      .sort((a, b) => a.value - b.value);

    const weakest = ranking[0];
    const items = ranking
      .filter((r) => r.percent < 75)
      .map((r) => ({
        key: r.key,
        name: KNOWLEDGE[r.key].name,
        percent: r.percent,
        priority: AIRecommender.priorityOf(r.percent),
        advice: KNOWLEDGE[r.key].advice,
        action: KNOWLEDGE[r.key].action,
      }));

    let summary;
    if (items.length === 0) {
      summary = 'Semua prinsip 5S sudah berada di level baik. Pertahankan dengan audit rutin dan bantu rekan lain menerapkan standar yang sama.';
    } else {
      summary = `Prinsip dengan nilai terendah adalah ${KNOWLEDGE[weakest.key].name} (${weakest.value}/${max}). `
        + `Fokuskan perbaikan di sana lebih dulu: ${KNOWLEDGE[weakest.key].advice}`;
    }
    return { weakest: { key: weakest.key, name: KNOWLEDGE[weakest.key].name, value: weakest.value }, items, summary };
  }
}

module.exports = AIRecommender;
