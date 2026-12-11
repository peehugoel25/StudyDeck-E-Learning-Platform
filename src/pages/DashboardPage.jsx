import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { playSound } from '../utils/sound';
import { DB, daysUntil, formatDate, todayISO } from '../utils/storage';
import { computeOverallProgress, getProgress } from '../utils/userData';

const MOTIVATION = [
  'Small steps every day lead to big results.',
  "You're one lesson closer to your goal.",
  'Consistency beats intensity — keep going!',
  'Today is a great day to learn something new.',
  'Progress, not perfection.',
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function DashboardPage() {
  const { user, userKey } = useAuth();
  const { showToast } = useToast();
  const [now, setNow] = useState(() => new Date());
  const [tasks, setTasks] = useState(() => DB.get(userKey('sd_tasks'), []));
  const [attendance, setAttendance] = useState(() => DB.get(userKey('sd_attendance'), []));

  const motivation = useMemo(
    () => MOTIVATION[Math.floor(Math.random() * MOTIVATION.length)],
    []
  );

  useEffect(() => {
    document.title = 'Dashboard — StudyDeck';
    const iv = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    setTasks(DB.get(userKey('sd_tasks'), []));
    setAttendance(DB.get(userKey('sd_attendance'), []));
  }, [userKey]);

  const todayName = now.toLocaleDateString('en-US', { weekday: 'long' });
  const todayTimetable = DB.get(userKey('sd_timetable'), [])
    .filter((c) => c.day === todayName)
    .sort((a, b) => a.start.localeCompare(b.start));

  let totalP = 0;
  let totalT = 0;
  attendance.forEach((r) => {
    totalP += r.present;
    totalT += r.total;
  });
  const overallAtt = totalT ? Math.round((totalP / totalT) * 1000) / 10 : 0;

  const pendingAssignments = DB.get(userKey('sd_assignments'), [])
    .filter((a) => a.status !== 'Completed')
    .sort((a, b) => a.due.localeCompare(b.due));

  const today = todayISO();
  const todayTasks = tasks.filter((t) => t.date === today);
  const doneCount = todayTasks.filter((t) => t.completed).length;

  const prog = getProgress(user?.id);
  const subjKeys = Object.keys(prog.subjects || {});
  const overallProg = computeOverallProgress(prog);
  const lessonsCompleted = subjKeys.reduce((s, k) => s + (prog.subjects[k]?.lessons || 0), 0);
  const quizzesCompleted = subjKeys.reduce((s, k) => s + (prog.subjects[k]?.quizzes || 0), 0);

  const quickToggleTask = (id) => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    DB.set(userKey('sd_tasks'), updated);
    setTasks(updated);
    playSound('success');
  };

  const quickMarkAttendance = (subject, type) => {
    const exists = attendance.some((r) => r.subject === subject);
    const next = exists
      ? attendance.map((r) =>
          r.subject === subject
            ? { ...r, total: r.total + 1, present: type === 'present' ? r.present + 1 : r.present }
            : r
        )
      : [...attendance, { subject, total: 1, present: type === 'present' ? 1 : 0 }];
    DB.set(userKey('sd_attendance'), next);
    setAttendance(next);
    playSound('success');
    showToast(`Marked ${type} for ${subject}`, 'success');
  };

  return (
    <AppShell title="Dashboard" subtitle="">
      <div
        className="card welcome-card"
        style={{
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div>
          <h1 id="greetingText" style={{ fontSize: '1.45rem', marginBottom: '4px' }}>
            {getGreeting()}, {(user?.name || 'Student').split(' ')[0]}!
          </h1>
          <p id="motivationText" style={{ color: 'var(--text-secondary)', margin: 0 }}>
            {motivation}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div
            id="currentDate"
            className="mono"
            style={{ fontSize: '.82rem', color: 'var(--text-muted)' }}
          >
            {now.toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
          <div id="currentTime" className="mono" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
            {now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '22px' }}>
        <Link to="/timetable" className="card stat-card stat-card-link">
          <span className="stat-label">Today&apos;s Classes</span>
          <span className="stat-value" id="todayClassesCount">
            {todayTimetable.length}
          </span>
          <span className="stat-sub">See timetable →</span>
        </Link>
        <div className="card stat-card">
          <span className="stat-label">Attendance</span>
          <span className="stat-value" id="attendancePct">
            {overallAtt}%
          </span>
          <div
            className={`progress thin ${
              overallAtt >= 85 ? 'fill-safe' : overallAtt >= 75 ? 'fill-warn' : 'fill-critical'
            }`}
            style={{ marginTop: '4px' }}
          >
            <span id="attendanceBar" style={{ width: `${overallAtt}%` }} />
          </div>
        </div>
        <Link to="/assignments" className="card stat-card stat-card-link">
          <span className="stat-label">Pending Assignments</span>
          <span className="stat-value" id="pendingAssignmentsCount">
            {pendingAssignments.length}
          </span>
          <span className="stat-sub">Track deadlines →</span>
        </Link>
        <div className="card stat-card">
          <span className="stat-label">Overall Progress</span>
          <span className="stat-value" id="overallProgressPct">
            {overallProg}%
          </span>
          <div className="progress thin" style={{ marginTop: '4px' }}>
            <span id="overallProgressBar" style={{ width: `${overallProg}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-70-30" style={{ marginBottom: '22px', alignItems: 'start' }}>
        <div className="card card-tab">
          <div className="flex-between" style={{ marginBottom: '14px' }}>
            <h3 className="section-title">Today&apos;s Timetable</h3>
            <Link to="/timetable" className="btn btn-ghost btn-sm">
              Manage <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
          <div id="todayClassList">
            {todayTimetable.length ? (
              todayTimetable.map((c) => (
                <div key={c.id} className="list-row">
                  <div className="rowicon">
                    <i className="fa-solid fa-clock" />
                  </div>
                  <div className="rowbody">
                    <h4>
                      {c.subject} <span className={`tag subject-${c.subject}`}>{c.subject}</span>
                    </h4>
                    <span>
                      {c.start}–{c.end} · {c.room} · {c.teacher}
                    </span>
                  </div>
                  <div className="flex-gap" style={{ gap: '6px' }}>
                    <button
                      type="button"
                      className="btn btn-sm att-btn-p"
                      title={`Mark Present for ${c.subject}`}
                      onClick={() => quickMarkAttendance(c.subject, 'present')}
                    >
                      P
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm att-btn-a"
                      title={`Mark Absent for ${c.subject}`}
                      onClick={() => quickMarkAttendance(c.subject, 'absent')}
                    >
                      A
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <i className="fa-solid fa-mug-hot" />
                No classes today — enjoy the break!
              </div>
            )}
          </div>
        </div>

        <div className="card card-tab">
          <h3 className="section-title" style={{ marginBottom: '14px' }}>
            Attendance Summary
          </h3>
          <div id="attendanceSummary">
            {attendance.map((r) => {
              const p = r.total ? Math.round((r.present / r.total) * 1000) / 10 : 0;
              const fillCls = p >= 85 ? 'fill-safe' : p >= 75 ? 'fill-warn' : 'fill-critical';
              return (
                <div key={r.subject} style={{ marginBottom: '12px' }}>
                  <div className="flex-between" style={{ fontSize: '.82rem', marginBottom: '4px' }}>
                    <span>{r.subject}</span>
                    <span className="mono">{p}%</span>
                  </div>
                  <div className={`progress thin ${fillCls}`}>
                    <span style={{ width: `${p}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <Link
            to="/timetable?tab=attendance"
            className="btn btn-outline btn-block btn-sm"
            style={{ marginTop: '6px' }}
          >
            View full attendance
          </Link>
        </div>
      </div>

      <div className="grid grid-60-40" style={{ alignItems: 'start' }}>
        <div className="card card-tab" style={{ marginBottom: '22px' }}>
          <div className="flex-between" style={{ marginBottom: '14px' }}>
            <h3 className="section-title">Upcoming Assignments</h3>
            <Link to="/assignments" className="btn btn-ghost btn-sm">
              See all <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
          <div id="assignmentPreview">
            {pendingAssignments.slice(0, 3).length ? (
              pendingAssignments.slice(0, 3).map((a) => (
                <div key={a.id} className="list-row">
                  <div className="rowicon">
                    <i className="fa-solid fa-file-pen" />
                  </div>
                  <div className="rowbody">
                    <h4>{a.title}</h4>
                    <span>
                      {a.subject} · Due {formatDate(a.due)}
                    </span>
                  </div>
                  <span
                    className={`badge ${
                      a.priority === 'High'
                        ? 'badge-critical'
                        : a.priority === 'Medium'
                          ? 'badge-warn'
                          : 'badge-muted'
                    }`}
                  >
                    {a.priority}
                  </span>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <i className="fa-solid fa-champagne-glasses" />
                All caught up!
              </div>
            )}
          </div>
        </div>

        <div className="card card-tab" style={{ marginBottom: '22px' }}>
          <div className="flex-between" style={{ marginBottom: '14px' }}>
            <h3 className="section-title">Upcoming Deadlines</h3>
          </div>
          <div id="upcomingDeadlines">
            {pendingAssignments.slice(0, 4).length ? (
              pendingAssignments.slice(0, 4).map((a) => {
                const d = daysUntil(a.due);
                return (
                  <div key={a.id} className="list-row">
                    <div className="rowicon">
                      <i className="fa-solid fa-hourglass-half" />
                    </div>
                    <div className="rowbody">
                      <h4>{a.title}</h4>
                      <span>{a.subject}</span>
                    </div>
                    <span
                      className={`badge ${
                        d <= 1 ? 'badge-critical' : d <= 3 ? 'badge-warn' : 'badge-muted'
                      }`}
                    >
                      {d < 0 ? 'Overdue' : d === 0 ? 'Today' : `${d}d left`}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <i className="fa-solid fa-champagne-glasses" />
                No upcoming deadlines
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-60-40" style={{ alignItems: 'start' }}>
        <div className="card card-tab">
          <div className="flex-between" style={{ marginBottom: '14px' }}>
            <h3 className="section-title">Daily Planner</h3>
            <span className="badge badge-primary" id="taskProgressText">
              {doneCount}/{todayTasks.length}
            </span>
          </div>
          <div id="taskChecklist">
            {todayTasks.length ? (
              todayTasks.map((t) => (
                <div key={t.id} className="list-row">
                  <button
                    type="button"
                    className="btn-icon"
                    style={{ borderRadius: '50%' }}
                    onClick={() => quickToggleTask(t.id)}
                  >
                    <i
                      className={`fa-solid ${t.completed ? 'fa-circle-check' : 'fa-circle'}`}
                      style={{ color: t.completed ? 'var(--success)' : 'var(--text-muted)' }}
                    />
                  </button>
                  <div className="rowbody">
                    <h4
                      style={
                        t.completed
                          ? { textDecoration: 'line-through', color: 'var(--text-muted)' }
                          : undefined
                      }
                    >
                      {t.title}
                    </h4>
                    <span>
                      {t.category}
                      {t.time ? ` · ${t.time}` : ''}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <i className="fa-solid fa-mug-hot" />
                No tasks for today
              </div>
            )}
          </div>
          <Link to="/planner" className="btn btn-outline btn-block btn-sm" style={{ marginTop: '6px' }}>
            Open full planner
          </Link>
        </div>

        <div className="card card-tab">
          <h3 className="section-title" style={{ marginBottom: '14px' }}>
            Learning Progress
          </h3>
          <div className="flex-between muted" style={{ marginBottom: '10px' }}>
            <span>
              <i className="fa-solid fa-book-open" /> Lessons completed
            </span>
            <span className="mono" id="lessonsCompleted">
              {lessonsCompleted}
            </span>
          </div>
          <div className="flex-between muted" style={{ marginBottom: '14px' }}>
            <span>
              <i className="fa-solid fa-circle-question" /> Quizzes completed
            </span>
            <span className="mono" id="quizzesCompleted">
              {quizzesCompleted}
            </span>
          </div>
          <Link to="/progress" className="btn btn-outline btn-block btn-sm">
            View full progress
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
