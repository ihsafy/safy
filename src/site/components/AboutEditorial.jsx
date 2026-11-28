import { about, education, identity } from '../../data/siteContent.js'

export default function AboutEditorial() {
  const [quote, ...paragraphs] = about.paragraphs

  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <h2 className="section-title" id="about-title" data-reveal>
          About
        </h2>
        <div className="about-grid">
          <div className="about-main">
            <p className="about-quote" data-reveal>
              {quote}
            </p>
            <div className="about-copy">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} data-reveal data-stagger>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <aside className="about-facts surface" aria-label="At a glance" data-reveal>
            <p className="label">At a glance</p>
            <dl>
              <div>
                <dt>Based in</dt>
                <dd>{identity.location}</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>
                  {education.degree}, {education.institution}
                </dd>
              </div>
              {about.notes
                .filter((note) => note.label !== 'Based in')
                .map((note) => (
                  <div key={note.label}>
                    <dt>{note.label}</dt>
                    <dd>{note.value}</dd>
                  </div>
                ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
