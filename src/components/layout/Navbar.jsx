import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS, PROFILE_INFO } from '../../data/portfolioData';

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Đóng menu mobile khi chuyển trang
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchTerm.trim();
    if (!query) return;
    navigate(`/projects?q=${encodeURIComponent(query)}`);
    setSearchTerm('');
  };

  return (
    <>
      <nav className="navbar-top">
        <Link to="/" className="nav-logo">
          <i className="fas fa-cloud-moon" /> {PROFILE_INFO.brand}
        </Link>

        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-item${isActive ? ' active' : ''}`
              }
            >
              <i className={item.icon} /> {item.label}
            </NavLink>
          ))}
        </div>

        <div className="nav-right">
          <form className="search-box" onSubmit={handleSearchSubmit}>
            <i className="fas fa-search" />
            <input
              type="text"
              className="search-input"
              placeholder="Tìm kiếm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Tìm kiếm dự án"
            />
          </form>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Đổi giao diện sáng/tối"
            title={theme === 'light' ? 'Chế độ tối' : 'Chế độ sáng'}
          >
            <i className={theme === 'light' ? 'fas fa-sun' : 'fas fa-moon'} />
          </button>

          <button
            type="button"
            className="icon-btn mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Mở menu điều hướng"
            aria-expanded={mobileMenuOpen}
          >
            <i className={mobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'} />
          </button>
        </div>
      </nav>

      <div
        className={`mobile-dropdown${mobileMenuOpen ? ' active' : ''}`}
        id="mobileMenu"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `mobile-link${isActive ? ' active' : ''}`
            }
          >
            <i className={item.icon} /> {item.label}
          </NavLink>
        ))}
      </div>
    </>
  );
}
