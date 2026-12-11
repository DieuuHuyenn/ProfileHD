import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';

export default function MainLayout({ theme, onToggleTheme, projectStats }) {
  const { pathname } = useLocation();

  // Cuộn lên đầu trang khi chuyển route
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <>
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />

      <div className="overlay">
        <div className="container">
          <Sidebar projectStats={projectStats} />
          <main className="content">
            <Outlet />
          </main>
        </div>

        <Footer />
      </div>
    </>
  );
}
