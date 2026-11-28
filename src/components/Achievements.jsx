import { useState } from 'react'
import SecHead from './SecHead.jsx'
import CertificateModal from './CertificateModal.jsx'
import { certificate } from '../data/content.js'

export default function Achievements() {
  const [open, setOpen] = useState(false)

  return (
    <section className="band" id="achievements" aria-labelledby="achievements-title">
      <div className="shell">
        <SecHead
          index="08"
          label="Achievements"
          id="achievements-title"
          title="Conference presentation."
          deck="Presentation record as reported on the certificate — no prize or authorship ranking is claimed."
        />

        <article className="award" data-reveal>
          <div className="award__media">
            <img
              src={certificate.image}
              alt={certificate.imageAlt}
              width="1080"
              height="883"
              loading="lazy"
              decoding="async"
            />
            <button type="button" className="award__zoom" onClick={() => setOpen(true)}>
              View Certificate
              <span aria-hidden="true">⤢</span>
            </button>
          </div>

          <div className="award__body">
            <span className="award__flag">{certificate.label}</span>
            <p className="award__paper">Presented paper: {certificate.paperTitle}</p>
            <p className="award__text">{certificate.description}</p>

            <dl className="award__facts">
              <div className="facts__row">
                <dt className="facts__k">Conference</dt>
                <dd className="facts__v">{certificate.conference}</dd>
              </div>
              <div className="facts__row">
                <dt className="facts__k">Dates</dt>
                <dd className="facts__v">{certificate.dates}</dd>
              </div>
              <div className="facts__row">
                <dt className="facts__k">Contribution</dt>
                <dd className="facts__v">{certificate.contribution}</dd>
              </div>
              <div className="facts__row">
                <dt className="facts__k">Contributors</dt>
                <dd className="facts__v award__people">
                  {certificate.contributors.join(', ')}
                </dd>
              </div>
            </dl>
          </div>
        </article>
      </div>

      <CertificateModal open={open} onClose={() => setOpen(false)} />
    </section>
  )
}
