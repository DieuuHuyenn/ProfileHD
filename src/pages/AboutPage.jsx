import { useEffect, useState } from 'react';
import GlassCard from '../components/common/GlassCard';
import { ABOUT_TIMELINE, SKILLS } from '../data/portfolioData';

export default function AboutPage() {
  const [animateSkills, setAnimateSkills] = useState(false);

  useEffect(() => {
    document.title = 'About Me - Nguyễn Thị Huyền Diệu';
    const timer = setTimeout(() => setAnimateSkills(true), 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="hero-banner-static">
        <div className="hero-text-overlay">
          <h1>Về bản thân tôi 🌸</h1>
          <p>Hành trình từ Hello World đến Fullstack Developer</p>
        </div>
      </div>

      <GlassCard>
        <h3 className="section-title">
          <i className="fas fa-user-astronaut" /> Giới thiệu
        </h3>
        <p className="intro-paragraph">
          Xin chào! Mình là <b>Huyền Diệu</b>, một sinh viên Kỹ thuật phần mềm
          với niềm đam mê cháy bỏng dành cho công nghệ. Mình yêu thích việc xây
          dựng các ứng dụng không chỉ &quot;chạy được&quot; mà còn phải đẹp và
          mang lại trải nghiệm tốt cho người dùng.
        </p>
        <p className="intro-paragraph">
          Hiện tại, mình đang tập trung phát triển kỹ năng{' '}
          <b>Mobile &amp; Frontend Development</b>, đồng thời khám phá thế giới{' '}
          <b>IoT</b> (Internet of Things) để kết nối phần mềm với thế giới thực.
          Khi không code, mình thường mày mò về AI Art hoặc lên ý tưởng cho các
          tựa game nhỏ.
        </p>
      </GlassCard>

      <GlassCard>
        <h3 className="section-title">
          <i className="fas fa-laptop-code" /> Kỹ năng chuyên môn
        </h3>
        {SKILLS.map((skill) => (
          <div key={skill.name} className="skill-item">
            <div className="skill-info">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="skill-bar-bg">
              <div
                className="skill-bar-fill"
                style={{ width: animateSkills ? `${skill.level}%` : '0%' }}
              />
            </div>
          </div>
        ))}
      </GlassCard>

      <GlassCard>
        <h3 className="section-title">
          <i className="fas fa-history" /> Hành trình của mình
        </h3>
        <div className="timeline">
          {ABOUT_TIMELINE.map((item) => (
            <div key={item.title} className="timeline-item">
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-title">{item.title}</div>
              <div className="timeline-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </GlassCard>
    </>
  );
}
