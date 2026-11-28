import { experience } from '../data/content.js'

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title">Two roles, clearly stated.</h2>
          <p>Current engineering work and student leadership — nothing beyond the record.</p>
        </div>

        <div className="experience__grid">
          {experience.map((entry) => (
            <article
              className={`job${entry.status === 'Current' ? ' job--current' : ''}`}
              key={`${entry.role}-${entry.org}`}
              data-reveal
            >
              <div className="job__top">
                <span className="job__status">{entry.status}</span>
                <span className="job__dates">{entry.dates}</span>
              </div>
              <h3 className="job__title">{entry.role}</h3>
              <p className="job__org">{entry.org}</p>
              <p className="job__text">{entry.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
