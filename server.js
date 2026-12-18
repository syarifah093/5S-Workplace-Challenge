const path = require('path');
const express = require('express');
const session = require('express-session');
const { sequelize, Player } = require('./models');
const routes = require('./routes/gameRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || '5s-workplace-challenge-dev-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 },
}));

app.use('/', routes);
app.use((req, res) => res.redirect('/'));
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error(err);
  res.status(500).send('Terjadi kesalahan pada server. <a href="/">Kembali ke beranda</a>');
});

async function start() {
  try {
    await sequelize.sync();                                  // membuat tabel jika belum ada
    await Player.findOrCreate({ where: { name: 'Demo' } });  // pemain contoh untuk pengujian
    app.listen(PORT, () => console.log(`5S Workplace Challenge berjalan di http://localhost:${PORT}`));
  } catch (err) {
    console.error('Gagal memulai server:', err);
    process.exit(1);
  }
}

if (require.main === module) start();
module.exports = { app, start };
