import { ODOVA_APP_STORE_URL, odovaPlayUrl } from '@/lib/odova-app';

const PLAY_URL = odovaPlayUrl('fuel_tracker');

export default function AndroidAppBanner() {
  return (
    <aside
      aria-label="Odova app"
      style={{ background: 'var(--ndl-bg)', borderBottom: '1px solid var(--ndl-border)' }}
    >
      <div
        style={{
          maxWidth: '72rem',
          margin: '0 auto',
          padding: '0.75rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem 1.5rem',
          flexWrap: 'wrap',
        }}
      >
        <p style={{ margin: 0, flex: '1 1 20rem', fontSize: '0.875rem', color: 'var(--ndl-muted)', lineHeight: 1.5 }}>
          <strong style={{ color: 'var(--ndl-text)' }}>Odova for Android and iPhone</strong>{' '}
          — the Fuel Tracker as a
          phone app. Choose &ldquo;Have a Code&rdquo; and enter your sync code to bring your garage over.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', lineHeight: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/badges/google-play-badge.png"
            alt="Get it on Google Play"
            width={148}
            height={44}
            style={{ display: 'block', height: '2.75rem', width: 'auto' }}
          />
        </a>
        <a
          href={ODOVA_APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download on the App Store"
          style={{ display: 'inline-flex', alignItems: 'center', height: '2.75rem', padding: '0 1rem', border: '1px solid var(--ndl-border)', color: 'var(--ndl-text)', fontSize: '0.8125rem', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}
        >
          Download on the App Store
        </a>
        </div>
      </div>
    </aside>
  );
}
