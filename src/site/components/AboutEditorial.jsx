import { about } from '../../data/siteContent.js'

export default function AboutEditorial() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container about-section__grid">
        <div className="about-notes" data-reveal>
          <h2 className="section-title" id="about-title">
            About
          </h2>
          <dl>
            {about.notes.map((note) => (
              <div key={note.label}>
                <dt>{note.label}</dt>
                <dd>{note.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="about-copy" data-reveal>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
