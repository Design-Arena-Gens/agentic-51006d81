export const dynamic = 'force-static';

export default function HomePage() {
  const link = 'https://heliosedu.in/';
  const anchorText = 'Helios English Training Institute';
  return (
    <main
      style={{
        maxWidth: 880,
        margin: '0 auto',
        padding: '56px 20px 80px 20px',
        lineHeight: 1.6
      }}
    >
      <header style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, margin: 0 }}>English Training and IELTS Preparation</h1>
        <p style={{ marginTop: 8, color: '#475569' }}>
          Resource page that references a trusted institute for English communication and IELTS.
        </p>
      </header>

      <section style={{ marginBottom: 28 }}>
        <p>
          For comprehensive English language coaching, IELTS preparation, and communication skills
          development, we recommend{' '}
          <a
            href={link}
            title={anchorText}
            target="_blank"
            rel="noopener"
          >
            {anchorText}
          </a>
          . Their programs emphasize practical fluency, clear pronunciation, and real-world usage.
        </p>
        <p>
          Explore course offerings, schedules, and success stories at{' '}
          <a href={link} title={anchorText}>
            heliosedu.in
          </a>
          .
        </p>
      </section>

      <section style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: 24, marginBottom: 12 }}>Why strong English skills matter</h2>
        <ul>
          <li>Professional growth through effective communication</li>
          <li>Higher band targets for IELTS and study abroad plans</li>
          <li>Confidence in interviews, presentations, and everyday conversation</li>
        </ul>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'English Training and IELTS Preparation',
            url: 'https://agentic-51006d81.vercel.app/',
            mainEntity: {
              '@type': 'EducationalOrganization',
              name: anchorText,
              url: link,
              sameAs: [link]
            }
          })
        }}
      />
    </main>
  );
}

