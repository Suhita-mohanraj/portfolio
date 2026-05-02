import './Experience.css'
import './About.css'

export default function Experience() {
  return (
    <div className="experience page-enter">
      <div className="page-container">
        <div className="page-header fade-up">
          <span className="page-label">Experience</span>
          <h2 className="page-title">Where I've worked</h2>
        </div>

        <div className="timeline fade-up fade-up-1">
          <div className="timeline-line" />

          <div className="timeline-item">
            <div className="timeline-marker">
              <div className="tmarker-dot" />
            </div>
            <div className="card timeline-card">
              <div className="exp-header">
                <div>
                  <h3 className="exp-title">Frontend Developer Intern</h3>
                  <div className="exp-company">Snap Technologies</div>
                </div>
                <div className="exp-duration">
                  <span className="exp-badge">6 Months</span>
                </div>
              </div>

              <p className="exp-summary">
                Gained hands-on experience in frontend and backend development by building
                production-grade applications using React, Next.js, Tailwind CSS, and APIs.
                Worked on real-time client projects and followed agile workflows with
                Git and sprint-based development.
              </p>

              <div className="exp-contributions">
                <div className="exp-contrib-title">Key Contributions</div>
                <div className="exp-contrib-grid">
                  {[
                    { icon: '🎨', label: 'UI Development', desc: 'Built responsive, accessible interfaces using React and Tailwind CSS' },
                    { icon: '🔗', label: 'API Integration', desc: 'Integrated REST APIs and handled complex data flows' },
                    { icon: '🔒', label: 'Authentication', desc: 'Implemented authentication and authorization workflows' },
                    { icon: '🔄', label: 'Agile Workflow', desc: 'Participated in sprint planning, standups, and reviews with Git' },
                  ].map((item, i) => (
                    <div key={i} className="contrib-card">
                      <span className="contrib-icon">{item.icon}</span>
                      <div>
                        <div className="contrib-label">{item.label}</div>
                        <div className="contrib-desc">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="exp-stack">
                {['React', 'Next.js', 'Tailwind CSS', 'REST APIs', 'Git', 'Jira', 'Agile'].map((s, i) => (
                  <span key={i} className="stack-chip">{s}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Education milestone */}
          <div className="timeline-item">
            <div className="timeline-marker">
              <div className="tmarker-dot accent-2-dot" />
            </div>
            <div className="card timeline-card">
              <div className="exp-header">
                <div>
                  <h3 className="exp-title">M.Tech — Computer Science & Engineering</h3>
                  <div className="exp-company">Sri Ramakrishna Engineering College, Coimbatore</div>
                </div>
                <span className="exp-badge accent-2-badge">2022 – 2027</span>
              </div>
              <p className="exp-summary">
                Currently pursuing M.Tech with a cumulative GPA of 8.2. Alongside academics,
                actively participated in design contests (2nd place at SREC), reading club,
                and webinars on emerging technologies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
