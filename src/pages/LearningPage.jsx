import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { LEARNING_CATEGORIES, LEARNING_SUBJECTS } from '../data/contentData';
import { getProgress } from '../utils/userData';

export default function LearningPage() {
  const { user } = useAuth();
  const prog = getProgress(user?.id);

  useEffect(() => {
    document.title = 'Learning — StudyDeck';
  }, []);

  return (
    <AppShell
      title="Learning"
      subtitle="Lecture notes, videos, quizzes and more — organized by subject"
    >
      <div className="page-head">
        <div>
          <h1>Learning</h1>
          <p className="muted">Lecture notes, videos, quizzes and more — organized by subject</p>
        </div>
      </div>

      <div id="subjectGrid">
        {LEARNING_CATEGORIES.map((cat) => {
          const subjects = LEARNING_SUBJECTS.filter((s) => s.cat === cat);
          return (
            <div key={cat} style={{ marginBottom: '30px' }}>
              <h2 style={{ fontSize: '1.15rem', marginBottom: '14px' }}>{cat}</h2>
              <div className="grid grid-3" style={{ alignItems: 'stretch' }}>
                {subjects.map((s) => {
                  const p = (prog.subjects[s.code] && prog.subjects[s.code].progress) || 0;
                  const iconClass = s.icon.includes('fa-brands') ? s.icon : `fa-solid ${s.icon}`;
                  return (
                    <div
                      key={s.code}
                      className="card"
                      style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                    >
                      <div className="flex-between">
                        <div className="feature-icon">
                          <i className={iconClass} />
                        </div>
                        <span className={`badge ${s.catClass}`}>{s.cat}</span>
                      </div>
                      <h3 style={{ fontSize: '1.02rem', marginBottom: '2px' }}>{s.name}</h3>
                      <p style={{ fontSize: '.86rem', flex: 1 }}>{s.desc}</p>
                      <div>
                        <div
                          className="flex-between"
                          style={{ fontSize: '.78rem', marginBottom: '5px' }}
                        >
                          <span className="muted">Progress</span>
                          <span className="mono">{p}%</span>
                        </div>
                        <div className="progress thin">
                          <span style={{ width: `${p}%` }} />
                        </div>
                      </div>
                      <Link
                        to={`/subject?subject=${s.code}`}
                        className="btn btn-primary btn-block btn-sm"
                      >
                        Open Subject
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
