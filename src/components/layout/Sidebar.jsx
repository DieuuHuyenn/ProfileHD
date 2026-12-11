import { useLocation } from 'react-router-dom';
import GlassCard from '../common/GlassCard';
import {
  ACHIEVEMENTS,
  PROFILE_INFO,
  SIDEBAR_CATEGORIES,
} from '../../data/portfolioData';

export default function Sidebar({ projectStats }) {
  const { pathname } = useLocation();
  const isProjects = pathname === '/projects';
  const isActivities = pathname === '/activities';
  const isContact = pathname === '/contact';

  const handleAvatarError = (e) => {
    if (e.currentTarget.src !== PROFILE_INFO.avatarFallback) {
      e.currentTarget.src = PROFILE_INFO.avatarFallback;
    }
  };

  return (
    <aside className="sidebar">
      {/* Thẻ hồ sơ cá nhân */}
      <GlassCard className="profile-header">
        <div className="avatar-container">
          <img
            src={PROFILE_INFO.avatar}
            onError={handleAvatarError}
            alt="Avatar"
            className="avatar"
          />
          <div className="status-dot" />
        </div>

        <h2 className="name">{PROFILE_INFO.name}</h2>
        <p className="role">{PROFILE_INFO.role}</p>

        {isContact ? (
          <div className="profile-contact-list">
            <div className="profile-contact-item">
              <i className="fas fa-envelope" />
              <span>{PROFILE_INFO.email}</span>
            </div>
            <div className="profile-contact-item">
              <i className="fas fa-phone" />
              <span>{PROFILE_INFO.phone}</span>
            </div>
            <div className="profile-contact-item">
              <i className="fas fa-map-marker-alt" />
              <span>{PROFILE_INFO.location}</span>
            </div>
          </div>
        ) : (
          <>
            <p className="profile-bio">{PROFILE_INFO.bio}</p>
            <div className="profile-tags">
              {PROFILE_INFO.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
            <div className="profile-socials">
              {PROFILE_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="icon-btn"
                  aria-label={social.name}
                  title={social.name}
                >
                  <i className={social.icon} />
                </a>
              ))}
            </div>
          </>
        )}
      </GlassCard>

      {/* Widget bổ sung theo từng trang */}
      {isActivities && (
        <GlassCard>
          <h3 className="section-title">
            <i className="fas fa-star" /> Thành tích
          </h3>
          <div className="sidebar-list">
            {ACHIEVEMENTS.map((item) => (
              <p
                key={item}
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.6,
                }}
              >
                • {item}
              </p>
            ))}
          </div>
        </GlassCard>
      )}

      {isContact && (
        <GlassCard style={{ textAlign: 'center' }}>
          <h3 className="section-title">
            <i className="fas fa-clock" /> Trạng thái
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#2ecc71', fontWeight: 700 }}>
            Đang sẵn sàng cho các dự án mới!
          </p>
        </GlassCard>
      )}

      {!isActivities && !isContact && (
        <GlassCard>
          <h3 className="section-title">
            <i className="fas fa-folder-open" /> Phân loại
          </h3>
          <div className="sidebar-list">
            {SIDEBAR_CATEGORIES.map((cat) => (
              <div key={cat.label} className="sidebar-list-row">
                <span>
                  <i className={cat.icon} /> {cat.label}
                </span>
                <span>{isProjects ? '--' : cat.count}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {isProjects && (
        <GlassCard>
          <h3 className="section-title">
            <i className="fas fa-chart-pie" /> Thống kê
          </h3>
          <div className="sidebar-list">
            <div className="sidebar-list-row">
              <span>
                <i className="fas fa-code" /> Dự án Web
              </span>
              <span>{projectStats?.web ?? '--'}</span>
            </div>
            <div className="sidebar-list-row">
              <span>
                <i className="fas fa-mobile-alt" /> Mobile App
              </span>
              <span>{projectStats?.mobile ?? '--'}</span>
            </div>
            <div className="sidebar-list-row">
              <span>
                <i className="fas fa-microchip" /> IoT &amp; Hardware
              </span>
              <span>{projectStats?.iot ?? '--'}</span>
            </div>
            <div className="sidebar-list-row">
              <span>
                <i className="fas fa-brain" /> AI / ML
              </span>
              <span>{projectStats?.ai ?? '--'}</span>
            </div>
          </div>
        </GlassCard>
      )}

      {!isProjects && !isActivities && !isContact && (
        <GlassCard className="quote-card">
          <i className="fas fa-quote-left quote-icon" />
          <p className="quote-text">{PROFILE_INFO.quote}</p>
        </GlassCard>
      )}
    </aside>
  );
}
