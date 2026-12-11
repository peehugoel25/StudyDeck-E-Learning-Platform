import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { DB, verifyPassword } from '../utils/storage';

export default function LoginPage() {
  const { signIn, signInDemo } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({ loginId: '', password: '' });
  const [loadingPct, setLoadingPct] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Login — StudyDeck';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = { loginId: '', password: '' };
    let valid = true;

    if (!loginId.trim()) {
      nextErrors.loginId = 'Enter your email or student ID';
      valid = false;
    }
    if (!password) {
      nextErrors.password = 'Enter your password';
      valid = false;
    }
    setErrors(nextErrors);
    if (!valid) return;

    const users = DB.get('sd_users', []);
    const idVal = loginId.trim().toLowerCase();
    const user = users.find(
      (u) => u.email.toLowerCase() === idVal || u.studentId.toLowerCase() === idVal
    );

    const passwordOk = user ? await verifyPassword(password, user.password) : false;
    if (!user || !passwordOk) {
      setErrors({ loginId: '', password: 'Incorrect ID or password' });
      showToast('Login failed. Check your credentials.', 'error');
      return;
    }

    setSubmitting(true);
    let pct = 0;
    const iv = setInterval(() => {
      pct += 20;
      setLoadingPct(pct);
      if (pct >= 100) {
        clearInterval(iv);
        signIn(user, rememberMe);
        showToast('Welcome back, ' + user.name.split(' ')[0] + '!', 'success');
        setTimeout(() => navigate('/dashboard'), 400);
      }
    }, 160);
  };

  const handleDemoLogin = async () => {
    setSubmitting(true);
    const demo = await signInDemo();
    showToast(`Signed in as demo student (${demo.name})`, 'success');
    navigate('/dashboard');
  };

  return (
    <>
      <Link to="/" className="auth-back-btn">
        <i className="fa-solid fa-arrow-left" /> Back to Home
      </Link>

      <div className="auth-wrap">
        <div className="auth-visual">
          <div className="auth-preview-card">
            <div className="auth-preview-head">
              <div>
                <div style={{ fontWeight: 700, fontSize: '.92rem' }}>Semester Workspace</div>
                <div className="muted" style={{ fontSize: '.76rem' }}>
                  B.Tech CSE · Semester 4
                </div>
              </div>
              <span className="badge badge-safe">Active</span>
            </div>
            <div className="auth-preview-row">
              <span>Overall Attendance</span>
              <strong>86.4%</strong>
            </div>
            <div className="auth-preview-row">
              <span>Today&apos;s Classes</span>
              <strong>3 scheduled</strong>
            </div>
            <div className="auth-preview-row">
              <span>Pending Assignments</span>
              <strong>2 due this week</strong>
            </div>
          </div>
          <h2>Pick up right where you left off.</h2>
          <p>Your timetable, attendance, personal notes, and quiz history are saved locally in this browser.</p>
          <ul className="auth-feature-list">
            <li>
              <i className="fa-solid fa-check" /> Attendance &amp; timetable in one view
            </li>
            <li>
              <i className="fa-solid fa-check" /> Daily planner &amp; persistent focus timer
            </li>
            <li>
              <i className="fa-solid fa-check" /> 19 subjects with notes, flashcards &amp; quizzes
            </li>
          </ul>
        </div>

        <div className="auth-form-side">
          <div className="auth-box">
            <Link to="/" className="brand">
              <img src="/assets/edupress/logo-mark.svg" alt="" className="brand-svg" />
              <span>StudyDeck</span>
            </Link>
            <h1 style={{ fontSize: '1.6rem' }}>Welcome back</h1>
            <p style={{ marginBottom: '26px' }}>Log in to continue your learning streak.</p>

            <form id="loginForm" onSubmit={handleSubmit} noValidate>
              <div className={`field${errors.loginId ? ' has-error' : ''}`}>
                <label htmlFor="loginId">Email or Student ID</label>
                <input
                  type="text"
                  id="loginId"
                  placeholder="you@college.edu or STU2026001"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                />
                <span className="error">{errors.loginId}</span>
              </div>

              <div className={`field${errors.password ? ' has-error' : ''}`}>
                <label htmlFor="password">Password</label>
                <div className="input-icon-wrap">
                  <input
                    type={showPw ? 'text' : 'password'}
                    id="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <i
                    className={`fa-solid ${showPw ? 'fa-eye-slash' : 'fa-eye'}`}
                    id="togglePassword"
                    onClick={() => setShowPw((s) => !s)}
                  />
                </div>
                <span className="error">{errors.password}</span>
              </div>

              <div className="flex-between" style={{ marginBottom: '22px' }}>
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />{' '}
                  Remember me
                </label>
                <a
                  href="#forgot"
                  id="forgotPassword"
                  style={{ fontSize: '.85rem', color: 'var(--accent)', fontWeight: 600 }}
                  onClick={(e) => {
                    e.preventDefault();
                    showToast('Password reset link sent (demo only).');
                  }}
                >
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                id="loginBtn"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="spinner" /> Signing in…
                  </>
                ) : (
                  'Login'
                )}
              </button>

              <button
                type="button"
                className="btn btn-outline btn-block"
                style={{ marginTop: '10px' }}
                disabled={submitting}
                onClick={handleDemoLogin}
              >
                <i className="fa-solid fa-bolt" /> Try Demo Student Account
              </button>

              <div
                className="loading-bar"
                id="loadingBar"
                style={{ display: submitting ? 'block' : 'none' }}
              >
                <span style={{ width: `${loadingPct}%` }} />
              </div>
            </form>

            <p style={{ textAlign: 'center', marginTop: '22px', fontSize: '.9rem' }}>
              Don&apos;t have an account?{' '}
              <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
