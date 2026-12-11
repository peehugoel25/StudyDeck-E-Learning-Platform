import { useEffect, useState } from 'react';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { computeOverallProgress, getProgress } from '../utils/userData';

export default function ProfilePage() {
  const { user, avatarUrl, updateProfile, updateAvatar } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    studentId: user?.studentId || '',
    email: user?.email || '',
    college: user?.college || '',
    course: user?.course || 'B.Tech CSE',
    semester: user?.semester || '1',
  });

  useEffect(() => {
    document.title = 'Profile — StudyDeck';
  }, []);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        studentId: user.studentId || '',
        email: user.email || '',
        college: user.college || '',
        course: user.course || 'B.Tech CSE',
        semester: user.semester || '1',
      });
    }
  }, [user]);

  const initials = (user?.name || 'S')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const prog = getProgress(user?.id);
  const overall = computeOverallProgress(prog);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name: form.name.trim() || user.name,
      email: form.email.trim() || user.email,
      college: form.college.trim() || user.college,
      course: form.course || user.course,
      semester: form.semester || user.semester,
    });
    showToast('Profile updated successfully', 'success');
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateAvatar(reader.result);
      showToast('Profile picture updated', 'success');
    };
    reader.readAsDataURL(file);
  };

  return (
    <AppShell title="Profile" subtitle="Manage your personal information">
      <div className="page-head">
        <div>
          <h1>Profile</h1>
          <p className="muted">Manage your personal information</p>
        </div>
      </div>

      <div className="grid grid-60-40" style={{ alignItems: 'start' }}>
        <div className="card card-tab">
          <h3 className="section-title" style={{ marginBottom: '16px' }}>
            Edit Information
          </h3>
          <form id="profileForm" onSubmit={handleSubmit}>
            <div className="grid grid-2" style={{ gap: '14px' }}>
              <div className="field">
                <label htmlFor="editName">Full Name</label>
                <input
                  type="text"
                  id="editName"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="editStudentId">Student ID</label>
                <input type="text" id="editStudentId" value={form.studentId} disabled />
              </div>
            </div>
            <div className="field">
              <label htmlFor="editEmail">Email</label>
              <input
                type="email"
                id="editEmail"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="editCollege">College / University</label>
              <input
                type="text"
                id="editCollege"
                value={form.college}
                onChange={(e) => setForm((p) => ({ ...p, college: e.target.value }))}
              />
            </div>
            <div className="grid grid-2" style={{ gap: '14px' }}>
              <div className="field">
                <label htmlFor="editCourse">Course</label>
                <select
                  id="editCourse"
                  value={form.course}
                  onChange={(e) => setForm((p) => ({ ...p, course: e.target.value }))}
                >
                  <option>B.Tech CSE</option>
                  <option>B.Tech IT</option>
                  <option>BCA</option>
                  <option>MCA</option>
                  <option>B.Sc CS</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="editSemester">Semester</label>
                <select
                  id="editSemester"
                  value={form.semester}
                  onChange={(e) => setForm((p) => ({ ...p, semester: e.target.value }))}
                >
                  {['1', '2', '3', '4', '5', '6', '7', '8'].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </form>
        </div>

        <div className="card card-tab text-center">
          <div
            className="avatar"
            id="profileAvatar"
            style={{
              width: '96px',
              height: '96px',
              fontSize: '1.8rem',
              margin: '0 auto 16px',
              position: 'relative',
            }}
          >
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={user?.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
              />
            ) : (
              initials
            )}
          </div>
          <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
            Change Photo
            <input
              type="file"
              id="avatarInput"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleAvatarChange}
            />
          </label>
          <h3 style={{ marginTop: '16px' }} id="profileName">
            {user?.name || 'Student Name'}
          </h3>
          <p className="muted" id="profileMeta">
            {user?.studentId} · {user?.course}, Semester {user?.semester}
          </p>
          <hr className="divider" />
          <div className="grid grid-3">
            <div className="stat-card" style={{ alignItems: 'center' }}>
              <span className="stat-label">Progress</span>
              <span className="stat-value" id="profileStatProgress" style={{ fontSize: '1.2rem' }}>
                {overall}%
              </span>
            </div>
            <div className="stat-card" style={{ alignItems: 'center' }}>
              <span className="stat-label">Hours</span>
              <span className="stat-value" id="profileStatHours" style={{ fontSize: '1.2rem' }}>
                {Math.round(prog.studyHours || 0)}
              </span>
            </div>
            <div className="stat-card" style={{ alignItems: 'center' }}>
              <span className="stat-label">Streak</span>
              <span className="stat-value" id="profileStatStreak" style={{ fontSize: '1.2rem' }}>
                {prog.streak || 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
