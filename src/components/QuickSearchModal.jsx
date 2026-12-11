import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LEARNING_CONTENT, LEARNING_SUBJECTS } from '../data/contentData';
import { DB, formatDate } from '../utils/storage';

const QUICK_PAGES = [
  { title: 'Dashboard', sub: 'Daily overview', icon: 'fa-house', to: '/dashboard' },
  { title: 'Timetable & Attendance', sub: 'Weekly schedule and attendance tracker', icon: 'fa-calendar-days', to: '/timetable' },
  { title: 'Attendance Tracker', sub: 'Safe-skip insights', icon: 'fa-clipboard-check', to: '/timetable?tab=attendance' },
  { title: 'Daily Planner', sub: 'Tasks and priorities', icon: 'fa-list-check', to: '/planner' },
  { title: 'Focus Timer', sub: 'Pomodoro sprints', icon: 'fa-stopwatch', to: '/focus' },
  { title: 'Assignments', sub: 'Deadlines & status', icon: 'fa-file-pen', to: '/assignments' },
  { title: 'Learning Catalog', sub: 'All 19 CS subjects', icon: 'fa-graduation-cap', to: '/learning' },
  { title: 'AI Study Assistant', sub: 'Ask questions or generate flashcards', icon: 'fa-robot', to: '/ai-assistant' },
  { title: 'Progress', sub: 'Analytics and streak', icon: 'fa-chart-line', to: '/progress' },
  { title: 'Settings', sub: 'Themes, compact mode, backups', icon: 'fa-gear', to: '/settings' },
];

export default function QuickSearchModal({ isOpen, onClose }) {
  const { userKey } = useAuth();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    if (!isOpen) return [];
    const q = query.trim().toLowerCase();

    if (!q) {
      return [
        ...QUICK_PAGES.slice(0, 6),
        ...LEARNING_SUBJECTS.slice(0, 4).map((s) => ({
          title: s.name,
          sub: `Subject · ${s.cat}`,
          icon: s.icon.replace('fa-brands ', ''),
          faPrefix: s.icon.includes('fa-brands') ? 'fa-brands' : 'fa-solid',
          to: `/subject?subject=${s.code}`,
        })),
      ];
    }

    const items = [];

    QUICK_PAGES.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q)) {
        items.push(p);
      }
    });

    LEARNING_SUBJECTS.forEach((s) => {
      if (
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.cat.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q)
      ) {
        items.push({
          title: s.name,
          sub: `Subject · ${s.cat}`,
          icon: s.icon.replace('fa-brands ', ''),
          faPrefix: s.icon.includes('fa-brands') ? 'fa-brands' : 'fa-solid',
          to: `/subject?subject=${s.code}`,
        });
      }

      const content = LEARNING_CONTENT[s.code];
      if (content) {
        (content.lectureNotes || []).forEach((ch) => {
          if (
            ch.ch.toLowerCase().includes(q) ||
            ch.points.some((pt) => pt.toLowerCase().includes(q))
          ) {
            items.push({
              title: `${s.code}: ${ch.ch}`,
              sub: 'Lecture Notes',
              icon: 'fa-book-open',
              to: `/subject?subject=${s.code}&tab=notes`,
            });
          }
        });
        (content.flashcards || []).forEach((fc) => {
          if (fc.q.toLowerCase().includes(q) || fc.a.toLowerCase().includes(q)) {
            items.push({
              title: fc.q,
              sub: `${s.code} · Flashcard`,
              icon: 'fa-layer-group',
              to: `/subject?subject=${s.code}&tab=flashcards`,
            });
          }
        });
      }
    });

    const personalNotes = DB.get(userKey('sd_notes'), []);
    personalNotes.forEach((n) => {
      if (
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        (n.tags || []).some((t) => t.toLowerCase().includes(q))
      ) {
        items.push({
          title: n.title,
          sub: `${n.subject} · My Note`,
          icon: 'fa-note-sticky',
          to: `/subject?subject=${n.subject}&tab=mynotes`,
        });
      }
    });

    const assignments = DB.get(userKey('sd_assignments'), []);
    assignments.forEach((a) => {
      if (
        a.title.toLowerCase().includes(q) ||
        a.subject.toLowerCase().includes(q) ||
        (a.description || '').toLowerCase().includes(q)
      ) {
        items.push({
          title: a.title,
          sub: `Assignment · ${a.subject} · Due ${formatDate(a.due)}`,
          icon: 'fa-file-pen',
          to: '/assignments',
        });
      }
    });

    const tasks = DB.get(userKey('sd_tasks'), []);
    tasks.forEach((t) => {
      if (t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)) {
        items.push({
          title: t.title,
          sub: `Planner · ${t.category}${t.completed ? ' · Completed' : ''}`,
          icon: 'fa-list-check',
          to: '/planner',
        });
      }
    });

    return items.slice(0, 14);
  }, [isOpen, query, userKey]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [results.length, query]);

  if (!isOpen) return null;

  const choose = (item) => {
    if (!item) return;
    onClose();
    navigate(item.to);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      choose(results[selectedIndex]);
    }
  };

  return (
    <div
      className="cmd-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="cmd-box" role="dialog" aria-label="Quick search">
        <div className="cmd-input-row">
          <i className="fa-solid fa-magnifying-glass" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search subjects, notes, flashcards, tasks, assignments…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close search"
          >
            &times;
          </button>
        </div>

        <div className="cmd-results">
          {results.length ? (
            results.map((item, idx) => (
              <button
                key={`${item.to}-${item.title}-${idx}`}
                type="button"
                className={`cmd-item${idx === selectedIndex ? ' selected' : ''}`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => choose(item)}
              >
                <div className="cmd-icon">
                  <i className={`${item.faPrefix || 'fa-solid'} ${item.icon}`} />
                </div>
                <div className="cmd-meta">
                  <div className="cmd-title">{item.title}</div>
                  <div className="cmd-sub">{item.sub}</div>
                </div>
              </button>
            ))
          ) : (
            <div className="empty-state" style={{ padding: '28px 16px' }}>
              <i className="fa-solid fa-magnifying-glass" />
              No matches for &quot;{query}&quot;
            </div>
          )}
        </div>

        <div className="cmd-foot">
          <span>↑↓ to navigate · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
