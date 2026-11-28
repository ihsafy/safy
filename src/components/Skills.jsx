import { useState } from 'react'
import { skills } from '../data/content.js'

export default function Skills() {
  const [openId, setOpenId] = useState(null)
  const total = skills.reduce((count, group) => count + group.items.length, 0)

  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Skills</p>
          <h2 id="skills-title">A working map, not a scorecard.</h2>
          <p>
            {total} technologies across {skills.length} areas. Open a group to see what each
            one is used for.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((group) => {
            const isOpen = openId === group.id
            return (
              <article className={`skill-card${isOpen ? ' is-open' : ''}`} key={group.id} data-reveal>
                <div className="skill-card__top">
                  <h3 className="skill-card__title">{group.group}</h3>
                  <span className="skill-card__count" aria-hidden="true">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="skill-card__summary">{group.summary}</p>
                <ul className="skill-card__chips" aria-label={`${group.group} technologies`}>
                  {group.items.map((item) => (
                    <li key={item.name}>{item.name}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="skill-card__toggle"
                  aria-expanded={isOpen}
                  aria-controls={`skill-notes-${group.id}`}
                  onClick={() => setOpenId(isOpen ? null : group.id)}
                >
                  {isOpen ? 'Hide details' : 'View details'}
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <ul className="skill-card__notes" id={`skill-notes-${group.id}`}>
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <strong>{item.name}</strong>
                        <span>{item.note}</span>
                        {item.learning && <em>Learning</em>}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
