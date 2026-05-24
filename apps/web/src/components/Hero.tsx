import { useTheme } from '@/hooks/useTheme';

export function Hero() {
  const { theme, toggle } = useTheme();

  return (
    <section
      className="relative w-full"
      style={{ minHeight: '100svh', background: 'var(--paper)', transition: 'background 0.3s ease' }}
    >
      {/* Background image — full bleed, heavily dimmed so type reads */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/33393699/pexels-photo-33393699.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Quiet architectural interior representing considered work"
          crossOrigin="anonymous"
          className="w-full h-full object-cover"
          style={{ opacity: theme === 'dark' ? 0.06 : 0.12, transition: 'opacity 0.3s ease' }}
        />
      </div>

      {/* Ruled top bar */}
      <header
        className="relative z-10 flex items-center justify-between px-10 py-7"
        style={{ borderBottom: '1px solid var(--rule)' }}
      >
        <span
          className="text-sm tracking-widest uppercase"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            color: 'var(--ink)',
            letterSpacing: '0.22em',
          }}
        >
          Meridian IT
        </span>

        <div className="flex items-center gap-6">
          {/* Theme toggler */}
          <button
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{
              width: '2.6rem',
              height: '1.45rem',
              borderRadius: '999px',
              background: 'var(--toggler-bg)',
              border: '1px solid var(--rule)',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background 0.25s ease, border-color 0.25s ease',
              flexShrink: 0,
            }}
          >
            {/* Track icons */}
            <span
              style={{
                position: 'absolute',
                left: '0.32rem',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '0.6rem',
                lineHeight: 1,
                opacity: theme === 'light' ? 0 : 0.7,
                transition: 'opacity 0.2s ease',
                userSelect: 'none',
              }}
              aria-hidden="true"
            >
              ☾
            </span>
            <span
              style={{
                position: 'absolute',
                right: '0.32rem',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '0.6rem',
                lineHeight: 1,
                opacity: theme === 'dark' ? 0 : 0.7,
                transition: 'opacity 0.2s ease',
                userSelect: 'none',
              }}
              aria-hidden="true"
            >
              ☀
            </span>
            {/* Thumb */}
            <span
              style={{
                position: 'absolute',
                top: '50%',
                transform: `translateY(-50%) translateX(${theme === 'dark' ? '1.22rem' : '0.16rem'})`,
                width: '1rem',
                height: '1rem',
                borderRadius: '50%',
                background: 'var(--primary-blue)',
                transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), background 0.25s ease',
                display: 'block',
              }}
            />
          </button>

          <a
            href="mailto:contact@meridianit.com"
            className="text-xs tracking-widest uppercase transition-colors duration-300"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              color: 'var(--ink-mid)',
              letterSpacing: '0.18em',
              textDecoration: 'none',
            }}
            onMouseEnter={e =>
              ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--primary-blue)')
            }
            onMouseLeave={e =>
              ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--ink-mid)')
            }
          >
            Get in touch
          </a>
        </div>
      </header>

      {/* Central composition */}
      <div
        className="relative z-10 flex flex-col justify-end px-10 pb-20"
        style={{ minHeight: 'calc(100svh - 73px)' }}
      >
        {/* Thin ruled top accent above heading */}
        <div
          className="mb-10"
          style={{ width: '2.5rem', height: '1px', background: 'var(--primary-blue)' }}
        />

        <h1
          style={{
            fontFamily: "'EB Garamond', serif",
            fontWeight: 400,
            fontSize: 'clamp(2.6rem, 6vw, 5.2rem)',
            lineHeight: 1.08,
            color: 'var(--ink)',
            maxWidth: '18ch',
            letterSpacing: '-0.01em',
          }}
        >
          Clarity for complex&nbsp;infrastructure.
        </h1>

        <p
          className="mt-8"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)',
            lineHeight: 1.72,
            color: 'var(--ink-mid)',
            maxWidth: '46ch',
            letterSpacing: '0.005em',
          }}
        >
          Meridian IT is an independent consultancy. We work with CTOs and operations leads at
          mid-size companies to bring order, rigour, and forward momentum to their technology
          infrastructure.
        </p>

        <div className="mt-12">
          <a
            href="mailto:contact@meridianit.com"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '0.8rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--ink)',
              textDecoration: 'none',
              paddingBottom: '2px',
              borderBottom: '1px solid var(--ink)',
              transition: 'color 0.25s, border-color 0.25s',
              display: 'inline-block',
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
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
