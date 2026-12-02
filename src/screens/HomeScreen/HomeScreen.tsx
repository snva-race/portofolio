import { homeStyles } from './HomeStyle';
import { HOME_DATA } from './HomeData';
import {
  HeroIntro,
  HeroPortrait,
  HeroRoleSwitcher,
  HeroBottomBar,
} from './HomeComponent';
import { useLanguage } from '../../hooks/useLanguage';

export default function HomeScreen() {
  const { lang } = useLanguage();
  const data = HOME_DATA[lang] ?? HOME_DATA.id;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className={homeStyles.section}>
      <div className={homeStyles.container}>
        <div className={homeStyles.heroGrid}>
          <HeroIntro
            greeting={data.greeting}
            firstName={data.firstName}
            lastName={data.lastName}
            studentLabel={data.statusBadge}
          />

          <HeroPortrait
            altName={`${data.firstName} ${data.lastName}`}
            fallbackHint={data.fallbackHint}
          />

          <HeroRoleSwitcher
            rolePrefix={data.rolePrefix}
            roles={data.roles}
          />
        </div>

        <HeroBottomBar
          studentLabel={data.statusBadge}
          resumeLabel={data.resumeLabel}
          onNavigateExperience={() => scrollTo('experience')}
        />
      </div>
    </section>
  );
}