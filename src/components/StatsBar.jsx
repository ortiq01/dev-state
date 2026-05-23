export function StatsBar({ services }) {
  const byDevStatus = services.reduce((acc, s) => {
    acc[s.devStatus] = (acc[s.devStatus] || 0) + 1;
    return acc;
  }, {});

  const totalFeatures = services.reduce((a, s) => a + (s.features?.length || 0), 0);
  const doneFeatures = services.reduce((a, s) => a + (s.features?.filter(f => f.status === 'done').length || 0), 0);

  const stats = [
    { label: 'Total Services', value: services.length, color: '#e2e8f0' },
    { label: 'In Development', value: byDevStatus['in-dev'] || 0, color: '#f59e0b' },
    { label: 'Stable / Active', value: (byDevStatus['stable'] || 0) + (byDevStatus['active'] || 0), color: '#10b981' },
    { label: 'Planning', value: byDevStatus['planning'] || 0, color: '#6b7280' },
    { label: 'Features Done', value: `${doneFeatures}/${totalFeatures}`, color: '#3b82f6' },
  ];

  return (
    <div className="stats-bar">
      {stats.map(s => (
        <div key={s.label} className="stat-item">
          <span className="stat-value" style={{ color: s.color }}>{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
