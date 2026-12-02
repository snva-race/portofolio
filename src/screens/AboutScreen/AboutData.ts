export interface QuickNavCard {
  id: 'skills' | 'projects' | 'experience';
  targetId: 'skills' | 'projects' | 'experience';
  title: string;
  actionLabel: string;
}

export interface ProfileFrameData {
  photo: string;
  tag: string;
  name: string;
  role: string;
  ctaLabel: string;
}

export interface EducationStage {
  id: 'sd' | 'smp' | 'smk';
  period: string;
  school: string;
  photo: string;
  objectPosition?: string;
}

export interface AboutContent {
  title: string;
  introLead: string;
  introBody: string;
  profileCard: ProfileFrameData;
  navCards: QuickNavCard[];
  educationTitle: string;
  stages: EducationStage[];
}

export const ABOUT_DATA: Record<'id' | 'en', AboutContent> = {
  id: {
    title: 'Tentang Saya',
    introLead: 'Membangun infrastruktur jaringan yang stabil, aman, dan terukur.',
    introBody:
      'Saya Akhmad Dwi Prasetyo, siswa Teknik Komputer dan Jaringan di SMKN 2 Kudus. Memiliki minat mendalam pada administrasi server, routing dan switching, serta perakitan perangkat keras kelistrikan dengan tujuan berkarier sebagai Network Engineer dan System Administrator.',
    profileCard: {
      photo: '/user/user.png',
      tag: 'PROFIL',
      name: 'Akhmad Dwi Prasetyo',
      role: 'Teknik Komputer dan Jaringan, SMKN 2 Kudus',
      ctaLabel: 'Hubungi Saya',
    },
    navCards: [
      {
        id: 'skills',
        targetId: 'skills',
        title: 'Keahlian',
        actionLabel: 'Buka Keahlian',
      },
      {
        id: 'projects',
        targetId: 'projects',
        title: 'Proyek',
        actionLabel: 'Buka Proyek',
      },
      {
        id: 'experience',
        targetId: 'experience',
        title: 'Pengalaman',
        actionLabel: 'Buka Pengalaman',
      },
    ],
    educationTitle: 'Pendidikan',
    stages: [
      {
        id: 'sd',
        period: '2015 - 2021',
        school: 'SD Negeri 3 Margorejo',
        photo: '/education/sd.png',
        objectPosition: 'center center',
      },
      {
        id: 'smp',
        period: '2021 - 2024',
        school: 'SMP Negeri 2 Dawe',
        photo: '/education/smp.webp',
        objectPosition: 'center center',
      },
      {
        id: 'smk',
        period: '2024 - 2027',
        school: 'SMK Negeri 2 Kudus',
        photo: '/education/smk.jpg',
        objectPosition: 'center center',
      },
    ],
  },
  en: {
    title: 'About Me',
    introLead: 'Building stable, secure, and scalable network infrastructure.',
    introBody:
      'I am Akhmad Dwi Prasetyo, a Computer and Network Engineering student at SMKN 2 Kudus. Passionate about server administration, routing and switching, and electrical hardware tinkering. Aiming to build a career as a Network Engineer and System Administrator.',
    profileCard: {
      photo: '/user/user.png',
      tag: 'PROFILE',
      name: 'Akhmad Dwi Prasetyo',
      role: 'Computer and Network Engineering, SMKN 2 Kudus',
      ctaLabel: 'Contact Me',
    },
    navCards: [
      {
        id: 'skills',
        targetId: 'skills',
        title: 'Skills',
        actionLabel: 'Go to Skills',
      },
      {
        id: 'projects',
        targetId: 'projects',
        title: 'Projects',
        actionLabel: 'Go to Projects',
      },
      {
        id: 'experience',
        targetId: 'experience',
        title: 'Experience',
        actionLabel: 'Go to Experience',
      },
    ],
    educationTitle: 'Education',
    stages: [
      {
        id: 'sd',
        period: '2015 - 2021',
        school: 'Margorejo 3 State Elementary School',
        photo: '/education/sd.png',
        objectPosition: 'center center',
      },
      {
        id: 'smp',
        period: '2021 - 2024',
        school: 'Dawe 2 State Junior High School',
        photo: '/education/smp.webp',
        objectPosition: 'center center',
      },
      {
        id: 'smk',
        period: '2024 - 2027',
        school: 'Kudus 2 State Vocational High School',
        photo: '/education/smk.jpg',
        objectPosition: 'center center',
      },
    ],
  },
};