import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { api } from '../api.js';
import ApplicationForm from '../components/ApplicationForm.jsx';

export default function EditApplicationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    api(`/applications/${id}`)
      .then((data) => !ignore && setApplication(data.application))
      .catch((err) => !ignore && setError(err.message));
    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleUpdate(values) {
    await api(`/applications/${id}`, { method: 'PATCH', body: values });
    navigate('/');
  }

  return (
    <div className="narrow">
      <Link to="/" className="back-link">
        ← Back to dashboard
      </Link>
      <h1>Edit application</h1>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}
      {!application && !error && <p className="muted">Loading...</p>}

      {/* key makes the form start fresh with the loaded values */}
      {application && (
        <ApplicationForm key={application._id} initialValues={application} submitLabel="Save changes" onSubmit={handleUpdate} />
      )}
    </div>
  );
}
