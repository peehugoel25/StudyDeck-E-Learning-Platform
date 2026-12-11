import { useEffect, useState } from 'react';
import AdaptiveLayout from '../components/AdaptiveLayout';
import { DB, cryptoId } from '../utils/storage';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  category: 'Website',
  message: '',
  rating: '5',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact — StudyDeck';
  }, []);

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    let valid = true;

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name';
      valid = false;
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please enter a message';
      valid = false;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address';
      valid = false;
    }
    setErrors(nextErrors);
    if (!valid) return;

    const feedback = DB.get('sd_feedback', []);
    feedback.push({
      id: cryptoId(),
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      category: form.category,
      rating: form.rating || null,
      date: new Date().toISOString(),
    });
    DB.set('sd_feedback', feedback);
    setSubmitted(true);
  };

  return (
    <AdaptiveLayout title="Contact" subtitle="We would love to hear from you">
      <section className="hero" style={{ paddingBottom: '20px' }}>
        <div className="container" style={{ gridTemplateColumns: '1fr', textAlign: 'center' }}>
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <span className="hero-eyebrow">
              <i className="fa-solid fa-envelope" /> Get in touch
            </span>
            <h1>We&apos;d love to hear from you</h1>
            <p className="lead" style={{ margin: '0 auto' }}>
              Questions, feedback or bug reports — this goes straight to the team building StudyDeck.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '10px' }}>
        <div className="container">
          <div className="grid grid-70-30" style={{ alignItems: 'start' }}>
            <div className="card card-tab">
              {!submitted ? (
                <div id="contactFormWrap">
                  <h3 className="section-title" style={{ marginBottom: '18px' }}>
                    Send feedback
                  </h3>
                  <form id="contactForm" onSubmit={handleSubmit} noValidate>
                    <div className="grid grid-2" style={{ gap: '14px' }}>
                      <div className={`field${errors.name ? ' has-error' : ''}`}>
                        <label htmlFor="cName">Name</label>
                        <input
                          type="text"
                          id="cName"
                          placeholder="Your name"
                          value={form.name}
                          onChange={update('name')}
                        />
                        <span className="error">{errors.name}</span>
                      </div>
                      <div className={`field${errors.email ? ' has-error' : ''}`}>
                        <label htmlFor="cEmail">Email</label>
                        <input
                          type="email"
                          id="cEmail"
                          placeholder="you@college.edu"
                          value={form.email}
                          onChange={update('email')}
                        />
                        <span className="error">{errors.email}</span>
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="cSubject">Subject</label>
                      <input
                        type="text"
                        id="cSubject"
                        placeholder="What's this about?"
                        value={form.subject}
                        onChange={update('subject')}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="cCategory">Feedback Category</label>
                      <select id="cCategory" value={form.category} onChange={update('category')}>
                        <option>Website</option>
                        <option>Learning Content</option>
                        <option>AI Assistant</option>
                        <option>Attendance</option>
                        <option>Planner</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className={`field${errors.message ? ' has-error' : ''}`}>
                      <label htmlFor="cMessage">Message</label>
                      <textarea
                        id="cMessage"
                        rows="5"
                        placeholder="Tell us more..."
                        value={form.message}
                        onChange={update('message')}
                      />
                      <span className="error">{errors.message}</span>
                    </div>

                    <div className="field">
                      <label>Rating</label>
                      <div className="chip-row">
                        {['1', '2', '3', '4', '5'].map((val) => (
                          <label key={val} className={`chip${form.rating === val ? ' active' : ''}`}>
                            <input
                              type="radio"
                              name="rating"
                              value={val}
                              checked={form.rating === val}
                              onChange={update('rating')}
                              style={{ display: 'none' }}
                            />
                            <i className="fa-solid fa-star" style={{ marginRight: '5px' }} />
                            {val}
                          </label>
                        ))}
                      </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-block">
                      Submit Feedback
                    </button>
                  </form>
                </div>
              ) : (
                <div id="contactThanks" style={{ textAlign: 'center', padding: '40px 10px' }}>
                  <div
                    className="feature-icon"
                    style={{
                      margin: '0 auto 16px',
                      background: 'var(--success-soft)',
                      color: 'var(--success)',
                    }}
                  >
                    <i className="fa-solid fa-check" />
                  </div>
                  <h3>Thank you for your feedback!</h3>
                  <p>We read every message — yours has been saved.</p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    id="sendAnotherBtn"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setErrors({});
                      setSubmitted(false);
                    }}
                  >
                    Send Another
                  </button>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="card feature-card">
                <div className="feature-icon">
                  <i className="fa-solid fa-envelope" />
                </div>
                <h3>Email</h3>
                <p>hello@studydeck.app</p>
              </div>
              <div className="card feature-card">
                <div className="feature-icon">
                  <i className="fa-solid fa-phone" />
                </div>
                <h3>Phone</h3>
                <p>+91 98765 43210</p>
              </div>
              <div className="card feature-card">
                <div className="feature-icon">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <h3>Location</h3>
                <p>Rajpura, Punjab, India</p>
              </div>
              <div className="card feature-card">
                <div className="feature-icon">
                  <i className="fa-solid fa-share-nodes" />
                </div>
                <h3>Follow us</h3>
                <div className="footer-socials" style={{ marginTop: '8px' }}>
                  <a href="#twitter" onClick={(e) => e.preventDefault()}>
                    <i className="fa-brands fa-x-twitter" />
                  </a>
                  <a href="#instagram" onClick={(e) => e.preventDefault()}>
                    <i className="fa-brands fa-instagram" />
                  </a>
                  <a href="#linkedin" onClick={(e) => e.preventDefault()}>
                    <i className="fa-brands fa-linkedin-in" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AdaptiveLayout>
  );
}
