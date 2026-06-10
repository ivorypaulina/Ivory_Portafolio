import './skills.css'

const SKILLS = [
  { icon: '✦',  title: 'Frontend',       pills: ['React','Next.js','TypeScript','Tailwind','Vue.js'] },
  { icon: '⚙️', title: 'Backend',        pills: ['Node.js','Python','FastAPI','Express','GraphQL'] },
  { icon: '🗄️', title: 'Bases de datos', pills: ['PostgreSQL','MongoDB','Redis','MySQL'] },
  { icon: '☁️', title: 'Cloud & DevOps', pills: ['AWS','Docker','CI/CD','Linux','Terraform'] },
  { icon: '🧪', title: 'Testing',        pills: ['Jest','Playwright','Pytest','Cypress'] },
  { icon: '📐', title: 'Otros',          pills: ['Git','Scrum','REST APIs','Figma','Jira'] },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="sec-header">
        <p className="eyebrow">// stack técnico</p>
        <h2 className="sec-title">Lo que sé hacer<br />bien</h2>
        <p className="sec-sub">Tecnologías con las que he trabajado en proyectos reales.</p>
      </div>
      <div className="skills-grid">
        {SKILLS.map(({ icon, title, pills }) => (
          <div key={title} className="skill-card">
            <div className="sk-icon">{icon}</div>
            <div className="sk-title">{title}</div>
            <div className="sk-pills">
              {pills.map(p => <span key={p} className="sk-pill">{p}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}