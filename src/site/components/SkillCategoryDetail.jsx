import { FiArrowLeft } from 'react-icons/fi'
import TechIcon from './TechIcon.jsx'

export default function SkillCategoryDetail({ category, skills, onBack, titleRef }) {
  return (
    <div className="skills-detail" role="region" aria-labelledby="skills-detail-title">
      <button type="button" className="skills-back" onClick={onBack}>
        <FiArrowLeft aria-hidden="true" size={15} />
        All categories
      </button>

      <div className="skills-detail__head">
        <span className="skills-detail__icon">
          <TechIcon name={category.icon} size={22} />
        </span>
        <div className="skills-detail__copy">
          <h3 id="skills-detail-title" ref={titleRef} tabIndex={-1}>
            {category.label}
          </h3>
          <p>{category.description}</p>
        </div>
        <span className="skills-count" aria-live="polite">
          {skills.length} {skills.length === 1 ? 'skill' : 'skills'}
        </span>
      </div>

      <ul className="skill-tiles">
        {skills.map((skill, index) => (
          <li className="skill-tile" key={skill.name} style={{ '--tile-index': Math.min(index, 8) }}>
            <span className="skill-tile__icon">
              <TechIcon name={skill.icon} />
            </span>
            <span className="skill-tile__name">{skill.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
