// ASYNC/AWAIT: menyimpan hasil audit ke database lewat Sequelize,
// lengkap dengan transaksi dan error handling.
const { sequelize, Player: PlayerModel, AuditResult } = require('../models');

class AuditService {
  /**
   * @param {Player} player  object Player (OOP)
   * @param {WorkArea} area  object area yang dimainkan
   * @param {object} audit   hasil AuditCalculator.calculate()
   * @returns {Promise<{record: AuditResult, unlockedNext: boolean}>}
   */
  static async save(player, area, audit) {
    const t = await sequelize.transaction();
    try {
      const record = await AuditResult.create({
        playerId: player.id,
        areaKey: area.key,
        level: area.level,
        ...audit.scores,
        totalScore: audit.score,
        category: audit.category.label,
      }, { transaction: t });

      const unlockedNext = player.registerResult(area.level, audit.score);
      if (unlockedNext) {
        await PlayerModel.update(
          { unlockedLevel: player.unlockedLevel },
          { where: { id: player.id }, transaction: t },
        );
      }
      await t.commit();
      return { record, unlockedNext };
    } catch (err) {
      await t.rollback();
      const wrapped = new Error(`Gagal menyimpan hasil audit: ${err.message}`);
      wrapped.cause = err;
      throw wrapped;
    }
  }

  static async history(playerId, limit = 6) {
    return AuditResult.findAll({ where: { playerId }, order: [['createdAt', 'DESC']], limit });
  }

  static async allByPlayer(playerId) {
    return AuditResult.findAll({ where: { playerId } });
  }
}

module.exports = AuditService;
