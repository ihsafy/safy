import Icon from './Icon.jsx'
import CopyEmailButton from './CopyEmailButton.jsx'
import { contact } from '../../data/siteContent.js'

function iconFor(label) {
  if (label === 'GitHub') return 'github'
  if (label === 'LinkedIn') return 'linkedin'
  if (label === 'Phone') return 'phone'
  if (label.includes('Scholar')) return 'graduation'
  return 'globe'
}

export default function ContactClose() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <p className="label" data-reveal>
          Contact
        </p>
        <h2 className="contact-heading" id="contact-title" data-reveal>
          Let&apos;s work together.
        </h2>
        <p className="contact-invitation" data-reveal>
          {contact.invitation}
        </p>

        <div className="contact-email-row" data-reveal>
          <a className="contact-email" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <CopyEmailButton email={contact.email} />
        </div>

        <div className="contact-links" data-reveal data-stagger>
          {contact.links.map((link) => (
            <a
              className="btn btn-secondary"
              href={link.href}
              key={link.label}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              data-magnetic
            >
              <Icon name={iconFor(link.label)} />
              {link.label}
              <Icon name="arrowUpRight" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
