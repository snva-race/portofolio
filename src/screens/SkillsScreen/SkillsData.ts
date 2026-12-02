export type SkillCategory = 'all' | 'network-server' | 'hardware-dev';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  levelLabel: string;
  percentage: number;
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
    title: 'Keahlian & Perangkat',
    subtitle: 'Kompetensi teknis dalam administrasi jaringan, server, kelistrikan dasar, dan pengembangan web.',
    filters: [
      { id: 'all', label: 'Semua' },
      { id: 'network-server', label: 'Jaringan & Server' },
      { id: 'hardware-dev', label: 'Perangkat Keras & Web' },
    ],
    items: [
      {
        id: 'linux-server',
        name: 'Linux Server (Ubuntu / Debian / Nginx)',
        category: 'network-server',
        levelLabel: 'Menengah',
        percentage: 80,
      },
      {
        id: 'mikrotik',
        name: 'MikroTik RouterOS (Routing, VLAN, Firewall)',
        category: 'network-server',
        levelLabel: 'Menengah',
        percentage: 80,
      },
      {
        id: 'cisco-subnetting',
        name: 'Cisco Packet Tracer & Subnetting',
        category: 'network-server',
        levelLabel: 'Mahir',
        percentage: 90,
      },
      {
        id: 'electrical-hardware',
        name: 'Kelistrikan & Troubleshooting Perangkat Keras',
        category: 'hardware-dev',
        levelLabel: 'Menengah',
        percentage: 85,
      },
      {
        id: 'git-web',
        name: 'Git, GitHub & Deployment Web Dasar',
        category: 'hardware-dev',
        levelLabel: 'Menengah',
        percentage: 75,
      },
    ],
  },
  en: {
    title: 'Skills & Tools',
    subtitle: 'Core technical competencies in network administration, servers, electrical hardware, and web deployment.',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'network-server', label: 'Network & Server' },
      { id: 'hardware-dev', label: 'Hardware & Web' },
    ],
    items: [
      {
        id: 'linux-server',
        name: 'Linux Server (Ubuntu / Debian / Nginx)',
        category: 'network-server',
        levelLabel: 'Intermediate',
        percentage: 80,
      },
      {
        id: 'mikrotik',
        name: 'MikroTik RouterOS (Routing, VLAN, Firewall)',
        category: 'network-server',
        levelLabel: 'Intermediate',
        percentage: 80,
      },
      {
        id: 'cisco-subnetting',
        name: 'Cisco Packet Tracer & Subnetting',
        category: 'network-server',
        levelLabel: 'Advanced',
        percentage: 90,
      },
      {
        id: 'electrical-hardware',
        name: 'Electrical & Hardware Troubleshooting',
        category: 'hardware-dev',
        levelLabel: 'Intermediate',
        percentage: 85,
      },
      {
        id: 'git-web',
        name: 'Git, GitHub & Basic Web Deployment',
        category: 'hardware-dev',
        levelLabel: 'Intermediate',
        percentage: 75,
      },
    ],
  },
};