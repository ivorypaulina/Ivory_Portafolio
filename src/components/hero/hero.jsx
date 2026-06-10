import './hero.css'

const PILLS = ['React', 'Node.js', 'Python', 'AWS', 'TypeScript', 'PostgreSQL']

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero">
      <div className="hero-orb orb1" />
      <div className="hero-orb orb2" />
      <div className="hero-content">
        <div className="hero-badge fu">
          <span className="dot-pulse" />
          disponible para nuevos proyectos
        </div>
        <h1 className="hero-name fu d1">Ivory<br /><em>Cando</em></h1>
        <p className="hero-role fu d2">Full Stack Developer &amp; Software Engineer</p>
        <p className="hero-desc fu d3">
          Construyo experiencias digitales con atención al detalle.
          Apasionada por el código limpio, las interfaces intuitivas
          y los sistemas que realmente funcionan.
        </p>
        <div className="hero-actions fu d4">
          <button className="btn-rose" onClick={() => scrollTo('projects')}>Ver proyectos</button>
          <button className="btn-outline" onClick={() => scrollTo('contact')}>Contáctame</button>
        </div>
        <div className="hero-pills fu d5">
          {PILLS.map(p => <span key={p} className="hero-pill">{p}</span>)}
        </div>
      </div>
    </section>
  )
}