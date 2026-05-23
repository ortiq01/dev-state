const DEV_STATUS_CONFIG = {
  planning: { label: 'Planning', color: '#6b7280', bg: 'rgba(107,114,128,0.15)' },
  'in-dev': { label: 'In Dev', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' },
  stable: { label: 'Stable', color: '#10b981', bg: 'rgba(16,185,129,0.15)' },
  active: { label: 'Active', color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
  deprecated: { label: 'Deprecated', color: '#ef4444', bg: 'rgba(239,68,68,0.15)' },
};

const FEATURE_STATUS_CONFIG = {
  planned: { label: 'Planned', color: '#6b7280' },
  'in-dev': { label: 'In Dev', color: '#f59e0b' },
  done: { label: 'Done', color: '#10b981' },
};

export function DevStatusBadge({ status }) {
  const cfg = DEV_STATUS_CONFIG[status] || DEV_STATUS_CONFIG.planning;
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 9999,
      fontSize: 12,
      fontWeight: 600,
      color: cfg.color,
      background: cfg.bg,
      border: `1px solid ${cfg.color}40`,
      letterSpacing: '0.03em',
    }}>
      {cfg.label}
    </span>
  );
}

export function FeatureStatusDot({ status }) {
  const cfg = FEATURE_STATUS_CONFIG[status] || FEATURE_STATUS_CONFIG.planned;
  return (
    <span style={{
      display: 'inline-block',
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: cfg.color,
      flexShrink: 0,
      marginTop: 3,
    }} title={cfg.label} />
  );
}
