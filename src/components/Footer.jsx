import { contact, profile } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <p className="site-footer__name">{profile.name}</p>

        <ul className="site-footer__links">
          <li>
            <a href="#top">Back to top</a>
          </li>
          <li>
            <a href={contact.methods[0]?.href}>Email</a>
          </li>
        </ul>

        <p className="site-footer__meta">
          © {new Date().getFullYear()} {profile.name} — {profile.location}
        </p>
      </div>
    </footer>
  )
}
