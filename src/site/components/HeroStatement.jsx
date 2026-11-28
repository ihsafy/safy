import { hero, identity } from '../../data/siteContent.js'

export default function HeroStatement() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="container hero__inner">
        <p className="hero__line">{identity.line}</p>
        <h1 className="hero__name" id="hero-name">
          {identity.name}
        </h1>
        <p className="hero__intro">{hero.intro}</p>
        <div className="hero__links">
          <a href="#work">
            Selected work <span aria-hidden="true">↓</span>
          </a>
          <a href="#contact">
            Get in touch <span aria-hidden="true">→</span>
          </a>
        </div>
        <figure className="hero-photo">
          <img
            src={identity.photo.src}
            alt={identity.photo.alt}
            width={identity.photo.width}
            height={identity.photo.height}
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  )
}
