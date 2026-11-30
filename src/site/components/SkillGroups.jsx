import { useEffect, useMemo, useRef, useState } from 'react'
import { skillCategories, skills } from '../../data/siteContent.js'
import SkillCategoryCard from './SkillCategoryCard.jsx'
import SkillCategoryDetail from './SkillCategoryDetail.jsx'

const reducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function SkillGroups() {
  const sectionRef = useRef(null)
  const cardRefs = useRef({})
  const detailTitleRef = useRef(null)
  const lastCategoryRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  const categoryById = useMemo(
    () => new Map(skillCategories.map((category) => [category.id, category])),
    [],
  )

  const skillsByCategory = useMemo(() => {
    const grouped = new Map(skillCategories.map((category) => [category.id, []]))
    skills.forEach((skill) => {
      skill.categories.forEach((id) => {
        if (grouped.has(id)) grouped.get(id).push(skill)
      })
    })
    return grouped
  }, [])

  const selectedCategory = selectedId ? categoryById.get(selectedId) ?? null : null
  const selectedSkills = selectedId ? skillsByCategory.get(selectedId) ?? [] : []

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

  useEffect(() => {
    if (selectedId) {
      detailTitleRef.current?.focus()
      return
    }
    const previousId = lastCategoryRef.current
    if (!previousId) return
    cardRefs.current[previousId]?.focus()
    lastCategoryRef.current = null
  }, [selectedId])

  const openCategory = (id) => {
    if (selectedId === id) return
    lastCategoryRef.current = id
    setSelectedId(id)
  }

  const showAllCategories = () => setSelectedId(null)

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
            Technical Skills
          </h2>
          <p className="skills-intro">
            Explore my technical capabilities across programming, AI, software development, and engineering tools.
          </p>
        </div>

        <div className="skills-stage" key={selectedId ?? 'overview'}>
          {selectedCategory ? (
            <SkillCategoryDetail
              category={selectedCategory}
              skills={selectedSkills}
              onBack={showAllCategories}
              titleRef={detailTitleRef}
            />
          ) : (
            <div className="skills-categories" aria-label="Skill categories">
              {skillCategories.map((category, index) => (
                <SkillCategoryCard
                  key={category.id}
                  category={category}
                  count={skillsByCategory.get(category.id)?.length ?? 0}
                  index={index}
                  onSelect={openCategory}
                  buttonRef={(node) => {
                    cardRefs.current[category.id] = node
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
