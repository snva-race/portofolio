import { useState } from 'react';
import { skillsStyles } from './SkillsStyle';
import { SKILLS_DATA, type SkillCategory } from './SkillsData';
import { SkillCard } from './SkillsComponent';
import { useLanguage } from '../../hooks/useLanguage';

interface SkillsScreenProps {
  isPreview?: boolean;
}

export default function SkillsScreen({ isPreview = false }: SkillsScreenProps) {
  const { lang } = useLanguage();
  const data = SKILLS_DATA[lang] ?? SKILLS_DATA.id;

  const [activeFilter, setActiveFilter] = useState<SkillCategory>('all');

  const filteredSkills =
    activeFilter === 'all'
      ? data.items
      : data.items.filter((item) => item.category === activeFilter);

  return (
    <section
      id={isPreview ? undefined : 'skills'}
      className={skillsStyles.section}
    >
      <div className={skillsStyles.container}>
        {/* Judul, Subjudul & Filter */}
        <div className={skillsStyles.headerRow}>
          <div className={skillsStyles.headerTextWrap}>
            <h2 className={skillsStyles.sectionTitle}>{data.title}</h2>
            <p className={skillsStyles.sectionSubtitle}>{data.subtitle}</p>
          </div>

          <div className={skillsStyles.filterGroup} role="tablist">
            {data.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`${skillsStyles.filterBtnBase} ${
                    isActive
                      ? skillsStyles.filterBtnActive
                      : skillsStyles.filterBtnInactive
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Daftar Kartu Keahlian */}
        <div className={skillsStyles.grid}>
          {filteredSkills.map((skill, idx) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              index={idx}
              isPreview={isPreview}
            />
          ))}
        </div>
      </div>
    </section>
  );
}