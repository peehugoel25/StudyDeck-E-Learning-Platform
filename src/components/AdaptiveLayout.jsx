import { useAuth } from '../context/AuthContext';
import AppShell from './AppShell';
import Footer from './Footer';
import PublicNav from './PublicNav';

export default function AdaptiveLayout({ title, subtitle, children }) {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return (
      <AppShell title={title} subtitle={subtitle}>
        {children}
      </AppShell>
    );
  }

  return (
    <>
      <PublicNav />
      {children}
      <Footer />
    </>
  );
}
