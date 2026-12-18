const express = require('express');
const c = require('../controllers/gameController');

const router = express.Router();

router.get('/', c.home);
router.post('/start', c.startGame);
router.get('/switch', c.switchPlayer);

router.get('/levels', c.requirePlayer, c.levels);
router.get('/challenge/:areaKey', c.requirePlayer, c.challenge);
router.post('/api/audit', c.requirePlayer, c.submitAudit);
router.get('/result/:id', c.requirePlayer, c.result);

module.exports = router;
