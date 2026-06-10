import './about.css'
import foto from '../../assets/foto.jpeg' // ajusta la ruta

const CHIPS = [
  { icon: '🎓', content: 'Escuela Politécnica Nacional' },
  { icon: '✉️', content: <a href="mailto:ivorypaulina10@gmail.com">ivorypaulina10@gmail.com</a> },
  { icon: '📱', content: <a href="tel:+593962797966">+593 962 797 966</a> },
  { icon: '📍', content: 'Quito, Ecuador' },
]

export default function About() {
  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-text">
          <p className="eyebrow">// sobre mí</p>
          <h2 className="sec-title">Código con<br />propósito</h2>
          <p>Soy desarrolladora de software egresada de la <strong>Escuela Politécnica Nacional</strong>, con sólida formación en ciencias de la computación y una profunda pasión por construir productos que importen.</p>
          <p>Me especializo en el desarrollo full stack, desde arquitecturas de backend hasta interfaces de usuario que enamoran. Creo que el buen software es aquel que <strong>nadie nota porque funciona perfectamente</strong>.</p>
          <p>Basada en Quito, Ecuador. Abierta a trabajo remoto y colaboraciones internacionales.</p>
          <div className="info-chips">
            {CHIPS.map(({ icon, content }, i) => (
              <div key={i} className="info-chip">
                <div className="chip-icon">{icon}</div>
                {content}
              </div>
            ))}
          </div>
        </div>
        <div className="about-frame-wrap">
          <div className="about-frame">
            <div className="petal p1" />
            <div className="petal p2" />
            <div className="about-placeholder">
              {/* Reemplaza el svg con: <img src="tu-foto.jpg" alt="Ivory" style={{width:'100%',height:'100%',objectFit:'cover'}} /> */}
              <img
                src={foto}
                alt="Ivory"
                className="about-photo"
              />
              <span>Tu foto aquí</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}