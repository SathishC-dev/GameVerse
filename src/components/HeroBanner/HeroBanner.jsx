import { Link } from 'react-router-dom';

// CTAs are usually internal routes, but "Must Play" style banners sometimes
// need to point at an external game site — render a plain anchor for those.
function CtaLink({ to, className, children }) {
  const isExternal = /^https?:\/\//.test(to);
  if (isExternal) {
    return (
      <a href={to} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

/**
 * Matches the original `.hero` section markup exactly. Configurable via
 * props so it can be reused for the "Featured Title" and "Must Play of
 * the Year" hero blocks.
 */
export default function HeroBanner({
  image,
  mediaColors, // optional { '--c1': '#...', '--c2': '#...' } gradient fallback when no image
  badge = 'FEATURED TITLE',
  mediaTitle,
  mediaSubtitle,
  eyebrow = 'Must Play of the Year',
  heading,
  description,
  primaryCta = { label: 'Play Now', to: '/browse' },
  secondaryCta = { label: 'Learn More', to: '/about' },
  headingLevel: HeadingTag = 'h1',
}) {
  const mediaStyle = image
    ? {
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {
        background: mediaColors
          ? `linear-gradient(135deg, var(--c1), var(--c2))`
          : '#111',
        ...mediaColors,
      };

  return (
    <section 
      className="hero" 
      aria-label={badge}
    >
      <div 
        className="hero-media"
        style={mediaStyle}
      >
        <span className="hero-badge">{badge}</span>
        <div className="hero-title-media">
          {mediaTitle}
          <span>{mediaSubtitle}</span>
        </div>
      </div>
      <div className="hero-info">
        <span className="eyebrow">{eyebrow}</span>
        <HeadingTag>{heading}</HeadingTag>
        <p>{description}</p>
        <div className="hero-cta">
          <CtaLink to={primaryCta.to} className="btn btn-primary">{primaryCta.label}</CtaLink>
          <CtaLink to={secondaryCta.to} className="btn btn-secondary">{secondaryCta.label}</CtaLink>
        </div>
      </div>
    </section>
  );
}