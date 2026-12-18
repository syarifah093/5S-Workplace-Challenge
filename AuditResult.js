// Model Sequelize: tabel "audit_results" (hasil audit tiap permainan)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const AuditResult = sequelize.define('AuditResult', {
  areaKey:    { type: DataTypes.STRING(30), allowNull: false },
  level:      { type: DataTypes.INTEGER, allowNull: false },
  seiri:      { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  seiton:     { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  seiso:      { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  seiketsu:   { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  shitsuke:   { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  totalScore: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  category:   { type: DataTypes.STRING(30), allowNull: false },
}, { tableName: 'audit_results' });

module.exports = AuditResult;
