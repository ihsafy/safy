import { certification, education } from '../../data/siteContent.js'
import Icon from './Icon.jsx'

export default function EducationRecord() {
  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="container">
        <h2 className="section-title" id="education-title" data-reveal>
          Education
        </h2>

        <article className="motion-row" data-reveal>
          <p className="motion-row__meta">{education.years}</p>
          <div>
            <h3 className="motion-row__title">{education.institution}</h3>
            <p className="motion-row__text">{education.degree}</p>
            <p className="motion-row__text">{education.location}</p>
            <p className="motion-row__text">Thesis: {education.thesis}</p>
          </div>
          <span className="motion-row__arrow" aria-hidden="true">
            <Icon name="graduation" />
          </span>
        </article>

        <div className="education-cert surface" data-reveal>
          <div>
            <p className="label">Certification</p>
            <h3 className="project-card__title">{certification.title}</h3>
            <p className="motion-row__text">{certification.label} · {certification.date}</p>
            <p className="motion-row__text">{certification.paper}</p>
            <p className="motion-row__text">{certification.contribution}</p>
            <a className="link-inline" href={certification.image} target="_blank" rel="noopener noreferrer">
              View certificate <Icon name="arrowUpRight" />
            </a>
          </div>
          <img
            src={certification.image}
            alt={certification.imageAlt}
            width={certification.width}
            height={certification.height}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
