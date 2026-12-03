import { colors, radius, spacing } from '../../theme';

export const homeStyles = {
  section: `relative min-h-[100dvh] w-full flex flex-col justify-between pt-20 pb-24 md:pt-20 md:pb-8 overflow-visible ${colors.bg.canvas}`,
  container: `${spacing.container} flex-1 flex flex-col justify-between relative z-10`,

  // Grid Utama: Mobile terpusat vertikal, Desktop 3-Kolom simetris
  heroGrid: 'grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-4 items-center my-auto',

  // Kolom Kiri
  leftCol: 'lg:col-span-4 flex flex-col items-center text-center lg:items-start lg:text-left justify-start order-2 lg:order-1',
  greeting: 'text-lg sm:text-xl xl:text-[1.6rem] font-semibold tracking-tight text-[#FF7A1A] mb-1',
  nameTitle: `text-3xl sm:text-5xl xl:text-[3.35rem] font-bold tracking-[-0.035em] leading-[1.08] ${colors.text.primary} lg:h-[7.4rem] flex flex-col justify-start`,
  mobileStudentLabel: `lg:hidden mt-2 text-xs sm:text-sm font-medium tracking-tight ${colors.text.secondary}`,

  // Kolom Tengah: Foto + Ambient Glow
  centerCol: 'lg:col-span-4 relative flex items-center justify-center order-1 lg:order-2 py-1 lg:py-2',
  ambientGlow:
    'absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-[26rem] lg:h-[26rem] rounded-full bg-[#2B59FF]/28 blur-3xl pointer-events-none',
  portraitBox:
    'relative z-10 w-full max-w-[260px] sm:max-w-[340px] lg:max-w-none h-[290px] sm:h-[400px] lg:h-[520px] flex items-end justify-center',
  portraitImg:
    'w-full h-full object-contain object-bottom drop-shadow-[0_24px_40px_rgba(43,89,255,0.22)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]',
  portraitFallback: `w-56 h-72 sm:w-72 sm:h-96 ${radius.bento} ${colors.bg.surface} ${colors.border.hairline} flex flex-col items-center justify-center p-6 text-center`,

  // Kolom Kanan: Role Dinamis
  rightCol: 'lg:col-span-4 flex flex-col items-center text-center lg:items-start lg:text-left justify-start order-3 lg:pl-8 mt-1 lg:mt-0',
  rolePrefix: 'text-lg sm:text-xl xl:text-[1.6rem] font-semibold tracking-tight text-[#FF7A1A] mb-1',
  roleViewport: 'w-full min-h-[2.6rem] lg:h-[7.4rem] flex items-start justify-center lg:justify-start overflow-hidden',
  roleDynamicBase: `text-2xl sm:text-4xl xl:text-[2.75rem] font-bold tracking-[-0.035em] leading-[1.08] ${colors.text.primary} transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]`,
  roleVisible: 'opacity-100 translate-x-0',
  roleHidden: 'opacity-0 translate-x-4',

  // Bar Bawah: Tombol Ikon Kontak & Dropdown Unduh CV/Porto
  bottomBar: 'w-full flex items-center justify-between gap-4 pt-6 lg:pt-4',
  socialStack: 'flex items-center gap-2 sm:gap-2.5',
  socialIconLink: `w-9 h-9 sm:w-10 sm:h-10 ${radius.pill} ${colors.bg.surface} ${colors.border.hairline} inline-flex items-center justify-center ${colors.text.secondary} hover:text-[#2B59FF] hover:border-[#2B59FF]/40 hover:bg-[#2B59FF]/5 active:scale-95 transition-all`,
  desktopStudentLabel: `hidden lg:inline-block text-sm font-medium tracking-tight ${colors.text.secondary}`,

  // Dropdown Unduh 3 File PDF (Muncul ke atas agar tidak terpotong batas bawah layar)
  downloadWrap: 'relative inline-block',
  resumeLink: `inline-flex items-center gap-2 h-9 sm:h-10 px-4 ${radius.pill} ${colors.bg.surface} ${colors.border.hairline} text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 ${colors.text.primary} hover:text-[#FF7A1A] hover:border-[#FF7A1A]/40 hover:bg-[#FF7A1A]/5 active:scale-95 transition-all cursor-pointer`,
  dropdownMenu: `absolute right-0 bottom-full mb-2.5 w-72 p-2 rounded-2xl ${colors.bg.surface} ${colors.border.hairline} z-50 flex flex-col gap-1`,
  dropdownItem: `group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.07] transition-colors`,
  dropdownItemMeta: 'flex flex-col min-w-0',
  dropdownItemTitle: `text-xs sm:text-sm font-semibold truncate ${colors.text.primary} group-hover:text-[#2B59FF] transition-colors`,
  dropdownItemSub: `text-[11px] ${colors.text.secondary}`,
};