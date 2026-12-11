import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import GlassCard from '../components/common/GlassCard';
import { PROJECT_FILTERS } from '../data/portfolioData';
import {
  fetchProjectsFromSheet,
  PROJECT_IMAGE_FALLBACK,
} from '../utils/projectsApi';

export default function ProjectsPage({ onStatsChange }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = (searchParams.get('q') || '').trim().toLowerCase();

  useEffect(() => {
    document.title = 'Projects - Nguyễn Thị Huyền Diệu';
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchProjectsFromSheet(controller.signal);
        setProjects(data);

        if (onStatsChange) {
          onStatsChange({
            web: data.filter((p) => p.category === 'web').length,
            mobile: data.filter((p) => p.category === 'mobile').length,
            iot: data.filter((p) => p.category === 'iot').length,
            ai: data.filter((p) => p.category === 'ai').length,
          });
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Lỗi tải dữ liệu dự án:', err);
          setError('Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại sau.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProjects();
    return () => controller.abort();
  }, [onStatsChange]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'all' || project.category === activeCategory;
      const matchesQuery =
        !searchQuery ||
        project.title.toLowerCase().includes(searchQuery) ||
        project.description.toLowerCase().includes(searchQuery) ||
        project.tags.some((t) => t.toLowerCase().includes(searchQuery));
      return matchesCategory && matchesQuery;
    });
  }, [projects, activeCategory, searchQuery]);

  const handleImageError = (e) => {
    if (e.currentTarget.src !== PROJECT_IMAGE_FALLBACK) {
      e.currentTarget.src = PROJECT_IMAGE_FALLBACK;
    }
  };

  return (
    <>
      <div className="hero-banner-static">
        <div className="hero-text-overlay">
          <h1>Dự án của tôi 💻</h1>
          <p>Những sản phẩm tâm huyết đã thực hiện</p>
        </div>
      </div>

      <div className="filter-container">
        {PROJECT_FILTERS.map((filter) => (
          <button
            key={filter.key}
            type="button"
            className={`filter-btn${
              activeCategory === filter.key ? ' active' : ''
            }`}
            onClick={() => setActiveCategory(filter.key)}
          >
            {filter.label}
          </button>
        ))}

        {searchQuery && (
          <button
            type="button"
            className="filter-btn active"
            onClick={() => setSearchParams({})}
            title="Xóa bộ lọc tìm kiếm"
          >
            Từ khóa: &quot;{searchParams.get('q')}&quot; ✕
          </button>
        )}
      </div>

      <div className="project-grid" id="projectGrid">
        {loading && (
          <div className="projects-status">
            <i className="fas fa-circle-notch" /> Đang tải dữ liệu dự án...
          </div>
        )}

        {!loading && error && (
          <div className="projects-status projects-status--error">{error}</div>
        )}

        {!loading && !error && filteredProjects.length === 0 && (
          <div className="projects-status">Không tìm thấy dữ liệu dự án.</div>
        )}

        {!loading &&
          !error &&
          filteredProjects.map((project) => (
            <GlassCard key={project.id} className="project-card">
              <div className="project-img-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                  onError={handleImageError}
                />
              </div>

              <div className="project-content">
                <div>
                  <div className="project-title">{project.title}</div>
                  <div className="project-desc">{project.description}</div>
                  {project.tags.length > 0 && (
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href={project.link}
                  className="btn-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  Xem chi tiết <i className="fas fa-arrow-right" />
                </a>
              </div>
            </GlassCard>
          ))}
      </div>
    </>
  );
}
