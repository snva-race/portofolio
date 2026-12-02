import { useState } from 'react';
import { experienceStyles } from './ExperienceStyle';
import { EXPERIENCE_DATA, type ExperienceFilter } from './ExperienceData';
import { InternshipCard, OrganizationCard } from './ExperienceComponent';
import { useLanguage } from '../../hooks/useLanguage';

interface ExperienceScreenProps {
  isPreview?: boolean;
}

export default function ExperienceScreen({
  isPreview = false,
}: ExperienceScreenProps) {
  const { lang } = useLanguage();
  const data = EXPERIENCE_DATA[lang] ?? EXPERIENCE_DATA.id;

  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>('all');

  const showInternship =
    activeFilter === 'all' || activeFilter === 'internship';
  const showOrganization =
    activeFilter === 'all' || activeFilter === 'organization';

  return (
    <section
      id={isPreview ? undefined : 'experience'}
      className={experienceStyles.section}
    >
      <div className={experienceStyles.container}>
        {/* Header & Filter */}
        <div className={experienceStyles.headerRow}>
          <div className={experienceStyles.headerTextWrap}>
            <h2 className={experienceStyles.sectionTitle}>{data.title}</h2>
            <p className={experienceStyles.sectionSubtitle}>{data.subtitle}</p>
          </div>

          <div className={experienceStyles.filterGroup} role="tablist">
            {data.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`${experienceStyles.filterBtnBase} ${
                    isActive
                      ? experienceStyles.filterBtnActive
                      : experienceStyles.filterBtnInactive
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blok 1: Pengalaman PKL (Kartu Utama) */}
        {showInternship && (
          <div className={experienceStyles.blockGroup}>
            <div className={experienceStyles.blockHeader}>
              <h3 className={experienceStyles.blockTitle}>
                {data.internshipHeading}
              </h3>
              <span className={experienceStyles.blockDivider} aria-hidden="true" />
            </div>

            {data.internships.map((item, idx) => (
              <InternshipCard
                key={item.id}
                item={item}
                index={idx}
                isPreview={isPreview}
              />
            ))}
          </div>
        )}

        {/* Blok 2: Riwayat Organisasi (Grid 2 Kolom) */}
        {showOrganization && (
          <div className={experienceStyles.blockGroup}>
            <div className={experienceStyles.blockHeader}>
              <h3 className={experienceStyles.blockTitle}>
                {data.organizationHeading}
              </h3>
              <span className={experienceStyles.blockDivider} aria-hidden="true" />
            </div>

            <div className={experienceStyles.orgGrid}>
              {data.organizations.map((item, idx) => (
                <OrganizationCard
                  key={item.id}
                  item={item}
                  index={idx}
                  isPreview={isPreview}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}