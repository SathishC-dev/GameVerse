import { Navigate, Link, useParams } from 'react-router-dom';

export default function PlayZone() {
  const { slug } = useParams();

  if (slug) {
    return <Navigate to="/play-zone" replace />;
  }

  return (
    <main className="wrap">
      <style>{`
        .pz-comingSoon {
          min-height: 60vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 64px 24px;
          gap: 16px;
        }

        .pz-badge {
          font-family: var(--font-nav);
          font-size: 0.8rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--star);
          border: 1px solid var(--border);
          background: var(--bg-card);
          padding: 6px 14px;
          border-radius: 999px;
          margin-bottom: 8px;
        }

        .pz-iconWrap {
          color: var(--text);
          opacity: 0.9;
          animation: pz-float 3s ease-in-out infinite;
          margin-bottom: 4px;
        }

        @keyframes pz-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .pz-title {
          font-family: var(--font-heading);
          font-size: clamp(2.5rem, 6vw, 4rem);
          letter-spacing: 0.02em;
          color: var(--text);
        }

        .pz-subtitle {
          font-family: var(--font-body);
          color: var(--text-muted);
          max-width: 440px;
          font-size: 1.05rem;
          line-height: 1.6;
          margin-bottom: 12px;
        }

        .pz-ctaBtn {
          font-family: var(--font-btn);
          letter-spacing: 0.04em;
          background: var(--accent);
          color: #000;
          padding: 12px 32px;
          border-radius: 0;
          transition: opacity 0.2s ease, transform 0.2s ease;
          display: inline-block;
        }

        .pz-ctaBtn:hover {
          opacity: 0.85;
          transform: translateY(-2px);
        }
      `}</style>

      <div className="pz-comingSoon">
        <span className="pz-badge">Under Construction</span>

        <div className="pz-iconWrap">
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2" y="7" width="20" height="10" rx="5" />
            <line x1="7" y1="10" x2="7" y2="14" />
            <line x1="5" y1="12" x2="9" y2="12" />
            <circle cx="15" cy="10.5" r="1" />
            <circle cx="17.5" cy="13" r="1" />
          </svg>
        </div>

        <h1 className="pz-title">Play Zone</h1>
        <p className="pz-subtitle">
          We're building a set of quick browser games for you to play here.
          Check back soon.
        </p>

        <Link to="/" className="pz-ctaBtn">
          Back to Home
        </Link>
      </div>
    </main>
  );
}