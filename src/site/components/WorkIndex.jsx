import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { projects } from '../../data/siteContent.js'

const categories = ['All', ...new Set(projects.map((project) => project.category))]

function ProjectActions({ project }) {
  return (
    <div className="project-actions">
      {project.live && (
        <a className="btn btn-primary" href={project.live} target="_blank" rel="noopener noreferrer" data-magnetic>
          Live Demo <Icon name="arrowUpRight" />
        </a>
      )}
      {project.github && (
        <a className="btn btn-secondary" href={project.github} target="_blank" rel="noopener noreferrer" data-magnetic>
          GitHub <Icon name="github" />
        </a>
      )}
    </div>
  )
}

export default function WorkIndex() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.querySelectorAll('.project-card').forEach((card) => card.classList.add('is-revealed'))
    })
    return () => cancelAnimationFrame(frame)
  }, [filter])

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="container">
        <h2 className="section-title" id="work-title" data-reveal>
          Selected work
        </h2>

        <div className="project-filters" role="group" aria-label="Filter projects" data-reveal>
          {categories.map((category) => (
            <button
              type="button"
              className={`filter-btn${filter === category ? ' is-active' : ''}`}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              key={category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="bento-grid">
          {visible.map((project, index) => (
            <article
              className={`project-card${index === 0 && filter === 'All' ? ' project-card--featured' : ''}${
                project.screenshot ? '' : ' project-card--text'
              }`}
              key={project.id}
              data-tilt
              data-reveal
              data-stagger
            >
              {project.screenshot && (
                <div className="project-card__media">
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    width={project.screenshotWidth}
                    height={project.screenshotHeight}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="project-card__open">Open ↗</span>
                </div>
              )}
              <div className="project-card__body">
                <div>
                  <p className="label">{project.category}</p>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.description}</p>
                  <div className="project-card__tech">
                    {project.tech.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <ProjectActions project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
