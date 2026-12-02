import { useState } from 'react';
import { projectsStyles } from './ProjectsStyle';
import { PROJECTS_DATA, type ProjectItem } from './ProjectsData';
import { ProjectCard, ProjectDetailModal } from './ProjectsComponent';
import { useLanguage } from '../../hooks/useLanguage';

interface ProjectsScreenProps {
  isPreview?: boolean;
}

export default function ProjectsScreen({
  isPreview = false,
}: ProjectsScreenProps) {
  const { lang } = useLanguage();
  const data = PROJECTS_DATA[lang] ?? PROJECTS_DATA.id;

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id={isPreview ? undefined : 'projects'}
      className={projectsStyles.section}
    >
      <div className={projectsStyles.container}>
        <h2 className={projectsStyles.sectionTitle}>{data.title}</h2>

        <div className={projectsStyles.grid}>
          {data.items.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              viewDetailsLabel={data.viewDetailsLabel}
              onOpenDetails={setSelectedProject}
              isPreview={isPreview}
            />
          ))}
        </div>
      </div>

      {!isPreview && (
        <ProjectDetailModal
          project={selectedProject}
          closeLabel={data.closeLabel}
          problemHeading={data.problemHeading}
          workHeading={data.workHeading}
          resultHeading={data.resultHeading}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}