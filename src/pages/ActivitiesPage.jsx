import { useEffect } from 'react';
import GlassCard from '../components/common/GlassCard';
import { ACTIVITIES_TIMELINE } from '../data/portfolioData';

export default function ActivitiesPage() {
  useEffect(() => {
    document.title = 'Hoạt động - Huyền Diệu';
  }, []);

  return (
    <GlassCard>
      <h3 className="section-title">
        <i className="fas fa-history" /> Hành trình hoạt động
      </h3>

      <div className="timeline">
        {ACTIVITIES_TIMELINE.map((item) => (
          <div key={item.title} className="timeline-item">
            <div className="timeline-date">{item.date}</div>
            <div className="timeline-title">{item.title}</div>
            <div className="timeline-desc">{item.desc}</div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
