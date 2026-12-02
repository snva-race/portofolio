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

export function SkillCard({
  skill,
  index,
  isPreview = false,
}: SkillCardProps) {
  const renderBrandIcon = (id: SkillItem['id']) => {
    switch (id) {
      case 'linux':
        return <SiUbuntu size={22} className="text-[#E95420] shrink-0" />;
      case 'mikrotik':
        return <SiCisco size={24} className="text-[#049FD9] shrink-0" />;
      case 'ftth':
        return <IoGitNetwork size={22} className="text-[#2B59FF] shrink-0" />;
      case 'iot-esp8266':
        return <IoFlash size={22} className="text-[#FF7A1A] shrink-0" />;
      case 'git':
        return <SiGit size={22} className="text-[#F05032] shrink-0" />;
    }
  };

  return (
    <motion.article
      initial={isPreview ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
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
      <div className={skillsStyles.trackWrap}>
        <div className={skillsStyles.track}>
          <motion.div
            initial={
              isPreview
                ? { width: `${skill.percentage}%` }
                : { width: '0%' }
            }
            whileInView={{ width: `${skill.percentage}%` }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.7,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={skillsStyles.fill}
          />
        </div>

        <p className={skillsStyles.skillDesc}>{skill.description}</p>
      </div>
    </motion.article>
  );
}