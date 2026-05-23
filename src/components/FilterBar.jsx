const CATEGORIES = ['all', 'infrastructure', 'ai', 'automation', 'monitoring', 'tooling'];
const DEV_STATUSES = ['all', 'planning', 'in-dev', 'stable', 'active', 'deprecated'];

export function FilterBar({ category, devStatus, onCategory, onDevStatus, total, filtered }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">Category</span>
        <div className="filter-buttons">
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={`filter-btn ${category === c ? 'active' : ''}`}
              onClick={() => onCategory(c)}
            >
              {c === 'all' ? 'All' : c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-group">
        <span className="filter-label">Dev Status</span>
        <div className="filter-buttons">
          {DEV_STATUSES.map(s => (
            <button
              key={s}
              className={`filter-btn ${devStatus === s ? 'active' : ''}`}
              onClick={() => onDevStatus(s)}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-count">
        Showing {filtered} of {total} services
      </div>
    </div>
  );
}
