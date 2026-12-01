import { colors, radius, spacing } from '../../theme';

export const aboutStyles = {
  section: `relative w-full py-28 md:py-40 overflow-hidden ${colors.bg.canvas}`,
  container: `${spacing.container} flex flex-col gap-24 md:gap-36`,

  // Kelas Transisi In/Out saat Scroll
  revealBase: 'transition-all duration-700 ease-out will-change-transform',
  revealIn: 'opacity-100 translate-y-0 scale-100',
  revealOut: 'opacity-0 translate-y-10 scale-[0.98]',

  // Babak 1: Pernyataan Utama Editorial
  introBlock: 'max-w-4xl',
  eyebrow: 'inline-block text-xs font-mono uppercase tracking-[0.2em] text-[#FF7A1A] mb-5',
  leadHeading: `text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.12] ${colors.text.primary}`,
  leadMuted: `${colors.text.secondary} font-medium`,

  // Babak 2: Cerita Lapangan + Ilustrasi Skema Jaringan
  storyGrid: 'grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center',
  illustrationCol: 'lg:col-span-6 relative flex items-center justify-center',
  illustrationGlow:
    'absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#2B59FF]/18 blur-3xl pointer-events-none',
  illustrationWrap: `relative z-10 w-full max-w-lg ${radius.bento} p-6 sm:p-8 ${colors.bg.surface} ${colors.border.hairline}`,

  narrativeCol: 'lg:col-span-6 flex flex-col gap-5',
  narrativeTitle: `text-2xl sm:text-3xl font-bold tracking-tight ${colors.text.primary}`,
  narrativeText: `text-base sm:text-lg leading-[1.75] ${colors.text.secondary}`,

  // Babak 3: 3 Baris Fokus Kerja (Tanpa Kotak Kartu)
  pillarsWrap: 'w-full border-t border-black/10 dark:border-white/10',
  pillarRow:
    'py-8 sm:py-10 border-b border-black/10 dark:border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline group',
  pillarIndex: 'md:col-span-2 text-xs font-mono font-semibold text-[#FF7A1A]',
  pillarTitle: `md:col-span-4 text-xl sm:text-2xl font-bold tracking-tight ${colors.text.primary} group-hover:text-[#2B59FF] transition-colors`,
  pillarDesc: `md:col-span-6 text-sm sm:text-base leading-relaxed ${colors.text.secondary}`,

  // Aksi Bawah
  footerAction: 'pt-4 flex flex-wrap items-center justify-between gap-4',
  locationNote: `text-xs font-mono uppercase tracking-widest ${colors.text.secondary}`,
  ctaBtn: `inline-flex items-center gap-2.5 px-6 h-11 ${radius.pill} bg-[#2B59FF] text-white text-sm font-medium shadow-[0_10px_25px_-5px_rgba(43,89,255,0.4)] hover:bg-[#2B59FF]/90 active:scale-[0.98] transition-all cursor-pointer`,
};