import { colors, radius } from '../../theme';

export const navbarStyles = {
 // Desktop Floating Top Bar
  // Desktop Floating Top Bar
  desktopWrapper: 'hidden md:flex fixed top-5 left-0 right-0 z-50 justify-between items-center w-full px-xl pointer-events-none',  pillBase: `pointer-events-auto ${colors.bg.glass} ${colors.border.hairline} ${radius.pill} transition-all duration-300`,
  
  brandPill: 'flex items-center gap-2 px-3.5 h-10',
  brandMonogram: 'w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center text-[11px] font-bold tracking-tighter leading-none',
  brandName: `text-sm font-semibold tracking-tight leading-none ${colors.text.primary}`,

  navPill: 'flex items-center gap-1 p-1 h-10',
  navItem: `inline-flex items-center justify-center h-full px-4 text-sm font-medium leading-none ${radius.pill} transition-all duration-200 cursor-pointer`,
  navItemActive: `${colors.bg.glassActive} ${colors.text.accent}`,
  navItemInactive: `${colors.text.secondary} hover:text-label`,

  rightGroup: 'flex items-center gap-2 pointer-events-none',
  actionPill: 'w-10 h-10 flex items-center justify-center hover:scale-105 active:scale-95 cursor-pointer',
  langBadge: 'text-[11px] font-bold tracking-wider uppercase leading-none',

  // Mobile Top Header Bar
  mobileHeaderWrapper: 'md:hidden fixed top-3 left-2.5 right-2.5 z-50 flex items-center justify-between pointer-events-none',
  mobileBrandPill: `pointer-events-auto ${colors.bg.glass} ${colors.border.hairline} ${radius.pill} w-10 h-10 shrink-0 flex items-center justify-center active:scale-90 transition-transform`,
  mobileSectionPill: `pointer-events-auto absolute left-1/2 -translate-x-1/2 ${colors.bg.glass} ${colors.border.hairline} ${radius.pill} px-4 h-10 flex items-center justify-center text-sm font-medium tracking-tight ${colors.text.primary} whitespace-nowrap`,
  burgerBtn: `pointer-events-auto ${colors.bg.glass} ${colors.border.hairline} ${radius.pill} w-10 h-10 shrink-0 flex items-center justify-center active:scale-90 transition-transform`,

  // Mobile Drawer Menu (Muncul di bawah Header Bar atas)
  mobileDrawer: `md:hidden fixed top-15 right-2.5 z-50 w-56 ${colors.bg.glass} ${colors.border.hairline} ${radius.bento} p-1.5 flex flex-col gap-0.5 transition-all duration-200`,
  drawerItem: `flex items-center justify-between w-full px-3.5 py-2 text-sm font-medium ${radius.pill} ${colors.text.primary} hover:bg-glass-active transition-colors`,

 // Mobile Bottom Bar (Full width tanpa burger)
  mobileBottomWrapper: 'md:hidden fixed bottom-3 left-2.5 right-2.5 z-50 flex items-center pointer-events-none',
  mobileBarBase: `pointer-events-auto overflow-hidden ${colors.bg.glass} ${colors.border.hairline} ${radius.pill} transition-[width] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center`,
  
  mobileBarExpanded: 'relative w-full h-12 p-0.5',
  mobileBarCompact: 'w-12 h-12 p-0.5 justify-center',

  mobileIndicatorTrack: 'absolute inset-0.5 pointer-events-none',
  mobileActiveIndicator: `h-full w-1/6 ${colors.bg.glassActive} ${radius.pill} transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform`,
  
  mobileItem: `relative z-10 flex-1 h-full flex flex-col items-center justify-center ${radius.pill} transition-colors duration-200`,
  mobileItemWithLabel: 'px-1',
  mobileItemIconOnly: 'px-0',
  mobileItemActive: `${colors.text.accent}`,
  mobileItemInactive: `${colors.text.secondary}`,
  mobileLabel: 'text-[9px] font-semibold mt-0.5 tracking-tight leading-none',
};