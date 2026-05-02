import './Projects.css'
import './About.css'

const projects = [
  {
    title: 'Social Content Sharing Web App',
    tag: 'Frontend',
    tagColor: 'accent',
    description:
      'A community web application enabling users to share posts with text, images, and location details. Features OTP-based authentication and full CRUD operations for posts, likes, and comments.',
    highlights: [
      'OTP-based authentication flow',
      'REST API integration for CRUD operations',
      'Input validation & API error handling',
      'Responsive UI with clean design',
    ],
    stack: ['React', 'REST APIs', 'JavaScript', 'CSS'],
  },
  {
    title: 'YouTube Abusive Comment Analyzer',
    tag: 'AI / NLP',
    tagColor: 'accent-2',
    description:
      'A system that retrieves all comments from a YouTube video via URL input, runs an NLP classification model to identify abusive content, and deletes harmful comments via the YouTube Data API.',
    highlights: [
      'NLP model trained on labeled datasets',
      'Abusive / non-abusive classification',
      'YouTube Data API integration',
      'Automated deletion pipeline',
    ],
    stack: ['Python', 'NLP', 'YouTube Data API', 'Machine Learning'],
  },
  {
    title: 'Local Anesthesia Control & Monitoring System',
    tag: 'IoT / Healthcare',
    tagColor: 'orange',
    description:
      'A system helping anesthesiologists monitor anesthesia effects and administer precise dosages using a web-based calculator. Integrates Arduino UNO with sensors for real-time vital parameter monitoring.',
    highlights: [
      'Arduino UNO + sensor integration',
      'Real-time vital parameter monitoring',
      'Web-based anesthesia calculator',
      'Multidisciplinary team collaboration',
    ],
    stack: ['Arduino', 'IoT', 'Web', 'Sensors'],
  },
]

export default function Projects() {
  return (
    <div className="projects page-enter">
      <div className="page-container">
        <div className="page-header fade-up">
          <span className="page-label">Projects</span>
          <h2 className="page-title">Things I've built</h2>
        </div>

        <div className="projects-list">
          {projects.map((p, i) => (
            <div
              key={i}
              className={`project-card fade-up fade-up-${i + 1}`}
            >
              <div className="project-header">
                <span className={`project-tag ${p.tagColor}`}>{p.tag}</span>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
              </div>

              <div className="project-body">
                <div className="project-highlights">
                  {p.highlights.map((h, j) => (
                    <div key={j} className="highlight-item">
                      <span className="highlight-arrow">→</span>
                      {h}
                    </div>
                  ))}
                </div>

                <div className="project-stack">
                  {p.stack.map((s, j) => (
                    <span key={j} className="stack-chip">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
