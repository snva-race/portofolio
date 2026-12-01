import { colors, radius, spacing } from '../../theme';


export const homeStyles = {
  section: `relative min-h-[100dvh] w-full flex flex-col justify-between pt-20 pb-20 md:pt-20 md:pb-8 overflow-hidden ${colors.bg.canvas}`,
  container: `${spacing.container} flex-1 flex flex-col justify-between relative z-10`,

  // Grid Utama 3-Kolom (Kiri Teks - Tengah Foto + Glow - Kanan Role)
  heroGrid: 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center my-auto',

  // Kolom Kiri (4 kolom)
  leftCol: 'lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1',
  greeting: `text-base sm:text-lg font-semibold tracking-tight text-[#FF7A1A] mb-2`,
  nameTitle: `text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.08] ${colors.text.primary}`,

  // Kolom Tengah: Foto Utuh Besar + Ambient Radial Glow (4 kolom)
  centerCol: 'lg:col-span-4 relative flex items-center justify-center order-1 lg:order-2 py-2',

  // Opsi 1: Murni Royal Blue (#2B59FF) agar bersih dan tidak bercampur jadi ungu
  ambientGlow:
    'absolute w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full bg-[#2B59FF]/28 blur-3xl pointer-events-none', portraitBox:
    'relative z-10 w-full max-w-[340px] sm:max-w-[400px] lg:max-w-none h-[380px] sm:h-[460px] lg:h-[520px] flex items-end justify-center',
  portraitImg:
    'w-full h-full object-contain object-bottom drop-shadow-[0_24px_40px_rgba(43,89,255,0.22)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]',
  portraitFallback: `w-64 h-80 sm:w-72 sm:h-96 ${radius.bento} ${colors.bg.surface} ${colors.border.hairline} flex flex-col items-center justify-center p-6 text-center shadow-lg`,

  // Kolom Kanan: Role Dinamis / Typewriter (4 kolom)
  rightCol: 'lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left order-3 lg:pl-6',
  rolePrefix: `text-base sm:text-lg font-semibold tracking-tight text-[#FF7A1A] mb-1.5`,
  roleDynamic: `text-3xl sm:text-4xl xl:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.12] ${colors.text.primary} min-h-[2.4em]`,
  cursor: 'inline-block w-[3px] h-[0.85em] bg-[#2B59FF] ml-1 align-middle animate-pulse',

  // Bar Bawah: Ikon Sosial di Kiri & Link CV di Kanan
  bottomBar: 'w-full flex items-center justify-between pt-6',
  socialStack: 'flex items-center gap-4',
  socialIconLink: `${colors.text.secondary} hover:text-[#2B59FF] transition-colors p-1.5`,
  resumeLink: `inline-flex items-center gap-2 text-sm font-medium ${colors.text.secondary} hover:text-[#FF7A1A] transition-colors cursor-pointer`,
};