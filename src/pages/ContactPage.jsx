import { useEffect, useState } from 'react';
import GlassCard from '../components/common/GlassCard';
import { PROFILE_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Liên hệ - Huyền Diệu';
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <>
      <GlassCard>
        <h3 className="section-title">
          <i className="fas fa-paper-plane" /> Gửi lời nhắn cho mình
        </h3>
        <p style={{ marginBottom: '25px', color: 'var(--text-muted)' }}>
          Nếu bạn có thắc mắc về code hoặc muốn hợp tác dự án, đừng ngần ngại để
          lại lời nhắn nhé! ✨
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">
                Tên của bạn
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="glass-input"
                placeholder="Nhập tên..."
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="glass-input"
                placeholder="Email liên hệ..."
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contact-subject">
              Chủ đề
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              className="glass-input"
              placeholder="Bạn muốn nói về điều gì?"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contact-message">
              Nội dung
            </label>
            <textarea
              id="contact-message"
              name="message"
              className="glass-input"
              rows={5}
              placeholder="Viết lời nhắn tại đây..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            {submitted ? (
              <span>Đã gửi! ✨</span>
            ) : (
              <>
                <span>Gửi tin nhắn</span>
                <i className="fas fa-magic" />
              </>
            )}
          </button>
        </form>
      </GlassCard>

      <GlassCard className="contact-socials-card">
        {PROFILE_INFO.footerSocials.map((social) => (
          <a
            key={social.name}
            href={social.href}
            className="social-btn social-btn-lg"
            aria-label={social.name}
            title={social.name}
          >
            <i className={social.icon} />
          </a>
        ))}
      </GlassCard>
    </>
  );
}
