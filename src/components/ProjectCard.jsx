import { useLanguage } from '../context/LanguageContext.jsx'

const statusKeys = {
  live: 'statusLive',
  wip: 'statusWip',
  archived: 'statusArchived',
}

export default function ProjectCard({ project, language }) {
  const { t } = useLanguage()
  const hasDemo = Boolean(project.links.demo)
  const hasRepo = Boolean(project.links.repo)

  return (
    <article
      className="project-card"
      style={{ '--accent': project.accent }}
    >
      <div className="project-card__top">
        <span className={`project-card__status project-card__status--${project.status}`}>
          {t(statusKeys[project.status])}
        </span>
        <span className="project-card__year">{project.year}</span>
      </div>

      <h3>{project.title[language]}</h3>
      <p>{project.description[language]}</p>

      <ul className="project-card__tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="project-card__actions">
        {hasDemo ? (
          <a href={project.links.demo} target="_blank" rel="noreferrer">
            {t('liveDemo')}
          </a>
        ) : (
          <span className="project-card__muted">{t('noDemo')}</span>
        )}
        {hasRepo && (
          <a href={project.links.repo} target="_blank" rel="noreferrer">
            {t('viewCode')}
          </a>
        )}
      </div>
    </article>
  )
}
