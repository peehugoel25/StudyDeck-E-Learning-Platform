import { useEffect, useState } from 'react';
import AppShell from '../components/AppShell';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { DB, SUBJECT_CODES, cryptoId, daysUntil, formatDate, todayISO } from '../utils/storage';

function deadlineTag(dueISO, status) {
  if (status === 'Completed') return { text: 'Completed', tone: 'safe' };
  const d = daysUntil(dueISO);
  if (d < 0) return { text: 'Overdue', tone: 'critical' };
  if (d === 0) return { text: 'Due Today', tone: 'critical' };
  if (d === 1) return { text: 'Due Tomorrow', tone: 'critical' };
  if (d <= 3) return { text: `Due in ${d} Days`, tone: 'warn' };
  return { text: `Due in ${d} Days`, tone: 'safe' };
}

export default function AssignmentsPage() {
  const { userKey } = useAuth();
  const { showToast } = useToast();

  const [assignments, setAssignments] = useState(() => DB.get(userKey('sd_assignments'), []));
  const [filters, setFilters] = useState({ subject: 'all', status: 'all', priority: 'all' });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState({
    title: '',
    subject: 'Java',
    description: '',
    due: todayISO(),
    priority: 'Medium',
    status: 'Not Started',
  });

  useEffect(() => {
    document.title = 'Assignments — StudyDeck';
  }, []);

  useEffect(() => {
    setAssignments(DB.get(userKey('sd_assignments'), []));
  }, [userKey]);

  const persist = (next) => {
    DB.set(userKey('sd_assignments'), next);
    setAssignments(next);
  };

  const openModal = (existing = null) => {
    setEditingId(existing ? existing.id : '');
    setForm({
      title: existing ? existing.title : '',
      subject: existing ? existing.subject : 'Java',
      description: existing ? existing.description : '',
      due: existing ? existing.due : todayISO(),
      priority: existing ? existing.priority : 'Medium',
      status: existing ? existing.status : 'Not Started',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      showToast('Title is required', 'error');
      return;
    }
    const entry = {
      id: editingId || cryptoId(),
      title,
      subject: form.subject,
      description: form.description.trim(),
      due: form.due || todayISO(),
      priority: form.priority,
      status: form.status,
    };
    if (editingId) {
      persist(assignments.map((a) => (a.id === editingId ? entry : a)));
      showToast('Assignment updated', 'success');
    } else {
      persist([...assignments, entry]);
      showToast('Assignment added', 'success');
    }
    setModalOpen(false);
  };

  const changeStatus = (id, status) => {
    persist(assignments.map((a) => (a.id === id ? { ...a, status } : a)));
    showToast('Status updated', 'success');
  };

  const deleteAssignment = (id) => {
    persist(assignments.filter((a) => a.id !== id));
    showToast('Assignment deleted', 'success');
  };

  const upcomingCount = assignments.filter(
    (a) => a.status !== 'Completed' && daysUntil(a.due) >= 0
  ).length;
  const overdueCount = assignments.filter(
    (a) => a.status !== 'Completed' && daysUntil(a.due) < 0
  ).length;
  const completedCount = assignments.filter((a) => a.status === 'Completed').length;

  const filtered = assignments
    .filter(
      (a) =>
        (filters.subject === 'all' || a.subject === filters.subject) &&
        (filters.status === 'all' || a.status === filters.status) &&
        (filters.priority === 'all' || a.priority === filters.priority)
    )
    .sort((a, b) => a.due.localeCompare(b.due));

  return (
    <AppShell title="Assignments" subtitle="Never miss a deadline again">
      <div className="page-head">
        <div>
          <h1>Assignments</h1>
          <p className="muted">Track deadlines before they track you</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          id="addAssignmentBtn"
          onClick={() => openModal(null)}
        >
          <i className="fa-solid fa-plus" /> Add Assignment
        </button>
      </div>

      <div className="grid grid-3" style={{ marginBottom: '22px' }}>
        <div className="card stat-card">
          <span className="stat-label">Upcoming</span>
          <span className="stat-value" id="statUpcoming">
            {upcomingCount}
          </span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Overdue</span>
          <span className="stat-value" id="statOverdue">
            {overdueCount}
          </span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Completed</span>
          <span className="stat-value" id="statCompleted">
            {completedCount}
          </span>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '22px' }}>
        <div className="grid grid-3" style={{ gap: '14px' }}>
          <div className="field" style={{ margin: 0 }}>
            <label>Filter by Subject</label>
            <select
              value={filters.subject}
              onChange={(e) => setFilters((f) => ({ ...f, subject: e.target.value }))}
            >
              <option value="all">All Subjects</option>
              {SUBJECT_CODES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="field" style={{ margin: 0 }}>
            <label>Filter by Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
            >
              <option value="all">All Statuses</option>
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
          <div className="field" style={{ margin: 0 }}>
            <label>Filter by Priority</label>
            <select
              value={filters.priority}
              onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value }))}
            >
              <option value="all">All Priorities</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
        </div>
      </div>

      <div id="assignmentsList">
        {filtered.length ? (
          filtered.map((a) => {
            const dl = deadlineTag(a.due, a.status);
            return (
              <div key={a.id} className="card" style={{ marginBottom: '14px' }}>
                <div className="flex-between" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <div className="flex-gap" style={{ marginBottom: '6px' }}>
                      <span className={`tag subject-${a.subject}`}>{a.subject}</span>
                      <span
                        className={`badge ${
                          a.priority === 'High'
                            ? 'badge-critical'
                            : a.priority === 'Medium'
                              ? 'badge-warn'
                              : 'badge-muted'
                        }`}
                      >
                        {a.priority} priority
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.02rem', marginBottom: '6px' }}>{a.title}</h3>
                    <p style={{ marginBottom: '8px' }}>{a.description || ''}</p>
                    <span className="muted flex-gap" style={{ gap: '6px' }}>
                      <span className={`status-dot ${dl.tone}`} />
                      {dl.text} · Due {formatDate(a.due)}
                    </span>
                  </div>
                  <div
                    style={{
                      textAlign: 'right',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      alignItems: 'flex-end',
                    }}
                  >
                    <select
                      value={a.status}
                      onChange={(e) => changeStatus(a.id, e.target.value)}
                      className="mono"
                      style={{ width: 'auto', padding: '8px 10px', fontSize: '.8rem' }}
                    >
                      <option>Not Started</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                    <div className="flex-gap">
                      <button
                        type="button"
                        className="btn-icon"
                        onClick={() => openModal(a)}
                        title="Edit"
                      >
                        <i className="fa-solid fa-pen" />
                      </button>
                      <button
                        type="button"
                        className="btn-icon"
                        onClick={() => deleteAssignment(a.id)}
                        title="Delete"
                      >
                        <i className="fa-solid fa-trash" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="empty-state">
            <i className="fa-solid fa-file-circle-check" />
            No assignments match these filters
          </div>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Assignment' : 'Add Assignment'}
      >
        <form id="assignmentForm" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="asgTitle">Title</label>
            <input
              type="text"
              id="asgTitle"
              placeholder="Binary Tree Report"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            />
          </div>
          <div className="field">
            <label htmlFor="asgSubject">Subject</label>
            <select
              id="asgSubject"
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
            >
              {SUBJECT_CODES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="asgDescription">Description</label>
            <textarea
              id="asgDescription"
              placeholder="Brief description..."
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>
          <div className="grid grid-2" style={{ gap: '14px' }}>
            <div className="field">
              <label htmlFor="asgDue">Due Date</label>
              <input
                type="date"
                id="asgDue"
                value={form.due}
                onChange={(e) => setForm((p) => ({ ...p, due: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="asgPriority">Priority</label>
              <select
                id="asgPriority"
                value={form.priority}
                onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="asgStatus">Status</label>
            <select
              id="asgStatus"
              value={form.status}
              onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
            >
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Save Assignment
          </button>
        </form>
      </Modal>
    </AppShell>
  );
}
