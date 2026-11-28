import { certification, education } from '../../data/siteContent.js'

export default function EducationRecord() {
  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="container">
        <h2 className="section-title" id="education-title" data-reveal>
          Education
        </h2>

        <article className="education-record" data-reveal>
          <h3>{education.institution}</h3>
          <p className="education-record__place">{education.location}</p>
          <dl className="definition-list">
            <div>
              <dt>Degree</dt>
              <dd>{education.degree}</dd>
            </div>
            <div>
              <dt>Years</dt>
              <dd>{education.years}</dd>
            </div>
            <div>
              <dt>Thesis</dt>
              <dd>{education.thesis}</dd>
            </div>
          </dl>
        </article>

        <div className="achievement-list" data-reveal>
          <h3>Certification</h3>
          <ul>
            <li>
              <p className="achievement-list__title">
                {certification.label} · {certification.title}
              </p>
              <p className="achievement-list__meta">{certification.date}</p>
              <p>{certification.paper}</p>
              <p className="achievement-list__meta">{certification.contribution}</p>
              <a href={certification.image} target="_blank" rel="noopener noreferrer">
                View certificate <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
