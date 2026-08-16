import { projects } from '../data/projects.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function ProjectGrid() {
  const { language, t } = useLanguage()

  return (
    <section className="projects" aria-labelledby="projects-heading">
      <div className="projects__header">
        <h2 id="projects-heading">{t('projectsHeading')}</h2>
        <p>
          {projects.length} {t('projectsCount')}
        </p>
      </div>
      <div className="projects__grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} language={language} />
        ))}
      </div>
    </section>
  )
}
