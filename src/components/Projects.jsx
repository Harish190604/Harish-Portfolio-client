import Reveal from './Reveal.jsx'
import TiltCard from './TiltCard.jsx'

const projects = [
  {
    id: '01',
    icon: '🏥',
    title: 'AI Medical Report Simplifier',
    description:
      'Converts complex medical reports into simple, patient-friendly language — supporting typed text, PDFs, and MRI/scan image uploads.',
    bullets: [
      'Integrated Groq API with LLaMA 4 for medical text & scan image analysis',
      'Handled text-based & scanned PDFs using pdfplumber and PyMuPDF',
      'Auto-resized large medical images with Pillow before AI processing',
      'Supports MRI, CT, and X-Ray image input types',
    ],
    tags: ['Python', 'FastAPI', 'Groq API', 'LLaMA 4', 'PyMuPDF', 'Pillow', 'Pydantic'],
    link: 'https://github.com/Harish190604/AI-Medical-Report-Simplifier',
  },
  {
    id: '02',
    icon: '📉',
    title: 'Enterprise Customer Churn Prediction Platform',
    description:
      'Predicts customer churn using a Random Forest ML model with SHAP explainability and an admin dashboard for real-time insights.',
    bullets: [
      'Trained Random Forest on customer behavior data with encoding & scaling',
      'Used SHAP to explain individual churn predictions transparently',
      'EDA with Matplotlib and Seaborn to analyze churn patterns',
      'Admin Dashboard showing total users, churn count & churn rate',
    ],
    tags: ['Python', 'FastAPI', 'Scikit-learn', 'SHAP', 'Pandas', 'Matplotlib', 'Docker'],
    link: 'https://github.com/Harish190604/Churn-Prediction-System',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section__inner">
        <Reveal as="p" className="eyebrow">
          Selected work
        </Reveal>
        <Reveal as="h2" className="section__title" delay={80}>
          Featured Projects
        </Reveal>

        <div className="projects__list">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 120}>
              <TiltCard className="project-card glass">
                <div className="project-card__glow" aria-hidden="true" />
                <div className="project-card__index">{p.id}</div>
                <div className="project-card__body">
                  <h3>
                    <span aria-hidden="true">{p.icon}</span> {p.title}
                  </h3>
                  <p className="project-card__desc">{p.description}</p>
                  <ul className="project-card__bullets">
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <ul className="project-card__tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a
                    className="project-card__link"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View repository ↗
                  </a>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
