import { useEffect, useState } from 'react';
import {
  IoLogoGithub,
  IoLogoLinkedin,
  IoMailOutline,
  IoDocumentTextOutline,
} from 'react-icons/io5';
import { homeStyles } from './HomeStyle';
import { HOME_SOCIALS } from './HomeData';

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
  onNavigateExperience: () => void;
}

export function HeroBottomBar({
  studentLabel,
  resumeLabel,
  onNavigateExperience,
}: HeroBottomBarProps) {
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

      <button onClick={onNavigateExperience} className={homeStyles.resumeLink}>
        <span translate="no" className="notranslate">
          {resumeLabel}
        </span>
        <IoDocumentTextOutline size={18} />
      </button>
    </div>
  );
}