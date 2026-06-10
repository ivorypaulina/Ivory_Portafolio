import './footer.css'

export default function Footer() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      {/* CONTACT */}
      <section id="contact">
        <div className="contact-wrap">
          <p className="eyebrow" style={{ textAlign: 'center' }}>// hablemos</p>
          <h2 className="contact-big">¿Tienes algo<br />en <em>mente</em>?</h2>
          <p className="contact-sub">
            Estoy disponible para proyectos freelance, colaboraciones
            y oportunidades de trabajo. Escríbeme, con gusto conversamos.
          </p>
          <div className="contact-info">
            <div className="contact-item">
              <span>✉</span>
              <a href="mailto:ivorypaulina10@gmail.com">ivorypaulina10@gmail.com</a>
            </div>
            <div className="contact-item">
              <span>📱</span>
              <a href="tel:+593962797966">+593 962 797 966</a>
            </div>
          </div>
          <div className="contact-links">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="c-link">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="c-link">LinkedIn</a>
            <a href="#" className="c-link">Descargar CV</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <span className="f-copy">© 2026 Ivory Cando · Diseñado con ✦</span>
        <div className="f-links">
          <a href="#hero" onClick={e => { e.preventDefault(); scrollTo('hero') }}>Inicio</a>
          <a href="#projects" onClick={e => { e.preventDefault(); scrollTo('projects') }}>Proyectos</a>
          <a href="#contact" onClick={e => { e.preventDefault(); scrollTo('contact') }}>Contacto</a>
        </div>
      </footer>
    </>
  )
}