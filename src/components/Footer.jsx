import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link to="/" className="brand" style={{ marginBottom: '16px' }}>
              <img src="/assets/edupress/logo-mark.svg" alt="" className="brand-svg" />
              <span>StudyDeck</span>
            </Link>
            <p style={{ maxWidth: '320px', fontSize: '.96rem', lineHeight: 1.55 }}>
              The all-in-one learning companion for attendance, weekly timetables, personal notes, quizzes, and focused study sprints.
            </p>
          </div>
          <div>
            <h5>Get Help</h5>
            <Link to="/contact">Contact Us</Link>
            <Link to="/ai-assistant">Study Assistant</Link>
            <Link to="/about">About StudyDeck</Link>
          </div>
          <div>
            <h5>Programs</h5>
            <Link to="/subject?subject=Java">Programming Languages</Link>
            <Link to="/subject?subject=React" style={{ color: 'var(--accent)' }}>
              Web Development
            </Link>
            <Link to="/subject?subject=DBMS">Databases &amp; SQL</Link>
            <Link to="/subject?subject=OS">Core CS &amp; Systems</Link>
            <Link to="/subject?subject=AIML">AI &amp; Data Science</Link>
          </div>
          <div>
            <h5>Contact Us</h5>
            <p style={{ fontSize: '.95rem', marginBottom: '8px' }}>
              Campus Hub, Rajpura, Punjab, India
            </p>
            <p style={{ fontSize: '.95rem', marginBottom: '4px' }}>Tel: +91 98765 43210</p>
            <p style={{ fontSize: '.95rem', marginBottom: '12px' }}>Mail: hello@studydeck.app</p>
            <div className="footer-socials">
              <a href="#twitter" onClick={(e) => e.preventDefault()} aria-label="Twitter">
                <i className="fa-brands fa-x-twitter" />
              </a>
              <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">
                <i className="fa-brands fa-instagram" />
              </a>
              <a href="#linkedin" onClick={(e) => e.preventDefault()} aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in" />
              </a>
              <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube">
                <i className="fa-brands fa-youtube" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            Copyright &copy; {new Date().getFullYear()} StudyDeck | Built for college learners
          </span>
        </div>
      </div>
    </footer>
  );
}
