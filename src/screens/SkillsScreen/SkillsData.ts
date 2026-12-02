export type SkillCategory = 'all' | 'network' | 'hardware-web';

export interface SkillItem {
  id: 'linux' | 'mikrotik' | 'ftth' | 'iot-esp8266' | 'git';
  category: Exclude<SkillCategory, 'all'>;
  name: string;
  levelLabel: string;
  percentage: number;
  description: string;
}

export interface SkillsContent {
  title: string;
  subtitle: string;
  filters: {
    id: SkillCategory;
    label: string;
  }[];
  items: SkillItem[];
}

export const SKILLS_DATA: Record<'id' | 'en', SkillsContent> = {
  id: {
    title: 'Keahlian & Tools',
    subtitle:
      'Kompetensi teknis utama dalam administrasi jaringan, server, kelistrikan perangkat keras, serta deployment web.',
    filters: [
      { id: 'all', label: 'Semua' },
      { id: 'network', label: 'Jaringan & Server' },
      { id: 'hardware-web', label: 'Hardware & Web' },
    ],
    items: [
      {
        id: 'linux',
        category: 'network',
        name: 'Linux Server (Ubuntu / Debian / Nginx)',
        levelLabel: 'Menengah',
        percentage: 80,
        description:
          'Konfigurasi web server, manajemen hak akses berbasis CLI, serta dasar pengerasan keamanan sistem.',
      },
      {
        id: 'mikrotik',
        category: 'network',
        name: 'MikroTik (Winbox / CLI)',
        levelLabel: 'Menengah',
        percentage: 75,
        description:
          'Konfigurasi dasar router, firewall filter, NAT, manajemen bandwidth, dan layanan hotspot.',
      },
      {
        id: 'ftth',
        category: 'network',
        name: 'Maintenance & Instalasi FTTH',
        levelLabel: 'Menengah',
        percentage: 80,
        description:
          'Penarikan kabel dropcore dari ODP ke pelanggan, penyambungan kabel fiber optik, serta pengukuran redaman menggunakan OPM dan OTDR.',
      },
      {
        id: 'iot-esp8266',
        category: 'hardware-web',
        name: 'Kelistrikan dan IoT Berbasis ESP8266',
        levelLabel: 'Menengah',
        percentage: 80,
        description:
          'Perakitan mikrokontroler ESP8266 dengan modul relay, pemrograman logika kontrol pada Arduino IDE, dan integrasi kendali jarak jauh via Wi-Fi.',
      },
      {
        id: 'git',
        category: 'hardware-web',
        name: 'Git & Vercel Deployment',
        levelLabel: 'Dasar - Menengah',
        percentage: 70,
        description:
          'Pengelolaan repositori kode sumber, pelacakan riwayat perubahan, serta deployment aplikasi web statis.',
      },
    ],
  },
  en: {
    title: 'Skills & Tools',
    subtitle:
      'Core technical competencies in network administration, servers, electrical hardware, and web deployment.',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'network', label: 'Network & Server' },
      { id: 'hardware-web', label: 'Hardware & Web' },
    ],
    items: [
      {
        id: 'linux',
        category: 'network',
        name: 'Linux Server (Ubuntu / Debian / Nginx)',
        levelLabel: 'Intermediate',
        percentage: 80,
        description:
          'Web server setup, CLI-based permission management, and system hardening fundamentals.',
      },
      {
        id: 'mikrotik',
        category: 'network',
        name: 'MikroTik (Winbox / CLI)',
        levelLabel: 'Intermediate',
        percentage: 75,
        description:
          'Basic router setup, firewall rules, NAT, bandwidth management, and hotspot services.',
      },
      {
        id: 'ftth',
        category: 'network',
        name: 'FTTH Maintenance & Installation',
        levelLabel: 'Intermediate',
        percentage: 80,
        description:
          'Subscriber dropcore routing from ODP to customer premises, fiber optic cable splicing, and attenuation testing with OPM and OTDR.',
      },
      {
        id: 'iot-esp8266',
        category: 'hardware-web',
        name: 'ESP8266-Based Electrical & IoT',
        levelLabel: 'Intermediate',
        percentage: 80,
        description:
          'ESP8266 microcontroller and relay module wiring, control logic programming in Arduino IDE, and remote Wi-Fi switching integration.',
      },
      {
        id: 'git',
        category: 'hardware-web',
        name: 'Git & Vercel Deployment',
        levelLabel: 'Basic - Intermediate',
        percentage: 70,
        description:
          'Source code repository management, version history tracking, and static web application deployment.',
      },
    ],
  },
};