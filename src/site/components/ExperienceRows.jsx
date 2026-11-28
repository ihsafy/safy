import { experience } from '../../data/siteContent.js'

export default function ExperienceRows() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <h2 className="section-title" id="experience-title" data-reveal>
          Experience
        </h2>

        <div className="experience-list">
          {experience.map((entry) => (
            <article className="experience-row" data-experience-row key={`${entry.role}-${entry.organization}`} data-reveal>
              <p className="experience-row__date">{entry.dates}</p>
              <div>
                <h3>{entry.role}</h3>
                <p className="experience-row__org">{entry.organization}</p>
                <p className="experience-row__text">{entry.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
