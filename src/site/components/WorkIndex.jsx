import { projects } from '../../data/siteContent.js'

function ProjectLinks({ project }) {
  return (
    <p className="work-item__links">
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer">
          Live <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.anchor && (
        <a href={project.anchor}>
          Research <span aria-hidden="true">↓</span>
        </a>
      )}
    </p>
  )
}

function ProjectBody({ project }) {
  return (
    <div className="work-item__body">
      <h3>{project.title}</h3>
      <p className="work-item__description">{project.description}</p>
      <p className="work-item__tech">{project.tech.join(' / ')}</p>
      <ProjectLinks project={project} />
    </div>
  )
}

export default function WorkIndex() {
  const [featured, ...rest] = projects

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="container">
        <h2 className="section-title" id="work-title" data-reveal>
          Selected work
        </h2>

        {featured && (
          <article className="work-feature" data-reveal>
            <figure className="work-feature__figure">
              <img
                src={featured.screenshot}
                alt={featured.screenshotAlt}
                width={featured.screenshotWidth}
                height={featured.screenshotHeight}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <ProjectBody project={featured} />
          </article>
        )}

        <div className="work-grid">
          {rest.map((project) => (
            <article className={`work-item${project.screenshot ? '' : ' work-item--text'}`} key={project.id} data-reveal>
              {project.screenshot && (
                <figure className="work-item__figure">
                  <img src={project.screenshot} alt={project.screenshotAlt} loading="lazy" decoding="async" />
                </figure>
              )}
              <ProjectBody project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
