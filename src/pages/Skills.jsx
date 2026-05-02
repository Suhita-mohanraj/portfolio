import './Skills.css'
import './About.css'

const skillGroups = [
  {
    category: 'Languages',
    icon: '{ }',
    skills: [
      { name: 'JavaScript', level: 85 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'Python', level: 65 },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    icon: '⚛',
    skills: [
      { name: 'React', level: 88 },
      { name: 'Next.js', level: 82 },
      { name: 'Tailwind CSS', level: 86 },
    ],
  },
  {
    category: 'Backend & APIs',
    icon: '⚡',
    skills: [
      { name: 'REST API Integration', level: 85 },
      { name: 'Authentication & Auth', level: 80 },
      { name: 'API Error Handling', level: 82 },
    ],
  },
  {
    category: 'Databases',
    icon: '🗄',
    skills: [
      { name: 'MongoDB', level: 72 },
      { name: 'Supabase', level: 68 },
    ],
  },
  {
    category: 'Tools & Workflow',
    icon: '🛠',
    skills: [
      { name: 'Git', level: 80 },
      { name: 'Jira', level: 72 },
      { name: 'Agile / Scrum', level: 75 },
    ],
  },
]

export default function Skills() {
  return (
    <div className="skills page-enter">
      <div className="page-container">
        <div className="page-header fade-up">
          <span className="page-label">Skills & Tools</span>
          <h2 className="page-title">My technical toolkit</h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <div
              key={i}
              className={`skill-group card fade-up fade-up-${i + 1}`}
            >
              <div className="skill-group-header">
                <span className="skill-icon">{group.icon}</span>
                <h3 className="card-heading" style={{ margin: 0 }}>{group.category}</h3>
              </div>
              <div className="skill-bars">
                {group.skills.map((s, j) => (
                  <div key={j} className="skill-bar-item">
                    <div className="skill-bar-label">
                      <span>{s.name}</span>
                      <span className="skill-pct">{s.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        style={{ '--target': `${s.level}%`, animationDelay: `${j * 0.1 + i * 0.05}s` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="card fade-up" style={{ marginTop: '32px' }}>
          <h3 className="card-heading">Quick Tags</h3>
          <div className="quick-tags">
            {[
              'JavaScript','HTML','CSS','React','Next.js','Tailwind CSS',
              'REST APIs','Authentication','MongoDB','Supabase','Git','Jira',
              'API Error Handling','NLP','Python','Arduino','Agile',
            ].map((t, i) => (
              <span key={i} className="qtag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
