import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DOT_GRID_PATHS = ['/', '/login', '/register'];

export default function BackgroundDecor() {
  const { pathname } = useLocation();

  useEffect(() => {
    const showDots = DOT_GRID_PATHS.includes(pathname);
    document.body.classList.toggle('dot-grid-page', showDots);
  }, [pathname]);

  return null;
}
