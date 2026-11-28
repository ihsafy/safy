import { experience } from '../../data/siteContent.js'
import Icon from './Icon.jsx'

export default function ExperienceRows() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <h2 className="section-title" id="experience-title" data-reveal>
          Experience
        </h2>

        <div className="experience-list">
          {experience.map((entry) => (
            <article className="motion-row" data-experience-row key={`${entry.role}-${entry.organization}`} data-reveal data-stagger>
              <p className="motion-row__meta">{entry.dates}</p>
              <div>
                <h3 className="motion-row__title">{entry.role}</h3>
                <p className="motion-row__text">{entry.organization}</p>
                <p className="motion-row__text">{entry.description}</p>
              </div>
              <span className="motion-row__arrow" aria-hidden="true">
                <Icon name="arrowUpRight" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
