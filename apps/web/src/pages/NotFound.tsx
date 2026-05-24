import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div
      style={{
        background: 'var(--paper)',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Minimal header matching main site */}
      <header
        style={{
          padding: '1.75rem 2.5rem',
          borderBottom: '1px solid var(--rule)',
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: '0.8rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Meridian IT
        </Link>
      </header>

      {/* Error composition */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '2.5rem',
          paddingBottom: '5rem',
          maxWidth: '72rem',
          width: '100%',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            width: '2.5rem',
            height: '1px',
            background: 'var(--primary-blue)',
            marginBottom: '2.5rem',
          }}
        />

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: '0.7rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--ink-faint)',
            marginBottom: '1.5rem',
          }}
        >
          404
        </p>

        <h1
          style={{
            fontFamily: "'EB Garamond', serif",
            fontWeight: 400,
            fontSize: 'clamp(2.2rem, 5vw, 4.2rem)',
            lineHeight: 1.1,
            color: 'var(--ink)',
            letterSpacing: '-0.01em',
            maxWidth: '16ch',
            marginBottom: '1.5rem',
          }}
        >
          This page does not exist.
        </h1>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: '0.9rem',
            color: 'var(--ink-mid)',
            lineHeight: 1.72,
            maxWidth: '44ch',
            marginBottom: '3rem',
          }}
        >
          The address you followed may have changed or been removed. The rest of the site is intact.
        </p>

        <Link
          to="/"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '0.8rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
            borderBottom: '1px solid var(--ink)',
            paddingBottom: '2px',
            display: 'inline-block',
            transition: 'color 0.25s, border-color 0.25s',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.color = 'var(--primary-blue)';
            el.style.borderBottomColor = 'var(--primary-blue)';
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.color = 'var(--ink)';
            el.style.borderBottomColor = 'var(--ink)';
          }}
        >
          Return home
        </Link>
      </div>
    </div>
  );
}
