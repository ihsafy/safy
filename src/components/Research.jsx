import { research, thesis } from '../data/content.js'
import ResearchProfiles from './ResearchProfiles.jsx'

export default function Research() {
  return (
    <section className="section research" id="research" aria-labelledby="research-title">
      <div className="shell">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Research</p>
          <h2 id="research-title">A documented research record.</h2>
          <p>Publication status is reported exactly as supplied — nothing added or inflated.</p>
        </div>

        <div className="research__grid">
          <article className="thesis-feature" data-reveal>
            <div className="thesis-feature__head">
              <span>Undergraduate thesis</span>
              <span>{thesis.period}</span>
            </div>
            <h3 className="thesis-feature__title">{thesis.title}</h3>
            <p className="thesis-feature__text">{thesis.description}</p>
            <p className="thesis-feature__org">{thesis.institution}</p>
            <ul className="thesis-feature__stack" aria-label="Thesis topics">
              {thesis.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <div className="paper-stack">
            {research.map((entry) => (
              <article className="paper" key={entry.index} data-reveal>
                <div className="paper__body">
                  <h3 className="paper__title">{entry.title}</h3>
                  <ul className="paper__topics" aria-label="Topics">
                    {entry.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>
                <div className="paper__meta">
                  <span className="paper__venue">{entry.venue}</span>
                  <span
                    className={`paper__status${
                      entry.status.toLowerCase().includes('published') ? ' is-published' : ''
                    }`}
                  >
                    {entry.status}
                  </span>
                  {entry.note && <span className="paper__note">{entry.note}</span>}
                </div>
              </article>
            ))}
          </div>
        </div>

        <ResearchProfiles />
      </div>
    </section>
  )
}
