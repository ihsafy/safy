import { profile } from '../data/content.js'
import { useDhakaClock } from '../hooks.js'

export default function Hero() {
  const time = useDhakaClock()

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="shell">
        <div className="hero__top" data-reveal>
          <p className="hero__status">{profile.location}</p>
          <p className="hero__loc">
            {time ? `${time} BST` : 'Software Engineer · Logic Software Limited'}
          </p>
        </div>

        <div className="hero__grid">
          <div data-reveal>
            <h1 className="hero__name" id="hero-name">
              Iqbal Hossain{' '}
              <span className="hero__name-line is-accent">Safy</span>
            </h1>

            <p className="hero__position">
              {profile.positioning.map((part, i) => (
                <span key={part}>
                  {i > 0 && <span className="dot" aria-hidden="true" />}
                  <span>{part}</span>
                </span>
              ))}
            </p>

            <p className="hero__intro">{profile.intro}</p>

            <div className="hero__actions">
              <a className="btn btn--solid" href="#work">
                <span className="btn__label">
                  View Projects
                  <span className="btn__arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </a>
              <a className="btn btn--ghost" href="#contact">
                <span className="btn__label">Contact Me</span>
              </a>
            </div>
          </div>

          <div className="hero__aside" data-reveal>
            <div className="identity-card">
              <figure className="portrait">
                <img
                  src={profile.photo}
                  alt={profile.photoAlt}
                  width={profile.photoWidth}
                  height={profile.photoHeight}
                  fetchPriority="high"
                />
              </figure>
              <div className="identity-card__meta">
                <span className="identity-card__role">Current role</span>
                <span className="identity-card__name">Software Engineer</span>
                <span className="identity-card__org">Logic Software Limited</span>
                <span className="identity-card__dates">{profile.currentRoleDates}</span>
              </div>
            </div>

            <figure className="hero-figure">
              <img
                className="hero-figure__img"
                src={profile.heroImage}
                alt={profile.heroImageAlt}
                width={profile.heroImageWidth}
                height={profile.heroImageHeight}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>

        <ul className="hero__strip" data-reveal>
          {profile.facts.map((fact) => (
            <li key={fact.label}>
              <span className="hero__strip-k">{fact.label}</span>
              <span className="hero__strip-v">{fact.value}</span>
            </li>
          ))}
        </ul>

        <a className="hero__cue" href="#about">
          <span className="hero__cue-line" aria-hidden="true" />
          About me
        </a>
      </div>
    </section>
  )
}
