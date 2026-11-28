import { publications, researchInterests, researchProfiles, thesis } from '../../data/siteContent.js'

export default function ResearchRecord() {
  return (
    <section className="section research-section" id="research" aria-labelledby="research-title">
      <div className="container">
        <h2 className="section-title" id="research-title" data-reveal>
          Research
        </h2>

        <article className="thesis-article" data-reveal>
          <p className="eyebrow">Undergraduate thesis</p>
          <h3>{thesis.title}</h3>
          <p className="thesis-article__meta">
            {thesis.institution} · {thesis.period}
          </p>
          {thesis.figure && (
            <figure className="thesis-article__figure">
              <img src={thesis.figure.src} alt={thesis.figure.alt} />
              <figcaption>{thesis.figure.caption}</figcaption>
            </figure>
          )}
          <dl className="definition-list">
            {thesis.details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <div className="publications" data-reveal>
          <h3>Publications and datasets</h3>
          <ol>
            {publications.map((item) => (
              <li key={item.title}>
                <p className="publication__title">{item.title}</p>
                <p className="publication__meta">
                  {item.venue} · {item.status}
                  {item.note ? ` · ${item.note}` : ''}
                </p>
                <p className="publication__topics">{item.topics.join(', ')}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="research-lines" data-reveal>
          <p>
            <span className="eyebrow">Interests</span>
            {researchInterests.join(', ')}
          </p>
          <p>
            <span className="eyebrow">Profiles</span>
            {researchProfiles.map((profile, index) => (
              <span key={profile.label}>
                {index > 0 && ' · '}
                <a href={profile.href} target="_blank" rel="noopener noreferrer">
                  {profile.label} <span aria-hidden="true">↗</span>
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
