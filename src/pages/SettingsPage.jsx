import { useEffect, useRef, useState } from 'react';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { getAiConfig, saveAiConfig } from '../utils/aiAssistant';
import { playSound } from '../utils/sound';
import { DB } from '../utils/storage';

const MODES = [
  { id: 'light', icon: 'fa-sun', label: 'Light Mode' },
  { id: 'dark', icon: 'fa-moon', label: 'Dark Mode' },
  { id: 'system', icon: 'fa-desktop', label: 'System Default' },
];

const TOGGLES = [
  { key: 'notifications', title: 'Notifications', desc: 'Show topbar alerts for deadlines and attendance' },
  { key: 'reminders', title: 'Reminders', desc: 'Daily reminders for tasks and classes' },
  { key: 'compact', title: 'Compact Mode', desc: 'Reduce spacing for denser layouts' },
  { key: 'sound', title: 'Sound Effects', desc: 'Play chimes when timers or quizzes complete' },
];

const USER_BACKUP_KEYS = [
  'sd_timetable',
  'sd_attendance',
  'sd_tasks',
  'sd_assignments',
  'sd_progress',
  'sd_quiz_results',
  'sd_chat',
  'sd_focus_stats',
  'sd_notes',
  'sd_avatar',
];

export default function SettingsPage() {
  const { user, userKey, refreshUser } = useAuth();
  const { theme, resolvedMode, settings, setThemeMode, setSettings } = useTheme();
  const { showToast } = useToast();
  const [endpoint, setEndpoint] = useState(() => getAiConfig().endpoint || '');
  const fileInputRef = useRef(null);

  useEffect(() => {
    document.title = 'Settings — StudyDeck';
  }, []);

  const handleToggle = (key) => {
    const nextVal = !settings[key];
    setSettings((prev) => ({ ...prev, [key]: nextVal }));
    if (key === 'sound' && nextVal) {
      setTimeout(() => playSound('success'), 40);
    }
    showToast(nextVal ? 'Enabled' : 'Disabled', 'success');
  };

  const handleAiSubmit = (e) => {
    e.preventDefault();
    const url = endpoint.trim();
    if (url && !/^https?:\/\//i.test(url)) {
      showToast('Endpoint must start with http:// or https://', 'error');
      return;
    }
    saveAiConfig({ endpoint: url });
    showToast(url ? 'AI endpoint connected' : 'AI endpoint cleared', 'success');
  };

  const handleClearAi = () => {
    setEndpoint('');
    saveAiConfig({ endpoint: '' });
    showToast('AI endpoint cleared — using the built-in study buddy', 'success');
  };

  const handleExportBackup = () => {
    if (!user) return;
    const data = {};
    USER_BACKUP_KEYS.forEach((base) => {
      const val = DB.get(userKey(base), null);
      if (val !== null) data[base] = val;
    });
    const payload = {
      app: 'StudyDeck',
      version: 1,
      exportedAt: new Date().toISOString(),
      theme,
      settings,
      aiConfig: getAiConfig(),
      userData: data,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studydeck-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup downloaded', 'success');
  };

  const handleImportBackup = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || !user) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || parsed.app !== 'StudyDeck' || !parsed.userData) {
          showToast('Invalid StudyDeck backup file', 'error');
          return;
        }
        Object.entries(parsed.userData).forEach(([base, val]) => {
          if (USER_BACKUP_KEYS.includes(base)) {
            DB.set(userKey(base), val);
          }
        });
        if (parsed.theme && parsed.theme.mode) {
          setThemeMode(parsed.theme.mode);
        }
        if (parsed.settings) {
          setSettings((prev) => ({ ...prev, ...parsed.settings }));
        }
        if (parsed.aiConfig) {
          saveAiConfig(parsed.aiConfig);
          setEndpoint(parsed.aiConfig.endpoint || '');
        }
        refreshUser();
        showToast('Backup restored successfully!', 'success');
      } catch {
        showToast('Could not parse backup JSON file', 'error');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <AppShell title="Settings" subtitle="Personalize how StudyDeck looks and feels">
      <div className="page-head">
        <div>
          <h1>Settings</h1>
          <p className="muted">Personalize how StudyDeck looks and feels</p>
        </div>
      </div>

      <div className="grid grid-60-40" style={{ alignItems: 'start' }}>
        <div>
          <div className="card card-tab" style={{ marginBottom: '16px' }}>
            <h3 className="section-title" style={{ marginBottom: '16px' }}>
              Appearance
            </h3>
            <div className="chip-row" id="modeButtons">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`chip mode-btn${theme.mode === m.id ? ' active-mode' : ''}`}
                  onClick={() => {
                    setThemeMode(m.id);
                    showToast('Appearance updated', 'success');
                  }}
                >
                  <i className={`fa-solid ${m.icon}`} /> {m.label}
                </button>
              ))}
            </div>
            <p className="muted" style={{ marginTop: '12px', marginBottom: 0 }}>
              Active theme:{' '}
              <strong>
                {resolvedMode === 'dark' ? 'Charcoal Orange (Dark)' : 'EduPress Warm (Light)'}
              </strong>
            </p>
          </div>

          <div className="card card-tab" style={{ marginBottom: '16px' }}>
            <h3 className="section-title" style={{ marginBottom: '16px' }}>
              Other Settings
            </h3>
            {TOGGLES.map((item, idx) => (
              <div
                key={item.key}
                className="flex-between"
                style={{
                  padding: '12px 0',
                  borderBottom: idx < TOGGLES.length - 1 ? '1px solid var(--border-light)' : undefined,
                }}
              >
                <div>
                  <h4 style={{ fontSize: '.92rem', margin: 0 }}>{item.title}</h4>
                  <span className="muted">{item.desc}</span>
                </div>
                <button
                  type="button"
                  className={`toggle${settings[item.key] ? ' on' : ''}`}
                  aria-label={item.title}
                  aria-pressed={!!settings[item.key]}
                  onClick={() => handleToggle(item.key)}
                />
              </div>
            ))}
          </div>

          <div className="card card-tab" style={{ marginBottom: '16px' }}>
            <h3 className="section-title" style={{ marginBottom: '8px' }}>
              <i className="fa-solid fa-database" style={{ color: 'var(--accent)', marginRight: '8px' }} />
              Data Backup &amp; Restore
            </h3>
            <p className="muted" style={{ marginBottom: '16px' }}>
              All your timetable, attendance, tasks, assignments, notes, and quiz history live in your browser. Export a JSON backup anytime or restore from a previous file.
            </p>
            <div className="flex-gap" style={{ flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleExportBackup}>
                <i className="fa-solid fa-download" /> Export Backup (.json)
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <i className="fa-solid fa-upload" /> Import Backup
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                style={{ display: 'none' }}
                onChange={handleImportBackup}
              />
            </div>
          </div>

          <div className="card card-tab">
            <h3 className="section-title" style={{ marginBottom: '8px' }}>
              <i className="fa-solid fa-robot" style={{ color: 'var(--accent)', marginRight: '8px' }} />
              AI Assistant Connection
            </h3>
            <p className="muted" style={{ marginBottom: '16px' }}>
              StudyDeck has no backend, so it can&apos;t safely store a real AI API key in the app itself. The study buddy runs on a built-in local knowledge base by default. If you have your own AI backend or proxy (accepting{' '}
              <code className="mono" style={{ fontSize: '.78rem' }}>
                {`{"message": "..."}`}
              </code>{' '}
              and returning{' '}
              <code className="mono" style={{ fontSize: '.78rem' }}>
                {`{"reply": "..."}`}
              </code>
              ), connect it below.
            </p>
            <form id="aiConfigForm" onSubmit={handleAiSubmit}>
              <div className="field">
                <label htmlFor="aiEndpointInput">Your AI Endpoint URL (optional)</label>
                <input
                  type="text"
                  id="aiEndpointInput"
                  placeholder="https://your-backend.example.com/chat"
                  value={endpoint}
                  onChange={(e) => setEndpoint(e.target.value)}
                />
                <span className="hint">Leave blank to keep using the built-in simulated assistant.</span>
              </div>
              <div className="flex-gap">
                <button type="submit" className="btn btn-primary btn-sm">
                  Save Connection
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  id="clearAiEndpointBtn"
                  onClick={handleClearAi}
                >
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="card card-tab">
          <h3 className="section-title" style={{ marginBottom: '12px' }}>
            Preview
          </h3>
          <p className="muted" style={{ marginBottom: '16px' }}>
            Settings save instantly and persist after refresh.
          </p>
          <div className="stat-card" style={{ marginBottom: '14px' }}>
            <span className="stat-label">Attendance</span>
            <span className="stat-value">86%</span>
          </div>
          <div className="badge badge-safe">Safe</div>
          <div className="progress fill-safe" style={{ marginTop: '12px' }}>
            <span style={{ width: '70%' }} />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
