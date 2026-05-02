import './Contact.css'
import './About.css'

export default function Contact() {
  return (
    <div className="contact page-enter">
      <div className="page-container">
        <div className="page-header fade-up">
          <span className="page-label">Contact</span>
          <h2 className="page-title">Let's work together</h2>
        </div>

        <div className="contact-grid">
          <div className="fade-up fade-up-1">
            <div className="card contact-info-card">
              <h3 className="card-heading">Get in touch</h3>
              <p>
                I'm currently open to frontend development opportunities, internships,
                and collaborations. Whether you have a project in mind or just want
                to say hi, my inbox is always open!
              </p>

              <div className="contact-links">
                <a
                  href="mailto:suhitamohanraj@gmail.com"
                  className="contact-link-item"
                >
                  <span className="clink-icon">✉</span>
                  <div>
                    <div className="clink-label">Email</div>
                    <div className="clink-value">suhitamohanraj@gmail.com</div>
                  </div>
                  <span className="clink-arrow">→</span>
                </a>

                <a
                  href="tel:+916382429576"
                  className="contact-link-item"
                >
                  <span className="clink-icon">📱</span>
                  <div>
                    <div className="clink-label">Phone</div>
                    <div className="clink-value">+91 6382429576</div>
                  </div>
                  <span className="clink-arrow">→</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/suhita-mohanraj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <span className="clink-icon">in</span>
                  <div>
                    <div className="clink-label">LinkedIn</div>
                    <div className="clink-value">Suhita M</div>
                  </div>
                  <span className="clink-arrow">→</span>
                </a>

                <div className="contact-link-item no-link">
                  <span className="clink-icon">📍</span>
                  <div>
                    <div className="clink-label">Location</div>
                    <div className="clink-value">Coimbatore, Tamil Nadu</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="fade-up fade-up-2">
            <div className="card contact-form-card">
              <h3 className="card-heading">Send a message</h3>
              <form
                className="contact-form"
                onSubmit={e => {
                  e.preventDefault()
                  const form = e.target
                  const name = form.name.value
                  const email = form.email.value
                  const message = form.message.value
                  const subject = encodeURIComponent(`Portfolio Contact from ${name}`)
                  const body = encodeURIComponent(`Hi Suhita,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)
                  window.location.href = `mailto:suhitamohanraj@gmail.com?subject=${subject}&body=${body}`
                }}
              >
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input name="name" type="text" className="form-input" placeholder="Jane Smith" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input name="email" type="email" className="form-input" placeholder="jane@example.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    className="form-input form-textarea"
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    required
                  />
                </div>
                <button type="submit" className="btn-primary form-submit">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
