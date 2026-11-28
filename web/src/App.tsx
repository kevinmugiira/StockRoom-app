import { useEffect, useState } from 'react';

export default function App() {
  const [health, setHealth] = useState<string>('Connecting to backend...');

  useEffect(() => {
    fetch('http://localhost:4000/api/health')
      .then((res) => res.json())
      .then((data) => setHealth(JSON.stringify(data, null, 2)))
      .catch((err) => setHealth(`Error: ${err.message}`));
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Full-Stack Skeleton (Node + React 18 + Postgres + Redis)</h1>
      <pre style={{ background: '#f4f4f4', padding: '1rem', borderRadius: '6px' }}>
        {health}
      </pre>
    </div>
  );
}
