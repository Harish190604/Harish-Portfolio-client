import Reveal from './Reveal.jsx'

const skillGroups = [
  {
    label: 'Programming & Querying',
    icon: '⌨',
    items: ['Python', 'SQL'],
  },
  {
    label: 'Visualization & BI',
    icon: '📊',
    items: ['Tableau', 'Power BI', 'Looker Studio'],
  },
  {
    label: 'Libraries & Tools',
    icon: '🔬',
    items: [
      'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn',
      'Pillow', 'Transformers', 'FastAPI', 'Flask', 'Uvicorn',
    ],
  },
  {
    label: 'AI Technologies',
    icon: '🤖',
    items: [
      'Machine Learning', 'Gen AI', 'LLM', 'AI Agents',
      'Deep Learning', 'NLP', 'Computer Vision', 'Prompt Engineering',
    ],
  },
  {
    label: 'Excel & Soft Skills',
    icon: '💼',
    items: [
      'Pivot Tables', 'VLOOKUP', 'Charts', 'Problem Solving',
      'Communication', 'Cross-functional Teams',
    ],
  },
]

const coreProficiency = [
  { label: 'Python', level: 92 },
  { label: 'Machine Learning', level: 85 },
  { label: 'Deep Learning', level: 78 },
  { label: 'NLP', level: 75 },
  { label: 'Computer Vision', level: 72 },
]

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="section__inner">
        <Reveal as="p" className="eyebrow">
          Technical toolkit
        </Reveal>
        <Reveal as="h2" className="section__title" delay={80}>
          Skills &amp; Technologies
        </Reveal>

        <Reveal className="proficiency" delay={120}>
          {coreProficiency.map((s, i) => (
            <div className="proficiency__row" key={s.label}>
              <div className="proficiency__label">
                <span>{s.label}</span>
                <span className="proficiency__pct">{s.level}%</span>
              </div>
              <div className="proficiency__track">
                <div
                  className="proficiency__fill"
                  style={{ '--level': `${s.level}%`, transitionDelay: `${200 + i * 90}ms` }}
                />
              </div>
            </div>
          ))}
        </Reveal>

        <div className="skills__grid">
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} className="skills__card glass" delay={i * 70}>
              <h3>
                <span aria-hidden="true">{group.icon}</span> {group.label}
              </h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
