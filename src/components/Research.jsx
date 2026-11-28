import SecHead from './SecHead.jsx'
import ResearchProfiles from './ResearchProfiles.jsx'
import { research, thesis } from '../data/content.js'

export default function Research() {
  return (
    <section className="band" id="research" aria-labelledby="research-title">
      <div className="shell">
        <SecHead
          index="07"
          label="Research"
          id="research-title"
          title="Papers, datasets, and thesis."
          deck="Publication status exactly as reported — nothing added, nothing inflated."
        />

        <aside className="panel thesis" aria-labelledby="thesis-title" data-reveal>
          <div className="panel__head">
            <span id="thesis-title">Undergraduate Thesis</span>
            <span>{thesis.period}</span>
          </div>
          <div className="thesis__body">
            <h3 className="thesis__title">{thesis.title}</h3>
            <p className="thesis__text">{thesis.description}</p>
            <p className="thesis__org">{thesis.institution}</p>
            <ul className="thesis__stack" aria-label="Thesis topics">
              {thesis.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </aside>

        <ol className="papers">
          {research.map((entry) => (
            <li className="paper" key={entry.index} data-reveal>
              <p className="paper__idx">{entry.index}</p>
              <div>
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
            </li>
          ))}
        </ol>

        <ResearchProfiles />
      </div>
    </section>
  )
}
