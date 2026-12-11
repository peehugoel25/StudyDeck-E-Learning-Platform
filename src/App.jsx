import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import BackgroundDecor from './components/BackgroundDecor';
import FloatingChatWidget from './components/FloatingChatWidget';
import { GuestOnlyRoute, ProtectedRoute } from './components/RouteGuards';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const TimetableAttendancePage = lazy(() => import('./pages/TimetableAttendancePage'));
const PlannerPage = lazy(() => import('./pages/PlannerPage'));
const FocusPage = lazy(() => import('./pages/FocusPage'));
const AssignmentsPage = lazy(() => import('./pages/AssignmentsPage'));
const LearningPage = lazy(() => import('./pages/LearningPage'));
const SubjectPage = lazy(() => import('./pages/SubjectPage'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const AiAssistantPage = lazy(() => import('./pages/AiAssistantPage'));
const ProgressPage = lazy(() => import('./pages/ProgressPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));

function LegacyHtmlRedirect({ to }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}

function PageLoader() {
  return (
    <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
      <span
        className="spinner"
        style={{
          width: '28px',
          height: '28px',
          borderColor: 'var(--border-light)',
          borderTopColor: 'var(--accent)',
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <>
      <BackgroundDecor />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route
            path="/login"
            element={
              <GuestOnlyRoute>
                <LoginPage />
              </GuestOnlyRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestOnlyRoute>
                <RegisterPage />
              </GuestOnlyRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/timetable"
            element={
              <ProtectedRoute>
                <TimetableAttendancePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/planner"
            element={
              <ProtectedRoute>
                <PlannerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/focus"
            element={
              <ProtectedRoute>
                <FocusPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/assignments"
            element={
              <ProtectedRoute>
                <AssignmentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/learning"
            element={
              <ProtectedRoute>
                <LearningPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/subject"
            element={
              <ProtectedRoute>
                <SubjectPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz"
            element={
              <ProtectedRoute>
                <QuizPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ai-assistant"
            element={
              <ProtectedRoute>
                <AiAssistantPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/progress"
            element={
              <ProtectedRoute>
                <ProgressPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          {/* Legacy .html route redirects */}
          <Route path="/index.html" element={<LegacyHtmlRedirect to="/" />} />
          <Route path="/about.html" element={<LegacyHtmlRedirect to="/about" />} />
          <Route path="/contact.html" element={<LegacyHtmlRedirect to="/contact" />} />
          <Route path="/login.html" element={<LegacyHtmlRedirect to="/login" />} />
          <Route path="/register.html" element={<LegacyHtmlRedirect to="/register" />} />
          <Route path="/dashboard.html" element={<LegacyHtmlRedirect to="/dashboard" />} />
          <Route path="/timetable.html" element={<LegacyHtmlRedirect to="/timetable" />} />
          <Route path="/planner.html" element={<LegacyHtmlRedirect to="/planner" />} />
          <Route path="/focus.html" element={<LegacyHtmlRedirect to="/focus" />} />
          <Route path="/assignments.html" element={<LegacyHtmlRedirect to="/assignments" />} />
          <Route path="/learning.html" element={<LegacyHtmlRedirect to="/learning" />} />
          <Route path="/subject.html" element={<LegacyHtmlRedirect to="/subject" />} />
          <Route path="/quiz.html" element={<LegacyHtmlRedirect to="/quiz" />} />
          <Route path="/ai-assistant.html" element={<LegacyHtmlRedirect to="/ai-assistant" />} />
          <Route path="/progress.html" element={<LegacyHtmlRedirect to="/progress" />} />
          <Route path="/profile.html" element={<LegacyHtmlRedirect to="/profile" />} />
          <Route path="/settings.html" element={<LegacyHtmlRedirect to="/settings" />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <FloatingChatWidget />
    </>
  );
}
