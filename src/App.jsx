import { useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { ServiceCard } from './components/ServiceCard';
import { StatsBar } from './components/StatsBar';
import data from './data/environment.json';

export default function App() {
  const [category, setCategory] = useState('all');
  const [devStatus, setDevStatus] = useState('all');

  const filtered = data.services.filter(s => {
    const catMatch = category === 'all' || s.category === category;
    const statusMatch = devStatus === 'all' || s.devStatus === devStatus;
    return catMatch && statusMatch;
  });

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div>
            <h1 className="app-title">{data.meta.name}</h1>
            <p className="app-subtitle">{data.meta.description}</p>
          </div>
          <span className="app-badge">dev-state</span>
        </div>
      </header>

      <main className="app-main">
        <StatsBar services={data.services} />
        <FilterBar
          category={category}
          devStatus={devStatus}
          onCategory={setCategory}
          onDevStatus={setDevStatus}
          total={data.services.length}
          filtered={filtered.length}
        />

        {filtered.length === 0 ? (
          <div className="empty-state">No services match the current filters.</div>
        ) : (
          <div className="services-grid">
            {filtered.map(s => <ServiceCard key={s.id} service={s} />)}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <span>Edit <code>src/data/environment.json</code> to update this dashboard.</span>
      </footer>
    </div>
  );
}
