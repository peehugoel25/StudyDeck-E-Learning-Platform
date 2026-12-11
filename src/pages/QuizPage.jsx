import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { LEARNING_SUBJECTS } from '../data/contentData';
import { QUIZ_BANK } from '../data/quizBank';
import { playSound } from '../utils/sound';
import { DB, SUBJECT_LIST } from '../utils/storage';
import { getProgress, saveProgress } from '../utils/userData';

export default function QuizPage() {
  const { user, userKey } = useAuth();
  const [searchParams] = useSearchParams();

  const subjectParam = searchParams.get('subject') || 'Java';
  const subject = QUIZ_BANK[subjectParam] ? subjectParam : 'Java';
  const bank = QUIZ_BANK[subject];
  const subjCatalog = LEARNING_SUBJECTS || SUBJECT_LIST;
  const subjectName = (subjCatalog.find((s) => s.code === subject) || {}).name || subject;

  const [stage, setStage] = useState('intro');
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState(() => new Array(bank.length).fill(null));
  const [seconds, setSeconds] = useState(0);
  const [showReview, setShowReview] = useState(false);
  const [resultSummary, setResultSummary] = useState({ correct: 0, pctScore: 0 });

  useEffect(() => {
    document.title = 'Quiz — StudyDeck';
  }, []);

  useEffect(() => {
    setStage('intro');
    setQIndex(0);
    setAnswers(new Array(bank.length).fill(null));
    setSeconds(0);
    setShowReview(false);
  }, [subject, bank.length]);

  useEffect(() => {
    if (stage !== 'play') return;
    const iv = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(iv);
  }, [stage]);

  const startQuiz = () => {
    setQIndex(0);
    setAnswers(new Array(bank.length).fill(null));
    setSeconds(0);
    setShowReview(false);
    setStage('play');
  };

  const selectOption = (optIndex) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[qIndex] = optIndex;
      return next;
    });
  };

  const finishQuiz = () => {
    let correct = 0;
    answers.forEach((a, i) => {
      if (a === bank[i].answer) correct++;
    });
    const pctScore = Math.round((correct / bank.length) * 100);
    setResultSummary({ correct, pctScore });
    setStage('result');
    playSound('complete');

    const results = DB.get(userKey('sd_quiz_results'), []);
    results.push({
      subject,
      score: correct,
      total: bank.length,
      pct: pctScore,
      timeSeconds: seconds,
      date: new Date().toISOString(),
    });
    DB.set(userKey('sd_quiz_results'), results);

    if (user) {
      const prog = getProgress(user.id);
      if (!prog.subjects[subject]) prog.subjects[subject] = { progress: 0, lessons: 0, quizzes: 0 };
      prog.subjects[subject].quizzes += 1;
      prog.subjects[subject].progress = Math.min(
        100,
        prog.subjects[subject].progress + Math.round(pctScore / 10)
      );
      saveProgress(user.id, prog);
    }
  };

  const nextQuestion = () => {
    if (qIndex < bank.length - 1) setQIndex((i) => i + 1);
    else finishQuiz();
  };

  const prevQuestion = () => {
    if (qIndex > 0) setQIndex((i) => i - 1);
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  const currentQ = bank[qIndex];

  const resultMsg =
    resultSummary.pctScore >= 90
      ? 'Outstanding work.'
      : resultSummary.pctScore >= 70
        ? 'Great job, keep it up.'
        : resultSummary.pctScore >= 50
          ? 'Good effort — a bit more revision will help.'
          : "Keep practicing, you'll get there.";

  return (
    <AppShell title="Quiz" subtitle="Test what you've learned">
      {stage === 'intro' && (
        <div
          className="card card-tab text-center"
          id="quizIntro"
          style={{ maxWidth: '520px', margin: '20px auto' }}
        >
          <div className="feature-icon" style={{ margin: '0 auto 16px' }}>
            <i className="fa-solid fa-circle-question" />
          </div>
          <h2 id="quizSubjectName" style={{ fontSize: '1.3rem' }}>
            {subjectName}
          </h2>
          <p>
            <span id="quizQCount">{bank.length}</span> multiple choice questions · Timed · Instant
            results
          </p>
          <button type="button" className="btn btn-primary" id="startQuizBtn" onClick={startQuiz}>
            Start Quiz
          </button>
        </div>
      )}

      {stage === 'play' && (
        <div
          className="card card-tab"
          id="quizPlay"
          style={{ maxWidth: '640px', margin: '20px auto' }}
        >
          <div className="flex-between" style={{ marginBottom: '12px' }}>
            <span className="muted" id="qCounter">
              Question {qIndex + 1} of {bank.length}
            </span>
            <span className="badge badge-primary mono" id="quizTimer">
              {mm}:{ss}
            </span>
          </div>
          <div className="progress thin" style={{ marginBottom: '20px' }}>
            <span id="qProgress" style={{ width: `${((qIndex + 1) / bank.length) * 100}%` }} />
          </div>
          <h3 id="qText" style={{ fontSize: '1.1rem', marginBottom: '18px' }}>
            {currentQ.q}
          </h3>
          <div id="qOptions">
            {currentQ.options.map((opt, i) => {
              const selected = answers[qIndex] === i;
              return (
                <button
                  key={i}
                  type="button"
                  className={`btn btn-outline btn-block quiz-opt${selected ? ' selected' : ''}`}
                  style={{
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    marginBottom: '10px',
                    ...(selected
                      ? {
                          backgroundColor: 'var(--accent-soft)',
                          borderColor: 'var(--accent)',
                          color: 'var(--accent)',
                        }
                      : {}),
                  }}
                  onClick={() => selectOption(i)}
                >
                  <span className="mono" style={{ marginRight: '10px' }}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
          <div className="flex-between" style={{ marginTop: '10px' }}>
            <button
              type="button"
              className="btn btn-outline"
              id="prevQBtn"
              disabled={qIndex === 0}
              onClick={prevQuestion}
            >
              Previous
            </button>
            <button type="button" className="btn btn-primary" id="nextQBtn" onClick={nextQuestion}>
              {qIndex === bank.length - 1 ? 'Submit Quiz' : 'Next'}
            </button>
          </div>
        </div>
      )}

      {stage === 'result' && (
        <div style={{ maxWidth: '640px', margin: '20px auto' }}>
          <div className="card card-tab text-center" id="quizResult" style={{ marginBottom: '20px' }}>
            <div
              className="feature-icon"
              style={{
                margin: '0 auto 16px',
                background: 'var(--success-soft)',
                color: 'var(--success)',
              }}
            >
              <i className="fa-solid fa-trophy" />
            </div>
            <h2 style={{ fontSize: '1.6rem' }} id="resultScore">
              {resultSummary.correct}/{bank.length}
            </h2>
            <p
              className="mono"
              id="resultPct"
              style={{ fontSize: '1.1rem', color: 'var(--accent)', fontWeight: 700 }}
            >
              {resultSummary.pctScore}% · {mm}:{ss}
            </p>
            <p id="resultMessage">
              {resultMsg} You scored {resultSummary.correct}/{bank.length}.
            </p>
            <div className="grid grid-2" style={{ marginBottom: '20px' }}>
              <div className="stat-card" style={{ alignItems: 'center' }}>
                <span className="stat-label">Correct</span>
                <span className="stat-value" id="resultCorrect" style={{ color: 'var(--success)' }}>
                  {resultSummary.correct}
                </span>
              </div>
              <div className="stat-card" style={{ alignItems: 'center' }}>
                <span className="stat-label">Incorrect</span>
                <span className="stat-value" id="resultIncorrect" style={{ color: 'var(--danger)' }}>
                  {bank.length - resultSummary.correct}
                </span>
              </div>
            </div>
            <div className="flex-gap" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setShowReview((r) => !r)}
              >
                <i className="fa-solid fa-magnifying-glass" />{' '}
                {showReview ? 'Hide Answers' : 'Review Answers'}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                id="retakeQuizBtn"
                onClick={startQuiz}
              >
                Retake Quiz
              </button>
              <Link to="/learning" className="btn btn-primary">
                Back to Learning
              </Link>
            </div>
          </div>

          {showReview ? (
            <div className="card">
              <h3 className="section-title" style={{ marginBottom: '16px' }}>
                Answer Breakdown
              </h3>
              {bank.map((q, idx) => {
                const chosen = answers[idx];
                const isRight = chosen === q.answer;
                return (
                  <div
                    key={idx}
                    className={`quiz-review-item ${isRight ? 'correct' : 'wrong'}`}
                  >
                    <div className="flex-between" style={{ marginBottom: '6px', gap: '8px' }}>
                      <strong style={{ fontSize: '.92rem' }}>
                        Q{idx + 1}. {q.q}
                      </strong>
                      <span className={`badge ${isRight ? 'badge-safe' : 'badge-critical'}`}>
                        {isRight ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>
                    <div className="muted" style={{ fontSize: '.84rem' }}>
                      Your answer:{' '}
                      <strong>{chosen !== null ? q.options[chosen] : 'Not answered'}</strong>
                    </div>
                    {!isRight ? (
                      <div style={{ fontSize: '.84rem', color: 'var(--success)', marginTop: '4px' }}>
                        Correct answer: <strong>{q.options[q.answer]}</strong>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
      )}
    </AppShell>
  );
}
