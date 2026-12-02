import { colors, radius, spacing } from '../../theme';

export const projectsStyles = {
  section: `relative w-full py-24 md:py-32 ${colors.bg.canvas}`,
  container: `${spacing.container} relative z-10 flex flex-col gap-10 md:gap-12`,

  sectionTitle: 'text-2xl sm:text-3xl font-semibold tracking-tight text-[#2B59FF]',

  // Grid 3 Kartu Proyek Utama
  grid: 'grid grid-cols-1 md:grid-cols-3 gap-6',
  card: `group flex flex-col overflow-hidden ${colors.bg.glass} backdrop-blur-md ${colors.border.hairline} ${radius.bento} transition-all duration-300 hover:-translate-y-1 hover:border-[#2B59FF]/45`,

  // Thumbnail Atas
  mediaWrap:
    'relative w-full aspect-[16/10] overflow-hidden border-b border-black/8 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03]',
  mediaImg:
    'w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105',
  mediaFallback:
    'w-full h-full p-5 flex items-start justify-start bg-gradient-to-br from-[#2B59FF]/12 via-transparent to-[#FF7A1A]/10',
  mediaFallbackText: `text-sm sm:text-base font-semibold leading-snug ${colors.text.primary} opacity-80`,

  // Konten Bawah Kartu
  cardBody: 'flex flex-col justify-between flex-1 gap-5 p-6',
  textGroup: 'flex flex-col gap-2',
  categoryLabel: 'text-xs font-semibold tracking-wide text-[#FF7A1A]',
  projectTitle: `text-lg sm:text-[19px] font-semibold tracking-tight leading-snug ${colors.text.primary} group-hover:text-[#2B59FF] transition-colors`,
  projectDesc: `text-sm leading-relaxed ${colors.text.secondary}`,

  detailsBtn:
    'inline-flex items-center gap-1.5 w-fit text-sm font-semibold text-[#2B59FF] hover:text-[#FF7A1A] transition-colors cursor-pointer',

  // Modal Detail Proyek (Background Solid Biasa sesuai Theme tanpa Blur)
  modalBackdrop:
    'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 overflow-y-auto',
  modalBox: `relative w-full max-w-4xl my-auto p-6 sm:p-8 ${colors.bg.surface} ${colors.border.hairline} ${radius.bento} flex flex-col gap-7`,

  // Header Modal
  modalTopRow: 'flex items-center justify-between gap-4',
  modalTitle: `text-2xl sm:text-3xl font-bold tracking-tight ${colors.text.primary}`,
  modalCloseBtn: `p-2 rounded-full bg-black/[0.05] dark:bg-white/[0.08] ${colors.border.hairline} ${colors.text.secondary} hover:text-[#FF7A1A] transition-colors shrink-0 cursor-pointer`,

  // Isi Modal 2 Kolom
  modalContentGrid: 'grid grid-cols-1 lg:grid-cols-12 gap-7 items-center',
  modalInfoCol: 'lg:col-span-7 flex flex-col gap-5',
  modalBlock: 'flex flex-col gap-1.5',
  modalSubHeading: 'text-xs font-bold tracking-wider uppercase text-[#2B59FF]',
  modalBodyText: `text-sm sm:text-[15px] leading-relaxed ${colors.text.secondary}`,

  workList: `flex flex-col gap-2 text-sm sm:text-[15px] leading-relaxed ${colors.text.secondary}`,
  workItem: 'flex items-start gap-2.5',
  workBullet: 'mt-2 w-1.5 h-1.5 rounded-full bg-current shrink-0 opacity-75',
  workBoldLabel: `font-semibold ${colors.text.primary}`,

  // Kotak Hasil & Peralatan (Background Biasa sesuai Theme)
  resultBox: `flex flex-col gap-1.5 p-4 rounded-2xl bg-black/[0.04] dark:bg-white/[0.05] ${colors.border.hairline}`,
  resultHeading: 'text-xs font-bold tracking-wider uppercase text-[#FF7A1A]',
  resultText: `text-sm leading-relaxed ${colors.text.primary}`,

  // Kolom Foto Dokumentasi di Modal
  modalMediaCol: 'lg:col-span-5 flex flex-col gap-2.5',
  modalImgFrame: `w-full aspect-[4/3] overflow-hidden rounded-2xl ${colors.border.hairline} bg-black/5 dark:bg-white/5`,
  modalImg: 'w-full h-full object-cover object-center',
  modalCaption: `text-xs leading-relaxed text-center ${colors.text.secondary}`,
};