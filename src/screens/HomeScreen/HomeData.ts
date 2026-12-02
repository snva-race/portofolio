export interface HomeContent {
  statusBadge: string;
  greeting: string;
  firstName: string;
  lastName: string;
  rolePrefix: string;
  roles: string[];
  resumeLabel: string;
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
    resumeLabel: 'Pengalaman / CV',
    fallbackHint: 'Taruh public/foto.jpg',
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
    resumeLabel: 'Experience / CV',
    fallbackHint: 'Place public/foto.jpg',
  },
};

export const HOME_SOCIALS: SocialItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/akhmad-dwi-prasetyo',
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