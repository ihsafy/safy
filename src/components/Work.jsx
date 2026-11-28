import { projects } from '../data/content.js'

function LiveLink({ href }) {
  return (
    <a className="xlink xlink--live" href={href} target="_blank" rel="noopener noreferrer">
      Live demo
      <span className="xlink__arrow" aria-hidden="true">
        ↗
      </span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}

function RepoLink({ href }) {
  return (
    <a className="xlink" href={href} target="_blank" rel="noopener noreferrer">
      Repository
      <span className="xlink__arrow" aria-hidden="true">
        ↗
      </span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}

function ProjectLinks({ project }) {
  return (
    <p className="project__links">
      {project.anchor && (
        <a className="xlink xlink--internal" href={project.anchor}>
          Research details
          <span className="xlink__arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      )}
      {project.live && <LiveLink href={project.live} />}
      {project.repo && <RepoLink href={project.repo} />}
    </p>
  )
}

function ProjectBody({ project, size }) {
  return (
    <div className="project__body">
      <p className="project__meta">
        {project.category || project.kind}
        {size === 'feature' && <span>Selected work</span>}
      </p>
      <h3 className="project__title">{project.title}</h3>
      <p className="project__text">{project.description}</p>
      <ul className="project__stack" aria-label="Technologies">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      <ProjectLinks project={project} />
    </div>
  )
}

export default function Work() {
  const [featured, thesis, ...rest] = projects

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Projects</p>
          <h2 id="work-title">Built, deployed, documented.</h2>
          <p>Live applications and academic work, shown without invented case-study claims.</p>
        </div>

        <div className="project-grid">
          {featured && (
            <article className="project project--feature" data-reveal>
              <div className="project__visual">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  width="1117"
                  height="838"
                  decoding="async"
                />
              </div>
              <ProjectBody project={featured} size="feature" />
            </article>
          )}

          {thesis && (
            <article className="project project--thesis" data-reveal>
              <div className="project__visual project__visual--type" aria-hidden="true">
                <span>Panoramic radiographs</span>
                <span>ML / CV</span>
              </div>
              <ProjectBody project={thesis} />
            </article>
          )}

          {rest.map((project) => (
            <article className="project project--small" key={project.id} data-reveal>
              <div className="project__visual project__visual--type" aria-hidden="true">
                <span>{project.stack[0]}</span>
              </div>
              <ProjectBody project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
