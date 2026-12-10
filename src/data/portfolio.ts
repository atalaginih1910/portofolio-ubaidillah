export type ProjectCategory = 'mobile-web' | 'qa' | 'design';

export type TechIconKey =
  | 'flutter'
  | 'dart'
  | 'react'
  | 'laravel'
  | 'php'
  | 'python'
  | 'tailwind'
  | 'mysql'
  | 'hive'
  | 'git'
  | 'figma'
  | 'powershell';

export interface TechStackItem {
  id: TechIconKey;
  name: string;
}

export interface TechGroup {
  id: string;
  title: string;
  items: TechStackItem[];
}

export interface TerminalCommandLine {
  command: string;
  output: string;
}

export interface StatCardItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  number: number;
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  role: string;
  summary: string;
  stack: string[];
  image: string;
  fallbackImage: string;
}

export interface OrgCardData {
  id: string;
  title: string;
  subtitle: string;
  highlights: string[];
}

export interface OrgPhotoItem {
  id: string;
  src: string;
  fileHint: string;
  title: string;
  org: string;
}

export interface HobbySlide {
  src: string;
  fileHint: string;
  caption: string;
}

export interface HobbyDeck {
  id: 'lari' | 'desain' | 'alam';
  title: string;
  tag: string;
  slides: HobbySlide[];
}

const WHATSAPP_URL =
  'https://wa.me/6282327930229?text=Halo%20Ubaidillah%2C%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi.';

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Ubaidillah Ata Aufa',
    monogram: 'U.',
    badge: 'TERSEDIA UNTUK KOLABORASI',
    subtitle: 'Siswa Kelas 12 PPLG SMKN 2 Magelang — Software Developer & QA Intern',
    metadata: 'Temanggung, 19 Oktober 2008 • Magelang, Jawa Tengah',
    bio: 'Siswa kelas ESEFTWO jurusan PPLG yang membangun aplikasi mobile/web serta menjalani PKL sebagai QA Tester sistem web SIMRS dalam 2 shift. Aktif juga di organisasi pecinta alam COSSPALA dengan kedisiplinan fisik dan eksplorasi desain visual.',
    profileImages: ['/images/profile/profile.jpg', '/images/profile.jpg'],
    contact: {
      whatsappUrl: WHATSAPP_URL,
      email: 'ubaidillahataaufa@gmail.com',
      linkedinUrl: 'https://www.linkedin.com/in/ubaidillah-ata-aufa-a62870425',
      instagramUrl: 'https://www.instagram.com/ataaufaa19_',
      githubUrl: 'https://github.com/atalaginih1910',
    },
  },

  terminal: {
    title: 'ubaidillah@portfolio ~ bash',
    lines: [
      { command: 'whoami', output: 'Ubaidillah Ata Aufa' },
      { command: 'birth', output: 'Temanggung, 19 Oktober 2008' },
      { command: 'school', output: 'SMKN 2 Magelang (XII PPLG - ESEFTWO)' },
      { command: 'role', output: 'Software Dev & QA Intern (SIMRS)' },
      { command: 'location', output: 'Magelang, Jawa Tengah' },
    ] satisfies TerminalCommandLine[],
    stats: [
      { value: '12+', label: 'Proyek & Desain' },
      { value: '2 Shift', label: 'PKL QA SIMRS' },
      { value: '100%', label: 'Dedikasi' },
    ] satisfies StatCardItem[],
    tags: ['MOBILE_DEV', 'WEB_DEV', 'QA_TESTER', 'UI_DESIGN'],
  },

  techGroups: [
    {
      id: 'languages-frameworks',
      title: 'Bahasa & Framework',
      items: [
        { id: 'flutter', name: 'Flutter' },
        { id: 'dart', name: 'Dart' },
        { id: 'react', name: 'React' },
        { id: 'laravel', name: 'Laravel' },
        { id: 'php', name: 'PHP' },
        { id: 'python', name: 'Python' },
        { id: 'tailwind', name: 'Tailwind CSS' },
      ],
    },
    {
      id: 'tools-database',
      title: 'Tools & Database',
      items: [
        { id: 'mysql', name: 'MySQL' },
        { id: 'hive', name: 'Hive' },
        { id: 'git', name: 'Git' },
        { id: 'figma', name: 'Figma' },
        { id: 'powershell', name: 'PowerShell' },
      ],
    },
  ] satisfies TechGroup[],

  projects: [
    {
      number: 1,
      id: 'inventori-gudang',
      title: 'Aplikasi Inventori Gudang',
      category: 'mobile-web',
      categoryLabel: 'Mobile & Web',
      role: 'Mobile Developer · Tim 4 Orang',
      summary:
        'Aplikasi mobile offline-first berbasis Flutter, Dart, dan Hive untuk pencatatan stok keluar-masuk barang gudang tanpa ketergantungan penuh pada koneksi internet.',
      stack: ['Flutter', 'Dart', 'Hive', 'Git'],
      image: '/images/projects/inventori-1.jpg',
      fallbackImage: '/visuals/project-inventori.svg',
    },
    {
      number: 2,
      id: 'qa-simrs',
      title: 'QA Testing SIMRS',
      category: 'qa',
      categoryLabel: 'QA & Sistem',
      role: 'QA Tester Intern · 2 Shift (FortiClient VPN)',
      summary:
        'Pengujian fungsional, edge-case testing, validasi alur input data pasien, serta audit konsistensi UI pada Sistem Informasi Manajemen Rumah Sakit berbasis web.',
      stack: ['SIMRS Web', 'Edge-Case Testing', 'FortiClient VPN', 'UI Audit'],
      image: '/images/projects/simrs-1.jpg',
      fallbackImage: '/visuals/project-simrs-qa.svg',
    },
    {
      number: 3,
      id: 'smart-trash-bin',
      title: 'Smart Trash Bin UI',
      category: 'design',
      categoryLabel: 'UI/UX & Desain',
      role: 'UI/UX Designer · Figma',
      summary:
        'Prototipe antarmuka aplikasi monitoring tempat sampah pintar berbasis sensor untuk memantau kapasitas organik, anorganik, dan status perangkat secara real-time.',
      stack: ['Figma', 'UI Prototyping', 'Design System'],
      image: '/images/projects/smart-trash-1.jpg',
      fallbackImage: '/visuals/design-smart-trash.svg',
    },
    {
      number: 4,
      id: 'visual-branding',
      title: 'Identitas Visual & Branding',
      category: 'design',
      categoryLabel: 'UI/UX & Desain',
      role: 'Graphic Designer & Illustrator',
      summary:
        'Perancangan logo Atalagi Corp, identitas kelas ESEFTWO SMKN 2 Magelang, atribut organisasi COSSPALA, hingga karya grafis kaos The Wings of Bravery.',
      stack: ['Figma', 'Canva', 'Branding', 'Illustration'],
      image: '/images/projects/branding-1.jpg',
      fallbackImage: '/visuals/design-atalagi.svg',
    },
  ] satisfies ProjectItem[],

  organizations: [
    {
      id: 'cosspala',
      title: 'COSSPALA — Pecinta Alam SMKN 2 Magelang',
      subtitle: 'Anggota Aktif & Kontributor Visual',
      highlights: [
        'Aktif dalam kegiatan lapangan, ketahanan tim, dan pengelolaan logistik.',
        'Merancang logo organisasi serta poster publikasi kegiatan COSSPALA.',
      ],
    },
    {
      id: 'eseftwo',
      title: 'Kelas ESEFTWO — XII PPLG SMKN 2 Magelang',
      subtitle: 'Identitas Angkatan · PKL 2 Shift · Peserta Tes TOEIC',
      highlights: [
        'Mendesain identitas visual kelas ESEFTWO dan proyek kolaborasi PPLG.',
        'Kemandirian anak kos mengatur waktu PKL 2 shift dan persiapan tes TOEIC.',
      ],
    },
  ] satisfies OrgCardData[],

  orgPhotos: [
    {
      id: 'cosspala-1',
      src: '/images/org/cosspala-1.jpg',
      fileHint: 'public/images/org/cosspala-1.jpg',
      title: 'Ekspedisi & Kegiatan COSSPALA',
      org: 'COSSPALA',
    },
    {
      id: 'cosspala-2',
      src: '/images/org/cosspala-2.jpg',
      fileHint: 'public/images/org/cosspala-2.jpg',
      title: 'Logo & Poster COSSPALA',
      org: 'COSSPALA',
    },
    {
      id: 'eseftwo-1',
      src: '/images/org/eseftwo-1.jpg',
      fileHint: 'public/images/org/eseftwo-1.jpg',
      title: 'Kebersamaan & Identitas ESEFTWO',
      org: 'XII PPLG',
    },
  ] satisfies OrgPhotoItem[],

  hobbyDecks: [
    {
      id: 'lari',
      title: 'Lari & Latihan Fisik',
      tag: 'Kesamaptaan Harian',
      slides: [
        {
          src: '/images/hobbies/lari-1.jpg',
          fileHint: 'public/images/hobbies/lari-1.jpg',
          caption: 'Sesi lari rutin untuk daya tahan kardio',
        },
        {
          src: '/images/hobbies/lari-2.jpg',
          fileHint: 'public/images/hobbies/lari-2.jpg',
          caption: 'Latihan bodyweight harian & persiapan fisik',
        },
      ],
    },
    {
      id: 'desain',
      title: 'Desain Grafis & Ilustrasi',
      tag: 'Apparel & Poster',
      slides: [
        {
          src: '/images/hobbies/desain-1.jpg',
          fileHint: 'public/images/hobbies/desain-1.jpg',
          caption: 'Ilustrasi kaos The Wings of Bravery',
        },
        {
          src: '/images/hobbies/desain-2.jpg',
          fileHint: 'public/images/hobbies/desain-2.jpg',
          caption: 'Desain poster & penyusunan storyboard',
        },
      ],
    },
    {
      id: 'alam',
      title: 'Kegiatan Alam Bebas',
      tag: 'COSSPALA Outdoor',
      slides: [
        {
          src: '/images/hobbies/alam-1.jpg',
          fileHint: 'public/images/hobbies/alam-1.jpg',
          caption: 'Perjalanan alam terbuka bersama tim',
        },
        {
          src: '/images/hobbies/alam-2.jpg',
          fileHint: 'public/images/hobbies/alam-2.jpg',
          caption: 'Dokumentasi puncak & navigasi lapangan',
        },
      ],
    },
  ] satisfies HobbyDeck[],
};
