// Inheritance: AssemblyArea extends WorkArea (Level 2)
const WorkArea = require('./WorkArea');

class AssemblyArea extends WorkArea {
  constructor() {
    super({
      key: 'assembly', level: 2, name: 'Assembly Area', icon: '⚙️',
      tagline: 'Lini perakitan elektronik dengan meja yang berantakan.',
      sceneIcons: ['🪛', '📋', '🧤', '🔌', '💡', '🧩', '📦', '🔋'],
    });
  }

  buildChallenges() {
    return {
      seiri: { items: WorkArea.items([
        ['🪛', 'Obeng presisi yang berfungsi', false, 'Dipakai pada setiap proses perakitan.'],
        ['🍔', 'Bungkus makanan bekas', true, 'Sampah yang tidak boleh ada di stasiun kerja.'],
        ['📋', 'Instruksi kerja versi terbaru', false, 'Panduan yang sedang berlaku untuk perakitan.'],
        ['🗞️', 'Instruksi kerja versi lama yang sudah dicabut', true, 'Bisa menyebabkan salah rakit, singkirkan.'],
        ['🧤', 'Sarung tangan antistatik', false, 'APD yang dibutuhkan untuk komponen elektronik.'],
        ['🔋', 'Baterai bocor', true, 'Berbahaya dan harus dibuang dengan benar.'],
        ['💡', 'Lampu meja kerja', false, 'Dibutuhkan agar pekerjaan presisi terlihat jelas.'],
        ['🧃', 'Gelas minuman bekas', true, 'Berisiko tumpah dan merusak komponen.'],
        ['🔌', 'Kabel sesuai pesanan yang sedang dikerjakan', false, 'Bagian dari pekerjaan yang sedang berjalan.'],
        ['📱', 'Charger bekas milik pribadi', true, 'Bukan bagian dari proses kerja.'],
      ]) },
      seiton: WorkArea.seiton([
        ['🪛', 'Obeng presisi', '🧲', 'Gantungan alat tangan'],
        ['📋', 'Instruksi kerja', '📌', 'Papan instruksi kerja'],
        ['🧤', 'Sarung tangan antistatik', '📥', 'Kotak APD antistatik'],
        ['🧩', 'Komponen siap rakit', '🧪', 'Tray komponen proses'],
        ['📦', 'Produk jadi', '📤', 'Rak produk jadi siap kirim'],
      ]),
      seiso: WorkArea.seiso(['broom', 'rag', 'degreaser', 'vacuum', 'bin'], [
        ['🖥️', 'Layar inspeksi berdebu', true, 'rag', 'Permukaan layar cukup dilap lembap.'],
        ['✂️', 'Lantai penuh potongan kabel', true, 'broom', 'Potongan kecil di lantai disapu.'],
        ['🔥', 'Meja kerja dengan sisa flux yang lengket', true, 'degreaser', 'Residu lengket perlu pembersih khusus.'],
        ['🌬️', 'Ventilasi yang tertutup debu', true, 'vacuum', 'Debu halus di ventilasi paling baik disedot.'],
        ['🗑️', 'Tempat sampah komponen yang meluap', true, 'bin', 'Kosongkan dan ganti kantongnya.'],
        ['💡', 'Lampu meja yang bersih', false, null, ''],
        ['🪑', 'Kursi yang rapi dan bersih', false, null, ''],
      ]),
      seiketsu: WorkArea.mcq([
        ['Agar urutan perakitan sama di setiap operator, apa yang dipasang?',
          ['Instruksi kerja bergambar di setiap stasiun', 'Pengumuman lisan tiap pagi', 'Catatan pribadi masing-masing operator'], 0,
          'Instruksi bergambar memberi standar yang sama bagi semua operator.'],
        ['Bagaimana cara menandai wadah komponen cacat?',
          ['Dicampur dengan komponen baik', 'Wadah dan label merah khusus komponen cacat', 'Diingat saja'], 1,
          'Penandaan visual mencegah komponen cacat ikut terpakai.'],
        ['Agar stasiun kerja tidak melebar ke jalur orang lain, apa yang dibuat?',
          ['Tidak perlu aturan khusus', 'Imbauan agar hati-hati', 'Garis batas dan penandaan zona di lantai'], 2,
          'Garis batas membuat batas area terlihat dan mudah dipatuhi.'],
        ['Standar kebersihan stasiun kerja yang baik adalah...',
          ['Checklist 5 menit di akhir shift yang ditandatangani', 'Dibersihkan saat ada tamu', 'Dibersihkan saat akhir bulan'], 0,
          'Checklist rutin menjadikan kebersihan sebagai prosedur tetap.'],
        ['Bagaimana menjaga tata letak meja kerja tetap seragam?',
          ['Setiap operator bebas mengatur', 'Foto atau diagram tata letak standar ditempel di meja', 'Mengikuti kebiasaan operator senior'], 1,
          'Gambar standar membuat tata letak mudah dicek kapan saja.'],
      ]),
      shitsuke: WorkArea.mcq([
        ['Selesai merakit, ada sisa potongan kabel di meja. Apa yang dilakukan?',
          ['Biarkan, nanti ada yang membersihkan', 'Rapikan dan buang ke wadah yang tepat', 'Dorong ke pojok meja'], 1,
          'Merapikan sisa kerja segera adalah kebiasaan inti 5S.'],
        ['Label pada tray komponen terlepas. Tindakanmu?',
          ['Menunggu sampai ada yang protes', 'Biarkan, kamu sudah hafal isinya', 'Tempel ulang atau laporkan segera'], 2,
          'Label yang hilang membuat standar rusak dan memicu salah ambil.'],
        ['Produksi sedang sibuk. Bagaimana dengan checklist 5S?',
          ['Tetap diisi secara singkat', 'Dilewati dulu, dirapel akhir bulan', 'Diisi oleh orang lain'], 0,
          'Konsistensi lebih penting daripada kesempurnaan, walau sibuk tetap dilakukan.'],
        ['Supervisor mengingatkan posisi alat belum sesuai standar. Sikapmu?',
          ['Membela diri dan mengabaikan', 'Menerima masukan dan segera memperbaiki', 'Menunggu teguran kedua'], 1,
          'Menerima masukan dan memperbaiki cepat menunjukkan kedisiplinan.'],
        ['Kamu ingin menaruh minuman. Di mana tempat yang tepat?',
          ['Di samping komponen agar mudah dijangkau', 'Di atas rak produk jadi', 'Di area minum yang ditentukan'], 2,
          'Cairan harus jauh dari komponen elektronik dan ditaruh di area yang ditentukan.'],
      ]),
    };
  }
}

module.exports = AssemblyArea;
