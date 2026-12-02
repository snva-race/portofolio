export type ExperienceFilter = 'all' | 'internship' | 'organization';

export interface OrganizationExperience {
  id: string;
  period: string;
  role: string;
  organization: string;
  description: string;
}

export interface InternshipExperience {
  id: string;
  period: string;
  role: string;
  company: string;
  highlights: string[];
}

export interface ExperienceContent {
  title: string;
  subtitle: string;
  filters: {
    id: ExperienceFilter;
    label: string;
  }[];
  internshipHeading: string;
  organizationHeading: string;
  internships: InternshipExperience[];
  organizations: OrganizationExperience[];
}

export const EXPERIENCE_DATA: Record<'id' | 'en', ExperienceContent> = {
  id: {
    title: 'Pengalaman',
    subtitle:
      'Riwayat praktik kerja lapangan pada penyedia layanan internet serta kontribusi aktif dalam organisasi siswa.',
    filters: [
      { id: 'all', label: 'Semua' },
      { id: 'internship', label: 'Pengalaman PKL' },
      { id: 'organization', label: 'Organisasi' },
    ],
    internshipHeading: 'Pengalaman PKL',
    organizationHeading: 'Organisasi',
    internships: [
      {
        id: 'lokanet-ftth',
        period: '11 Mei - 11 September',
        role: 'Teknisi Lapangan FTTH',
        company: 'LOKA.NET (Internet Service Provider)',
        highlights: [
          'Instalasi jaringan pelanggan baru dan penarikan kabel dropcore dari ODP ke rumah pelanggan.',
          'Pemeliharaan jaringan FTTH, deteksi gangguan, serta penyambungan jalur kabel fiber optik.',
          'Perapian jalur distribusi udara dan aktivasi awal perangkat ONT/router di sisi pelanggan.',
        ],
      },
    ],
    organizations: [
      {
        id: 'ipnu-sekretaris',
        period: '2025 - 2026',
        role: 'Sekretaris',
        organization: 'Organisasi Siswa (IPNU)',
        description:
          'Mengelola administrasi kesekretariatan, pencatatan rapat, serta koordinasi dokumen kegiatan.',
      },
      {
        id: 'osis-tik',
        period: '2024 - 2025',
        role: 'Divisi Teknologi Informasi dan Komunikasi (TIK)',
        organization: 'OSIS',
        description:
          'Mendukung kebutuhan teknis perangkat, dokumentasi digital, dan publikasi kegiatan organisasi.',
      },
    ],
  },
  en: {
    title: 'Experience',
    subtitle:
      'Field internship experience at an Internet Service Provider alongside active student organization roles.',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'internship', label: 'Internship' },
      { id: 'organization', label: 'Organization' },
    ],
    internshipHeading: 'Internship Experience',
    organizationHeading: 'Organization',
    internships: [
      {
        id: 'lokanet-ftth',
        period: 'May 11 - September 11',
        role: 'FTTH Field Technician',
        company: 'LOKA.NET (Internet Service Provider)',
        highlights: [
          'Installed new customer network connections and routed dropcore fiber cables from ODP to customer premises.',
          'Performed FTTH network maintenance, fault detection, and fiber optic cable splicing.',
          'Organized aerial distribution paths and handled initial activation of customer ONT/router devices.',
        ],
      },
    ],
    organizations: [
      {
        id: 'ipnu-sekretaris',
        period: '2025 - 2026',
        role: 'Secretary',
        organization: 'Student Organization (IPNU)',
        description:
          'Managed secretarial administration, meeting minutes, and activity document coordination.',
      },
      {
        id: 'osis-tik',
        period: '2024 - 2025',
        role: 'Information and Communication Technology (ICT) Division',
        organization: 'OSIS (Student Council)',
        description:
          'Supported technical hardware needs, digital documentation, and organizational event publications.',
      },
    ],
  },
};