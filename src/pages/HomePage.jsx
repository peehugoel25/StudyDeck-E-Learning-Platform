import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import PublicNav from '../components/PublicNav';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const CATEGORIES = [
  { title: 'Programming', count: '6 Subjects', icon: '/assets/edupress/cat-dev.svg', to: '/learning', featured: false },
  { title: 'Web Development', count: '4 Subjects', icon: '/assets/edupress/cat-art.svg', to: '/subject?subject=React', featured: true },
  { title: 'Databases', count: '4 Subjects', icon: '/assets/edupress/cat-comm.svg', to: '/subject?subject=DBMS', featured: false },
  { title: 'Core Systems', count: '2 Subjects', icon: '/assets/edupress/cat-video.svg', to: '/subject?subject=OS', featured: false },
  { title: 'AI & ML', count: '2 Subjects', icon: '/assets/edupress/cat-sci.svg', to: '/subject?subject=AIML', featured: false },
  { title: 'Mathematics', count: '1 Subject', icon: '/assets/edupress/cat-fin.svg', to: '/subject?subject=Math', featured: false },
  { title: 'Lecture Notes', count: '19 Decks', icon: '/assets/edupress/cat-write.svg', to: '/learning', featured: false },
  { title: 'Practice Quizzes', count: '20 Banks', icon: '/assets/edupress/cat-mkt.svg', to: '/quiz?subject=Java', featured: false },
  { title: 'Focus Timer', count: 'Pomodoro', icon: '/assets/edupress/cat-photo.svg', to: '/focus', featured: false },
  { title: 'Attendance', count: 'Safe-Skip', icon: '/assets/edupress/cat-art.svg', to: '/timetable?tab=attendance', featured: false },
];

const FEATURED_COURSES = [
  {
    code: 'Java',
    cat: 'Programming',
    author: 'Prof. Rao',
    title: 'Core Java, OOP & Collections Mastery',
    duration: '4 Chapters',
    students: '156 Students',
    oldPrice: '$29.0',
    img: '/assets/edupress/course-1.png',
    featured: false,
  },
  {
    code: 'React',
    cat: 'Web Dev',
    author: 'Ms. Verma',
    title: 'Modern React Components & Hooks',
    duration: '3 Chapters',
    students: '214 Students',
    oldPrice: '$49.0',
    img: '/assets/edupress/course-2.png',
    featured: true,
  },
  {
    code: 'Python',
    cat: 'Programming',
    author: 'Dr. Nair',
    title: 'Python Scripting, Data & Automation',
    duration: '4 Chapters',
    students: '192 Students',
    oldPrice: '$29.0',
    img: '/assets/edupress/course-3.png',
    featured: false,
  },
  {
    code: 'DS',
    cat: 'Algorithms',
    author: 'Dr. Mehta',
    title: 'Data Structures, Trees & Graph Algorithms',
    duration: '4 Chapters',
    students: '178 Students',
    oldPrice: '$39.0',
    img: '/assets/edupress/course-4.png',
    featured: false,
  },
  {
    code: 'DBMS',
    cat: 'Databases',
    author: 'Dr. Kapoor',
    title: 'Database Design, Normalization & SQL',
    duration: '3 Chapters',
    students: '164 Students',
    oldPrice: '$29.0',
    img: '/assets/edupress/course-5.png',
    featured: false,
  },
  {
    code: 'AIML',
    cat: 'AI & Data',
    author: 'Prof. Sen',
    title: 'Applied Machine Learning Foundations',
    duration: '3 Chapters',
    students: '149 Students',
    oldPrice: '$49.0',
    img: '/assets/edupress/course-6.png',
    featured: false,
  },
];

const COUNTERS = [
  { value: '19+', label: 'CS Subjects' },
  { value: '100+', label: 'Quiz Questions' },
  { value: '12', label: 'Study Tabs Per Subject' },
  { value: '100%', label: 'Private In Browser' },
];

const FEEDBACKS = [
  {
    quote:
      'Having my weekly timetable, safe-skip attendance counter, and subject notes in one place stopped me from juggling four different apps before exams.',
    name: 'Aditi Sharma',
    role: 'B.Tech CSE · Sem 4',
  },
  {
    quote:
      'The Pomodoro timer keeps running across tabs while I flip through flashcards and my own pinned lecture notes. Super calm workflow.',
    name: 'Rohan Mehta',
    role: 'BCA · Sem 5',
  },
  {
    quote:
      'Being able to see exactly how many lectures I can miss without dropping below 75% takes all the guesswork out of semester planning.',
    name: 'Priya Nair',
    role: 'B.Tech IT · Sem 6',
  },
  {
    quote:
      'The timed quizzes with full answer review right afterward make it effortless to spot weak chapters before midterms.',
    name: 'Kabir Verma',
    role: 'MCA · Sem 2',
  },
];

const PROMO_TILES = [
  { icon: 'fa-clipboard-check', bg: '#7C3AED' },
  { icon: 'fa-stopwatch', bg: '#2563EB' },
  { icon: 'fa-list-check', bg: '#F59E0B' },
  { icon: 'fa-note-sticky', bg: '#EC4899' },
  { icon: 'fa-circle-question', bg: '#10B981' },
  { icon: 'fa-robot', bg: '#EF4444' },
];

export default function HomePage() {
  const { isAuthenticated, signInDemo } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'StudyDeck — Online Courses & College Learning Companion';
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  const handleTryDemo = async () => {
    if (isAuthenticated) {
      navigate('/dashboard');
      return;
    }
    const demo = await signInDemo();
    showToast(`Signed in as ${demo.name}`, 'success');
    navigate('/dashboard');
  };

  return (
    <>
      <PublicNav />

      {/* Hero Banner matching EduPress 1:1277 */}
      <section className="edu-hero" id="home">
        <div className="edu-hero-decor" aria-hidden="true">
          <img src="/assets/edupress/hero-vec-4.svg" alt="" className="edu-hero-vec-top-left" />
          <img src="/assets/edupress/hero-vec-5.svg" alt="" className="edu-hero-vec-left" />
          <img src="/assets/edupress/hero-vec-2.svg" alt="" className="edu-hero-vec-top-right" />
          <img
            src="/assets/edupress/hero-online-school.png"
            alt=""
            className="edu-hero-online-school"
          />
        </div>

        <div className="container">
          <div className="edu-hero-content">
            <h1>
              Build Skills with
              <br />
              Online Course
            </h1>
            <p>
              Organize your college semester in one calm place—track attendance, follow weekly timetables, study structured CS subjects, and test yourself with timed quizzes.
            </p>
            <div className="flex-gap" style={{ gap: '12px', flexWrap: 'wrap' }}>
              <Link to={isAuthenticated ? '/dashboard' : '/learning'} className="btn btn-primary">
                Explore Courses
              </Link>
              <button type="button" className="btn btn-edu-outline" onClick={handleTryDemo}>
                Try Demo Account
              </button>
            </div>
          </div>

          <div className="edu-hero-student">
            <img
              src="/assets/edupress/hero-student.png"
              alt="Smiling student holding notebooks"
            />
          </div>
        </div>
      </section>

      {/* Top Categories matching EduPress 1:1298 */}
      <section className="edu-section" id="categories">
        <div className="container">
          <div className="edu-top-head">
            <div>
              <h2>Top Categories</h2>
              <p>Explore our popular subjects and study tools</p>
            </div>
            <Link to="/learning" className="btn btn-edu-outline">
              All Categories
            </Link>
          </div>

          <div className="edu-cat-grid">
            {CATEGORIES.map((c) => (
              <Link
                key={c.title}
                to={isAuthenticated ? c.to : '/login'}
                className={`edu-cat-card${c.featured ? ' featured' : ''}`}
              >
                <img src={c.icon} alt="" />
                <div>
                  <h3>{c.title}</h3>
                  <span>{c.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses matching EduPress 1:1316 */}
      <section className="edu-section" id="features">
        <div className="container">
          <div className="edu-top-head">
            <div>
              <h2>Featured Courses</h2>
              <p>Explore our popular CS subjects</p>
            </div>
            <Link to="/learning" className="btn btn-edu-outline">
              All Courses
            </Link>
          </div>

          <div className="edu-course-grid">
            {FEATURED_COURSES.map((course) => (
              <div
                key={course.code}
                className={`edu-course-card${course.featured ? ' featured' : ''}`}
              >
                <div className="edu-course-thumb">
                  <img src={course.img} alt={course.title} />
                  <span className="edu-course-badge">{course.cat}</span>
                </div>
                <div className="edu-course-body">
                  <div>
                    <div className="edu-course-author">
                      by <strong>{course.author}</strong>
                    </div>
                    <h3 className="edu-course-title" style={{ marginTop: '8px' }}>
                      {course.title}
                    </h3>
                  </div>

                  <div className="edu-course-meta">
                    <span>
                      <i className="fa-solid fa-clock" />
                      {course.duration}
                    </span>
                    <span>
                      <i className="fa-solid fa-user-graduate" />
                      {course.students}
                    </span>
                  </div>

                  <div className="edu-course-foot">
                    <div>
                      <span className="edu-price-old">{course.oldPrice}</span>
                      <span className="edu-price-free">Free</span>
                    </div>
                    <Link
                      to={isAuthenticated ? `/subject?subject=${course.code}` : '/login'}
                      className="edu-view-more"
                    >
                      View more
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Power Banner matching EduPress 1:1326 */}
      <section className="edu-section">
        <div className="container">
          <div className="edu-promo-banner">
            <div className="edu-promo-copy">
              <div className="edu-promo-eyebrow">Get more power from</div>
              <h2>StudyDeck Workspace Tools</h2>
              <p>
                Attendance safe-skip math, weekly timetable, personal tagged notes, Pomodoro timer, and AI study buddy—all built in.
              </p>
              <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn btn-primary">
                Explore Workspace
              </Link>
            </div>

            <div className="edu-promo-tiles" aria-hidden="true">
              {PROMO_TILES.map((t) => (
                <div
                  key={t.icon}
                  className="edu-promo-tile"
                  style={{ backgroundColor: t.bg }}
                >
                  <i className={`fa-solid ${t.icon}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Counter Boxes matching EduPress 1:1355 */}
      <section className="edu-section">
        <div className="container">
          <div className="edu-counter-grid">
            {COUNTERS.map((item) => (
              <div key={item.label} className="edu-counter-box">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grow Your Skill Split Section matching EduPress 1:1362 */}
      <section className="edu-section">
        <div className="container">
          <div className="edu-grow-grid">
            <div>
              <img
                src="/assets/edupress/grow-illustration.svg"
                alt="Students learning online together"
                style={{ width: '100%', maxWidth: '580px' }}
              />
            </div>
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>
                Grow your skills with StudyDeck LMS
              </h2>
              <p style={{ fontSize: '1.05rem' }}>
                Everything you need for a focused semester—structured notes, flashcards, cheatsheets, video lectures, and practice quizzes in one place.
              </p>
              <ul className="edu-check-list">
                <li>
                  <img src="/assets/edupress/check-icon.svg" alt="" /> Chapter-wise lecture notes &amp; formulas
                </li>
                <li>
                  <img src="/assets/edupress/check-icon.svg" alt="" /> Interactive flashcards &amp; personal note pinning
                </li>
                <li>
                  <img src="/assets/edupress/check-icon.svg" alt="" /> Timed quizzes with full answer review
                </li>
                <li>
                  <img src="/assets/edupress/check-icon.svg" alt="" /> Smart attendance &amp; deadline tracking
                </li>
              </ul>
              <Link to="/learning" className="btn btn-primary">
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Student Feedbacks matching EduPress 1:1392 */}
      <section className="edu-section">
        <div className="container">
          <div className="section-head">
            <h2 style={{ fontSize: '2rem' }}>Student Feedbacks</h2>
            <p>What students say about studying with StudyDeck</p>
          </div>

          <div className="edu-feedback-grid">
            {FEEDBACKS.map((fb) => (
              <div key={fb.name} className="edu-feedback-card">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <img src="/assets/edupress/quote-icon.svg" alt="" className="quote-mark" />
                  <p>{fb.quote}</p>
                </div>
                <div className="edu-feedback-author">
                  <strong>{fb.name}</strong>
                  <span>{fb.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Start Banner matching EduPress 1:1405 */}
      <section className="edu-section">
        <div className="container">
          <div className="edu-start-banner">
            <div className="edu-start-left">
              <div className="edu-start-avatar">
                <img src="/assets/edupress/student-cap.svg" alt="" />
              </div>
              <h3>Let&apos;s Start With StudyDeck</h3>
            </div>
            <div className="edu-start-actions">
              <Link to="/register" className="btn btn-edu-orange-outline">
                I&apos;m a Student
              </Link>
              <button type="button" className="btn btn-primary" onClick={handleTryDemo}>
                Try Demo Workspace
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
