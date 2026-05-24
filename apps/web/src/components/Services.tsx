const services = [
  {
    label: 'Infrastructure Strategy',
    description:
      'Architectural review and long-horizon planning for organisations navigating growth, migration, or legacy modernisation.',
  },
  {
    label: 'Cloud & Platform Engineering',
    description:
      'Design, deployment, and governance of cloud-native environments across AWS, Azure, and GCP — built to last.',
  },
  {
    label: 'Security & Compliance',
    description:
      'Risk assessment, posture improvement, and regulatory alignment for teams that cannot afford ambiguity.',
  },
  {
    label: 'Operational Reliability',
    description:
      'SRE practices, incident frameworks, and observability programmes that reduce noise and restore engineering focus.',
  },
  {
    label: 'Technology Due Diligence',
    description:
      'Objective evaluation of engineering organisations, codebases, and infrastructure for investors and acquirers.',
  },
];

export function Services() {
  return (
    <section
      style={{
        background: 'var(--paper)',
        borderTop: '1px solid var(--rule)',
        paddingTop: '5rem',
        paddingBottom: '6rem',
        paddingLeft: '2.5rem',
        paddingRight: '2.5rem',
      }}
    >
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
        {/* Section label */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '4rem',
          }}
        >
          <div style={{ width: '1.5rem', height: '1px', background: 'var(--primary-blue)' }} />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '0.7rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--ink-faint)',
            }}
          >
            Capabilities
          </span>
        </div>

        {/* Service rows */}
        <div>
          {services.map((service, i) => (
            <div
              key={service.label}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 2fr',
                gap: '2rem',
                paddingTop: '1.75rem',
                paddingBottom: '1.75rem',
                borderTop: i === 0 ? '1px solid var(--rule)' : '1px solid var(--rule)',
              }}
            >
              <div
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontWeight: 400,
                  fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
                  color: 'var(--ink)',
                  lineHeight: 1.3,
                  letterSpacing: '-0.005em',
                  paddingRight: '1rem',
                }}
              >
                {service.label}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 300,
                  fontSize: 'clamp(0.82rem, 1vw, 0.9rem)',
                  color: 'var(--ink-mid)',
                  lineHeight: 1.75,
                  maxWidth: '56ch',
                }}
              >
                {service.description}
              </div>
            </div>
          ))}
          {/* closing rule */}
          <div style={{ borderTop: '1px solid var(--rule)' }} />
        </div>
      </div>
    </section>
  );
}
