import { colors, radius, spacing } from '../../theme';

export const skillsStyles = {
  section: `relative w-full py-24 md:py-32 ${colors.bg.canvas}`,
  container: `${spacing.container} relative z-10 flex flex-col gap-10 md:gap-12`,

  // Header & Filter Bar
  headerRow: 'flex flex-col items-start md:flex-row md:items-end justify-between gap-6',
  headerTextWrap: 'max-w-2xl flex flex-col gap-2',
  sectionTitle: 'text-2xl sm:text-3xl font-semibold tracking-tight text-[#2B59FF]',
  sectionSubtitle: `text-base sm:text-[17px] leading-relaxed ${colors.text.secondary}`,

  filterGroup: `inline-flex items-center gap-1 p-1.5 w-fit max-w-full overflow-x-auto no-scrollbar ${colors.bg.glass} backdrop-blur-md ${colors.border.hairline} rounded-full`,
  filterBtnBase:
    'px-3 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer',
  filterBtnActive: `${colors.bg.glassActive} ${colors.text.primary} font-semibold`,
  filterBtnInactive: `${colors.text.secondary} hover:${colors.text.primary}`,

  // Grid Kartu Skill
  grid: 'grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6',
  card: `group flex flex-col justify-between gap-5 p-6 ${colors.bg.glass} backdrop-blur-md ${colors.border.hairline} ${radius.bento} transition-colors duration-200 hover:border-[#2B59FF]/45`,

  cardHeader: 'flex items-start justify-between gap-4',
  skillLeft: 'flex items-center gap-3.5 min-w-0',
  skillName: `text-base sm:text-lg font-semibold tracking-tight leading-snug ${colors.text.primary} group-hover:text-[#2B59FF] transition-colors`,
  levelBadge: 'text-xs sm:text-sm font-semibold text-[#FF7A1A] shrink-0',

  // Progress Bar
  trackWrap: 'flex flex-col gap-3',
  track:
    'w-full h-2 rounded-full overflow-hidden bg-black/[0.06] dark:bg-white/[0.08]',
  fill:
    'h-full rounded-full bg-gradient-to-r from-[#2B59FF] to-[#FF7A1A]',
  skillDesc: `text-sm leading-relaxed ${colors.text.secondary}`,
};