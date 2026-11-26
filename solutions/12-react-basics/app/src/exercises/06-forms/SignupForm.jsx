import { useState } from 'react';

export default function SignupForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [terms, setTerms] = useState(false);
  const [signedUpName, setSignedUpName] = useState('');

  const isValid = name.trim() !== '' && email.includes('@') && terms;

  function handleSubmit(event) {
    event.preventDefault();
    if (!isValid) return;

    onSubmit({ name: name.trim(), email });
    setSignedUpName(name.trim());
    setName('');
    setEmail('');
    setTerms(false);
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <p>
        <label htmlFor="name">Name</label>{' '}
        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </p>
      <p>
        <label htmlFor="email">Email</label>{' '}
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </p>
      <p>
        <input id="terms" type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />{' '}
        <label htmlFor="terms">I agree to the terms</label>
      </p>
      <button type="submit" disabled={!isValid}>
        Sign up
      </button>
      {signedUpName && <p className="success">Thanks for signing up, {signedUpName}!</p>}
    </form>
  );
}
