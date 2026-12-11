import { LEARNING_SUBJECTS } from '../data/contentData';
import { DB, SUBJECT_LIST, cryptoId, todayISO } from './storage';

export function getUserKey(base, userId) {
  return `${base}_${userId || 'guest'}`;
}

export function seedUserData(userId) {
  const K = (n) => `${n}_${userId}`;
  if (!localStorage.getItem(K('sd_timetable'))) {
    DB.set(K('sd_timetable'), [
      { id: 't1', day: 'Monday', subject: 'Java', teacher: 'Prof. Rao', room: 'CS-101', start: '09:00', end: '10:00' },
      { id: 't2', day: 'Monday', subject: 'DS', teacher: 'Dr. Mehta', room: 'CS-204', start: '10:15', end: '11:15' },
      { id: 't3', day: 'Monday', subject: 'OS', teacher: 'Prof. Iyer', room: 'CS-110', start: '11:30', end: '12:30' },
      { id: 't4', day: 'Tuesday', subject: 'DBMS', teacher: 'Dr. Kapoor', room: 'CS-202', start: '09:00', end: '10:00' },
      { id: 't5', day: 'Tuesday', subject: 'Math', teacher: 'Dr. Sen', room: 'MB-01', start: '10:15', end: '11:15' },
      { id: 't6', day: 'Wednesday', subject: 'CN', teacher: 'Prof. Das', room: 'CS-105', start: '09:00', end: '10:00' },
      { id: 't7', day: 'Wednesday', subject: 'Java', teacher: 'Prof. Rao', room: 'CS-101', start: '10:15', end: '11:15' },
      { id: 't8', day: 'Thursday', subject: 'Web', teacher: 'Ms. Verma', room: 'LAB-3', start: '09:00', end: '11:00' },
      { id: 't9', day: 'Friday', subject: 'Python', teacher: 'Dr. Nair', room: 'LAB-1', start: '09:00', end: '11:00' },
    ]);
  }
  if (!localStorage.getItem(K('sd_attendance'))) {
    DB.set(K('sd_attendance'), [
      { subject: 'Java', total: 35, present: 30 },
      { subject: 'DS', total: 32, present: 25 },
      { subject: 'OS', total: 30, present: 27 },
      { subject: 'DBMS', total: 28, present: 19 },
      { subject: 'Math', total: 30, present: 24 },
      { subject: 'CN', total: 26, present: 21 },
    ]);
  }
  if (!localStorage.getItem(K('sd_tasks'))) {
    DB.set(K('sd_tasks'), [
      { id: cryptoId(), title: 'Revise Java collections', category: 'Study', priority: 'High', date: todayISO(), time: '18:00', completed: false },
      { id: cryptoId(), title: 'Submit DBMS lab file', category: 'Assignment', priority: 'High', date: todayISO(), time: '23:59', completed: false },
      { id: cryptoId(), title: 'Group project sync call', category: 'College', priority: 'Medium', date: todayISO(), time: '17:00', completed: true },
      { id: cryptoId(), title: 'Gym / break', category: 'Personal', priority: 'Low', date: todayISO(), time: '19:30', completed: false },
    ]);
  }
  if (!localStorage.getItem(K('sd_assignments'))) {
    const d = new Date();
    const plus = (n) => {
      const x = new Date(d);
      x.setDate(x.getDate() + n);
      return x.toISOString().slice(0, 10);
    };
    DB.set(K('sd_assignments'), [
      { id: cryptoId(), title: 'Binary Tree Traversal Report', subject: 'DS', description: 'Implement and document in-order, pre-order and post-order traversal.', due: plus(1), priority: 'High', status: 'In Progress' },
      { id: cryptoId(), title: 'Normalization Case Study', subject: 'DBMS', description: 'Normalize the given schema up to 3NF with justification.', due: plus(3), priority: 'Medium', status: 'Not Started' },
      { id: cryptoId(), title: 'Process Scheduling Simulator', subject: 'OS', description: 'Simulate FCFS, SJF and Round Robin scheduling.', due: plus(7), priority: 'Medium', status: 'Not Started' },
      { id: cryptoId(), title: 'Java Inheritance Exercise', subject: 'Java', description: 'Solve the five OOP problems from chapter 4.', due: plus(-1), priority: 'High', status: 'Completed' },
    ]);
  }
  if (!localStorage.getItem(K('sd_progress'))) {
    const subj = {};
    const seedList = LEARNING_SUBJECTS || SUBJECT_LIST;
    const starterProgress = { Java: 80, DS: 70, OS: 90, DBMS: 55, CN: 65, Math: 40, Python: 75, C: 50, HTML: 85, CSS: 78, JS: 60 };
    seedList.forEach((s, i) => {
      const p = starterProgress[s.code] !== undefined ? starterProgress[s.code] : 0;
      subj[s.code] = { progress: p, lessons: p ? 4 + (i % 5) : 0, quizzes: p ? 1 + (i % 3) : 0 };
    });
    DB.set(K('sd_progress'), { subjects: subj, studyHours: 42, streak: 5 });
  }
  if (!localStorage.getItem(K('sd_quiz_results'))) DB.set(K('sd_quiz_results'), []);
  if (!localStorage.getItem(K('sd_chat'))) DB.set(K('sd_chat'), []);
}

export function getProgress(userId) {
  return DB.get(getUserKey('sd_progress', userId), { subjects: {}, studyHours: 0, streak: 0 });
}

export function saveProgress(userId, progress) {
  DB.set(getUserKey('sd_progress', userId), progress);
}

export function computeOverallProgress(progress) {
  const subjects = progress?.subjects || {};
  return Math.round(
    LEARNING_SUBJECTS.reduce((sum, s) => sum + ((subjects[s.code] && subjects[s.code].progress) || 0), 0) /
      (LEARNING_SUBJECTS.length || 1)
  );
}

export function pct(present, total) {
  return total ? Math.round((present / total) * 1000) / 10 : 0;
}

export function statusForAttendance(p) {
  if (p >= 85) return { label: 'Safe', cls: 'badge-safe' };
  if (p >= 75) return { label: 'Warning', cls: 'badge-warn' };
  return { label: 'Critical', cls: 'badge-critical' };
}

export function classesNeededFor75(present, total) {
  if (pct(present, total) >= 75) return 0;
  let x = 0;
  while (pct(present + x, total + x) < 75 && x < 500) {
    x++;
  }
  return x;
}

export function classesCanSkip(present, total) {
  if (pct(present, total) < 75) return 0;
  let x = 0;
  while (pct(present, total + x + 1) >= 75 && x < 500) {
    x++;
  }
  return x;
}
