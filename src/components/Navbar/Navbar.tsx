import { useEffect, useState } from 'react';
import {
    IoHome,
    IoPerson,
    IoCodeSlash,
    IoFolderOpen,
    IoBriefcase,
    IoMail,
    IoSunny,
    IoMoon,
    IoMenu,
    IoClose,
    IoText,
} from 'react-icons/io5';
import { navbarStyles } from './NavbarStyle';
import { useTheme } from '../../hooks/useTheme';
import { useLanguage } from '../../hooks/useLanguage';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'contact'] as const;

let isProgrammaticScroll = false;
let scrollTimeout: number | null = null;

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const { lang, toggleLanguage } = useLanguage();
    const [activeId, setActiveId] = useState('home');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showLabels, setShowLabels] = useState<boolean>(() => {
        const saved = localStorage.getItem('nav_show_labels');
        return saved ? JSON.parse(saved) : false;
    });

    const navItems = [
        { id: 'home', en: 'Home', idLabel: 'Beranda', icon: IoHome },
        { id: 'about', en: 'About', idLabel: 'Tentang', icon: IoPerson },
        { id: 'skills', en: 'Skills', idLabel: 'Keahlian', icon: IoCodeSlash },
        { id: 'projects', en: 'Projects', idLabel: 'Proyek', icon: IoFolderOpen },
        { id: 'experience', en: 'Experience', idLabel: 'Pengalaman', icon: IoBriefcase },
        { id: 'contact', en: 'Contact', idLabel: 'Kontak', icon: IoMail },
    ];

   useEffect(() => {
    let touchStartY = 0;
    let lastScrollY = window.scrollY;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const currentTouchY = e.touches[0].clientY;
      const deltaY = touchStartY - currentTouchY;

      // Hanya anggap gestur scroll manual jika jari benar-benar digeser (> 12px)
      if (Math.abs(deltaY) > 12) {
        isProgrammaticScroll = false;
        if (scrollTimeout !== null) {
          window.clearTimeout(scrollTimeout);
        }
      }

      if (window.scrollY > 80 && deltaY > 12) {
        setIsScrolled(true);
        setIsMenuOpen(false);
      } else if (deltaY < -12 || window.scrollY <= 80) {
        setIsScrolled(false);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 5) {
        isProgrammaticScroll = false;
        if (scrollTimeout !== null) {
          window.clearTimeout(scrollTimeout);
        }
      }

      if (window.scrollY > 80 && e.deltaY > 10) {
        setIsScrolled(true);
        setIsMenuOpen(false);
      } else if (e.deltaY < -10 || window.scrollY <= 80) {
        setIsScrolled(false);
      }
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80) {
        setIsScrolled(false);
      }

      // Kunci penuh selama perpindahan dari klik tombol navigasi
      if (isProgrammaticScroll) {
        lastScrollY = currentScrollY;
        return;
      }

      // Tangkap sisa momentum flick cepat setelah jari lepas dari layar
      if (currentScrollY > 80 && currentScrollY > lastScrollY + 12) {
        setIsScrolled(true);
        setIsMenuOpen(false);
      } else if (currentScrollY < lastScrollY - 12) {
        setIsScrolled(false);
      }

      lastScrollY = currentScrollY;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveId(id);
            break;
          }
        }
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    isProgrammaticScroll = true;
    setIsScrolled(false);
    setActiveId(id);
    setIsMenuOpen(false);

    if (scrollTimeout !== null) {
      window.clearTimeout(scrollTimeout);
    }

    el.scrollIntoView({ behavior: 'smooth' });

    scrollTimeout = window.setTimeout(() => {
      isProgrammaticScroll = false;
    }, 1200);
  };

    const activeIndex = Math.max(
        0,
        navItems.findIndex((item) => item.id === activeId)
    );
    const activeItem = navItems[activeIndex];
    const ActiveIcon = activeItem.icon;
    const activeLabel = lang === 'id' ? activeItem.idLabel : activeItem.en;

    return (
        <>
            {/* Desktop Floating 3-Pill Navbar */}
            <header className={navbarStyles.desktopWrapper}>
                <a
                    href="#home"
                    onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('home');
                    }}
                    translate="no"
                    className={`${navbarStyles.pillBase} ${navbarStyles.brandPill} notranslate`}
                >
                    <span className={navbarStyles.brandMonogram}>T</span>
                    <span className={navbarStyles.brandName}>Tiyo</span>
                </a>

                <nav translate="no" className={`${navbarStyles.pillBase} ${navbarStyles.navPill} notranslate`}>
                    {navItems.map((item) => {
                        const isActive = activeId === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className={`${navbarStyles.navItem} ${isActive ? navbarStyles.navItemActive : navbarStyles.navItemInactive
                                    }`}
                            >
                                <span key={lang} translate="no" className="notranslate">
                                    {lang === 'id' ? item.idLabel : item.en}
                                </span>
                            </button>
                        );
                    })}
                </nav>

                <div className={navbarStyles.rightGroup}>
                    <button
                        onClick={toggleLanguage}
                        aria-label="Toggle Language"
                        translate="no"
                        className={`${navbarStyles.pillBase} ${navbarStyles.actionPill} notranslate`}
                    >
                        <span className={navbarStyles.langBadge}>{lang.toUpperCase()}</span>
                    </button>

                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle Theme"
                        className={`${navbarStyles.pillBase} ${navbarStyles.actionPill}`}
                    >
                        {theme === 'dark' ? <IoSunny size={18} /> : <IoMoon size={18} />}
                    </button>
                </div>
            </header>

            {/* Mobile Top Header Bar */}
            <header className={navbarStyles.mobileHeaderWrapper}>
                <a
                    href="#home"
                    onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('home');
                    }}
                    aria-label="Home"
                    translate="no"
                    className={`${navbarStyles.mobileBrandPill} notranslate`}
                >
                    <span className={navbarStyles.brandMonogram}>T</span>
                </a>

                <div translate="no" className={`${navbarStyles.mobileSectionPill} notranslate`}>
                    <span key={`${activeId}-${lang}`} translate="no" className="notranslate">
                        {activeLabel}
                    </span>
                </div>

                <button
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    aria-label="Menu"
                    className={navbarStyles.burgerBtn}
                >
                    {isMenuOpen ? <IoClose size={20} /> : <IoMenu size={20} />}
                </button>
            </header>

            {/* Mobile Drawer Menu (Triggered by Top Burger) */}
            {isMenuOpen && (
                <div className={navbarStyles.mobileDrawer}>
                    <button onClick={toggleTheme} className={navbarStyles.drawerItem}>
                        <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                        {theme === 'dark' ? <IoSunny size={16} /> : <IoMoon size={16} />}
                    </button>

                    <button onClick={toggleLanguage} className={navbarStyles.drawerItem}>
                        <span>Language</span>
                        <span translate="no" className={`${navbarStyles.langBadge} text-accent notranslate`}>
                            {lang.toUpperCase()}
                        </span>
                    </button>

                    <button
                        onClick={() => setShowLabels((prev) => !prev)}
                        className={navbarStyles.drawerItem}
                    >
                        <span>{showLabels ? 'Hide Icon Labels' : 'Show Icon Labels'}</span>
                        <IoText size={16} className={showLabels ? 'text-accent' : ''} />
                    </button>
                </div>
            )}

            {/* Mobile Dynamic Bottom Bar */}
            <div className={navbarStyles.mobileBottomWrapper}>
                <nav
                    translate="no"
                    className={`${navbarStyles.mobileBarBase} notranslate ${isScrolled ? navbarStyles.mobileBarCompact : navbarStyles.mobileBarExpanded
                        }`}
                >
                    {isScrolled ? (
                        <button
                            onClick={() => setIsScrolled(false)}
                            aria-label={activeLabel}
                            className="w-full h-full rounded-full text-accent flex items-center justify-center"
                        >
                            <ActiveIcon size={22} />
                        </button>
                    ) : (
                        <>
                            <div className={navbarStyles.mobileIndicatorTrack}>
                                <div
                                    className={navbarStyles.mobileActiveIndicator}
                                    style={{ transform: `translateX(${activeIndex * 100}%)` }}
                                />
                            </div>

                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeId === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className={`${navbarStyles.mobileItem} ${showLabels
                                                ? navbarStyles.mobileItemWithLabel
                                                : navbarStyles.mobileItemIconOnly
                                            } ${isActive ? navbarStyles.mobileItemActive : navbarStyles.mobileItemInactive
                                            }`}
                                    >
                                        <Icon size={showLabels ? 18 : 20} />
                                        {showLabels && (
                                            <span
                                                key={lang}
                                                translate="no"
                                                className={`${navbarStyles.mobileLabel} notranslate`}
                                            >
                                                {lang === 'id' ? item.idLabel : item.en}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </>
                    )}
                </nav>
            </div>
        </>
    );
}