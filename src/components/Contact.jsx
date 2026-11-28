import { contact } from '../data/content.js'

export default function Contact() {
  const email = contact.methods.find((method) => method.label === 'Email')

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="shell contact__inner">
        <div className="contact__head" data-reveal>
          <p className="contact__eyebrow">Contact</p>
          <h2 className="contact__title" id="contact-title">
            {contact.heading}
          </h2>
          <p className="contact__deck">{contact.deck}</p>
          {email && (
            <a className="contact__cta" href={email.href}>
              {contact.cta}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <ul className="contact__grid" data-reveal>
          {contact.methods.map((method) => (
            <li className="contact__cell" key={method.label}>
              <span className="contact__cell-k">{method.label}</span>
              <a
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {method.value}
                {method.href.startsWith('http') && (
                  <span aria-hidden="true"> ↗</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
