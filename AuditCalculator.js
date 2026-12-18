// ALGORITMA: perhitungan nilai audit 5S.
//   Score = (Total Poin Diperoleh / Total Poin Maksimal) x 100
const PRINCIPLES = ['seiri', 'seiton', 'seiso', 'seiketsu', 'shitsuke'];
const MAX_PER_PRINCIPLE = 20;

const CATEGORIES = [
  { min: 90, key: 'excellent', label: 'Excellent', id: 'Sangat Baik' },
  { min: 75, key: 'good',      label: 'Good',      id: 'Baik' },
  { min: 60, key: 'fair',      label: 'Fair',      id: 'Cukup' },
  { min: 0,  key: 'needs',     label: 'Needs Improvement', id: 'Perlu Perbaikan' },
];

class AuditCalculator {
  static get PRINCIPLES() { return PRINCIPLES; }

  static categorize(score) {
    return CATEGORIES.find((c) => score >= c.min);
  }

  // rawScores: { seiri, seiton, seiso, seiketsu, shitsuke } (masing-masing 0..20)
  static calculate(rawScores) {
    const scores = {};
    let earned = 0;
    for (const p of PRINCIPLES) {
      const v = Math.min(MAX_PER_PRINCIPLE, Math.max(0, Number(rawScores[p]) || 0));
      scores[p] = Math.round(v);
      earned += scores[p];
    }
    const maxPoints = PRINCIPLES.length * MAX_PER_PRINCIPLE;
    const score = Math.round((earned / maxPoints) * 100);
    const category = this.categorize(score);
    return { scores, earned, maxPoints, score, category };
  }
}

AuditCalculator.MAX_PER_PRINCIPLE = MAX_PER_PRINCIPLE;
module.exports = AuditCalculator;
