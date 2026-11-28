import { about, profile } from '../data/content.js'

export default function About() {
  const tiles = [
    { label: 'Based in', value: profile.location },
    { label: 'Degree', value: 'BSc CSE · East West University' },
    { label: 'Languages', value: 'Bangla, English' },
  ]

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="about__grid">
          <div className="about__head" data-reveal>
            <p className="eyebrow">Profile</p>
            <h2 className="about__title" id="about-title">
              Engineering with a research mind.
            </h2>
          </div>

          <div className="about__body" data-reveal>
            <p className="about__lead">{about.lead}</p>
            <p className="about__text">{about.body}</p>
            <p className="about__text">{about.closing}</p>
          </div>
        </div>

        <dl className="about__tiles" data-reveal>
          {tiles.map((tile) => (
            <div className="about__tile" key={tile.label}>
              <dt>{tile.label}</dt>
              <dd>{tile.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
