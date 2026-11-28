import { skills } from '../../data/siteContent.js'

export default function SkillGroups() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 className="section-title" id="skills-title" data-reveal>
          Skills
        </h2>
        <div className="skill-groups">
          {skills.map((group) => (
            <div className="skill-group" key={group.label} data-reveal>
              <h3>{group.label}</h3>
              <p>{group.items.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
