// Model Sequelize: tabel "players" (data pemain)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Player = sequelize.define('Player', {
  name: {
    type: DataTypes.STRING(30),
    allowNull: false,
    unique: true,
    validate: { len: [2, 30] },
  },
  unlockedLevel: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
}, { tableName: 'players' });

module.exports = Player;
