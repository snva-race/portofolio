import { motion } from 'framer-motion';
import { experienceStyles } from './ExperienceStyle';
import type {
  InternshipExperience,
  OrganizationExperience,
} from './ExperienceData';

interface InternshipCardProps {
  item: InternshipExperience;
  index: number;
  isPreview?: boolean;
}

export function InternshipCard({
  item,
  index,
  isPreview = false,
}: InternshipCardProps) {
  return (
    <motion.article
      initial={isPreview ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={experienceStyles.featuredCard}
    >
      {/* Header Jabatan, Perusahaan & Tanggal */}
      <div className={experienceStyles.featuredTopRow}>
        <div className={experienceStyles.featuredTitleGroup}>
          <h4 className={experienceStyles.featuredRole}>{item.role}</h4>
          <p className={experienceStyles.featuredCompany}>{item.company}</p>
        </div>

        <span className={experienceStyles.periodText}>{item.period}</span>
      </div>

      {/* Daftar Tanggung Jawab Lapangan */}
      <ul className={experienceStyles.taskList}>
        {item.highlights.map((point, idx) => (
          <li key={idx} className={experienceStyles.taskItem}>
            <span className={experienceStyles.taskBullet} aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

interface OrganizationCardProps {
  item: OrganizationExperience;
  index: number;
  isPreview?: boolean;
}

export function OrganizationCard({
  item,
  index,
  isPreview = false,
}: OrganizationCardProps) {
  return (
    <motion.article
      initial={isPreview ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={experienceStyles.orgCard}
    >
      <span className={experienceStyles.periodText}>{item.period}</span>

      <div>
        <h4 className={experienceStyles.orgRole}>{item.role}</h4>
        <p className={experienceStyles.orgName}>{item.organization}</p>
      </div>

      <p className={experienceStyles.orgDesc}>{item.description}</p>
    </motion.article>
  );
}