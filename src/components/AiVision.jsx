import { aiVision } from '../data/content.js'

export default function AiVision() {
  const total = aiVision.reduce((count, group) => count + group.items.length, 0)

  return (
    <section className="section ai" id="ai" aria-labelledby="ai-title">
      <div className="shell ai__grid">
        <div className="ai__head" data-reveal>
          <p className="eyebrow">AI &amp; Vision</p>
          <h2 id="ai-title">Machine intelligence, applied.</h2>
          <p>
            {total} directions grounded in coursework, projects, datasets, and papers — not a
            list of aspirations.
          </p>
        </div>

        <div className="ai__matrix">
          {aiVision.map((group) => (
            <div className="ai__group" key={group.title} data-reveal>
              <h3>{group.title}</h3>
              <ul className="ai__rows">
                {group.items.map((item) => (
                  <li className="ai__row" key={item.term}>
                    <span className="ai__term">{item.term}</span>
                    <span className="ai__note">{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
