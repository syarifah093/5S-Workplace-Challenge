const { Player: PlayerModel, AuditResult } = require('../models');
const { AreaFactory, Player } = require('../classes');
const AuditCalculator = require('../services/AuditCalculator');
const AIRecommender = require('../services/AIRecommender');
const AuditService = require('../services/AuditService');

const PRINCIPLE_INFO = [
  { key: 'seiri',    name: 'Seiri',    sub: 'Ringkas', icon: '🗂️' },
  { key: 'seiton',   name: 'Seiton',   sub: 'Rapi',    icon: '🏷️' },
  { key: 'seiso',    name: 'Seiso',    sub: 'Resik',   icon: '🧹' },
  { key: 'seiketsu', name: 'Seiketsu', sub: 'Rawat',   icon: '📋' },
  { key: 'shitsuke', name: 'Shitsuke', sub: 'Rajin',   icon: '🔁' },
];

// Middleware: memuat pemain dari session dan membuat object Player (OOP).
async function requirePlayer(req, res, next) {
  try {
    const id = req.session.playerId;
    if (!id) return res.redirect('/');
    const model = await PlayerModel.findByPk(id);
    if (!model) return req.session.destroy(() => res.redirect('/'));
    const history = await AuditService.allByPlayer(id);
    req.player = Player.fromModel(model).loadHistory(history);
    res.locals.player = req.player;
    next();
  } catch (err) { next(err); }
}

async function home(req, res, next) {
  try {
    let player = null;
    if (req.session.playerId) {
      const m = await PlayerModel.findByPk(req.session.playerId);
      if (m) player = Player.fromModel(m);
    }
    res.render('Home', { player, error: null, principles: PRINCIPLE_INFO });
  } catch (err) { next(err); }
}

async function startGame(req, res, next) {
  try {
    const name = String(req.body.name || '').trim().replace(/\s+/g, ' ');
    if (name.length < 2 || name.length > 30) {
      return res.status(400).render('Home', { player: null, principles: PRINCIPLE_INFO, error: 'Nama pemain harus 2 sampai 30 karakter.' });
    }
    const [model] = await PlayerModel.findOrCreate({ where: { name } });
    req.session.playerId = model.id;
    res.redirect('/levels');
  } catch (err) { next(err); }
}

function switchPlayer(req, res) {
  req.session.destroy(() => res.redirect('/'));
}

function levels(req, res) {
  const areas = AreaFactory.createAll().map((area) => {
    const best = req.player.bestScores[area.level];
    return {
      ...area.getSummary(),
      locked: !req.player.isLevelUnlocked(area.level),
      best: best === undefined ? null : best,
      passed: best !== undefined && best >= Player.PASS_SCORE,
      category: best === undefined ? null : AuditCalculator.categorize(best),
    };
  });
  res.render('Levels', { areas, passScore: Player.PASS_SCORE, notice: req.query.locked ? 'Level itu masih terkunci. Selesaikan level sebelumnya dengan nilai minimal ' + Player.PASS_SCORE + '.' : null });
}

function challenge(req, res) {
  const area = AreaFactory.create(req.params.areaKey);
  if (!area) return res.redirect('/levels');
  if (!req.player.isLevelUnlocked(area.level)) return res.redirect('/levels?locked=1');
  // Karakter "<" di-escape agar aman ditanam di dalam tag <script>.
  const gameJson = JSON.stringify(area.getClientData()).replace(/</g, '\\u003c');
  res.render('Challenge', { area: area.getSummary(), gameJson, principles: PRINCIPLE_INFO });
}

// API: menerima jawaban mentah, MENGHITUNG nilai di server, lalu menyimpan (async/await).
async function submitAudit(req, res) {
  try {
    const area = AreaFactory.create(req.body.areaKey);
    if (!area) return res.status(400).json({ ok: false, message: 'Area kerja tidak dikenali.' });
    if (!req.player.isLevelUnlocked(area.level)) return res.status(403).json({ ok: false, message: 'Level masih terkunci.' });

    const raw = area.evaluate(req.body.answers);          // nilai mentah tiap prinsip
    const audit = AuditCalculator.calculate(raw);         // algoritma nilai audit
    const { record } = await AuditService.save(req.player, area, audit); // simpan ke DB
    res.json({ ok: true, redirect: `/result/${record.id}` });
  } catch (err) {
    console.error('[submitAudit]', err);
    res.status(500).json({ ok: false, message: 'Hasil audit gagal disimpan. Coba kirim lagi.' });
  }
}

async function result(req, res, next) {
  try {
    const record = await AuditResult.findOne({ where: { id: req.params.id, playerId: req.player.id } });
    if (!record) return res.redirect('/levels');
    const area = AreaFactory.byLevel(record.level);
    const audit = AuditCalculator.calculate(record);
    const advice = new AIRecommender().analyze(audit.scores);
    const nextArea = AreaFactory.byLevel(record.level + 1);
    const history = await AuditService.history(req.player.id);

    res.render('Result', {
      area: area.getSummary(), sceneIcons: area.sceneIcons,
      audit, advice, principles: PRINCIPLE_INFO,
      nextArea: nextArea && req.player.isLevelUnlocked(nextArea.level) ? nextArea.getSummary() : null,
      isLastLevel: !nextArea, passScore: Player.PASS_SCORE,
      history: history.map((h) => ({ areaKey: h.areaKey, level: h.level, score: h.totalScore, category: h.category, at: h.createdAt, id: h.id })),
      currentId: record.id,
    });
  } catch (err) { next(err); }
}

module.exports = { requirePlayer, home, startGame, switchPlayer, levels, challenge, submitAudit, result };
