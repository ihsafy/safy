import { publications, researchInterests, thesis } from '../../data/siteContent.js'
import Icon from './Icon.jsx'

function MarqueeTrack({ hidden }) {
  return (
    <div className="marquee-track" aria-hidden={hidden ? 'true' : undefined}>
      {researchInterests.map((interest) => (
        <span className="marquee-item" key={interest}>
          {interest}
        </span>
      ))}
    </div>
  )
}

export default function ResearchRecord() {
  return (
    <section className="section research-section" id="research" aria-labelledby="research-title">
      <div className="container">
        <h2 className="section-title" id="research-title" data-reveal>
          Research &amp; AI
        </h2>

        <article className="thesis-card surface" data-reveal>
          <div className="thesis-card__main">
            <p className="label">Featured thesis</p>
            <h3 className="thesis-card__title">{thesis.title}</h3>
            <p className="thesis-card__meta">
              {thesis.institution} · {thesis.period}
            </p>
            {thesis.figure && (
              <figure className="thesis-figure">
                <img src={thesis.figure.src} alt={thesis.figure.alt} loading="lazy" />
                <figcaption>{thesis.figure.caption}</figcaption>
              </figure>
            )}
          </div>
          <dl className="thesis-grid">
            {thesis.details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <div className="publications">
          <h3 data-reveal>Publications &amp; datasets</h3>
          {publications.map((item) => (
            <article className="motion-row" key={item.title} data-reveal data-stagger>
              <p className="motion-row__meta">{item.status}</p>
              <div>
                <h4 className="motion-row__title">{item.title}</h4>
                <p className="motion-row__text">
                  {item.venue}
                  {item.note ? ` · ${item.note}` : ''}
                </p>
                <div className="publication-topics">
                  {item.topics.map((topic) => (
                    <span className="pill" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
              <span className="motion-row__arrow" aria-hidden="true">
                <Icon name="arrowUpRight" />
              </span>
            </article>
          ))}
        </div>

        <div className="interest-marquee" aria-label="Research interests">
          <MarqueeTrack />
          <MarqueeTrack hidden />
        </div>
      </div>
    </section>
  )
}
