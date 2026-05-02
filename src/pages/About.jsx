import './About.css'

const certs = [
  'Linguaskill Business (B2)',
  'Privacy & Security in Online Social Media',
  'Cyber Security and Privacy',
  'Software Testing',
  'Python for Machine Learning',
  'Programming Fundamentals in Python',
  'Building Dynamic Web-Applications Workshop',
  'Social Networks',
]

export default function About() {
  return (
    <div className="about page-enter">
      <div className="page-container">
        <div className="page-header fade-up">
          <span className="page-label">About Me</span>
          <h2 className="page-title">The person behind the code</h2>
        </div>

        <div className="about-grid">
          <div className="about-bio fade-up fade-up-1">
            <div className="card">
              <h3 className="card-heading">Who I Am</h3>
              <p>
                I'm Suhita M, a Computer Science Engineer pursuing my Master of Technology
                at Sri Ramakrishna Engineering College, Coimbatore. My passion lies in
                crafting user-centric, reliable web applications that balance beautiful
                interfaces with solid engineering.
              </p>
              <p>
                With 6 months of hands-on industry experience at Snap Technologies, I've
                contributed to production-grade applications — building responsive UIs,
                integrating REST APIs, implementing authentication flows, and working
                in agile teams using Git and sprint-based development.
              </p>
              <p>
                I believe great software is more than just working code — it's clean,
                maintainable, and thoughtfully designed from the ground up.
              </p>
            </div>
          </div>

          <div className="about-right">
            <div className="card fade-up fade-up-2">
              <h3 className="card-heading">Education</h3>
              <div className="edu-list">
                <div className="edu-item">
                  <div className="edu-dot" />
                  <div>
                    <div className="edu-degree">M.Tech — Computer Science & Engineering</div>
                    <div className="edu-school">Sri Ramakrishna Engineering College</div>
                    <div className="edu-meta">2022 – 2027 (Expected) &nbsp;·&nbsp; GPA: 8.2</div>
                  </div>
                </div>
                <div className="edu-item">
                  <div className="edu-dot" />
                  <div>
                    <div className="edu-degree">12th Board Exam</div>
                    <div className="edu-school">G.K.D Matriculation Higher Secondary School</div>
                    <div className="edu-meta">2021–2022 &nbsp;·&nbsp; 86.3%</div>
                  </div>
                </div>
                <div className="edu-item">
                  <div className="edu-dot" />
                  <div>
                    <div className="edu-degree">10th Board Exam</div>
                    <div className="edu-school">G.K.D Matriculation Higher Secondary School</div>
                    <div className="edu-meta">2019–2020 &nbsp;·&nbsp; 86.8%</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card fade-up fade-up-3">
              <h3 className="card-heading">🏆 Awards & Activities</h3>
              <div className="award-item">
                <span className="award-badge">2nd Place</span>
                Design Contest at SREC
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '12px', lineHeight: 1.7 }}>
                Reading Club Member · Webinar attendee on current technologies · 
                Participant in Technical & Non-Technical events
              </p>
            </div>
          </div>
        </div>

        <div className="card fade-up fade-up-4" style={{ marginTop: '32px' }}>
          <h3 className="card-heading">Certifications</h3>
          <div className="cert-grid">
            {certs.map((c, i) => (
              <div key={i} className="cert-item">
                <span className="cert-check">✓</span>
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
