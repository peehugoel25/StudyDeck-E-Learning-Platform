import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import AppShell from '../components/AppShell';
import ConfirmModal from '../components/ConfirmModal';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { playSound } from '../utils/sound';
import { DB, SUBJECT_CODES, cryptoId } from '../utils/storage';
import {
  classesCanSkip,
  classesNeededFor75,
  pct,
  statusForAttendance,
} from '../utils/userData';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function TimetableAttendancePage() {
  const { userKey } = useAuth();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = searchParams.get('tab') === 'attendance' ? 'attendance' : 'timetable';

  const [timetable, setTimetable] = useState(() => DB.get(userKey('sd_timetable'), []));
  const [attendance, setAttendance] = useState(() => DB.get(userKey('sd_attendance'), []));

  const [classModalOpen, setClassModalOpen] = useState(false);
  const [editingClassId, setEditingClassId] = useState('');
  const [classForm, setClassForm] = useState({
    day: 'Monday',
    subject: 'Java',
    teacher: '',
    room: '',
    start: '09:00',
    end: '10:00',
  });
  const [deleteClassId, setDeleteClassId] = useState(null);

  const [subjectModalOpen, setSubjectModalOpen] = useState(false);
  const [newSubject, setNewSubject] = useState('Java');
  const [customSubject, setCustomSubject] = useState('');

  const [editAttModal, setEditAttModal] = useState(null);
  const [editAttForm, setEditAttForm] = useState({ present: 0, total: 0 });
  const [deleteAttSubject, setDeleteAttSubject] = useState(null);

  useEffect(() => {
    document.title = 'Timetable & Attendance — StudyDeck';
  }, []);

  useEffect(() => {
    setTimetable(DB.get(userKey('sd_timetable'), []));
    setAttendance(DB.get(userKey('sd_attendance'), []));
  }, [userKey]);

  const setTab = (tab) => {
    setSearchParams({ tab }, { replace: true });
  };

  const openClassModal = (existing = null) => {
    setEditingClassId(existing ? existing.id : '');
    setClassForm({
      day: existing ? existing.day : 'Monday',
      subject: existing ? existing.subject : 'Java',
      teacher: existing ? existing.teacher : '',
      room: existing ? existing.room : '',
      start: existing ? existing.start : '09:00',
      end: existing ? existing.end : '10:00',
    });
    setClassModalOpen(true);
  };

  const handleSaveClass = (e) => {
    e.preventDefault();
    if (classForm.start >= classForm.end) {
      showToast('End time must be after start time', 'error');
      return;
    }
    const entry = {
      id: editingClassId || cryptoId(),
      day: classForm.day,
      subject: classForm.subject.trim() || 'General',
      teacher: classForm.teacher.trim() || 'TBA',
      room: classForm.room.trim() || 'TBA',
      start: classForm.start,
      end: classForm.end,
    };
    let next;
    if (editingClassId) {
      next = timetable.map((c) => (c.id === editingClassId ? entry : c));
      showToast('Class updated', 'success');
    } else {
      next = [...timetable, entry];
      showToast('Class added', 'success');
    }
    DB.set(userKey('sd_timetable'), next);
    setTimetable(next);
    setClassModalOpen(false);
  };

  const confirmDeleteClass = () => {
    if (!deleteClassId) return;
    const next = timetable.filter((c) => c.id !== deleteClassId);
    DB.set(userKey('sd_timetable'), next);
    setTimetable(next);
    setDeleteClassId(null);
    showToast('Class removed', 'success');
  };

  const markAttendance = (subject, type) => {
    const next = attendance.map((row) =>
      row.subject === subject
        ? {
            ...row,
            total: row.total + 1,
            present: type === 'present' ? row.present + 1 : row.present,
          }
        : row
    );
    DB.set(userKey('sd_attendance'), next);
    setAttendance(next);
    playSound('success');
    showToast(`Marked ${type} for ${subject}`, 'success');
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    const chosen = customSubject.trim() || newSubject;
    if (!chosen) return;
    if (attendance.some((r) => r.subject.toLowerCase() === chosen.toLowerCase())) {
      showToast('Subject already tracked', 'error');
      return;
    }
    const next = [...attendance, { subject: chosen, total: 0, present: 0 }];
    DB.set(userKey('sd_attendance'), next);
    setAttendance(next);
    setCustomSubject('');
    setSubjectModalOpen(false);
    showToast('Subject added to attendance tracker', 'success');
  };

  const openEditAttendance = (row) => {
    setEditAttModal(row.subject);
    setEditAttForm({ present: row.present, total: row.total });
  };

  const saveEditAttendance = (e) => {
    e.preventDefault();
    const present = Math.max(0, Number(editAttForm.present) || 0);
    const total = Math.max(present, Number(editAttForm.total) || 0);
    const next = attendance.map((r) =>
      r.subject === editAttModal ? { ...r, present, total } : r
    );
    DB.set(userKey('sd_attendance'), next);
    setAttendance(next);
    setEditAttModal(null);
    showToast('Attendance counts updated', 'success');
  };

  const confirmDeleteAttendance = () => {
    if (!deleteAttSubject) return;
    const next = attendance.filter((r) => r.subject !== deleteAttSubject);
    DB.set(userKey('sd_attendance'), next);
    setAttendance(next);
    setDeleteAttSubject(null);
    showToast('Subject removed from attendance tracker', 'success');
  };

  let totalP = 0;
  let totalT = 0;
  attendance.forEach((r) => {
    totalP += r.present;
    totalT += r.total;
  });
  const overall = pct(totalP, totalT);
  const overallStatus = statusForAttendance(overall);

  return (
    <AppShell
      title="Timetable & Attendance"
      subtitle="Plan your week and keep your attendance on track"
    >
      <div className="page-head">
        <div>
          <h1>Timetable &amp; Attendance</h1>
          <p className="muted">Plan your week and keep your attendance on track — all in one place</p>
        </div>
      </div>

      <div className="tabs">
        <button
          className={`tab-btn${activeTab === 'timetable' ? ' active' : ''}`}
          type="button"
          onClick={() => setTab('timetable')}
        >
          <i className="fa-solid fa-calendar-days" /> Timetable
        </button>
        <button
          className={`tab-btn${activeTab === 'attendance' ? ' active' : ''}`}
          type="button"
          onClick={() => setTab('attendance')}
        >
          <i className="fa-solid fa-clipboard-check" /> Attendance
        </button>
      </div>

      <div className={`tab-panel${activeTab === 'timetable' ? ' active' : ''}`} id="tab-timetable">
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <span className="muted">Manage your classes for each day of the week</span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            id="addClassBtn"
            onClick={() => openClassModal(null)}
          >
            <i className="fa-solid fa-plus" /> Add Class
          </button>
        </div>

        <div className="grid grid-3" id="timetableGrid" style={{ alignItems: 'start' }}>
          {DAYS.map((day) => {
            const classes = timetable
              .filter((c) => c.day === day)
              .sort((a, b) => a.start.localeCompare(b.start));
            return (
              <div key={day} className="card day-col" style={{ marginBottom: 0 }}>
                <div className="flex-between" style={{ marginBottom: '10px' }}>
                  <h3 style={{ fontSize: '1rem', margin: 0 }}>{day}</h3>
                  <span className="badge badge-muted">
                    {classes.length} class{classes.length !== 1 ? 'es' : ''}
                  </span>
                </div>
                {classes.length ? (
                  classes.map((c) => (
                    <div key={c.id} className="list-row">
                      <div className="rowicon">
                        <i className="fa-solid fa-book" />
                      </div>
                      <div className="rowbody">
                        <h4>
                          {c.subject}{' '}
                          <span className={`tag subject-${c.subject}`}>{c.subject}</span>
                        </h4>
                        <span>
                          {c.start} – {c.end} · {c.room} · {c.teacher}
                        </span>
                      </div>
                      <div className="flex-gap">
                        <button
                          type="button"
                          className="btn-icon"
                          title="Edit"
                          onClick={() => openClassModal(c)}
                        >
                          <i className="fa-solid fa-pen" />
                        </button>
                        <button
                          type="button"
                          className="btn-icon"
                          title="Delete"
                          onClick={() => setDeleteClassId(c.id)}
                        >
                          <i className="fa-solid fa-trash" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <i className="fa-solid fa-mug-hot" />
                    No classes scheduled
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'attendance' ? ' active' : ''}`} id="tab-attendance">
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <span className="muted">Stay above 75% — check the safe-skip count per subject</span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setSubjectModalOpen(true)}
          >
            <i className="fa-solid fa-plus" /> Track New Subject
          </button>
        </div>

        <div className="card card-tab" style={{ marginBottom: '22px' }}>
          <div className="flex-between" style={{ marginBottom: '10px' }}>
            <div>
              <span className="stat-label">Overall Attendance</span>
              <div className="flex-gap">
                <span className="stat-value" id="overallPct">
                  {overall}%
                </span>
                <span id="overallStatus" className={`badge ${overallStatus.cls}`}>
                  {overallStatus.label}
                </span>
              </div>
            </div>
          </div>
          <div
            className={`progress ${
              overall >= 85 ? 'fill-safe' : overall >= 75 ? 'fill-warn' : 'fill-critical'
            }`}
          >
            <span id="overallBar" style={{ width: `${overall}%` }} />
          </div>
        </div>

        <div className="card">
          <div className="table-wrap">
            <table className="stack-mobile">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Total</th>
                  <th>Present</th>
                  <th>Absent</th>
                  <th>%</th>
                  <th>Status</th>
                  <th>Insight</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody id="attendanceTable">
                {attendance.map((r) => {
                  const p = pct(r.present, r.total);
                  const st = statusForAttendance(p);
                  const need = classesNeededFor75(r.present, r.total);
                  const skip = classesCanSkip(r.present, r.total);
                  return (
                    <tr key={r.subject}>
                      <td data-label="Subject">
                        <span className={`tag subject-${r.subject}`}>{r.subject}</span>
                      </td>
                      <td data-label="Total">{r.total}</td>
                      <td data-label="Present">{r.present}</td>
                      <td data-label="Absent">{r.total - r.present}</td>
                      <td data-label="Percentage" className="mono">
                        {p}%
                      </td>
                      <td data-label="Status">
                        <span className={`badge ${st.cls}`}>{st.label}</span>
                      </td>
                      <td data-label="Insight">
                        {need > 0 ? (
                          <>
                            Attend <b>{need}</b> more to hit 75%
                          </>
                        ) : (
                          <>
                            Can skip <b>{skip}</b> and stay ≥75%
                          </>
                        )}
                      </td>
                      <td data-label="Actions">
                        <div className="flex-gap" style={{ flexWrap: 'wrap', gap: '6px' }}>
                          <button
                            type="button"
                            className="btn btn-sm att-btn-p"
                            onClick={() => markAttendance(r.subject, 'present')}
                          >
                            Present
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm att-btn-a"
                            onClick={() => markAttendance(r.subject, 'absent')}
                          >
                            Absent
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            title="Edit counts"
                            onClick={() => openEditAttendance(r)}
                          >
                            <i className="fa-solid fa-pen" />
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            title="Remove subject"
                            onClick={() => setDeleteAttSubject(r.subject)}
                          >
                            <i className="fa-solid fa-trash" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal
        isOpen={classModalOpen}
        onClose={() => setClassModalOpen(false)}
        title={editingClassId ? 'Edit Class' : 'Add Class'}
      >
        <form id="classForm" onSubmit={handleSaveClass}>
          <div className="field">
            <label htmlFor="classDay">Day</label>
            <select
              id="classDay"
              value={classForm.day}
              onChange={(e) => setClassForm((p) => ({ ...p, day: e.target.value }))}
            >
              {DAYS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="classSubject">Subject</label>
            <input
              id="classSubject"
              type="text"
              list="subject-options-list"
              placeholder="Choose or type subject name"
              value={classForm.subject}
              onChange={(e) => setClassForm((p) => ({ ...p, subject: e.target.value }))}
            />
            <datalist id="subject-options-list">
              {SUBJECT_CODES.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </div>
          <div className="grid grid-2" style={{ gap: '14px' }}>
            <div className="field">
              <label htmlFor="classTeacher">Teacher</label>
              <input
                type="text"
                id="classTeacher"
                placeholder="Prof. Rao"
                value={classForm.teacher}
                onChange={(e) => setClassForm((p) => ({ ...p, teacher: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="classRoom">Room</label>
              <input
                type="text"
                id="classRoom"
                placeholder="CS-101"
                value={classForm.room}
                onChange={(e) => setClassForm((p) => ({ ...p, room: e.target.value }))}
              />
            </div>
          </div>
          <div className="grid grid-2" style={{ gap: '14px' }}>
            <div className="field">
              <label htmlFor="classStart">Start Time</label>
              <input
                type="time"
                id="classStart"
                value={classForm.start}
                onChange={(e) => setClassForm((p) => ({ ...p, start: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="classEnd">End Time</label>
              <input
                type="time"
                id="classEnd"
                value={classForm.end}
                onChange={(e) => setClassForm((p) => ({ ...p, end: e.target.value }))}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Save Class
          </button>
        </form>
      </Modal>

      <Modal
        isOpen={subjectModalOpen}
        onClose={() => setSubjectModalOpen(false)}
        title="Track New Subject"
      >
        <form id="addSubjectForm" onSubmit={handleAddSubject}>
          <div className="field">
            <label htmlFor="newSubjectSelect">Choose Subject</label>
            <select
              id="newSubjectSelect"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
            >
              {SUBJECT_CODES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="customSubjectInput">Or enter a custom subject (optional)</label>
            <input
              id="customSubjectInput"
              type="text"
              placeholder="e.g. Compiler Design"
              value={customSubject}
              onChange={(e) => setCustomSubject(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Add to Tracker
          </button>
        </form>
      </Modal>

      <Modal
        isOpen={!!editAttModal}
        onClose={() => setEditAttModal(null)}
        title={`Edit ${editAttModal || ''} Attendance`}
        maxWidth="380px"
      >
        <form onSubmit={saveEditAttendance}>
          <div className="grid grid-2" style={{ gap: '14px' }}>
            <div className="field">
              <label htmlFor="editPresent">Present Classes</label>
              <input
                id="editPresent"
                type="number"
                min="0"
                value={editAttForm.present}
                onChange={(e) => setEditAttForm((p) => ({ ...p, present: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="editTotal">Total Classes</label>
              <input
                id="editTotal"
                type="number"
                min="0"
                value={editAttForm.total}
                onChange={(e) => setEditAttForm((p) => ({ ...p, total: e.target.value }))}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Update Counts
          </button>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={!!deleteClassId}
        onClose={() => setDeleteClassId(null)}
        onConfirm={confirmDeleteClass}
        title="Remove Class"
        message="Remove this class from your weekly timetable?"
        confirmLabel="Remove"
      />

      <ConfirmModal
        isOpen={!!deleteAttSubject}
        onClose={() => setDeleteAttSubject(null)}
        onConfirm={confirmDeleteAttendance}
        title="Remove Subject"
        message={`Remove ${deleteAttSubject || ''} from your attendance tracker?`}
        confirmLabel="Remove"
      />
    </AppShell>
  );
}
