import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { DB, wait } from '../utils/storage';
import { playSound } from '../utils/sound';
import { getProgress, saveProgress } from '../utils/userData';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const FocusContext = createContext(null);

export const PHASE_LABELS = {
  focus: 'Focus Time',
  short: 'Short Break',
  long: 'Long Break',
};

const DEFAULT_DURATIONS = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

export function formatTimerSeconds(s) {
  const safe = Math.max(0, Math.floor(s));
  const m = Math.floor(safe / 60)
    .toString()
    .padStart(2, '0');
  const sec = (safe % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

export function FocusProvider({ children }) {
  const { user, userKey } = useAuth();
  const { showToast } = useToast();

  const [durations, setDurations] = useState(DEFAULT_DURATIONS);
  const [phase, setPhase] = useState('focus');
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_DURATIONS.focus);
  const [running, setRunning] = useState(false);
  const [endTimestamp, setEndTimestamp] = useState(null);
  const [cycleCount, setCycleCount] = useState(0);
  const [autoStart, setAutoStart] = useState(true);
  const [transitionBanner, setTransitionBanner] = useState('');
  const [stats, setStats] = useState({ totalSessions: 0, totalMinutes: 0 });

  const completingRef = useRef(false);
  const transitionIdRef = useRef(0);
  const autoStartRef = useRef(autoStart);
  autoStartRef.current = autoStart;

  const cancelPendingTransition = useCallback(() => {
    transitionIdRef.current += 1;
    completingRef.current = false;
    setTransitionBanner('');
  }, []);

  // Load persisted focus state & stats when user changes
  useEffect(() => {
    cancelPendingTransition();
    if (!user) {
      setRunning(false);
      setEndTimestamp(null);
      return;
    }
    const savedStats = DB.get(userKey('sd_focus_stats'), { totalSessions: 0, totalMinutes: 0 });
    setStats(savedStats);

    const saved = DB.get(userKey('sd_focus_state'), null);
    if (saved) {
      const rawDur = saved.durations || DEFAULT_DURATIONS;
      const dur = {
        focus: Math.max(60, Number(rawDur.focus) || DEFAULT_DURATIONS.focus),
        short: Math.max(60, Number(rawDur.short) || DEFAULT_DURATIONS.short),
        long: Math.max(60, Number(rawDur.long) || DEFAULT_DURATIONS.long),
      };
      const p = PHASE_LABELS[saved.phase] ? saved.phase : 'focus';
      setDurations(dur);
      setPhase(p);
      setCycleCount(Math.max(0, Number(saved.cycleCount) || 0));
      setAutoStart(saved.autoStart !== undefined ? Boolean(saved.autoStart) : true);
      if (saved.running && saved.endTimestamp) {
        const remaining = Math.max(0, Math.ceil((saved.endTimestamp - Date.now()) / 1000));
        if (remaining > 0) {
          setSecondsLeft(remaining);
          setEndTimestamp(saved.endTimestamp);
          setRunning(true);
        } else {
          setSecondsLeft(dur[p]);
          setEndTimestamp(null);
          setRunning(false);
        }
      } else {
        const savedSec = Number(saved.secondsLeft);
        setSecondsLeft(Number.isFinite(savedSec) && savedSec >= 0 ? savedSec : dur[p]);
        setEndTimestamp(null);
        setRunning(false);
      }
    } else {
      setDurations(DEFAULT_DURATIONS);
      setPhase('focus');
      setSecondsLeft(DEFAULT_DURATIONS.focus);
      setCycleCount(0);
      setAutoStart(true);
      setEndTimestamp(null);
      setRunning(false);
    }
  }, [user, userKey, cancelPendingTransition]);

  // Persist focus state
  useEffect(() => {
    if (!user) return;
    DB.set(userKey('sd_focus_state'), {
      durations,
      phase,
      secondsLeft,
      running,
      endTimestamp,
      cycleCount,
      autoStart,
    });
  }, [user, userKey, durations, phase, secondsLeft, running, endTimestamp, cycleCount, autoStart]);

  const logFocusSession = useCallback(
    (minutes) => {
      if (!user) return;
      const current = DB.get(userKey('sd_focus_stats'), { totalSessions: 0, totalMinutes: 0 });
      const updated = {
        totalSessions: current.totalSessions + 1,
        totalMinutes: current.totalMinutes + minutes,
      };
      DB.set(userKey('sd_focus_stats'), updated);
      setStats(updated);

      const prog = getProgress(user.id);
      prog.studyHours = (prog.studyHours || 0) + minutes / 60;
      prog.streak = prog.streak || 0;
      saveProgress(user.id, prog);
    },
    [user, userKey]
  );

  const handlePhaseComplete = useCallback(
    async (finishedPhase, currentCycle, currentDurations) => {
      if (completingRef.current) return;
      completingRef.current = true;
      const myTransitionId = ++transitionIdRef.current;
      playSound('complete');

      let nextCycle = currentCycle;
      if (finishedPhase === 'focus') {
        nextCycle = currentCycle + 1;
        setCycleCount(nextCycle);
        logFocusSession(currentDurations.focus / 60);
        showToast('Focus session complete. Time for a break.', 'success');
      } else {
        showToast(
          finishedPhase === 'short'
            ? "Break's over — ready to focus again?"
            : "Long break done — let's go for another round!",
          'success'
        );
      }

      const nextPhase =
        finishedPhase === 'focus' ? (nextCycle % 4 === 0 ? 'long' : 'short') : 'focus';

      if (autoStartRef.current) {
        setTransitionBanner(`Starting ${PHASE_LABELS[nextPhase]} shortly…`);
        await wait(3000);
        if (transitionIdRef.current !== myTransitionId) return;
        setTransitionBanner('');
        const nextSec = currentDurations[nextPhase];
        setPhase(nextPhase);
        setSecondsLeft(nextSec);
        setEndTimestamp(Date.now() + nextSec * 1000);
        setRunning(true);
      } else {
        setPhase(nextPhase);
        setSecondsLeft(currentDurations[nextPhase]);
        setEndTimestamp(null);
        setRunning(false);
      }
      completingRef.current = false;
    },
    [logFocusSession, showToast]
  );

  useEffect(() => {
    if (!running || !endTimestamp) return;
    const tick = () => {
      const remaining = Math.ceil((endTimestamp - Date.now()) / 1000);
      if (remaining > 0) {
        setSecondsLeft(remaining);
      } else {
        setSecondsLeft(0);
        setRunning(false);
        setEndTimestamp(null);
        handlePhaseComplete(phase, cycleCount, durations);
      }
    };
    tick();
    const iv = setInterval(tick, 500);
    return () => clearInterval(iv);
  }, [running, endTimestamp, phase, cycleCount, durations, handlePhaseComplete]);

  const toggleRunning = useCallback(() => {
    cancelPendingTransition();
    if (running) {
      const rem = endTimestamp ? Math.max(0, Math.ceil((endTimestamp - Date.now()) / 1000)) : secondsLeft;
      setSecondsLeft(rem);
      setEndTimestamp(null);
      setRunning(false);
    } else {
      const base = secondsLeft > 0 ? secondsLeft : durations[phase];
      setSecondsLeft(base);
      setEndTimestamp(Date.now() + base * 1000);
      setRunning(true);
    }
  }, [cancelPendingTransition, running, endTimestamp, secondsLeft, durations, phase]);

  const switchPhase = useCallback(
    (nextPhase) => {
      cancelPendingTransition();
      setRunning(false);
      setEndTimestamp(null);
      setPhase(nextPhase);
      setSecondsLeft(durations[nextPhase]);
    },
    [cancelPendingTransition, durations]
  );

  const resetTimer = useCallback(() => {
    cancelPendingTransition();
    setRunning(false);
    setEndTimestamp(null);
    setSecondsLeft(durations[phase]);
  }, [cancelPendingTransition, durations, phase]);

  const updateDurations = useCallback(
    (minutesObj) => {
      cancelPendingTransition();
      const next = {
        focus: Math.max(1, Number(minutesObj.focus) || 25) * 60,
        short: Math.max(1, Number(minutesObj.short) || 5) * 60,
        long: Math.max(1, Number(minutesObj.long) || 15) * 60,
      };
      setDurations(next);
      setRunning(false);
      setEndTimestamp(null);
      setSecondsLeft(next[phase]);
    },
    [cancelPendingTransition, phase]
  );

  return (
    <FocusContext.Provider
      value={{
        phase,
        secondsLeft,
        totalSeconds: durations[phase],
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
      }}
    >
      {children}
    </FocusContext.Provider>
  );
}

export function useFocus() {
  const ctx = useContext(FocusContext);
  if (!ctx) throw new Error('useFocus must be used within FocusProvider');
  return ctx;
}
