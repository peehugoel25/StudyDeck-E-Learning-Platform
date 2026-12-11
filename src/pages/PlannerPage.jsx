import { useEffect, useState } from 'react';
import AppShell from '../components/AppShell';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { DB, cryptoId, formatDate, todayISO } from '../utils/storage';

const CAT_ICON = {
  Study: 'fa-book-open',
  Assignment: 'fa-file-pen',
  Personal: 'fa-user',
  Exam: 'fa-pen-nib',
  College: 'fa-building-columns',
  Other: 'fa-ellipsis',
};

export default function PlannerPage() {
  const { userKey } = useAuth();
  const { showToast } = useToast();

  const [tasks, setTasks] = useState(() => DB.get(userKey('sd_tasks'), []));
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState({
    title: '',
    category: 'Study',
    priority: 'Medium',
    date: todayISO(),
    time: '',
  });

  useEffect(() => {
    document.title = 'Planner — StudyDeck';
  }, []);

  useEffect(() => {
    setTasks(DB.get(userKey('sd_tasks'), []));
  }, [userKey]);

  const persist = (next) => {
    DB.set(userKey('sd_tasks'), next);
    setTasks(next);
  };

  const today = todayISO();
  const todays = tasks.filter((t) => t.date === today);
  const upcoming = tasks.filter((t) => t.date > today).sort((a, b) => a.date.localeCompare(b.date));
  const completed = tasks.filter((t) => t.completed);

  const doneCount = todays.filter((t) => t.completed).length;
  const progressPct = todays.length ? (doneCount / todays.length) * 100 : 0;

  const toggleTask = (id) => {
    persist(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id) => {
    persist(tasks.filter((t) => t.id !== id));
    showToast('Task removed', 'success');
  };

  const openTaskModal = (existing = null) => {
    setEditingId(existing ? existing.id : '');
    setForm({
      title: existing ? existing.title : '',
      category: existing ? existing.category : 'Study',
      priority: existing ? existing.priority : 'Medium',
      date: existing ? existing.date : todayISO(),
      time: existing ? existing.time : '',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      showToast('Task title is required', 'error');
      return;
    }
    const existing = editingId ? tasks.find((t) => t.id === editingId) : null;
    const entry = {
      id: editingId || cryptoId(),
      title,
      category: form.category,
      priority: form.priority,
      date: form.date || todayISO(),
      time: form.time,
      completed: existing ? existing.completed : false,
    };

    if (editingId) {
      persist(tasks.map((t) => (t.id === editingId ? entry : t)));
      showToast('Task updated', 'success');
    } else {
      persist([...tasks, entry]);
      showToast('Task added', 'success');
    }
    setModalOpen(false);
  };

  const renderTaskRow = (t) => (
    <div key={t.id} className="list-row">
      <button
        type="button"
        className="btn-icon"
        style={{ borderRadius: '50%' }}
        onClick={() => toggleTask(t.id)}
        title="Toggle complete"
      >
        <i
          className={`fa-solid ${t.completed ? 'fa-circle-check' : 'fa-circle'}`}
          style={{ color: t.completed ? 'var(--success)' : 'var(--text-muted)' }}
        />
      </button>
      <div className="rowicon">
        <i className={`fa-solid ${CAT_ICON[t.category] || 'fa-ellipsis'}`} />
      </div>
      <div className="rowbody">
        <h4
          style={
            t.completed ? { textDecoration: 'line-through', color: 'var(--text-muted)' } : undefined
          }
        >
          {t.title}
        </h4>
        <span>
          {t.category} · {formatDate(t.date)}
          {t.time ? ` · ${t.time}` : ''}
        </span>
      </div>
      <span
        className={`badge ${
          t.priority === 'High'
            ? 'badge-critical'
            : t.priority === 'Medium'
              ? 'badge-warn'
              : 'badge-muted'
        }`}
      >
        {t.priority}
      </span>
      <button type="button" className="btn-icon" onClick={() => openTaskModal(t)} title="Edit">
        <i className="fa-solid fa-pen" />
      </button>
      <button type="button" className="btn-icon" onClick={() => deleteTask(t.id)} title="Delete">
        <i className="fa-solid fa-trash" />
      </button>
    </div>
  );

  return (
    <AppShell title="Daily Planner" subtitle="Plan today, stay on top of tomorrow">
      <div className="page-head">
        <div>
          <h1>Daily Planner</h1>
          <p className="muted" id="progressText">
            {doneCount} of {todays.length} today&apos;s tasks completed
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          id="addTaskBtn"
          onClick={() => openTaskModal(null)}
        >
          <i className="fa-solid fa-plus" /> Add Task
        </button>
      </div>

      <div className="progress" style={{ marginBottom: '26px' }}>
        <span id="plannerProgress" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="grid grid-3" style={{ alignItems: 'start' }}>
        <div className="card card-tab">
          <h3 className="section-title" style={{ marginBottom: '12px' }}>
            Today
          </h3>
          <div id="todayTasks">
            {todays.length ? (
              todays.map(renderTaskRow)
            ) : (
              <div className="empty-state">
                <i className="fa-solid fa-mug-hot" />
                Nothing planned for today yet
              </div>
            )}
          </div>
        </div>

        <div className="card card-tab">
          <h3 className="section-title" style={{ marginBottom: '12px' }}>
            Upcoming
          </h3>
          <div id="upcomingTasks">
            {upcoming.length ? (
              upcoming.map(renderTaskRow)
            ) : (
              <div className="empty-state">
                <i className="fa-solid fa-calendar" />
                No upcoming tasks
              </div>
            )}
          </div>
        </div>

        <div className="card card-tab">
          <h3 className="section-title" style={{ marginBottom: '12px' }}>
            Completed
          </h3>
          <div id="completedTasks">
            {completed.length ? (
              completed.map(renderTaskRow)
            ) : (
              <div className="empty-state">
                <i className="fa-solid fa-square-check" />
                Nothing completed yet
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Task' : 'Add Task'}
      >
        <form id="taskForm" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="taskTitle">Task Title</label>
            <input
              type="text"
              id="taskTitle"
              placeholder="Revise chapter 5"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            />
          </div>
          <div className="grid grid-2" style={{ gap: '14px' }}>
            <div className="field">
              <label htmlFor="taskCategory">Category</label>
              <select
                id="taskCategory"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              >
                <option>Study</option>
                <option>Assignment</option>
                <option>Personal</option>
                <option>Exam</option>
                <option>College</option>
                <option>Other</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="taskPriority">Priority</label>
              <select
                id="taskPriority"
                value={form.priority}
                onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>
          <div className="grid grid-2" style={{ gap: '14px' }}>
            <div className="field">
              <label htmlFor="taskDate">Date</label>
              <input
                type="date"
                id="taskDate"
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="taskTime">Time</label>
              <input
                type="time"
                id="taskTime"
                value={form.time}
                onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Save Task
          </button>
        </form>
      </Modal>
    </AppShell>
  );
}
