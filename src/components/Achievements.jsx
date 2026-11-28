import { useState } from 'react'
import { certificate } from '../data/content.js'
import CertificateModal from './CertificateModal.jsx'

export default function Achievements() {
  const [open, setOpen] = useState(false)

  return (
    <section className="section achievements" id="achievements" aria-labelledby="achievements-title">
      <div className="shell">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Achievements</p>
          <h2 id="achievements-title">Recognition, with the record attached.</h2>
          <p>The certificate is supplementary; every fact is written out in text.</p>
        </div>

        <article className="certificate" data-reveal>
          <div className="certificate__visual">
            <img
              src={certificate.image}
              alt={certificate.imageAlt}
              width="1080"
              height="883"
              decoding="async"
            />
          </div>
          <div className="certificate__body">
            <p className="certificate__label">{certificate.label}</p>
            <h3 className="certificate__title">{certificate.conference}</h3>
            <p className="certificate__text">{certificate.description}</p>
            <dl className="certificate__facts">
              <div>
                <dt>Paper</dt>
                <dd>{certificate.paperTitle}</dd>
              </div>
              <div>
                <dt>Dates</dt>
                <dd>{certificate.dates}</dd>
              </div>
              <div>
                <dt>Contribution</dt>
                <dd>{certificate.contribution}</dd>
              </div>
            </dl>
            <button type="button" className="award__zoom" onClick={() => setOpen(true)}>
              View certificate
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </article>
      </div>

      <CertificateModal open={open} onClose={() => setOpen(false)} />
    </section>
  )
}
