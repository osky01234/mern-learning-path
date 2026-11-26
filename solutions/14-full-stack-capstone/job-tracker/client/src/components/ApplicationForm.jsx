import { useState } from 'react';
import { STATUSES } from '../constants.js';

const EMPTY = {
  company: '',
  position: '',
  status: 'wishlist',
  location: '',
  url: '',
  salary: '',
  appliedAt: '',
  notes: '',
};

// Turns an application from the API into form values (dates become YYYY-MM-DD for <input type="date">)
function toFormValues(application) {
  if (!application) return EMPTY;
  return {
    ...EMPTY,
    ...application,
    appliedAt: application.appliedAt ? application.appliedAt.slice(0, 10) : '',
  };
}

export default function ApplicationForm({ initialValues, submitLabel, onSubmit }) {
  const [values, setValues] = useState(() => toFormValues(initialValues));
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  // One change handler for every field, using each input's name
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const problems = [];
    if (!values.company.trim()) problems.push('Company is required');
    if (!values.position.trim()) problems.push('Position is required');
    if (values.url && !/^https?:\/\//.test(values.url)) problems.push('Link must start with http:// or https://');
    if (problems.length) return setErrors(problems);

    setSaving(true);
    setErrors([]);
    try {
      await onSubmit({
        company: values.company,
        position: values.position,
        status: values.status,
        location: values.location,
        url: values.url,
        salary: values.salary,
        notes: values.notes,
        appliedAt: values.appliedAt || null,
      });
    } catch (error) {
      setErrors(error.details ?? [error.message]);
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      {errors.length > 0 && (
        <div className="alert alert-error" role="alert">
          <ul>
            {errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="company">Company *</label>
          <input id="company" name="company" value={values.company} onChange={handleChange} autoFocus />
        </div>
        <div className="field">
          <label htmlFor="position">Position *</label>
          <input id="position" name="position" value={values.position} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={values.status} onChange={handleChange}>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.emoji} {s.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="appliedAt">Date applied</label>
          <input id="appliedAt" name="appliedAt" type="date" value={values.appliedAt} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="location">Location</label>
          <input id="location" name="location" value={values.location} onChange={handleChange} placeholder="Chicago, IL · Remote" />
        </div>
        <div className="field">
          <label htmlFor="salary">Salary</label>
          <input id="salary" name="salary" value={values.salary} onChange={handleChange} placeholder="$70k–$85k" />
        </div>
        <div className="field field-wide">
          <label htmlFor="url">Link to the job posting</label>
          <input id="url" name="url" type="url" value={values.url} onChange={handleChange} placeholder="https://..." />
        </div>
        <div className="field field-wide">
          <label htmlFor="notes">Notes</label>
          <textarea id="notes" name="notes" rows={4} value={values.notes} onChange={handleChange} placeholder="Recruiter name, interview prep, follow-up dates..." />
        </div>
      </div>

      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
