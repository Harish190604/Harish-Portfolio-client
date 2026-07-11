const animatedLines = [
  { text: 'AI & ML', className: 'hero__title-line--mint' },
  { text: 'Developer', className: 'hero__title-line--coral' },
]

function AnimatedLetters({ text }) {
  return [...text].map((letter, index) => (
    <span
      className="hero__letter"
      key={`${letter}-${index}`}
      style={{ '--letter-delay': `${index * 70}ms` }}
    >
      {letter === ' ' ? '\u00A0' : letter}
    </span>
  ))
}

export default function Hero() {
  return (
    <section id="top" className="hero hero--showcase">
      <div className="hero__inner hero__showcase-inner">
        <p className="hero__badge">AI / ML ENGINEER</p>
        <h1 className="hero__showcase-title" aria-label="Harish S, AI and ML Developer">
          <span className="hero__title-line hero__title-line--name">Harish S</span>
          {animatedLines.map((line) => (
            <span className={`hero__title-line ${line.className}`} key={line.text}>
              <AnimatedLetters text={line.text} />
            </span>
          ))}
        </h1>
        <p className="hero__stack">Machine Learning · Deep Learning · NLP · Computer Vision · Generative AI</p>
        <p className="hero__desc">
          Building practical AI solutions — from intelligent web apps to predictive
          machine-learning systems that turn raw data into useful decisions.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary">View my projects</a>
          <a href="#contact" className="btn btn--ghost">Get in touch</a>
        </div>
      </div>
    </section>
  )
}