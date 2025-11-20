export const metadata = {
  metadataBase: new URL('https://agentic-51006d81.vercel.app'),
  title: {
    default: 'Helios Edu Backlink',
    template: '%s ? Helios Edu Backlink'
  },
  description:
    'A public backlink page referencing Helios English Training Institute (heliosedu.in).',
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Helios Edu Backlink',
    description:
      'Helpful resource linking to Helios English Training Institute (heliosedu.in).',
    url: 'https://agentic-51006d81.vercel.app',
    siteName: 'Helios Edu Backlink',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Helios Edu Backlink',
    description:
      'Helpful resource linking to Helios English Training Institute (heliosedu.in).'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
          margin: 0,
          color: '#0f172a',
          backgroundColor: '#ffffff'
        }}
      >
        {children}
      </body>
    </html>
  );
}

