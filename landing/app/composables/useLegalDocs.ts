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
        heading: '5. Batasan Tanggung Jawab',
        body: 'Sejauh diizinkan oleh hukum yang berlaku, Madko tidak bertanggung jawab atas kerugian tidak langsung, insidental, maupun kehilangan data atau berkas yang timbul dari penggunaan layanan, kesalahan pemakaian, atau kendala pada perangkat pengguna.',
      },
      {
        heading: '6. Tautan & Layanan Pihak Ketiga',
        body: 'Beberapa halaman atau aplikasi Madko dapat memuat tautan ke situs atau layanan pihak ketiga. Madko tidak mengendalikan isi, ketersediaan, maupun kebijakan dari layanan pihak ketiga tersebut.',
      },
      {
        heading: '7. Pembaruan Ketentuan',
        body: 'Ketentuan ini dapat diperbarui sewaktu-waktu seiring bertambahnya aplikasi baru di ekosistem Madko. Tanggal pembaruan terbaru selalu dicantumkan di bagian atas halaman ini.',
      },
      {
        heading: '8. Kontak',
        body: 'Jika kamu memiliki pertanyaan mengenai ketentuan ini, laporan bug, atau masukan terkait layanan Madko, silakan hubungi kami melalui email di madkostudio@gmail.com.',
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
    lastUpdated: '9 Desember 2026',
    summary:
      'Ketentuan layanan untuk MadExtractor, aplikasi file manager dan utilitas arsip offline Android yang mendukung ZIP, RAR, 7Z, dan TAR.GZ dengan fitur Extract, Archive, Peek before extract, Partial extract, Auto delete after extract, serta manajemen file.',
    sections: [
      {
        heading: '1. Ruang Lingkup & Status Aplikasi',
        body: 'MadExtractor adalah aplikasi Android untuk manajemen file dan pengelolaan arsip secara offline. Ketentuan ini dapat diperbarui menyesuaikan pembaruan fitur atau rilis di Google Play.',
      },
      {
        heading: '2. Kendali Penuh atas Arsip & File',
        body: 'Seluruh operasi penelusuran folder, ekstraksi, kompresi, pindah (move), salin (copy), ubah nama (rename), pemulihan dari Trash, maupun analisis penyimpanan berjalan 100% secara lokal di perangkatmu. Semua file tetap sepenuhnya menjadi milik dan tanggung jawabmu.',
      },
      {
        heading: '3. Auto Delete After Extract & Hapus File',
        body: 'Jika kamu mengaktifkan fitur Auto delete after extract, file arsip sumber akan dihapus secara otomatis setelah proses ekstraksi selesai. Pastikan kamu sudah memeriksa hasil ekstraksi atau memiliki salinan cadangan sebelum menghapus file secara permanen.',
      },
      {
        heading: '4. Izin Penyimpanan Perangkat',
        body: 'MadExtractor memerlukan izin akses penyimpanan perangkat (termasuk All Files Access pada Android) semata-mata untuk menjalankan fungsi inti file manager dan ekstraksi arsip di direktori pilihanmu.',
      },
      {
        heading: '5. Pembelian Dalam Aplikasi (In-App Purchases)',
        body: 'MadExtractor menyediakan peningkatan opsional ke fitur Pro maupun paket dukungan yang diproses melalui Google Play Billing sesuai syarat dan ketentuan Google Play.',
      },
      {
        heading: '6. Kontak',
        body: 'Untuk pertanyaan terkait ketentuan layanan MadExtractor, silakan hubungi kami melalui email di madkostudio@gmail.com.',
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
      {
        heading: '4. Data Teknis Infrastruktur & Pihak Ketiga',
        body: 'Seperti situs web pada umumnya, infrastruktur hosting, CDN, serta penyedia aset eksternal (seperti Google Fonts) dapat menerima data teknis standar seperti alamat IP, jenis peramban (User-Agent), dan waktu akses semata-mata untuk keamanan, keandalan, dan pengiriman halaman.',
      },
      {
        heading: '5. Hak Pengguna atas Data',
        body: 'Jika di masa mendatang kamu memberikan data pribadi (misalnya saat menghubungi kami via email atau menggunakan fitur akun tertentu), kamu berhak meminta akses, perbaikan, maupun penghapusan data tersebut.',
      },
      {
        heading: '6. Pembaruan Kebijakan Privasi',
        body: 'Kebijakan privasi ini dapat diperbarui sewaktu-waktu mengikuti perkembangan layanan Madko. Tanggal pembaruan terbaru selalu ditampilkan di bagian atas dokumen ini.',
      },
      {
        heading: '7. Kontak Privasi',
        body: 'Untuk pertanyaan seputar privasi atau permintaan terkait data, kamu dapat menghubungi kami melalui email di madkostudio@gmail.com.',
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
    lastUpdated: '9 Desember 2026',
    summary:
      'Kebijakan privasi untuk MadExtractor: aplikasi file manager dan utilitas arsip offline Android tanpa iklan, tanpa analitik, dan tanpa pengumpulan file maupun metadata ke server luar.',
    sections: [
      {
        heading: '1. Pemrosesan File 100% Lokal (Offline)',
        body: 'MadExtractor adalah file manager dan utilitas arsip offline (ZIP, RAR, 7Z, TAR.GZ). Seluruh aktivitas menelusuri folder, ekstraksi, kompresi, pindah, salin, ubah nama, Trash, pendeteksi duplikat, dan analisis penyimpanan berjalan 100% secara lokal di perangkatmu.',
        points: [
          'Kami tidak mengumpulkan, mengunggah, menyimpan, atau membagikan file, folder, maupun metadata file milikmu ke server eksternal mana pun.',
          'Aplikasi ini tidak menyertakan SDK iklan maupun SDK pelacakan analitik.',
        ],
      },
      {
        heading: '2. Izin Penyimpanan yang Digunakan',
        body: 'Izin penyimpanan hanya digunakan untuk fungsi inti aplikasi atas perintahmu sendiri:',
        points: [
          'Akses Penyimpanan Penuh (All Files Access): dibutuhkan untuk menelusuri folder bebas (seperti Download, Documents, dan folder kustom), mengekstrak arsip multi-folder (termasuk RAR/7Z) secara langsung, serta mengelola file lintas direktori.',
          'Izin Baca/Tulis Penyimpanan: digunakan untuk kompatibilitas akses dan penyimpanan berkas pada versi Android yang lebih lama.',
        ],
      },
      {
        heading: '3. Pembelian Dalam Aplikasi & Keamanan Data',
        body: 'MadExtractor menggunakan Google Play Billing untuk memproses peningkatan opsional ke fitur Pro maupun paket dukungan.',
        points: [
          'Data riwayat pembelian (Purchase history) diproses oleh Google Play Billing dengan enkripsi dalam transmisi semata-mata untuk memverifikasi status Pro dan tidak dibagikan ke pihak lain.',
          'Transaksi pembayaran dan catatan pembelian dikelola oleh Google Play sesuai Kebijakan Privasi Google. Madko tidak menerima atau menyimpan nomor kartu kredit maupun detail rekening bank milikmu.',
        ],
      },
      {
        heading: '4. Layanan Pihak Ketiga',
        body: 'Layanan pihak ketiga yang digunakan hanyalah Google Play Services / Google Play Billing untuk distribusi aplikasi dan verifikasi pembelian dalam aplikasi.',
      },
      {
        heading: '5. Kontak Privasi',
        body: 'Jika kamu memiliki pertanyaan mengenai Kebijakan Privasi MadExtractor, hubungi kami melalui email di madkostudio@gmail.com atau kunjungi https://madko.id.',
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
        heading: '5. Limitation of Liability',
        body: 'To the extent permitted by applicable law, Madko is not liable for any indirect or incidental damages, or loss of data or files arising from the use of our services, user error, or issues on the user’s device.',
      },
      {
        heading: '6. Third-Party Links & Services',
        body: 'Some Madko pages or apps may contain links to third-party websites or services. Madko does not control the content, availability, or policies of those third-party services.',
      },
      {
        heading: '7. Updates to Terms',
        body: 'These terms may be updated from time to time as new apps join the Madko ecosystem. The latest update date is always listed at the top of this page.',
      },
      {
        heading: '8. Contact',
        body: 'If you have any questions about these terms, bug reports, or feedback regarding Madko services, please contact us by email at madkostudio@gmail.com.',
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
    lastUpdated: 'December 9, 2026',
    summary:
      'Terms of service for MadExtractor, an offline Android file manager and archive utility supporting ZIP, RAR, 7Z, and TAR.GZ with Extract, Archive, Peek before extract, Partial extract, Auto delete after extract, and file management.',
    sections: [
      {
        heading: '1. Scope & App Status',
        body: 'MadExtractor is an Android app for offline file management and archive handling. These terms may be updated as features evolve or upon Google Play releases.',
      },
      {
        heading: '2. Full Control Over Archives & Files',
        body: 'All directory browsing, extraction, compression, moving, copying, renaming, Trash recovery, and storage analysis happen 100% locally on your device. All files remain entirely yours and under your responsibility.',
      },
      {
        heading: '3. Auto Delete After Extract & File Deletion',
        body: 'If you enable Auto delete after extract, the source archive file will be deleted automatically once extraction completes. Make sure you have verified the extracted output or kept backups before permanently deleting files.',
      },
      {
        heading: '4. Device Storage Permissions',
        body: 'MadExtractor requires device storage permissions (including All Files Access on Android) strictly to perform core file manager and archive extraction features in directories you choose.',
      },
      {
        heading: '5. In-App Purchases',
        body: 'MadExtractor offers optional Pro upgrades and support passes processed through Google Play Billing in accordance with Google Play terms.',
      },
      {
        heading: '6. Contact',
        body: 'For questions regarding MadExtractor terms of service, please contact us by email at madkostudio@gmail.com.',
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
      {
        heading: '4. Infrastructure & Third-Party Technical Data',
        body: 'Like most websites, our hosting infrastructure, CDN, and external asset providers (such as Google Fonts) may receive standard technical data such as IP address, browser type (User-Agent), and access time strictly for security, reliability, and page delivery.',
      },
      {
        heading: '5. Your Data Rights',
        body: 'If you provide personal data in the future (for example when contacting us by email or using certain account features), you have the right to request access to, correction of, or deletion of that data.',
      },
      {
        heading: '6. Privacy Policy Updates',
        body: 'This privacy policy may be updated from time to time as Madko services evolve. The latest update date is always displayed at the top of this document.',
      },
      {
        heading: '7. Privacy Contact',
        body: 'For privacy-related questions or data requests, you can reach us by email at madkostudio@gmail.com.',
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
    lastUpdated: 'December 9, 2026',
    summary:
      'Privacy policy for MadExtractor: an offline Android file manager and archive utility with no ads, no analytics, and zero file or metadata uploads to external servers.',
    sections: [
      {
        heading: '1. 100% Local (Offline) File Processing',
        body: 'MadExtractor is an offline file manager and archive utility (ZIP, RAR, 7Z, TAR.GZ). All folder browsing, extraction, compression, moving, copying, renaming, Trash, duplicate detection, and storage analysis happen 100% locally on your device.',
        points: [
          'We do not collect, upload, store, or share your files, folders, or file metadata on any external server.',
          'The app contains no advertising SDKs and no analytics tracking SDKs.',
        ],
      },
      {
        heading: '2. Storage Permissions Used',
        body: 'Storage permissions are used strictly for core functionality at your direction:',
        points: [
          'All Files Access: required to browse arbitrary directories (such as Download, Documents, and custom folders), natively extract multi-file/multi-volume archives (such as RAR/7Z), and manage files across shared storage.',
          'Storage Read/Write Access: used for storage compatibility on older Android versions.',
        ],
      },
      {
        heading: '3. In-App Purchases & Data Safety',
        body: 'MadExtractor uses Google Play Billing to process optional Pro upgrades and support passes.',
        points: [
          'Purchase history is processed by Google Play Billing with encryption in transit solely for app functionality (verifying Pro status) and is not shared with other parties.',
          'Payment transactions and purchase records are handled securely by Google Play in accordance with Google’s Privacy Policy. Madko never receives or stores your credit card or banking details.',
        ],
      },
      {
        heading: '4. Third-Party Services',
        body: 'The only third-party service used is Google Play Services / Google Play Billing for app distribution and in-app purchase verification.',
      },
      {
        heading: '5. Privacy Contact',
        body: 'If you have any questions about this Privacy Policy for MadExtractor, contact us by email at madkostudio@gmail.com or visit https://madko.id.',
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
