import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useScroll, useSpring } from 'framer-motion';
import { aboutStyles } from './AboutStyle';
import { ABOUT_DATA, type QuickNavCard } from './AboutData';
import {
  AnimatedLeadText,
  AboutProfileCard,
  AboutSectionPreviews,
  EducationTimeline,
  EducationBackground,
} from './AboutComponent';
import { useLanguage } from '../../hooks/useLanguage';

interface AboutScreenProps {
  previews?: Partial<Record<QuickNavCard['id'], ReactNode>>;
  onNavigate?: (targetId: QuickNavCard['targetId'] | 'contact') => void;
}

export default function AboutScreen({ previews, onNavigate }: AboutScreenProps) {
  const { lang } = useLanguage();
  const data = ABOUT_DATA[lang] ?? ABOUT_DATA.id;

  const [activeIndex, setActiveIndex] = useState(-1);
  const [isBgVisible, setIsBgVisible] = useState(false);

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 50%', 'end 50%'],
  });

  const smoothLineProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight * 0.5;
      const firstEl = stageRefs.current[0];

      if (!firstEl) return;

      const firstRect = firstEl.getBoundingClientRect();
      const firstCenter = firstRect.top + firstRect.height / 2;

      if (firstCenter > viewportCenter + 24) {
        setActiveIndex(-1);
        setIsBgVisible(false);
        return;
      }

      setIsBgVisible(true);

      let closestIdx = 0;
      let minDistance = Infinity;

      stageRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;
        const dist = Math.abs(itemCenter - viewportCenter);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const registerStageRef = (index: number) => (el: HTMLDivElement | null) => {
    stageRefs.current[index] = el;
  };

  const handleSelectStage = (index: number) => {
    setActiveIndex(index);
    setIsBgVisible(true);
    const target = stageRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleNavigateSection = (targetId: QuickNavCard['targetId'] | 'contact') => {
    if (onNavigate) {
      onNavigate(targetId);
      return;
    }

    const candidates = Array.from(
      document.querySelectorAll<HTMLElement>(`#${targetId}`)
    );
    const targetSection =
      candidates.find((el) => !el.closest('[data-preview-container]')) ??
      candidates[0];

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.hash = targetId;
    }
  };

  const safeIndex = activeIndex >= 0 ? activeIndex : 0;
  const activeStage = data.stages[safeIndex] ?? data.stages[0];

  return (
    <section id="about" className={aboutStyles.section}>
      <div className={aboutStyles.container}>
        {/* Baris Atas: Kiri Teks About Me, Kanan Kartu Foto Miring (Agak ke Kiri) */}
        <div className={aboutStyles.introGrid}>
          <div className={aboutStyles.introLeft}>
            <h2 className={aboutStyles.sectionTitle}>{data.title}</h2>
            <AnimatedLeadText key={lang} text={data.introLead} />
            <p className={aboutStyles.introBody}>{data.introBody}</p>
          </div>

          <AboutProfileCard
            profile={data.profileCard}
            onContactClick={() => handleNavigateSection('contact')}
          />
        </div>

        {/* 3 Card Live Preview (Skills, Projects, Experience) */}
        <AboutSectionPreviews
          cards={data.navCards}
          onNavigate={handleNavigateSection}
          renderPreview={(id) => previews?.[id] ?? null}
        />
      </div>

      {/* Bagian Education Full-Screen Scrollytelling */}
      <div className={aboutStyles.eduWrapper}>
        <EducationBackground
          activeStage={activeStage}
          isVisible={isBgVisible}
          allPhotos={data.stages.map((s) => s.photo)}
        />

        <div className={aboutStyles.eduForeground}>
          <h3 className={aboutStyles.eduHeading}>{data.educationTitle}</h3>

          <EducationTimeline
            stages={data.stages}
            activeIndex={activeIndex}
            pathLength={smoothLineProgress}
            onSelectStage={handleSelectStage}
            registerStageRef={registerStageRef}
            stagesWrapperRef={timelineRef}
          />
        </div>
      </div>
    </section>
  );
}