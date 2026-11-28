import { useEffect, useMemo, useRef, useState } from 'react'
import { FiArrowUpRight, FiSearch, FiX } from 'react-icons/fi'
import { featuredAreas, skillCategories, skills } from '../../data/siteContent.js'
import TechIcon from './TechIcon.jsx'

const reducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function SkillGroups() {
  const sectionRef = useRef(null)
  const transitionRef = useRef(0)
  const [inView, setInView] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [renderedCategory, setRenderedCategory] = useState('all')
  const [isExiting, setIsExiting] = useState(false)
  const [query, setQuery] = useState('')

  const categoryById = useMemo(() => new Map(skillCategories.map((category) => [category.id, category])), [])
  const normalizedQuery = query.trim().toLowerCase()

  const visibleSkills = useMemo(() => {
    if (normalizedQuery) {
      return skills.filter((skill) => skill.name.toLowerCase().includes(normalizedQuery))
    }
    if (renderedCategory === 'all') return skills
    return skills.filter((skill) => skill.categories.includes(renderedCategory))
  }, [normalizedQuery, renderedCategory])

  const panelCategory = categoryById.get(renderedCategory)
  const panelTitle = normalizedQuery ? 'Search results' : panelCategory.label
  const panelDescription = normalizedQuery ? 'Matching skills across every category.' : panelCategory.description

  const categoryLabel = (id) => categoryById.get(id)?.shortLabel ?? id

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

  const selectCategory = (id) => {
    setQuery('')
    setActiveCategory(id)
    window.clearTimeout(transitionRef.current)

    if (reducedMotion() || id === renderedCategory) {
      setRenderedCategory(id)
      setIsExiting(false)
      return
    }

    setIsExiting(true)
    transitionRef.current = window.setTimeout(() => {
      setRenderedCategory(id)
      setIsExiting(false)
    }, 150)
  }

  return (
    <section
      className={`section skills-section${inView ? ' is-in-view' : ''}`}
      id="skills"
      aria-labelledby="skills-title"
      ref={sectionRef}
    >
      <div className="container">
        <div className="skills-heading" data-reveal>
          <h2 className="section-title" id="skills-title">
            Skills
          </h2>
          <p className="skills-intro">
            A structured map of the languages, tools, and workflows behind my engineering and research work.
          </p>
        </div>

        <div className="featured-areas" aria-label="Featured technical areas" data-reveal data-stagger>
          {featuredAreas.map((area, index) => (
            <button
              className="featured-area"
              type="button"
              key={area.id}
              style={{ '--featured-index': index }}
              onClick={() => selectCategory(area.category)}
            >
              <span className="featured-area__icon">
                <TechIcon name={area.icon} size={19} />
              </span>
              <span className="featured-area__body">
                <span className="featured-area__title">{area.title}</span>
                <span className="featured-area__description">{area.description}</span>
              </span>
              <span className="featured-area__action">
                Explore <FiArrowUpRight aria-hidden="true" size={14} />
              </span>
            </button>
          ))}
        </div>

        <div className="skills-explorer" data-reveal>
          <div className="skills-toolbar">
            <div className="category-tabs" aria-label="Skill categories">
              {skillCategories.map((category) => (
                <button
                  className="category-tab"
                  type="button"
                  key={category.id}
                  aria-pressed={activeCategory === category.id}
                  onClick={() => selectCategory(category.id)}
                >
                  {category.shortLabel}
                </button>
              ))}
            </div>

            <label className="skill-search">
              <FiSearch aria-hidden="true" size={17} />
              <span className="sr-only">Search skills</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search skills"
              />
              {query && (
                <button
                  className="skill-search__clear"
                  type="button"
                  aria-label="Clear skill search"
                  onClick={() => setQuery('')}
                >
                  <FiX aria-hidden="true" size={15} />
                </button>
              )}
            </label>
          </div>

          <div className={`skills-panel${isExiting ? ' is-exiting' : ''}`} id="skills-panel" key={renderedCategory}>
            <div className="skills-panel__head">
              <div>
                <h3>{panelTitle}</h3>
                <p>{panelDescription}</p>
              </div>
              <span className="skills-count" aria-live="polite">
                {visibleSkills.length} {visibleSkills.length === 1 ? 'skill' : 'skills'}
              </span>
            </div>

            {visibleSkills.length > 0 ? (
              <ul className="skill-tiles">
                {visibleSkills.map((skill, index) => (
                  <li className="skill-tile" key={skill.name} style={{ '--tile-index': Math.min(index, 10) }}>
                    <span className="skill-tile__icon">
                      <TechIcon name={skill.icon} />
                    </span>
                    <span className="skill-tile__body">
                      <span className="skill-tile__name">{skill.name}</span>
                      <span className="skill-tile__meta">{skill.categories.map(categoryLabel).join(' · ')}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="skills-empty">
                <FiSearch aria-hidden="true" size={22} />
                <p>No skills match “{query}”.</p>
                <button type="button" onClick={() => setQuery('')}>
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
