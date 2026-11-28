import { identity } from '../../data/siteContent.js'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>© 2026 {identity.name}</p>
        <nav aria-label="Footer">
          <a href="#work">Work</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </nav>
      </div>
    </footer>
  )
}
