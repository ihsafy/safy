import { FiArrowUpRight } from 'react-icons/fi'
import TechIcon from './TechIcon.jsx'

export default function SkillCategoryCard({ category, count, index, onSelect, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className="skill-category-card"
      data-category-id={category.id}
      style={{ '--card-index': Math.min(index, 6) }}
      onClick={() => onSelect(category.id)}
      aria-label={`Explore ${category.label}, ${count} skills`}
    >
      <span className="skill-category-card__top">
        <span className="skill-category-card__icon">
          <TechIcon name={category.icon} size={20} />
        </span>
        <span className="skill-category-card__count">{count} skills</span>
      </span>
      <span className="skill-category-card__title">{category.label}</span>
      <span className="skill-category-card__description">{category.description}</span>
      <span className="skill-category-card__action">
        Explore <FiArrowUpRight aria-hidden="true" size={14} />
      </span>
    </button>
  )
}
