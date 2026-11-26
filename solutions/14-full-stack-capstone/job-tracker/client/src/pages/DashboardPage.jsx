import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import ApplicationCard from '../components/ApplicationCard.jsx';
import StatsBar from '../components/StatsBar.jsx';

export default function DashboardPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters live in the URL (?status=applied&search=acme&sort=company), so they survive refreshes
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get('status') ?? '';
  const search = searchParams.get('search') ?? '';
  const sort = searchParams.get('sort') ?? 'newest';

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  }

  const loadStats = useCallback(async () => {
    setStats(await api('/applications/stats'));
  }, []);

  useEffect(() => {
    let ignore = false;
    const params = new URLSearchParams({ sort });
    if (status) params.set('status', status);
    if (search) params.set('search', search);

    // Small delay so we don't send a request on every single keystroke in the search box
    const timer = setTimeout(async () => {
      try {
        const [list, statsData] = await Promise.all([
          api(`/applications?${params}`),
          api('/applications/stats'),
        ]);
        if (!ignore) {
          setApplications(list.applications);
          setStats(statsData);
          setError('');
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }, 250);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [status, search, sort]);

  async function handleStatusChange(application, newStatus) {
    try {
      const data = await api(`/applications/${application._id}`, { method: 'PATCH', body: { status: newStatus } });
      setApplications((current) => {
        const updated = current.map((a) => (a._id === application._id ? data.application : a));
        // If we're filtering by status, the updated card may no longer belong in the list
        return status ? updated.filter((a) => a.status === status) : updated;
      });
      await loadStats();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(application) {
    if (!window.confirm(`Delete your application to ${application.company}?`)) return;
    try {
      await api(`/applications/${application._id}`, { method: 'DELETE' });
      setApplications((current) => current.filter((a) => a._id !== application._id));
      await loadStats();
    } catch (err) {
      setError(err.message);
    }
  }

  const hasFilters = Boolean(status || search);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Your applications</h1>
          <p className="muted">Keep going, {user.name}. Every application counts. 💪</p>
        </div>
        <Link to="/applications/new" className="button">
          + Add application
        </Link>
      </div>

      <StatsBar stats={stats} activeStatus={status} onSelect={(value) => updateFilter('status', value)} />

      <div className="filters">
        <label className="visually-hidden" htmlFor="search">
          Search
        </label>
        <input
          id="search"
          type="search"
          placeholder="Search company, position, or location"
          value={search}
          onChange={(e) => updateFilter('search', e.target.value)}
        />
        <label className="visually-hidden" htmlFor="sort">
          Sort by
        </label>
        <select id="sort" value={sort} onChange={(e) => updateFilter('sort', e.target.value === 'newest' ? '' : e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="applied">Date applied</option>
          <option value="company">Company A–Z</option>
        </select>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <p className="center muted">Loading your applications...</p>
      ) : applications.length === 0 ? (
        <div className="empty card">
          {hasFilters ? (
            <>
              <p>No applications match your filters.</p>
              <button onClick={() => setSearchParams({})}>Clear filters</button>
            </>
          ) : (
            <>
              <p className="empty-emoji">🚀</p>
              <h2>No applications yet</h2>
              <p className="muted">Add the first job you&apos;re interested in. Even wishlist ones count!</p>
              <Link to="/applications/new" className="button">
                Add your first application
              </Link>
            </>
          )}
        </div>
      ) : (
        <div className="applications">
          {applications.map((application) => (
            <ApplicationCard
              key={application._id}
              application={application}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
