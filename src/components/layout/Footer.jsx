import { Link } from 'react-router-dom';
import { NAV_ITEMS, PROFILE_INFO } from '../../data/portfolioData';

export default function Footer() {
  const quickLinks = NAV_ITEMS.filter((item) => item.to !== '/');

  return (
    <footer className="footer-fancy">
      <div className="footer-content">
        <div className="footer-col">
          <h3>{PROFILE_INFO.brand}</h3>
          <p>
            Nơi lưu giữ những hành trình, dự án và kinh nghiệm lập trình của
            mình. Hy vọng bạn tìm thấy điều gì đó thú vị ở đây!
          </p>
          <div className="social-row">
            {PROFILE_INFO.footerSocials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="social-btn"
                aria-label={social.name}
                title={social.name}
              >
                <i className={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h3>Liên kết nhanh</h3>
          <ul className="footer-links">
            {quickLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>
                  <i
                    className="fas fa-chevron-right"
                    style={{ fontSize: '0.7rem' }}
                  />{' '}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Liên hệ</h3>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${PROFILE_INFO.footerEmail}`}>
                <i className="fas fa-envelope" /> {PROFILE_INFO.footerEmail}
              </a>
            </li>
            <li>
              <a href="#top" onClick={(e) => e.preventDefault()}>
                <i className="fas fa-map-marker-alt" />{' '}
                {PROFILE_INFO.locationShort}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; 2026 Huyen Dieu. All rights reserved. Designed with{' '}
          <i className="fas fa-heart" style={{ color: 'var(--primary-color)' }} />
        </p>
      </div>
    </footer>
  );
}
