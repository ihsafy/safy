import { certification, education } from '../../data/siteContent.js'
import Icon from './Icon.jsx'

export default function EducationRecord() {
  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="container">
        <div className="education-heading" data-reveal>
          <h2 className="section-title" id="education-title">
            Education
          </h2>
          <p>Academic background and research connection.</p>
        </div>

        <article className="education-profile" data-reveal>
          <div className="education-profile__identity">
            <div className="education-mark" aria-hidden="true">
              <span>EWU</span>
            </div>
            <div className="education-profile__summary">
              <p className="label">Undergraduate degree</p>
              <h3 className="education-profile__degree">{education.degree}</h3>
              <p className="education-profile__institution">{education.institution}</p>
              <p className="education-profile__location">{education.location}</p>
            </div>
          </div>

          <div className="education-profile__metadata">
            <div className="education-metadata-row">
              <span>Discipline</span>
              <strong>{education.discipline}</strong>
            </div>
            <div className="education-metadata-row">
              <span>Study period</span>
              <strong>{education.years}</strong>
            </div>
          </div>
        </article>

        <div className="education-details">
          <div className="education-focus" data-reveal>
            <p className="label">Academic focus</p>
            <ul>
              {education.focus.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <a className="education-thesis" href="#research" data-reveal>
            <span className="label">Undergraduate thesis</span>
            <span className="education-thesis__title">{education.thesis}</span>
            <span className="education-thesis__action">
              View research <Icon name="arrowUpRight" size={16} />
            </span>
          </a>
        </div>

        <article className="education-certificate" data-reveal>
          <div>
            <p className="label">Academic presentation</p>
            <h3 className="education-certificate__title">{certification.title}</h3>
            <p className="education-certificate__meta">
              {certification.label} · {certification.date}
            </p>
            <p className="education-certificate__paper">{certification.paper}</p>
            <p className="education-certificate__contribution">{certification.contribution}</p>
            <a
              className="link-inline"
              href={certification.image}
              target="_blank"
              rel="noopener noreferrer"
            >
              View certificate <Icon name="arrowUpRight" size={16} />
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
        </article>
      </div>
    </section>
  )
}
