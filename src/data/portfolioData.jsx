import React from 'react';

/* ==========================================================================
   DATA PORTOFOLIO RICHOU ALBERTO GANI (SMK WIKRAMA)
   Edit daftar SKILLS, EXPERIENCES, atau PROJECTS di file ini dengan mudah!
   ========================================================================== */

export const SKILLS = [
  {
    name: 'HTML5',
    filter: 'frontend',
    bg: 'linear-gradient(145deg, #F16529 0%, #D9411A 100%)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M11 8L14.8 50.5L32 55.5L49.2 50.5L53 8H11Z" fill="#FFFFFF" fillOpacity="0.16" />
        <path d="M13 10L16.3 48.2L32 52.8L47.7 48.2L51 10H13Z" stroke="#FFFFFF" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M43.5 18.5H21.2L22.2 28.8H42.5L41 43.2L32 45.8L23 43.2L22.4 36.2" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'CSS3',
    filter: 'frontend',
    bg: 'linear-gradient(145deg, #2965F1 0%, #1553C2 100%)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M11 8L14.8 50.5L32 55.5L49.2 50.5L53 8H11Z" fill="#FFFFFF" fillOpacity="0.16" />
        <path d="M13 10L16.3 48.2L32 52.8L47.7 48.2L51 10H13Z" stroke="#FFFFFF" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M21 18.5H43L41.8 29H24.5M41.8 29L40.6 43.2L32 45.8L23.4 43.2L22.8 36.5" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    filter: 'frontend',
    bg: 'linear-gradient(145deg, #F7DF1E 0%, #E5C80B 100%)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <text
          x="52%"
          y="67%"
          textAnchor="middle"
          fill="#171717"
          fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
          fontWeight="900"
          fontSize="31"
          letterSpacing="-1.5"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: 'GitHub',
    filter: 'all',
    bg: 'linear-gradient(145deg, #24292F 0%, #0D1117 100%)',
    icon: (
      <svg viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.862 8.162 6.837 9.488.5.087.688-.213.688-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.337 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.025a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.113 2.5.338 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z"
        />
      </svg>
    ),
  },
  {
    name: 'Laravel',
    filter: 'laravel',
    bg: 'linear-gradient(145deg, #FF382B 0%, #D91C11 100%)',
    icon: (
      <svg viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
        <path d="M23.642 5.43a.364.364 0 01.014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 01-.188.326L9.93 23.949a.316.316 0 01-.066.027c-.008.002-.016.008-.024.01a.348.348 0 01-.192 0c-.011-.002-.02-.008-.03-.012-.02-.008-.042-.014-.062-.025L.533 18.755a.376.376 0 01-.189-.326V2.974c0-.033.005-.066.014-.098.003-.012.01-.02.014-.032a.369.369 0 01.023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027.014-.012.027-.024.041-.034H.53L4.843.153a.376.376 0 01.377 0L9.535 2.65h.002c.014.01.027.022.04.033.014.009.026.017.037.027.013.014.022.03.033.045.008.011.019.021.024.033.01.019.017.038.023.058.004.011.01.021.013.032.01.032.015.065.015.098v9.652l3.76-2.164V5.527c0-.033.004-.066.013-.098.003-.01.01-.02.013-.032a.487.487 0 01.024-.059c.007-.012.018-.02.025-.033.012-.015.021-.03.033-.043.012-.012.025-.02.037-.028.014-.01.026-.023.041-.032h.001l4.313-2.487a.376.376 0 01.377 0l4.314 2.487h.001c.015.01.027.022.041.032.012.008.025.016.037.028.012.013.021.028.033.043.008.012.019.021.025.033.01.019.017.039.024.059.003.012.01.021.013.032zm-.74 5.032V6.179l-1.578.908-2.182 1.256v4.283zm-4.51 7.75v-4.287l-2.147 1.225-6.126 3.498v4.325zM1.093 3.624v14.588l8.273 4.761v-4.325l-4.322-2.445-.002-.003H5.04c-.014-.01-.025-.021-.04-.031-.011-.01-.024-.018-.035-.027l-.001-.002c-.01-.012-.02-.026-.03-.04-.007-.011-.016-.02-.023-.032a.363.363 0 01-.023-.056c-.004-.011-.01-.02-.013-.032a.364.364 0 01-.014-.097V5.792L2.671 4.534zm3.94-2.71L1.471 2.974l3.562 2.05 3.562-2.05zM6.98 15.163l1.992-1.147V3.624L7.394 4.534 5.612 5.56v9.814zM18.609 3.47l-3.56 2.05 3.56 2.05 3.56-2.05zm-.377 4.75l-2.182-1.256-1.577-.908v4.282l2.181 1.256 1.578.909zm-8.489 9.776l5.514-3.148 2.762-1.576-3.557-2.049-4.323 2.488-3.952 2.275z" />
      </svg>
    ),
  },
  {
    name: 'Python',
    filter: 'all',
    bg: 'linear-gradient(145deg, #1E3A5F 0%, #10233C 100%)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M31.6 10C22.2 10 22.8 14.1 22.8 14.1V19.6H32V21.5H17.2C17.2 21.5 10.5 20.8 10.5 30.8C10.5 40.8 16.4 40.4 16.4 40.4H20.3V35.2C20.3 35.2 20.1 29.2 26.2 29.2H36C36 29.2 41.5 29.3 41.5 23.9V15.4C41.5 15.4 42.3 10 31.6 10ZM26.5 13.6C27.6 13.6 28.5 14.5 28.5 15.6C28.5 16.7 27.6 17.6 26.5 17.6C25.4 17.6 24.5 16.7 24.5 15.6C24.5 14.5 25.4 13.6 26.5 13.6Z"
          fill="#4B8BBE"
        />
        <path
          d="M32.4 54C41.8 54 41.2 49.9 41.2 49.9V44.4H32V42.5H46.8C46.8 42.5 53.5 43.2 53.5 33.2C53.5 23.2 47.6 23.6 47.6 23.6H43.7V28.8C43.7 28.8 43.9 34.8 37.8 34.8H28C28 34.8 22.5 34.7 22.5 40.1V48.6C22.5 48.6 21.7 54 32.4 54ZM37.5 50.4C36.4 50.4 35.5 49.5 35.5 48.4C35.5 47.3 36.4 46.4 37.5 46.4C38.6 46.4 39.5 47.3 39.5 48.4C39.5 49.5 38.6 50.4 37.5 50.4Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: 'React',
    filter: 'frontend',
    bg: 'linear-gradient(145deg, #121A26 0%, #090E17 100%)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="4.8" fill="#61DAFB" />
        <ellipse cx="32" cy="32" rx="22" ry="8.8" stroke="#61DAFB" strokeWidth="2.8" />
        <ellipse cx="32" cy="32" rx="22" ry="8.8" stroke="#61DAFB" strokeWidth="2.8" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="22" ry="8.8" stroke="#61DAFB" strokeWidth="2.8" transform="rotate(120 32 32)" />
      </svg>
    ),
  },
  {
    name: 'PHP',
    filter: 'laravel',
    bg: 'linear-gradient(145deg, #6B78B4 0%, #48538A 100%)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="32" rx="25" ry="15" stroke="#FFFFFF" strokeWidth="2.6" fill="#FFFFFF" fillOpacity="0.14" />
        <text
          x="50%"
          y="58%"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="18.5"
        >
          php
        </text>
      </svg>
    ),
  },
  {
    name: 'MySQL',
    filter: 'laravel',
    bg: 'linear-gradient(145deg, #00758F 0%, #004E63 100%)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="19" rx="16" ry="6.5" stroke="#FFFFFF" strokeWidth="2.8" />
        <path d="M16 19V32C16 35.6 23.2 38.5 32 38.5C40.8 38.5 48 35.6 48 32V19" stroke="#FFFFFF" strokeWidth="2.8" />
        <path d="M16 32V45C16 48.6 23.2 51.5 32 51.5C40.8 51.5 48 48.6 48 45V32" stroke="#F29111" strokeWidth="2.8" />
      </svg>
    ),
  },
];

export const EXTRA_TOOLS = ['Tailwind CSS', 'Git', 'Bootstrap', 'VS Code', 'Figma'];

export const EDUCATIONS = [
  {
    period: '2025 – Sekarang',
    school: 'SMK Wikrama Bogor',
    detail: 'Pengembangan Perangkat Lunak dan Gim (PPLG)',
    current: true,
  },
  {
    period: 'SMP',
    school: 'SMP Mardi Waluya',
    detail: 'Sekolah Menengah Pertama',
    current: false,
  },
  {
    period: 'SD',
    school: 'SD Negeri Sukasari Bogor',
    detail: 'Sekolah Dasar',
    current: false,
  },
];

export const EXPERIENCES = [
  {
    period: '2025 – Sekarang',
    role: 'Fullstack Web Developer',
    place: 'Project Mandiri & Freelance',
  },
  {
    period: '2025 – Sekarang',
    role: 'Student Developer (PPLG)',
    place: 'SMK Wikrama Bogor',
  },
];

/*
 * Semua project di bawah ini sudah live di Vercel.
 * demoUrl = domain production di Vercel, repoUrl = repository di GitHub.
 * Gambar preview (1280x832) disimpan di public/assets/projects/.
 */
const screenshot = (file, alt) => (
  <img
    src={`./assets/projects/${file}`}
    alt={alt}
    width="1280"
    height="832"
    decoding="async"
    draggable="false"
  />
);

export const PROJECTS = [
  {
    id: 'laporbk',
    title: 'LaporBK',
    category: 'laravel',
    categoryLabel: 'LARAVEL FULLSTACK',
    year: '2026',
    tilt: -2.6,
    summary:
      'Layanan Bimbingan & Konseling SMK Wikrama Bogor: ajukan konsultasi, chat privat, dan lapor secara rahasia.',
    description:
      'Aplikasi "Ruang BK" untuk menghubungkan siswa, Guru BK, dan pembimbing rayon. Siswa memilih jadwal konsultasi dari slot yang kosong, mengobrol lewat chat privat, dan memantau tindak lanjut laporannya, sementara Guru BK mengelola kasus dan hasil konsultasi dari satu dashboard.',
    features: [
      'Tiga peran (Siswa, Guru BK, Pembimbing Rayon) dengan hak akses masing-masing',
      'Pengajuan konsultasi lewat kalender & slot jam kosong, online maupun tatap muka',
      'Laporan pribadi, linimasa tindak lanjut, serta ekspor PDF & Excel',
    ],
    stack: ['Laravel', 'PHP', 'Tailwind CSS', 'JavaScript'],
    demoUrl: 'https://laporbk.vercel.app',
    repoUrl: 'https://github.com/ganirichou1-lang/LAPORBK',
    preview: screenshot('laporbk.webp', 'Tampilan halaman depan LaporBK'),
  },
  {
    id: 'web-smkwikrama',
    title: 'Web SMK Wikrama',
    category: 'frontend',
    categoryLabel: 'NEXT.JS + THREE.JS',
    year: '2026',
    tilt: 2.1,
    summary:
      'Website 3D interaktif tentang sejarah dan tujuh jurusan SMK Wikrama Bogor.',
    description:
      'Website bercerita yang menampilkan kampus SMK Wikrama Bogor sebagai model 3D. Saat halaman digulir, pengunjung diajak menyusuri perjalanan sekolah sejak 1996 sampai mengenal tujuh jurusan yang ada sekarang.',
    features: [
      'Model 3D kampus di browser dengan Three.js & React Three Fiber',
      'Animasi mengikuti scroll dengan GSAP dan smooth scroll Lenis',
      'Linimasa sejarah sekolah dan pengenalan tujuh jurusan',
    ],
    stack: ['Next.js', 'TypeScript', 'Three.js', 'GSAP'],
    demoUrl: 'https://web-smkwikrama.vercel.app',
    repoUrl: 'https://github.com/ganirichou1-lang/WEB-SMKWIKRAMA',
    preview: screenshot('web-smkwikrama.webp', 'Tampilan model 3D kampus di Web SMK Wikrama'),
  },
  {
    id: 'kegiatanku',
    title: 'KegiatanKu',
    category: 'frontend',
    categoryLabel: 'NEXT.JS + TYPESCRIPT',
    year: '2026',
    tilt: -1.8,
    summary:
      'Aplikasi to-do list harian dengan maskot Piko yang bereaksi terhadap progresmu.',
    description:
      'Aplikasi pencatat kegiatan harian yang nyaman dipakai di HP, tablet, maupun desktop. Kegiatan bisa diberi kategori, prioritas, tanggal, dan jam, lalu dipantau lewat halaman kalender dan statistik. Maskot Piko punya 11 ekspresi yang berubah sesuai progres.',
    features: [
      'Tambah, ubah, centang, dan hapus kegiatan dengan tombol Urungkan',
      'Pencarian, filter, kalender, statistik, serta mode gelap / terang',
      'Data tersimpan otomatis di browser (localStorage), tanpa perlu login',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'CSS3'],
    demoUrl: 'https://kegiatanku-five.vercel.app',
    repoUrl: 'https://github.com/ganirichou1-lang/KegiatanKU',
    preview: screenshot('kegiatanku.webp', 'Tampilan beranda aplikasi KegiatanKu'),
  },
  {
    id: 'laporboss',
    title: 'LaporBoss',
    category: 'laravel',
    categoryLabel: 'LARAVEL + TAILWIND',
    year: '2026',
    tilt: 2.3,
    summary:
      'Kotak aspirasi online untuk siswa, lengkap dengan kode tiket untuk melacak statusnya.',
    description:
      'Wadah bagi siswa untuk menyampaikan ide, keluhan, dan aspirasi secara terstruktur. Setiap aspirasi mendapat kode tiket, sehingga siswa bisa memantau prosesnya dari diajukan sampai selesai tanpa harus membuat akun.',
    features: [
      'Kirim aspirasi per kategori dengan lampiran foto, tanpa login',
      'Lacak status lewat kode tiket: Menunggu, Dibaca, Diproses, Selesai',
      'Dashboard admin untuk menanggapi aspirasi dan mengelola kategori',
    ],
    stack: ['Laravel', 'PHP', 'Tailwind CSS', 'Blade'],
    demoUrl: 'https://laporboss.vercel.app',
    repoUrl: 'https://github.com/ganirichou1-lang/LAPORBOSS',
    preview: screenshot('laporboss.webp', 'Tampilan halaman depan LaporBoss'),
  },
  {
    id: 'mini-gramedia',
    title: 'Mini Gramedia',
    category: 'laravel',
    categoryLabel: 'LARAVEL E-COMMERCE',
    year: '2026',
    tilt: -2.2,
    summary:
      'Toko buku online dengan katalog, keranjang belanja, dan paket langganan.',
    description:
      'Aplikasi toko buku berbasis Laravel. Pengunjung bisa mencari buku berdasarkan judul atau penulis dan menyaringnya per kategori, sedangkan admin mengelola buku, kategori, dan paket langganan dari panel khusus.',
    features: [
      'Pencarian judul & penulis, filter kategori, dan urutkan berdasarkan harga',
      'Keranjang belanja dan paket langganan berisi kumpulan buku',
      'Panel admin untuk kelola data dengan DataTables & ekspor Excel',
    ],
    stack: ['Laravel', 'PHP', 'Tailwind CSS', 'jQuery'],
    demoUrl: 'https://mini-gramedia.vercel.app',
    repoUrl: 'https://github.com/ganirichou1-lang/mini_gramedia',
    preview: screenshot('mini-gramedia.webp', 'Tampilan halaman depan Mini Gramedia'),
  },
];
