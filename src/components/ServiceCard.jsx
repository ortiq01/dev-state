import { DevStatusBadge, FeatureStatusDot } from './StatusBadge';

const CATEGORY_ICONS = {
  infrastructure: '🏗️',
  ai: '🤖',
  automation: '⚙️',
  monitoring: '📊',
  tooling: '🔧',
};

export function ServiceCard({ service }) {
  const icon = CATEGORY_ICONS[service.category] || '📦';
  const hasFeatures = service.features && service.features.length > 0;
  const doneCount = service.features.filter(f => f.status === 'done').length;

  return (
    <div className="service-card">
      <div className="card-header">
        <div className="card-title-row">
          <span className="card-icon">{icon}</span>
          <div>
            <h3 className="card-title">{service.name}</h3>
            <span className="card-category">{service.category}</span>
          </div>
        </div>
        <DevStatusBadge status={service.devStatus} />
      </div>

      <p className="card-description">{service.description}</p>

      {service.technologies && service.technologies.length > 0 && (
        <div className="tech-tags">
          {service.technologies.map(t => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>
      )}

      {service.runtime && (
        <div className="card-meta">
          <span className="meta-label">Runtime</span>
          <span className="meta-value">{service.runtime}</span>
        </div>
      )}

      {service.repo && (
        <div className="card-meta">
          <span className="meta-label">Repo</span>
          <a
            className="meta-link"
            href={`https://github.com/${service.repo}`}
            target="_blank"
            rel="noreferrer"
          >
            {service.repo}
          </a>
        </div>
      )}

      {service.architectureNotes && (
        <div className="arch-notes">
          <span className="meta-label">Architecture</span>
          <p>{service.architectureNotes}</p>
        </div>
      )}

      {hasFeatures && (
        <div className="features-section">
          <div className="features-header">
            <span className="meta-label">Features</span>
            <span className="features-count">{doneCount}/{service.features.length} done</span>
          </div>
          <ul className="features-list">
            {service.features.map(f => (
              <li key={f.name} className="feature-item">
                <FeatureStatusDot status={f.status} />
                <span className={`feature-name feature-${f.status}`}>{f.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
