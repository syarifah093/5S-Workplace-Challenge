// Menggabungkan model + relasi: satu Player memiliki banyak AuditResult.
const sequelize = require('../config/database');
const Player = require('./Player');
const AuditResult = require('./AuditResult');

Player.hasMany(AuditResult, { foreignKey: 'playerId', as: 'audits', onDelete: 'CASCADE' });
AuditResult.belongsTo(Player, { foreignKey: 'playerId', as: 'player' });

module.exports = { sequelize, Player, AuditResult };
