import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoOpenOutline, IoClose } from 'react-icons/io5';
import { projectsStyles } from './ProjectsStyle';
import type { ProjectItem } from './ProjectsData';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  viewDetailsLabel: string;
  onOpenDetails: (project: ProjectItem) => void;
  isPreview?: boolean;
}

export function ProjectCard({
  project,
  index,
  viewDetailsLabel,
  onOpenDetails,
  isPreview = false,
}: ProjectCardProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgError = Boolean(project.image && failedSrc === project.image);

  return (
    <motion.article
      initial={isPreview ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={() => onOpenDetails(project)}
      className={`${projectsStyles.card} cursor-pointer`}
    >
      {/* Thumbnail Atas */}
      <div className={projectsStyles.mediaWrap}>
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setFailedSrc(project.image)}
            className={projectsStyles.mediaImg}
          />
        ) : (
          <div className={projectsStyles.mediaFallback}>
            <span className={projectsStyles.mediaFallbackText}>
              {project.title}
            </span>
          </div>
        )}
      </div>

      {/* Konten Bawah */}
      <div className={projectsStyles.cardBody}>
        <div className={projectsStyles.textGroup}>
          <span className={projectsStyles.categoryLabel}>
            {project.category}
          </span>
          <h3 className={projectsStyles.projectTitle}>{project.title}</h3>
          <p className={projectsStyles.projectDesc}>
            {project.shortDescription}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetails(project);
          }}
          className={projectsStyles.detailsBtn}
        >
          <span>{viewDetailsLabel}</span>
          <IoOpenOutline size={15} />
        </button>
      </div>
    </motion.article>
  );
}

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  closeLabel: string;
  problemHeading: string;
  workHeading: string;
  resultHeading: string;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  closeLabel,
  problemHeading,
  workHeading,
  resultHeading,
  onClose,
}: ProjectDetailModalProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const modalImgError = Boolean(project?.image && failedImageSrc === project.image);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className={projectsStyles.modalBackdrop}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={projectsStyles.modalBox}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
          >
            {/* Header Modal: Judul & Tombol Tutup */}
            <div className={projectsStyles.modalTopRow}>
              <h3 className={projectsStyles.modalTitle}>{project.title}</h3>

              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className={projectsStyles.modalCloseBtn}
              >
                <IoClose size={18} />
              </button>
            </div>

            {/* Konten 2 Kolom: Kiri (Masalah, Pekerjaan Saya, Hasil & Tools) | Kanan (Foto & Caption) */}
            <div className={projectsStyles.modalContentGrid}>
              <div className={projectsStyles.modalInfoCol}>
                {/* MASALAH */}
                <div className={projectsStyles.modalBlock}>
                  <h4 className={projectsStyles.modalSubHeading}>
                    {problemHeading}
                  </h4>
                  <p className={projectsStyles.modalBodyText}>
                    {project.problem}
                  </p>
                </div>

                {/* PEKERJAAN SAYA */}
                <div className={projectsStyles.modalBlock}>
                  <h4 className={projectsStyles.modalSubHeading}>
                    {workHeading}
                  </h4>
                  <ul className={projectsStyles.workList}>
                    {project.workSteps.map((step, idx) => (
                      <li key={idx} className={projectsStyles.workItem}>
                        <span
                          className={projectsStyles.workBullet}
                          aria-hidden="true"
                        />
                        <span>
                          <strong className={projectsStyles.workBoldLabel}>
                            {step.label}:
                          </strong>{' '}
                          {step.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* HASIL & TOOLS */}
                <div className={projectsStyles.resultBox}>
                  <h4 className={projectsStyles.resultHeading}>
                    {resultHeading}
                  </h4>
                  <p className={projectsStyles.resultText}>
                    {project.resultAndTools}
                  </p>
                </div>
              </div>

              {/* Foto Dokumentasi & Caption */}
              <div className={projectsStyles.modalMediaCol}>
                <div className={projectsStyles.modalImgFrame}>
                  {!modalImgError ? (
                    <img
                      src={project.image}
                      alt={project.imageCaption}
                      onError={() => setFailedImageSrc(project.image)}
                      className={projectsStyles.modalImg}
                    />
                  ) : (
                    <div className={projectsStyles.mediaFallback}>
                      <span className={projectsStyles.mediaFallbackText}>
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>
                <p className={projectsStyles.modalCaption}>
                  {project.imageCaption}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
} 