import { useState } from 'react'
import Reveal from './Reveal.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const contactLinks = [
  {
    label: 'Email',
    icon: '✉️',
    value: 'harishs19062004@gmail.com',
    href: 'mailto:harishs19062004@gmail.com',
  },
  {
    label: 'Phone',
    icon: '📱',
    value: '+91 6374952773',
    href: 'tel:+916374952773',
  },
  {
    label: 'LinkedIn',
    icon: '💼',
    value: 'harish-shanmugavel',
    href: 'https://www.linkedin.com/in/harish-shanmugavel-703a26298/',
  },
  {
    label: 'GitHub',
    icon: '🐙',
    value: 'Harish190604',
    href: 'https://github.com/Harish190604',
  },
]

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorDetail, setErrorDetail] = useState('')

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    setErrorDetail('')
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        let detail = `Request failed (${res.status})`
        try {
          const data = await res.json()
          detail = data.detail || detail
        } catch {
          /* response wasn't JSON, keep the generic detail */
        }
        throw new Error(detail)
      }

      setStatus('sent')
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setErrorDetail(
        err.message === 'Failed to fetch'
          ? `Couldn't reach the server at ${API_URL}. Is the backend running?`
          : err.message
      )
    }
  }

  return (
    <section id="contact" className="section section--alt">
      <div className="section__inner">
        <Reveal as="p" className="eyebrow">
          Contact
        </Reveal>
        <Reveal as="h2" className="section__title" delay={80}>
          Got a project in mind?
          <br />
          Let's talk.
        </Reveal>
        <Reveal as="p" className="contact__intro" delay={140}>
          I'm actively looking for AI / ML Engineer roles. Whether it's a
          full-time opportunity, a collaboration, or just a conversation — my
          inbox is always open.
        </Reveal>

        <Reveal className="contact__grid" delay={200}>
          <ul className="contact__links">
            {contactLinks.map((c) => (
              <li key={c.label}>
                <a href={c.href} target="_blank" rel="noreferrer">
                  <span aria-hidden="true">{c.icon}</span>
                  <span>
                    <span className="contact__link-label">{c.label}</span>
                    <span className="contact__link-value">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="contact__location">📍 Coimbatore, Tamil Nadu, India</li>
          </ul>

          <form className="contact__form glass" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
              />
            </label>

            <button
              type="submit"
              className="btn btn--primary"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>

            {status === 'sent' && (
              <p className="contact__status contact__status--ok">
                Message received — thank you. I will get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="contact__status contact__status--err">
                {errorDetail || 'Something went wrong.'} You can also email
                me directly at harishs19062004@gmail.com.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
