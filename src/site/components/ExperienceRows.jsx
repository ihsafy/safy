import { experience } from '../../data/siteContent.js'

export default function ExperienceRows() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <div className="experience-heading" data-reveal>
          <h2 className="section-title" id="experience-title">
            Experience
          </h2>
          <p>Professional roles and university service.</p>
        </div>

        <div className="experience-timeline">
          {experience.map((entry, index) => (
            <article
              className={`experience-entry${entry.status ? ' is-current' : ''}`}
              key={`${entry.role}-${entry.organization}`}
              style={{ '--entry-index': index, '--reveal-delay': `${index * 70}ms` }}
              data-experience-row
              data-reveal
            >
              <span className="experience-entry__marker" aria-hidden="true" />
              <div className="experience-entry__meta">
                <span className="experience-entry__date">{entry.dates}</span>
                {entry.status && (
                  <span className="experience-entry__status">
                    <span className="experience-entry__status-dot" aria-hidden="true" />
                    {entry.status}
                  </span>
                )}
              </div>
              <div className="experience-entry__body">
                <h3 className="experience-entry__role">{entry.role}</h3>
                <p className="experience-entry__organization">{entry.organization}</p>
                <p className="experience-entry__description">{entry.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
