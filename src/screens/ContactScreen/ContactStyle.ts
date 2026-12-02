import { colors, radius, spacing } from '../../theme';

export const contactStyles = {
  section: `relative w-full pt-24 md:pt-32 pb-16 md:pb-20 ${colors.bg.canvas}`,
  container: `${spacing.container} relative z-10 flex flex-col gap-10 md:gap-12`,

  // Header
  headerWrap: 'max-w-2xl flex flex-col gap-2',
  sectionTitle: 'text-2xl sm:text-3xl font-semibold tracking-tight text-[#2B59FF]',
  sectionSubtitle: `text-base sm:text-[17px] leading-relaxed ${colors.text.secondary}`,

  // Grid 3 Kolom Sejajar untuk Email, GitHub & LinkedIn
  channelGrid: 'grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5',
  channelCard: `flex items-center justify-between gap-4 p-5 sm:p-6 ${colors.bg.glass} backdrop-blur-md ${colors.border.hairline} ${radius.bento} transition-colors duration-200 hover:border-[#2B59FF]/45`,
  channelLeft: 'flex items-center gap-3.5 min-w-0',
  channelMeta: 'flex flex-col min-w-0',
  channelLabel: `text-xs font-medium ${colors.text.secondary}`,
  channelValue: `text-sm sm:text-[15px] font-semibold truncate ${colors.text.primary}`,

  actionPill: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${colors.bg.glassActive} ${colors.text.primary} hover:bg-[#2B59FF] hover:text-white transition-colors shrink-0 cursor-pointer`,

  // Footer Bawah
  footer:
    'pt-8 mt-4 border-t border-black/8 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4',
  footerCopy: `text-xs sm:text-sm ${colors.text.secondary}`,
  backTopBtn: `inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold ${colors.text.secondary} hover:text-[#2B59FF] transition-colors cursor-pointer`,
};