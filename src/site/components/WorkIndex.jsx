import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { projects } from '../../data/siteContent.js'

const allProjects = 'All Projects'
const workCategoryOrder = [
  'Web Development',
  'Frontend Development',
  'Backend Development',
  'Machine Learning',
  'Computer Vision',
  'Research',
]
const reducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const projectCategories = (project) => project.categories ?? [project.category]

function ProjectPreview({ project, primaryCategory }) {
  if (project.screenshot) {
    return (
      <div className="work-entry__preview work-entry__preview--image">
        <img
          src={project.screenshot}
          alt={project.screenshotAlt}
          width={project.screenshotWidth}
          height={project.screenshotHeight}
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  if (project.logo) {
    return (
      <div className="work-entry__preview work-entry__preview--logo">
        <img
          src={project.logo}
          alt={project.logoAlt}
          width={project.logoWidth}
          height={project.logoHeight}
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  return (
    <div className="work-entry__preview work-entry__preview--identity" aria-hidden="true">
      <span className="work-entry__initials">{project.identity.initials}</span>
      <span className="work-entry__identity-name">{project.identity.label}</span>
      <span className="work-entry__identity-detail">
        {project.identity.detail} · {primaryCategory}
      </span>
      <span className="work-entry__identity-tech">{project.tech.join(' · ')}</span>
    </div>
  )
}

function ProjectLinks({ project }) {
  if (project.live) {
    return (
      <div className="work-entry__links">
        <a className="work-link work-link--primary" href={project.live} target="_blank" rel="noopener noreferrer">
          View project <Icon name="arrowUpRight" size={16} />
        </a>
        {project.github && (
          <a className="work-link" href={project.github} target="_blank" rel="noopener noreferrer">
            GitHub <Icon name="github" size={16} />
          </a>
        )}
      </div>
    )
  }

  if (project.github) {
    return (
      <div className="work-entry__links">
        <a
          className="work-link work-link--primary"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} repository on GitHub`}
        >
          View project <Icon name="arrowUpRight" size={16} />
        </a>
      </div>
    )
  }

  return (
    <div className="work-entry__links">
      <a className="work-link work-link--primary" href="#research">
        Research details <Icon name="arrowDown" size={16} />
      </a>
    </div>
  )
}

export default function WorkIndex() {
  const sectionRef = useRef(null)
  const transitionRef = useRef(0)
  const [inView, setInView] = useState(false)
  const [filter, setFilter] = useState(allProjects)
  const [renderedFilter, setRenderedFilter] = useState(allProjects)
  const [isExiting, setIsExiting] = useState(false)

  const categories = useMemo(() => {
    const available = new Set(projects.flatMap(projectCategories))
    return [allProjects, ...workCategoryOrder.filter((category) => available.has(category))]
  }, [])

  const visible = useMemo(() => {
    if (renderedFilter === allProjects) return projects
    return projects.filter((project) => projectCategories(project).includes(renderedFilter))
  }, [renderedFilter])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      setInView(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => () => window.clearTimeout(transitionRef.current), [])

  const selectFilter = (category) => {
    setFilter(category)
    window.clearTimeout(transitionRef.current)

    if (reducedMotion() || category === renderedFilter) {
      setRenderedFilter(category)
      setIsExiting(false)
      return
    }

    setIsExiting(true)
    transitionRef.current = window.setTimeout(() => {
      setRenderedFilter(category)
      setIsExiting(false)
    }, 150)
  }

  return (
    <section
      className={`section work-section${inView ? ' is-in-view' : ''}`}
      id="work"
      aria-labelledby="work-title"
      ref={sectionRef}
    >
      <div className="container">
        <div className="work-heading" data-reveal>
          <h2 className="section-title" id="work-title">
            Selected work
          </h2>
          <p>Product engineering, web systems, and applied computer vision research.</p>
        </div>

        <div className="work-filters" role="group" aria-label="Filter projects" data-reveal>
          {categories.map((category) => (
            <button
              className="filter-btn"
              type="button"
              key={category}
              aria-pressed={filter === category}
              onClick={() => selectFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={`work-list${isExiting ? ' is-exiting' : ''}`} key={renderedFilter}>
          {visible.map((project, index) => {
            const [primaryCategory] = projectCategories(project)
            return (
              <article
                className={`work-entry${project.featured ? ' work-entry--featured' : ''}`}
                key={project.id}
                style={{ '--entry-index': Math.min(index, 8) }}
              >
                <ProjectPreview project={project} primaryCategory={primaryCategory} />

                <div className="work-entry__content">
                  <div className="work-entry__meta">
                    <span className="work-entry__category">{primaryCategory}</span>
                    {project.featured && <span className="work-entry__featured-label">Featured</span>}
                    <span className="work-entry__index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="work-entry__title">{project.title}</h3>
                  <p className="work-entry__desc">{project.description}</p>
                  {project.focus && <p className="work-entry__focus">{project.focus}</p>}
                  <ul className="work-entry__tech">
                    {project.tech.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <ProjectLinks project={project} />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
