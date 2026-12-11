import { useEffect } from 'react';
import AdaptiveLayout from '../components/AdaptiveLayout';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About — StudyDeck';
  }, []);

  return (
    <AdaptiveLayout title="About" subtitle="Why we built StudyDeck">
      <section className="hero" style={{ paddingBottom: '20px' }}>
        <div className="container" style={{ gridTemplateColumns: '1fr', textAlign: 'center' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <span className="hero-eyebrow">
              <i className="fa-solid fa-graduation-cap" /> About StudyDeck
            </span>
            <h1>Built by students who were tired of ten different apps</h1>
            <p className="lead" style={{ margin: '0 auto' }}>
              StudyDeck brings attendance, planning, notes and learning into one calm, connected place — so college feels a little more manageable.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '20px' }}>
            <div className="card feature-card">
              <div className="feature-icon">
                <i className="fa-solid fa-bullseye" />
              </div>
              <h3>Our Mission</h3>
              <p>
                To give every college student a single, reliable companion for tracking classes, deadlines and progress — without the noise of a dozen separate tools.
              </p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">
                <i className="fa-solid fa-eye" />
              </div>
              <h3>Our Vision</h3>
              <p>
                A campus where staying organized takes minutes, not hours, and where every student can see their own progress clearly, one subject at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="hero-eyebrow">Why we built this</span>
            <h2>A student-first philosophy</h2>
            <p>Every feature exists because a real student needed it — not because it looked good on a feature list.</p>
          </div>
          <div className="feature-grid">
            <div className="card feature-card">
              <div className="feature-icon">
                <i className="fa-solid fa-clipboard-check" />
              </div>
              <h3>Attendance that talks back</h3>
              <p>Not just a percentage — a clear answer to &quot;can I skip today&apos;s class?&quot;</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">
                <i className="fa-solid fa-link" />
              </div>
              <h3>Everything connected</h3>
              <p>Watch a lesson, take a quiz, and your progress dashboard updates on its own.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">
                <i className="fa-solid fa-lock" />
              </div>
              <h3>Your data, your browser</h3>
              <p>No accounts on a server, no tracking — everything lives in your own browser storage.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="hero-eyebrow">The team</span>
            <h2>A small team, a big timetable</h2>
          </div>
          <div className="grid grid-3">
            <div className="card feature-card text-center">
              <div className="avatar" style={{ margin: '0 auto 12px' }}>
                RS
              </div>
              <h3>Riya Sharma</h3>
              <p>Product &amp; Design</p>
            </div>
            <div className="card feature-card text-center">
              <div
                className="avatar"
                style={{
                  margin: '0 auto 12px',
                  backgroundColor: 'var(--warning-soft)',
                  color: 'var(--warning)',
                }}
              >
                AK
              </div>
              <h3>Aman Kapoor</h3>
              <p>Frontend Engineering</p>
            </div>
            <div className="card feature-card text-center">
              <div
                className="avatar"
                style={{
                  margin: '0 auto 12px',
                  backgroundColor: 'var(--success-soft)',
                  color: 'var(--success)',
                }}
              >
                PN
              </div>
              <h3>Priya Nair</h3>
              <p>Content &amp; Curriculum</p>
            </div>
          </div>
        </div>
      </section>
    </AdaptiveLayout>
  );
}
