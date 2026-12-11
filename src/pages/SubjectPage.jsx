import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AppShell from '../components/AppShell';
import ConfirmModal from '../components/ConfirmModal';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  LEARNING_CONTENT,
  LEARNING_SUBJECTS,
  VERIFIED_VIDEO_IDS,
} from '../data/contentData';
import { QUIZ_BANK } from '../data/quizBank';
import { DB, cryptoId, wait } from '../utils/storage';
import { getProgress, saveProgress } from '../utils/userData';

const SUBJECT_TABS = [
  { id: 'notes', label: 'Lecture Notes' },
  { id: 'mynotes', label: 'My Notes' },
  { id: 'videos', label: 'Video Lectures' },
  { id: 'points', label: 'Important Points' },
  { id: 'revision', label: 'Revision' },
  { id: 'assignments', label: 'Assignments' },
  { id: 'questions', label: 'Questions' },
  { id: 'formulas', label: 'Formulas' },
  { id: 'cheatsheet', label: 'Cheatsheet' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'exam', label: 'Exam Prep' },
];

export default function SubjectPage() {
  const { user, userKey } = useAuth();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const code = searchParams.get('subject') || 'Java';
  const subj = LEARNING_SUBJECTS.find((s) => s.code === code) || LEARNING_SUBJECTS[0];
  const content = LEARNING_CONTENT[subj.code];
  const iconClass = subj.icon.includes('fa-brands') ? subj.icon : `fa-solid ${subj.icon}`;

  const requestedTab = searchParams.get('tab');
  const validTab = SUBJECT_TABS.some((t) => t.id === requestedTab) ? requestedTab : 'notes';
  const [activeTab, setActiveTab] = useState(validTab);
  const [openChapters, setOpenChapters] = useState({ 0: true });
  const [flippedCards, setFlippedCards] = useState({});
  const [watchedVideos, setWatchedVideos] = useState({});
  const [progressPct, setProgressPct] = useState(() => {
    const prog = getProgress(user?.id);
    return (prog.subjects[subj.code] && prog.subjects[subj.code].progress) || 0;
  });

  // Personal notes state
  const [allNotes, setAllNotes] = useState(() => DB.get(userKey('sd_notes'), []));
  const [noteQuery, setNoteQuery] = useState('');
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState('');
  const [noteForm, setNoteForm] = useState({ title: '', tags: '', body: '', pinned: false });
  const [deleteNoteId, setDeleteNoteId] = useState(null);

  // Video modal state
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [videoLoading, setVideoLoading] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState('');

  useEffect(() => {
    document.title = `${subj.name} — StudyDeck`;
    setOpenChapters({ 0: true });
    setFlippedCards({});
    setWatchedVideos({});
    const prog = getProgress(user?.id);
    setProgressPct((prog.subjects[subj.code] && prog.subjects[subj.code].progress) || 0);
  }, [subj.code, subj.name, user?.id]);

  useEffect(() => {
    setActiveTab(validTab);
  }, [validTab]);

  useEffect(() => {
    setAllNotes(DB.get(userKey('sd_notes'), []));
  }, [userKey]);

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ subject: subj.code, tab: tabId }, { replace: true });
  };

  const markLessonProgress = () => {
    if (!user) return;
    const prog = getProgress(user.id);
    if (!prog.subjects[subj.code]) {
      prog.subjects[subj.code] = { progress: 0, lessons: 0, quizzes: 0 };
    }
    prog.subjects[subj.code].lessons += 1;
    prog.subjects[subj.code].progress = Math.min(100, prog.subjects[subj.code].progress + 4);
    prog.studyHours = (prog.studyHours || 0) + 0.3;
    saveProgress(user.id, prog);
    setProgressPct(prog.subjects[subj.code].progress);
  };

  const openVideoModal = async (index) => {
    const videoId = VERIFIED_VIDEO_IDS[subj.code];
    if (!videoId) return;
    setActiveVideoId('');
    setVideoLoading(true);
    setVideoModalOpen(true);

    await wait(500);

    setVideoLoading(false);
    setActiveVideoId(videoId);
    markLessonProgress();
    showToast('Nice! Lesson marked as watched.', 'success');
    setWatchedVideos((prev) => ({ ...prev, [index]: true }));
  };

  const closeVideoModal = () => {
    setVideoModalOpen(false);
    setVideoLoading(false);
    setActiveVideoId('');
  };

  const watchOnYouTube = (index, query) => {
    window.open('https://www.youtube.com/results?search_query=' + query, '_blank', 'noopener');
    markLessonProgress();
    showToast('Opened on YouTube — lesson marked as watched.', 'success');
    setWatchedVideos((prev) => ({ ...prev, [index]: true }));
  };

  const persistNotes = (next) => {
    DB.set(userKey('sd_notes'), next);
    setAllNotes(next);
  };

  const openNoteModal = (existing = null) => {
    setEditingNoteId(existing ? existing.id : '');
    setNoteForm({
      title: existing ? existing.title : '',
      tags: existing ? (existing.tags || []).join(', ') : '',
      body: existing ? existing.body : '',
      pinned: existing ? !!existing.pinned : false,
    });
    setNoteModalOpen(true);
  };

  const saveNote = (e) => {
    e.preventDefault();
    if (!noteForm.title.trim() || !noteForm.body.trim()) {
      showToast('Note title and content are required', 'error');
      return;
    }
    const tags = noteForm.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const entry = {
      id: editingNoteId || cryptoId(),
      subject: subj.code,
      title: noteForm.title.trim(),
      body: noteForm.body.trim(),
      tags,
      pinned: noteForm.pinned,
      updatedAt: new Date().toISOString(),
    };

    if (editingNoteId) {
      persistNotes(allNotes.map((n) => (n.id === editingNoteId ? entry : n)));
      showToast('Note updated', 'success');
    } else {
      persistNotes([entry, ...allNotes]);
      showToast('Note saved', 'success');
    }
    setNoteModalOpen(false);
  };

  const togglePinNote = (id) => {
    persistNotes(allNotes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)));
  };

  const confirmDeleteNote = () => {
    if (!deleteNoteId) return;
    persistNotes(allNotes.filter((n) => n.id !== deleteNoteId));
    setDeleteNoteId(null);
    showToast('Note deleted', 'success');
  };

  const subjectNotes = allNotes
    .filter((n) => n.subject === subj.code)
    .filter((n) => {
      const q = noteQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        (n.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => Number(b.pinned) - Number(a.pinned));

  const hasVerified = !!VERIFIED_VIDEO_IDS[subj.code];
  const hasQuiz = !!(QUIZ_BANK[subj.code] && QUIZ_BANK[subj.code].length);

  return (
    <AppShell title="Learning" subtitle="Everything for this subject, in one place">
      <div
        className="card card-tab"
        style={{
          marginBottom: '22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div className="flex-gap">
          <div className="feature-icon" style={{ margin: 0 }}>
            <i id="subjectHeaderIcon" className={iconClass} />
          </div>
          <div>
            <div className="flex-gap" style={{ marginBottom: '4px' }}>
              <h1 id="subjectHeaderName" style={{ fontSize: '1.3rem', margin: 0 }}>
                {subj.name}
              </h1>
              <span id="subjectHeaderCat" className={`badge ${subj.catClass}`}>
                {subj.cat}
              </span>
            </div>
            <p className="muted" id="subjectHeaderDesc" style={{ margin: 0 }}>
              {subj.desc}
            </p>
          </div>
        </div>
        <div style={{ minWidth: '180px' }}>
          <div className="flex-between" style={{ fontSize: '.8rem', marginBottom: '5px' }}>
            <span className="muted">Progress</span>
            <span className="mono" id="subjectProgressPct">
              {progressPct}%
            </span>
          </div>
          <div className="progress">
            <span id="subjectProgressBar" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      <div className="tabs">
        {SUBJECT_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab-btn${activeTab === t.id ? ' active' : ''}`}
            onClick={() => selectTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={`tab-panel${activeTab === 'notes' ? ' active' : ''}`} id="tab-notes">
        <div id="notesList">
          {content.lectureNotes.map((ch, i) => (
            <div key={ch.ch} className={`accordion-item${openChapters[i] ? ' open' : ''}`}>
              <div
                className="accordion-head"
                role="button"
                tabIndex={0}
                aria-expanded={!!openChapters[i]}
                onClick={() => setOpenChapters((prev) => ({ ...prev, [i]: !prev[i] }))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setOpenChapters((prev) => ({ ...prev, [i]: !prev[i] }));
                  }
                }}
              >
                <h4>
                  <i className="fa-solid fa-book-open" style={{ color: 'var(--accent)' }} />
                  {ch.ch}
                </h4>
                <i className="fa-solid fa-chevron-down chevron" />
              </div>
              <div className="accordion-body">
                <div className="accordion-body-inner">
                  <ul>
                    {ch.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'mynotes' ? ' active' : ''}`} id="tab-mynotes">
        <div
          className="flex-between"
          style={{ marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}
        >
          <input
            type="text"
            placeholder={`Search your ${subj.code} notes or tags…`}
            value={noteQuery}
            onChange={(e) => setNoteQuery(e.target.value)}
            style={{ maxWidth: '340px' }}
          />
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => openNoteModal(null)}
          >
            <i className="fa-solid fa-plus" /> New Note
          </button>
        </div>

        {subjectNotes.length ? (
          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            {subjectNotes.map((n) => (
              <div key={n.id} className={`card note-card${n.pinned ? ' pinned' : ''}`}>
                <div className="flex-between" style={{ alignItems: 'flex-start', gap: '10px' }}>
                  <h3 style={{ fontSize: '1rem', margin: 0 }}>{n.title}</h3>
                  <div className="flex-gap">
                    <button
                      type="button"
                      className="btn-icon"
                      title={n.pinned ? 'Unpin note' : 'Pin note'}
                      onClick={() => togglePinNote(n.id)}
                    >
                      <i
                        className="fa-solid fa-thumbtack"
                        style={{ color: n.pinned ? 'var(--accent)' : 'var(--text-muted)' }}
                      />
                    </button>
                    <button
                      type="button"
                      className="btn-icon"
                      title="Edit note"
                      onClick={() => openNoteModal(n)}
                    >
                      <i className="fa-solid fa-pen" />
                    </button>
                    <button
                      type="button"
                      className="btn-icon"
                      title="Delete note"
                      onClick={() => setDeleteNoteId(n.id)}
                    >
                      <i className="fa-solid fa-trash" />
                    </button>
                  </div>
                </div>
                <p style={{ whiteSpace: 'pre-wrap', fontSize: '.9rem', margin: 0 }}>{n.body}</p>
                {n.tags && n.tags.length ? (
                  <div className="note-tags">
                    {n.tags.map((tag) => (
                      <span key={tag} className="tag">
                        #{tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <div className="card empty-state">
            <i className="fa-solid fa-note-sticky" />
            {noteQuery
              ? `No notes matching "${noteQuery}"`
              : `No personal notes for ${subj.name} yet — add your first note above!`}
          </div>
        )}
      </div>

      <div className={`tab-panel${activeTab === 'videos' ? ' active' : ''}`} id="tab-videos">
        <div className="grid grid-2" id="videoList" style={{ alignItems: 'start' }}>
          {content.videos.map((v, i) => {
            const searchQuery = encodeURIComponent(`${subj.name} ${v[0]}`);
            const useEmbed = i === 0 && hasVerified;
            const watched = !!watchedVideos[i];
            return (
              <div
                key={v[0]}
                className="card"
                style={{ display: 'flex', gap: '14px', alignItems: 'center' }}
              >
                <div
                  style={{
                    width: '84px',
                    height: '56px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <i className="fa-solid fa-play" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4 style={{ fontSize: '.92rem', marginBottom: '3px' }}>{v[0]}</h4>
                  <span className="muted">
                    {v[2]} · {v[1]}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={watched}
                  onClick={() => (useEmbed ? openVideoModal(i) : watchOnYouTube(i, searchQuery))}
                >
                  {watched ? (
                    <>
                      <i className="fa-solid fa-check" /> Watched
                    </>
                  ) : useEmbed ? (
                    'Watch'
                  ) : (
                    'Find on YouTube'
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'points' ? ' active' : ''}`} id="tab-points">
        <div className="card" id="pointsList">
          <ul
            style={{
              margin: 0,
              paddingLeft: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {content.importantPoints.map((pt, i) => (
              <li key={i} style={{ fontSize: '.9rem' }}>
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'revision' ? ' active' : ''}`} id="tab-revision">
        <div className="card" id="revisionList">
          <ul
            style={{
              margin: 0,
              paddingLeft: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {content.revision.map((pt, i) => (
              <li key={i} style={{ fontSize: '.9rem' }}>
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`tab-panel${activeTab === 'assignments' ? ' active' : ''}`}
        id="tab-assignments"
      >
        <div className="card" id="assignmentsListTab">
          {content.assignments.map((a, i) => (
            <div key={i} className="list-row">
              <div className="rowicon">{i + 1}</div>
              <div className="rowbody">
                <h4 style={{ fontWeight: 500 }}>{a}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'questions' ? ' active' : ''}`} id="tab-questions">
        <div className="card" id="questionsList">
          {content.questions.map((q, i) => (
            <div key={i} className="list-row">
              <div className="rowicon">
                <i className="fa-solid fa-circle-question" />
              </div>
              <div className="rowbody">
                <h4 style={{ fontWeight: 500 }}>{q}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'formulas' ? ' active' : ''}`} id="tab-formulas">
        <div id="formulasList">
          {content.formulas.map((f, i) => (
            <div
              key={i}
              className="mono"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-light)',
                borderRadius: '8px',
                padding: '10px 14px',
                marginBottom: '8px',
                fontSize: '.84rem',
                overflowX: 'auto',
              }}
            >
              {f}
            </div>
          ))}
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'cheatsheet' ? ' active' : ''}`} id="tab-cheatsheet">
        <div id="cheatsheetList">
          {content.cheatsheet.map((c, i) => (
            <div
              key={i}
              className="mono"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-light)',
                borderRadius: '8px',
                padding: '10px 14px',
                marginBottom: '8px',
                fontSize: '.84rem',
                overflowX: 'auto',
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'flashcards' ? ' active' : ''}`} id="tab-flashcards">
        <div className="grid grid-3" id="flashcardsGrid" style={{ alignItems: 'stretch' }}>
          {content.flashcards.map((f, i) => (
            <div
              key={i}
              className={`flashcard${flippedCards[i] ? ' flipped' : ''}`}
              onClick={() => setFlippedCards((prev) => ({ ...prev, [i]: !prev[i] }))}
            >
              <div className="flashcard-inner">
                <div className="flashcard-face flashcard-front">
                  <span
                    className="muted"
                    style={{ fontSize: '.72rem', textTransform: 'uppercase', letterSpacing: '.05em' }}
                  >
                    Question
                  </span>
                  <p style={{ margin: '8px 0 0', fontWeight: 600 }}>{f.q}</p>
                </div>
                <div className="flashcard-face flashcard-back">
                  <span
                    style={{
                      fontSize: '.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '.05em',
                      opacity: 0.8,
                    }}
                  >
                    Answer
                  </span>
                  <p style={{ margin: '8px 0 0' }}>{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'quiz' ? ' active' : ''}`} id="tab-quiz">
        <div id="quizTabContent">
          {hasQuiz ? (
            <div className="card card-tab text-center" style={{ maxWidth: '420px', margin: '0 auto' }}>
              <div className="feature-icon" style={{ margin: '0 auto 14px' }}>
                <i className="fa-solid fa-circle-question" />
              </div>
              <h3 style={{ fontSize: '1.05rem' }}>{QUIZ_BANK[subj.code].length} Questions Ready</h3>
              <p>Test what you&apos;ve learned about {subj.name} with a short timed quiz.</p>
              <Link to={`/quiz?subject=${subj.code}`} className="btn btn-primary">
                Take Quiz
              </Link>
            </div>
          ) : (
            <div className="empty-state">
              <i className="fa-solid fa-hourglass-half" />
              Quiz for {subj.name} is coming soon.
            </div>
          )}
        </div>
      </div>

      <div className={`tab-panel${activeTab === 'exam' ? ' active' : ''}`} id="tab-exam">
        <div className="card" id="examPrepList">
          <ul
            style={{
              margin: 0,
              paddingLeft: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {content.examPrep.map((pt, i) => (
              <li key={i} style={{ fontSize: '.9rem' }}>
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Modal
        isOpen={noteModalOpen}
        onClose={() => setNoteModalOpen(false)}
        title={editingNoteId ? 'Edit Note' : `New ${subj.code} Note`}
      >
        <form onSubmit={saveNote}>
          <div className="field">
            <label htmlFor="noteTitle">Title</label>
            <input
              id="noteTitle"
              type="text"
              placeholder="e.g. Polymorphism quick summary"
              value={noteForm.title}
              onChange={(e) => setNoteForm((p) => ({ ...p, title: e.target.value }))}
            />
          </div>
          <div className="field">
            <label htmlFor="noteTags">Tags (comma-separated)</label>
            <input
              id="noteTags"
              type="text"
              placeholder="exam, unit-2, important"
              value={noteForm.tags}
              onChange={(e) => setNoteForm((p) => ({ ...p, tags: e.target.value }))}
            />
          </div>
          <div className="field">
            <label htmlFor="noteBody">Content</label>
            <textarea
              id="noteBody"
              rows="5"
              placeholder="Write your lecture notes here..."
              value={noteForm.body}
              onChange={(e) => setNoteForm((p) => ({ ...p, body: e.target.value }))}
            />
          </div>
          <label className="checkbox-row" style={{ marginBottom: '18px' }}>
            <input
              type="checkbox"
              checked={noteForm.pinned}
              onChange={(e) => setNoteForm((p) => ({ ...p, pinned: e.target.checked }))}
            />{' '}
            Pin this note to the top
          </label>
          <button type="submit" className="btn btn-primary btn-block">
            Save Note
          </button>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={!!deleteNoteId}
        onClose={() => setDeleteNoteId(null)}
        onConfirm={confirmDeleteNote}
        title="Delete Note"
        message="Remove this personal note? This cannot be undone."
        confirmLabel="Delete"
      />

      <Modal
        isOpen={videoModalOpen}
        onClose={closeVideoModal}
        title={`${subj.name} — Video Lecture`}
        maxWidth="720px"
      >
        <div className="video-frame-wrap" id="videoFrameWrap">
          {videoLoading ? (
            <div className="video-loading">
              <span
                className="spinner"
                style={{ borderTopColor: 'var(--accent)', borderColor: 'var(--border-light)' }}
              />{' '}
              Loading video…
            </div>
          ) : activeVideoId ? (
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${activeVideoId}`}
              title={`${subj.name} video lecture`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : null}
        </div>
      </Modal>
    </AppShell>
  );
}
