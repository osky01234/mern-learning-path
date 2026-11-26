import { STATUSES } from '../constants.js';

// Shows a count per status. Clicking one filters the list (clicking it again clears the filter).
export default function StatsBar({ stats, activeStatus, onSelect }) {
  if (!stats) return null;

  return (
    <div className="stats">
      <button
        className={`stat ${activeStatus === '' ? 'stat-active' : ''}`}
        onClick={() => onSelect('')}
      >
        <span className="stat-number">{stats.total}</span>
        <span className="stat-label">All</span>
      </button>
      {STATUSES.map((s) => (
        <button
          key={s.value}
          className={`stat stat-${s.value} ${activeStatus === s.value ? 'stat-active' : ''}`}
          onClick={() => onSelect(activeStatus === s.value ? '' : s.value)}
        >
          <span className="stat-number">{stats.byStatus[s.value] ?? 0}</span>
          <span className="stat-label">
            {s.emoji} {s.label}
          </span>
        </button>
      ))}
    </div>
  );
}
