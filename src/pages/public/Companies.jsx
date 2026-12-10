import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { companies } from '../../data/demoData'
import { MapPin } from 'lucide-react'
import { CompanyAvatar } from '../../components/jobs/JobCard'

export default function Companies() {
  const { t } = useTranslation()

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <h1 className="section-title">{t('companies.title')}</h1>
        <p className="section-subtitle">{companies.length} ta kompaniya</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {companies.map((c) => (
            <Link key={c.id} to={`/companies/${c.id}`} className="card" style={{ textDecoration: 'none' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                <CompanyAvatar name={c.name} size={52} />
                <div>
                  <div style={{ fontWeight: 600 }}>{c.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{c.industry}</div>
                </div>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                {c.description}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14} /> {c.location}</span>
                <span>{c.jobsCount} {t('companies.jobsCount')}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
