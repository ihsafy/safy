import { researchProfiles } from '../data/content.js'

export default function ResearchProfiles() {
  return (
    <aside className="profiles" aria-labelledby="profiles-title" data-reveal>
      <p className="profiles__label" id="profiles-title">
        Research profiles
      </p>
      <ul className="profiles__list">
        {researchProfiles.map((item) => (
          <li key={item.label}>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              <span>
                <strong>{item.label}</strong>
                <span>{item.note}</span>
              </span>
              <span className="profiles__arrow" aria-hidden="true">
                ↗
              </span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
