import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { DB } from '../utils/storage';

const STRENGTH_LABELS = ['Very weak', 'Weak', 'Okay', 'Good', 'Strong'];

function passwordStrength(pw) {
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return Math.min(score, 4);
}

export default function RegisterPage() {
  const { registerUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    studentId: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    course: '',
    semester: '',
    terms: false,
  });
  const [showPw1, setShowPw1] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [loadingPct, setLoadingPct] = useState(0);

  useEffect(() => {
    document.title = 'Register — StudyDeck';
  }, []);

  const strength = passwordStrength(form.password);

  const updateField = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    let valid = true;

    const req = (key, msg) => {
      if (!form[key] || !form[key].toString().trim()) {
        nextErrors[key] = msg;
        valid = false;
      }
    };

    req('fullName', 'Enter your full name');
    req('studentId', 'Enter your student ID');
    req('college', 'Enter your college/university');
    req('course', 'Select your course');
    req('semester', 'Select your semester');

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address';
      valid = false;
    }
    if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }
    if (form.confirmPassword !== form.password || !form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match';
      valid = false;
    }
    if (!form.terms) {
      showToast('Please accept the Terms & Conditions', 'error');
      valid = false;
    }

    const users = DB.get('sd_users', []);
    if (users.some((u) => u.email.toLowerCase() === form.email.toLowerCase())) {
      nextErrors.email = 'An account with this email already exists';
      valid = false;
    }
    if (users.some((u) => u.studentId.toLowerCase() === form.studentId.toLowerCase())) {
      nextErrors.studentId = 'This Student ID is already registered';
      valid = false;
    }

    setErrors(nextErrors);
    if (!valid) return;

    setSubmitting(true);
    let pct = 0;
    const iv = setInterval(() => {
      pct += 20;
      setLoadingPct(pct);
      if (pct >= 100) {
        clearInterval(iv);
        registerUser({
          name: form.fullName,
          studentId: form.studentId,
          email: form.email,
          password: form.password,
          college: form.college,
          course: form.course,
          semester: form.semester,
        }).then((newUser) => {
          showToast('Welcome to StudyDeck, ' + newUser.name.split(' ')[0] + '!', 'success');
          setTimeout(() => navigate('/dashboard'), 400);
        });
      }
    }, 160);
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
                <div style={{ fontWeight: 700, fontSize: '.92rem' }}>Ready Out of the Box</div>
                <div className="muted" style={{ fontSize: '.76rem' }}>
                  Pre-seeded with sample semester data
                </div>
              </div>
              <span className="badge badge-primary">19 Subjects</span>
            </div>
            <div className="auth-preview-row">
              <span>Course Catalog</span>
              <strong>Java, DS, OS, React…</strong>
            </div>
            <div className="auth-preview-row">
              <span>Backup &amp; Restore</span>
              <strong>JSON Export</strong>
            </div>
            <div className="auth-preview-row">
              <span>Account Storage</span>
              <strong>Browser Local</strong>
            </div>
          </div>
          <h2>One account, an entire semester organized.</h2>
          <p>
            Set up your profile once — timetable, attendance, notes, and quiz progress build up automatically as you study.
          </p>
          <ul className="auth-feature-list">
            <li>
              <i className="fa-solid fa-check" /> Free forever, no credit card needed
            </li>
            <li>
              <i className="fa-solid fa-check" /> Export or restore your data anytime
            </li>
            <li>
              <i className="fa-solid fa-check" /> Ready to use in under a minute
            </li>
          </ul>
        </div>

        <div className="auth-form-side">
          <div className="auth-box">
            <Link to="/" className="brand">
              <img src="/assets/edupress/logo-mark.svg" alt="" className="brand-svg" />
              <span>StudyDeck</span>
            </Link>
            <h1 style={{ fontSize: '1.6rem' }}>Create your account</h1>
            <p style={{ marginBottom: '22px' }}>Takes less than a minute.</p>

            <form id="registerForm" onSubmit={handleSubmit} noValidate>
              <div className={`field${errors.fullName ? ' has-error' : ''}`}>
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  placeholder="Aditi Sharma"
                  value={form.fullName}
                  onChange={updateField('fullName')}
                />
                <span className="error">{errors.fullName}</span>
              </div>

              <div className={`field${errors.studentId ? ' has-error' : ''}`}>
                <label htmlFor="studentId">Student ID</label>
                <input
                  type="text"
                  id="studentId"
                  placeholder="STU2026001"
                  value={form.studentId}
                  onChange={updateField('studentId')}
                />
                <span className="error">{errors.studentId}</span>
              </div>

              <div className={`field${errors.email ? ' has-error' : ''}`}>
                <label htmlFor="regEmail">Email</label>
                <input
                  type="email"
                  id="regEmail"
                  placeholder="you@college.edu"
                  value={form.email}
                  onChange={updateField('email')}
                />
                <span className="error">{errors.email}</span>
              </div>

              <div className={`field${errors.password ? ' has-error' : ''}`}>
                <label htmlFor="regPassword">Password</label>
                <div className="input-icon-wrap">
                  <input
                    type={showPw1 ? 'text' : 'password'}
                    id="regPassword"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={updateField('password')}
                  />
                  <i
                    className={`fa-solid ${showPw1 ? 'fa-eye-slash' : 'fa-eye'}`}
                    id="togglePw1"
                    onClick={() => setShowPw1((s) => !s)}
                  />
                </div>
                <div className={`strength-bar w${strength}`} id="strengthBar">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <span className="hint" id="strengthLabel">
                  {form.password ? STRENGTH_LABELS[strength] : ''}
                </span>
                <span className="error">{errors.password}</span>
              </div>

              <div className={`field${errors.confirmPassword ? ' has-error' : ''}`}>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="input-icon-wrap">
                  <input
                    type={showPw2 ? 'text' : 'password'}
                    id="confirmPassword"
                    placeholder="Re-enter password"
                    value={form.confirmPassword}
                    onChange={updateField('confirmPassword')}
                  />
                  <i
                    className={`fa-solid ${showPw2 ? 'fa-eye-slash' : 'fa-eye'}`}
                    id="togglePw2"
                    onClick={() => setShowPw2((s) => !s)}
                  />
                </div>
                <span className="error">{errors.confirmPassword}</span>
              </div>

              <div className={`field${errors.college ? ' has-error' : ''}`}>
                <label htmlFor="college">College / University</label>
                <input
                  type="text"
                  id="college"
                  placeholder="Punjab Institute of Technology"
                  value={form.college}
                  onChange={updateField('college')}
                />
                <span className="error">{errors.college}</span>
              </div>

              <div className="grid grid-2" style={{ gap: '14px' }}>
                <div className={`field${errors.course ? ' has-error' : ''}`}>
                  <label htmlFor="course">Course</label>
                  <select id="course" value={form.course} onChange={updateField('course')}>
                    <option value="">Select course</option>
                    <option>B.Tech CSE</option>
                    <option>B.Tech IT</option>
                    <option>BCA</option>
                    <option>MCA</option>
                    <option>B.Sc CS</option>
                    <option>Other</option>
                  </select>
                  <span className="error">{errors.course}</span>
                </div>
                <div className={`field${errors.semester ? ' has-error' : ''}`}>
                  <label htmlFor="semester">Semester</label>
                  <select id="semester" value={form.semester} onChange={updateField('semester')}>
                    <option value="">Select semester</option>
                    {['1', '2', '3', '4', '5', '6', '7', '8'].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                  <span className="error">{errors.semester}</span>
                </div>
              </div>

              <label className="checkbox-row" style={{ marginBottom: '20px' }}>
                <input
                  type="checkbox"
                  id="termsCheck"
                  checked={form.terms}
                  onChange={updateField('terms')}
                />{' '}
                I agree to the Terms &amp; Conditions
              </label>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                id="registerBtn"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="spinner" /> Creating account…
                  </>
                ) : (
                  'Register'
                )}
              </button>
              <div
                className="loading-bar"
                id="registerLoadingBar"
                style={{ display: submitting ? 'block' : 'none' }}
              >
                <span style={{ width: `${loadingPct}%` }} />
              </div>
            </form>

            <p style={{ textAlign: 'center', marginTop: '22px', fontSize: '.9rem' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
