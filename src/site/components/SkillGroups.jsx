import { skills } from '../../data/siteContent.js'

export default function SkillGroups() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 className="section-title" id="skills-title" data-reveal>
          Skills
        </h2>
        <div className="skills-grid">
          {skills.map((group) => (
            <article className="skill-group" key={group.label} data-reveal data-stagger>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
