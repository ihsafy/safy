const factIcons = {
  mapPin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  graduation: (
    <>
      <path d="M2 9.5 12 4l10 5.5-10 5.5L2 9.5Z" />
      <path d="M6 12v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z" />
      <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </>
  ),
}

const introParagraphs = [
  'I am a Computer Science and Engineering graduate from East West University in Dhaka, Bangladesh, currently working as a Software Engineer at Logic Software Limited. I build web applications and focus on developing practical, maintainable software solutions.',
  'My technical background includes machine learning, deep learning, computer vision, and medical image analysis. I am currently expanding my knowledge of Large Language Models (LLMs), cybersecurity, and system design, with a strong emphasis on problem-solving and analytical thinking.',
  'My academic and research interests include computer vision, medical AI, and explainable AI. I aspire to pursue graduate studies and contribute to research and development in intelligent systems and AI-driven technologies.',
]

const facts = [
  {
    icon: 'mapPin',
    label: 'Based in',
    values: ['Dhaka, Bangladesh'],
  },
  {
    icon: 'graduation',
    label: 'Education',
    values: [
      'Bachelor of Science in Computer Science and Engineering (B.Sc. in CSE)',
      'East West University, Dhaka, Bangladesh',
    ],
  },
  {
    icon: 'briefcase',
    label: 'Current Position',
    values: ['Software Engineer', 'Logic Software Limited'],
  },
  {
    icon: 'globe',
    label: 'Languages',
    values: ['Bangla, English'],
  },
  {
    icon: 'sparkles',
    label: 'Technical Interests',
    values: [
      'Machine Learning, Computer Vision, Medical Image Analysis, Explainable AI, Large Language Models, Cybersecurity, System Design, Problem-Solving',
    ],
    wide: true,
  },
]

function FactIcon({ name }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {factIcons[name]}
    </svg>
  )
}

export default function AboutEditorial() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <h2 className="section-title" id="about-title" data-reveal>
          About
        </h2>
        <div className="about-grid">
          <div className="about-main">
            {introParagraphs.map((paragraph) => (
              <p className="about-intro__paragraph" key={paragraph} data-reveal data-stagger>
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="about-facts" aria-label="At a Glance" data-reveal>
            <h3 className="about-facts__title">At a Glance</h3>
            <dl>
              {facts.map((fact) => (
                <div className={`about-fact${fact.wide ? ' about-fact--wide' : ''}`} key={fact.label}>
                  <dt className="about-fact__label">
                    <span className="about-fact__icon" aria-hidden="true">
                      <FactIcon name={fact.icon} />
                    </span>
                    {fact.label}
                  </dt>
                  <dd className="about-fact__value">
                    {fact.values.map((value) => (
                      <span key={value}>{value}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
