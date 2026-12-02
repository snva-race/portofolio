import { motion } from 'framer-motion';
import { SiUbuntu, SiCisco, SiGit } from 'react-icons/si';
import { IoGitNetwork, IoFlash } from 'react-icons/io5';
import { skillsStyles } from './SkillsStyle';
import type { SkillItem } from './SkillsData';

interface SkillCardProps {
  skill: SkillItem;
  index: number;
  isPreview?: boolean;
}

export function SkillCard({ skill, index, isPreview = false }: SkillCardProps) {
  const renderBrandIcon = (id: string) => {
    switch (id) {
      case 'linux-server':
        return <SiUbuntu size={20} className="shrink-0 text-[#E95420]" />;
      case 'mikrotik':
        return <IoGitNetwork size={20} className="shrink-0 text-[#2B59FF]" />;
      case 'cisco-subnetting':
        return <SiCisco size={22} className="shrink-0 text-[#049FD9]" />;
      case 'electrical-hardware':
        return <IoFlash size={20} className="shrink-0 text-[#FF7A1A]" />;
      case 'git-web':
        return <SiGit size={20} className="shrink-0 text-[#F05032]" />;
      default:
        return <SiUbuntu size={20} className="shrink-0 text-[#E95420]" />;
    }
  };

  return (
    <motion.div
      layout
      initial={isPreview ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={skillsStyles.card}
    >
      <div className={skillsStyles.cardHeader}>
        <div className={skillsStyles.skillLeft}>
          {renderBrandIcon(skill.id)}
          <h3 className={skillsStyles.skillName}>{skill.name}</h3>
        </div>

        <span className={skillsStyles.levelBadge}>
          {skill.levelLabel} ({skill.percentage}%)
        </span>
      </div>

      {/* Progress Bar */}
      <div
        className={skillsStyles.track}
        role="progressbar"
        aria-valuenow={skill.percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={skill.name}
      >
        <motion.div
          initial={isPreview ? { width: `${skill.percentage}%` } : { width: 0 }}
          whileInView={{ width: `${skill.percentage}%` }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{
            duration: 0.85,
            delay: 0.1 + index * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={skillsStyles.fill}
        />
      </div>
    </motion.div>
  );
}