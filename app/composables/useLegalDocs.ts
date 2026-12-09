export type LegalScopeId = 'general' | 'tools' | 'extractor'

export interface LegalSection {
  heading: string
  body: string
  points?: string[]
}

export interface LegalScope {
  id: LegalScopeId
  name: string
  badge: string
  band: 'cyan' | 'blue' | 'violet'
  isLive?: boolean
  url?: string
  lastUpdated: string
  summary: string
  sections: LegalSection[]
}

export const TERMS_SCOPES: LegalScope[] = [
  {
    id: 'general',
    name: 'Madko (Umum)',
    badge: 'Umum',
    band: 'cyan',
    lastUpdated: '9 Desember 2026',
    summary:
      'Ketentuan umum ini berlaku untuk penggunaan situs utama madko.id serta seluruh aplikasi web, game, dan proyek digital di ruang Madko, selain ketentuan khusus yang berlaku pada masing-masing aplikasi.',
    sections: [
      {
        heading: '1. Ruang Lingkup Layanan',
        body: 'Madko menyediakan berbagai aplikasi untuk kebutuhan sehari-hari. Setiap rilisan di ruang Madko dapat memiliki ketentuan tambahan yang disesuaikan dengan cara kerja dan fitur masing-masing.',
      },
      {
        heading: '2. Penggunaan yang Wajar',
        body: 'Kamu bebas menggunakan aplikasi Madko untuk keperluan pribadi, belajar, maupun pekerjaan sehari-hari selama digunakan secara wajar.',
        points: [
          'Tidak menyalahgunakan layanan untuk aktivitas ilegal, spam, atau distribusi konten berbahaya.',
          'Tidak mencoba merusak, membanjiri (DDoS), atau mengganggu stabilitas infrastruktur situs Madko.',
          'Menggunakan aplikasi sesuai batas wajar peramban dan perangkatmu.',
        ],
      },
      {
        heading: '3. Hak Kekayaan Intelektual',
        body: 'Desain, merek MADKO, kode sumber antarmuka, dan materi visual situs ini adalah milik Madko. Sementara itu, seluruh dokumen, berkas, maupun data yang kamu olah menggunakan aplikasi Madko sepenuhnya tetap menjadi milikmu.',
      },
      {
        heading: '4. Ketersediaan & Penyangkalan',
        body: 'Layanan disediakan sebagaimana adanya ("as is"). Kami berusaha menjaga aplikasi berjalan stabil dan cepat, namun tidak menjamin bebas gangguan jaringan atau keterbatasan memori perangkat pengguna.',
      },
      {
        heading: '5. Pembaruan Ketentuan',
        body: 'Ketentuan ini dapat diperbarui sewaktu-waktu seiring bertambahnya aplikasi baru di ekosistem Madko. Tanggal pembaruan terbaru selalu dicantumkan di bagian atas halaman ini.',
      },
    ],
  },
  {
    id: 'tools',
    name: 'MadTools',
    badge: 'Live',
    band: 'blue',
    isLive: true,
    url: 'https://tools.madko.id',
    lastUpdated: '9 Desember 2026',
    summary:
      'Ketentuan khusus untuk penggunaan MadTools (tools.madko.id), aplikasi pengolah PDF dan konversi dokumen yang berjalan 100% lokal di browser.',
    sections: [
      {
        heading: '1. Pemrosesan Lokal di Perangkat',
        body: 'MadTools menjalankan modul WebAssembly langsung di memori peramban perangkatmu. Tidak ada unggahan berkas ke server Madko selama proses gabung, pisah, kompres, konversi, maupun tanda tangan PDF.',
      },
      {
        heading: '2. Kepemilikan & Tanggung Jawab Dokumen',
        body: 'Kamu memegang kendali dan tanggung jawab penuh atas dokumen yang kamu olah di MadTools.',
        points: [
          'Pastikan kamu memiliki hak atau izin untuk mengolah, menggabungkan, atau menandatangani dokumen tersebut.',
          'Simpan salinan cadangan berkas penting sebelum melakukan kompresi agresif atau modifikasi.',
        ],
      },
      {
        heading: '3. Tanda Tangan & Form PDF',
        body: 'Fitur tanda tangan digital visual dan pengisian form AcroForm ditujukan untuk kepraktisan dokumen harian. Keabsahan hukum tanda tangan elektronik tetap mengikuti regulasi yang berlaku di yurisdiksimu.',
      },
    ],
  },
  {
    id: 'extractor',
    name: 'MadExtractor',
    badge: 'Coming Soon',
    band: 'violet',
    isLive: false,
    lastUpdated: '9 Desember 2026 (Draf Awal)',
    summary:
      'Draf ketentuan layanan untuk MadExtractor, aplikasi arsip dan ekstraksi file (Extract, Archive, Peek before extract, Partial extract, Auto delete after extract) yang sedang dalam tahap pengembangan.',
    sections: [
      {
        heading: '1. Status Pratinjau',
        body: 'MadExtractor saat ini berstatus Coming Soon. Ketentuan final akan diperbarui dan berlaku penuh saat aplikasi resmi diluncurkan.',
      },
      {
        heading: '2. Kendali Penuh atas Arsip & File',
        body: 'Seluruh file yang kamu arsipkan atau ekstrak (termasuk saat menggunakan partial extract maupun peek before extract) sepenuhnya tetap menjadi milikmu.',
      },
      {
        heading: '3. Auto Delete After Extract',
        body: 'Jika kamu mengaktifkan fitur Auto delete after extract, file arsip sumber akan dihapus secara otomatis setelah proses ekstraksi selesai. Pastikan kamu memang tidak lagi membutuhkan salinan arsip aslinya.',
      },
    ],
  },
]

export const PRIVACY_SCOPES: LegalScope[] = [
  {
    id: 'general',
    name: 'Madko (Umum)',
    badge: 'Umum',
    band: 'cyan',
    lastUpdated: '9 Desember 2026',
    summary:
      'Madko dibangun dengan pendekatan santai dan menghormati privasi: tanpa kewajiban login, tanpa pelacakan iklan yang mengganggu, dan mengutamakan pemrosesan lokal.',
    sections: [
      {
        heading: '1. Prinsip Tanpa Wajib Login',
        body: 'Halaman utama madko.id dan aplikasi seperti MadTools dapat langsung dipakai tanpa membuat akun atau menyerahkan alamat email, nama, maupun kata sandi.',
      },
      {
        heading: '2. Preferensi di Perangkatmu',
        body: 'Untuk kenyamanan tampilan (seperti pilihan tema Terang/Gelap dan bahasa ID/EN), situs hanya menyimpan preferensi sederhana di localStorage perambanmu sendiri.',
        points: [
          'Data preferensi ini tidak pernah dikirim ke server pihak ketiga untuk profil iklan.',
          'Kamu bisa menghapusnya kapan saja lewat pengaturan bersihkan data situs di browser.',
        ],
      },
      {
        heading: '3. Tautan ke Aplikasi & Layanan Madko',
        body: 'Setiap aplikasi atau proyek di ruang Madko (seperti tools.madko.id) memiliki bagian Kebijakan Privasi masing-masing agar kamu tahu persis bagaimana datamu ditangani.',
      },
    ],
  },
  {
    id: 'tools',
    name: 'MadTools',
    badge: 'Live',
    band: 'blue',
    isLive: true,
    url: 'https://tools.madko.id',
    lastUpdated: '9 Desember 2026',
    summary:
      'Kebijakan privasi khusus MadTools (tools.madko.id): berkasmu diproses 100% di perangkatmu sendiri dan tidak pernah diunggah ke server kami.',
    sections: [
      {
        heading: '1. Nol Unggahan Berkas (Zero-Upload)',
        body: 'Saat kamu menggabungkan, memisahkan, mengompres, mengonversi, atau menandatangani PDF di MadTools, seluruh proses berjalan di memori browser menggunakan WebAssembly.',
        points: [
          'Berkas PDF, Word, Excel, atau gambar tidak pernah dikirim melalui internet ke server Madko.',
          'Kami tidak dapat melihat, membaca, menyimpan, atau menyalin isi dokumenmu.',
        ],
      },
      {
        heading: '2. Penyimpanan Sementara',
        body: 'Hasil olahan hanya berada di memori tab browser saat itu. Begitu kamu menutup atau me-refresh tab, data dokumen langsung hilang dari memori perangkat.',
      },
      {
        heading: '3. Keamanan Transmisi',
        body: 'Aset aplikasi web MadTools disajikan melalui koneksi terenkripsi HTTPS untuk memastikan kode yang berjalan di browsermu aman dan tidak dimodifikasi di tengah jalan.',
      },
    ],
  },
  {
    id: 'extractor',
    name: 'MadExtractor',
    badge: 'Coming Soon',
    band: 'violet',
    isLive: false,
    lastUpdated: '9 Desember 2026 (Draf Awal)',
    summary:
      'Draf kebijakan privasi untuk MadExtractor. Kami merancang fitur Extract, Archive, Peek before extract, Partial extract, dan Auto delete after extract dengan standar privasi yang ketat.',
    sections: [
      {
        heading: '1. Komitmen Minim Data',
        body: 'MadExtractor dirancang agar hanya memproses file arsip yang kamu pilih, tanpa menyimpan atau mengindeks isi arsip pengguna di server kami.',
      },
      {
        heading: '2. Pembersihan Otomatis',
        body: 'Dengan fitur Auto delete after extract, file arsip sumber langsung dibersihkan begitu proses ekstraksi selesai sehingga tidak menumpuk atau tertinggal.',
      },
      {
        heading: '3. Pembaruan Sebelum Rilis',
        body: 'Detail teknis lengkap mengenai pemrosesan file di MadExtractor akan diperbarui secara transparan saat aplikasi resmi meluncur.',
      },
    ],
  },
]
