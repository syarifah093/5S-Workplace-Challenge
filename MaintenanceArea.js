// Inheritance: MaintenanceArea extends WorkArea (Level 3)
const WorkArea = require('./WorkArea');

class MaintenanceArea extends WorkArea {
  constructor() {
    super({
      key: 'maintenance', level: 3, name: 'Maintenance Area', icon: '🔩',
      tagline: 'Ruang perawatan mesin dengan pelumas dan perkakas berserakan.',
      sceneIcons: ['🛢️', '📘', '🔦', '🧯', '🧰', '🔌', '⚙️', '🧪'],
    });
  }

  buildChallenges() {
    return {
      seiri: { items: WorkArea.items([
        ['🔧', 'Kunci torsi yang sudah dikalibrasi', false, 'Alat utama untuk pekerjaan perawatan.'],
        ['🧪', 'Kemasan oli kedaluwarsa dan bocor', true, 'Berbahaya dan tidak layak pakai.'],
        ['📘', 'Jadwal perawatan mesin terbaru', false, 'Acuan kerja yang sedang berlaku.'],
        ['⚙️', 'Suku cadang bekas yang rusak total', true, 'Tidak bisa dipakai lagi, bukan untuk disimpan di area kerja.'],
        ['🛢️', 'Pelumas yang sesuai spesifikasi mesin', false, 'Dibutuhkan untuk perawatan rutin.'],
        ['📄', 'Manual mesin lama yang sudah tidak dipakai', true, 'Informasinya sudah tidak berlaku.'],
        ['🔦', 'Senter kerja yang menyala', false, 'Membantu inspeksi bagian gelap mesin.'],
        ['🪣', 'Ember bocor', true, 'Tidak bisa dipakai dan hanya memakan tempat.'],
        ['🔌', 'Multimeter yang berfungsi', false, 'Alat uji yang dipakai pada pemeriksaan kelistrikan.'],
        ['🧵', 'Majun yang sangat kotor dan berminyak', true, 'Berisiko terbakar, harus dibuang sesuai prosedur.'],
      ]) },
      seiton: WorkArea.seiton([
        ['🛢️', 'Pelumas', '🏷️', 'Rak pelumas berlabel jenis'],
        ['📘', 'Jadwal perawatan', '🗓️', 'Papan jadwal perawatan'],
        ['🔌', 'Multimeter', '🧪', 'Panel alat uji'],
        ['🧯', 'APAR', '🚪', 'Titik APAR dengan penanda lantai'],
        ['🔧', 'Kunci torsi', '🛒', 'Troli perkakas perawatan'],
      ]),
      seiso: WorkArea.seiso(['broom', 'rag', 'degreaser', 'sorbent', 'vacuum', 'bin'], [
        ['🛢️', 'Lantai licin bekas tumpahan pelumas', true, 'sorbent', 'Tumpahan cair perlu diserap.'],
        ['⚙️', 'Permukaan mesin berminyak dan berdebu', true, 'degreaser', 'Minyak dan debu menempel, gunakan degreaser.'],
        ['🕳️', 'Kolong mesin yang berdebu tebal', true, 'vacuum', 'Debu di sela sempit lebih mudah disedot.'],
        ['🗑️', 'Tong majun kotor yang penuh', true, 'bin', 'Majun kotor harus dibuang dengan benar.'],
        ['🎛️', 'Panel kontrol berdebu', true, 'rag', 'Panel cukup dilap dengan lembut.'],
        ['🔦', 'Rak senter yang bersih dan kering', false, null, ''],
        ['🪜', 'Tangga servis yang rapi dan bersih', false, null, ''],
      ]),
      seiketsu: WorkArea.mcq([
        ['Bagaimana membedakan jenis pelumas agar tidak tertukar?',
          ['Mengandalkan warna cairan saja', 'Kode warna dan label jenis pada setiap wadah', 'Bertanya ke rekan tiap kali'], 1,
          'Label dan kode warna adalah standar visual yang mencegah salah pakai.'],
        ['Agar hasil inspeksi mesin konsisten, apa yang dibuat?',
          ['Format checklist inspeksi yang sama untuk semua teknisi', 'Catatan bebas tiap teknisi', 'Inspeksi hanya berdasarkan firasat'], 0,
          'Format yang sama memudahkan perbandingan dan tindak lanjut.'],
        ['Titik pengecekan mesin sebaiknya diberi...',
          ['Tidak perlu tanda apa pun', 'Catatan di buku pribadi', 'Stiker penanda dan batas normal yang terlihat jelas'], 2,
          'Visual control membuat kondisi tidak normal langsung terlihat.'],
        ['Bagaimana standar menangani tumpahan pelumas?',
          ['Setiap orang menangani dengan caranya sendiri', 'Prosedur tertulis dan spill kit di dekat area', 'Ditunggu sampai mengering'], 1,
          'Prosedur dan perlengkapan yang siap membuat penanganan cepat dan seragam.'],
        ['Agar troli perkakas tidak menghalangi jalur, apa yang dibuat?',
          ['Garis penanda posisi parkir troli', 'Troli dibiarkan di mana saja', 'Troli ditaruh di depan pintu'], 0,
          'Penanda posisi membuat lokasi troli standar dan mudah dikenali.'],
      ]),
      shitsuke: WorkArea.mcq([
        ['Selesai servis, ada sisa majun dan oli di lantai. Apa yang dilakukan?',
          ['Meninggalkan area, lanjut pekerjaan lain', 'Menyuruh orang lain membersihkan', 'Rapikan dan bersihkan sebelum meninggalkan area'], 2,
          'Area dikembalikan ke kondisi standar sebelum ditinggalkan.'],
        ['Kondisi mesin tidak sesuai standar visual. Tindakanmu?',
          ['Laporkan dan perbaiki sesuai prosedur', 'Abaikan selama mesin masih jalan', 'Cukup catat di kepala'], 0,
          'Penyimpangan harus ditindaklanjuti, bukan dibiarkan.'],
        ['Kamu terburu-buru pulang di akhir shift. Apa yang tetap dilakukan?',
          ['Langsung pulang', '5 menit 5S: rapikan dan periksa area', 'Titipkan ke shift berikutnya'], 1,
          'Rutinitas singkat di akhir shift menjaga kebiasaan.'],
        ['Audit menemukan beberapa temuan di areamu. Sikap yang tepat?',
          ['Menunggu audit berikutnya', 'Menyalahkan auditor', 'Menindaklanjuti temuan sampai tuntas'], 2,
          'Tindak lanjut sampai tuntas menunjukkan komitmen berkelanjutan.'],
        ['Kamu punya ide agar penataan alat lebih efisien. Apa yang dilakukan?',
          ['Simpan sendiri', 'Ajukan sebagai usulan perbaikan (kaizen)', 'Ubah penataan diam-diam'], 1,
          'Usulan perbaikan membuat standar terus berkembang bersama tim.'],
      ]),
    };
  }
}

module.exports = MaintenanceArea;
