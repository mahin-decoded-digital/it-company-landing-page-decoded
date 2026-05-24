export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'var(--paper)',
        borderTop: '1px solid var(--rule)',
        paddingTop: '2.25rem',
        paddingBottom: '2.25rem',
        paddingLeft: '2.5rem',
        paddingRight: '2.5rem',
      }}
    >
      <div
        style={{
          maxWidth: '72rem',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: '0.75rem',
            letterSpacing: '0.06em',
            color: 'var(--ink-faint)',
          }}
        >
          © {year} Meridian IT
        </span>

        <a
          href="mailto:contact@meridianit.com"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '0.75rem',
            letterSpacing: '0.04em',
            color: 'var(--ink-mid)',
            textDecoration: 'none',
            borderBottom: '1px solid transparent',
            paddingBottom: '1px',
            transition: 'color 0.25s, border-color 0.25s',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.color = 'var(--accent-blue)';
            el.style.borderBottomColor = 'var(--accent-blue)';
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.color = 'var(--ink-mid)';
            el.style.borderBottomColor = 'transparent';
          }}
        >
          contact@meridianit.com
        </a>
      </div>
    </footer>
  );
}
