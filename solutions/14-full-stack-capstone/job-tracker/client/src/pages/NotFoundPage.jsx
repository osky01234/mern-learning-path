import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="empty card">
      <p className="empty-emoji">🧭</p>
      <h1>Page not found</h1>
      <p className="muted">That page doesn&apos;t exist.</p>
      <Link to="/" className="button">
        Go to the dashboard
      </Link>
    </div>
  );
}
