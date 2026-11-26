import { Link } from 'react-router';
import StatusBadge from './StatusBadge.jsx';
import { STATUSES, formatDate } from '../constants.js';

export default function ApplicationCard({ application, onStatusChange, onDelete }) {
  const { _id, company, position, status, location, url, salary, appliedAt, notes } = application;

  return (
    <article className="card application">
      <div className="application-header">
        <div>
          <h3 className="application-company">{company}</h3>
          <p className="application-position">{position}</p>
        </div>
        <StatusBadge status={status} />
      </div>

      <ul className="application-meta muted">
        {location && <li>📍 {location}</li>}
        {salary && <li>💰 {salary}</li>}
        {appliedAt && <li>📅 Applied {formatDate(appliedAt)}</li>}
        {url && (
          <li>
            🔗{' '}
            <a href={url} target="_blank" rel="noopener noreferrer">
              Job posting
            </a>
          </li>
        )}
      </ul>

      {notes && <p className="application-notes">{notes}</p>}

      <div className="application-actions">
        <label className="visually-hidden" htmlFor={`status-${_id}`}>
          Status for {company}
        </label>
        <select id={`status-${_id}`} value={status} onChange={(e) => onStatusChange(application, e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.emoji} {s.label}
            </option>
          ))}
        </select>
        <Link to={`/applications/${_id}/edit`} className="button button-secondary">
          Edit
        </Link>
        <button className="button-danger" onClick={() => onDelete(application)}>
          Delete
        </button>
      </div>
    </article>
  );
}
