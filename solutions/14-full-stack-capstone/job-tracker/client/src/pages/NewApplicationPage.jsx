import { Link, useNavigate } from 'react-router';
import { api } from '../api.js';
import ApplicationForm from '../components/ApplicationForm.jsx';

export default function NewApplicationPage() {
  const navigate = useNavigate();

  async function handleCreate(values) {
    await api('/applications', { method: 'POST', body: values });
    navigate('/');
  }

  return (
    <div className="narrow">
      <Link to="/" className="back-link">
        ← Back to dashboard
      </Link>
      <h1>New application</h1>
      <ApplicationForm submitLabel="Save application" onSubmit={handleCreate} />
    </div>
  );
}
