import { useEffect, useRef, useState } from 'react';
import {
  IoLogoGithub,
  IoLogoLinkedin,
  IoMailOutline,
  IoDocumentTextOutline,
  IoDownloadOutline,
  IoChevronUp,
} from 'react-icons/io5';
import { homeStyles } from './HomeStyle';
import { HOME_SOCIALS, type HomeDocItem } from './HomeData';

interface HeroIntroProps {
  greeting: string;
  firstName: string;
  lastName: string;
  studentLabel: string;
}

export function HeroIntro({
  greeting,
  firstName,
  lastName,
  studentLabel,
}: HeroIntroProps) {
  return (
    <div className={homeStyles.leftCol}>
      <span translate="no" className={`${homeStyles.greeting} notranslate`}>
        {greeting}
      </span>

      <h1 translate="no" className={`${homeStyles.nameTitle} notranslate`}>
        <span className="block">{firstName}</span>
        <span className="block">{lastName}</span>
      </h1>

      <span translate="no" className={`${homeStyles.mobileStudentLabel} notranslate`}>
        {studentLabel}
      </span>
    </div>
  );
}

interface HeroPortraitProps {
  altName: string;
  fallbackHint: string;
}

export function HeroPortrait({ altName, fallbackHint }: HeroPortraitProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={homeStyles.centerCol}>
      <div className={homeStyles.ambientGlow} />
      <div className={homeStyles.portraitBox}>
        {!imgError ? (
          <img
            src="/user/user.png"
            alt={altName}
            onError={() => setImgError(true)}
            className={homeStyles.portraitImg}
          />
        ) : (
          <div className={homeStyles.portraitFallback}>
            <span className="text-4xl font-bold tracking-tighter text-[#2B59FF]">
              ADP
            </span>
            <span className="text-xs opacity-60 mt-2 font-mono">
              {fallbackHint}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

interface HeroRoleSwitcherProps {
  rolePrefix: string;
  roles: string[];
}

export function HeroRoleSwitcher({ rolePrefix, roles }: HeroRoleSwitcherProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % roles.length);
        setVisible(true);
      }, 240);
    }, 2800);

    return () => window.clearInterval(interval);
  }, [roles.length]);

  const currentRole = roles[index % roles.length];

  return (
    <div className={homeStyles.rightCol}>
      <span translate="no" className={`${homeStyles.rolePrefix} notranslate`}>
        {rolePrefix}
      </span>

      <div className={homeStyles.roleViewport}>
        <h2
          translate="no"
          className={`${homeStyles.roleDynamicBase} ${
            visible ? homeStyles.roleVisible : homeStyles.roleHidden
          } notranslate`}
        >
          {currentRole}
        </h2>
      </div>
    </div>
  );
}

interface HeroBottomBarProps {
  studentLabel: string;
  resumeLabel: string;
  documents: HomeDocItem[];
}

export function HeroBottomBar({
  studentLabel,
  resumeLabel,
  documents,
}: HeroBottomBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const renderIcon = (id: string) => {
    switch (id) {
      case 'linkedin':
        return <IoLogoLinkedin size={20} />;
      case 'github':
        return <IoLogoGithub size={20} />;
      default:
        return <IoMailOutline size={20} />;
    }
  };

  return (
    <div className={homeStyles.bottomBar}>
      <div className={homeStyles.socialStack}>
        {HOME_SOCIALS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target={item.id === 'email' ? undefined : '_blank'}
            rel={item.id === 'email' ? undefined : 'noreferrer'}
            aria-label={item.label}
            className={homeStyles.socialIconLink}
          >
            {renderIcon(item.id)}
          </a>
        ))}
      </div>

      <span translate="no" className={`${homeStyles.desktopStudentLabel} notranslate`}>
        {studentLabel}
      </span>

      <div ref={dropdownRef} className={homeStyles.downloadWrap}>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          className={homeStyles.resumeLink}
        >
          <span translate="no" className="notranslate">
            {resumeLabel}
          </span>
          <IoDocumentTextOutline size={18} />
          <IoChevronUp
            size={14}
            className={`transition-transform duration-200 ${
              menuOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {menuOpen && (
          <div className={homeStyles.dropdownMenu}>
            {documents.map((doc) => (
              <a
                key={doc.id}
                href={doc.href}
                download={doc.downloadName}
                onClick={() => setMenuOpen(false)}
                className={homeStyles.dropdownItem}
              >
                <div className={homeStyles.dropdownItemMeta}>
                  <span className={homeStyles.dropdownItemTitle}>
                    {doc.title}
                  </span>
                  <span className={homeStyles.dropdownItemSub}>
                    {doc.subtitle}
                  </span>
                </div>

                <IoDownloadOutline
                  size={17}
                  className="shrink-0 opacity-70 group-hover:text-[#FF7A1A] group-hover:opacity-100 transition-colors"
                />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}