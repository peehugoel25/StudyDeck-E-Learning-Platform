import { useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LEARNING_SUBJECTS } from '../data/contentData';
import { DB } from '../utils/storage';
import { computeOverallProgress, getProgress } from '../utils/userData';

export default function ProgressPage() {
  const { user, userKey } = useAuth();
  const { theme } = useTheme();
  const canvasRef = useRef(null);

  const prog = getProgress(user?.id);
  const overall = computeOverallProgress(prog);
  const subjects = Object.keys(prog.subjects || {});
  const totalLessons = subjects.reduce((s, k) => s + (prog.subjects[k]?.lessons || 0), 0);
  const totalQuizzes = subjects.reduce((s, k) => s + (prog.subjects[k]?.quizzes || 0), 0);
  const assignments = DB.get(userKey('sd_assignments'), []);
  const completedAssignments = assignments.filter((a) => a.status === 'Completed').length;
  const quizResults = [...DB.get(userKey('sd_quiz_results'), [])].reverse().slice(0, 6);

  const drawOverallRing = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = canvas.clientWidth || 132;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 8;
    ctx.clearRect(0, 0, size, size);
    ctx.lineWidth = 12;
    const styles = getComputedStyle(document.documentElement);
    ctx.strokeStyle = styles.getPropertyValue('--border-light');
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = styles.getPropertyValue('--accent').trim();
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * overall) / 100);
    ctx.stroke();
  }, [overall]);

  useEffect(() => {
    document.title = 'Progress — StudyDeck';
  }, []);

  useEffect(() => {
    drawOverallRing();
    window.addEventListener('resize', drawOverallRing);
    return () => window.removeEventListener('resize', drawOverallRing);
  }, [drawOverallRing, theme]);

  return (
    <AppShell title="Progress" subtitle="Your learning journey at a glance">
      <div className="page-head">
        <div>
          <h1>Progress</h1>
          <p className="muted">Your learning journey at a glance</p>
        </div>
      </div>

      <div className="grid grid-60-40" style={{ alignItems: 'start', marginBottom: '22px' }}>
        <div className="card card-tab text-center">
          <h3 className="section-title" style={{ marginBottom: '16px' }}>
            Overall Progress
          </h3>
          <div className="ring" style={{ margin: '0 auto' }}>
            <canvas ref={canvasRef} id="overallRing" width="132" height="132" />
            <div style={{ position: 'relative', textAlign: 'center' }}>
              <div className="ring-value" id="overallRingValue">
                {overall}%
              </div>
              <div className="ring-label">Complete</div>
            </div>
          </div>
        </div>

        <div className="grid grid-2" style={{ gap: '18px' }}>
          <div className="card stat-card">
            <span className="stat-label">Study Hours</span>
            <span className="stat-value" id="statHours">
              {Math.round(prog.studyHours || 0)}
            </span>
          </div>
          <div className="card stat-card">
            <span className="stat-label">Lessons Completed</span>
            <span className="stat-value" id="statLessons">
              {totalLessons}
            </span>
          </div>
          <div className="card stat-card">
            <span className="stat-label">Quizzes Completed</span>
            <span className="stat-value" id="statQuizzes">
              {totalQuizzes}
            </span>
          </div>
          <div className="card stat-card">
            <span className="stat-label">Assignments Done</span>
            <span className="stat-value" id="statAssignments">
              {completedAssignments}
            </span>
          </div>
          <div className="card stat-card" style={{ gridColumn: '1/-1' }}>
            <span className="stat-label">Current Streak</span>
            <span className="stat-value" id="statStreak">
              {prog.streak || 0} days
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-60-40" style={{ alignItems: 'start', marginBottom: '22px' }}>
        <div className="card card-tab">
          <h3 className="section-title" style={{ marginBottom: '16px' }}>
            Subject Progress
          </h3>
          <div id="subjectProgressList">
            {LEARNING_SUBJECTS.map((s) => {
              const d = prog.subjects[s.code] || { progress: 0, lessons: 0, quizzes: 0 };
              const catClass = s.catClass || 'badge-primary';
              return (
                <div key={s.code} style={{ marginBottom: '18px' }}>
                  <div className="flex-between" style={{ marginBottom: '6px' }}>
                    <span className="flex-gap">
                      <span className={`badge ${catClass}`}>{s.code}</span> {s.name}
                    </span>
                    <span className="mono">{d.progress}%</span>
                  </div>
                  <div className="progress">
                    <span style={{ width: `${d.progress}%` }} />
                  </div>
                  <div className="muted" style={{ marginTop: '4px' }}>
                    {d.lessons} lessons completed · {d.quizzes} quizzes taken
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div className="card card-tab">
            <h3 className="section-title" style={{ marginBottom: '16px' }}>
              Progress by Subject
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <div
                id="barChart"
                style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', minWidth: '560px' }}
              >
                {LEARNING_SUBJECTS.map((s) => {
                  const d = prog.subjects[s.code] || { progress: 0 };
                  return (
                    <div
                      key={s.code}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        flex: 1,
                        minWidth: '26px',
                      }}
                    >
                      <div style={{ height: '140px', display: 'flex', alignItems: 'flex-end' }}>
                        <div
                          style={{
                            width: '18px',
                            borderRadius: '6px 6px 0 0',
                            backgroundColor: 'var(--accent)',
                            height: `${Math.max(4, d.progress)}%`,
                          }}
                        />
                      </div>
                      <span className="mono" style={{ fontSize: '.68rem' }}>
                        {d.progress}%
                      </span>
                      <span
                        style={{
                          fontSize: '.62rem',
                          color: 'var(--text-muted)',
                          writingMode: 'vertical-rl',
                          textOrientation: 'mixed',
                          height: '46px',
                        }}
                      >
                        {s.code}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="card card-tab">
            <div className="flex-between" style={{ marginBottom: '14px' }}>
              <h3 className="section-title">Recent Quiz Attempts</h3>
              <Link to="/learning" className="btn btn-ghost btn-sm">
                Take quiz <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
            {quizResults.length ? (
              quizResults.map((r, i) => (
                <div key={i} className="list-row">
                  <div className="rowicon">
                    <i className="fa-solid fa-trophy" />
                  </div>
                  <div className="rowbody">
                    <h4>
                      {r.subject}{' '}
                      <span
                        className={`badge ${
                          r.pct >= 80
                            ? 'badge-safe'
                            : r.pct >= 50
                              ? 'badge-warn'
                              : 'badge-critical'
                        }`}
                      >
                        {r.score}/{r.total} ({r.pct}%)
                      </span>
                    </h4>
                    <span>
                      {new Date(r.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                      {r.timeSeconds !== undefined ? ` · ${r.timeSeconds}s` : ''}
                    </span>
                  </div>
                  <Link to={`/quiz?subject=${r.subject}`} className="btn btn-outline btn-sm">
                    Retake
                  </Link>
                </div>
              ))
            ) : (
              <div className="empty-state" style={{ padding: '26px 12px' }}>
                <i className="fa-solid fa-circle-question" />
                No quiz attempts yet — try a quiz under Learning!
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
