import { contact } from '../../data/siteContent.js'

export default function ContactClose() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <h2 className="section-title" id="contact-title" data-reveal>
          Contact
        </h2>
        <p className="contact-section__invitation" data-reveal>
          {contact.invitation}
        </p>
        <a className="contact-section__email" href={`mailto:${contact.email}`} data-reveal>
          {contact.email}
        </a>
        <ul className="contact-section__links" data-reveal>
          {contact.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
