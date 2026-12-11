export const DB = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback !== undefined ? fallback : null;
    } catch {
      return fallback !== undefined ? fallback : null;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  },
};

export const SUBJECT_LIST = [
  { code: 'Java', name: 'Programming in Java', icon: 'fa-mug-hot', desc: 'Core OOP concepts, collections and exception handling.' },
  { code: 'DS', name: 'Data Structures', icon: 'fa-diagram-project', desc: 'Arrays, trees, graphs and algorithmic thinking.' },
  { code: 'DBMS', name: 'Database Management Systems', icon: 'fa-database', desc: 'Relational design, SQL and transactions.' },
  { code: 'OS', name: 'Operating Systems', icon: 'fa-microchip', desc: 'Processes, scheduling, memory and file systems.' },
  { code: 'CN', name: 'Computer Networks', icon: 'fa-tower-broadcast', desc: 'OSI model, routing and network protocols.' },
  { code: 'Math', name: 'Mathematics', icon: 'fa-square-root-variable', desc: 'Discrete math, calculus and linear algebra.' },
  { code: 'Web', name: 'Web Development', icon: 'fa-globe', desc: 'HTML, CSS, JavaScript and modern web tooling.' },
  { code: 'Python', name: 'Python', icon: 'fa-brands fa-python', desc: 'Scripting, data handling and automation.' },
  { code: 'C', name: 'C Programming', icon: 'fa-code', desc: 'Pointers, memory management and low-level logic.' },
];

export const SUBJECT_CODES = [
  'Java',
  'DS',
  'DBMS',
  'OS',
  'CN',
  'Math',
  'Web',
  'Python',
  'C',
  'Cpp',
  'OOP',
  'HTML',
  'CSS',
  'JS',
  'React',
  'MySQL',
  'MongoDB',
  'PostgreSQL',
  'AIML',
  'DL',
];

export function cryptoId() {
  return 'id-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function daysUntil(iso) {
  const today = new Date(todayISO() + 'T00:00:00');
  const due = new Date(iso + 'T00:00:00');
  return Math.round((due - today) / 86400000);
}

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function hashPassword(password) {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const data = new TextEncoder().encode(`studydeck:${password}`);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    const hex = Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return `sha256:${hex}`;
  }
  return password;
}

export async function verifyPassword(rawPassword, storedPassword) {
  if (!storedPassword) return false;
  if (storedPassword.startsWith('sha256:')) {
    const hashed = await hashPassword(rawPassword);
    return hashed === storedPassword;
  }
  return rawPassword === storedPassword;
}
