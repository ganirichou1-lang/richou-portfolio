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
    filter: 'python',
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

export const PROJECTS = [
  {
    id: 'wikrama-elibrary',
    title: 'Wikrama E-Library',
    category: 'laravel',
    categoryLabel: 'LARAVEL FULLSTACK',
    year: '2026',
    tilt: -2.6,
    tapeTilt: 3,
    summary:
      'Sistem perpustakaan digital sekolah untuk katalog buku, peminjaman otomatis, dan laporan admin.',
    description:
      'Aplikasi web fullstack berbasis Laravel untuk memodernisasi manajemen perpustakaan sekolah di SMK Wikrama Bogor. Siswa dapat mencari buku secara instan dan memantau status peminjaman, sementara petugas mendapat dashboard statistik serta export laporan PDF.',
    features: [
      'Autentikasi multi-role (Admin, Petugas, dan Siswa) dengan Laravel Breeze',
      'Pencarian & filter kategori buku real-time plus penghitung denda otomatis',
      'Dashboard ringkasan peminjaman bulanan & export laporan ke Excel/PDF',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    demoUrl: 'https://github.com/ganirichou1-lang',
    repoUrl: 'https://github.com/ganirichou1-lang',
    preview: (
      <svg viewBox="0 0 400 260" fill="none">
        <rect width="400" height="260" fill="#11131A" />
        <rect x="0" y="0" width="84" height="260" fill="#181B25" />
        <circle cx="20" cy="20" r="4" fill="#FF5F56" />
        <circle cx="34" cy="20" r="4" fill="#FFBD2E" />
        <circle cx="48" cy="20" r="4" fill="#27C93F" />
        <rect x="14" y="44" width="56" height="10" rx="3" fill="#EE1622" />
        <rect x="14" y="66" width="48" height="7" rx="3" fill="#374151" />
        <rect x="14" y="82" width="52" height="7" rx="3" fill="#374151" />
        <rect x="14" y="98" width="42" height="7" rx="3" fill="#374151" />
        <rect x="14" y="114" width="50" height="7" rx="3" fill="#374151" />
        <text x="102" y="34" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="13">WIKRAMA E-LIBRARY</text>
        <rect x="292" y="20" width="90" height="22" rx="6" fill="#1F2433" stroke="#374151" />
        <text x="304" y="34" fill="#9CA3AF" fontFamily="sans-serif" fontSize="9">Cari buku...</text>
        <rect x="102" y="54" width="86" height="50" rx="8" fill="#1C202E" stroke="#2D3348" />
        <text x="112" y="72" fill="#9CA3AF" fontFamily="sans-serif" fontSize="8">TOTAL BUKU</text>
        <text x="112" y="93" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="18">1,248</text>
        <rect x="198" y="54" width="86" height="50" rx="8" fill="#1C202E" stroke="#2D3348" />
        <text x="208" y="72" fill="#9CA3AF" fontFamily="sans-serif" fontSize="8">DIPINJAM</text>
        <text x="208" y="93" fill="#F97316" fontFamily="sans-serif" fontWeight="800" fontSize="18">84</text>
        <rect x="294" y="54" width="88" height="50" rx="8" fill="#EE1622" />
        <text x="304" y="72" fill="#FFE4E6" fontFamily="sans-serif" fontSize="8">ANGGOTA</text>
        <text x="304" y="93" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="18">640</text>
        <rect x="102" y="118" width="280" height="124" rx="10" fill="#181C28" stroke="#2A3042" />
        <text x="116" y="138" fill="#E5E7EB" fontFamily="sans-serif" fontWeight="700" fontSize="10">Katalog Buku Terbaru</text>
        <rect x="116" y="150" width="76" height="78" rx="6" fill="#2563EB" />
        <rect x="124" y="162" width="44" height="6" rx="2" fill="#BFDBFE" />
        <rect x="124" y="173" width="56" height="4" rx="2" fill="#93C5FD" />
        <rect x="124" y="210" width="38" height="9" rx="4" fill="#1E3A8A" />
        <rect x="204" y="150" width="76" height="78" rx="6" fill="#059669" />
        <rect x="212" y="162" width="48" height="6" rx="2" fill="#A7F3D0" />
        <rect x="212" y="173" width="54" height="4" rx="2" fill="#6EE7B7" />
        <rect x="212" y="210" width="38" height="9" rx="4" fill="#064E3B" />
        <rect x="292" y="150" width="76" height="78" rx="6" fill="#7C3AED" />
        <rect x="300" y="162" width="42" height="6" rx="2" fill="#DDD6FE" />
        <rect x="300" y="173" width="52" height="4" rx="2" fill="#C4B5FD" />
        <rect x="300" y="210" width="38" height="9" rx="4" fill="#4C1D95" />
      </svg>
    ),
  },
  {
    id: 'absensi-qr-wikrama',
    title: 'Absensi Siswa QR',
    category: 'laravel',
    categoryLabel: 'LARAVEL + JS',
    year: '2026',
    tilt: 2.1,
    tapeTilt: -3,
    summary:
      'Portal absensi kelas berbasis scan QR Code dengan rekap kehadiran harian real-time.',
    description:
      'Sistem absensi digital cepat yang memanfaatkan pemindai QR langsung dari browser menggunakan JavaScript dan backend Laravel. Mengurangi antrean absensi manual dan langsung merekap persentase kehadiran per rayon/rombel.',
    features: [
      'Generate kartu QR unik per siswa otomatis dari NIS',
      'Scanner kamera real-time langsung di web browser tanpa install aplikasi',
      'Rekap hadir, izin, sakit, dan keterlambatan per minggu & semester',
    ],
    stack: ['Laravel', 'JavaScript', 'MySQL', 'CSS3'],
    demoUrl: 'https://github.com/ganirichou1-lang',
    repoUrl: 'https://github.com/ganirichou1-lang',
    preview: (
      <svg viewBox="0 0 400 260" fill="none">
        <rect width="400" height="260" fill="#F4F2EC" />
        <rect x="22" y="22" width="160" height="216" rx="14" fill="#141414" />
        <text x="42" y="48" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="11">SCAN QR ABSENSI</text>
        <rect x="42" y="64" width="120" height="120" rx="10" fill="#1F1F23" stroke="#EE1622" strokeWidth="2" strokeDasharray="6 4" />
        <rect x="58" y="80" width="24" height="24" rx="3" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="65" y="87" width="10" height="10" fill="#FFFFFF" />
        <rect x="122" y="80" width="24" height="24" rx="3" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="129" y="87" width="10" height="10" fill="#FFFFFF" />
        <rect x="58" y="144" width="24" height="24" rx="3" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="65" y="151" width="10" height="10" fill="#FFFFFF" />
        <rect x="92" y="92" width="16" height="16" fill="#EE1622" />
        <rect x="94" y="118" width="24" height="12" fill="#FFFFFF" />
        <rect x="126" y="142" width="18" height="24" fill="#FFFFFF" />
        <line x1="46" y1="124" x2="158" y2="124" stroke="#EE1622" strokeWidth="2.5" />
        <rect x="42" y="198" width="120" height="24" rx="6" fill="#16A34A" />
        <text x="64" y="214" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="700" fontSize="10">HADIR • 06:48</text>
        <rect x="200" y="22" width="178" height="216" rx="14" fill="#FFFFFF" stroke="#E5E5E0" strokeWidth="1.5" />
        <text x="216" y="48" fill="#141414" fontFamily="sans-serif" fontWeight="800" fontSize="11">REKAP ROMBEL PPLG</text>
        <rect x="216" y="64" width="146" height="36" rx="8" fill="#F9FAFB" stroke="#E5E7EB" />
        <circle cx="234" cy="82" r="10" fill="#141414" />
        <rect x="250" y="75" width="68" height="6" rx="2" fill="#1F2937" />
        <rect x="250" y="86" width="42" height="5" rx="2" fill="#9CA3AF" />
        <rect x="326" y="75" width="28" height="14" rx="7" fill="#DCFCE7" />
        <rect x="216" y="108" width="146" height="36" rx="8" fill="#F9FAFB" stroke="#E5E7EB" />
        <circle cx="234" cy="126" r="10" fill="#2563EB" />
        <rect x="250" y="119" width="60" height="6" rx="2" fill="#1F2937" />
        <rect x="250" y="130" width="46" height="5" rx="2" fill="#9CA3AF" />
        <rect x="326" y="119" width="28" height="14" rx="7" fill="#DCFCE7" />
        <rect x="216" y="152" width="146" height="36" rx="8" fill="#F9FAFB" stroke="#E5E7EB" />
        <circle cx="234" cy="170" r="10" fill="#EA580C" />
        <rect x="250" y="163" width="72" height="6" rx="2" fill="#1F2937" />
        <rect x="250" y="174" width="38" height="5" rx="2" fill="#9CA3AF" />
        <rect x="326" y="163" width="28" height="14" rx="7" fill="#FEF3C7" />
        <rect x="216" y="200" width="146" height="22" rx="6" fill="#141414" />
        <text x="242" y="215" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="700" fontSize="9">KEHADIRAN: 98.4%</text>
      </svg>
    ),
  },
  {
    id: 'pytask-automation',
    title: 'PyTask Bot & CLI',
    category: 'python',
    categoryLabel: 'PYTHON + AUTOMATION',
    year: '2025',
    tilt: -1.8,
    tapeTilt: 2,
    summary:
      'Tools Python untuk manajemen deadline tugas sekolah, otomasi file, dan pengingat jadwal.',
    description:
      'Aplikasi produktivitas berbasis Python yang menggabungkan antarmuka CLI cepat dengan mini web dashboard. Membantu pelajar mengelompokkan deadline mata pelajaran, merapikan folder tugas otomatis, dan mengirim pengingat jadwal.',
    features: [
      'CLI interaktif dengan pewarnaan status prioritas (High / Medium / Done)',
      'Auto-organizer folder project & tugas berdasarkan ekstensi file',
      'Penyimpanan lokal ringan dengan SQLite + export jadwal ke JSON/CSV',
    ],
    stack: ['Python', 'SQLite', 'HTML5', 'CSS3'],
    demoUrl: 'https://github.com/ganirichou1-lang',
    repoUrl: 'https://github.com/ganirichou1-lang',
    preview: (
      <svg viewBox="0 0 400 260" fill="none">
        <rect width="400" height="260" fill="#0D1117" />
        <rect x="18" y="18" width="364" height="224" rx="12" fill="#161B22" stroke="#30363D" strokeWidth="1.5" />
        <rect x="18" y="18" width="364" height="32" rx="12" fill="#21262D" />
        <circle cx="38" cy="34" r="5" fill="#FF5F56" />
        <circle cx="54" cy="34" r="5" fill="#FFBD2E" />
        <circle cx="70" cy="34" r="5" fill="#27C93F" />
        <text x="150" y="38" fill="#8B949E" fontFamily="monospace" fontSize="10">richou@wikrama:~/pytask</text>
        <text x="34" y="76" fill="#58A6FF" fontFamily="monospace" fontWeight="700" fontSize="11">$ python pytask.py --status</text>
        <text x="34" y="100" fill="#FFD43B" fontFamily="monospace" fontSize="10">[✓] 01. Build Laravel REST API      (DONE)</text>
        <text x="34" y="120" fill="#3FB950" fontFamily="monospace" fontSize="10">[✓] 02. Push Portfolio ke GitHub    (DONE)</text>
        <text x="34" y="140" fill="#F85149" fontFamily="monospace" fontSize="10">[!] 03. Uji Kompetensi PPLG         (HIGH)</text>
        <text x="34" y="160" fill="#C9D1D9" fontFamily="monospace" fontSize="10">[•] 04. Auto-backup database.sql    (SCHED)</text>
        <rect x="34" y="180" width="332" height="44" rx="8" fill="#0D1117" stroke="#30363D" />
        <text x="48" y="198" fill="#8B949E" fontFamily="monospace" fontSize="9">PROGRESS MINGGU INI</text>
        <rect x="48" y="206" width="248" height="8" rx="4" fill="#21262D" />
        <rect x="48" y="206" width="198" height="8" rx="4" fill="#FFD43B" />
        <text x="310" y="213" fill="#FFD43B" fontFamily="monospace" fontWeight="700" fontSize="10">80%</text>
      </svg>
    ),
  },
  {
    id: 'cashflow-pos',
    title: 'CashFlow Kasir POS',
    category: 'laravel',
    categoryLabel: 'LARAVEL + MYSQL',
    year: '2025',
    tilt: 2.3,
    tapeTilt: -2,
    summary:
      'Aplikasi kasir web (Point of Sale) untuk UMKM dengan hitung keranjang otomatis & cetak struk.',
    description:
      'Sistem Point of Sale modern berbasis web yang dirancang agar mudah dipakai kasir di layar desktop maupun tablet. Mendukung manajemen stok barang, perhitungan kembalian real-time, dan grafik omzet harian.',
    features: [
      'Keranjang transaksi cepat dengan kalkulasi subtotal, diskon, dan kembalian instan',
      'Manajemen stok otomatis berkurang setiap transaksi sukses',
      'Cetak struk transaksi bersih & grafik penjualan mingguan',
    ],
    stack: ['Laravel', 'JavaScript', 'MySQL', 'Bootstrap'],
    demoUrl: 'https://github.com/ganirichou1-lang',
    repoUrl: 'https://github.com/ganirichou1-lang',
    preview: (
      <svg viewBox="0 0 400 260" fill="none">
        <rect width="400" height="260" fill="#18181B" />
        <text x="22" y="34" fill="#FAFAFA" fontFamily="sans-serif" fontWeight="800" fontSize="12">CASHFLOW POS</text>
        <rect x="22" y="48" width="102" height="86" rx="10" fill="#27272A" />
        <rect x="32" y="58" width="82" height="40" rx="6" fill="#F97316" />
        <rect x="32" y="106" width="54" height="6" rx="2" fill="#E4E4E7" />
        <text x="32" y="126" fill="#FACC15" fontFamily="sans-serif" fontWeight="700" fontSize="9">Rp 18.000</text>
        <rect x="134" y="48" width="102" height="86" rx="10" fill="#27272A" />
        <rect x="144" y="58" width="82" height="40" rx="6" fill="#06B6D4" />
        <rect x="144" y="106" width="60" height="6" rx="2" fill="#E4E4E7" />
        <text x="144" y="126" fill="#FACC15" fontFamily="sans-serif" fontWeight="700" fontSize="9">Rp 24.000</text>
        <rect x="22" y="146" width="102" height="86" rx="10" fill="#27272A" />
        <rect x="32" y="156" width="82" height="40" rx="6" fill="#10B981" />
        <rect x="32" y="204" width="58" height="6" rx="2" fill="#E4E4E7" />
        <text x="32" y="224" fill="#FACC15" fontFamily="sans-serif" fontWeight="700" fontSize="9">Rp 15.000</text>
        <rect x="134" y="146" width="102" height="86" rx="10" fill="#27272A" />
        <rect x="144" y="156" width="82" height="40" rx="6" fill="#8B5CF6" />
        <rect x="144" y="204" width="50" height="6" rx="2" fill="#E4E4E7" />
        <text x="144" y="224" fill="#FACC15" fontFamily="sans-serif" fontWeight="700" fontSize="9">Rp 32.000</text>
        <rect x="252" y="22" width="128" height="216" rx="10" fill="#FAF9F5" />
        <text x="268" y="46" fill="#18181B" fontFamily="monospace" fontWeight="800" fontSize="11">STRUK #0482</text>
        <line x1="266" y1="56" x2="366" y2="56" stroke="#D4D4D8" strokeDasharray="3 3" />
        <text x="268" y="76" fill="#3F3F46" fontFamily="monospace" fontSize="9">2x Matcha   36k</text>
        <text x="268" y="96" fill="#3F3F46" fontFamily="monospace" fontSize="9">1x Latte    24k</text>
        <text x="268" y="116" fill="#3F3F46" fontFamily="monospace" fontSize="9">1x Croiss   18k</text>
        <line x1="266" y1="148" x2="366" y2="148" stroke="#D4D4D8" strokeDasharray="3 3" />
        <text x="268" y="170" fill="#18181B" fontFamily="sans-serif" fontWeight="800" fontSize="13">Rp 78.000</text>
        <rect x="266" y="190" width="100" height="32" rx="7" fill="#EE1622" />
        <text x="290" y="210" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="10">BAYAR ↗</text>
      </svg>
    ),
  },
  {
    id: 'kopinusa-web',
    title: 'KopiNusa Store',
    category: 'frontend',
    categoryLabel: 'REACT • CSS • JS',
    year: '2025',
    tilt: -2.2,
    tapeTilt: 2.5,
    summary:
      'Landing page kedai kopi Nusantara modern dengan animasi halus dan keranjang belanja interaktif.',
    description:
      'Website showcase & katalog online untuk brand kopi lokal Indonesia. Dibangun dengan layout responsif modern, transisi mikro yang halus, dan keranjang belanja interaktif dengan penyimpanan otomatis.',
    features: [
      'Filter menu kopi berdasarkan kategori (Espresso, Manual Brew, Signature)',
      'Drawer keranjang belanja interaktif dengan penyimpanan LocalStorage',
      'Desain responsif mobile-first dengan transisi scroll smooth',
    ],
    stack: ['React', 'HTML5', 'CSS3', 'JavaScript'],
    demoUrl: 'https://github.com/ganirichou1-lang',
    repoUrl: 'https://github.com/ganirichou1-lang',
    preview: (
      <svg viewBox="0 0 400 260" fill="none">
        <rect width="400" height="260" fill="#1F1612" />
        <circle cx="310" cy="128" r="95" fill="#D97706" fillOpacity="0.18" />
        <text x="28" y="42" fill="#FDE68A" fontFamily="sans-serif" fontWeight="800" fontSize="11" letterSpacing="2">KOPINUSA</text>
        <text x="28" y="102" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="24">ROASTED</text>
        <text x="28" y="128" fill="#F59E0B" fontFamily="sans-serif" fontWeight="900" fontSize="24">IN BOGOR.</text>
        <rect x="28" y="144" width="160" height="6" rx="3" fill="#A8A29E" />
        <rect x="28" y="156" width="128" height="6" rx="3" fill="#78716C" />
        <rect x="28" y="180" width="112" height="32" rx="16" fill="#F59E0B" />
        <text x="46" y="200" fill="#1C1917" fontFamily="sans-serif" fontWeight="800" fontSize="10">PESAN MENU ↗</text>
        <rect x="234" y="46" width="136" height="170" rx="16" fill="#2C201B" stroke="#44322A" />
        <path d="M270 100H334L326 168H278L270 100Z" fill="#F59E0B" />
        <rect x="266" y="92" width="72" height="12" rx="6" fill="#FEF3C7" />
        <circle cx="302" cy="134" r="14" fill="#1F1612" />
        <text x="262" y="196" fill="#FEF3C7" fontFamily="sans-serif" fontWeight="700" fontSize="10">ARABIKA GAYO</text>
      </svg>
    ),
  },
  {
    id: 'gitstats-board',
    title: 'GitStats Explorer',
    category: 'frontend',
    categoryLabel: 'JS + GITHUB API',
    year: '2026',
    tilt: 1.9,
    tapeTilt: -2.5,
    summary:
      'Dashboard pelacak profil, repositori, dan visualisasi bahasa pemrograman via GitHub REST API.',
    description:
      'Web app interaktif yang terhubung langsung dengan GitHub Public API untuk menampilkan profil developer, daftar repository terpopuler, serta grafik persentase bahasa pemrograman secara instan.',
    features: [
      'Pencarian username GitHub live menggunakan Async/Await Fetch API',
      'Visualisasi grafik kontribusi & distribusi bahasa pemrograman',
      'Mode dark/light otomatis & penyortiran repo berdasarkan bintang/update',
    ],
    stack: ['JavaScript', 'GitHub API', 'HTML5', 'CSS3'],
    demoUrl: 'https://github.com/ganirichou1-lang',
    repoUrl: 'https://github.com/ganirichou1-lang',
    preview: (
      <svg viewBox="0 0 400 260" fill="none">
        <rect width="400" height="260" fill="#0B0F19" />
        <rect x="22" y="22" width="356" height="44" rx="10" fill="#151C2C" stroke="#263147" />
        <circle cx="46" cy="44" r="12" fill="#38BDF8" />
        <text x="68" y="42" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="11">@ganirichou1-lang</text>
        <text x="68" y="55" fill="#94A3B8" fontFamily="monospace" fontSize="8">SMK Wikrama Bogor • 24 Public Repos</text>
        <rect x="22" y="80" width="356" height="82" rx="10" fill="#151C2C" stroke="#263147" />
        <text x="36" y="99" fill="#94A3B8" fontFamily="sans-serif" fontWeight="700" fontSize="9">GITHUB CONTRIBUTIONS</text>
        <g fill="#22C55E">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((col) => (
            <React.Fragment key={col}>
              <rect x={36 + col * 18} y={110} width="12" height="12" rx="3" opacity={((col * 37) % 10) / 10 + 0.25} />
              <rect x={36 + col * 18} y={128} width="12" height="12" rx="3" opacity={((col * 53 + 19) % 10) / 10 + 0.25} />
            </React.Fragment>
          ))}
        </g>
        <rect x="22" y="176" width="356" height="62" rx="10" fill="#151C2C" stroke="#263147" />
        <text x="36" y="196" fill="#94A3B8" fontFamily="sans-serif" fontWeight="700" fontSize="9">TOP LANGUAGES</text>
        <rect x="36" y="208" width="125" height="12" rx="6" fill="#F7DF1E" />
        <rect x="165" y="208" width="95" height="12" rx="6" fill="#FF2D20" />
        <rect x="264" y="208" width="56" height="12" rx="6" fill="#3776AB" />
        <rect x="324" y="208" width="38" height="12" rx="6" fill="#38BDF8" />
      </svg>
    ),
  },
];
