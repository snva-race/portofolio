import { useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence, type MotionValue } from 'framer-motion';
import {
  IoArrowForward,
  IoChatbubbleEllipses,
  IoSquare,
  IoCopy,
  IoScan,
  IoCodeSlash,
  IoFolderOpen,
  IoBriefcase,
} from 'react-icons/io5';
import { aboutStyles } from './AboutStyle';
import type {
  EducationStage,
  ProfileFrameData,
  QuickNavCard,
} from './AboutData';

interface AnimatedLeadTextProps {
  text: string;
}

export function AnimatedLeadText({ text }: AnimatedLeadTextProps) {
  const words = text.split(' ');

  return (
    <p className={aboutStyles.introLead} aria-label={text}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{
            duration: 0.45,
            delay: idx * 0.045,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block mr-[0.28em] will-change-transform"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

interface AboutProfileCardProps {
  profile: ProfileFrameData;
  onContactClick: () => void;
}

export function AboutProfileCard({
  profile,
  onContactClick,
}: AboutProfileCardProps) {
  return (
    <div className={aboutStyles.profileCardCol}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={aboutStyles.profileCardStage}
      >
        <div className={aboutStyles.profileCardBackLayer} aria-hidden="true" />

        <div className={aboutStyles.profileCardMain}>
          <div className={aboutStyles.profileCardInner}>
            <img
              src={profile.photo}
              alt={profile.name}
              className={aboutStyles.profilePhoto}
            />

            <div className={aboutStyles.profileTopIcons} aria-hidden="true">
              <IoSquare size={12} />
              <IoCopy size={12} />
              <IoScan size={12} />
            </div>

            <div className={aboutStyles.profileBottomShade} />

            <div className={aboutStyles.profileBottomContent}>
              <div className={aboutStyles.profileMetaRow}>
                <span className={aboutStyles.profileTag}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2B59FF]" />
                  {profile.tag}
                </span>

                <button
                  type="button"
                  onClick={onContactClick}
                  className={aboutStyles.profileCtaBtn}
                >
                  <IoChatbubbleEllipses size={13} />
                  <span>{profile.ctaLabel}</span>
                </button>
              </div>

              <div>
                <p className={aboutStyles.profileName}>{profile.name}</p>
                <p className={aboutStyles.profileRole}>{profile.role}</p>
              </div>

              <div className={aboutStyles.profileIndicators} aria-hidden="true">
                <span className="w-5 h-1 rounded-full bg-white" />
                <span className="w-2.5 h-1 rounded-full bg-white/35" />
                <span className="w-2.5 h-1 rounded-full bg-white/35" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface AboutSectionPreviewsProps {
  cards: QuickNavCard[];
  onNavigate: (targetId: QuickNavCard['targetId']) => void;
  renderPreview?: (id: QuickNavCard['id']) => ReactNode;
}

export function AboutSectionPreviews({
  cards,
  onNavigate,
  renderPreview,
}: AboutSectionPreviewsProps) {
  const getSectionIcon = (id: QuickNavCard['id'], size: number) => {
    switch (id) {
      case 'skills':
        return <IoCodeSlash size={size} />;
      case 'projects':
        return <IoFolderOpen size={size} />;
      case 'experience':
        return <IoBriefcase size={size} />;
    }
  };

  return (
    <div className={aboutStyles.previewGrid}>
      {cards.map((card) => {
        const customPreview = renderPreview ? renderPreview(card.id) : null;

        return (
          <div
            key={card.id}
            onClick={() => onNavigate(card.targetId)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate(card.targetId);
              }
            }}
            className={`${aboutStyles.previewCard} cursor-pointer`}
          >
            {/* Jendela Live Preview Halaman */}
            <div className={aboutStyles.previewWindow}>
              <div className={aboutStyles.previewTopBar}>
                <div className={aboutStyles.previewDots} aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-black/20 dark:bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-black/20 dark:bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-black/20 dark:bg-white/20" />
                </div>
                <span className={aboutStyles.previewRouteBadge}>
                  /{card.targetId}
                </span>
              </div>

              {customPreview ? (
                <div
                  className={aboutStyles.previewScalerWrap}
                  aria-hidden="true"
                  data-preview-container="true"
                >
                  <div className={aboutStyles.previewScaledCanvas}>
                    {customPreview}
                  </div>
                </div>
              ) : (
                <div
                  className="w-full h-[calc(100%-2rem)] flex items-center justify-center text-[#2B59FF]/75 group-hover:text-[#2B59FF] group-hover:scale-105 transition-all duration-300"
                  aria-hidden="true"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#2B59FF]/10 flex items-center justify-center">
                    {getSectionIcon(card.id, 28)}
                  </div>
                </div>
              )}

              <div className={aboutStyles.previewBottomFade} />
            </div>

            {/* Footer Kartu: Ikon + Judul & Tombol Action Go To */}
            <div className={aboutStyles.previewFooter}>
              <div className="flex items-center gap-2.5">
                <span className="text-[#2B59FF] flex items-center justify-center">
                  {getSectionIcon(card.id, 18)}
                </span>
                <h3 className={aboutStyles.previewTitle}>{card.title}</h3>
              </div>

              <span className={aboutStyles.previewActionBtn}>
                <span>{card.actionLabel}</span>
                <IoArrowForward size={13} />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface EducationBackgroundProps {
  activeStage: EducationStage;
  isVisible: boolean;
  allPhotos: string[];
}

export function EducationBackground({
  activeStage,
  isVisible,
  allPhotos,
}: EducationBackgroundProps) {
  useEffect(() => {
    allPhotos.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [allPhotos]);

  return (
    <div className={aboutStyles.eduStickyBg} aria-hidden="true">
      <AnimatePresence mode="sync">
        {isVisible && (
          <motion.img
            key={activeStage.id}
            src={activeStage.photo}
            alt=""
            decoding="async"
            style={{
              objectPosition: activeStage.objectPosition ?? 'center center',
            }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: {
                opacity: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              transition: {
                opacity: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
                scale: { duration: 0.65, ease: [0.4, 0, 0.2, 1] },
              },
            }}
            className={`${aboutStyles.bgPhotoImg} absolute inset-0 will-change-transform`}
          />
        )}
      </AnimatePresence>
      <div className={aboutStyles.bgOverlayGradient} />
    </div>
  );
}

interface EducationTimelineProps {
  stages: EducationStage[];
  activeIndex: number;
  pathLength: MotionValue<number>;
  onSelectStage: (index: number) => void;
  registerStageRef: (index: number) => (el: HTMLDivElement | null) => void;
  stagesWrapperRef: React.RefObject<HTMLDivElement | null>;
}

export function EducationTimeline({
  stages,
  activeIndex,
  pathLength,
  onSelectStage,
  registerStageRef,
  stagesWrapperRef,
}: EducationTimelineProps) {
  return (
    <div className={aboutStyles.timelineCol}>
      <svg className={aboutStyles.svgTrack} aria-hidden="true">
        <rect
          x="0"
          y="0"
          width="3"
          height="100%"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <motion.rect
          x="0"
          y="0"
          width="3"
          height="100%"
          rx="1.5"
          fill="#2B59FF"
          style={{ scaleY: pathLength, originY: 0 }}
        />
      </svg>

      <div ref={stagesWrapperRef} className={aboutStyles.stagesList}>
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;

          return (
            <div
              key={stage.id}
              ref={registerStageRef(idx)}
              onClick={() => onSelectStage(idx)}
              className={`${aboutStyles.stageItemBase} ${isActive
                  ? aboutStyles.stageItemActive
                  : aboutStyles.stageItemInactive
                }`}
            >
              <span className={aboutStyles.stagePeriod}>{stage.period}</span>

              <h4
                className={
                  isActive
                    ? aboutStyles.stageSchoolActive
                    : aboutStyles.stageSchoolInactive
                }
              >
                {stage.school}
              </h4>
            </div>
          );
        })}
      </div>
    </div>
  );
}