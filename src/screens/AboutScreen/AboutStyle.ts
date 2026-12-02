import { colors, radius, spacing } from '../../theme';

export const aboutStyles = {
  section: `relative w-full pt-28 md:pt-36 ${colors.bg.canvas}`,
  container: `${spacing.container} relative z-10 flex flex-col gap-16 md:gap-24`,

  // Layout Split 2 Kolom: Kiri Teks About Me, Kanan Slanted Layered Photo Card
  introGrid:
    'grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center',
  introLeft: 'lg:col-span-7 flex flex-col gap-4',
  sectionTitle: 'text-2xl sm:text-3xl font-semibold tracking-tight text-[#2B59FF]',
  introLead: `text-xl sm:text-2xl md:text-[26px] font-medium tracking-tight leading-[1.35] ${colors.text.primary}`,
  introBody: `text-base sm:text-[17px] leading-[1.75] ${colors.text.secondary}`,

  // Kolom Kartu Foto
  profileCardCol: 'lg:col-span-5 flex justify-center lg:justify-center lg:pr-6 py-2',
  profileCardStage: 'relative w-[270px] sm:w-[295px] h-[380px] sm:h-[415px] select-none',
  profileCardBackLayer: `absolute inset-0 translate-x-3.5 translate-y-2.5 -rotate-[2deg] -skew-x-3 rounded-[28px] ${colors.bg.surface} ${colors.border.hairline} opacity-80`,
  profileCardMain: `group relative w-full h-full -rotate-[2deg] -skew-x-3 rounded-[28px] overflow-hidden border-2 border-[#1E293B]/80 dark:border-white/25 bg-[radial-gradient(circle_at_50%_25%,rgba(43,89,255,0.28),rgba(15,23,42,0.96)_72%)] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:rotate-0 hover:skew-x-0`,
  profileCardInner:
    'relative w-[108%] h-full -left-[4%] skew-x-3 transition-transform duration-300 group-hover:skew-x-0 group-hover:w-full group-hover:left-0',
  profilePhoto:
    'w-full h-full object-contain object-bottom pt-5 px-2 drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:scale-105',
  profileTopIcons:
    'absolute top-4 right-5 z-20 flex items-center gap-1.5 text-white/80',
  profileBottomShade:
    'absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/88 to-transparent z-10',
  profileBottomContent:
    'absolute inset-x-0 bottom-0 z-20 p-5 flex flex-col gap-3',
  profileMetaRow: 'flex items-center justify-between gap-2',
  profileTag:
    'inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] uppercase text-white/75',
  profileCtaBtn:
    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#0F172A] text-xs font-semibold shadow-sm hover:bg-[#2B59FF] hover:text-white transition-colors cursor-pointer',
  profileName: 'text-sm font-bold text-white leading-snug',
  profileRole: 'text-xs text-white/75 leading-relaxed',
  profileIndicators: 'flex items-center justify-center gap-1.5 pt-1',

  // 3 Card Live Preview (Skills, Projects, Experience)
  previewGrid: 'grid grid-cols-1 md:grid-cols-3 gap-6 pb-20 md:pb-28',
  previewCard: `group flex flex-col overflow-hidden ${colors.bg.glass} backdrop-blur-md ${colors.border.hairline} ${radius.bento} transition-all duration-300 hover:-translate-y-1 hover:border-[#2B59FF]/45`,
  previewWindow: `relative w-full h-48 sm:h-52 overflow-hidden border-b border-black/8 dark:border-white/10 ${colors.bg.canvas}`,
  previewTopBar:
    'relative z-20 flex items-center justify-between px-3.5 py-2 border-b border-black/6 dark:border-white/8 bg-black/[0.02] dark:bg-white/[0.02]',
  previewDots: 'flex items-center gap-1.5',
  previewRouteBadge: `text-[10px] font-medium tracking-wide ${colors.text.secondary}`,
  previewScalerWrap:
    'relative w-full h-full overflow-hidden pointer-events-none select-none',
  previewScaledCanvas:
    'w-[1200px] h-[760px] origin-top-left scale-[0.28] sm:scale-[0.31] md:scale-[0.26] lg:scale-[0.30] transition-transform duration-500 group-hover:scale-[0.315]',
  previewBottomFade:
    'pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--bg-canvas)]/90 to-transparent z-10',
  previewFooter: 'flex items-center justify-between gap-3 px-5 py-4',
  previewTitle: `text-base sm:text-lg font-semibold tracking-tight ${colors.text.primary}`,
  previewActionBtn: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${colors.bg.glassActive} ${colors.text.accent} group-hover:bg-[#2B59FF] group-hover:text-white transition-colors cursor-pointer`,

  // Bagian Education Full-Screen Scrollytelling
  eduWrapper: 'relative w-full',
  eduStickyBg:
    'pointer-events-none sticky top-0 left-0 w-full h-[100dvh] overflow-hidden z-0',
  bgPhotoImg:
    'w-full h-full object-cover object-center opacity-55 dark:opacity-45 [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]',
  bgOverlayGradient:
    'absolute inset-0 bg-gradient-to-r from-[var(--bg-canvas)]/90 via-[var(--bg-canvas)]/30 to-transparent',

  // Konten Utama di atas Background Full-Screen
  eduForeground: `${spacing.container} relative z-10 -mt-[85dvh] pb-[45dvh] flex flex-col gap-12`,
  eduHeading: 'text-2xl sm:text-3xl font-semibold tracking-tight text-[#FF7A1A]',

  // Garis Alur Panjang
  timelineCol: 'relative w-full pl-8 sm:pl-12 pt-[35dvh] pb-36',
  svgTrack: 'pointer-events-none absolute left-1 sm:left-2 top-0 bottom-12 w-[3px] h-[calc(100%-3rem)]',
  stagesList: 'relative flex flex-col gap-52 sm:gap-64',

  // Card Item Jenjang Sekolah
  stageItemBase: `relative w-fit max-w-full cursor-pointer select-none px-3.5 py-2.5 sm:px-4 sm:py-3 ${radius.bento} transition-colors duration-200`,
  stageItemActive: `${colors.bg.glass} backdrop-blur-md ${colors.border.hairline}`,
  stageItemInactive:
    'bg-transparent border border-transparent opacity-55 hover:opacity-80',

  // Teks Tahun & Sekolah
  stagePeriod:
    'text-xs sm:text-sm font-semibold tracking-wide text-[#FF7A1A] mb-0.5 block whitespace-nowrap leading-tight [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]',
  stageSchoolActive: `text-xl sm:text-2xl font-semibold tracking-tight leading-tight ${colors.text.primary} [text-shadow:0_2px_10px_rgba(0,0,0,0.35)]`,
  stageSchoolInactive: `text-xl sm:text-2xl font-semibold tracking-tight leading-tight ${colors.text.secondary} [text-shadow:0_2px_8px_rgba(0,0,0,0.25)]`,
};