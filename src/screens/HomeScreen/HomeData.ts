export interface HomeDocItem {
  id: 'cv' | 'porto-id' | 'porto-en';
  title: string;
  subtitle: string;
  href: string;
  downloadName: string;
}

export interface HomeContent {
  statusBadge: string;
  greeting: string;
  firstName: string;
  lastName: string;
  rolePrefix: string;
  roles: string[];
  resumeLabel: string;
  documents: HomeDocItem[];
  fallbackHint: string;
}

export interface SocialItem {
  id: 'linkedin' | 'github' | 'email';
  label: string;
  href: string;
}

export const HOME_DATA: Record<'id' | 'en', HomeContent> = {
  id: {
    statusBadge: 'Teknik Komputer dan Jaringan di SMKN 2 Kudus',
    greeting: 'Halo, saya',
    firstName: 'Akhmad Dwi',
    lastName: 'Prasetyo',
    rolePrefix: 'Calon Teknisi',
    roles: [
      'Jaringan dan Server',
      'Fiber Optik dan FTTH',
      'MikroTik dan LAN',
      'Infrastruktur Jaringan',
    ],
    resumeLabel: 'Unduh CV & Porto',
    documents: [
      {
        id: 'cv',
        title: 'Curriculum Vitae (CV)',
        subtitle: 'PDF • Akhmad Dwi Prasetyo',
        href: '/docs/cv.pdf',
        downloadName: 'CV_Akhmad_Dwi_Prasetyo.pdf',
      },
      {
        id: 'porto-id',
        title: 'Portofolio (Bahasa Indonesia)',
        subtitle: 'PDF • Versi ID',
        href: '/docs/portofolio-id.pdf',
        downloadName: 'Portofolio_ID_Akhmad_Dwi_Prasetyo.pdf',
      },
      {
        id: 'porto-en',
        title: 'Portofolio (Bahasa Inggris)',
        subtitle: 'PDF • Versi EN',
        href: '/docs/portofolio-en.pdf',
        downloadName: 'Portfolio_EN_Akhmad_Dwi_Prasetyo.pdf',
      },
    ],
    fallbackHint: 'Taruh public/user/user.png',
  },
  en: {
    statusBadge: 'Computer and Network Engineering at SMKN 2 Kudus',
    greeting: "Hello, I'm",
    firstName: 'Akhmad Dwi',
    lastName: 'Prasetyo',
    rolePrefix: 'Aspiring',
    roles: [
      'Network and Server Technician',
      'Fiber Optic and FTTH',
      'MikroTik and LAN',
      'Network Infrastructure',
    ],
    resumeLabel: 'Download CV & Porto',
    documents: [
      {
        id: 'cv',
        title: 'Curriculum Vitae (CV)',
        subtitle: 'PDF • Akhmad Dwi Prasetyo',
        href: '/docs/cv.pdf',
        downloadName: 'CV_Akhmad_Dwi_Prasetyo.pdf',
      },
      {
        id: 'porto-id',
        title: 'Portfolio (Indonesian)',
        subtitle: 'PDF • ID Version',
        href: '/docs/portofolio-id.pdf',
        downloadName: 'Portofolio_ID_Akhmad_Dwi_Prasetyo.pdf',
      },
      {
        id: 'porto-en',
        title: 'Portfolio (English)',
        subtitle: 'PDF • EN Version',
        href: '/docs/portofolio-en.pdf',
        downloadName: 'Portfolio_EN_Akhmad_Dwi_Prasetyo.pdf',
      },
    ],
    fallbackHint: 'Place public/user/user.png',
  },
};

export const HOME_SOCIALS: SocialItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/akhmad-dwi-prasetyo-undefined-a6b263453',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/snva-race',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:akhmaddwiprasetyo2110@gmail.com',
  },
];