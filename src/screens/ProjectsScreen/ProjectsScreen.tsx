import { projectStyles } from './ProjectsScreenStyle';

export default function ProjectScreen() {
  return (
    <section id="projects" className={projectStyles.wrapper}>
      <div className={projectStyles.container}>
        <h2 className={projectStyles.title}>Projects</h2>
      </div>
    </section>
  );
}