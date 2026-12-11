import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatTimerSeconds, PHASE_LABELS, useFocus } from '../context/FocusContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { DB, daysUntil, todayISO } from '../utils/storage';
import { pct } from '../utils/userData';
import Footer from './Footer';
import QuickSearchModal from './QuickSearchModal';

const SIDE_NAV = [
  { group: 'Workspace' },
  { to: '/dashboard', icon: 'fa-house', label: 'Dashboard' },
  { to: '/timetable', icon: 'fa-calendar-days', label: 'Timetable & Attendance' },
  { to: '/planner', icon: 'fa-list-check', label: 'Planner' },
  { to: '/assignments', icon: 'fa-file-pen', label: 'Assignments' },
  { to: '/focus', icon: 'fa-stopwatch', label: 'Focus Timer' },
  { group: 'Learn' },
  { to: '/learning', icon: 'fa-graduation-cap', label: 'Courses & Notes', alsoActive: ['/subject', '/quiz'] },
  { to: '/ai-assistant', icon: 'fa-robot', label: 'Study Assistant' },
  { to: '/progress', icon: 'fa-chart-line', label: 'Progress' },
  { group: 'Account' },
  { to: '/profile', icon: 'fa-user', label: 'Profile' },
  { to: '/settings', icon: 'fa-gear', label: 'Settings' },
  { to: '/about', icon: 'fa-circle-info', label: 'About' },
  { to: '/contact', icon: 'fa-envelope', label: 'Contact' },
];

export default function AppShell({ title, subtitle, children }) {
  const { user, avatarUrl, logout, userKey } = useAuth();
  const { settings, resolvedMode, toggleLightDark } = useTheme();
  const { running: timerRunning, secondsLeft, phase } = useFocus();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const sidebarRef = useRef(null);
  const toggleRef = useRef(null);
  const notifRef = useRef(null);

  const displayName = user?.name || 'Student';
  const initials = displayName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  useEffect(() => {
    setSidebarOpen(false);
    setNotifOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setNotifOpen(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (
        window.innerWidth <= 1020 &&
        sidebarOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target)
      ) {
        setSidebarOpen(false);
      }
      if (notifOpen && notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [sidebarOpen, notifOpen]);

  const notifications = useMemo(() => {
    if (!user || settings.notifications === false) return [];
    const alerts = [];

    const assignments = DB.get(userKey('sd_assignments'), []);
    assignments
      .filter((a) => a.status !== 'Completed')
      .forEach((a) => {
        const d = daysUntil(a.due);
        if (d < 0) {
          alerts.push({
            id: `asg-${a.id}`,
            title: `${a.title} is overdue`,
            sub: `${a.subject} · Assignment`,
            icon: 'fa-triangle-exclamation',
            bg: 'var(--danger-soft)',
            color: 'var(--danger)',
            to: '/assignments',
          });
        } else if (d <= 2) {
          alerts.push({
            id: `asg-${a.id}`,
            title: `${a.title} due ${d === 0 ? 'today' : d === 1 ? 'tomorrow' : `in ${d} days`}`,
            sub: `${a.subject} · Assignment`,
            icon: 'fa-file-pen',
            bg: 'var(--accent-soft)',
            color: 'var(--warning)',
            to: '/assignments',
          });
        }
      });

    const attendance = DB.get(userKey('sd_attendance'), []);
    attendance.forEach((r) => {
      if (!r.total) return;
      const p = pct(r.present, r.total);
      if (p < 75) {
        alerts.push({
          id: `att-${r.subject}`,
          title: `${r.subject} attendance is ${p}% (below 75%)`,
          sub: 'Check safe-skip & recovery plan',
          icon: 'fa-clipboard-check',
          bg: 'var(--danger-soft)',
          color: 'var(--danger)',
          to: '/timetable?tab=attendance',
        });
      }
    });

    const today = todayISO();
    const pendingToday = DB.get(userKey('sd_tasks'), []).filter(
      (t) => t.date === today && !t.completed
    );
    if (pendingToday.length) {
      alerts.push({
        id: 'tasks-today',
        title: `${pendingToday.length} pending task${pendingToday.length > 1 ? 's' : ''} for today`,
        sub: 'Open Daily Planner',
        icon: 'fa-list-check',
        bg: 'var(--accent-soft)',
        color: 'var(--accent)',
        to: '/planner',
      });
    }

    return alerts;
  }, [user, userKey, settings.notifications, location.pathname]);

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    showToast('Logged out. See you soon!', 'success');
    setTimeout(() => navigate('/login'), 700);
  };

  return (
    <div className="app-shell">
      <aside ref={sidebarRef} className={`sidebar${sidebarOpen ? ' open' : ''}`} id="app-sidebar">
        <Link to="/dashboard" className="brand">
          <img src="/assets/edupress/logo-mark.svg" alt="" className="brand-svg" />
          <span>StudyDeck</span>
        </Link>
        <div className="side-links">
          {SIDE_NAV.map((item, idx) => {
            if (item.group) {
              return (
                <div key={`grp-${item.group}-${idx}`} className="sidebar-group-label">
                  {item.group}
                </div>
              );
            }
            const isActive =
              location.pathname === item.to ||
              (item.alsoActive && item.alsoActive.includes(location.pathname));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={isActive ? 'active' : ''}
                onClick={() => setSidebarOpen(false)}
              >
                <i className={`fa-solid ${item.icon}`} />
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="sidebar-bottom">
          <Link to="/profile" className="sidebar-user" onClick={() => setSidebarOpen(false)}>
            <span className="avatar" style={{ width: '30px', height: '30px', fontSize: '0.72rem' }}>
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                />
              ) : (
                initials
              )}
            </span>
            <span className="sidebar-user-meta">
              <strong>{displayName}</strong>
              <span>{user?.course || 'Student'}</span>
            </span>
          </Link>
          <a href="#logout" id="logoutBtn" onClick={handleLogout}>
            <i className="fa-solid fa-right-from-bracket" />
            Logout
          </a>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar" id="app-topbar">
          <div className="topbar-left">
            <button
              ref={toggleRef}
              type="button"
              className="icon-btn sidebar-toggle"
              id="sidebarToggle"
              aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
              onClick={(e) => {
                e.stopPropagation();
                setSidebarOpen((o) => !o);
              }}
            >
              <i className={`fa-solid ${sidebarOpen ? 'fa-xmark' : 'fa-bars'}`} />
            </button>
            <div>
              <h1 style={{ fontSize: '1.15rem', marginBottom: '2px' }}>{title || ''}</h1>
              {subtitle ? (
                <p className="muted" style={{ margin: 0 }}>
                  {subtitle}
                </p>
              ) : null}
            </div>
          </div>

          <div className="topbar-right">
            {timerRunning && location.pathname !== '/focus' ? (
              <Link to="/focus" className="timer-pill" title={PHASE_LABELS[phase]}>
                <span className="pulse-dot" />
                {formatTimerSeconds(secondsLeft)}
              </Link>
            ) : null}

            <button
              type="button"
              className="topbar-search"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search"
            >
              <span className="flex-gap" style={{ gap: '8px' }}>
                <i className="fa-solid fa-magnifying-glass" /> Quick search…
              </span>
              <kbd>Ctrl K</kbd>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleLightDark}
              aria-label={`Switch to ${resolvedMode === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${resolvedMode === 'dark' ? 'light' : 'dark'} mode`}
            >
              <i className={`fa-solid ${resolvedMode === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
            </button>

            <div className="notif-wrap" ref={notifRef}>
              <button
                type="button"
                className="icon-btn"
                aria-label="Notifications"
                onClick={(e) => {
                  e.stopPropagation();
                  setNotifOpen((o) => !o);
                }}
              >
                <i className="fa-solid fa-bell" />
                {notifications.length > 0 ? <span className="dot" /> : null}
              </button>

              {notifOpen ? (
                <div className="notif-popover">
                  <div className="notif-head">
                    <span>Notifications</span>
                    <span className="badge badge-muted">{notifications.length}</span>
                  </div>
                  <div className="notif-list">
                    {settings.notifications === false ? (
                      <div className="empty-state" style={{ padding: '24px 16px' }}>
                        <i className="fa-solid fa-bell-slash" />
                        Notifications are turned off in Settings
                      </div>
                    ) : notifications.length ? (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className="notif-item"
                          onClick={() => {
                            setNotifOpen(false);
                            navigate(n.to);
                          }}
                        >
                          <div
                            className="notif-icon"
                            style={{ background: n.bg, color: n.color }}
                          >
                            <i className={`fa-solid ${n.icon}`} />
                          </div>
                          <div>
                            <h5>{n.title}</h5>
                            <span>{n.sub}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="empty-state" style={{ padding: '24px 16px' }}>
                        <i className="fa-solid fa-circle-check" />
                        You&apos;re all caught up!
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
            </div>

            <Link to="/profile" className="avatar" title={displayName}>
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                />
              ) : (
                initials
              )}
            </Link>
          </div>
        </header>

        <main className="page-content">{children}</main>
        <Footer />
      </div>

      <QuickSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
