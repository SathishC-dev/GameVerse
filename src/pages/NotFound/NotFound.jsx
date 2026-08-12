import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="wrap">
      <div className="notfound">
        <div className="code">404</div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
          Page Not Found
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '42ch' }}>
          The page you're looking for doesn't exist, or the title may have been removed from the catalog.
        </p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 12 }}>Back to Home</Link>
      </div>
    </main>
  );
}
