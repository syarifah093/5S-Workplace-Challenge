// Inheritance: WorkshopArea extends WorkArea (Level 1)
const WorkArea = require('./WorkArea');

class WorkshopArea extends WorkArea {
  constructor() {
    super({
      key: 'workshop', level: 1, name: 'Workshop Area', icon: '🛠️',
      tagline: 'Bengkel perkakas yang penuh barang campur aduk.',
      sceneIcons: ['🔧', '🔩', '🦺', '📏', '🧯', '🔨', '🧰', '🪛'],
    });
  }

  buildChallenges() {
    return {
      seiri: { items: WorkArea.items([
        ['🔧', 'Kunci pas yang masih baik', false, 'Dipakai setiap hari, jadi tetap di area kerja.'],
        ['📦', 'Kardus bekas yang robek', true, 'Tidak punya fungsi kerja dan memakan tempat.'],
        ['📏', 'Meteran kerja', false, 'Alat ukur yang rutin dipakai.'],
        ['🪚', 'Gergaji yang patah', true, 'Rusak dan berbahaya, perlu disingkirkan.'],
        ['🦺', 'Rompi dan helm keselamatan', false, 'APD wajib untuk bekerja.'],
        ['📰', 'Koran lama berdebu', true, 'Tidak berguna dan mudah terbakar.'],
        ['🔩', 'Baut dan mur ukuran standar', false, 'Dipakai untuk pekerjaan harian.'],
        ['🥤', 'Botol minum kosong', true, 'Sampah yang tidak perlu ada di meja kerja.'],
        ['🔨', 'Palu kerja', false, 'Perkakas yang masih dipakai.'],
        ['🛞', 'Ban bekas yang tidak terpakai', true, 'Tidak dipakai dan menghalangi jalur kerja.'],
      ]) },
      seiton: WorkArea.seiton([
        ['🔧', 'Kunci pas', '🧰', 'Shadow board perkakas tangan'],
        ['🦺', 'Helm keselamatan', '🦺', 'Loker APD'],
        ['📏', 'Meteran', '📐', 'Laci alat ukur'],
        ['🔩', 'Baut dan mur', '🗃️', 'Rak baut dan mur berlabel'],
        ['🧯', 'APAR', '🚪', 'Titik APAR dekat pintu'],
      ]),
      seiso: WorkArea.seiso(['broom', 'rag', 'degreaser', 'sorbent', 'bin'], [
        ['🪵', 'Lantai bertabur serpihan logam', true, 'broom', 'Serpihan padat paling cocok disapu.'],
        ['🛢️', 'Tumpahan oli di lantai', true, 'sorbent', 'Cairan oli perlu diserap dulu agar tidak licin.'],
        ['🪑', 'Meja kerja berminyak dan lengket', true, 'degreaser', 'Minyak membandel perlu degreaser.'],
        ['🗑️', 'Tong sampah yang sudah penuh', true, 'bin', 'Sampah harus dibuang dan diganti kantongnya.'],
        ['🗄️', 'Rak penuh debu tipis', true, 'rag', 'Debu tipis cukup dilap.'],
        ['🛠️', 'Papan alat yang bersih dan rapi', false, null, ''],
        ['🪟', 'Jendela yang bersih dan jernih', false, null, ''],
      ]),
      seiketsu: WorkArea.mcq([
        ['Cara terbaik agar setiap alat selalu kembali ke tempatnya?',
          ['Mengandalkan ingatan setiap pekerja', 'Label dan shadow board di setiap lokasi alat', 'Meminta semua pekerja menghafal'], 1,
          'Label dan shadow board membuat posisi alat terlihat jelas dan siapa pun bisa mengikutinya.'],
        ['Bagaimana standar kebersihan harian dibuat konsisten?',
          ['Dibersihkan hanya jika sudah sangat kotor', 'Diserahkan pada yang kebetulan senggang', 'Jadwal dan checklist kebersihan yang ditempel'], 2,
          'Jadwal dan checklist membuat kebersihan menjadi standar, bukan kebetulan.'],
        ['Cara menandai jalur jalan dan area APAR yang benar?',
          ['Garis lantai berwarna dan tanda area', 'Cukup diberi tahu secara lisan', 'Tidak perlu, semua orang pasti tahu'], 0,
          'Penandaan visual dapat dipahami semua orang, termasuk pekerja baru.'],
        ['Agar penataan sama di semua shift, apa yang sebaiknya dilakukan?',
          ['Setiap shift menata sesuai selera', 'Foto kondisi ideal dipajang sebagai acuan', 'Menunggu teguran dari atasan'], 1,
          'Foto kondisi ideal memberi standar yang mudah dibandingkan.'],
        ['Cara membedakan jenis penyimpanan dengan cepat?',
          ['Kode warna dan label pada setiap tempat', 'Semua wadah dibuat sama', 'Bertanya ke rekan setiap kali'], 0,
          'Kode warna mempercepat pencarian dan mengurangi kesalahan.'],
      ]),
      shitsuke: WorkArea.mcq([
        ['Shift hampir selesai dan kamu baru memakai kunci pas. Apa yang dilakukan?',
          ['Kembalikan ke shadow board sekarang', 'Taruh di meja dulu, besok dirapikan', 'Titipkan ke rekan'], 0,
          'Disiplin mengembalikan alat setiap selesai pakai adalah inti Shitsuke.'],
        ['Kamu melihat tumpahan oli kecil saat lewat. Tindakanmu?',
          ['Abaikan, itu bukan tugasmu', 'Bersihkan atau laporkan segera', 'Tunggu petugas kebersihan datang'], 1,
          'Kebersihan adalah tanggung jawab bersama, tindakan cepat mencegah kecelakaan.'],
        ['Audit 5S mingguan akan tiba. Sikap yang tepat?',
          ['Rapikan sehari sebelumnya saja', 'Berharap auditor tidak datang', 'Memeriksa area sendiri secara rutin setiap hari'], 2,
          'Kebiasaan harian membuat area selalu siap tanpa persiapan mendadak.'],
        ['Rekan baru belum paham aturan 5S. Apa yang kamu lakukan?',
          ['Menegur keras di depan semua orang', 'Memberi contoh dan mengajaknya', 'Membiarkan belajar sendiri'], 1,
          'Memberi contoh dengan ramah membangun budaya disiplin tim.'],
        ['Kamu menemukan barang tak terpakai di area kerja. Tindakanmu?',
          ['Biarkan saja', 'Pindahkan diam-diam ke area orang lain', 'Beri red tag dan laporkan untuk diputuskan'], 2,
          'Red tag adalah cara resmi menandai barang yang perlu diputuskan nasibnya.'],
      ]),
    };
  }
}

module.exports = WorkshopArea;
