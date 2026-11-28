import { contact, profile } from '../data/content.js'

export default function Hero() {
  const organisation = profile.role.split(' at ')[1] || profile.role

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="shell hero__shell">
        <div className="hero__meta">
          <span>Portfolio / 2026</span>
          <span>{profile.location}</span>
        </div>

        <div className="hero__head">
          <p className="hero__kicker">Software Engineer · AI &amp; Computer Vision</p>
          <h1 className="hero__title" id="hero-title">
            <span>Iqbal Hossain</span>{' '}
            <span>Safy</span>
          </h1>
        </div>

        <div className="hero__body">
          <div className="hero__intro">
            <p className="hero__role">{profile.role}</p>
            <p className="hero__lead">{profile.intro}</p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#work">
                View projects
                <span aria-hidden="true">↗</span>
              </a>
              <a className="btn btn--ghost" href={contact.methods[0]?.href || '#contact'}>
                Email me
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <figure className="hero__portrait">
            <img
              src={profile.photo}
              alt={profile.photoAlt}
              width={profile.photoWidth}
              height={profile.photoHeight}
              fetchPriority="high"
            />
            <figcaption>
              <span className="hero__org">{organisation}</span>
              <span className="hero__dates">{profile.currentRoleDates}</span>
            </figcaption>
          </figure>

          <div className="hero__focus">
            <p className="hero__focus-title">Working across</p>
            <ul>
              {profile.positioning.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="hero__link" href="#research">
              Research record
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <dl className="hero__strip">
          {profile.facts.map((fact) => (
            <div className="hero__fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
