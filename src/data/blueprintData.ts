import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase B (Kelas 4) Mata Pelajaran Pendidikan Pancasila
 * Lingkup Materi: Aturan, Hak dan Kewajiban
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 40 butir soal Pendidikan Pancasila Kelas 4 Kurikulum Merdeka
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menjelaskan pengertian aturan beserta fungsinya dalam kehidupan bersama.',
    indikatorSoal: 'Disajikan definisi ketentuan untuk menciptakan ketertiban dan kenyamanan, peserta didik dapat menentukan istilah yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat membedakan ciri-ciri aturan tertulis dan aturan tidak tertulis di lingkungan sekitar.',
    indikatorSoal: 'Disajikan bagan perbandingan aturan tertulis dan tidak tertulis, peserta didik dapat menentukan perbedaan utamanya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat mengidentifikasi contoh aturan tidak tertulis di lingkungan rumah.',
    indikatorSoal: 'Disajikan empat contoh perilaku sehari-hari, peserta didik dapat memilih contoh penerapan aturan tidak tertulis di rumah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat mengenali bentuk kepatuhan terhadap aturan tertulis di sekolah.',
    indikatorSoal: 'Disajikan gambar siswa mengikuti upacara bendera dengan tertib, peserta didik dapat menentukan jenis aturan yang dipatuhi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menentukan cara demokratis dalam membuat kesepakatan aturan kelas.',
    indikatorSoal: 'Disajikan ilustrasi guru mengajak siswa berdiskusi menyusun aturan kelas, peserta didik dapat menentukan cara penetapan yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menerapkan makna simbol aturan di tempat umum dan sekolah.',
    indikatorSoal: 'Disajikan ilustrasi simbol aturan tempat umum, peserta didik dapat menentukan sikap tepat saat berada di perpustakaan sesuai Simbol [B].',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menjelaskan manfaat mematuhi aturan lalu lintas di masyarakat.',
    indikatorSoal: 'Disajikan gambar pejalan kaki di zebra cross dan kendaraan berhenti, peserta didik dapat menentukan manfaat menaati aturan tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat mengidentifikasi akibat melanggar aturan yang berlaku di rumah.',
    indikatorSoal: 'Disajikan kasus anak yang melanggar aturan jam tidur malam, peserta didik dapat menentukan akibat yang dialami keesokan harinya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menunjukkan sikap patuh terhadap aturan kesopanan saat bertamu.',
    indikatorSoal: 'Disajikan situasi bertamu ke rumah teman yang pintunya tertutup, peserta didik dapat menentukan tindakan sopan yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menganalisis tujuan dibuatnya aturan tertulis di lingkungan masyarakat.',
    indikatorSoal: 'Disajikan aturan wajib lapor tamu 1x24 jam di lingkungan RT, peserta didik dapat menganalisis tujuan utama aturan tersebut.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat mengevaluasi sikap yang tepat saat usulan aturan dalam musyawarah tidak diterima.',
    indikatorSoal: 'Disajikan kasus usulan denda kelas yang ditolak mayoritas teman, peserta didik dapat menentukan sikap demokratis yang tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menyimpulkan makna kepatuhan aturan atas dasar kesadaran diri.',
    indikatorSoal: 'Disajikan ilustrasi siswa tetap jujur tidak menyontek meski tanpa pengawasan guru, peserta didik dapat menyimpulkan landasan kepatuhannya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menjelaskan pengertian hak secara tepat.',
    indikatorSoal: 'Disajikan definisi sesuatu yang mutlak dimiliki dan pantas diterima sejak lahir, peserta didik dapat memilih istilah yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat mengidentifikasi pemenuhan hak anak di lingkungan rumah.',
    indikatorSoal: 'Disajikan gambar suasana belajar nyaman di rumah, peserta didik dapat menentukan hak anak yang telah terpenuhi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat membedakan contoh hak siswa di lingkungan sekolah.',
    indikatorSoal: 'Disajikan empat pernyataan aktivitas siswa di sekolah, peserta didik dapat memilih contoh hak siswa.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menerapkan prinsip keseimbangan antara hak dan kewajiban.',
    indikatorSoal: 'Disajikan bagan neraca keseimbangan hak dan kewajiban, peserta didik dapat menyimpulkan pesan utama prinsip tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat mengidentifikasi hak menyampaikan pendapat dalam diskusi kelompok.',
    indikatorSoal: 'Disajikan ilustrasi diskusi kelompok di kelas, peserta didik dapat menentukan hak anak dalam menyampaikan gagasan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menyebutkan contoh hak anak di lingkungan masyarakat.',
    indikatorSoal: 'Disajikan empat pilihan aktivitas di masyarakat, peserta didik dapat memilih contoh hak anak di lingkungan masyarakat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menerapkan sikap bertanggung jawab dalam menggunakan hak fasilitas umum sekolah.',
    indikatorSoal: 'Disajikan kasus peminjaman buku perpustakaan sekolah, peserta didik dapat menentukan tindakan menjaga hak membaca siswa lain.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat mengidentifikasi hak dasar anak atas pelayanan kesehatan dan perlindungan.',
    indikatorSoal: 'Disajikan peristiwa orang tua membawa anak berobat saat demam, peserta didik dapat menentukan jenis hak anak yang dipenuhi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menganalisis ketidakseimbangan sikap antara menuntut hak dan mengabaikan kewajiban.',
    indikatorSoal: 'Disajikan kasus anak yang menuntut uang saku lebih besar tanpa mau merapikan rumah, peserta didik dapat menganalisis kesalahannya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menjelaskan pengertian kewajiban dengan tepat.',
    indikatorSoal: 'Disajikan definisi tugas yang harus dilaksanakan dengan penuh tanggung jawab, peserta didik dapat memilih istilah yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat mengenali bentuk pelaksanaan kewajiban siswa menjaga kebersihan kelas.',
    indikatorSoal: 'Disajikan gambar siswa bekerja sama membersihkan kelas, peserta didik dapat menentukan kewajiban siswa yang sedang dilaksanakan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat mengelompokkan contoh kewajiban anak di lingkungan rumah.',
    indikatorSoal: 'Disajikan beberapa pasangan perilaku anak, peserta didik dapat memilih pasangan contoh kewajiban anak di rumah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menunjukkan perilaku disiplin melaksanakan kewajiban antre tertib di sekolah.',
    indikatorSoal: 'Disajikan situasi siswa membeli makanan di kantin saat jam istirahat, peserta didik dapat menentukan kewajiban siswa dalam antrean.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menerapkan bentuk partisipasi kewajiban anak dalam kerja bakti masyarakat.',
    indikatorSoal: 'Disajikan kegiatan kerja bakti warga membersihkan selokan, peserta didik dapat menentukan bentuk kewajiban anak kelas 4 yang sesuai.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menerapkan kewajiban menghemat energi listrik di lingkungan rumah.',
    indikatorSoal: 'Disajikan kondisi lampu teras masih menyala di pagi hari, peserta didik dapat menentukan kewajiban anak yang harus dilakukan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menganalisis dampak melalaikan kewajiban menjaga kebersihan terhadap keselamatan orang lain.',
    indikatorSoal: 'Disajikan kasus siswa terpeleset kulit pisang di koridor sekolah, peserta didik dapat menyimpulkan keterkaitan kewajiban dan keselamatan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menerapkan kewajiban menghormati guru dan menjaga ketenangan saat pembelajaran.',
    indikatorSoal: 'Disajikan kasus dua siswa mengobrol keras saat guru menjelaskan, peserta didik dapat menentukan kewajiban yang seharusnya dilakukan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat mengevaluasi hubungan antara menunaikan kewajiban belajar dengan perolehan hak siswa.',
    indikatorSoal: 'Disajikan ilustrasi siswa yang belajar tekun dan jujur, peserta didik dapat menentukan hak yang pantas diperolehnya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  31: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat mengevaluasi kebenaran pernyataan tentang contoh dan keberlakuan aturan tertulis dan tidak tertulis.',
    indikatorSoal: 'Disajikan bagan jenis aturan beserta 2 pernyataan, peserta didik dapat menentukan Benar/Salah setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 2,
  },
  32: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menentukan benar atau salah mengenai kepatuhan aturan lalu lintas di zebra cross.',
    indikatorSoal: 'Disajikan gambar tata tertib lalu lintas beserta 2 pernyataan, peserta didik dapat menentukan Benar/Salah setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 2,
  },
  33: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menilai penerapan keseimbangan antara melaksanakan kewajiban dan menerima hak.',
    indikatorSoal: 'Disajikan bagan neraca hak dan kewajiban beserta 2 pernyataan, peserta didik dapat menentukan Benar/Salah setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 2,
  },
  34: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat mengevaluasi keadilan pembagian kewajiban piket kebersihan di kelas.',
    indikatorSoal: 'Disajikan gambar piket kelas bersama beserta 2 pernyataan, peserta didik dapat menentukan Benar/Salah setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 2,
  },
  35: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menganalisis hubungan timbal balik antara kewajiban menjaga kerapian dan hak belajar nyaman di rumah.',
    indikatorSoal: 'Disajikan gambar aktivitas keluarga di rumah beserta 2 pernyataan, peserta didik dapat menentukan Benar/Salah setiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 2,
  },
  36: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menuliskan istilah untuk pedoman tingkah laku agar tercipta ketertiban bersama.',
    indikatorSoal: 'Disajikan deskripsi pedoman perilaku agar kehidupan rumah, sekolah, dan masyarakat tertib, peserta didik dapat menuliskan istilahnya.',
    levelKognitif: 'L1',
    bobotSkor: 2,
  },
  37: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menuliskan sebutan peraturan tertulis yang wajib dipatuhi warga sekolah.',
    indikatorSoal: 'Disajikan gambar upacara bendera dengan seragam rapi, peserta didik dapat menuliskan nama peraturan tertulis di sekolah.',
    levelKognitif: 'L1',
    bobotSkor: 2,
  },
  38: {
    elemen: 'Hak Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menuliskan istilah untuk sesuatu yang pantas dan mutlak diterima oleh anak.',
    indikatorSoal: 'Disajikan contoh penerimaan kasih sayang dan pelajaran, peserta didik dapat menuliskan istilah yang tepat secara singkat.',
    levelKognitif: 'L1',
    bobotSkor: 2,
  },
  39: {
    elemen: 'Kewajiban Anak di Rumah, Sekolah & Masyarakat',
    tujuanPembelajaran: 'Peserta didik dapat menuliskan istilah untuk tugas yang harus dilaksanakan dengan tanggung jawab.',
    indikatorSoal: 'Disajikan contoh pelaksanaan piket kelas dan hormat kepada orang tua, peserta didik dapat menuliskan istilahnya secara singkat.',
    levelKognitif: 'L1',
    bobotSkor: 2,
  },
  40: {
    elemen: 'Aturan di Lingkungan Sekitar',
    tujuanPembelajaran: 'Peserta didik dapat menentukan istilah pengambilan keputusan bersama untuk menyepakati aturan kelas.',
    indikatorSoal: 'Disajikan kasus penyusunan jadwal piket dan kesepakatan kelas secara adil, peserta didik dapat menuliskan istilah kegiatan berdiskusi mufakat.',
    levelKognitif: 'L3',
    bobotSkor: 2,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'PGK Kategori (Benar / Salah)';
    case 'isian':
      return 'Isian Singkat';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  if (q.type === 'isian') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : '-';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep ${q.topic} pada mata pelajaran Pendidikan Pancasila Kelas 4.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus mengenai ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : q.type === 'pg' ? 1 : 2);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('kewajiban') || t.includes('piket') || t.includes('hemat energi')) {
    return 'Kewajiban Anak di Rumah, Sekolah & Masyarakat';
  }
  if (t.includes('hak')) {
    return 'Hak Anak di Rumah, Sekolah & Masyarakat';
  }
  return 'Aturan di Lingkungan Sekitar';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0, isian: 0 };

  let totalBobot = 0;

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    totalBobot += bp.bobotSkor;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const allTypeItems = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'PGK Kategori (Benar / Salah)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
    {
      type: 'isian',
      label: 'Isian Singkat',
      count: typeCountMap.isian,
      percentage: total > 0 ? Math.round((typeCountMap.isian / total) * 100) : 0,
    },
  ];

  const typeDistribution = allTypeItems.filter((item) => item.count > 0);

  return {
    total,
    totalBobot,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
