import type { LocaleCode } from './useLanguage'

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
      'Ketentuan umum ini berlaku untuk penggunaan situs utama madko.id serta seluruh aplikasi yang ada di ruang Madko, selain ketentuan khusus yang berlaku pada masing-masing aplikasi.',
    sections: [
      {
        heading: '1. Ruang Lingkup Layanan',
        body: 'Madko menyediakan berbagai aplikasi untuk mempermudah kebutuhan pengguna. Setiap rilisan di ruang Madko dapat memiliki ketentuan tambahan yang disesuaikan dengan cara kerja dan fitur masing-masing.',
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
        body: 'MadTools menjalankan modul WebAssembly langsung di memori peramban perangkatmu. Tidak ada unggahan berkas ke server Madko selama proses menggabungkan, memisahkan, kompres, konversi, maupun tanda tangan PDF.',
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
      'Madko dibangun dengan tujuan untuk memudahkan pengguna serta menghormati privasi, dengan menghadirkan pengalaman yang praktis, transparan, dan tanpa pelacakan iklan yang mengganggu.',
    sections: [
      {
        heading: '1. Akses Praktis & Minim Data',
        body: 'Halaman utama madko.id dan layanan yang tidak memerlukan akun (seperti MadTools) dapat langsung dipakai tanpa registrasi. Jika ada layanan Madko yang memerlukan akun atau login, kami hanya meminta data yang memang dibutuhkan untuk menjalankan fitur tersebut.',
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

export const TERMS_SCOPES_EN: LegalScope[] = [
  {
    id: 'general',
    name: 'Madko (General)',
    badge: 'General',
    band: 'cyan',
    lastUpdated: 'December 9, 2026',
    summary:
      'These general terms apply to using the main madko.id website and all web apps, games, and digital projects in the Madko space, alongside specific terms for each individual app.',
    sections: [
      {
        heading: '1. Scope of Services',
        body: 'Madko provides various apps for everyday needs. Each release in the Madko space may have additional terms tailored to how it works and its features.',
      },
      {
        heading: '2. Fair Use',
        body: 'You are free to use Madko apps for personal, study, or daily work purposes as long as they are used reasonably.',
        points: [
          'Do not misuse the services for illegal activities, spam, or distributing harmful content.',
          'Do not attempt to damage, flood (DDoS), or disrupt the stability of Madko’s infrastructure.',
          'Use the apps within the reasonable limits of your browser and device.',
        ],
      },
      {
        heading: '3. Intellectual Property',
        body: 'The design, MADKO brand, interface source code, and visual assets of this site belong to Madko. Meanwhile, all documents, files, and data you process using Madko apps remain 100% yours.',
      },
      {
        heading: '4. Availability & Disclaimer',
        body: 'Services are provided "as is". We strive to keep the apps fast and reliable, though we cannot guarantee uninterrupted network access or accommodate device memory limitations.',
      },
      {
        heading: '5. Updates to Terms',
        body: 'These terms may be updated from time to time as new apps join the Madko ecosystem. The latest update date is always listed at the top of this page.',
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
    lastUpdated: 'December 9, 2026',
    summary:
      'Specific terms for using MadTools (tools.madko.id), a PDF processing and document conversion web app that runs 100% locally in your browser.',
    sections: [
      {
        heading: '1. Local Processing on Your Device',
        body: 'MadTools runs WebAssembly modules directly in your device browser memory. No files are uploaded to Madko servers while merging, splitting, compressing, converting, or signing PDFs.',
      },
      {
        heading: '2. Document Ownership & Responsibility',
        body: 'You hold full control and responsibility over the documents you process in MadTools.',
        points: [
          'Make sure you have the right or permission to process, merge, or sign those documents.',
          'Keep backup copies of important files before performing aggressive compression or modifications.',
        ],
      },
      {
        heading: '3. Signatures & PDF Forms',
        body: 'Visual digital signatures and AcroForm filling are intended for everyday document convenience. The legal validity of electronic signatures remains subject to the regulations in your jurisdiction.',
      },
    ],
  },
  {
    id: 'extractor',
    name: 'MadExtractor',
    badge: 'Coming Soon',
    band: 'violet',
    isLive: false,
    lastUpdated: 'December 9, 2026 (Initial Draft)',
    summary:
      'Draft terms of service for MadExtractor, an archive and file extraction app (Extract, Archive, Peek before extract, Partial extract, Auto delete after extract) currently in development.',
    sections: [
      {
        heading: '1. Preview Status',
        body: 'MadExtractor is currently marked as Coming Soon. Final terms will be updated and take full effect upon official launch.',
      },
      {
        heading: '2. Full Control Over Archives & Files',
        body: 'All files you archive or extract (including when using partial extract or peek before extract) remain entirely yours.',
      },
      {
        heading: '3. Auto Delete After Extract',
        body: 'If you enable Auto delete after extract, the source archive file will be deleted automatically once extraction completes. Make sure you no longer need the original archive copy.',
      },
    ],
  },
]

export const PRIVACY_SCOPES_EN: LegalScope[] = [
  {
    id: 'general',
    name: 'Madko (General)',
    badge: 'General',
    band: 'cyan',
    lastUpdated: 'December 9, 2026',
    summary:
      'Madko is built to make things easy for users while respecting privacy—delivering a practical, transparent experience without intrusive ad tracking.',
    sections: [
      {
        heading: '1. Practical Access & Minimal Data',
        body: 'The main madko.id site and services that do not require an account (such as MadTools) can be used directly without registration. If a Madko service requires an account or login, we only ask for the data strictly needed to run that feature.',
      },
      {
        heading: '2. Preferences on Your Device',
        body: 'For display comfort (such as Light/Dark theme and ID/EN language choice), the site only stores simple preferences in your own browser’s localStorage.',
        points: [
          'These preference values are never sent to third-party servers for ad profiling.',
          'You can clear them anytime through your browser’s site data settings.',
        ],
      },
      {
        heading: '3. Links to Madko Apps & Services',
        body: 'Each app or project in the Madko space (such as tools.madko.id) has its own Privacy Policy section so you know exactly how your data is handled.',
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
    lastUpdated: 'December 9, 2026',
    summary:
      'MadTools (tools.madko.id) privacy policy: your files are processed 100% on your own device and never uploaded to our servers.',
    sections: [
      {
        heading: '1. Zero-Upload File Processing',
        body: 'When you merge, split, compress, convert, or sign PDFs in MadTools, everything runs inside your browser memory using WebAssembly.',
        points: [
          'PDF, Word, Excel, or image files are never sent over the internet to Madko servers.',
          'We cannot view, read, store, or copy the contents of your documents.',
        ],
      },
      {
        heading: '2. Temporary Memory Only',
        body: 'Processed outputs only live in your current browser tab memory. As soon as you close or refresh the tab, document data is immediately cleared from device memory.',
      },
      {
        heading: '3. Transmission Security',
        body: 'MadTools web app assets are served over encrypted HTTPS connections to ensure the code running in your browser is safe and untampered.',
      },
    ],
  },
  {
    id: 'extractor',
    name: 'MadExtractor',
    badge: 'Coming Soon',
    band: 'violet',
    isLive: false,
    lastUpdated: 'December 9, 2026 (Initial Draft)',
    summary:
      'Draft privacy policy for MadExtractor. We are designing Extract, Archive, Peek before extract, Partial extract, and Auto delete after extract with strict privacy standards.',
    sections: [
      {
        heading: '1. Minimal Data Commitment',
        body: 'MadExtractor is designed to process only the archive files you select, without storing or indexing user archive contents on our servers.',
      },
      {
        heading: '2. Automatic Cleanup',
        body: 'With Auto delete after extract, source archive files are cleaned up immediately once extraction finishes so nothing piles up or gets left behind.',
      },
      {
        heading: '3. Pre-Release Updates',
        body: 'Full technical details on how MadExtractor processes files will be updated transparently when the app officially launches.',
      },
    ],
  },
]

export function getTermsScopes(locale: LocaleCode): LegalScope[] {
  return locale === 'en' ? TERMS_SCOPES_EN : TERMS_SCOPES
}

export function getPrivacyScopes(locale: LocaleCode): LegalScope[] {
  return locale === 'en' ? PRIVACY_SCOPES_EN : PRIVACY_SCOPES
}
