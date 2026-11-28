import SecHead from './SecHead.jsx'
import { Entry } from './Experience.jsx'
import { education } from '../data/content.js'

export default function Education() {
  return (
    <section className="band" id="education" aria-labelledby="education-title">
      <div className="shell">
        <SecHead
          index="03"
          label="Education"
          id="education-title"
          title="Academic background."
          deck="Degree and thesis information presented for academic review."
        />

        <div className="experience__block">
          <h3 className="tl__group-label">University</h3>
          <ul className="timeline">
            {education.map((entry) => (
              <Entry entry={entry} key={entry.role} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
