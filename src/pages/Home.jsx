import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <div className="home page-enter">
      <div className="home-content">
        <div className="home-badge fade-up">
          <span className="badge-dot" />
          Available for Opportunities
        </div>

        <h1 className="home-title fade-up fade-up-1">
          Hi, I'm <span className="highlight">Suhita M</span>
          <br />
          <span className="home-role">Frontend Developer</span>
        </h1>

        <p className="home-desc fade-up fade-up-2">
          Computer Science Engineer building user-centric web applications
          with React & Next.js. Passionate about clean code, great UX,
          and scalable frontend systems.
        </p>

        <div className="home-cta fade-up fade-up-3">
          <Link to="/projects" className="btn-primary">View Projects</Link>
          <Link to="/contact" className="btn-ghost">Get in Touch</Link>
        </div>

        <div className="home-tags fade-up fade-up-4">
          {['React', 'Next.js', 'Tailwind CSS', 'REST APIs', 'MongoDB'].map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="home-visual fade-up fade-up-3">
        <div className="avatar-ring">
          <div className="avatar-inner">
            <span>SM</span>
          </div>
          <div className="ring ring-1" />
          <div className="ring ring-2" />
          <div className="orbit-dot od-1" />
          <div className="orbit-dot od-2" />
        </div>
      </div>

      <div className="home-stats fade-up fade-up-5">
        <div className="stat-item">
          <span className="stat-num">6+</span>
          <span className="stat-label">Months Experience</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-num">3</span>
          <span className="stat-label">Key Projects</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-num">8+</span>
          <span className="stat-label">Certifications</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-num">8.2</span>
          <span className="stat-label">Current GPA</span>
        </div>
      </div>
    </div>
  )
}
