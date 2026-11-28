import { contact, profile } from '../data/content.js'
import { useDhakaClock } from '../hooks.js'

export default function Footer() {
  const time = useDhakaClock()
  const email = contact.methods.find((method) => method.label === 'Email')

  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <p className="site-footer__name">{profile.name}</p>

        <nav className="site-footer__links" aria-label="Footer navigation">
          <a href="#top">Back to top</a>
          {email && <a href={email.href}>Email</a>}
          <a href="#research">Research</a>
        </nav>

        <p className="site-footer__meta">
          © {new Date().getFullYear()} {profile.location}
          {time && <span> · Dhaka {time}</span>}
        </p>
      </div>
    </footer>
  )
}
