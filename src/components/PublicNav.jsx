import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import QuickSearchModal from './QuickSearchModal';

const PUBLIC_NAV = [
  { to: '/', label: 'Home' },
  { to: '/learning', label: 'Courses' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/dashboard', label: 'Workspace' },
];

export default function PublicNav() {
  const { isAuthenticated } = useAuth();
  const { resolvedMode, toggleLightDark } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="site-nav">
        <div className="container">
          <Link to="/" className="brand">
            <img src="/assets/edupress/logo-mark.svg" alt="" className="brand-svg" />
            <span>StudyDeck</span>
          </Link>

          <div className="edu-nav-links">
            {PUBLIC_NAV.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link key={item.to} to={item.to} className={isActive ? 'active' : ''}>
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="nav-cta">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleLightDark}
              aria-label={`Switch to ${resolvedMode === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${resolvedMode === 'dark' ? 'light' : 'dark'} mode`}
            >
              <i className={`fa-solid ${resolvedMode === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
            </button>

            {isAuthenticated ? (
              <Link to="/dashboard" className="nav-auth-link">
                Dashboard
              </Link>
            ) : (
              <span className="nav-auth-link" style={{ display: 'inline-flex', gap: '6px' }}>
                <Link to="/login">Login</Link>
                <span>/</span>
                <Link to="/register">Register</Link>
              </span>
            )}

            <button
              type="button"
              className="nav-search-circle"
              aria-label="Search courses and tools"
              onClick={() => setSearchOpen(true)}
            >
              <i className="fa-solid fa-magnifying-glass" />
            </button>
          </div>

          <button
            className="hamburger"
            id="hamburgerBtn"
            aria-label="Open menu"
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        className={`mobile-scrim${menuOpen ? ' open' : ''}`}
        id="mobileScrim"
        onClick={closeMenu}
      />
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="mobileMenu">
        <div className="brand" style={{ marginBottom: '20px' }}>
          <img src="/assets/edupress/logo-mark.svg" alt="" className="brand-svg" />
          <span>StudyDeck</span>
        </div>
        {PUBLIC_NAV.map((item) => (
          <Link key={item.to} to={item.to} onClick={closeMenu}>
            {item.label}
          </Link>
        ))}
        <div style={{ marginTop: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            type="button"
            className="btn btn-outline btn-block"
            onClick={toggleLightDark}
          >
            <i className={`fa-solid ${resolvedMode === 'dark' ? 'fa-sun' : 'fa-moon'}`} />{' '}
            {resolvedMode === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-primary btn-block" onClick={closeMenu}>
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-block" onClick={closeMenu}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-block" onClick={closeMenu}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>

      <QuickSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
