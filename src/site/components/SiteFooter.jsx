import { identity } from '../../data/siteContent.js'
import Icon from './Icon.jsx'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>© 2026 {identity.name}</p>
        <nav className="footer-links" aria-label="Footer">
          <a className="footer-link" href="#work">Work</a>
          <a className="footer-link" href="#research">Research</a>
          <a className="footer-link" href="#contact">Contact</a>
          <a className="footer-link" href="#top">
            Back to top <Icon name="arrowUpRight" />
          </a>
        </nav>
      </div>
    </footer>
  )
}
