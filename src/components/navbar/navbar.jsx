import './navbar.css'

export default function Navbar() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav>
      <div className="nav-logo"><em>ivory</em><span>.</span>dev</div>
      <ul className="nav-links">
        <li><a href="#about" onClick={e => { e.preventDefault(); scrollTo('about') }}>Sobre mí</a></li>
        <li><a href="#skills" onClick={e => { e.preventDefault(); scrollTo('skills') }}>Skills</a></li>
        <li><a href="#projects" onClick={e => { e.preventDefault(); scrollTo('projects') }}>Proyectos</a></li>
        <li><a href="#experience" onClick={e => { e.preventDefault(); scrollTo('experience') }}>Experiencia</a></li>
      </ul>
      <button className="nav-cta" onClick={() => scrollTo('contact')}>Hablemos ✦</button>
    </nav>
  )
}