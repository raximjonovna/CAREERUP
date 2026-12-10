import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MapPin, Clock, Building2 } from 'lucide-react'
import { formatSalary } from '../../data/demoData'

function CompanyAvatar({ name, size = 48 }) {
  const letter = (name || 'C')[0].toUpperCase()
  const colors = ['#155EEF', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#EF4444']
  const color = colors[(name || '').length % colors.length]
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 'var(--radius)',
        background: color,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: size * 0.4,
        flexShrink: 0,
      }}
    >
      {letter}
    </div>
  )
}

export default function JobCard({ job }) {
  const { t } = useTranslation()

  const typeLabels = {
    'full-time': t('jobs.fullTime'),
    'part-time': t('jobs.partTime'),
    remote: t('jobs.remote'),
    internship: t('jobs.internship'),
    freelance: t('jobs.freelance'),
  }

  return (
    <Link
      to={`/jobs/${job.id}`}
      className="card"
      style={{
        display: 'block',
        textDecoration: 'none',
        padding: '1.25rem',
      }}
    >
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
        <CompanyAvatar name={job.company?.name} />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'flex-start' }}>
            <div>
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: 'var(--color-text)',
                  marginBottom: '0.25rem',
                  lineHeight: 1.3,
                }}
              >
                {job.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                {job.company?.name}
              </p>
            </div>
            {job.featured && (
              <span className="badge" style={{ flexShrink: 0 }}>
                Featured
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <MapPin size={14} />
              {job.location}
              {job.remote && ' · Remote'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Clock size={14} />
              {typeLabels[job.type] || job.type}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '0.9rem' }}>
              {formatSalary(job.salaryMin, job.salaryMax, job.currency)}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
              {job.postedAt}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export { CompanyAvatar }
