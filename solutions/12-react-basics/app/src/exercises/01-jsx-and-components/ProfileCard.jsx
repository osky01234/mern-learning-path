function Skills() {
  return (
    <ul>
      <li>Mathematics</li>
      <li>Poetry</li>
      <li>Algorithms</li>
    </ul>
  );
}

export default function ProfileCard() {
  const yearsAgo = new Date().getFullYear() - 1843;

  return (
    <article className="card">
      <img
        src="https://api.dicebear.com/9.x/initials/svg?seed=Ada%20Lovelace"
        alt="Portrait of Ada Lovelace"
        width="96"
      />
      <h2>Ada Lovelace</h2>
      <p>First computer programmer</p>
      <p>She wrote the first program {yearsAgo} years ago.</p>
      <Skills />
    </article>
  );
}
