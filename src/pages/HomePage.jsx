import { useEffect } from 'react';
import GlassCard from '../components/common/GlassCard';
import HeroSlideshow from '../components/home/HeroSlideshow';
import MusicPlayer from '../components/home/MusicPlayer';
import SmartClock from '../components/home/SmartClock';
import {
  FEATURED_PROJECTS,
  LATEST_POST,
  TECH_STACK,
} from '../data/portfolioData';

export default function HomePage() {
  useEffect(() => {
    document.title = 'Profile - Nguyễn Thị Huyền Diệu';
  }, []);

  return (
    <>
      <HeroSlideshow />

      <div className="dashboard-row">
        <MusicPlayer />
        <SmartClock />
      </div>

      <GlassCard>
        <h3 className="section-title">Bài viết mới nhất</h3>
        <div className="latest-post-body">
          <img
            src={LATEST_POST.image}
            alt={LATEST_POST.title}
            className="latest-post-img"
          />
          <div className="latest-post-content">
            <h3>{LATEST_POST.title}</h3>
            <p className="latest-post-meta">
              {LATEST_POST.date} • <i className="fas fa-tag" /> {LATEST_POST.tag}
            </p>
            <p className="latest-post-excerpt">{LATEST_POST.excerpt}</p>
          </div>
        </div>
      </GlassCard>

      <h3 className="section-title" style={{ marginBottom: '-10px' }}>
        Dự án nổi bật
      </h3>
      <div className="project-grid">
        {FEATURED_PROJECTS.map((project) => (
          <GlassCard key={project.title} className="project-card">
            <div className="project-img-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="project-img"
              />
            </div>
            <div className="project-title">{project.title}</div>
            <p className="project-desc">{project.description}</p>
            {project.tags.length > 0 && (
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </GlassCard>
        ))}
      </div>

      <GlassCard>
        <h3 className="section-title">Tech Stack</h3>
        <div className="tech-icons">
          {TECH_STACK.map((tech) => (
            <i key={tech.title} className={tech.icon} title={tech.title} />
          ))}
        </div>
      </GlassCard>
    </>
  );
}
