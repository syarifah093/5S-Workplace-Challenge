// Uji otomatis: algoritma nilai audit, inheritance, dan rekomendasi AI.
const test = require('node:test');
const assert = require('node:assert');
const { AreaFactory } = require('../classes');
const WorkArea = require('../classes/WorkArea');
const WorkshopArea = require('../classes/WorkshopArea');
const AuditCalculator = require('../services/AuditCalculator');
const AIRecommender = require('../services/AIRecommender');

function perfectAnswers(area) {
  const c = area.challenges;
  const placement = {}; c.seiton.tools.forEach((t) => { placement[t.id] = t.zone; });
  return {
    seiri: c.seiri.items.filter((i) => i.unneeded).map((i) => i.id),
    seiton: placement,
    seiso: { cleaned: c.seiso.spots.filter((s) => s.dirty).map((s) => s.id), wrong: {}, mistakes: 0 },
    seiketsu: c.seiketsu.map((q) => q.answer),
    shitsuke: c.shitsuke.map((q) => q.answer),
  };
}

test('WorkshopArea mewarisi WorkArea', () => {
  assert.ok(new WorkshopArea() instanceof WorkArea);
  assert.throws(() => new WorkArea({}), TypeError);
});

test('jawaban sempurna di semua area = 100 (Excellent)', () => {
  AreaFactory.createAll().forEach((area) => {
    const r = AuditCalculator.calculate(area.evaluate(perfectAnswers(area)));
    assert.strictEqual(r.score, 100, area.key);
    assert.strictEqual(r.category.label, 'Excellent');
  });
});

test('tanpa jawaban nilainya rendah dan tidak error', () => {
  const area = new WorkshopArea();
  const r = AuditCalculator.calculate(area.evaluate({}));
  assert.ok(r.score < 60);
  assert.strictEqual(r.category.key, 'needs');
});

test('batas kategori 90 / 75 / 60', () => {
  assert.strictEqual(AuditCalculator.categorize(90).key, 'excellent');
  assert.strictEqual(AuditCalculator.categorize(89).key, 'good');
  assert.strictEqual(AuditCalculator.categorize(75).key, 'good');
  assert.strictEqual(AuditCalculator.categorize(74).key, 'fair');
  assert.strictEqual(AuditCalculator.categorize(60).key, 'fair');
  assert.strictEqual(AuditCalculator.categorize(59).key, 'needs');
});

test('Score = poin / poin maksimal x 100', () => {
  const r = AuditCalculator.calculate({ seiri: 20, seiton: 10, seiso: 20, seiketsu: 15, shitsuke: 5 });
  assert.strictEqual(r.earned, 70);
  assert.strictEqual(r.score, 70);
});

test('AI menemukan prinsip terendah', () => {
  const out = new AIRecommender().analyze({ seiri: 20, seiton: 6, seiso: 18, seiketsu: 12, shitsuke: 20 });
  assert.strictEqual(out.weakest.key, 'seiton');
  assert.strictEqual(out.items[0].key, 'seiton');
  assert.match(out.items[0].advice, /label/i);
});
