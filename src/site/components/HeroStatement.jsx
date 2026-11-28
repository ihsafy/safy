import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { contact, hero, identity, researchInterests } from '../../data/siteContent.js'

function SplitText({ text, highlight }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, index) => (
        <span
          className={`split-word${highlight && index === words.length - 1 ? ' hero-name__highlight' : ''}`}
          style={{ '--word-index': index }}
          key={`${word}-${index}`}
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </>
  )
}

export default function HeroStatement() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(
      () => setRoleIndex((index) => (index + 1) % hero.roles.length),
      2800,
    )
    return () => window.clearInterval(timer)
  }, [])

  const socials = contact.links.filter((link) => link.label === 'GitHub' || link.label === 'LinkedIn')

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="aurora" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__line">{identity.line}</p>
          <h1 className="hero-name" id="hero-name">
            <SplitText text={identity.name} highlight />
          </h1>
          <p className="role-swap">
            <span className="role-swap__dot" aria-hidden="true" />
            <span className="role-swap__text" key={hero.roles[roleIndex]}>
              {hero.roles[roleIndex]}
            </span>
          </p>
          <p className="hero-intro">
            <SplitText text={hero.intro} />
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work" data-magnetic>
              View Projects <Icon name="arrowDown" />
            </a>
            <a className="btn btn-secondary" href="#contact" data-magnetic>
              Contact Me <Icon name="arrowRight" />
            </a>
            {contact.cv && (
              <a className="btn btn-secondary" href={contact.cv} target="_blank" rel="noopener noreferrer">
                Download CV <Icon name="arrowUpRight" />
              </a>
            )}
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            {socials.map((link) => (
              <a
                className="icon-btn"
                href={link.href}
                key={link.label}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
              >
                <Icon name={link.label === 'GitHub' ? 'github' : 'linkedin'} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero-photo-frame" data-reveal>
            <span className="hero-tag hero-tag--one">{researchInterests[0]}</span>
            <figure className="hero-photo">
              <img
                src={identity.photo.src}
                alt={identity.photo.alt}
                width={identity.photo.width}
                height={identity.photo.height}
                fetchPriority="high"
              />
            </figure>
            <span className="hero-tag hero-tag--two">Medical AI</span>
          </div>
        </div>
      </div>
      <a className="scroll-hint" href="#work">
        <span className="scroll-hint__dot" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  )
}
