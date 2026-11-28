import { education, thesis } from '../data/content.js'

export default function Education() {
  const entry = education[0]

  return (
    <section className="section education" id="education" aria-labelledby="education-title">
      <div className="shell">
        <div className="education__grid">
          <div className="education__head" data-reveal>
            <p className="eyebrow">Education</p>
            <h2 id="education-title">Academic foundation.</h2>
            <p>Undergraduate Computer Science, with a thesis in machine learning and imaging.</p>
          </div>

          <article className="education__card" data-reveal>
            <p className="education__degree">{entry.role}</p>
            <p className="education__org">{entry.org}</p>
            <p className="education__period">{entry.dates}</p>

            <div className="education__thesis">
              <p className="eyebrow">Thesis</p>
              <h3>{thesis.title}</h3>
              <p>{thesis.description}</p>
              <ul className="education__stack" aria-label="Thesis topics">
                {thesis.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
