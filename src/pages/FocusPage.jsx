import { useCallback, useEffect, useRef, useState } from 'react';
import AppShell from '../components/AppShell';
import { formatTimerSeconds, PHASE_LABELS, useFocus } from '../context/FocusContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';

export default function FocusPage() {
  const {
    phase,
    secondsLeft,
    totalSeconds,
    durations,
    running,
    cycleCount,
    autoStart,
    transitionBanner,
    stats,
    setAutoStart,
    toggleRunning,
    switchPhase,
    resetTimer,
    updateDurations,
  } = useFocus();
  const { resolvedMode } = useTheme();
  const { showToast } = useToast();
  const canvasRef = useRef(null);

  const [customOpen, setCustomOpen] = useState(false);
  const [durForm, setDurForm] = useState({
    focus: Math.round(durations.focus / 60),
    short: Math.round(durations.short / 60),
    long: Math.round(durations.long / 60),
  });

  useEffect(() => {
    setDurForm({
      focus: Math.round(durations.focus / 60),
      short: Math.round(durations.short / 60),
      long: Math.round(durations.long / 60),
    });
  }, [durations]);

  useEffect(() => {
    document.title =
      (running ? `${formatTimerSeconds(secondsLeft)} · ` : '') + 'Focus Timer — StudyDeck';
  }, [running, secondsLeft]);

  useEffect(() => {
    return () => {
      document.title = 'StudyDeck';
    };
  }, []);

  const drawTimerRing = useCallback((pctVal, curPhase) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const size = Math.min(canvas.clientWidth || 260, canvas.clientHeight || 260);
    const backingSize = Math.round(size * dpr);
    if (canvas.width !== backingSize || canvas.height !== backingSize) {
      canvas.width = backingSize;
      canvas.height = backingSize;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 12;
    ctx.clearRect(0, 0, size, size);
    ctx.lineWidth = 14;
    const styles = getComputedStyle(document.documentElement);
    ctx.strokeStyle = styles.getPropertyValue('--border-light').trim() || '#EAEAEA';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    if (pctVal > 0) {
      const phaseColor =
        (curPhase === 'focus'
          ? styles.getPropertyValue('--accent')
          : styles.getPropertyValue('--success')
        ).trim() || (curPhase === 'focus' ? '#FF782D' : '#55BE24');
      ctx.strokeStyle = phaseColor;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * pctVal) / 100);
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    const pctVal = totalSeconds > 0 ? Math.min(100, Math.max(0, 100 - (secondsLeft / totalSeconds) * 100)) : 0;
    drawTimerRing(pctVal, phase);
  }, [secondsLeft, totalSeconds, phase, resolvedMode, drawTimerRing]);

  const applyDurations = (e) => {
    e.preventDefault();
    updateDurations(durForm);
    setCustomOpen(false);
    showToast('Timer durations updated', 'success');
  };

  return (
    <AppShell
      title="Focus Timer"
      subtitle="The Pomodoro method — focused sprints, honest breaks"
    >
      <div className="page-head">
        <div>
          <h1>Focus Timer</h1>
          <p className="muted">
            Keeps running in the background even when you browse notes or tasks
          </p>
        </div>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => setCustomOpen((o) => !o)}
        >
          <i className="fa-solid fa-sliders" /> Customize Durations
        </button>
      </div>

      {customOpen ? (
        <form
          className="card"
          style={{ marginBottom: '20px' }}
          onSubmit={applyDurations}
        >
          <div className="flex-between" style={{ marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
            <h3 className="section-title">Timer Presets &amp; Durations (minutes)</h3>
            <div className="flex-gap">
              <button
                type="button"
                className="chip"
                onClick={() => setDurForm({ focus: 25, short: 5, long: 15 })}
              >
                Classic 25/5/15
              </button>
              <button
                type="button"
                className="chip"
                onClick={() => setDurForm({ focus: 50, short: 10, long: 20 })}
              >
                Deep Work 50/10/20
              </button>
            </div>
          </div>
          <div className="grid grid-3" style={{ gap: '14px', marginBottom: '14px' }}>
            <div className="field" style={{ margin: 0 }}>
              <label htmlFor="durFocus">Focus (min)</label>
              <input
                id="durFocus"
                type="number"
                min="1"
                max="120"
                value={durForm.focus}
                onChange={(e) => setDurForm((p) => ({ ...p, focus: e.target.value }))}
              />
            </div>
            <div className="field" style={{ margin: 0 }}>
              <label htmlFor="durShort">Short Break (min)</label>
              <input
                id="durShort"
                type="number"
                min="1"
                max="45"
                value={durForm.short}
                onChange={(e) => setDurForm((p) => ({ ...p, short: e.target.value }))}
              />
            </div>
            <div className="field" style={{ margin: 0 }}>
              <label htmlFor="durLong">Long Break (min)</label>
              <input
                id="durLong"
                type="number"
                min="1"
                max="60"
                value={durForm.long}
                onChange={(e) => setDurForm((p) => ({ ...p, long: e.target.value }))}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-sm">
            Apply Durations
          </button>
        </form>
      ) : null}

      <div className="grid grid-60-40" style={{ alignItems: 'start' }}>
        <div className="card card-tab text-center" style={{ padding: '40px 24px' }}>
          <div className="chip-row" style={{ justifyContent: 'center', marginBottom: '28px' }}>
            <button
              type="button"
              className={`chip phase-chip${phase === 'focus' ? ' active' : ''}`}
              onClick={() => switchPhase('focus')}
            >
              <i className="fa-solid fa-brain" /> Focus ({Math.round(durations.focus / 60)}m)
            </button>
            <button
              type="button"
              className={`chip phase-chip${phase === 'short' ? ' active' : ''}`}
              onClick={() => switchPhase('short')}
            >
              <i className="fa-solid fa-mug-hot" /> Short Break ({Math.round(durations.short / 60)}m)
            </button>
            <button
              type="button"
              className={`chip phase-chip${phase === 'long' ? ' active' : ''}`}
              onClick={() => switchPhase('long')}
            >
              <i className="fa-solid fa-couch" /> Long Break ({Math.round(durations.long / 60)}m)
            </button>
          </div>

          <div className="ring" style={{ width: '260px', height: '260px', margin: '0 auto 10px' }}>
            <canvas ref={canvasRef} id="timerRing" width="260" height="260" />
            <div style={{ position: 'relative', textAlign: 'center', zIndex: 1 }}>
              <div
                className="mono"
                id="timerDisplay"
                style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }}
              >
                {formatTimerSeconds(secondsLeft)}
              </div>
              <div className="muted" id="timerPhaseLabel" style={{ fontSize: '.9rem', marginTop: '6px' }}>
                {PHASE_LABELS[phase]}
              </div>
            </div>
          </div>

          <p className="muted" id="cycleCounter" style={{ marginBottom: '6px' }}>
            Round {(cycleCount % 4) + 1} of 4
          </p>
          {transitionBanner ? (
            <p
              className="muted"
              id="phaseTransitionBanner"
              style={{ color: 'var(--accent)', fontWeight: 600 }}
            >
              {transitionBanner}
            </p>
          ) : null}

          <div className="flex-gap" style={{ justifyContent: 'center', marginTop: '18px' }}>
            <button
              type="button"
              className="btn btn-primary"
              id="startPauseBtn"
              style={{ minWidth: '140px' }}
              onClick={toggleRunning}
            >
              <i className={`fa-solid ${running ? 'fa-pause' : 'fa-play'}`} />{' '}
              {running ? 'Pause' : 'Start'}
            </button>
            <button type="button" className="btn btn-outline" id="resetBtn" onClick={resetTimer}>
              <i className="fa-solid fa-rotate-left" /> Reset
            </button>
          </div>

          <div
            className="flex-between"
            style={{
              maxWidth: '320px',
              margin: '28px auto 0',
              paddingTop: '18px',
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <div style={{ textAlign: 'left' }}>
              <h4 style={{ fontSize: '.9rem', margin: 0 }}>Auto-start next phase</h4>
              <span className="muted">Pause briefly, then continue automatically</span>
            </div>
            <button
              type="button"
              className={`toggle${autoStart ? ' on' : ''}`}
              id="autoStartToggle"
              aria-label="Toggle auto-start next phase"
              aria-pressed={autoStart}
              onClick={() => setAutoStart((a) => !a)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div className="card stat-card">
            <span className="stat-label">Sessions Completed</span>
            <span className="stat-value" id="statSessions">
              {stats.totalSessions}
            </span>
          </div>
          <div className="card stat-card">
            <span className="stat-label">Focus Minutes Logged</span>
            <span className="stat-value" id="statMinutes">
              {Math.round(stats.totalMinutes)}
            </span>
          </div>
          <div className="card stat-card">
            <span className="stat-label">Hours This Streak</span>
            <span className="stat-value" id="statHoursToday">
              {Math.round((stats.totalMinutes / 60) * 10) / 10}
            </span>
          </div>
          <div className="card card-tab">
            <h3 className="section-title" style={{ marginBottom: '10px' }}>
              How it works
            </h3>
            <p style={{ fontSize: '.86rem', marginBottom: '10px' }}>
              Work in focused sprints and take honest breaks. Every 4th round unlocks a longer recharge break.
            </p>
            <p style={{ fontSize: '.86rem', margin: 0 }}>
              Completed focus sessions automatically add to your study hours on the Progress page.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
