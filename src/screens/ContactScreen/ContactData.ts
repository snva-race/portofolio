export interface ContactChannel {
  id: 'email' | 'github' | 'linkedin';
  label: string;
  value: string;
  href: string;
  copyable?: boolean;
}

export interface ContactContent {
  title: string;
  subtitle: string;
  copyLabel: string;
  copiedLabel: string;
  openLabel: string;
  channels: ContactChannel[];
  footerText: string;
  backToTopLabel: string;
}

export const CONTACT_DATA: Record<'id' | 'en', ContactContent> = {
  id: {
    title: 'Kontak',
    subtitle:
      'Terbuka untuk diskusi seputar infrastruktur jaringan, administrasi server, maupun peluang kolaborasi teknis.',
    copyLabel: 'Salin',
    copiedLabel: 'Tersalin',
    openLabel: 'Buka',
    channels: [
      {
        id: 'email',
        label: 'Email',
        value: 'akhmaddwiprasetyo2110@gmail.com',
        href: 'mailto:akhmaddwiprasetyo2110@gmail.com',
        copyable: true,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/snva-race',
        href: 'https://github.com/snva-race',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'Akhmad Dwi Prasetyo',
        href: 'https://www.linkedin.com/in/akhmad-dwi-prasetyo-undefined-a6b263453',
      },
    ],
    footerText: '© 2026 Akhmad Dwi Prasetyo.',
    backToTopLabel: 'Kembali ke atas',
  },
  en: {
    title: 'Contact',
    subtitle:
      'Open for discussions regarding network infrastructure, server administration, or technical collaboration.',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    openLabel: 'Open',
    channels: [
      {
        id: 'email',
        label: 'Email',
        value: 'akhmaddwiprasetyo2110@gmail.com',
        href: 'mailto:akhmaddwiprasetyo2110@gmail.com',
        copyable: true,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/snva-race',
        href: 'https://github.com/snva-race',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'Akhmad Dwi Prasetyo',
        href: 'https://www.linkedin.com/in/akhmad-dwi-prasetyo-undefined-a6b263453',
      },
    ],
    footerText: '© 2026 Akhmad Dwi Prasetyo.',
    backToTopLabel: 'Back to top',
  },
};