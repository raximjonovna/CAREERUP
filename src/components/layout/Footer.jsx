import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-bg-secondary)',
        borderTop: '1px solid var(--color-border)',
        marginTop: 'auto',
        padding: '3rem 0 1.5rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            marginBottom: '2.5rem',
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem', marginBottom: '0.75rem' }}>
              <span style={{ color: 'var(--color-primary)' }}>CAREER</span>
              <span style={{ color: 'var(--color-success)' }}>UP</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>
              {t('footer.about')}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.95rem' }}>{t('footer.quickLinks')}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/jobs" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('nav.jobs')}</Link>
              <Link to="/companies" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('nav.companies')}</Link>
              <Link to="/categories" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('nav.categories')}</Link>
              <Link to="/blog" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('nav.blog')}</Link>
            </div>
          </div>

          {/* For seekers */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.95rem' }}>{t('footer.forJobSeekers')}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/jobs" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('nav.jobs')}</Link>
              <Link to="/register" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('nav.register')}</Link>
              <Link to="/candidate" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('nav.dashboard')}</Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.95rem' }}>{t('footer.legal')}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/privacy" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('footer.privacy')}</Link>
              <Link to="/terms" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('footer.terms')}</Link>
              <Link to="/contact" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('nav.contact')}</Link>
              <Link to="/about" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{t('nav.about')}</Link>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '1rem',
            color: 'var(--color-text-muted)',
            fontSize: '0.8rem',
          }}
        >
          <span>© {new Date().getFullYear()} CAREERUP. {t('footer.rights')}</span>
          <span>Made with ❤️ in Uzbekistan</span>
        </div>
      </div>
    </footer>
  )
}
