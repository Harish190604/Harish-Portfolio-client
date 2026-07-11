import Reveal from './Reveal.jsx'

const focusAreas = [
  'Machine Learning',
  'Gen AI',
  'LLM / Agents',
  'NLP',
  'Computer Vision',
  'FastAPI',
  'Data Analysis',
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section__inner about">
        <Reveal as="p" className="eyebrow">
          Profile
        </Reveal>
        <Reveal as="h2" className="section__title" delay={80}>
          Crafting Intelligence,
          <br />
          One Model at a Time
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__copy" delay={140}>
            <p>
              I'm an AI / Machine Learning Engineer with hands-on experience
              building and training machine learning models using Python. I
              specialize in the full ML pipeline — from raw data to deployed
              solutions.
            </p>
            <p>
              Skilled in data preprocessing, feature engineering, model
              evaluation, and basic deployment. Deeply familiar with deep
              learning, NLP, and computer vision — I love turning complex
              problems into elegant, working AI systems.
            </p>
            <p className="about__seeking">
              Currently seeking an entry-level AI / ML Engineer role where I
              can apply my technical skills and contribute to real-world,
              high-impact projects.
            </p>
          </Reveal>

          <Reveal as="ul" className="about__tags" delay={220} aria-label="Focus areas">
            {focusAreas.map((tag, i) => (
              <li key={tag} style={{ transitionDelay: `${220 + i * 40}ms` }}>
                {tag}
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
