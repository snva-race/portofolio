import { colors, radius, spacing } from '../../theme';

export const experienceStyles = {
  section: `relative w-full py-24 md:py-32 ${colors.bg.canvas}`,
  container: `${spacing.container} relative z-10 flex flex-col gap-10 md:gap-12`,

  // Header & Filter Bar (items-start mencegah kapsul filter melebar di mobile)
  headerRow: 'flex flex-col items-start md:flex-row md:items-end justify-between gap-6',
  headerTextWrap: 'max-w-2xl flex flex-col gap-2',
  sectionTitle: 'text-2xl sm:text-3xl font-semibold tracking-tight text-[#2B59FF]',
  sectionSubtitle: `text-base sm:text-[17px] leading-relaxed ${colors.text.secondary}`,

  filterGroup: `inline-flex items-center gap-1 p-1.5 w-fit max-w-full overflow-x-auto no-scrollbar ${colors.bg.glass} backdrop-blur-md ${colors.border.hairline} rounded-full`,
  filterBtnBase:
    'px-3 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer',
  filterBtnActive: `${colors.bg.glassActive} ${colors.text.primary} font-semibold`,
  filterBtnInactive: `${colors.text.secondary} hover:${colors.text.primary}`,

  // Section Block Wrapper
  blockGroup: 'flex flex-col gap-5',
  blockHeader: 'flex items-center gap-2.5',
  blockTitle: `text-xs font-bold tracking-wider uppercase ${colors.text.secondary}`,
  blockDivider: 'flex-1 h-px bg-black/8 dark:bg-white/10',

  // Kartu Utama PKL (Flat Glassmorphism tanpa shadow)
  featuredCard: `p-6 sm:p-8 ${colors.bg.glass} backdrop-blur-md ${colors.border.hairline} ${radius.bento} transition-colors duration-200 hover:border-[#2B59FF]/45`,
  featuredTopRow:
    'flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-black/8 dark:border-white/10',
  featuredTitleGroup: 'flex flex-col gap-1',
  featuredRole: `text-xl sm:text-2xl font-semibold tracking-tight ${colors.text.primary}`,
  featuredCompany: `text-sm sm:text-base font-medium ${colors.text.secondary}`,
  periodText: 'text-xs sm:text-sm font-semibold tracking-wide text-[#FF7A1A] shrink-0',

  // Daftar Tugas PKL
  taskList: `flex flex-col gap-3 pt-5 text-sm sm:text-[15px] leading-relaxed ${colors.text.secondary}`,
  taskItem: 'flex items-start gap-3',
  taskBullet: 'mt-2 w-1.5 h-1.5 rounded-full bg-[#2B59FF] shrink-0',

  // Grid Kartu Organisasi (2 Kolom Seimbang tanpa shadow)
  orgGrid: 'grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6',
  orgCard: `group flex flex-col gap-2.5 p-6 ${colors.bg.glass} backdrop-blur-md ${colors.border.hairline} ${radius.bento} transition-colors duration-200 hover:border-[#2B59FF]/45`,
  orgRole: `text-lg font-semibold tracking-tight leading-snug ${colors.text.primary} group-hover:text-[#2B59FF] transition-colors`,
  orgName: `text-sm font-medium ${colors.text.secondary}`,
  orgDesc: `text-sm leading-relaxed ${colors.text.secondary} pt-1`,
};