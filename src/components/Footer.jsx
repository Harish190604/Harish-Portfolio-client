export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__brand">
          Harish S <span className="footer__brand-accent">AI &amp; ML Developer</span>
        </span>
        <span className="footer__meta">© {year} · Built with React &amp; FastAPI</span>
      </div>
    </footer>
  )
}
